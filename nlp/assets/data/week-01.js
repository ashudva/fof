// Week 1 notes, schema v2. Source: _work/v2-spec/week-01.mjs. Built by scripts/notes-kit/v2-convert.mjs from _work/v1/week-01.js. Edit the spec, not this file.
window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-01"] = {
  "week": 1,
  "title": "Foundations of NLP",
  "module": "Foundations",
  "overview": "This week asks what natural language processing is and why industry needs it. Human language is unstructured, ambiguous, and dependent on context. The live lecture then traces the path from rules to transformers.",
  "bigIdeas": [
    {
      "text": "Natural language processing lets a machine learn patterns from text, so text must become numbers first. Understanding reads the text and generation writes it.",
      "sections": [
        "w01-nlp",
        "w01-nlu",
        "w01-applications"
      ]
    },
    {
      "text": "Language is hard for a machine because word forms vary and one string can have more than one reading.",
      "sections": [
        "w01-morphology",
        "w01-ambiguity"
      ]
    },
    {
      "text": "The field moved from fixed rules to learned libraries, then to deep learning, and then to the 2017 transformer. The course follows that path.",
      "sections": [
        "w01-evolution"
      ]
    }
  ],
  "storyline": [
    {
      "section": "w01-nlp",
      "text": "Most industry data is text, so a machine must learn patterns from it after the text becomes numbers."
    },
    {
      "section": "w01-nlu",
      "text": "Those patterns serve two jobs: understanding what a text means and generating new text."
    },
    {
      "section": "w01-applications",
      "text": "Real products combine both jobs, and you already use them in search, chat, translation, and speech. Each product must still cope with messy language."
    },
    {
      "section": "w01-morphology",
      "text": "One mess is word form, because related word forms must count as one family."
    },
    {
      "section": "w01-ambiguity",
      "text": "A second mess is meaning: one word can carry many meanings, and many words can carry one meaning."
    },
    {
      "section": "w01-evolution",
      "text": "The history of NLP is the history of tools that handle these difficulties better, from fixed rules to the transformer."
    }
  ],
  "detailed": {
    "sections": [
      {
        "id": "w01-nlp",
        "conceptIds": [
          "c.nlp",
          "c.text-data-dominance"
        ],
        "heading": "A machine learns patterns from text",
        "takeaway": "Natural language processing (NLP) lets a machine find patterns in human text. The machine does not think like a person.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Most industry data is text, not rows and columns. Legal, finance, medical, and IT records are the usual cases. Human language has no fixed fields, has more than one reading, and changes meaning with context. A model learns from examples of text. A <a href=\"#c.word-embedding\">word embedding</a> is a list of numbers for one word, so the model can use it."
          },
          {
            "type": "visual",
            "widget": "steps",
            "title": "Text becomes numbers before a model can learn",
            "caption": "Most industry data is text, so a model needs a numeric form.",
            "alt": "Tables already fit machine learning. Text must become numbers before a model can learn patterns.",
            "conceptIds": [
              "c.nlp",
              "c.text-data-dominance"
            ],
            "params": {
              "itemsLabel": "Focus",
              "steps": [
                {
                  "label": "Start from tables",
                  "detail": "Rows and columns already fit machine learning.",
                  "items": [
                    "rows",
                    "columns"
                  ],
                  "role": "context"
                },
                {
                  "label": "Meet the text",
                  "detail": "Most industry data is text, not a table.",
                  "items": [
                    "legal",
                    "finance",
                    "medical"
                  ],
                  "role": "data"
                },
                {
                  "label": "Turn text into numbers",
                  "detail": "A word embedding stores each word as a vector.",
                  "items": [
                    "word vector"
                  ],
                  "role": "model"
                },
                {
                  "label": "Learn the pattern",
                  "detail": "The model learns from those numbers.",
                  "items": [
                    "patterns"
                  ],
                  "role": "good"
                }
              ]
            }
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Know gradient descent before you study word embeddings."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Do not think that tabular machine learning is enough. Most of the data that you will meet is text."
            ]
          }
        ]
      },
      {
        "id": "w01-nlu",
        "conceptIds": [
          "c.nlu"
        ],
        "heading": "Understanding reads the text and generation writes it",
        "takeaway": "Natural language understanding (NLU) finds what a text means. Natural language generation (NLG) writes text. Both are parts of NLP.",
        "blocks": [
          {
            "type": "formula",
            "items": [
              {
                "label": "NLP contains understanding and generation",
                "latex": "\\text{NLU} \\subset \\text{NLP} \\quad \\text{and} \\quad \\text{NLG} \\subset \\text{NLP}",
                "where": [
                  "\\(\\text{NLU}\\): natural language understanding",
                  "\\(\\text{NLG}\\): natural language generation",
                  "\\(\\text{NLP}\\): natural language processing"
                ]
              }
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Sentiment, entity tags, and classification are understanding tasks. Most real systems also write text. A later week teaches <a href=\"#c.nlg\">natural language generation</a>."
          },
          {
            "type": "example",
            "title": "A support reply uses both",
            "given": "A customer writes a complaint in a chat box.",
            "steps": [
              "Read the complaint to find the intent.",
              "Write the reply that the customer will see."
            ],
            "result": "The first step is understanding. The second step is generation, and a later week teaches it."
          },
          {
            "type": "mistakes",
            "items": [
              "Do not swap the two jobs. Understanding reads meaning. Generation writes text."
            ]
          }
        ]
      },
      {
        "id": "w01-applications",
        "conceptIds": [
          "c.nlp-applications",
          "c.speech-processing"
        ],
        "heading": "You already use NLP every day",
        "takeaway": "An NLP application puts a language task inside a product. Name the task first, then the product.",
        "blocks": [
          {
            "type": "compare",
            "label": "Task by domain",
            "headers": [
              "Domain",
              "Use"
            ],
            "rows": [
              [
                "Search",
                "Find pages and rank them"
              ],
              [
                "Support",
                "Read a ticket and draft a reply"
              ],
              [
                "Health and finance",
                "Read notes, reports, and filings"
              ],
              [
                "Speech",
                "Turn speech into text, or text into speech"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Remember",
            "items": [
              "Search, translation, summaries, entity tags, speech-to-text, and question answering are applications.",
              "Email filters, recommendations, and maps are applications too.",
              "Text-to-image and text-to-video are newer applications.",
              "Speech and text conversion covers speech-to-text and text-to-speech.",
              "ChatGPT is one application, not the whole field."
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "You already use at least one NLP application every day.",
              "A convolutional network is not in this course."
            ]
          }
        ]
      },
      {
        "id": "w01-morphology",
        "conceptIds": [
          "c.morphology"
        ],
        "heading": "Related word forms share one family",
        "takeaway": "Morphology studies how words are built. A model that links related forms keeps a smaller vocabulary.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A word can appear in more than one form, such as play, plays, and played. Morphology looks at the internal structure of words and how the forms connect. Treat the forms as one family, not as unrelated strings. Then a form that the model has seen helps with a new form."
          },
          {
            "type": "mistakes",
            "items": [
              "The video names stems, roots, and affixes under this heading but does not define them.",
              "Do not use a stemming rule from the next week. This video only says that the forms are related."
            ]
          }
        ]
      },
      {
        "id": "w01-ambiguity",
        "conceptIds": [
          "c.ambiguity",
          "c.polysemy",
          "c.synonymy",
          "c.ex-duck-sentence",
          "c.ex-polysemy-bank",
          "c.ex-synonym-pairs"
        ],
        "heading": "One string can have more than one reading",
        "takeaway": "Linguistic ambiguity means more than one reading. Polysemy is one word with related meanings. Synonymy is different words with a similar meaning.",
        "blocks": [
          {
            "type": "visual",
            "widget": "compare",
            "title": "Polysemy is one word and synonymy is many words",
            "caption": "Two kinds of meaning overlap from the ambiguity lesson.",
            "alt": "Polysemy uses one word, such as bank, for related meanings. Synonymy uses different words, such as big and large.",
            "conceptIds": [
              "c.polysemy",
              "c.synonymy"
            ],
            "params": {
              "options": [
                "Polysemy",
                "Synonymy"
              ],
              "criteria": [
                {
                  "label": "Words",
                  "values": [
                    "One word",
                    "Different words"
                  ]
                },
                {
                  "label": "Meanings",
                  "values": [
                    "Related meanings",
                    "A similar meaning"
                  ]
                },
                {
                  "label": "Example",
                  "values": [
                    "bank",
                    "big and large"
                  ]
                },
                {
                  "label": "Hard part",
                  "values": [
                    "Need context",
                    "Sparse vocabulary"
                  ]
                }
              ]
            }
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "People use context to pick one reading, and a dictionary alone cannot do that. Synonymy splits one meaning across many words. The vocabulary grows sparse, and similar texts are hard to match."
          },
          {
            "type": "example",
            "title": "Two readings and three synonym pairs",
            "given": "The sentence is I saw her duck. The pairs are big and large, buy and purchase, and happy and joyful.",
            "steps": [
              "Give duck an animal reading.",
              "Give duck a movement reading. She moved down.",
              "Keep each pair as different words with a similar meaning."
            ],
            "result": "The animal reading and the movement reading stay open until context picks one. The pairs make the vocabulary sparse."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Embeddings help with this overlap. A later week teaches the vectors."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Do not swap polysemy and synonymy. Polysemy is one word. Synonymy is many words.",
              "A dictionary lookup is not enough for bank. The sentence must pick the meaning."
            ]
          }
        ]
      },
      {
        "id": "w01-evolution",
        "conceptIds": [
          "c.nlp-evolution",
          "c.rule-based-nlp",
          "c.ai-winter",
          "c.deep-learning-nlp",
          "c.flair",
          "c.gpt",
          "c.course-structure",
          "c.python-for-nlp"
        ],
        "heading": "NLP moved from rules to transformers",
        "takeaway": "NLP moved from fixed rules to libraries that learn from text, then to deep learning, and then to the 2017 transformer.",
        "blocks": [
          {
            "type": "visual",
            "widget": "steps",
            "title": "Four stages from rules to transformers",
            "caption": "Each stage adds a new way to handle language.",
            "alt": "The path runs from rules, to learned libraries, to recurrent networks, to transformers.",
            "conceptIds": [
              "c.nlp-evolution",
              "c.rule-based-nlp",
              "c.deep-learning-nlp",
              "c.gpt"
            ],
            "params": {
              "itemsLabel": "Tools",
              "steps": [
                {
                  "label": "Rules",
                  "detail": "Fixed patterns. NLTK teaches the steps.",
                  "items": [
                    "patterns",
                    "NLTK"
                  ],
                  "role": "context"
                },
                {
                  "label": "Learned libraries",
                  "detail": "spaCy, Flair, and Gensim learn from text.",
                  "items": [
                    "spaCy",
                    "Flair",
                    "Gensim"
                  ],
                  "role": "model"
                },
                {
                  "label": "Deep learning",
                  "detail": "RNN, LSTM, and GRU come before the 2017 paper.",
                  "items": [
                    "RNN",
                    "LSTM",
                    "GRU"
                  ],
                  "role": "data"
                },
                {
                  "label": "Transformers",
                  "detail": "A 2017 model scales language. GPT uses it.",
                  "items": [
                    "GPT"
                  ],
                  "role": "good"
                }
              ]
            }
          },
          {
            "type": "text",
            "label": "Terms in the story",
            "text": "An AI winter was a long gap after early models, when compute and data were too small. A <a href=\"#c.transformer\">transformer</a> is the 2017 model that handles language at a large scale. A <a href=\"#c.llm\">large language model</a> is a later model that reads and writes text at that scale."
          },
          {
            "type": "example",
            "title": "GPT is the model",
            "given": "The letters GPT stand for Generative Pre-trained Transformer.",
            "steps": [
              "Read the T as transformer.",
              "Call ChatGPT the application that uses the model.",
              "Do not call ChatGPT the model."
            ],
            "result": "People reach the model through language, not only through code."
          },
          {
            "type": "list",
            "label": "Course path",
            "ordered": true,
            "items": [
              "Intro and preprocessing, then <a href=\"#c.pos-tagging\">part-of-speech tagging</a> and <a href=\"#c.ner\">named entity recognition</a>.",
              "<a href=\"#c.word-embedding\">Word embeddings</a>, modern methods, the RNN era, transformers, and BERT.",
              "Text classification, topic modelling, large language models, and a capstone.",
              "Labs use Python, because most libraries in this course are Python libraries."
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "<a href=\"#c.nltk\">NLTK</a> is good for teaching and weak on complex industrial text.",
              "The course structure copies this history on purpose."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The lecture dates deep learning to the 1800s and 1900s. Deep learning comes much later.",
              "Week 1 says fine-tuning is outside this course. A later lecture says the transformer module will show <a href=\"#c.fine-tuning\">fine-tuning</a>.",
              "The week 1 module introduction transcript is the module 3 talk. Part-of-speech tagging and named entity recognition belong to week 3."
            ]
          }
        ],
        "background": "The library path runs from NLTK, which teaches the steps, to spaCy, Flair, and Gensim, which learn from text. The deep learning stage adds the recurrent neural network, long short-term memory, and the gated recurrent unit."
      }
    ]
  },
  "quick": {
    "keyIdeas": [
      "<b>Natural language processing</b> lets a machine learn patterns from text. It does not think like a person.",
      "<b>Text as industry data</b> is the reason the field matters. Most industry data is text, not a table.",
      "<b>Natural language understanding</b> asks what a text means. An <b>NLP application</b> such as search, chat, translation, or speech puts these tasks in a product.",
      "<b>Morphology</b> groups related word forms into one family.",
      "<b>Linguistic ambiguity</b> means a string has more than one reading. <b>Polysemy</b> is one word with related meanings. Synonymy is different words with a similar meaning.",
      "<b>Rule-based NLP</b> matches patterns and does not learn. The <b>Evolution of NLP</b> then moves through learned libraries and deep learning to the transformer.",
      "<b>GPT</b> means Generative Pre-trained Transformer. ChatGPT is the application, and GPT is the model.",
      "An AI winter followed when compute and data were scarce."
    ],
    "formulas": [
      {
        "label": "NLP contains understanding and generation",
        "latex": "\\text{NLU} \\subset \\text{NLP} \\quad \\text{and} \\quad \\text{NLG} \\subset \\text{NLP}"
      }
    ],
    "traps": [
      "Do not treat the model as a person who thinks. It learns patterns from text.",
      "Do not swap polysemy and synonymy. One word with many meanings is polysemy.",
      "Do not call ChatGPT the model. GPT is the model.",
      "The lecture dates deep learning to the 1800s. Deep learning comes much later."
    ],
    "recall": [
      {
        "q": "What does natural language processing do?",
        "a": "It lets a computer process human language by learning patterns from text."
      },
      {
        "q": "How do understanding and generation differ?",
        "a": "Understanding asks what the text means. Generation asks how the machine writes text."
      },
      {
        "q": "What is the duck sentence showing?",
        "a": "I saw her duck has two readings. Context picks the animal or the movement."
      },
      {
        "q": "What does bank show?",
        "a": "Polysemy. One word has a money meaning and a river meaning."
      },
      {
        "q": "What do the letters GPT mean?",
        "a": "Generative Pre-trained Transformer. ChatGPT is the application."
      }
    ]
  }
};
