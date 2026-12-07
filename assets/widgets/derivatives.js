/*
  Derivative widgets.

  optionPayoff params: {
    legs: [{ type: "call"|"put"|"stock"|"futures", side: "long"|"short", K: 100, premium: 5, qty: 1 }],
      // stock: K is the purchase price. futures: K is the futures price. premium is ignored for both.
    range: [60, 140],
    control: { leg: 0, field: "K"|"premium", label, min, max, step },   // one slider, optional
    showLegs: true                                                     // dashed grey legs when more than one leg
  }
  Draws profit at expiry per share, break-even points, and the maximum gain and loss when they are bounded.

  futuresMargin params: { prices: [Rs per unit, day 0 is the entry price], contractSize: 100,
    initialMargin: 20000, maintenanceMargin: 15000, side: "long", topUp: true }
  Bars of the margin account balance after daily mark-to-market. One toggle: long or short.
  topUp: true (default) adds the margin call to the account. topUp: false shows the call, but the trader
  makes no deposit and the balance carries forward.
*/
(function () {
  const { d3, palette, fmt, frame, axes, label, slider, toggle, layout, line, dot, widgets } = window.FinViz;

  const legValue = (leg, s) => {
    const sign = leg.side === "short" ? -1 : 1;
    const q = leg.qty ?? 1;
    let v;
    if (leg.type === "call") v = Math.max(s - leg.K, 0) - (leg.premium || 0);
    else if (leg.type === "put") v = Math.max(leg.K - s, 0) - (leg.premium || 0);
    else v = s - leg.K;
    return sign * q * v;
  };
  const legName = (leg) => `${leg.side === "short" ? "Short" : "Long"} ${leg.type}${leg.type === "call" || leg.type === "put" ? ` K ${leg.K}` : ""}`;

  widgets.optionPayoff = function (host, p, visual) {
    const color = palette();
    const ui = layout(host);
    const legs = p.legs.map((leg) => ({ ...leg }));
    const [lo, hi] = p.range || [Math.min(...legs.map((l) => l.K)) * 0.6, Math.max(...legs.map((l) => l.K)) * 1.4];
    const draw = () => {
      ui.plot.innerHTML = "";
      const chart = frame(ui.plot, { width: 640, height: 360, alt: visual.alt });
      const xs = d3.range(lo, hi + 0.001, (hi - lo) / 400);
      const total = xs.map((s) => [s, d3.sum(legs, (leg) => legValue(leg, s))]);
      const legLines = legs.map((leg) => xs.map((s) => [s, legValue(leg, s)]));
      const all = [...total, ...(legs.length > 1 && p.showLegs !== false ? legLines.flat() : [])].map((d) => d[1]);
      const ext = d3.extent(all); const pad = (ext[1] - ext[0]) * 0.12 || 5;
      const x = d3.scaleLinear().domain([lo, hi]).range([0, chart.width]);
      const y = d3.scaleLinear().domain([Math.min(ext[0] - pad, -pad), Math.max(ext[1] + pad, pad)]).nice().range([chart.height, 0]);
      axes(chart, x, y, { xLabel: "Stock price at expiry, S_T (Rs)", yLabel: "Profit at expiry (Rs per share)" });
      chart.g.append("line").attr("x1", 0).attr("x2", chart.width).attr("y1", y(0)).attr("y2", y(0)).attr("stroke", color.annotation).attr("stroke-width", 1.5);
      label(chart, 0, y(0), "Profit", { anchor: "start", dx: 4, dy: -6, color: color.annotation });
      label(chart, 0, y(0), "Loss", { anchor: "start", dx: 4, dy: 16, color: color.annotation });
      if (legs.length > 1 && p.showLegs !== false) legLines.forEach((pts, i) => {
        line(chart.g, pts, x, y, color.context.line, { dash: "5 4" });
        const end = pts.at(-1);
        label(chart, x(end[0]), y(end[1]), legName(legs[i]), { anchor: "end", dy: -6, color: color.context.line });
      });
      line(chart.g, total, x, y, color.derivative.line, { width: 3 });
      // Break-even points: sign changes of total profit.
      const breakEvens = [];
      for (let i = 1; i < total.length; i += 1) {
        const [s0, v0] = total[i - 1]; const [s1, v1] = total[i];
        if ((v0 < 0 && v1 >= 0) || (v0 > 0 && v1 <= 0)) breakEvens.push(s0 + (0 - v0) * (s1 - s0) / (v1 - v0));
      }
      breakEvens.forEach((s) => { dot(chart.g, x(s), y(0), "derivative", 5); label(chart, x(s), y(0), `Break-even ${fmt.num(s, 1)}`, { anchor: "middle", dy: -12, color: color.derivative.line }); });
      // Profit is piecewise linear with kinks at the strikes, and the price cannot fall below zero.
      const value = (s) => d3.sum(legs, (leg) => legValue(leg, s));
      const kinks = [0, ...legs.map((l) => l.K).filter((k) => k > 0)];
      const top = Math.max(...kinks);
      const rightSlope = value(top + 1) - value(top);
      const minV = d3.min(kinks, value); const maxV = d3.max(kinks, value);
      const lossBounded = rightSlope >= -1e-9; const gainBounded = rightSlope <= 1e-9;
      const parts = [];
      parts.push(`Maximum loss: <b>${lossBounded ? fmt.rs(-minV, 2) : "unlimited"}</b>`);
      parts.push(`maximum gain: <b>${gainBounded ? fmt.rs(maxV, 2) : "unlimited"}</b>`);
      if (breakEvens.length) parts.push(`break-even at ${breakEvens.map((s) => fmt.rs(s, 2)).join(" and ")}`);
      ui.readout.innerHTML = `${legs.map(legName).join(" + ")}. ${parts.join(", ")}.`;
    };
    if (p.control) {
      const c = p.control;
      slider(ui.controls, { label: c.label || (c.field === "K" ? "Strike price K" : "Premium"), min: c.min, max: c.max, step: c.step || 1, value: legs[c.leg][c.field], format: (v) => `Rs ${v}`, onInput: (v) => { legs[c.leg][c.field] = v; draw(); } });
    }
    draw();
  };

  widgets.futuresMargin = function (host, p, visual) {
    const color = palette();
    const ui = layout(host);
    const size = p.contractSize ?? 1;
    const im = p.initialMargin; const mm = p.maintenanceMargin;
    let side = p.side || "long";
    const topUp = p.topUp !== false;
    const run = () => {
      const rows = []; let balance = im;
      for (let day = 1; day < p.prices.length; day += 1) {
        const change = (p.prices[day] - p.prices[day - 1]) * size * (side === "long" ? 1 : -1);
        balance += change;
        let call = 0;
        if (balance < mm) { call = im - balance; }
        rows.push({ day, price: p.prices[day], change, before: balance, call });
        if (topUp) balance += call;
      }
      return rows;
    };
    const draw = () => {
      ui.plot.innerHTML = "";
      const rows = run();
      // Phones show ticks in thousands, so the right margin can hold the line labels.
      const chart = frame(ui.plot, { width: 640, height: 340, alt: visual.alt, margin: { left: 90, right: 180 }, narrowLeft: 52, narrowRight: 112 });
      const x = d3.scaleBand().domain(rows.map((r) => `Day ${r.day}`)).range([0, chart.width]).padding(0.3);
      const y = d3.scaleLinear().domain([0, Math.max(im, ...rows.map((r) => r.before)) * 1.15]).nice().range([chart.height, 0]);
      axes(chart, x, y, chart.narrow
        ? { yLabel: "Margin account (Rs thousand)", yFormat: (v) => fmt.num(v / 1000, 0) }
        : { yLabel: "Margin account after mark-to-market (Rs)", yFormat: (v) => fmt.rs(v) });
      rows.forEach((r) => {
        const c = r.call ? color.risk : color.return;
        chart.g.append("rect").attr("x", x(`Day ${r.day}`)).attr("y", y(Math.max(r.before, 0))).attr("width", x.bandwidth()).attr("height", chart.height - y(Math.max(r.before, 0))).attr("fill", c.fill).attr("stroke", c.line);
        chart.g.append("text").attr("class", "direct-label").attr("x", x(`Day ${r.day}`) + x.bandwidth() / 2).attr("y", (r.call ? Math.min(y(Math.max(r.before, 0)), y(mm)) : y(Math.max(r.before, 0))) - 6).attr("text-anchor", "middle").attr("fill", c.line).text(chart.narrow
          ? (r.call ? `Call ${fmt.num(r.call / 1000, 0)}k` : `${fmt.num(r.before / 1000, 0)}k`)
          : (r.call ? `Call ${fmt.rs(r.call)}` : fmt.rs(r.before)));
      });
      // Line labels sit in the right margin: one line on wide screens, name and value on two lines on phones.
      const marks = [[im, "Initial", color.annotation, "4 3"], [mm, "Maintenance", color.risk.line, "6 3"]].map(([value, name, stroke, dash]) => ({ value, name, stroke, dash, at: y(value) }));
      const gap = chart.narrow ? 30 : 16;
      if (Math.abs(marks[0].at - marks[1].at) < gap) { const mid = (marks[0].at + marks[1].at) / 2; marks[0].at = mid - gap / 2; marks[1].at = mid + gap / 2; }
      marks.forEach((m) => {
        chart.g.append("line").attr("x1", 0).attr("x2", chart.width).attr("y1", y(m.value)).attr("y2", y(m.value)).attr("stroke", m.stroke).attr("stroke-dasharray", m.dash).attr("stroke-width", 1.5);
        const text = chart.g.append("text").attr("class", "direct-label").attr("x", chart.width + 6).attr("fill", m.stroke);
        if (chart.narrow) {
          text.attr("y", m.at - 3);
          text.append("tspan").text(m.name);
          text.append("tspan").attr("x", chart.width + 6).attr("dy", 15).text(fmt.rs(m.value));
        } else text.attr("y", m.at + 4).text(`${m.name} margin ${fmt.rs(m.value)}`);
      });
      const calls = rows.filter((r) => r.call);
      const action = topUp ? "the trader tops up to the initial margin." : "the trader makes no deposit, so the balance carries forward.";
      ui.readout.innerHTML = `${side === "long" ? "Long" : "Short"} position. ${calls.length ? `Margin calls on ${calls.map((r) => `day ${r.day} (${fmt.rs(r.call)})`).join(", ")}: ${action}` : "No margin call: the balance stays above the maintenance margin."}`;
    };
    toggle(ui.controls, { label: "Position", value: side, choices: [{ label: "Long", value: "long" }, { label: "Short", value: "short" }], onChange: (v) => { side = v; draw(); } });
    draw();
  };
})();
