/*
  Matrix and distribution widgets.

  heatmap       params: { rows: [..], cols: [..], values: [[..], ..], format, digits, role, rowLabel, colLabel, highlight: [r, c], showValues }
                One row of values for each row label. Darker cells have larger values. Use it for attention weights,
                confusion matrices, partition skew, or drift by feature. highlight marks one cell with an outline.
  distribution  params: { bins: [..], series: [{ label, values: [..], role }], xLabel, yLabel, format, digits, markers: [{ at, label }] }
                Overlaid histograms on shared bins. Draw the reference series first (context) and the subject series second.
                markers draw a dashed line at a bin label or index, for example "p95".
*/
(function () {
  const { d3, palette, formatter, frame, axes, layout, measure, tickFormat, widgets, schemas } = window.NotesViz;
  const FORMATS = ["pct", "num", "int", "ms", "s", "gb"];

  schemas.heatmap = {
    params: { rows: { type: "array", required: true }, cols: { type: "array", required: true }, values: { type: "array", required: true }, format: { type: "string", oneOf: FORMATS }, digits: { type: "number" }, role: { type: "string" }, rowLabel: { type: "string" }, colLabel: { type: "string" }, highlight: { type: "array" }, showValues: { type: "boolean" } },
    check: (p) => [
      ...((p.values || []).length === (p.rows || []).length ? [] : ["values must have one row for each row label"]),
      ...(p.values || []).flatMap((r, i) => (Array.isArray(r) && r.length === (p.cols || []).length && r.every((v) => typeof v === "number") ? [] : [`values[${i}] must have one number for each column`])),
      ...((p.rows || []).length <= 12 && (p.cols || []).length <= 12 ? [] : ["heatmap is limited to 12 rows and 12 columns"]),
    ],
    sample: {
      title: "\"it\" attends most to \"animal\"",
      caption: "Self-attention weights of one head for a short sentence.",
      alt: "In the row for it, the largest weight, 0.62, is on animal. The other weights are below 0.15.",
      params: {
        rows: ["The", "animal", "was", "tired", "it"],
        cols: ["The", "animal", "was", "tired", "it"],
        values: [[0.5, 0.2, 0.1, 0.1, 0.1], [0.1, 0.6, 0.1, 0.1, 0.1], [0.1, 0.3, 0.4, 0.1, 0.1], [0.05, 0.3, 0.15, 0.4, 0.1], [0.05, 0.62, 0.08, 0.13, 0.12]],
        format: "num", digits: 2, rowLabel: "Query token", colLabel: "Key token", highlight: [4, 1],
      },
    },
  };

  widgets.heatmap = function (host, p, visual) {
    const color = palette();
    const ui = layout(host);
    ui.controls.remove(); ui.readout.remove();
    const f = formatter(p.format, p.digits);
    const flat = p.values.flat();
    const role = color[p.role || "primary"] || color.primary;
    const scale = d3.scaleLinear().domain([Math.min(0, ...flat), Math.max(...flat)]).range([color.surface, role.line]).interpolate(d3.interpolateRgb);
    const probeChart = frame(ui.plot, { width: 640, height: 100 });
    const rowW = Math.ceil(measure(probeChart, p.rows, "tick-probe"));
    const colW = Math.ceil(measure(probeChart, p.cols, "tick-probe"));
    ui.plot.innerHTML = "";
    const narrow = (ui.plot.clientWidth || 640) < 560;
    const outer = narrow ? 420 : 640;
    const rotate = colW > (outer - rowW - 40) / p.cols.length - 6;
    const top = (rotate ? Math.min(140, colW * 0.75) + 16 : 30) + (p.colLabel ? 22 : 0);
    const left = rowW + 16 + (p.rowLabel ? 22 : 0);
    const cell = Math.min(narrow ? 72 : 64, Math.floor((outer - left - 16) / p.cols.length));
    const height = top + cell * p.rows.length + 16;
    const chart = frame(ui.plot, { width: outer, height: narrow ? height / 0.9 : height, alt: visual.alt, margin: { top, left, right: 16, bottom: 16 }, narrowLeft: left, narrowRight: 16 });
    const g = chart.g;
    p.values.forEach((row, r) => row.forEach((v, c) => {
      g.append("rect").attr("x", c * cell).attr("y", r * cell).attr("width", cell - 2).attr("height", cell - 2).attr("rx", 2).attr("fill", scale(v)).attr("stroke", color.grid);
      if (p.showValues !== false) {
        const dark = d3.hsl(scale(v)).l < 0.55;
        g.append("text").attr("class", "cell-value").attr("x", c * cell + cell / 2 - 1).attr("y", r * cell + cell / 2 + 4).attr("text-anchor", "middle").style("fill", dark ? color.surface : color.ink).text(f(v));
      }
    }));
    if (Array.isArray(p.highlight)) {
      const [r, c] = p.highlight;
      g.append("rect").attr("x", c * cell - 2).attr("y", r * cell - 2).attr("width", cell + 2).attr("height", cell + 2).attr("rx", 3).attr("fill", "none").attr("stroke", color.annotation).attr("stroke-width", 2.5);
    }
    p.rows.forEach((name, r) => g.append("text").attr("x", -8).attr("y", r * cell + cell / 2 + 4).attr("text-anchor", "end").text(name));
    p.cols.forEach((name, c) => {
      const t = g.append("text").attr("text-anchor", rotate ? "start" : "middle").text(name);
      if (rotate) t.attr("transform", `translate(${c * cell + cell / 2 + 4},-8) rotate(-55)`);
      else t.attr("x", c * cell + cell / 2 - 1).attr("y", -8);
    });
    if (p.colLabel) g.append("text").attr("class", "axis-label").attr("x", 0).attr("y", -top + 14).text(p.colLabel);
    if (p.rowLabel) g.append("text").attr("class", "axis-label").attr("transform", "rotate(-90)").attr("x", 0).attr("y", -left + 14).attr("text-anchor", "end").text(p.rowLabel);
  };

  schemas.distribution = {
    params: { bins: { type: "array", required: true }, series: { type: "array", required: true }, xLabel: { type: "string" }, yLabel: { type: "string" }, format: { type: "string", oneOf: FORMATS }, digits: { type: "number" }, markers: { type: "array" } },
    check: (p) => [
      ...((p.series || []).length >= 1 && (p.series || []).length <= 3 ? [] : ["series must have 1 to 3 items"]),
      ...(p.series || []).flatMap((s, i) => (Array.isArray(s.values) && s.values.length === (p.bins || []).length ? [] : [`series[${i}].values must have one value for each bin`])),
    ],
    sample: {
      title: "Live inputs drifted to higher values than the training data",
      caption: "Distribution of one feature at training time and in production.",
      alt: "The training distribution peaks at 30 to 40. The production distribution peaks at 50 to 60.",
      params: {
        bins: ["0-10", "10-20", "20-30", "30-40", "40-50", "50-60", "60-70", "70-80"],
        series: [{ label: "Training", values: [2, 8, 18, 26, 22, 14, 7, 3], role: "context" }, { label: "Production", values: [1, 3, 7, 13, 20, 27, 19, 10], role: "cost" }],
        xLabel: "Feature value", yLabel: "Share of rows (%)", format: "pct", digits: 0, markers: [{ at: "50-60", label: "New peak" }],
      },
    },
  };

  widgets.distribution = function (host, p, visual) {
    const color = palette();
    const ui = layout(host);
    ui.controls.remove(); ui.readout.remove();
    const all = p.series.flatMap((s) => s.values);
    const y = d3.scaleLinear().domain([0, Math.max(...all) * 1.15]).nice();
    const tf = tickFormat(p.format, y, 5);
    const chart = frame(ui.plot, { width: 640, height: 320, alt: visual.alt, margin: { right: 24, top: 28 } });
    const x = d3.scaleBand().domain(p.bins.map(String)).range([0, chart.width]).paddingInner(0.08).paddingOuter(0.04);
    y.range([chart.height, 0]);
    axes(chart, x, y, { xLabel: p.xLabel, yLabel: p.yLabel, yFormat: tf });
    // The subject series (last) is filled. Reference series draw on top as outlines, so neither hides the other.
    const order = [p.series.length - 1, ...p.series.map((_, k) => k).slice(0, -1)];
    order.forEach((k) => {
      const s = p.series[k];
      const subject = k === p.series.length - 1;
      const c = color[s.role || (subject ? "primary" : "context")];
      p.bins.forEach((b, i) => {
        const r = chart.g.append("rect").attr("x", x(String(b))).attr("y", y(s.values[i])).attr("width", x.bandwidth()).attr("height", chart.height - y(s.values[i]));
        if (subject) r.attr("fill", c.fill).attr("fill-opacity", 0.6).attr("stroke", c.line).attr("stroke-width", 1.5);
        else r.attr("fill", "none").attr("stroke", color.annotation).attr("stroke-width", 2).attr("stroke-dasharray", k === 0 ? null : "5 3");
      });
      const peak = s.values.indexOf(Math.max(...s.values));
      chart.g.append("text").attr("class", "direct-label").attr("x", x(String(p.bins[peak])) + x.bandwidth() / 2).attr("y", y(s.values[peak]) - 8).attr("text-anchor", "middle").text(s.label);
    });
    (p.markers || []).forEach((m) => {
      const key = typeof m.at === "number" ? String(p.bins[m.at]) : String(m.at);
      const px = x(key) + x.bandwidth() / 2;
      chart.g.append("line").attr("x1", px).attr("x2", px).attr("y1", -12).attr("y2", chart.height).attr("stroke", color.annotation).attr("stroke-dasharray", "4 3");
      chart.g.append("text").attr("class", "annotation").attr("x", px + 4).attr("y", -16).text(m.label);
    });
  };
})();
