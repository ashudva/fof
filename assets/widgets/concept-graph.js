/*
  conceptGraph: interactive concept graph viewer.
  params: {
    nodes: [{ id, name, week: "week-05", core }],
    links: [{ from, to, type }],
    week: "week-05" | "all",          // start filter
    weeks: { "week-05": "Title" },    // labels for the week filter
    types: ["builds-on", ...]          // connection types to offer
  }
  The selected week's concepts take the accent color. Their neighbours in other weeks are grey.
  Click a node to go to its note (location.hash = "#" + id).
*/
(function () {
  const { d3, palette, layout, widgets } = window.FinViz;
  const DASH = { "builds-on": null, causes: "8 3", prices: "2 3", discounts: "6 2 2 2", hedges: "1 4", "measures-risk-of": "10 4", regulates: "4 4", funds: "3 6", related: "1 6" };

  widgets.conceptGraph = function (host, p, visual) {
    const color = palette();
    const ui = layout(host);
    const nodeById = new Map(p.nodes.map((n) => [n.id, n]));
    const links = p.links.filter((l) => nodeById.has(l.from) && nodeById.has(l.to) && l.from !== l.to);
    const types = p.types || [...new Set(links.map((l) => l.type))];
    const state = { week: p.week || "all", types: new Set(types.filter((t) => t !== "related")) };

    const select = document.createElement("label");
    select.innerHTML = `Week <select>${["all", ...Object.keys(p.weeks || {})].map((w) => `<option value="${w}">${w === "all" ? "All weeks (core concepts)" : `${w.replace("week-", "Week ")}: ${p.weeks[w]}`}</option>`).join("")}</select>`;
    select.querySelector("select").value = state.week;
    select.querySelector("select").addEventListener("change", (e) => { state.week = e.target.value; draw(); });
    const box = document.createElement("fieldset");
    box.innerHTML = `<legend>Links</legend>${types.map((t) => `<label><input type="checkbox" value="${t}" ${state.types.has(t) ? "checked" : ""}> ${t}</label>`).join("")}`;
    box.addEventListener("change", (e) => { if (e.target.checked) state.types.add(e.target.value); else state.types.delete(e.target.value); draw(); });
    ui.controls.classList.add("graph-controls");
    ui.controls.append(select, box);

    function draw() {
      ui.plot.innerHTML = "";
      const active = links.filter((l) => state.types.has(l.type));
      let ids;
      if (state.week === "all") ids = new Set(p.nodes.filter((n) => n.core).map((n) => n.id));
      else {
        ids = new Set(p.nodes.filter((n) => n.week === state.week).map((n) => n.id));
        // Show what the week builds on (outgoing links). Incoming links from other weeks would pull in most of the course.
        const own = new Set(ids);
        for (const l of active) if (own.has(l.from)) ids.add(l.to);
      }
      const nodes = [...ids].map((id) => ({ ...nodeById.get(id) }));
      const edges = active.filter((l) => ids.has(l.from) && ids.has(l.to) && (state.week === "all" || nodeById.get(l.from).week === state.week)).map((l) => ({ source: l.from, target: l.to, type: l.type }));
      const width = 720; const height = state.week === "all" ? 620 : 520;
      const svg = d3.select(ui.plot).append("svg").attr("class", "fin-chart").attr("viewBox", `0 0 ${width} ${height}`).attr("role", "img").attr("aria-label", visual.alt || "Concept graph");
      svg.append("defs").append("marker").attr("id", "fin-arrow").attr("viewBox", "0 -4 8 8").attr("refX", 14).attr("refY", 0).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto")
        .append("path").attr("d", "M0,-4L8,0L0,4").attr("fill", color.context.line);
      const focus = (n) => state.week !== "all" && n.week === state.week;
      const sim = d3.forceSimulation(nodes)
        .force("link", d3.forceLink(edges).id((d) => d.id).distance(70).strength(0.4))
        .force("charge", d3.forceManyBody().strength(nodes.length > 120 ? -40 : -110))
        .force("center", d3.forceCenter(width / 2, height / 2))
        .force("collide", d3.forceCollide(nodes.length > 120 ? 10 : 28))
        .force("x", d3.forceX(width / 2).strength(0.04)).force("y", d3.forceY(height / 2).strength(0.06))
        .stop();
      for (let i = 0; i < 320; i += 1) sim.tick();
      nodes.forEach((n) => { n.x = Math.max(20, Math.min(width - 20, n.x)); n.y = Math.max(16, Math.min(height - 16, n.y)); });
      svg.append("g").selectAll("line").data(edges).join("line")
        .attr("x1", (d) => d.source.x).attr("y1", (d) => d.source.y).attr("x2", (d) => d.target.x).attr("y2", (d) => d.target.y)
        .attr("stroke", color.context.line).attr("stroke-opacity", 0.7).attr("stroke-width", 1.2)
        .attr("stroke-dasharray", (d) => DASH[d.type] || null).attr("marker-end", "url(#fin-arrow)")
        .append("title").text((d) => `${d.source.name} ${d.type} ${d.target.name}`);
      const g = svg.append("g").selectAll("g").data(nodes).join("g").attr("transform", (d) => `translate(${d.x},${d.y})`).style("cursor", "pointer")
        .attr("tabindex", 0).attr("role", "link").attr("aria-label", (d) => `${d.name}, ${d.week.replace("week-", "Week ")}`)
        .on("click", (event, d) => { location.hash = `#${d.id}`; })
        .on("keydown", (event, d) => { if (event.key === "Enter") location.hash = `#${d.id}`; });
      g.append("circle").attr("r", (d) => (focus(d) ? (d.core ? 8 : 6) : 5))
        .attr("fill", (d) => (focus(d) || state.week === "all" ? color.return.fill : color.context.fill))
        .attr("stroke", (d) => (focus(d) || state.week === "all" ? color.return.line : color.context.line)).attr("stroke-width", 1.5);
      g.append("title").text((d) => `${d.name} (${d.week.replace("week-", "Week ")})`);
      g.filter((d) => state.week !== "all" || d.core).append("text").attr("class", "direct-label")
        .attr("x", 10).attr("y", 4).attr("fill", (d) => (focus(d) ? color.ink : color.muted)).style("font-size", state.week === "all" ? "10px" : "11px")
        .text((d) => (focus(d) || state.week === "all" ? d.name : `${d.name} (W${Number(d.week.slice(5))})`));
      ui.readout.textContent = `${nodes.length} concepts and ${edges.length} links. Select a concept to open its note.`;
    }
    draw();
  };
})();
