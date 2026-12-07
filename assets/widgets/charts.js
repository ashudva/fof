/*
  General charts and the time-value widget.

  growth   params: { pv: 10000, rate: 7, years: 10, showSimple: true }
           Compound vs simple growth of one deposit. One slider: the rate.
  line     params: { x: [..], series: [{ label, values: [..], role }], xLabel, yLabel, yFormat: "pct"|"rs"|"num", digits, points: true, emphasis: 0,
                     tickFormat: "pct"|"rs"|"num", tickDigits, labelWidth }
           End labels sit in a right margin that fits them (two lines if long), spaced so they do not collide.
           A series can stop early (null values at the end): its label sits at its own last point.
           Axis ticks use only the decimals that the tick step needs, unless tickFormat or tickDigits is set.
           labelWidth (px) forces the right margin for the end labels.
  bar      params: { categories: [..], values: [..], role: "return", highlight: "label", xLabel, format: "pct"|"rs"|"num", digits, horizontal: true,
                     tickFormat: "pct"|"rs"|"num", tickDigits }
           Value labels use format and digits. Axis ticks use only the decimals that the tick step needs, unless tickFormat or tickDigits is set.
  scatter  params: { points: [{ x, y, label }], xLabel, yLabel, fit: true, format: "pct", fitLabel: "Slope = beta" }
*/
(function () {
  const { d3, palette, fmt, frame, axes, label, slider, layout, line, dot, measure, tickFormat, widgets } = window.FinViz;
  const formatter = (name, digits) => (name === "rs" ? (v) => fmt.rs(v) : name === "num" ? (v) => fmt.num(v, digits ?? 2) : (v) => fmt.pct(v, digits ?? 1));

  widgets.growth = function (host, p, visual) {
    const color = palette();
    const ui = layout(host);
    const pv = p.pv ?? 10000;
    const years = p.years ?? 10;
    let rate = p.rate ?? 7;
    const draw = () => {
      ui.plot.innerHTML = "";
      const chart = frame(ui.plot, { width: 640, height: 340, alt: visual.alt, margin: { left: 92, right: 150 } });
      const r = rate / 100;
      const compound = d3.range(0, years + 1).map((n) => [n, pv * (1 + r) ** n]);
      const simple = d3.range(0, years + 1).map((n) => [n, pv * (1 + r * n)]);
      const x = d3.scaleLinear().domain([0, years]).range([0, chart.width]);
      const y = d3.scaleLinear().domain([0, pv * (1 + 0.15) ** years]).nice().range([chart.height, 0]);
      axes(chart, x, y, { xLabel: "Years, n", yLabel: "Value (Rs)", yFormat: (v) => fmt.rs(v), xTicks: Math.min(years, 10) });
      if (p.showSimple !== false) {
        line(chart.g, simple, x, y, color.context.line, { dash: "5 4" });
        label(chart, chart.width, y(simple.at(-1)[1]), `Simple: ${fmt.rs(simple.at(-1)[1])}`, chart.narrow ? { anchor: "end", dx: 0, dy: 18, color: color.context.line } : { anchor: "start", dx: 8, dy: 4, color: color.context.line });
      }
      line(chart.g, compound, x, y, color.return.line, { width: 3 });
      compound.forEach(([n, v]) => chart.g.append("circle").attr("cx", x(n)).attr("cy", y(v)).attr("r", 2.5).attr("fill", color.return.line));
      label(chart, chart.width, y(compound.at(-1)[1]), `Compound: ${fmt.rs(compound.at(-1)[1])}`, chart.narrow ? { anchor: "end", dx: 0, dy: -10, color: color.return.line } : { anchor: "start", dx: 8, dy: 4, color: color.return.line });
      dot(chart.g, x(0), y(pv), "context", 4);
      label(chart, 0, y(pv), `PV = ${fmt.rs(pv)}`, { anchor: "start", dx: 8, dy: 18, color: color.annotation });
      const gap = compound.at(-1)[1] - simple.at(-1)[1];
      ui.readout.innerHTML = `At <b>${rate}%</b> for ${years} years: FV = <b>${fmt.rs(compound.at(-1)[1])}</b>. Interest on interest adds ${fmt.rs(gap)} above simple interest.`;
    };
    slider(ui.controls, { label: "Rate of return, r", min: 1, max: 15, step: 0.5, value: rate, format: (v) => `${v}%`, onInput: (v) => { rate = v; draw(); } });
    draw();
  };

  // Moves label centres apart by at least gap, inside [lo, hi]. Keeps the input order of equal targets.
  const spread = (items, gap, lo, hi) => {
    const sorted = [...items].sort((a, b) => a.y - b.y);
    sorted.forEach((item, i) => { item.at = i ? Math.max(item.y, sorted[i - 1].at + gap) : Math.max(item.y, lo); });
    for (let i = sorted.length - 1; i >= 0; i -= 1) sorted[i].at = Math.min(sorted[i].at, i === sorted.length - 1 ? hi : sorted[i + 1].at - gap);
    return items;
  };

  widgets.line = function (host, p, visual) {
    const color = palette();
    const ui = layout(host);
    ui.readout.remove(); ui.controls.remove();
    const values = p.series.flatMap((item) => item.values.filter((v) => v !== null && v !== undefined));
    const xs = p.x.map((v, i) => (typeof v === "number" ? v : i));
    const lo = Math.min(...values); const hi = Math.max(...values); const pad = (hi - lo) * 0.1 || 1;
    const y = d3.scaleLinear().domain([p.zero ? Math.min(0, lo) : lo - pad, hi + pad]).nice();
    const x = d3.scaleLinear().domain(d3.extent(xs));
    const f = formatter(p.yFormat, p.digits);
    const tf = p.tickFormat || p.tickDigits !== undefined ? formatter(p.tickFormat || p.yFormat, p.tickDigits) : tickFormat(p.yFormat || "pct", y, 5);
    const series = p.series.map((item, index) => {
      const emphasis = p.emphasis === undefined ? index === 0 : p.emphasis === index;
      const pts = item.values.map((v, i) => [xs[i], v]).filter(([, v]) => v !== null && v !== undefined);
      return { item, emphasis, c: color[item.role || (emphasis ? "return" : "context")], pts, last: pts.at(-1), name: item.label, value: f(pts.at(-1)[1]) };
    });
    const xMax = x.domain()[1];
    const atEnd = (s) => Math.abs(s.last[0] - xMax) < 1e-9;

    // Pass 1 measures tick and label text in this chart's font, pass 2 draws with margins that fit them.
    const options = { width: 640, height: 340, alt: visual.alt };
    let chart = frame(ui.plot, options);
    const tickW = measure(chart, y.ticks(5).map(tf), "tick-probe");
    const oneLine = measure(chart, series.filter(atEnd).map((s) => `${s.name}: ${s.value}`));
    const twoLine = measure(chart, series.filter(atEnd).flatMap((s) => [s.name, s.value]));
    const budget = chart.narrow ? 150 : 240;
    const mode = p.labelWidth ? "one" : oneLine <= budget ? "one" : twoLine <= budget ? "two" : "inside";
    const labelW = p.labelWidth ?? (mode === "one" ? oneLine : mode === "two" ? twoLine : 0);
    const right = mode === "inside" ? 24 : Math.ceil(labelW) + 14;
    const left = Math.max(60, Math.ceil(tickW) + (chart.narrow ? 14 : 34));
    ui.plot.innerHTML = "";
    chart = frame(ui.plot, { ...options, margin: { left, right }, narrowRight: right, narrowLeft: Math.max(62, Math.ceil(tickW) + 14) });
    x.range([0, chart.width]); y.range([chart.height, 0]);
    axes(chart, x, y, { xLabel: p.xLabel, yLabel: p.yLabel, yFormat: tf, xFormat: typeof p.x[0] === "number" ? null : (i) => p.x[i] ?? "", xTicks: Math.min(p.x.length, 8) });

    series.forEach((s) => {
      line(chart.g, s.pts, x, y, s.c.line, { width: s.emphasis ? 3 : 2 });
      if (p.points !== false && s.pts.length <= 20) s.pts.forEach(([a, b]) => chart.g.append("circle").attr("cx", x(a)).attr("cy", y(b)).attr("r", 3).attr("fill", s.c.line));
    });

    // End labels: one column at the right edge for series that reach the last x, collision-free.
    const lineH = chart.narrow ? 15 : 14;
    const endItems = series.filter((s) => mode !== "inside" && atEnd(s)).map((s) => ({ s, y: y(s.last[1]) }));
    spread(endItems, mode === "two" ? lineH * 2 + 2 : lineH + 1, 6, chart.height + 4);
    endItems.forEach(({ s, at }) => {
      const node = chart.g.append("text").attr("class", "direct-label").attr("x", chart.width + 8).attr("y", at + 4).attr("text-anchor", "start").attr("fill", s.c.line);
      if (mode === "two") {
        node.attr("y", at - 3);
        node.append("tspan").text(s.name);
        node.append("tspan").attr("x", chart.width + 8).attr("dy", lineH).text(s.value);
      } else node.text(`${s.name}: ${s.value}`);
    });
    // Series that stop early, or labels too long for the margin: label above the series' own last point.
    // Put the label on the side of the point that has no other line: below it if another series is higher there.
    const valueAt = (s, at) => s.pts.find(([a]) => Math.abs(a - at) < 1e-9)?.[1];
    const inner = series.filter((s) => mode === "inside" || !atEnd(s)).map((s) => {
      const below = series.some((o) => o !== s && valueAt(o, s.last[0]) !== undefined && valueAt(o, s.last[0]) >= s.last[1]);
      return { s, y: y(s.last[1]) + (below ? 18 : -8) };
    });
    spread(inner, lineH + 1, 10, chart.height - 2);
    inner.forEach(({ s, at }) => {
      const px = x(s.last[0]);
      const anchor = px > chart.width * 0.6 ? "end" : "start";
      chart.g.append("text").attr("class", "direct-label").attr("x", px + (anchor === "end" ? -4 : 6)).attr("y", at).attr("text-anchor", anchor).attr("fill", s.c.line).text(`${s.name}: ${s.value}`);
    });
  };

  widgets.bar = function (host, p, visual) {
    const color = palette();
    const ui = layout(host);
    ui.readout.remove(); ui.controls.remove();
    const f = formatter(p.format, p.digits);
    const n = p.categories.length;
    const horizontal = p.horizontal !== false;
    const narrowHost = (ui.plot.clientWidth || 640) < 560;
    const lo = Math.min(0, ...p.values); const hi = Math.max(0, ...p.values);
    const v = d3.scaleLinear().domain([lo, hi]).nice();
    const tf = p.tickFormat || p.tickDigits !== undefined ? formatter(p.tickFormat || p.format, p.tickDigits) : tickFormat(p.format || "pct", v, 5);
    // Pass 1 measures category and tick text, pass 2 sets the left margin so that no text passes the SVG edge.
    const options = { width: 640, height: horizontal ? (narrowHost ? Math.round((90 + n * 60) / 0.9) : 40 + n * 36) : 320, alt: visual.alt, narrowRight: 64 };
    const probe = frame(ui.plot, options);
    const ticks = v.ticks(5).map(tf);
    // Value labels of negative bars sit left of the bar end, so the bar that starts at the axis edge needs room for them.
    const negW = horizontal && lo < 0 ? Math.ceil(measure(probe, p.values.filter((val) => v(val) <= v(0) && val === lo).map(f))) + 10 : 0;
    const left = horizontal
      ? (probe.narrow ? Math.max(8, Math.ceil(measure(probe, ticks.slice(0, 1), "tick-probe") / 2) + 4, negW) : Math.min(300, Math.max(150, Math.ceil(measure(probe, p.categories, "tick-probe")) + 16)) + negW)
      : Math.max(60, Math.ceil(measure(probe, ticks, "tick-probe")) + (probe.narrow ? 14 : 34));
    ui.plot.innerHTML = "";
    const chart = frame(ui.plot, { ...options, narrowLeft: Math.max(62, left), margin: horizontal ? { left, right: 70, bottom: narrowHost ? 54 : 36 } : { left } });
    // On phones the category label sits above its bar, so the gap between bars must hold one line of text.
    const band = d3.scaleBand().domain(p.categories).paddingInner(horizontal && chart.narrow ? 0.62 : 0.45).paddingOuter(horizontal && chart.narrow ? 0.5 : 0.3);
    const base = palette()[p.role || "return"];
    const isHi = (cat, i) => (p.highlight === undefined ? true : p.highlight === cat || p.highlight === i);
    if (horizontal) {
      v.range([0, chart.width]); band.range([0, chart.height]);
      chart.g.append("g").attr("class", "grid").call(d3.axisBottom(v).ticks(5).tickSize(chart.height).tickFormat("")).attr("transform", "translate(0,0)");
      chart.g.append("g").attr("transform", `translate(0,${chart.height})`).call(d3.axisBottom(v).ticks(5).tickFormat(tf).tickSizeOuter(0));
      p.categories.forEach((cat, i) => {
        const c = isHi(cat, i) ? base : color.context;
        const val = p.values[i];
        chart.g.append("rect").attr("x", v(Math.min(0, val))).attr("y", band(cat)).attr("width", Math.abs(v(val) - v(0))).attr("height", band.bandwidth()).attr("fill", c.fill).attr("stroke", c.line);
        if (chart.narrow) chart.g.append("text").attr("x", 0).attr("y", band(cat) - 7).attr("text-anchor", "start").text(cat);
        else chart.g.append("text").attr("x", -8 - negW).attr("y", band(cat) + band.bandwidth() / 2 + 4).attr("text-anchor", "end").text(cat);
        chart.g.append("text").attr("class", "direct-label").attr("x", v(val) + (val < 0 ? -6 : 6)).attr("y", band(cat) + band.bandwidth() / 2 + 4).attr("text-anchor", val < 0 ? "end" : "start").attr("fill", c.line).text(f(val));
      });
      chart.g.append("line").attr("x1", v(0)).attr("x2", v(0)).attr("y1", 0).attr("y2", chart.height).attr("stroke", color.annotation);
      if (p.xLabel) chart.g.append("text").attr("class", "axis-label").attr("x", chart.width).attr("y", chart.height + (chart.narrow ? 46 : 32)).attr("text-anchor", "end").text(p.xLabel);
    } else {
      v.range([chart.height, 0]); band.range([0, chart.width]);
      axes(chart, band, v, { yFormat: tf, yLabel: p.yLabel, xLabel: p.xLabel });
      p.categories.forEach((cat, i) => {
        const c = isHi(cat, i) ? base : color.context;
        const val = p.values[i];
        chart.g.append("rect").attr("x", band(cat)).attr("y", v(Math.max(0, val))).attr("width", band.bandwidth()).attr("height", Math.abs(v(val) - v(0))).attr("fill", c.fill).attr("stroke", c.line);
        chart.g.append("text").attr("class", "direct-label").attr("x", band(cat) + band.bandwidth() / 2).attr("y", v(val) + (val < 0 ? 16 : -6)).attr("text-anchor", "middle").attr("fill", c.line).text(f(val));
      });
    }
  };

  widgets.scatter = function (host, p, visual) {
    const color = palette();
    const ui = layout(host);
    ui.controls.remove();
    const chart = frame(ui.plot, { width: 640, height: 360, alt: visual.alt });
    const xs = p.points.map((d) => d.x); const ys = p.points.map((d) => d.y);
    const padX = (Math.max(...xs) - Math.min(...xs)) * 0.1 || 1; const padY = (Math.max(...ys) - Math.min(...ys)) * 0.1 || 1;
    const x = d3.scaleLinear().domain([Math.min(...xs) - padX, Math.max(...xs) + padX]).nice().range([0, chart.width]);
    const y = d3.scaleLinear().domain([Math.min(...ys) - padY, Math.max(...ys) + padY]).nice().range([chart.height, 0]);
    const f = formatter(p.format, p.digits);
    axes(chart, x, y, { xLabel: p.xLabel, yLabel: p.yLabel, xFormat: f, yFormat: f });
    p.points.forEach((d) => { dot(chart.g, x(d.x), y(d.y), d.role || "context", 4); if (d.label) label(chart, x(d.x), y(d.y), d.label, { color: color.annotation }); });
    if (p.fit !== false) {
      const mx = d3.mean(xs); const my = d3.mean(ys);
      const slope = d3.sum(xs.map((v, i) => (v - mx) * (ys[i] - my))) / d3.sum(xs.map((v) => (v - mx) ** 2));
      const intercept = my - slope * mx;
      const [a, b] = x.domain();
      line(chart.g, [[a, intercept + slope * a], [b, intercept + slope * b]], x, y, color.return.line, { width: 3 });
      label(chart, x(b), y(intercept + slope * b), `${p.fitLabel || "Slope"} = ${slope.toFixed(2)}`, { anchor: "end", dy: -10, color: color.return.line });
      ui.readout.innerHTML = p.readout || `Line of best fit: y = ${intercept.toFixed(2)} + ${slope.toFixed(2)}x.`;
    } else ui.readout.remove();
  };
})();
