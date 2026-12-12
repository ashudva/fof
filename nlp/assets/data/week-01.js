window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-01"] = {
  week: 1,
  title: "Foundations of NLP",
  module: "Foundations",
  overview: "This week asks what natural language processing is and why industry needs it. Human language is unstructured, ambiguous, and dependent on context. The live lecture then traces the path from rules to transformers.",
  bigIdea: "Natural language processing lets a machine learn patterns from text, and later models use those patterns to write language.",
  detailed: {
    sections: [
      {
        id: "w01-nlp",
        conceptIds: ["c.nlp", "c.text-data-dominance"],
        heading: "A machine learns patterns from text",
        body: {
          what: "Natural language processing lets a computer process human language. The language is unstructured, ambiguous, and dependent on context.",
          why: "Text as industry data means most industry records are text, not tables. Legal, finance, medical, and IT data are the usual cases. A <a href=\"#c.word-embedding\">word embedding</a> turns that text into numbers.",
          how: [
            "Learn patterns from examples of text.",
            "Do not treat the model as a mind that thinks.",
            "Turn text into numbers before a model can use it."
          ]
        },
        example: {
          title: "Industry text is not a table",
          given: "Tabular machine learning already handles rows and columns.",
          steps: [
            "Note that legal, finance, medical, and IT data are mostly text.",
            "Turn that text into numbers before a model can use it."
          ],
          result: "That numeric form is a word embedding. A later week teaches the vectors."
        },
        visual: {
          widget: "steps",
          title: "Text becomes numbers before a model can learn",
          caption: "Most industry data is text, so a model needs a numeric form.",
          alt: "Tables already fit machine learning. Text must become numbers before a model can learn patterns.",
          conceptIds: ["c.nlp", "c.text-data-dominance"],
          params: {
            itemsLabel: "Focus",
            steps: [
              { label: "Start from tables", detail: "Rows and columns already fit machine learning.", items: ["rows", "columns"], role: "context" },
              { label: "Meet the text", detail: "Most industry data is text, not a table.", items: ["legal", "finance", "medical"], role: "data" },
              { label: "Turn text into numbers", detail: "A word embedding stores each word as a vector.", items: ["word vector"], role: "model" },
              { label: "Learn the pattern", detail: "The model learns from those numbers.", items: ["patterns"], role: "good" }
            ]
          }
        },
        pitfalls: [
          "Instructor stress: a machine learns patterns from text. It does not think like a person.",
          "Instructor stress: know gradient descent before you study word embeddings.",
          "Do not start from tables only. Most of the data you will meet is text."
        ]
      },
      {
        id: "w01-nlu",
        conceptIds: ["c.nlu"],
        heading: "Understanding asks what the text means",
        body: {
          what: "Natural language understanding asks what a text means. Sentiment, entity tags, and classification are understanding tasks.",
          why: "Understanding extracts the intent of a text, such as a sentiment or a class. Most real systems also write text. A later week teaches <a href=\"#c.nlg\">natural language generation</a>.",
          how: [
            "Use understanding when you need the meaning of a text.",
            "Use generation when the machine must write the text.",
            "Expect a real product to do both jobs."
          ]
        },
        formula: [
          {
            label: "NLP contains understanding and generation",
            latex: "\\text{NLU} \\subset \\text{NLP} \\quad \\text{and} \\quad \\text{NLG} \\subset \\text{NLP}",
            where: [
              "\\(\\text{NLU}\\): natural language understanding",
              "\\(\\text{NLG}\\): natural language generation",
              "\\(\\text{NLP}\\): natural language processing"
            ]
          }
        ],
        example: {
          title: "A support reply uses both",
          given: "A customer writes a complaint in a chat box.",
          steps: [
            "Read the complaint to find the intent.",
            "Write the reply that the customer will see."
          ],
          result: "The first step is understanding. The second step is generation, and a later week teaches it."
        },
        pitfalls: [
          "Instructor stress: most real systems combine understanding and generation.",
          "Do not swap the two jobs. Understanding reads meaning. Generation writes text."
        ]
      },
      {
        id: "w01-applications",
        conceptIds: ["c.nlp-applications", "c.speech-processing"],
        heading: "Applications already sit in daily tools",
        body: {
          what: "An NLP application puts a language task inside a product. Search, chat, translation, and spam filters are applications.",
          why: "Speech and text conversion covers speech-to-text and text-to-speech. You already use at least one of these tools each day.",
          how: [
            "Name the task before you name the product.",
            "Treat ChatGPT as one application, not as the whole field.",
            "Group each tool by its task, such as search, support, health, or speech."
          ]
        },
        example: {
          title: "Tools you already use",
          given: "The lecture lists search, translation, summaries, entity tags, speech-to-text, and question answering.",
          steps: [
            "Add email filters, recommendations, and maps from the same lecture.",
            "Add text-to-image and text-to-video as later applications."
          ],
          result: "Each item is an NLP application. You do not need a new product to see one."
        },
        table: {
          headers: ["Domain", "Use"],
          rows: [
            ["Search", "Find pages and rank them"],
            ["Support", "Read a ticket and draft a reply"],
            ["Health and finance", "Read notes, reports, and filings"],
            ["Speech", "Turn speech into text, or text into speech"]
          ]
        },
        pitfalls: [
          "Instructor stress: you already use at least one NLP application every day.",
          "A convolutional network is not in this course.",
          "Do not call every chat product the whole field. ChatGPT is one application."
        ]
      },
      {
        id: "w01-morphology",
        conceptIds: ["c.morphology"],
        heading: "Morphology studies the shape of a word",
        body: {
          what: "Morphology studies the internal structure of words and how related forms connect. It lets a model treat those forms as one family.",
          why: "Related forms share a structure. A model that uses that link keeps a smaller vocabulary and can generalise.",
          how: [
            "Group related word forms by that link.",
            "Use the link so a seen form helps a new form.",
            "Do not treat each form as a new word."
          ]
        },
        example: {
          title: "Related forms share one family",
          given: "A word can appear in more than one form in running text.",
          steps: [
            "Treat the forms as related, not as unrelated strings.",
            "Keep one family instead of one row for each form."
          ],
          result: "The vocabulary stays smaller, so the model can reuse a form it has seen."
        },
        pitfalls: [
          "The morphology heading names stems, roots, and affixes. The video does not define them.",
          "Do not import a stemming rule from the next week. This video only says that the forms are related."
        ]
      },
      {
        id: "w01-ambiguity",
        conceptIds: ["c.ambiguity", "c.polysemy", "c.synonymy", "c.ex-duck-sentence", "c.ex-polysemy-bank", "c.ex-synonym-pairs"],
        heading: "One string can have more than one reading",
        body: {
          what: "Linguistic ambiguity means a word, a phrase, or a sentence has more than one reading. People use context to pick one reading.",
          why: "Polysemy is one word with related meanings, such as bank for money or a river. Synonymy uses different words for a similar meaning, and that split makes the vocabulary sparse.",
          how: [
            "Read duck in I saw her duck as an animal or as a movement.",
            "Read bank as a money bank or as a river bank.",
            "Keep big and large, buy and purchase, and happy and joyful as pairs.",
            "Do not stop at a dictionary. Context picks the reading."
          ]
        },
        example: {
          title: "Two readings and three synonym pairs",
          given: "The sentence is I saw her duck. The pairs are big and large, buy and purchase, and happy and joyful.",
          steps: [
            "Give duck an animal reading.",
            "Give duck a movement reading. She moved down.",
            "Keep each pair as different words with a similar meaning."
          ],
          result: "The animal reading and the movement reading stay open until context picks one. The pairs make the vocabulary sparse."
        },
        visual: {
          widget: "compare",
          title: "Polysemy is one word and synonymy is many words",
          caption: "Two kinds of meaning overlap from the ambiguity lesson.",
          alt: "Polysemy uses one word, such as bank, for related meanings. Synonymy uses different words, such as big and large.",
          conceptIds: ["c.polysemy", "c.synonymy"],
          params: {
            options: ["Polysemy", "Synonymy"],
            criteria: [
              { label: "Words", values: ["One word", "Different words"] },
              { label: "Meanings", values: ["Related meanings", "A similar meaning"] },
              { label: "Example", values: ["bank", "big and large"] },
              { label: "Hard part", values: ["Need context", "Sparse vocabulary"] }
            ]
          }
        },
        pitfalls: [
          "Instructor stress: embeddings help with this overlap. A later week teaches the vectors.",
          "Do not swap polysemy and synonymy. Polysemy is one word. Synonymy is many words.",
          "A dictionary lookup is not enough for bank. The sentence must pick the meaning."
        ]
      },
      {
        id: "w01-evolution",
        conceptIds: ["c.nlp-evolution", "c.rule-based-nlp", "c.ai-winter", "c.deep-learning-nlp", "c.flair", "c.gpt", "c.course-structure", "c.python-for-nlp"],
        heading: "The field moved from rules to transformers",
        body: {
          what: "The evolution of NLP runs from fixed rules to learned models. Rule-based NLP matches patterns and does not learn from data.",
          why: "An AI winter is the long gap after early models, when compute and data were too small. A <a href=\"#c.transformer\">transformer</a> is the 2017 model that processes language at a large scale. A <a href=\"#c.llm\">large language model</a> is a later model that reads and writes text at that scale.",
          how: [
            "Match text with rules first. <a href=\"#c.nltk\">NLTK</a> teaches those steps and is weak on complex industrial text.",
            "Move to learned libraries. Flair is one of them, with <a href=\"#c.spacy\">spaCy</a> and <a href=\"#c.gensim\">Gensim</a>.",
            "Call the next stage the deep learning stage.",
            "Use a <a href=\"#c.rnn\">recurrent neural network</a>, <a href=\"#c.lstm\">long short-term memory</a>, and a <a href=\"#c.gru\">gated recurrent unit</a>.",
            "Read GPT as Generative Pre-trained Transformer. ChatGPT is the application, and GPT is the model.",
            "Follow this path: intro, preprocessing, <a href=\"#c.pos-tagging\">part-of-speech tagging</a>, <a href=\"#c.ner\">named entity recognition</a>, and <a href=\"#c.word-embedding\">word embeddings</a>.",
            "Continue with modern methods, the RNN era, transformers, and BERT.",
            "End with text classification, topic modelling, large language models, and a capstone.",
            "Use Python for the labs, because most libraries in this course are Python libraries."
          ]
        },
        example: {
          title: "GPT is the model",
          given: "The letters GPT stand for Generative Pre-trained Transformer.",
          steps: [
            "Read the T as transformer.",
            "Call ChatGPT the application that uses the model.",
            "Do not call ChatGPT the model."
          ],
          result: "People reach the model through language, not only through code."
        },
        visual: {
          widget: "steps",
          title: "Four stages from rules to transformers",
          caption: "Each stage adds a new way to handle language.",
          alt: "The path runs from rules, to learned libraries, to recurrent networks, to transformers.",
          conceptIds: ["c.nlp-evolution", "c.rule-based-nlp", "c.deep-learning-nlp", "c.gpt"],
          params: {
            itemsLabel: "Tools",
            steps: [
              { label: "Rules", detail: "Fixed patterns. NLTK teaches the steps.", items: ["patterns", "NLTK"], role: "context" },
              { label: "Learned libraries", detail: "spaCy, Flair, and Gensim learn from text.", items: ["spaCy", "Flair", "Gensim"], role: "model" },
              { label: "Deep learning", detail: "RNN, LSTM, and GRU come before the 2017 paper.", items: ["RNN", "LSTM", "GRU"], role: "data" },
              { label: "Transformers", detail: "A 2017 model scales language. GPT uses it.", items: ["GPT"], role: "good" }
            ]
          }
        },
        pitfalls: [
          "Instructor stress: NLTK is good for teaching and weak on complex industrial text.",
          "The lecture dates deep learning to the 1800s and 1900s. Deep learning comes much later.",
          "Week 1 says fine-tuning is outside this course. A later lecture says the transformer module will show <a href=\"#c.fine-tuning\">fine-tuning</a>.",
          "The week 1 module introduction transcript is the module 3 talk. <a href=\"#c.pos-tagging\">Part-of-speech tagging</a> and <a href=\"#c.ner\">named entity recognition</a> belong to week 3."
        ]
      }
    ]
  },
  quick: {
    keyIdeas: [
      "Natural language processing lets a computer process human language. Natural language understanding asks what the text means.",
      "An NLP application uses those tasks in search, chat, translation, and speech.",
      "Morphology groups related word forms. Linguistic ambiguity means a string has more than one reading.",
      "Polysemy is one word with related meanings. Synonymy uses different words for a similar meaning.",
      "Text as industry data is the reason the field matters. Most industry data is text, not a table.",
      "Rule-based NLP matches patterns and does not learn. The evolution of NLP then moves through learned libraries to later models.",
      "GPT means Generative Pre-trained Transformer. ChatGPT is the application, and GPT is the model.",
      "An AI winter followed when compute and data were scarce."
    ],
    formulas: [
      {
        label: "NLP contains understanding and generation",
        latex: "\\text{NLU} \\subset \\text{NLP} \\quad \\text{and} \\quad \\text{NLG} \\subset \\text{NLP}"
      }
    ],
    traps: [
      "Do not treat the model as a person who thinks. It learns patterns from text.",
      "Do not swap polysemy and synonymy. One word with many meanings is polysemy.",
      "Do not call ChatGPT the model. GPT is the model.",
      "The lecture dates deep learning to the 1800s. Deep learning comes much later."
    ],
    recall: [
      { q: "What does natural language processing do?", a: "It lets a computer process human language by learning patterns from text." },
      { q: "How do understanding and generation differ?", a: "Understanding asks what the text means. Generation asks how the machine writes text." },
      { q: "What is the duck sentence showing?", a: "I saw her duck has two readings. Context picks the animal or the movement." },
      { q: "What does bank show?", a: "Polysemy. One word has a money meaning and a river meaning." },
      { q: "What do the letters GPT mean?", a: "Generative Pre-trained Transformer. ChatGPT is the application." }
    ]
  }
};
