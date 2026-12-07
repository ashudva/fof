/*
  Bond widgets.

  bondPriceYield params: { face: 1000, couponRate: 10, years: 5, ytm: 8, freq: 1, minY: 2, maxY: 16 }
    Price-yield curve with a duration tangent. One slider: the yield.
    Shows price, Macaulay duration, modified duration, and the duration estimate against the actual change for +1%.
*/
(function () {
  const { d3, palette, fmt, frame, axes, label, slider, layout, line, dot, widgets } = window.FinViz;

  function bond(face, couponRate, years, ytm, freq) {
    const c = (face * couponRate) / 100 / freq;
    const r = ytm / 100 / freq;
    const n = Math.round(years * freq);
    let price = 0; let weighted = 0;
    for (let t = 1; t <= n; t += 1) {
      const cf = c + (t === n ? face : 0);
      const pv = cf / (1 + r) ** t;
      price += pv; weighted += (t / freq) * pv;
    }
    const macaulay = weighted / price;
    return { price, macaulay, modified: macaulay / (1 + r) };
  }

  widgets.bondPriceYield = function (host, p, visual) {
    const color = palette();
    const ui = layout(host);
    const face = p.face ?? 1000; const coupon = p.couponRate ?? 10; const years = p.years ?? 5; const freq = p.freq ?? 1;
    const minY = p.minY ?? 2; const maxY = p.maxY ?? 16;
    let ytm = p.ytm ?? 8;
    const curve = d3.range(minY, maxY + 0.01, 0.1).map((yv) => [yv, bond(face, coupon, years, yv, freq).price]);
    const draw = () => {
      ui.plot.innerHTML = "";
      const chart = frame(ui.plot, { width: 640, height: 360, alt: visual.alt, margin: { left: 86 } });
      const x = d3.scaleLinear().domain([minY, maxY]).range([0, chart.width]);
      const y = d3.scaleLinear().domain([d3.min(curve, (d) => d[1]) * 0.92, d3.max(curve, (d) => d[1]) * 1.04]).nice().range([chart.height, 0]);
      axes(chart, x, y, { xLabel: "Yield to maturity (%)", yLabel: "Bond price (Rs)", xFormat: (v) => `${v}%`, yFormat: (v) => fmt.rs(v) });
      // Par line: price = face when ytm = coupon rate.
      chart.g.append("line").attr("x1", 0).attr("x2", chart.width).attr("y1", y(face)).attr("y2", y(face)).attr("stroke", color.context.line).attr("stroke-dasharray", "3 3");
      label(chart, chart.width, y(face), `Par ${fmt.rs(face)} (YTM = coupon ${coupon}%)`, { anchor: "end", dy: -6, color: color.annotation });
      line(chart.g, curve, x, y, color.return.line, { width: 3, curve: d3.curveMonotoneX });
      label(chart, x(minY), y(curve[0][1]), "Price falls as yield rises", { anchor: "start", dx: 10, dy: 4, color: color.return.line });
      const now = bond(face, coupon, years, ytm, freq);
      const slope = -now.modified * now.price / 100; // Rs per 1 percentage point
      const span = 4;
      line(chart.g, [[ytm - span, now.price - slope * span], [ytm + span, now.price + slope * span]], x, y, color.market.line, { dash: "6 4" });
      const tangentEnd = x(ytm + span) > chart.width * 0.7;
      label(chart, x(ytm + span), y(now.price + slope * span), "Duration estimate (tangent)", tangentEnd ? { anchor: "end", dx: -4, dy: 18, color: color.market.line } : { anchor: "start", dx: 6, dy: 4, color: color.market.line });
      dot(chart.g, x(ytm), y(now.price), "return", 7);
      label(chart, x(ytm), y(now.price), `${fmt.rs(now.price, 2)} at ${ytm.toFixed(1)}%`, { anchor: "start", dx: 10, dy: -10, color: color.ink });
      const up = bond(face, coupon, years, ytm + 1, freq).price;
      const actual = (up - now.price) / now.price * 100;
      ui.readout.innerHTML = `Price <b>${fmt.rs(now.price, 2)}</b>. Macaulay duration <b>${now.macaulay.toFixed(2)}</b> years, modified duration <b>${now.modified.toFixed(2)}</b>. If the yield rises 1%, duration predicts ${(-now.modified).toFixed(2)}%. The actual change is ${actual.toFixed(2)}%.`;
    };
    slider(ui.controls, { label: "Yield to maturity", min: minY, max: maxY, step: 0.1, value: ytm, format: (v) => `${v.toFixed(1)}%`, onInput: (v) => { ytm = v; draw(); } });
    draw();
  };
  window.FinViz.bondMath = bond;
})();
