/*
  Finance notes app. Fork of study-guide-assets/layered-app.js.
  Changes from the fork: two modes (detailed, quick) instead of quick/study/exam, what-if chains
  (when one value changes, what else changes) in place of a link graph, and data-concept anchors so that every link "#c.some-id" opens the note for that concept.
  Kept from the fork: search with hidden-match reveal, progress per week, saved mode, active-mode printing.
*/
(function () {
  const WEEK_FILES = Array.from({ length: 13 }, (_, i) => `assets/data/week-${String(i + 1).padStart(2, "0")}.js`).concat("assets/data/connections.js");
  const storagePrefix = "fin-notes";
  const modeKey = `${storagePrefix}:mode`;
  const validModes = ["detailed", "quick"];
  // Direction of change for one step of a what-if chain: glyph and word.
  const DIR = { up: ["\u25B2", "rises"], down: ["\u25BC", "falls"], same: ["=", "no change"], mixed: ["\u00B1", "depends"], shift: ["\u21C4", "shifts"] };

  function loadScripts(files, done) {
    const next = (index) => {
      if (index >= files.length) return done();
      const script = document.createElement("script");
      script.src = files[index];
      script.onload = script.onerror = () => next(index + 1);
      document.body.appendChild(script);
    };
    next(0);
  }

  const escapeHtml = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
  const pad = (n) => String(n).padStart(2, "0");

  function boot() {
    const catalog = window.FIN_CATALOG || { concepts: {}, weekTitles: {} };
    const notes = window.FIN_NOTES || { weeks: {} };
    const weekIds = Array.from({ length: 13 }, (_, i) => `week-${pad(i + 1)}`);
    const built = weekIds.filter((id) => notes.weeks[id]);
    const nav = document.getElementById("weekNav");
    const host = document.getElementById("weeks");
    const searchInput = document.getElementById("searchInput");
    const searchStatus = document.getElementById("searchStatus");
    const sidebar = document.getElementById("sidebar");
    const searchIndexes = new Map();
    const sectionConcepts = new Map(); // concept id -> section element id

    built.forEach((weekId) => notes.weeks[weekId].detailed.sections.forEach((section) => section.conceptIds.forEach((id) => { if (!sectionConcepts.has(id) || catalog.concepts[id]?.owner === weekId) sectionConcepts.set(id, section.id); })));

    const conceptName = (id) => catalog.concepts[id]?.name || id;
    const ownerWeek = (id) => catalog.concepts[id]?.owner;

    // Inline math: \( ... \) inside prose strings.
    const inlineMath = (text) => String(text).replace(/\\\((.+?)\\\)/g, (_, tex) => `<span class="math-inline" data-latex-inline="${escapeHtml(tex)}"></span>`);
    const rich = (value) => {
      if (value === undefined || value === null || value === "") return "";
      if (Array.isArray(value)) return `<ul>${value.map((item) => `<li>${inlineMath(item)}</li>`).join("")}</ul>`;
      return `<p>${inlineMath(value)}</p>`;
    };
    const conceptLink = (id, currentWeek) => {
      const owner = ownerWeek(id);
      const chip = owner && owner !== currentWeek ? ` <span class="week-chip">${owner.replace("week-", "Week ")}</span>` : "";
      return `<a href="#${id}" data-concept-link="${id}">${escapeHtml(conceptName(id))}</a>${chip}`;
    };
    const mathBlock = (latex) => `<div class="math-display" data-latex="${escapeHtml(latex)}"><code>${escapeHtml(latex)}</code></div>`;
    const formulaHtml = (formula) => `<div class="formula">${formula.label ? `<div class="formula-label">${escapeHtml(formula.label)}</div>` : ""}${mathBlock(formula.latex)}${formula.where?.length ? `<ul class="where">${formula.where.map((item) => `<li>${inlineMath(item)}</li>`).join("")}</ul>` : ""}</div>`;
    const tableHtml = (table) => `<div class="table-wrap"><table class="notes-table"><thead><tr>${table.headers.map((h) => `<th>${inlineMath(h)}</th>`).join("")}</tr></thead><tbody>${table.rows.map((row) => `<tr>${row.map((cell) => `<td>${inlineMath(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

    const visuals = [];
    function visualHtml(visual) {
      const index = visuals.push(visual) - 1;
      const ids = (visual.conceptIds || []).join(", ");
      const body = visual.widget === "table" ? tableHtml(visual) : `<div class="visual-body" data-visual="${index}" data-pending="1"></div>`;
      return `<figure class="visual"><h4 class="visual-title">${escapeHtml(visual.title)}</h4>${body}<figcaption>${inlineMath(visual.caption || "")}${ids ? `<span class="ids">Concepts: ${ids}</span>` : ""}</figcaption>${visual.alt ? `<p class="sr-only">${escapeHtml(visual.alt)}</p>` : ""}</figure>`;
    }

    // What-if chains
    const dirHtml = (dir) => `<span class="dir dir-${dir}"><span aria-hidden="true">${DIR[dir][0]}</span> ${DIR[dir][1]}</span>`;
    const weekChains = (weekId) => notes.weeks[weekId]?.chains || [];
    const allChains = () => [...built.flatMap((id) => weekChains(id).map((chain) => ({ ...chain, week: id }))), ...((window.FIN_CONNECTIONS?.chains || []).map((chain) => ({ ...chain, week: "course" })))];

    function chainCard(chain, weekId) {
      const flow = chain.steps.map((step, i) => `<li class="step${i === 0 ? " trigger" : ""}">${dirHtml(step.dir)}<span class="step-label">${inlineMath(step.label)}</span><span class="step-concept">${conceptLink(step.id, weekId)}</span></li>`).join("");
      const why = chain.steps.slice(1).map((step, i) => (step.via || step.why) ? `<li><span class="why-step">${i + 1} &rarr; ${i + 2}</span>${step.via ? `<span class="math-inline" data-latex-inline="${escapeHtml(step.via)}"></span>` : ""}${step.why ? ` <span>${inlineMath(step.why)}</span>` : ""}</li>` : "").join("");
      const exam = chain.exam ? `<details class="exam"><summary><span class="exam-kind">${chain.exam.kind === "numerical" ? "Numerical" : "Theory"}</span> ${inlineMath(chain.exam.q)}</summary><p>${inlineMath(chain.exam.a)}</p></details>` : "";
      return `<article class="chain" id="${chain.id}">
        <h4>${inlineMath(chain.title)}</h4>
        <ol class="chain-flow">${flow}</ol>
        ${why ? `<ol class="chain-why">${why}</ol>` : ""}
        ${chain.holds ? `<p class="chain-note"><b>Held constant:</b> ${inlineMath(chain.holds)}</p>` : ""}
        ${chain.trap ? `<p class="chain-note trap"><b>Trap:</b> ${inlineMath(chain.trap)}</p>` : ""}
        ${exam}
      </article>`;
    }
    // One line per chain: "rho falls, then sigma_p falls, then ...". Used in Quick and in the course index.
    const chainLine = (chain) => `<li><a href="#${chain.id}" data-chain-link="${chain.id}">${inlineMath(chain.title)}</a><span class="chain-mini">${chain.steps.map((step) => `<span class="mini-step">${inlineMath(step.label)} ${dirHtml(step.dir)}</span>`).join('<span class="mini-arrow" aria-label="then">&rarr;</span>')}</span></li>`;

    function whatIfHtml(week, weekId, section) {
      const ids = new Set(section.conceptIds);
      const rows = weekChains(weekId).flatMap((chain) => {
        const step = chain.steps.find((s) => ids.has(s.id));
        if (!step) return [];
        const where = step === chain.steps[0] ? "starts here" : `${inlineMath(step.label)} ${dirHtml(step.dir)}`;
        return [`<li><a href="#${chain.id}" data-chain-link="${chain.id}">${inlineMath(chain.title)}</a> <span class="rel-note">${where}</span></li>`];
      }).join("");
      if (!rows && !section.connectsNote) return "";
      return `<div class="block connects"><div class="label">What if</div>${rows ? `<ul>${rows}</ul>` : ""}${section.connectsNote ? `<p class="rel-note">${inlineMath(section.connectsNote)}</p>` : ""}</div>`;
    }

    const exampleHtml = (ex) => `<div class="block example"><div class="label">Example</div><h5>${inlineMath(ex.title)}</h5>${ex.given ? `<p class="given"><b>Given:</b> ${inlineMath(ex.given)}</p>` : ""}<ol>${ex.steps.map((s) => `<li>${inlineMath(s)}</li>`).join("")}</ol>${ex.result ? `<div class="result">${inlineMath(ex.result)}</div>` : ""}</div>`;

    // Schema v2: a section has a takeaway and free blocks in any order. See _work/schema.md section 3.
    function miniChainHtml(block, weekId) {
      const flow = block.steps.map((step, i) => `<li class="step${i === 0 ? " trigger" : ""}">${dirHtml(step.dir)}<span class="step-label">${inlineMath(step.label)}</span>${step.id ? `<span class="step-concept">${conceptLink(step.id, weekId)}</span>` : ""}</li>`).join("");
      const why = block.steps.slice(1).map((step, i) => (step.via || step.why) ? `<li><span class="why-step">${i + 1} &rarr; ${i + 2}</span>${step.via ? `<span class="math-inline" data-latex-inline="${escapeHtml(step.via)}"></span>` : ""}${step.why ? ` <span>${inlineMath(step.why)}</span>` : ""}</li>` : "").join("");
      return `<div class="block blk-chain">${block.label ? `<div class="label">${escapeHtml(block.label)}</div>` : ""}<ol class="chain-flow">${flow}</ol>${why ? `<ol class="chain-why">${why}</ol>` : ""}</div>`;
    }
    function blockHtml(block, weekId) {
      const label = block.label ? `<div class="label">${escapeHtml(block.label)}</div>` : "";
      const list = (items, ordered) => `<${ordered ? "ol" : "ul"}>${items.map((item) => `<li>${inlineMath(item)}</li>`).join("")}</${ordered ? "ol" : "ul"}>`;
      switch (block.type) {
        case "text": return `<div class="block blk-text">${label}${rich(block.text)}</div>`;
        case "list": return `<div class="block blk-list">${label}${list(block.items, block.ordered)}${block.hook ? `<p class="hook"><b>Memory hook:</b> ${inlineMath(block.hook)}</p>` : ""}</div>`;
        case "steps": return `<div class="block blk-steps">${label || '<div class="label">Steps</div>'}${list(block.items, true)}</div>`;
        case "compare": return `<div class="block blk-compare">${label}${tableHtml(block)}</div>`;
        case "chain": return miniChainHtml(block, weekId);
        case "formula": return `<div class="block"><div class="label">${escapeHtml(block.label || "Formula")}</div>${block.items.map(formulaHtml).join("")}</div>`;
        case "example": return exampleHtml(block);
        case "visual": return visualHtml(block);
        case "mistakes": return `<div class="block pitfalls"><div class="label">${escapeHtml(block.label || "Common mistakes")}</div>${rich(block.items)}</div>`;
        default: return "";
      }
    }
    function sectionV2Html(week, weekId, section) {
      const chips = section.conceptIds.map((id) => `<a class="chip ${catalog.concepts[id]?.core ? "core" : ""}" href="#${id}" title="${escapeHtml(catalog.concepts[id]?.gist || "")}">${escapeHtml(conceptName(id))}${catalog.concepts[id]?.core ? " \u00B7 core" : ""}</a>`).join("");
      const builds = section.builds ? `<p class="builds"><span class="builds-label">Builds on</span> <a href="#${section.builds.id}" data-concept-link="${section.builds.id}">${escapeHtml(conceptName(section.builds.id))}</a>${ownerWeek(section.builds.id) && ownerWeek(section.builds.id) !== weekId ? ` <span class="week-chip">${ownerWeek(section.builds.id).replace("week-", "Week ")}</span>` : ""}. ${inlineMath(section.builds.text)}</p>` : "";
      const background = section.background ? `<details class="background"><summary>Background</summary>${rich(section.background)}</details>` : "";
      return `<section class="concept v2" id="${section.id}" data-concepts="${section.conceptIds.join(" ")}" data-modes="detailed">
        <div class="concept-head"><h3>${inlineMath(section.heading)}</h3><div class="chips">${chips}</div></div>
        <p class="takeaway">${inlineMath(section.takeaway)}</p>
        ${builds}
        ${section.blocks.map((block) => blockHtml(block, weekId)).join("")}
        ${background}
        ${whatIfHtml(week, weekId, section)}
      </section>`;
    }
    function bigIdeasHtml(week) {
      if (!week.bigIdeas?.length) return week.bigIdea ? `<div class="big-idea"><b>Big idea</b>${inlineMath(week.bigIdea)}</div>` : "";
      const headingOf = (id) => week.detailed.sections.find((s) => s.id === id)?.heading || id;
      return `<div class="big-idea big-ideas"><b>Big ideas of the week</b><ol>${week.bigIdeas.map((idea) => `<li>${inlineMath(idea.text)}${idea.sections?.length ? `<span class="idea-links">${idea.sections.map((id) => `<a href="#${id}">${inlineMath(headingOf(id))}</a>`).join("")}</span>` : ""}</li>`).join("")}</ol></div>`;
    }
    function storylineHtml(week) {
      if (!week.storyline?.length) return "";
      const headingOf = (id) => week.detailed.sections.find((s) => s.id === id)?.heading || id;
      return `<section class="storyline"><h3>How the sections connect</h3><ol>${week.storyline.map((step) => `<li><a href="#${step.section}">${inlineMath(headingOf(step.section))}</a><span>${inlineMath(step.text)}</span></li>`).join("")}</ol></section>`;
    }

    function sectionHtml(week, weekId, section) {
      if (section.blocks) return sectionV2Html(week, weekId, section);
      const chips = section.conceptIds.map((id) => `<a class="chip ${catalog.concepts[id]?.core ? "core" : ""}" href="#${id}" title="${escapeHtml(catalog.concepts[id]?.gist || "")}">${escapeHtml(conceptName(id))}${catalog.concepts[id]?.core ? " · core" : ""}</a>`).join("");
      const body = section.body || {};
      const example = section.example ? `<div class="block example"><div class="label">Example</div><h5>${inlineMath(section.example.title)}</h5>${section.example.given ? `<p class="given"><b>Given:</b> ${inlineMath(section.example.given)}</p>` : ""}<ol>${section.example.steps.map((s) => `<li>${inlineMath(s)}</li>`).join("")}</ol>${section.example.result ? `<div class="result">${inlineMath(section.example.result)}</div>` : ""}</div>` : "";
      return `<section class="concept" id="${section.id}" data-concepts="${section.conceptIds.join(" ")}" data-modes="detailed">
        <div class="concept-head"><h3>${inlineMath(section.heading)}</h3><div class="chips">${chips}</div></div>
        <dl class="wwh">
          <div><dt>What</dt><dd>${rich(body.what)}</dd></div>
          <div><dt>Why</dt><dd>${rich(body.why)}</dd></div>
          <div><dt>How</dt><dd>${rich(body.how)}</dd></div>
        </dl>
        ${section.formula?.length ? `<div class="block"><div class="label">Formula</div>${section.formula.map(formulaHtml).join("")}</div>` : ""}
        ${example}
        ${section.table ? `<div class="block">${tableHtml(section.table)}</div>` : ""}
        ${section.visual ? visualHtml(section.visual) : ""}
        ${section.pitfalls?.length ? `<div class="block pitfalls"><div class="label">Pitfalls and instructor stress</div>${rich(section.pitfalls)}</div>` : ""}
        ${whatIfHtml(week, weekId, section)}
      </section>`;
    }

    function quickHtml(week, weekId) {
      const q = week.quick;
      return `<div class="quick-sheet" data-modes="quick">
        ${week.bigIdeas?.length ? `<section class="quick-card full"><h3>Big ideas</h3>${rich(week.bigIdeas.map((idea) => idea.text))}</section>` : ""}
        ${q.keyIdeas?.length ? `<section class="quick-card"><h3>${week.bigIdeas?.length ? "Remember" : "Key ideas"}</h3>${rich(q.keyIdeas)}</section>` : ""}
        <section class="quick-card"><h3>Formulas</h3><div class="quick-formulas">${q.formulas.map(formulaHtml).join("")}</div></section>
        <section class="quick-card traps"><h3>Traps</h3>${rich(q.traps)}</section>
        ${weekChains(weekId).length ? `<section class="quick-card full"><h3>What changes if</h3><ul class="chain-lines">${weekChains(weekId).map(chainLine).join("")}</ul></section>` : ""}
        <section class="quick-card full recall"><h3>Five recall questions</h3>${q.recall.map((item, i) => `<details><summary>${i + 1}. ${inlineMath(item.q)}</summary><p>${inlineMath(item.a)}</p></details>`).join("")}</section>
      </div>`;
    }

    function weekHtml(weekId) {
      const week = notes.weeks[weekId];
      searchIndexes.set(weekId, JSON.stringify(week).toLowerCase());
      return `<article class="week" id="${weekId}">
        <header class="week-header">
          <div class="week-number"><span>Week</span><strong>${pad(week.week)}</strong></div>
          <div><p class="eyebrow">${escapeHtml(week.module || "")}</p><h2>${escapeHtml(week.title)}</h2><p class="overview">${inlineMath(week.overview || "")}</p></div>
          <label class="done-toggle"><input type="checkbox" data-complete="${weekId}"> Studied</label>
        </header>
        ${week.bigIdeas ? "" : bigIdeasHtml(week)}
        ${week.detailed.sections.map((section) => sectionHtml(week, weekId, section)).join("")}
        ${week.bigIdeas ? `<section class="together" data-modes="detailed"><h3>Putting the week together</h3>${storylineHtml(week)}${bigIdeasHtml(week)}</section>` : ""}
        ${weekChains(weekId).length ? `<section class="chains" data-modes="detailed"><h3>What changes if</h3><p class="chains-intro">Each chain starts with one change and follows it step by step. The formula under each step shows why it moves. Each chain ends with an exam-style question.</p>${weekChains(weekId).map((chain) => chainCard(chain, weekId)).join("")}</section>` : ""}
        ${quickHtml(week, weekId)}
      </article>`;
    }

    // Navigation
    const groups = [["Markets and institutions", 1, 4], ["Equity portfolio management", 5, 6], ["Bond portfolio management", 7, 8], ["Derivatives", 9, 10], ["Data science and modelling", 11, 13]];
    nav.innerHTML = groups.map(([name, a, b]) => `<div class="nav-group">${name}</div>${weekIds.slice(a - 1, b).map((id) => {
      const title = notes.weeks[id]?.title || catalog.weekTitles[id] || id;
      return `<a class="nav-link ${notes.weeks[id] ? "" : "pending"}" href="#${id}" ${notes.weeks[id] ? "" : 'aria-disabled="true"'}><span>${Number(id.slice(5))}</span><span>${escapeHtml(title)}</span></a>`;
    }).join("")}`).join("") + `<div class="nav-group">Course</div><a class="nav-link" href="#connections"><span>&harr;</span><span>What changes if</span></a>`;
    host.innerHTML = built.length ? built.map(weekHtml).join("") : `<p class="notice">No week notes are built yet.</p>`;
    renderConnections();

    // Math
    function renderMath(root) {
      if (!window.katex) return;
      root.querySelectorAll("[data-latex]:not(.math-rendered)").forEach((node) => {
        try { window.katex.render(node.dataset.latex, node, { throwOnError: true, strict: "error", displayMode: true }); node.classList.add("math-rendered"); }
        catch (error) { node.classList.add("math-failed"); node.title = error.message; }
      });
      root.querySelectorAll("[data-latex-inline]:not(.math-rendered)").forEach((node) => {
        try { window.katex.render(node.dataset.latexInline, node, { throwOnError: true, strict: "error", displayMode: false }); node.classList.add("math-rendered"); }
        catch (error) { node.textContent = node.dataset.latexInline; node.classList.add("math-failed"); node.title = error.message; }
      });
    }
    renderMath(document);

    // Visuals render when they scroll into view, so hidden-mode charts cost nothing.
    const cssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    const ink = cssVar("--fin-node-text");
    if (window.mermaid) window.mermaid.initialize({ startOnLoad: false, securityLevel: "strict", theme: "base", fontFamily: "Lato, sans-serif",
      themeVariables: { primaryColor: cssVar("--fin-node"), primaryBorderColor: cssVar("--fin-return-line"), primaryTextColor: ink, lineColor: cssVar("--fin-context-line"), secondaryColor: cssVar("--fin-context-tint"), tertiaryColor: "white", fontSize: "14px" } });
    const CLASSDEFS = "\n" + [["ret", "return"], ["risk", "risk"], ["mkt", "market"], ["safe", "safe"], ["deriv", "derivative"], ["ctx", "context"]]
      .map(([cls, role]) => `classDef ${cls} fill:${cssVar(`--fin-${role}-tint`)},stroke:${cssVar(`--fin-${role}-line`)},color:${ink}`).join("\n") + "\n";
    let mermaidCount = 0;
    async function renderVisual(node) {
      node.removeAttribute("data-pending");
      const visual = visuals[Number(node.dataset.visual)];
      if (visual.widget === "mermaid") {
        node.classList.add("mermaid-host");
        try {
          const code = /^\s*(flowchart|graph)/.test(visual.code) ? visual.code + CLASSDEFS : visual.code;
          const { svg } = await window.mermaid.render(`fin-mmd-${mermaidCount += 1}`, code);
          node.innerHTML = svg;
          const diagram = node.querySelector("svg");
          diagram?.setAttribute("aria-label", visual.alt || visual.title);
          // Mermaid draws text at 14px. Do not shrink a diagram below 12/14 of its natural width: scroll instead.
          const natural = diagram?.viewBox?.baseVal?.width;
          if (natural) diagram.style.minWidth = `${Math.round(natural * 12 / 14)}px`;
          if (node.scrollWidth > node.clientWidth + 2) {
            node.insertAdjacentHTML("beforebegin", `<p class="scroll-hint">Scroll sideways to see the whole diagram.</p>`);
            if (/^\s*(flowchart|graph)\s+(TD|TB)/.test(visual.code)) node.scrollLeft = (node.scrollWidth - node.clientWidth) / 2;
          }
        } catch (error) { node.innerHTML = `<p class="viz-error">Diagram error: ${escapeHtml(error.message)}</p>`; }
        return;
      }
      window.FinViz.render(node, visual);
    }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting && entry.target.dataset.pending) { observer.unobserve(entry.target); renderVisual(entry.target); }
    }), { rootMargin: "400px 0px" });
    document.querySelectorAll("[data-pending]").forEach((node) => observer.observe(node));

    // Progress, saved per device
    function updateProgress() {
      const boxes = [...document.querySelectorAll("[data-complete]")];
      const done = boxes.filter((box) => box.checked).length;
      document.getElementById("progressText").textContent = `${done} / ${boxes.length}`;
      document.getElementById("progressFill").style.width = boxes.length ? `${(100 * done) / boxes.length}%` : "0";
    }
    document.querySelectorAll("[data-complete]").forEach((box) => {
      const key = `${storagePrefix}:done:${box.dataset.complete}`;
      box.checked = localStorage.getItem(key) === "1";
      box.addEventListener("change", () => { localStorage.setItem(key, box.checked ? "1" : "0"); updateProgress(); });
    });

    // Modes
    function setMode(mode, persist = true) {
      if (!validModes.includes(mode)) mode = "detailed";
      const anchor = [...document.querySelectorAll(".week")].find((w) => w.getBoundingClientRect().bottom > 80);
      const before = anchor?.getBoundingClientRect().top;
      document.body.dataset.mode = mode;
      document.querySelectorAll("[data-mode]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.mode === mode)));
      if (persist) localStorage.setItem(modeKey, mode);
      if (anchor && before !== undefined && before < 0) requestAnimationFrame(() => window.scrollTo({ top: window.scrollY + anchor.getBoundingClientRect().top - before, behavior: "instant" }));
    }
    document.querySelectorAll("[data-mode]").forEach((button) => button.addEventListener("click", () => setMode(button.dataset.mode)));

    // Concept anchors
    let toastTimer;
    function toast(html) {
      document.querySelector(".toast")?.remove();
      const node = document.createElement("div");
      node.className = "toast"; node.setAttribute("role", "status"); node.innerHTML = html;
      document.body.appendChild(node);
      clearTimeout(toastTimer); toastTimer = setTimeout(() => node.remove(), 6000);
    }
    // Charts and diagrams draw when they come near the screen and make the page taller,
    // so a single jump misses. Jump at once, then keep the target aligned until the layout settles.
    let settleFrame = 0;
    const userScroll = ["wheel", "touchstart", "keydown", "mousedown"];
    function stopSettling() {
      cancelAnimationFrame(settleFrame);
      userScroll.forEach((name) => window.removeEventListener(name, stopSettling));
    }
    function scrollToElement(target) {
      stopSettling();
      if (target.closest(".week")?.hidden) { searchInput.value = ""; runSearch(); }
      const topbar = document.querySelector(".topbar")?.offsetHeight || 0;
      const align = () => window.scrollTo({ top: window.scrollY + target.getBoundingClientRect().top - topbar - 16, behavior: "instant" });
      const start = performance.now();
      const step = () => { align(); settleFrame = performance.now() - start < 2500 ? requestAnimationFrame(step) : 0; };
      setTimeout(() => userScroll.forEach((name) => window.addEventListener(name, stopSettling, { passive: true })), 0);
      step();
    }
    function goToConcept(id) {
      const sectionId = sectionConcepts.get(id);
      if (sectionId) {
        if (document.body.dataset.mode !== "detailed") setMode("detailed");
        const target = document.getElementById(sectionId);
        scrollToElement(target);
        target.classList.add("flash"); setTimeout(() => target.classList.remove("flash"), 1600);
        return;
      }
      const concept = catalog.concepts[id];
      if (concept) toast(`<b>${escapeHtml(concept.name)}</b> (${concept.owner.replace("week-", "Week ")}): ${escapeHtml(concept.gist)} <br><i>The notes for this week are not built yet.</i>`);
    }
    function goTo(id) {
      if (id.startsWith("c.")) return goToConcept(id);
      const target = document.getElementById(id);
      if (!target) return;
      if (target.classList.contains("chain")) {
        if (document.body.dataset.mode !== "detailed") setMode("detailed");
        target.classList.add("flash"); setTimeout(() => target.classList.remove("flash"), 1600);
      }
      scrollToElement(target);
    }
    function onHash() {
      const id = decodeURIComponent(location.hash.slice(1));
      if (id) goTo(id);
    }
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey) return;
      if (link.getAttribute("aria-disabled") === "true") { event.preventDefault(); return; }
      event.preventDefault();
      const id = decodeURIComponent(link.hash.slice(1));
      if (location.hash !== link.hash) history.pushState(null, "", link.hash);
      goTo(id);
    });

    // Search
    function runSearch() {
      const query = searchInput.value.trim().toLowerCase();
      document.body.classList.toggle("searching", Boolean(query));
      let shown = 0; let revealed = 0;
      document.querySelectorAll(".week").forEach((week) => {
        const matches = !query || searchIndexes.get(week.id).includes(query);
        week.hidden = !matches;
        week.querySelectorAll("[data-modes]").forEach((block) => {
          const hit = Boolean(query) && block.textContent.toLowerCase().includes(query);
          block.classList.toggle("search-match", hit);
          if (hit) revealed += 1;
        });
        if (matches) shown += 1;
      });
      searchStatus.hidden = !query;
      searchStatus.textContent = shown ? `${shown} week${shown === 1 ? "" : "s"} and ${revealed} block${revealed === 1 ? "" : "s"} match "${searchInput.value.trim()}". Matches from the other mode show with an outline.` : `No week matches "${searchInput.value.trim()}".`;
    }
    searchInput.addEventListener("input", runSearch);
    document.getElementById("printButton").addEventListener("click", () => window.print());
    window.addEventListener("beforeprint", () => document.querySelectorAll("details.background").forEach((node) => { node.open = true; }));
    document.getElementById("menuButton").addEventListener("click", () => sidebar.classList.toggle("open"));
    nav.addEventListener("click", () => sidebar.classList.remove("open"));
    const links = [...document.querySelectorAll(".nav-link")];
    const spy = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) links.forEach((link) => link.classList.toggle("active", link.hash === `#${entry.target.id}`));
    }), { rootMargin: "-25% 0px -65% 0px" });
    document.querySelectorAll(".week, #connections").forEach((node) => spy.observe(node));

    function renderConnections() {
      const section = document.getElementById("connections");
      const chains = allChains();
      const order = ["Rates, money, and banks", "Markets and trading", "Portfolio risk and return", "Bonds", "Derivatives", "Models and data"];
      const topics = [...new Set([...order, ...chains.map((chain) => chain.topic || "Other")])].filter((topic) => chains.some((chain) => (chain.topic || "Other") === topic));
      const course = chains.filter((chain) => chain.week === "course");
      const groups = topics.map((topic, i) => `<details class="quick-card full chain-topic"${i === 0 ? " open" : ""}><summary><h3>${escapeHtml(topic)} <span class="count">${chains.filter((chain) => (chain.topic || "Other") === topic).length} chains</span></h3></summary><ul class="chain-lines">${chains.filter((chain) => (chain.topic || "Other") === topic).map((chain) => chainLine(chain).replace("</a>", `</a> <span class="week-chip">${chain.week === "course" ? "Course" : chain.week.replace("week-", "Week ")}</span>`)).join("")}</ul></details>`).join("");
      section.innerHTML = `<header class="week-header"><div class="week-number"><span>All</span><strong>&harr;</strong></div><div><p class="eyebrow">Course-wide</p><h2 id="connectionsTitle">What changes if</h2><p class="overview">Cause-and-effect chains: when one value changes, which other values change, and in which direction. These are the links that exam questions test. Open a topic, then select a chain to see its steps, formulas, and exam question. ${built.length < 13 ? `Built so far: ${built.map((id) => id.replace("week-", "Week ")).join(", ")}.` : ""}</p></div></header>
        ${course.length ? `<section class="chains"><h3>Chains across the course</h3><p class="chains-intro">The big chains that join several weeks. Start your revision here.</p>${course.map((chain) => chainCard(chain, null)).join("")}</section>` : ""}
        <h3 class="chain-index-title">All chains by topic</h3>
        <div class="quick-sheet chain-index">${groups || "<p>No chains yet.</p>"}</div>`;
    }

    setMode(localStorage.getItem(modeKey) || "detailed", false);
    updateProgress();
    if (location.hash) setTimeout(onHash, 200);
    window.FIN_APP = { setMode, goToConcept };
  }

  loadScripts(WEEK_FILES, boot);
})();
