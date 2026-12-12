/*
  Process and choice widgets. Both are HTML, not SVG, so text keeps the page font size on phones.

  steps    params: { steps: [{ label, detail, items: ["token", ..], role }], start: 0, itemsLabel: "Tokens" }
           A process in stages. The reader moves with Back and Next. The current stage uses its role
           (default primary), earlier stages stay solid, later stages are dimmed. items (optional) show
           the state of the data after the stage, for example the tokens after each preprocessing step.
  compare  params: { options: ["OLTP", "OLAP"], criteria: [{ label, values: ["..", ".."], best: 1 }], scenarios: [{ label, choose: 1, why }] }
           A decision matrix. best (optional) marks the better option for a criterion. scenarios (optional)
           add a toggle: the chosen option column is highlighted and why shows under the table.
*/
(function () {
  const { layout, toggle, escapeHtml, widgets, schemas } = window.NotesViz;
  const ROLES = ["primary", "data", "model", "good", "cost", "context"];
  const inline = (text) => escapeHtml(text).replace(/`([^`]+)`/g, "<code>$1</code>");

  schemas.steps = {
    params: { steps: { type: "array", required: true }, start: { type: "number" }, itemsLabel: { type: "string" } },
    check: (p) => [
      ...((p.steps || []).length >= 2 && (p.steps || []).length <= 8 ? [] : ["steps must have 2 to 8 stages"]),
      ...(p.steps || []).flatMap((s, i) => [
        ...(typeof s.label === "string" && s.label.length <= 40 ? [] : [`steps[${i}].label must be a string of 40 characters or fewer`]),
        ...(typeof s.detail === "string" ? [] : [`steps[${i}].detail must be a string`]),
        ...(s.items === undefined || (Array.isArray(s.items) && s.items.length <= 16) ? [] : [`steps[${i}].items must be an array of 16 or fewer`]),
        ...(s.role === undefined || ROLES.includes(s.role) ? [] : [`steps[${i}].role must be one of ${ROLES.join(", ")}`]),
      ]),
    ],
    sample: {
      title: "Each preprocessing step removes noise from the tokens",
      caption: "One sentence through a text preprocessing pipeline.",
      alt: "The raw sentence becomes 9 tokens, then 5 tokens after stopword removal, then 5 base forms after lemmatization.",
      params: {
        itemsLabel: "Tokens",
        steps: [
          { label: "Raw text", detail: "The input is one string with case, punctuation, and HTML.", items: ["<p>The cats were running!</p>"], role: "data" },
          { label: "Clean", detail: "A regular expression removes HTML tags and punctuation. Lowercase the text.", items: ["the cats were running"] },
          { label: "Tokenize", detail: "Split the string into word tokens.", items: ["the", "cats", "were", "running"] },
          { label: "Remove stopwords", detail: "Remove frequent words that carry little meaning.", items: ["cats", "running"] },
          { label: "Lemmatize", detail: "Change each token to its dictionary form.", items: ["cat", "run"], role: "good" },
        ],
      },
    },
  };

  widgets.steps = function (host, p) {
    const ui = layout(host);
    ui.plot.classList.add("steps-plot");
    let at = Math.max(0, Math.min(p.steps.length - 1, p.start ?? 0));
    const flow = document.createElement("ol");
    flow.className = "steps-flow";
    flow.innerHTML = p.steps.map((s, i) => `<li class="steps-stage" data-i="${i}"><button type="button" aria-label="Show stage ${i + 1}: ${escapeHtml(s.label)}"><span class="steps-n">${i + 1}</span><span class="steps-label">${inline(s.label)}</span></button></li>`).join("");
    const detail = document.createElement("div");
    detail.className = "steps-detail";
    ui.plot.append(flow, detail);
    const back = document.createElement("button");
    const next = document.createElement("button");
    back.type = next.type = "button";
    back.className = next.className = "viz-button";
    back.textContent = "Back";
    next.textContent = "Next";
    ui.controls.append(back, next);
    ui.readout.remove();
    const draw = () => {
      flow.querySelectorAll(".steps-stage").forEach((node, i) => {
        node.className = `steps-stage ${i < at ? "done" : i === at ? `current role-${p.steps[i].role || "primary"}` : "later"}`;
        node.querySelector("button").setAttribute("aria-current", i === at ? "step" : "false");
      });
      const s = p.steps[at];
      const items = s.items?.length ? `<div class="steps-items"><span class="steps-items-label">${escapeHtml(p.itemsLabel || "State")}</span>${s.items.map((t) => `<span class="steps-item role-${s.role || "primary"}">${escapeHtml(t)}</span>`).join("")}</div>` : "";
      detail.innerHTML = `<p class="steps-now"><b>Stage ${at + 1} of ${p.steps.length}: ${inline(s.label)}.</b> ${inline(s.detail)}</p>${items}`;
      back.disabled = at === 0;
      next.disabled = at === p.steps.length - 1;
    };
    back.addEventListener("click", () => { at -= 1; draw(); });
    next.addEventListener("click", () => { at += 1; draw(); });
    flow.addEventListener("click", (event) => { const li = event.target.closest(".steps-stage"); if (li) { at = Number(li.dataset.i); draw(); } });
    draw();
  };

  schemas.compare = {
    params: { options: { type: "array", required: true }, criteria: { type: "array", required: true }, scenarios: { type: "array" } },
    check: (p) => {
      const n = (p.options || []).length;
      return [
        ...(n >= 2 && n <= 4 ? [] : ["options must have 2 to 4 items"]),
        ...((p.criteria || []).length >= 2 && (p.criteria || []).length <= 8 ? [] : ["criteria must have 2 to 8 rows"]),
        ...(p.criteria || []).flatMap((c, i) => [
          ...(Array.isArray(c.values) && c.values.length === n ? [] : [`criteria[${i}].values must have one value for each option`]),
          ...(c.best === undefined || (Number.isInteger(c.best) && c.best >= 0 && c.best < n) ? [] : [`criteria[${i}].best must be an option index`]),
        ]),
        ...(p.scenarios || []).flatMap((s, i) => (Number.isInteger(s.choose) && s.choose >= 0 && s.choose < n && typeof s.why === "string" ? [] : [`scenarios[${i}] needs choose (an option index) and why`])),
      ];
    },
    sample: {
      title: "Use OLTP for many small writes and OLAP for large scans",
      caption: "OLTP and OLAP workloads compared.",
      alt: "OLTP is better for fast single-row writes and current data. OLAP is better for scans over history and aggregations.",
      params: {
        options: ["OLTP", "OLAP"],
        criteria: [
          { label: "Typical query", values: ["Read or write one order", "Total sales by region for 5 years"] },
          { label: "Rows for each query", values: ["Few", "Millions"], best: 0 },
          { label: "Storage layout", values: ["Row store", "Column store"] },
          { label: "Data", values: ["Current", "Historical"] },
        ],
        scenarios: [
          { label: "Checkout", choose: 0, why: "Each checkout writes a few rows and must commit fast and safely." },
          { label: "Quarterly report", choose: 1, why: "The report scans and sums history across many rows." },
        ],
      },
    },
  };

  widgets.compare = function (host, p) {
    const ui = layout(host);
    ui.readout.classList.add("compare-why");
    const table = document.createElement("div");
    table.className = "table-wrap";
    ui.plot.appendChild(table);
    const draw = (choose) => {
      const col = (j) => (choose === j ? " chosen" : "");
      table.innerHTML = `<table class="notes-table compare-table"><thead><tr><th scope="col"><span class="sr-only">Criterion</span></th>${p.options.map((o, j) => `<th scope="col" class="opt${col(j)}">${inline(o)}</th>`).join("")}</tr></thead><tbody>${p.criteria.map((c) => `<tr><th scope="row">${inline(c.label)}</th>${c.values.map((v, j) => `<td class="${c.best === j ? "best" : ""}${col(j)}">${inline(v)}${c.best === j ? ' <span class="best-mark">Better</span>' : ""}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
      const s = p.scenarios?.find((item) => item.choose === choose && item === current);
      ui.readout.innerHTML = s ? `<b>Choose ${inline(p.options[s.choose])}.</b> ${inline(s.why)}` : "";
    };
    let current = null;
    if (p.scenarios?.length) {
      toggle(ui.controls, { label: "Scenario", value: 0, choices: p.scenarios.map((s, i) => ({ label: s.label, value: i })), onChange: (i) => { current = p.scenarios[i]; draw(current.choose); } });
    } else { ui.controls.remove(); ui.readout.remove(); draw(null); }
  };
})();
