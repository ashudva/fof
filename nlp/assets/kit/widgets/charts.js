/*
  General charts.

  line     params: { x: [..], series: [{ label, values: [..], role }], xLabel, yLabel, format, digits, zero, points, emphasis, tickFormat, tickDigits, labelWidth }
           x values are numbers or category strings. A series can stop early (null values at the end).
           End labels sit in a right margin that fits them, spaced so that they do not collide.
  bar      params: { categories: [..], values: [..], role, highlight, xLabel, yLabel, format, digits, horizontal (default true), tickFormat, tickDigits }
  scatter  params: { points: [{ x, y, label, role }], xLabel, yLabel, format, digits, fit, fitLabel, hideTicks }
           hideTicks: true for axes with no unit (for example, two embedding dimensions after PCA).

  format is one of pct (values already in percent), num, int, ms, s, gb. Default num.
*/
(function () {
  const { d3, palette, formatter, frame, axes, label, layout, line, dot, measure, spread, tickFormat, widgets, schemas } = window.NotesViz;
  const FORMATS = ["pct", "num", "int", "ms", "s", "gb"];
  const sameLength = (p, a, b) => (Array.isArray(p[a]) && Array.isArray(p[b]) && p[a].length !== p[b].length ? [`${a} and ${b} must have the same length`] : []);

  schemas.line = {
    params: { x: { type: "array", required: true }, series: { type: "array", required: true }, xLabel: { type: "string" }, yLabel: { type: "string" }, format: { type: "string", oneOf: FORMATS }, digits: { type: "number" }, zero: { type: "boolean" }, points: { type: "boolean" }, emphasis: { type: "number" }, tickFormat: { type: "string", oneOf: FORMATS }, tickDigits: { type: "number" }, labelWidth: { type: "number" } },
    check: (p) => (p.series || []).flatMap((s, i) => [
      ...(typeof s.label === "string" ? [] : [`series[${i}].label must be a string`]),
      ...(Array.isArray(s.values) && s.values.length === (p.x || []).length ? [] : [`series[${i}].values must have one value for each x`]),
    ]),
    sample: {
      title: "Vocabulary grows fast at first, then slows (Heaps' law)",
      caption: "Unique words against corpus size for two corpora.",
      alt: "Both lines rise steeply for the first 20,000 tokens and then flatten. The news corpus stays above the fiction corpus.",
      params: { x: [0, 10, 20, 40, 80, 160], series: [{ label: "News", values: [0, 3.1, 4.8, 7.0, 10.2, 14.6] }, { label: "Fiction", values: [0, 2.4, 3.6, 5.2, 7.4, 10.5] }], xLabel: "Tokens (thousands)", yLabel: "Unique words (thousands)", format: "num", digits: 1, zero: true },
    },
  };

  widgets.line = function (host, p, visual) {
    const color = palette();
    const ui = layout(host);
    ui.readout.remove(); ui.controls.remove();
    const values = p.series.flatMap((item) => item.values.filter((v) => v !== null && v !== undefined));
    const numericX = typeof p.x[0] === "number";
    const xs = p.x.map((v, i) => (numericX ? v : i));
    const lo = Math.min(...values); const hi = Math.max(...values); const pad = (hi - lo) * 0.1 || 1;
    const y = d3.scaleLinear().domain([p.zero ? Math.min(0, lo) : lo - pad, hi + pad]).nice();
    const x = d3.scaleLinear().domain(d3.extent(xs));
    const f = formatter(p.format, p.digits);
    const tf = p.tickFormat || p.tickDigits !== undefined ? formatter(p.tickFormat || p.format, p.tickDigits) : tickFormat(p.format, y, 5);
    const series = p.series.map((item, index) => {
      const emphasis = p.emphasis === undefined ? index === 0 : p.emphasis === index;
      const pts = item.values.map((v, i) => [xs[i], v]).filter(([, v]) => v !== null && v !== undefined);
      return { item, emphasis, c: color[item.role || (emphasis ? "primary" : "context")], pts, last: pts.at(-1), name: item.label, value: f(pts.at(-1)[1]) };
    });
    const xMax = x.domain()[1];
    const atEnd = (s) => Math.abs(s.last[0] - xMax) < 1e-9;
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
    axes(chart, x, y, { xLabel: p.xLabel, yLabel: p.yLabel, yFormat: tf, xFormat: numericX ? null : (i) => p.x[i] ?? "", xTicks: Math.min(p.x.length, 8) });
    series.forEach((s) => {
      line(chart.g, s.pts, x, y, s.c.line, { width: s.emphasis ? 3 : 2 });
      if (p.points !== false && s.pts.length <= 20) s.pts.forEach(([a, b]) => chart.g.append("circle").attr("cx", x(a)).attr("cy", y(b)).attr("r", 3).attr("fill", s.c.line));
    });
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

  schemas.bar = {
    params: { categories: { type: "array", required: true }, values: { type: "array", required: true }, role: { type: "string" }, xLabel: { type: "string" }, yLabel: { type: "string" }, format: { type: "string", oneOf: FORMATS }, digits: { type: "number" }, horizontal: { type: "boolean" }, highlight: {}, tickFormat: { type: "string", oneOf: FORMATS }, tickDigits: { type: "number" } },
    check: (p) => [...sameLength(p, "categories", "values"), ...((p.values || []).every((v) => typeof v === "number") ? [] : ["values must be numbers"])],
    sample: {
      title: "Parquet reads the same data in a fraction of the CSV time",
      caption: "Scan time for one column of a 10 GB table.",
      alt: "CSV takes 42 seconds, Avro 30 seconds, and Parquet 6 seconds to scan one column.",
      params: { categories: ["CSV", "Avro", "Parquet"], values: [42, 30, 6], highlight: "Parquet", format: "s", digits: 0, xLabel: "Scan time (s)", role: "good" },
    },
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
    const tf = p.tickFormat || p.tickDigits !== undefined ? formatter(p.tickFormat || p.format, p.tickDigits) : tickFormat(p.format, v, 5);
    const options = { width: 640, height: horizontal ? (narrowHost ? Math.round((90 + n * 60) / 0.9) : 40 + n * 36) : 320, alt: visual.alt, narrowRight: 64 };
    const probe = frame(ui.plot, options);
    const ticks = v.ticks(5).map(tf);
    const negW = horizontal && lo < 0 ? Math.ceil(measure(probe, p.values.filter((val) => val === lo).map(f))) + 10 : 0;
    const left = horizontal
      ? (probe.narrow ? Math.max(8, Math.ceil(measure(probe, ticks.slice(0, 1), "tick-probe") / 2) + 4, negW) : Math.min(300, Math.max(150, Math.ceil(measure(probe, p.categories, "tick-probe")) + 16)) + negW)
      : Math.max(60, Math.ceil(measure(probe, ticks, "tick-probe")) + (probe.narrow ? 14 : 34));
    ui.plot.innerHTML = "";
    const chart = frame(ui.plot, { ...options, narrowLeft: Math.max(62, left), margin: horizontal ? { left, right: 70, bottom: narrowHost ? 54 : 36 } : { left } });
    // On phones the category label sits above its bar, so the gap between bars must hold one line of text.
    const band = d3.scaleBand().domain(p.categories).paddingInner(horizontal && chart.narrow ? 0.62 : 0.45).paddingOuter(horizontal && chart.narrow ? 0.5 : 0.3);
    const base = color[p.role || "primary"] || color.primary;
    const isHi = (cat, i) => (p.highlight === undefined ? true : p.highlight === cat || p.highlight === i || (Array.isArray(p.highlight) && p.highlight.includes(cat)));
    if (horizontal) {
      v.range([0, chart.width]); band.range([0, chart.height]);
      chart.g.append("g").attr("class", "grid").call(d3.axisBottom(v).ticks(5).tickSize(chart.height).tickFormat(""));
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

  schemas.scatter = {
    params: { points: { type: "array", required: true }, xLabel: { type: "string" }, yLabel: { type: "string" }, format: { type: "string", oneOf: FORMATS }, digits: { type: "number" }, fit: { type: "boolean" }, fitLabel: { type: "string" }, readout: { type: "string" }, hideTicks: { type: "boolean" } },
    check: (p) => (p.points || []).flatMap((d, i) => (typeof d.x === "number" && typeof d.y === "number" ? [] : [`points[${i}] needs numeric x and y`])),
    sample: {
      title: "Words with similar meaning sit close together",
      caption: "Word vectors projected to two dimensions.",
      alt: "King, queen, man, and woman form one group. Paris and France form a second group far from the first.",
      params: { points: [{ x: 1.0, y: 2.1, label: "king", role: "primary" }, { x: 1.3, y: 1.2, label: "queen", role: "primary" }, { x: 2.1, y: 2.3, label: "man" }, { x: 2.4, y: 1.4, label: "woman" }, { x: -2.0, y: -1.6, label: "Paris", role: "data" }, { x: -1.4, y: -2.2, label: "France", role: "data" }], xLabel: "Dimension 1", yLabel: "Dimension 2", hideTicks: true, fit: false },
    },
  };

  widgets.scatter = function (host, p, visual) {
    const color = palette();
    const ui = layout(host);
    ui.controls.remove();
    const chart = frame(ui.plot, { width: 640, height: 360, alt: visual.alt });
    const xs = p.points.map((d) => d.x); const ys = p.points.map((d) => d.y);
    const padX = (Math.max(...xs) - Math.min(...xs)) * 0.12 || 1; const padY = (Math.max(...ys) - Math.min(...ys)) * 0.12 || 1;
    const x = d3.scaleLinear().domain([Math.min(...xs) - padX, Math.max(...xs) + padX]).nice().range([0, chart.width]);
    const y = d3.scaleLinear().domain([Math.min(...ys) - padY, Math.max(...ys) + padY]).nice().range([chart.height, 0]);
    const f = formatter(p.format, p.digits);
    axes(chart, x, y, { xLabel: p.xLabel, yLabel: p.yLabel, xFormat: f, yFormat: f, grid: !p.hideTicks, ticks: !p.hideTicks });
    p.points.forEach((d) => dot(chart.g, x(d.x), y(d.y), d.role || "context", 5));
    const taken = p.points.map((d) => ({ x: x(d.x) - 6, y: y(d.y) - 6, width: 12, height: 12 }));
    const hits = (a, b) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
    const spots = [["start", 9, -8], ["end", -9, -8], ["start", 9, 18], ["end", -9, 18], ["middle", 0, -12], ["middle", 0, 24]];
    p.points.filter((d) => d.label).forEach((d) => {
      const node = chart.g.append("text").attr("class", "direct-label").text(d.label);
      let box;
      for (const [anchor, dx, dy] of spots) {
        node.attr("text-anchor", anchor).attr("x", x(d.x) + dx).attr("y", y(d.y) + dy);
        box = node.node().getBBox();
        const inside = box.x >= 0 && box.x + box.width <= chart.width && box.y >= 0;
        if (inside && !taken.some((t) => hits(box, t))) break;
      }
      taken.push(box);
    });
    if (p.fit) {
      const mx = d3.mean(xs); const my = d3.mean(ys);
      const slope = d3.sum(xs.map((v, i) => (v - mx) * (ys[i] - my))) / d3.sum(xs.map((v) => (v - mx) ** 2));
      const intercept = my - slope * mx;
      const [a, b] = x.domain();
      line(chart.g, [[a, intercept + slope * a], [b, intercept + slope * b]], x, y, color.primary.line, { width: 3 });
      label(chart, x(b), y(intercept + slope * b), `${p.fitLabel || "Slope"} = ${slope.toFixed(2)}`, { anchor: "end", dy: -10, color: color.primary.line });
      ui.readout.innerHTML = p.readout || `Line of best fit: y = ${intercept.toFixed(2)} + ${slope.toFixed(2)}x.`;
    } else ui.readout.remove();
  };
})();
