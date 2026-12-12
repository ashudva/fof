/*
  Schemas for the two visuals that core/app.js draws itself.

  mermaid  visual.code: Mermaid source. flowchart TD by default, two nodes in a row at most, short labels.
           classDef names for roles: pri, data, model, good, cost, ctx (app.js adds the definitions).
  table    params: { headers: [..], rows: [[..], ..] }
*/
(function () {
  const { schemas } = window.NotesViz;
  schemas.mermaid = {
    params: {},
    check: (p, visual) => {
      const code = String(visual?.code || "");
      const errors = [];
      if (!code.trim()) errors.push("mermaid needs visual.code");
      if (/^\s*(flowchart|graph)\s+LR/.test(code) && (code.match(/-->|---|-\.->|==>/g) || []).length > 2) errors.push("flowchart LR is only for 3 short nodes or fewer, use TD");
      if (/classDef\s/.test(code)) errors.push("do not write classDef, the app adds the role classes");
      return errors;
    },
    sample: {
      title: "The medallion layout refines data in three layers",
      caption: "Bronze, silver, and gold layers of a lakehouse.",
      alt: "Raw files land in bronze, cleaned tables sit in silver, and business aggregates sit in gold.",
      code: "flowchart TD\n  A[Raw sources]:::data --> B[Bronze: raw copy]:::ctx\n  B --> C[Silver: clean and joined]:::pri\n  C --> D[Gold: business tables]:::good",
      params: {},
    },
  };
  schemas.table = {
    params: { headers: { type: "array", required: true }, rows: { type: "array", required: true } },
    check: (p) => (p.rows || []).flatMap((r, i) => (Array.isArray(r) && r.length === (p.headers || []).length ? [] : [`rows[${i}] must have one cell for each header`])),
    sample: {
      title: "Stemming cuts words, lemmatization finds dictionary forms",
      caption: "Three words after a stemmer and after a lemmatizer.",
      alt: "Studies becomes studi with the stemmer and study with the lemmatizer.",
      params: { headers: ["Word", "Porter stemmer", "Lemmatizer"], rows: [["studies", "studi", "study"], ["running", "run", "run"], ["better", "better", "good (adjective)"]] },
    },
  };
})();
