/*
  Portfolio widgets (equity weeks).

  riskReturn  params: {
    assets: [{ name, ret, sd }, { name, ret, sd }],   // ret and sd in % (same period)
    rho: 0.33,                                          // correlation
    controls: ["weight"] | ["weight", "rho"] | ["cal"] // at most two
    weight: 30,                                         // start: % in assets[0]
    labelPoints: true,                                  // 11 sample portfolios A..K (A = 100% assets[1])
    highlight: "D",                                     // sample portfolio to name
    cal: { rf: 2 },                                     // optional capital allocation line
    period: "daily"                                     // axis unit text
  }
  bellCurve   params: { series: [{ label, mean, sd, role }], xLabel, control: { series: 0, min, max, step } }
  diversification params: { sigmaSystematic: 15, sigmaSingle: 40, maxN: 40, n: 10 }
  sml         params: { rf: 6, rm: 15, beta: 1.2, betaMin: -0.5, betaMax: 2.2, points: [{ label, beta }],
                        assets: [{ label, beta, ret, role }] }
              points sit on the line. assets sit at their own expected return: above the line is undervalued
              (blue, "return"), below is overvalued (orange, "risk"). A dotted stem to the line shows the alpha.
              Set role only to override this default.
*/
(function () {
  const { d3, palette, fmt, frame, axes, label, region, slider, toggle, layout, line, dot, widgets } = window.FinViz;

  const portfolio = (a, b, rho, w) => {
    const ret = w * a.ret + (1 - w) * b.ret;
    const variance = w * w * a.sd * a.sd + (1 - w) * (1 - w) * b.sd * b.sd + 2 * rho * w * (1 - w) * a.sd * b.sd;
    return { w, ret, sd: Math.sqrt(Math.max(variance, 0)) };
  };

  widgets.riskReturn = function (host, p, visual) {
    const color = palette();
    const [a, b] = p.assets;
    const period = p.period ? ` (${p.period} %)` : " (%)";
    const ui = layout(host);
    const state = { rho: p.rho ?? 0.3, w: (p.weight ?? 50) / 100, share: 1 };
    const letters = "ABCDEFGHIJK".split("");
    const draw = () => {
      ui.plot.innerHTML = "";
      const chart = frame(ui.plot, { width: 640, height: 380, alt: visual.alt, margin: { left: 64, right: 40 } });
      const curve = d3.range(0, 1.0001, 0.01).map((w) => portfolio(a, b, state.rho, w));
      const minVar = curve.reduce((best, item) => (item.sd < best.sd ? item : best), curve[0]);
      const better = a.ret >= b.ret ? (item) => item.w >= minVar.w : (item) => item.w <= minVar.w;
      let tangency = null;
      if (p.cal) {
        tangency = curve.reduce((best, item) => ((item.ret - p.cal.rf) / item.sd > (best.ret - p.cal.rf) / best.sd ? item : best), curve[0]);
      }
      const sds = curve.map((item) => item.sd);
      const rets = curve.map((item) => item.ret);
      const xMax = Math.max(...sds, a.sd, b.sd) * (p.cal ? 1.6 : 1.12);
      const yLo = Math.min(...rets, 0, p.cal ? p.cal.rf : 0);
      const yHi = Math.max(...rets, 0, p.cal ? tangency.ret + (tangency.ret - p.cal.rf) * 0.7 : 0);
      const pad = (yHi - yLo) * 0.15 || 0.5;
      const xMin = p.cal ? 0 : Math.min(...sds, a.sd, b.sd) * 0.85;
      const x = d3.scaleLinear().domain([xMin, xMax]).nice().range([0, chart.width]);
      const y = d3.scaleLinear().domain([yLo - pad, yHi + pad]).nice().range([chart.height, 0]);
      axes(chart, x, y, { xLabel: `Risk, σ${period}`, yLabel: `Expected return${period}`, xFormat: (v) => `${v}%`, yFormat: (v) => `${v}%` });
      if (y.domain()[0] < 0 && y.domain()[1] > 0) chart.g.append("line").attr("x1", 0).attr("x2", chart.width).attr("y1", y(0)).attr("y2", y(0)).attr("stroke", color.context.line).attr("stroke-width", 1);
      // Dominated half in grey dashes, efficient half in the accent.
      line(chart.g, curve.filter((item) => !better(item)).map((item) => [item.sd, item.ret]), x, y, color.context.line, { dash: "5 4" });
      line(chart.g, curve.filter(better).map((item) => [item.sd, item.ret]), x, y, color.return.line, { width: 3 });
      const effPart = curve.filter(better); const effMid = effPart[Math.floor(effPart.length / 2)];
      label(chart, x(effMid.sd), y(effMid.ret), "Efficient frontier", { anchor: "end", dx: -14, dy: -6, color: color.return.line });
      const domPart = curve.filter((item) => !better(item)); const domMid = domPart[Math.floor(domPart.length / 2)];
      if (domMid) label(chart, x(domMid.sd), y(domMid.ret), "Dominated", { anchor: "start", dx: 18, dy: -2, color: color.context.line });
      if (p.labelPoints !== false) {
        letters.forEach((letter, index) => {
          const item = portfolio(a, b, state.rho, index / 10 === 0 ? 0 : index / 10);
          const at = portfolio(a, b, state.rho, index / 10);
          chart.g.append("circle").attr("cx", x(at.sd)).attr("cy", y(at.ret)).attr("r", 3).attr("fill", color.surface).attr("stroke", color.context.line);
          if ([0, 10].includes(index) || letter === p.highlight) {
            const name = index === 0 ? `A: 100% ${b.name}` : index === 10 ? `K: 100% ${a.name}` : `${letter}: ${index * 10}% ${a.name}`;
            label(chart, x(item.sd), y(item.ret), chart.narrow ? name.split(":")[0] + (index === 0 ? ` ${b.name}` : index === 10 ? ` ${a.name}` : "") : name, { dy: 4, color: color.annotation });
          }
        });
      }
      dot(chart.g, x(minVar.sd), y(minVar.ret), "context", 5);
      label(chart, x(minVar.sd), y(minVar.ret), chart.narrow ? "Min. variance" : "Minimum variance", { anchor: "end", dx: -10, dy: chart.narrow ? -8 : 4, color: color.annotation });
      if (p.cal) {
        const rf = p.cal.rf;
        const slope = (tangency.ret - rf) / tangency.sd;
        line(chart.g, [[0, rf], [xMax, rf + slope * xMax]], x, y, color.safe.line, {});
        dot(chart.g, x(0), y(rf), "safe", 5);
        label(chart, 0, y(rf), `Risk-free ${fmt.pct(rf, 1)}`, { dy: 16, color: color.safe.line });
        dot(chart.g, x(tangency.sd), y(tangency.ret), "market", 6);
        label(chart, x(tangency.sd), y(tangency.ret), "Tangency portfolio", { anchor: "start", dx: 10, dy: 18, color: color.market.line });
        label(chart, x(xMax * 0.92), y(rf + slope * xMax * 0.92), "Capital allocation line", { anchor: "end", dy: -10, color: color.safe.line });
        const point = { sd: state.share * tangency.sd, ret: rf + state.share * (tangency.ret - rf) };
        dot(chart.g, x(point.sd), y(point.ret), "return", 7);
        ui.readout.innerHTML = `<b>${Math.round(state.share * 100)}%</b> in the tangency portfolio, <b>${Math.round((1 - state.share) * 100)}%</b> risk-free: E(R) = <b>${fmt.pct(point.ret)}</b>, σ = <b>${fmt.pct(point.sd)}</b>. Sharpe slope = ${slope.toFixed(2)}.`;
      } else {
        const now = portfolio(a, b, state.rho, state.w);
        dot(chart.g, x(now.sd), y(now.ret), "return", 7);
        ui.readout.innerHTML = `<b>${Math.round(state.w * 100)}% ${a.name}</b>, ${Math.round((1 - state.w) * 100)}% ${b.name}, ρ = ${state.rho.toFixed(2)}: E(R<sub>p</sub>) = <b>${fmt.pct(now.ret)}</b>, σ<sub>p</sub> = <b>${fmt.pct(now.sd)}</b>. Minimum variance at ${Math.round(minVar.w * 100)}% ${a.name}.`;
      }
    };
    const controls = p.controls || ["weight"];
    if (controls.includes("cal") && p.cal) slider(ui.controls, { label: "Share in risky portfolio", min: 0, max: 150, step: 5, value: 100, format: (v) => `${v}%`, onInput: (v) => { state.share = v / 100; draw(); } });
    if (controls.includes("weight")) slider(ui.controls, { label: `Weight in ${a.name}`, min: 0, max: 100, step: 1, value: Math.round(state.w * 100), format: (v) => `${v}%`, onInput: (v) => { state.w = v / 100; draw(); } });
    if (controls.includes("rho")) slider(ui.controls, { label: "Correlation ρ", min: -1, max: 1, step: 0.01, value: state.rho, format: (v) => v.toFixed(2), onInput: (v) => { state.rho = v; draw(); } });
    draw();
  };

  widgets.bellCurve = function (host, p, visual) {
    const color = palette();
    const ui = layout(host);
    const series = p.series.map((item) => ({ ...item }));
    const control = p.control;
    const spread = Math.max(...series.map((item) => item.sd), control ? control.max : 0);
    const center = d3.mean(series, (item) => item.mean);
    const domain = p.domain || [center - spread * 3.2, center + spread * 3.2];
    const pdf = (v, m, s) => Math.exp(-0.5 * ((v - m) / s) ** 2) / (s * Math.sqrt(2 * Math.PI));
    const minSd = Math.min(...series.map((item) => item.sd), control ? control.min : Infinity);
    const draw = () => {
      ui.plot.innerHTML = "";
      const chart = frame(ui.plot, { width: 640, height: 320, alt: visual.alt, margin: { left: 24, right: 24 } });
      const x = d3.scaleLinear().domain(domain).range([0, chart.width]);
      const y = d3.scaleLinear().domain([0, pdf(0, 0, minSd) * 1.12]).range([chart.height, 0]);
      chart.g.append("g").attr("transform", `translate(0,${chart.height})`).call(d3.axisBottom(x).ticks(8).tickFormat((v) => `${v}%`).tickSizeOuter(0));
      chart.g.append("text").attr("class", "axis-label").attr("x", chart.width).attr("y", chart.height + 38).attr("text-anchor", "end").text(p.xLabel || "Return (%)");
      series.forEach((item, index) => {
        const role = item.role || (index === 0 ? "return" : "context");
        const c = color[role] || color.return;
        const pts = d3.range(domain[0], domain[1], (domain[1] - domain[0]) / 240).map((v) => [v, pdf(v, item.mean, item.sd)]);
        if (index === 0 || role !== "context") {
          const band = pts.filter(([v]) => Math.abs(v - item.mean) <= item.sd);
          chart.g.append("path").datum(band).attr("fill", c.fill).attr("fill-opacity", 0.25)
            .attr("d", d3.area().x((d) => x(d[0])).y0(chart.height).y1((d) => y(d[1])));
        }
        line(chart.g, pts, x, y, c.line, { width: role === "context" ? 2 : 3 });
        const peak = pdf(item.mean, item.mean, item.sd);
        label(chart, x(item.mean + item.sd * 0.15), y(peak), `${item.label}: σ = ${fmt.pct(item.sd, item.sd < 10 ? 1 : 0)}`, { anchor: "start", color: c.line, dy: -6 });
      });
      ui.readout.innerHTML = p.readout ? p.readout(series) : `The shaded band is ±1σ around the mean. Wider band, more risk.`;
    };
    if (control) slider(ui.controls, { label: control.label || `σ of ${series[control.series].label}`, min: control.min, max: control.max, step: control.step || 1, value: series[control.series].sd, format: (v) => `${v}%`, onInput: (v) => { series[control.series].sd = v; draw(); } });
    draw();
  };

  widgets.diversification = function (host, p, visual) {
    const color = palette();
    const ui = layout(host);
    const sys = p.sigmaSystematic ?? 15;
    const single = p.sigmaSingle ?? 40;
    const maxN = p.maxN ?? 40;
    const sigma = (n) => Math.sqrt(sys * sys + (single * single - sys * sys) / n);
    let n = p.n ?? 10;
    const draw = () => {
      ui.plot.innerHTML = "";
      const chart = frame(ui.plot, { width: 640, height: 340, alt: visual.alt });
      const x = d3.scaleLinear().domain([1, maxN]).range([0, chart.width]);
      const y = d3.scaleLinear().domain([0, single * 1.08]).nice().range([chart.height, 0]);
      axes(chart, x, y, { xLabel: "Number of stocks in the portfolio", yLabel: "Portfolio risk, σ (%)", yFormat: (v) => `${v}%` });
      const pts = d3.range(1, maxN + 0.01, 0.25).map((k) => [k, sigma(k)]);
      chart.g.append("path").datum(pts).attr("fill", color.risk.fill).attr("fill-opacity", 0.22)
        .attr("d", d3.area().x((d) => x(d[0])).y0(y(sys)).y1((d) => y(d[1])));
      chart.g.append("rect").attr("x", 0).attr("y", y(sys)).attr("width", chart.width).attr("height", chart.height - y(sys)).attr("fill", color.market.fill).attr("fill-opacity", 0.18);
      line(chart.g, [[1, sys], [maxN, sys]], x, y, color.market.line, { width: 2 });
      line(chart.g, pts, x, y, color.risk.line, { width: 3 });
      label(chart, x(maxN), y(sys), "Systematic risk: the floor", { anchor: "end", dy: 18, color: color.market.line });
      label(chart, x(3.2), y(sys + (sigma(3.2) - sys) * 0.35), "Unsystematic risk (diversifiable)", { anchor: "start", dx: 0, dy: 0, color: color.risk.line });
      label(chart, x(1), y(sigma(1)), "Total risk", { anchor: "start", dx: 10, dy: 4, color: color.risk.line });
      const current = sigma(n);
      chart.g.append("line").attr("x1", x(n)).attr("x2", x(n)).attr("y1", y(current)).attr("y2", y(sys)).attr("stroke", color.annotation).attr("stroke-dasharray", "3 3");
      dot(chart.g, x(n), y(current), "risk", 7);
      const unsysLeft = Math.sqrt(current * current - sys * sys);
      const unsysStart = Math.sqrt(single * single - sys * sys);
      ui.readout.innerHTML = `<b>${n} stock${n === 1 ? "" : "s"}</b>: σ = <b>${fmt.pct(current, 1)}</b>. Unsystematic risk left: ${fmt.pct(unsysLeft, 1)} of ${fmt.pct(unsysStart, 1)}. The ${fmt.pct(sys, 0)} systematic floor stays.`;
    };
    slider(ui.controls, { label: "Number of stocks", min: 1, max: maxN, step: 1, value: n, format: (v) => String(v), onInput: (v) => { n = v; draw(); } });
    draw();
  };

  widgets.sml = function (host, p, visual) {
    const color = palette();
    const ui = layout(host);
    const rf = p.rf ?? 6;
    const rm = p.rm ?? 15;
    const assets = p.assets || [];
    const lo = p.betaMin ?? ([...(p.points || []), ...assets].some((item) => item.beta < 0) ? -0.5 : 0);
    const hi = p.betaMax ?? 2.2;
    const req = (beta) => rf + beta * (rm - rf);
    let beta = p.beta ?? 1.2;
    const draw = () => {
      ui.plot.innerHTML = "";
      const chart = frame(ui.plot, { width: 640, height: 360, alt: visual.alt });
      const x = d3.scaleLinear().domain([lo, hi]).range([0, chart.width]);
      const y = d3.scaleLinear().domain([Math.min(0, req(lo), ...assets.map((a) => a.ret)), Math.max(req(hi) * 1.08, ...assets.map((a) => a.ret * 1.08))]).nice().range([chart.height, 0]);
      if (p.regions !== false) {
        const top = 0; const h = chart.height;
        if (lo < 0) { chart.g.append("rect").attr("x", x(lo)).attr("y", top).attr("width", x(0) - x(lo)).attr("height", h).attr("fill", color.safe.fill).attr("fill-opacity", 0.12); label(chart, x(lo), 12, chart.narrow ? "β < 0" : "β < 0 insurance", { anchor: "start", dx: 4, dy: 0, color: color.annotation }); }
        label(chart, x(0.5), 12, chart.narrow ? "β < 1" : "β < 1 defensive", { anchor: "middle", dy: 0, color: color.annotation });
        chart.g.append("rect").attr("x", x(1)).attr("y", top).attr("width", x(hi) - x(1)).attr("height", h).attr("fill", color.risk.fill).attr("fill-opacity", 0.08);
        label(chart, x((1 + hi) / 2), 12, chart.narrow ? "β > 1" : "β > 1 aggressive", { anchor: "middle", dy: 0, color: color.annotation });
      }
      axes(chart, x, y, { xLabel: "Beta, β (systematic risk)", yLabel: "Required return, E(R) (%)", yFormat: (v) => `${v}%`, xFormat: (v) => v.toFixed(1) });
      line(chart.g, [[lo, req(lo)], [hi, req(hi)]], x, y, color.market.line, { width: 3 });
      const taken = [label(chart, x(hi), y(req(hi)), "Security market line", { anchor: "end", dx: -4, dy: 22, color: color.market.line })];
      dot(chart.g, x(0), y(rf), "safe", 5);
      taken.push(label(chart, x(0), y(rf), `Rf = ${fmt.pct(rf, 0)}`, { anchor: "start", dx: 8, dy: 16, color: color.safe.line }));
      dot(chart.g, x(1), y(rm), "market", 6);
      taken.push(label(chart, x(1), y(rm), `Market: β = 1, ${fmt.pct(rm, 0)}`, { anchor: "start", dx: 10, dy: 16, color: color.market.line }));
      (p.points || []).forEach((item) => { dot(chart.g, x(item.beta), y(req(item.beta)), "context", 4); taken.push(label(chart, x(item.beta), y(req(item.beta)), item.label, { dy: -10, color: color.annotation })); });
      // Asset labels go away from the line (up if above, down if below) until they clear the other labels.
      const overlaps = (a, b) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
      assets.forEach((item) => {
        const above = item.ret >= req(item.beta);
        // Green (safe) stays for risk-free points only, so an undervalued asset uses the return role by default.
        const role = item.role || (above ? "return" : "risk");
        chart.g.append("line").attr("x1", x(item.beta)).attr("x2", x(item.beta)).attr("y1", y(item.ret)).attr("y2", y(req(item.beta))).attr("stroke", color[role].line).attr("stroke-width", 1.5).attr("stroke-dasharray", "2 3");
        dot(chart.g, x(item.beta), y(item.ret), role, 6);
        const px = x(item.beta) / chart.width;
        const anchor = px > 0.8 ? "end" : px < 0.2 ? "start" : "middle";
        const node = label(chart, x(item.beta), y(item.ret), item.label, { anchor, dx: anchor === "end" ? 8 : anchor === "start" ? -8 : 0, dy: above ? -12 : 22, color: color[role].line });
        for (let i = 0; i < 8 && taken.some((t) => overlaps(node.node().getBBox(), t.node().getBBox())); i += 1) node.attr("y", Number(node.attr("y")) + (above ? -14 : 14));
        taken.push(node);
      });
      chart.g.append("line").attr("x1", x(beta)).attr("x2", x(beta)).attr("y1", y(req(beta))).attr("y2", chart.height).attr("stroke", color.annotation).attr("stroke-dasharray", "3 3");
      chart.g.append("line").attr("x1", 0).attr("x2", x(beta)).attr("y1", y(req(beta))).attr("y2", y(req(beta))).attr("stroke", color.annotation).attr("stroke-dasharray", "3 3");
      dot(chart.g, x(beta), y(req(beta)), "return", 7);
      ui.readout.innerHTML = `β = <b>${beta.toFixed(2)}</b>: E(R) = ${fmt.pct(rf, 0)} + ${beta.toFixed(2)} × ${fmt.pct(rm - rf, 0)} = <b>${fmt.pct(req(beta), 1)}</b>. Risk premium = ${fmt.pct(req(beta) - rf, 1)}.`
        + assets.map((item) => { const alpha = item.ret - req(item.beta); return `<br>${item.label}: expected ${fmt.pct(item.ret, 1)}, required ${fmt.pct(req(item.beta), 1)}, alpha ${alpha >= 0 ? "+" : ""}${fmt.pct(alpha, 1)}, <b>${alpha >= 0 ? "undervalued" : "overvalued"}</b>.`; }).join("");
    };
    slider(ui.controls, { label: "Beta of the stock", min: lo, max: hi, step: 0.05, value: beta, format: (v) => v.toFixed(2), onInput: (v) => { beta = v; draw(); } });
    draw();
  };
})();
