/*
  Course notes app. Fork of the Finance notes app, with no course content in it.
  Reads window.NOTES_COURSE (assets/course.js, written by scripts/notes-kit/sync.mjs from course.config.json),
  window.NOTES_CATALOG (assets/data/catalog.js), and one assets/data/week-NN.js file for each week.
  Two modes (detailed, quick), concept anchors ("#c.some-id" opens the note for that concept), search with
  hidden-match reveal, progress for each week, saved mode, and printing of the active mode.
*/
(function () {
  const course = window.NOTES_COURSE || { id: "notes", title: "Notes", weeks: [] };
  const weekIds = course.weeks;
  const storagePrefix = `notes:${course.id}`;
  const modeKey = `${storagePrefix}:mode`;
  const validModes = ["detailed", "quick"];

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

  const escapeHtml = (value) => String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
  const pad = (n) => String(n).padStart(2, "0");

  // Small highlighter for lab snippets: keywords, strings, comments, numbers, and called names.
  const KEYWORDS = {
    python: "and as assert async await break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield",
    sql: "select from where group by order having join left right inner outer on as and or not null insert into values update set delete create table view with union all distinct limit case when then else end partition over",
    bash: "if then else fi for do done while in export source echo cd sudo",
    javascript: "const let var function return if else for while new class import from export await async true false null undefined",
  };
  function highlight(source, lang) {
    const words = new Set((KEYWORDS[lang] || KEYWORDS.python).split(" "));
    const comment = lang === "sql" ? "--[^\\n]*" : lang === "javascript" ? "\\/\\/[^\\n]*" : "#[^\\n]*";
    const re = new RegExp(`(${comment})|("""[\\s\\S]*?"""|'''[\\s\\S]*?'''|"(?:\\\\.|[^"\\\\\\n])*"|'(?:\\\\.|[^'\\\\\\n])*')|(\\b\\d+(?:\\.\\d+)?\\b)|([A-Za-z_][A-Za-z0-9_]*)(?=\\s*\\()|([A-Za-z_][A-Za-z0-9_]*)`, "g");
    let out = ""; let last = 0; let m;
    while ((m = re.exec(source))) {
      out += escapeHtml(source.slice(last, m.index));
      const [text, c, s, n, f, w] = m;
      if (c) out += `<span class="tok-c">${escapeHtml(c)}</span>`;
      else if (s) out += `<span class="tok-s">${escapeHtml(s)}</span>`;
      else if (n) out += `<span class="tok-n">${n}</span>`;
      else if (f) out += words.has(lang === "sql" ? f.toLowerCase() : f) ? `<span class="tok-k">${f}</span>` : `<span class="tok-f">${f}</span>`;
      else out += words.has(lang === "sql" ? w.toLowerCase() : w) ? `<span class="tok-k">${w}</span>` : escapeHtml(text);
      last = m.index + text.length;
    }
    return out + escapeHtml(source.slice(last));
  }

  function boot() {
    const catalog = window.NOTES_CATALOG || { concepts: {}, weekTitles: {} };
    const notes = window.NOTES || { weeks: {} };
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

    const inlineMath = (text) => String(text).replace(/\\\((.+?)\\\)/g, (_, tex) => `<span class="math-inline" data-latex-inline="${escapeHtml(tex)}"></span>`);
    const rich = (value) => {
      if (value === undefined || value === null || value === "") return "";
      if (Array.isArray(value)) return `<ul>${value.map((item) => `<li>${inlineMath(item)}</li>`).join("")}</ul>`;
      return `<p>${inlineMath(value)}</p>`;
    };
    const mathBlock = (latex) => `<div class="math-display" data-latex="${escapeHtml(latex)}"><code>${escapeHtml(latex)}</code></div>`;
    const formulaHtml = (formula) => `<div class="formula">${formula.label ? `<div class="formula-label">${escapeHtml(formula.label)}</div>` : ""}${mathBlock(formula.latex)}${formula.where?.length ? `<ul class="where">${formula.where.map((item) => `<li>${inlineMath(item)}</li>`).join("")}</ul>` : ""}</div>`;
    const tableHtml = (table) => `<div class="table-wrap"><table class="notes-table"><thead><tr>${table.headers.map((h) => `<th>${inlineMath(h)}</th>`).join("")}</tr></thead><tbody>${table.rows.map((row) => `<tr>${row.map((cell) => `<td>${inlineMath(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    const codeHtml = (code) => `<figure class="code-block"><pre><code class="lang-${escapeHtml(code.lang)}">${highlight(code.source, code.lang)}</code></pre><figcaption><span>${inlineMath(code.caption || "")}</span><span class="lang">${escapeHtml(code.lang)}</span></figcaption></figure>`;

    const visuals = [];
    function visualHtml(visual) {
      const index = visuals.push(visual) - 1;
      const names = (visual.conceptIds || []).map(conceptName).join(", ");
      const body = visual.widget === "table" ? tableHtml(visual.params || visual) : `<div class="visual-body" data-visual="${index}" data-pending="1"></div>`;
      return `<figure class="visual"><h4 class="visual-title">${inlineMath(escapeHtml(visual.title))}</h4>${body}<figcaption>${inlineMath(visual.caption || "")}${names ? `<span class="ids">Concepts: ${escapeHtml(names)}</span>` : ""}</figcaption>${visual.alt ? `<p class="sr-only">${escapeHtml(visual.alt)}</p>` : ""}</figure>`;
    }

    function sectionHtml(week, weekId, section) {
      const chips = section.conceptIds.map((id) => {
        const c = catalog.concepts[id];
        const other = c?.owner && c.owner !== weekId ? ` · ${c.owner.replace("week-", "Week ")}` : "";
        return `<a class="chip ${c?.core ? "core" : ""}" href="#${id}" title="${escapeHtml(c?.gist || "")}">${escapeHtml(conceptName(id))}${c?.core ? " · core" : ""}${other}</a>`;
      }).join("");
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
        ${section.code ? `<div class="block"><div class="label">Code</div>${codeHtml(section.code)}</div>` : ""}
        ${section.table ? `<div class="block">${tableHtml(section.table)}</div>` : ""}
        ${section.visual ? visualHtml(section.visual) : ""}
        ${section.pitfalls?.length ? `<div class="block pitfalls"><div class="label">Pitfalls and instructor stress</div>${rich(section.pitfalls)}</div>` : ""}
      </section>`;
    }

    function quickHtml(week) {
      const q = week.quick;
      return `<div class="quick-sheet" data-modes="quick">
        <section class="quick-card"><h3>Key ideas</h3>${rich(q.keyIdeas)}</section>
        ${q.formulas?.length ? `<section class="quick-card"><h3>Formulas</h3><div class="quick-formulas">${q.formulas.map(formulaHtml).join("")}</div></section>` : ""}
        <section class="quick-card traps${q.formulas?.length ? "" : " side"}"><h3>Traps</h3>${rich(q.traps)}</section>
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
        ${week.bigIdea ? `<div class="big-idea"><b>Big idea</b>${inlineMath(week.bigIdea)}</div>` : ""}
        ${week.detailed.sections.map((section) => sectionHtml(week, weekId, section)).join("")}
        ${quickHtml(week)}
      </article>`;
    }

    // Navigation: consecutive weeks with the same module form one group.
    const groups = [];
    weekIds.forEach((id) => {
      const name = notes.weeks[id]?.module || catalog.weekModules?.[id] || "Weeks";
      if (groups.at(-1)?.name === name) groups.at(-1).ids.push(id); else groups.push({ name, ids: [id] });
    });
    nav.innerHTML = groups.map((group) => `<div class="nav-group">${escapeHtml(group.name)}</div>${group.ids.map((id) => {
      const title = notes.weeks[id]?.title || catalog.weekTitles?.[id] || id;
      return `<a class="nav-link ${notes.weeks[id] ? "" : "pending"}" href="#${id}" ${notes.weeks[id] ? "" : 'aria-disabled="true"'}><span>${Number(id.slice(5))}</span><span>${escapeHtml(title)}</span></a>`;
    }).join("")}`).join("");
    host.innerHTML = built.length ? built.map(weekHtml).join("") : `<p class="notice">No week notes are built yet.</p>`;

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

    // Visuals render when they come near the screen, so hidden-mode charts cost nothing.
    const cssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    const ink = cssVar("--nk-node-text");
    if (window.mermaid) window.mermaid.initialize({ startOnLoad: false, securityLevel: "strict", theme: "base", fontFamily: "Lato, sans-serif",
      themeVariables: { primaryColor: cssVar("--nk-node"), primaryBorderColor: cssVar("--nk-primary-line"), primaryTextColor: ink, lineColor: cssVar("--nk-context-line"), secondaryColor: cssVar("--nk-context-tint"), tertiaryColor: "white", fontSize: "14px" } });
    const CLASSDEFS = "\n" + [["pri", "primary"], ["data", "data"], ["model", "model"], ["good", "good"], ["cost", "cost"], ["ctx", "context"]]
      .map(([cls, role]) => `classDef ${cls} fill:${cssVar(`--nk-${role}-tint`)},stroke:${cssVar(`--nk-${role}-line`)},color:${ink}`).join("\n") + "\n";
    let mermaidCount = 0;
    async function renderVisual(node) {
      node.removeAttribute("data-pending");
      const visual = visuals[Number(node.dataset.visual)];
      if (visual.widget === "mermaid") {
        node.classList.add("mermaid-host");
        try {
          const code = /^\s*(flowchart|graph)/.test(visual.code) ? visual.code + CLASSDEFS : visual.code;
          const { svg } = await window.mermaid.render(`nk-mmd-${mermaidCount += 1}`, code);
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
      window.NotesViz.render(node, visual);
      renderMath(node);
    }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting && entry.target.dataset.pending) { observer.unobserve(entry.target); renderVisual(entry.target); }
    }), { rootMargin: "400px 0px" });
    document.querySelectorAll("[data-pending]").forEach((node) => observer.observe(node));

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

    let toastTimer;
    function toast(html) {
      document.querySelector(".toast")?.remove();
      const node = document.createElement("div");
      node.className = "toast"; node.setAttribute("role", "status"); node.innerHTML = html;
      document.body.appendChild(node);
      clearTimeout(toastTimer); toastTimer = setTimeout(() => node.remove(), 6000);
    }
    // Charts draw when they come near the screen and make the page taller, so a single jump misses.
    // Jump at once, then keep the target aligned until the layout settles or the reader scrolls.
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
      if (target) scrollToElement(target);
    }
    const onHash = () => { const id = decodeURIComponent(location.hash.slice(1)); if (id) goTo(id); };
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey) return;
      if (link.getAttribute("aria-disabled") === "true") { event.preventDefault(); return; }
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, "", link.hash);
      goTo(decodeURIComponent(link.hash.slice(1)));
    });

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
    document.getElementById("menuButton").addEventListener("click", () => sidebar.classList.toggle("open"));
    nav.addEventListener("click", () => sidebar.classList.remove("open"));
    const links = [...document.querySelectorAll(".nav-link")];
    const spy = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) links.forEach((link) => link.classList.toggle("active", link.hash === `#${entry.target.id}`));
    }), { rootMargin: "-25% 0px -65% 0px" });
    document.querySelectorAll(".week").forEach((node) => spy.observe(node));

    setMode(localStorage.getItem(modeKey) || "detailed", false);
    updateProgress();
    if (location.hash) setTimeout(onHash, 200);
    window.NOTES_APP = { setMode, goToConcept, highlight };
  }

  loadScripts((course.built || weekIds).map((id) => `assets/data/${id}.js`), boot);
})();
