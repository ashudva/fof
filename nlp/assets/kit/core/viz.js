/*
  NotesViz: shared chart helpers for every course notes widget.
  Library: D3 v7 (window.d3). A widget file registers two things:
    NotesViz.widgets[name] = (host, params, visual) => void
    NotesViz.schemas[name] = { params: { key: { type, required } }, check(params) -> [errors], sample: { title, caption, alt, params } }
  The generic test validates every visual against its schema. The gallery renders every sample.
  Defaults follow notes-kit/style-guide.md section 8: direct labels, light gridlines, one accent role,
  axis labels with units, responsive viewBox, text alternative on every chart.
*/
(function () {
  const d3 = window.d3;
  const css = (name, fallback) => (getComputedStyle(document.documentElement).getPropertyValue(name) || "").trim() || fallback;
  const ROLES = ["primary", "data", "model", "good", "cost", "context"];

  function palette() {
    const color = {};
    for (const role of ROLES) color[role] = { fill: css(`--nk-${role}`, "#8DA2FF"), line: css(`--nk-${role}-line`, "#6C82FF"), tint: css(`--nk-${role}-tint`, "#EDF3FE") };
    color.annotation = css("--nk-annotation", "#4A4C53");
    color.grid = css("--nk-grid", "#DBDCDD");
    color.ink = css("--ink", "#21242C");
    color.muted = css("--ink-muted", "#5F6167");
    color.surface = css("--surface", "#FFFFFF");
    return color;
  }

  // Number formats: pct (value already in percent), num, int, ms, s, gb, raw (strings as they are).
  const fmt = {
    pct: (v, d = 1) => `${Number(v).toFixed(d)}%`,
    num: (v, d = 2) => Number(v).toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d }),
    int: (v) => Math.round(Number(v)).toLocaleString("en-US"),
    ms: (v, d = 0) => `${Number(v).toFixed(d)} ms`,
    s: (v, d = 1) => `${Number(v).toFixed(d)} s`,
    gb: (v, d = 1) => `${Number(v).toFixed(d)} GB`,
    raw: (v) => String(v),
  };
  const formatter = (name = "num", digits) => (v) => (fmt[name] || fmt.num)(Math.abs(v) < 1e-9 ? 0 : v, digits);
  function tickFormat(name, scale, count = 5) {
    if (name === "int" || name === "raw") return formatter("int");
    const [a, b] = scale.domain();
    const digits = Math.min(4, d3.precisionFixed(Math.abs(d3.tickStep(a, b, count)) || 1));
    return formatter(name || "num", digits);
  }

  /** Responsive SVG. Narrow hosts (phones) get a smaller viewBox, so text stays readable. */
  function frame(host, options = {}) {
    const narrow = (host.clientWidth || 640) < 560;
    const outerWidth = narrow ? 420 : options.width || 640;
    const outerHeight = Math.round((options.height || 360) * (narrow ? 0.9 : 1));
    const margin = Object.assign({ top: 16, right: 24, bottom: 48, left: 60 }, options.margin || {});
    if (narrow) { margin.top = Math.max(margin.top, 28); margin.bottom = Math.max(margin.bottom, 56); margin.left = Math.min(margin.left, options.narrowLeft ?? 62); margin.right = Math.min(margin.right, options.narrowRight ?? 24); }
    const svg = d3.select(host).append("svg")
      .attr("class", `nk-chart${narrow ? " narrow" : ""}`)
      .attr("viewBox", `0 0 ${outerWidth} ${outerHeight}`)
      .attr("preserveAspectRatio", "xMidYMid meet")
      .attr("role", "img");
    if (options.alt) svg.attr("aria-label", options.alt);
    const g = svg.append("g").attr("transform", `translate(${margin.left},${margin.top})`);
    return { svg, g, narrow, width: outerWidth - margin.left - margin.right, height: outerHeight - margin.top - margin.bottom, margin };
  }

  /** Axes with light gridlines and unit labels. */
  function axes(chart, x, y, options = {}) {
    const { g, width, height } = chart;
    const xTicks = options.xTicks ?? 6;
    const yTicks = options.yTicks ?? 5;
    if (options.grid !== false) g.append("g").attr("class", "grid").call(d3.axisLeft(y).ticks(yTicks).tickSize(-width).tickFormat(""));
    const xAxis = (x.bandwidth ? d3.axisBottom(x) : d3.axisBottom(x).ticks(xTicks)).tickSizeOuter(0);
    if (options.xFormat) xAxis.tickFormat(options.xFormat);
    const yAxis = d3.axisLeft(y).ticks(yTicks).tickSizeOuter(0);
    if (options.yFormat) yAxis.tickFormat(options.yFormat);
    const xg = g.append("g").attr("class", "x-axis").attr("transform", `translate(0,${options.xAt ?? height})`).call(xAxis);
    const yg = g.append("g").attr("class", "y-axis").call(yAxis);
    xg.selectAll(".tick line").attr("y2", 4);
    if (options.ticks === false) { xg.selectAll(".tick").remove(); yg.selectAll(".tick").remove(); }
    if (chart.narrow) wrapTicks(xg, width);
    if (options.xLabel) g.append("text").attr("class", "axis-label").attr("x", width).attr("y", height + (chart.narrow ? 46 : 38)).attr("text-anchor", "end").text(options.xLabel);
    if (options.yLabel && chart.narrow) g.append("text").attr("class", "axis-label").attr("x", -chart.margin.left + 2).attr("y", -14).attr("text-anchor", "start").text(options.yLabel);
    else if (options.yLabel) {
      const tickWidth = d3.max(yg.selectAll(".tick text").nodes(), (node) => node.getComputedTextLength?.() || 0) || 0;
      const offset = Math.min(chart.margin.left - 12, Math.max(chart.margin.left - 14, tickWidth + 20));
      g.append("text").attr("class", "axis-label").attr("transform", "rotate(-90)").attr("x", 0).attr("y", -offset).attr("text-anchor", "end").text(options.yLabel);
    }
  }

  /** Category ticks that do not fit their slot break onto two lines at the middle space. */
  function wrapTicks(axisGroup, width) {
    const nodes = axisGroup.selectAll(".tick text").nodes();
    const slot = nodes.length > 1 ? width / nodes.length : width;
    nodes.forEach((node) => {
      const words = node.textContent.split(" ");
      if (words.length < 2 || node.getComputedTextLength() <= slot - 4) return;
      const cut = Math.ceil(words.length / 2);
      const t = d3.select(node).text(null);
      t.append("tspan").attr("x", 0).text(words.slice(0, cut).join(" "));
      t.append("tspan").attr("x", 0).attr("dy", "1.1em").text(words.slice(cut).join(" "));
    });
  }

  /** Widest rendered width of the texts, in SVG units, with the class and font of this chart. */
  function measure(chart, texts, className = "direct-label") {
    const probe = chart.svg.append("text").attr("class", className).attr("visibility", "hidden");
    const widths = texts.map((text) => { probe.text(text); return probe.node().getComputedTextLength(); });
    probe.remove();
    return Math.max(0, ...widths);
  }

  /** Direct label next to a point, kept inside the plot area. */
  function label(chart, x, y, text, options = {}) {
    const { g, width, height } = chart;
    const anchor = options.anchor || (x > width * 0.75 ? "end" : "start");
    const dx = options.dx ?? (anchor === "end" ? -8 : anchor === "middle" ? 0 : 8);
    const dy = options.dy ?? -8;
    return g.append("text")
      .attr("class", `direct-label ${options.className || ""}`)
      .attr("x", Math.max(0, Math.min(width, x)) + dx)
      .attr("y", Math.max(10, Math.min(height - 2, y)) + dy)
      .attr("text-anchor", anchor)
      .attr("fill", options.color || palette().ink)
      .text(text);
  }

  /** Moves label centres apart by at least gap, inside [lo, hi]. */
  function spread(items, gap, lo, hi) {
    const sorted = [...items].sort((a, b) => a.y - b.y);
    sorted.forEach((item, i) => { item.at = i ? Math.max(item.y, sorted[i - 1].at + gap) : Math.max(item.y, lo); });
    for (let i = sorted.length - 1; i >= 0; i -= 1) sorted[i].at = Math.min(sorted[i].at, i === sorted.length - 1 ? hi : sorted[i + 1].at - gap);
    return items;
  }

  /** Slider control (one of at most two for each widget). */
  function slider(controls, options) {
    const id = `viz-${Math.random().toString(36).slice(2, 9)}`;
    const wrap = document.createElement("div");
    wrap.className = "viz-control";
    wrap.innerHTML = `<label for="${id}">${options.label}</label><input id="${id}" type="range" min="${options.min}" max="${options.max}" step="${options.step}" value="${options.value}"><output for="${id}"></output>`;
    controls.appendChild(wrap);
    const input = wrap.querySelector("input");
    const output = wrap.querySelector("output");
    const update = () => { const value = Number(input.value); output.textContent = options.format ? options.format(value) : value; options.onInput(value); };
    input.addEventListener("input", update);
    requestAnimationFrame(update);
    return input;
  }

  /** Segmented toggle with 2 to 4 choices. */
  function toggle(controls, options) {
    const wrap = document.createElement("div");
    wrap.className = "viz-toggle";
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", options.label);
    for (const choice of options.choices) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = choice.label;
      button.dataset.value = choice.value;
      button.setAttribute("aria-pressed", String(choice.value === options.value));
      button.addEventListener("click", () => {
        wrap.querySelectorAll("button").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
        options.onChange(choice.value);
      });
      wrap.appendChild(button);
    }
    controls.appendChild(wrap);
    requestAnimationFrame(() => options.onChange(options.value));
    return wrap;
  }

  /** Standard widget layout: controls row, readout, plot host. */
  function layout(host) {
    host.innerHTML = "";
    const controls = document.createElement("div");
    controls.className = "viz-controls";
    const readout = document.createElement("p");
    readout.className = "viz-readout";
    readout.setAttribute("aria-live", "polite");
    const plot = document.createElement("div");
    plot.className = "viz-plot";
    host.append(controls, readout, plot);
    return { controls, readout, plot };
  }

  function line(g, data, x, y, color, options = {}) {
    return g.append("path").datum(data)
      .attr("fill", "none").attr("stroke", color).attr("stroke-width", options.width || 2)
      .attr("stroke-dasharray", options.dash || null).attr("stroke-linejoin", "round").attr("stroke-linecap", "round")
      .attr("d", d3.line().x((d) => x(d[0])).y((d) => y(d[1])).curve(options.curve || d3.curveLinear));
  }

  function dot(g, cx, cy, role, r = 5) {
    const color = palette()[role] || palette().primary;
    return g.append("circle").attr("cx", cx).attr("cy", cy).attr("r", r).attr("fill", color.fill).attr("stroke", color.line).attr("stroke-width", 1.5);
  }

  const escapeHtml = (value) => String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

  const widgets = {};
  const schemas = {};
  const hosts = new Set();
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => hosts.forEach((host) => {
      const narrow = host.clientWidth < 560;
      if (host.clientWidth && narrow !== host.__nkNarrow) render(host, host.__nkVisual);
    }), 200);
  });
  function render(host, visual) {
    host.__nkVisual = visual; host.__nkNarrow = host.clientWidth < 560; hosts.add(host);
    const make = widgets[visual.widget];
    if (!make) { host.innerHTML = `<p class="viz-error">Unknown widget: ${escapeHtml(visual.widget)}</p>`; return; }
    try { make(host, visual.params || {}, visual); }
    catch (error) { console.error(error); host.innerHTML = `<p class="viz-error">This chart could not be drawn: ${escapeHtml(error.message)}</p>`; }
  }

  window.NotesViz = { d3, ROLES, palette, fmt, formatter, tickFormat, frame, axes, wrapTicks, label, spread, slider, toggle, layout, line, dot, measure, escapeHtml, widgets, schemas, render };
})();
