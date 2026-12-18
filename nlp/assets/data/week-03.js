// Week 3 notes, schema v2. Source: _work/v2-spec/week-03.mjs. Built by scripts/notes-kit/v2-convert.mjs from _work/v1/week-03.js. Edit the spec, not this file.
window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-03"] = {
  "week": 3,
  "title": "POS Tagging and NER",
  "module": "Foundations",
  "overview": "This week labels each word with a grammatical role, then finds the real-world things in the sentence. You compare NLTK, spaCy, and Flair on the same text. The live lab then pulls JSON objects out of a mixed reply.",
  "bigIdeas": [
    {
      "text": "A part-of-speech tag comes from the sentence, so the same word can get a different tag each time. Libraries print different tag sets.",
      "sections": [
        "w03-pos",
        "w03-spacy-pos",
        "w03-nltk-pos",
        "w03-flair-pos"
      ]
    },
    {
      "text": "Named entity recognition gives the type of a real-world thing, while a part-of-speech tag gives the role of a word. The three libraries can disagree on a label.",
      "sections": [
        "w03-ner",
        "w03-spacy-ner",
        "w03-nltk-ner",
        "w03-flair-ner"
      ]
    },
    {
      "text": "NLTK teaches the steps, spaCy gives speed, and Flair gives a higher score when you can wait. All three are pre-trained and do not learn during the call.",
      "sections": [
        "w03-choice"
      ]
    },
    {
      "text": "A non-greedy pattern with re.finditer pulls each JSON object out of a mixed reply, while a greedy pattern fails on two objects.",
      "sections": [
        "w03-json"
      ]
    }
  ],
  "storyline": [
    {
      "section": "w03-pos",
      "text": "A tag gives the role of a word, and the sentence decides that role, so a dictionary cannot do the job. Three libraries can tag words."
    },
    {
      "section": "w03-spacy-pos",
      "text": "spaCy is the first tool to try. It prints a label for each word and links each word to the word that it depends on."
    },
    {
      "section": "w03-nltk-pos",
      "text": "NLTK prints Penn Treebank tags, and Flair prints Penn tags too. The libraries can still disagree on a word, because their training and settings differ."
    },
    {
      "section": "w03-ner",
      "text": "After the role of a word, the next question is what kind of thing a name is. That question is named entity recognition."
    },
    {
      "section": "w03-spacy-ner",
      "text": "spaCy reads entities from doc.ents, and its labels fit the Apple sentence."
    },
    {
      "section": "w03-nltk-ner",
      "text": "NLTK needs the POS tag first and labels Apple as a place. Flair can return a wrong span. Thus the tools disagree."
    },
    {
      "section": "w03-choice",
      "text": "These disagreements lead to a choice by speed and accuracy, not to one winner. The last section turns to model replies that hold JSON."
    },
    {
      "section": "w03-json",
      "text": "A non-greedy pattern pulls each JSON object out of a mixed reply, where a greedy pattern fails."
    }
  ],
  "detailed": {
    "sections": [
      {
        "id": "w03-pos",
        "conceptIds": [
          "c.pos-tagging",
          "c.contextual-pos",
          "c.ex-book-pos"
        ],
        "heading": "The tag depends on the sentence",
        "takeaway": "Part-of-speech (POS) tagging gives each word a grammatical category. The sentence decides the tag, not a dictionary.",
        "builds": {
          "id": "c.ambiguity",
          "text": "One spelling can carry more than one role, as one word can carry more than one reading."
        },
        "blocks": [
          {
            "type": "example",
            "title": "book is a verb and a noun",
            "given": "The two sentences are I will book a ticket and Read this book.",
            "steps": [
              "Read book in the first sentence as the action.",
              "Read book in the second sentence as the object.",
              "Assign the tag from the sentence, not from a word list."
            ],
            "result": "The first book is a verb. The second book is a noun."
          },
          {
            "type": "list",
            "label": "Read the tags",
            "items": [
              "Natural language processing is fascinating: adjective, noun, noun, verb, adjective.",
              "I will book a ticket: book is a verb.",
              "Read this book: book is a noun."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Do not keep one tag for book in every sentence."
            ]
          }
        ]
      },
      {
        "id": "w03-spacy-pos",
        "conceptIds": [
          "c.spacy-pos",
          "c.dependency-parsing",
          "c.displacy"
        ],
        "heading": "spaCy labels the role and the link",
        "takeaway": "spaCy prints the label in <code>token.pos_</code>. Dependency parsing links each word to the word that it depends on.",
        "blocks": [
          {
            "type": "code",
            "lang": "python",
            "caption": "Print coarse labels with token.pos_ (lab L02 spaCy).",
            "source": "nlp = spacy.load(\"en_core_web_sm\")\ndoc = nlp(\"I will book a ticket.\")\nfor token in doc:\n    print(token.text, token.pos_)"
          },
          {
            "type": "example",
            "title": "Two book sentences in spaCy",
            "given": "The sentences are I will book a ticket. and Read this book!",
            "steps": [
              "Print token.text and token.pos_ for the first sentence.",
              "Print the same pair for the second sentence."
            ],
            "result": "The first book is VERB. The second book is NOUN. The other labels are PRON, AUX, DET, and PUNCT."
          },
          {
            "type": "list",
            "label": "Read the links",
            "items": [
              "<code>token.pos</code> is a numeric id, such as 95, 87, or 100. The label is <code>token.pos_</code>.",
              "On I will book a ticket, book links to I and to ticket. Will is the auxiliary, and ticket links to a.",
              "On Read this book, book links to this, and read links to book.",
              "In a notebook, call <code>displacy.render</code> to draw the tree. Do not call <code>displacy.serve</code>."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "In a notebook, warning W011 says to use <code>displacy.render</code>, not <code>displacy.serve</code>.",
              "Do not read <code>token.pos</code> as the label. That value is a number."
            ]
          }
        ]
      },
      {
        "id": "w03-nltk-pos",
        "conceptIds": [
          "c.penn-treebank",
          "c.nltk-pos",
          "c.averaged-perceptron-tagger",
          "c.upenn-tagset"
        ],
        "heading": "NLTK prints Penn Treebank tags",
        "takeaway": "NLTK prints Penn Treebank tags after <code>pos_tag</code>. The lab shows NN for the verb book. That is a source slip: the tag is VB.",
        "blocks": [
          {
            "type": "visual",
            "widget": "compare",
            "title": "spaCy marks book as VERB and NLTK prints NN",
            "caption": "Same sentence, two tag sets.",
            "alt": "In I will book a ticket, spaCy prints VERB and the NLTK lab prints NN. VERB matches the lesson.",
            "conceptIds": [
              "c.spacy-pos",
              "c.nltk-pos",
              "c.ex-book-pos"
            ],
            "params": {
              "options": [
                "spaCy",
                "NLTK"
              ],
              "criteria": [
                {
                  "label": "book in I will book",
                  "values": [
                    "VERB",
                    "NN"
                  ],
                  "best": 0
                },
                {
                  "label": "Tag set",
                  "values": [
                    "Coarse label",
                    "Penn Treebank"
                  ]
                },
                {
                  "label": "Learns on this call",
                  "values": [
                    "No",
                    "No"
                  ]
                }
              ]
            }
          },
          {
            "type": "list",
            "label": "Tags to know",
            "items": [
              "DT is a determiner, NN is a common noun, and VBZ is a present verb for a third person.",
              "Call <code>nltk.help.upenn_tagset</code> with a tag to read its gloss.",
              "Download <code>punkt_tab</code>, <code>averaged_perceptron_tagger_eng</code>, and <code>tagsets_json</code> first."
            ]
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Tag the book sentence and the NLTK sentence (lab L02 NLTK).",
            "source": "book = nltk.pos_tag(word_tokenize(\"I will book a ticket.\"))\nsentence = nltk.pos_tag(word_tokenize(\"NLTK is a powerful library for natural language processing.\"))"
          },
          {
            "type": "example",
            "label": "Example with a source slip",
            "title": "book prints as NN",
            "given": "The sentence is I will book a ticket. A second sentence starts with NLTK is a powerful library.",
            "steps": [
              "Tag the book sentence with pos_tag.",
              "Tag the NLTK sentence with pos_tag.",
              "Read NN, VBZ, DT, JJ, and IN from the Penn set."
            ],
            "result": "The lab prints book as NN. The lesson tag is VERB. NLTK itself is NNP, is is VBZ, and powerful is JJ."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "The tagger is pre-trained. It does not learn a new tag during the call."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Source slip: the lab prints book as NN in I will book a ticket. The lesson and spaCy tag it as a verb. The correct Penn tag is VB.",
              "The instructor agrees when a student calls this tagger a multi-layer perceptron. Do not use that name. The model is an averaged perceptron.",
              "NLTK tags will as MD. spaCy tags the same word as AUX."
            ]
          }
        ]
      },
      {
        "id": "w03-flair-pos",
        "conceptIds": [
          "c.flair-pos",
          "c.flair"
        ],
        "heading": "Flair needs predict before it shows tags",
        "takeaway": "Flair loads a <code>SequenceTagger</code> with pos, wraps the text in a <code>Sentence</code>, and prints Penn tags after <code>predict</code>.",
        "blocks": [
          {
            "type": "steps",
            "label": "Tag with Flair",
            "items": [
              "Load <code>SequenceTagger</code> with pos.",
              "Call <code>predict</code> on the sentence.",
              "Read Penn tags from <code>to_tagged_string</code>."
            ]
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Tag one Flair sentence (lab L02 Flair).",
            "source": "tagger = SequenceTagger.load(\"pos\")\nsentence = Sentence(\"Flair is a great library for Natural Language Processing. You must check it out!\")\ntagger.predict(sentence)\nprint(sentence.to_tagged_string())"
          },
          {
            "type": "example",
            "title": "Natural Language Processing as proper nouns",
            "given": "The sentence is Flair is a great library for Natural Language Processing. You must check it out!",
            "steps": [
              "Load the pos tagger and call predict.",
              "Read the tag on Natural, Language, and Processing."
            ],
            "result": "Those three words are NNP. Flair is NNP, is is VBZ, great is JJ, must is MD, and check is VB. library is NN, for is IN, You is PRP, and out is RP."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Start with spaCy when you need a first tagger.",
              "The libraries disagree because their training text and settings differ."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "spaCy and NLTK tag review as a noun. Flair tags it as a verb. The verb was the intended reading."
            ]
          }
        ],
        "background": "<a href=\"#c.flair\">Flair</a> is the library from week 1. The same tag list is also on <a href=\"#c.hugging-face\">Hugging Face</a>."
      },
      {
        "id": "w03-ner",
        "conceptIds": [
          "c.ner",
          "c.named-entity-types",
          "c.ner-vs-pos",
          "c.ner-ambiguity"
        ],
        "heading": "A named entity is a thing in the world",
        "takeaway": "Named entity recognition (NER) finds a real-world thing and its type. A POS tag gives the role of a word, and NER gives its type.",
        "blocks": [
          {
            "type": "list",
            "label": "Role versus type",
            "hook": "POS is the role. NER is the type.",
            "items": [
              "NER answers who, what, where, and when.",
              "A word can be a noun and still be an organization. In Apple released a new product in India, Apple is both.",
              "One name can be a person, a place, or an organization. This is entity ambiguity.",
              "Use the POS tag and the dependency link as clues."
            ]
          },
          {
            "type": "compare",
            "label": "Common entity types",
            "headers": [
              "Type",
              "What it marks"
            ],
            "rows": [
              [
                "PERSON",
                "A person"
              ],
              [
                "ORG",
                "A company, an agency, or another organization"
              ],
              [
                "GPE",
                "A country, a city, or another place"
              ],
              [
                "MONEY",
                "A monetary value"
              ],
              [
                "DATE",
                "A date or a period"
              ]
            ]
          },
          {
            "type": "example",
            "title": "A person, an organization, and an open name",
            "given": "Sundar Pichai is the CEO of Google. Washington can be a person, a place, or an organization.",
            "steps": [
              "Mark Sundar Pichai as PERSON.",
              "Mark Google as ORG.",
              "Keep Washington open until the sentence picks one type."
            ],
            "result": "The first sentence has a person and an organization. The string Washington still needs its sentence."
          },
          {
            "type": "mistakes",
            "items": [
              "Do not treat the POS tag as the entity type. Apple can be a noun and an organization.",
              "A boundary can be unclear. Do not guess a span that the sentence does not support."
            ]
          }
        ],
        "background": "The instructor says the tags are metadata, so a later model can see the role and the link."
      },
      {
        "id": "w03-spacy-ner",
        "conceptIds": [
          "c.spacy-ner",
          "c.ex-apple-ner"
        ],
        "heading": "spaCy reads entities from doc.ents",
        "takeaway": "After spaCy parses the text, <code>doc.ents</code> holds each entity with its text and its <code>label_</code>.",
        "blocks": [
          {
            "type": "example",
            "title": "Apple buys a startup",
            "given": "Apple is looking at buying a U.K. startup for $1 billion.Elon Musk mentioned that the deal might close by December 2026.",
            "steps": [
              "Parse the joined text with the small English model.",
              "Read each entity label."
            ],
            "result": "Apple is ORG, U.K. is GPE, $1 billion is MONEY, Elon Musk is PERSON, and December 2026 is DATE."
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "List spaCy entities on the joined Apple text (lab L03 spaCy).",
            "source": "text = (\n    \"Apple is looking at buying a U.K. startup for $1 billion.\"\n    \"Elon Musk mentioned that the deal might close by December 2026.\"\n)\ndoc = nlp(text)\nfor ent in doc.ents:\n    print(ent.text, ent.label_)"
          },
          {
            "type": "list",
            "label": "Remember",
            "items": [
              "Call <code>spacy.explain</code> to read what a label means.",
              "ORG is an organization, GPE is a place, and MONEY is a monetary value.",
              "The video and the instructor treat spaCy as the industrial NER tool."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The two lab sentences have no space after billion. spaCy still separates the person from the money."
            ]
          }
        ]
      },
      {
        "id": "w03-nltk-ner",
        "conceptIds": [
          "c.nltk-ner",
          "c.ne-chunk",
          "c.outside-tag"
        ],
        "heading": "NLTK finds entities only after the POS tag",
        "takeaway": "NLTK runs <code>ne_chunk</code> on the output of <code>pos_tag</code>. A bare token has the outside tag O.",
        "blocks": [
          {
            "type": "visual",
            "widget": "steps",
            "title": "NLTK finds an entity only after the POS tag",
            "caption": "Three calls, in this order, on the Apple text.",
            "alt": "Tokenise, then tag the part of speech, then chunk. A bare token is O, and a Tree node is an entity.",
            "conceptIds": [
              "c.nltk-ner",
              "c.ne-chunk",
              "c.outside-tag"
            ],
            "params": {
              "itemsLabel": "Output",
              "steps": [
                {
                  "label": "Tokenise",
                  "detail": "Split the joined Apple text into words.",
                  "items": [
                    "word_tokenize"
                  ],
                  "role": "data"
                },
                {
                  "label": "Tag the POS",
                  "detail": "Apple is NNP in this lab.",
                  "items": [
                    "pos_tag",
                    "NNP"
                  ],
                  "role": "primary"
                },
                {
                  "label": "Chunk",
                  "detail": "ne_chunk builds a tree. O means outside.",
                  "items": [
                    "ne_chunk",
                    "O"
                  ],
                  "role": "model"
                },
                {
                  "label": "Read the type",
                  "detail": "The lab says GPE for Apple. ORG is the company type.",
                  "items": [
                    "GPE",
                    "ORG"
                  ],
                  "role": "cost"
                }
              ]
            }
          },
          {
            "type": "list",
            "label": "Remember",
            "items": [
              "The chunker uses five classes: GPE, PERSON, ORGANIZATION, LOCATION, and FACILITY.",
              "A Tree node is an entity. A bare token is O, and it is not an entity.",
              "Download <code>punkt_tab</code>, <code>averaged_perceptron_tagger_eng</code>, <code>words</code>, and <code>maxent_ne_chunker_tab</code> first."
            ]
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Chunk entities after the POS tag (lab L03 NLTK).",
            "source": "ne_tree = ne_chunk(pos_tag(word_tokenize(text)))\nfor chunk in ne_tree:\n    if isinstance(chunk, Tree):\n        print(chunk)"
          },
          {
            "type": "example",
            "title": "NLTK marks Apple as GPE",
            "given": "The text is the same joined Apple sentence.",
            "steps": [
              "Tag the POS, then call ne_chunk.",
              "Read the chunk label on Apple and on Musk."
            ],
            "result": "The lab shows Apple as GPE with POS NNP, and Musk as PERSON. A company should be ORG, which is the spaCy label."
          },
          {
            "type": "mistakes",
            "items": [
              "The lab tags Apple as GPE. A company should be ORG. spaCy uses ORG on this sentence.",
              "The spoken line swaps the POS tag and the entity tag for Apple. The lab shows POS NNP and entity GPE.",
              "Do not skip the POS tag. <code>ne_chunk</code> needs those tags."
            ]
          }
        ]
      },
      {
        "id": "w03-flair-ner",
        "conceptIds": [
          "c.flair-ner"
        ],
        "heading": "Flair spans stay empty until you call predict",
        "takeaway": "Flair NER loads a tagger with ner and reads <code>get_spans</code> after <code>predict</code>. A span can still be wrong.",
        "blocks": [
          {
            "type": "example",
            "title": "The third span glues two names",
            "given": "The text is the joined Apple sentence, with no space after billion.",
            "steps": [
              "Call predict, then get_spans.",
              "Read the score on Apple and on U.K.",
              "Read the third span."
            ],
            "result": "Apple is ORG at 0.9987, and U.K. is LOC at 0.9987. The third span is billion.Elon Musk as ORG at 0.9429, and that span is wrong."
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Read Flair entity spans after predict (lab L03 Flair).",
            "source": "ner_model = SequenceTagger.load(\"ner\")\nsentence = Sentence(text)\nner_model.predict(sentence)\nfor entity in sentence.get_spans(\"ner\"):\n    print(entity)"
          },
          {
            "type": "list",
            "label": "Remember",
            "items": [
              "Call <code>predict</code> first. Without that call, the spans stay empty.",
              "Reject a span that glues the money to the person."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The third span glues the money to the person and calls the pair ORG. There is no space. The person and the money are separate.",
              "The lesson names tags such as S-ORG and B-PER. It does not define those letters."
            ]
          }
        ]
      },
      {
        "id": "w03-choice",
        "conceptIds": [
          "c.library-comparison",
          "c.spacy-transition-parser",
          "c.bloom-embedding",
          "c.flair-bilstm-crf",
          "c.flair-embedding",
          "c.speed-accuracy-tradeoff",
          "c.pretrained-nlp-model"
        ],
        "heading": "Pick the library for speed or for accuracy",
        "takeaway": "Pick NLTK to learn the steps, spaCy for speed, and Flair for a higher score when you can wait. None learns during the call.",
        "blocks": [
          {
            "type": "visual",
            "widget": "compare",
            "title": "NLTK teaches, spaCy is fastest, and Flair scores higher",
            "caption": "Use the lesson comparison, not the pasted note in the NER lab.",
            "alt": "NLTK is for learning. spaCy is fastest. Flair sits in the middle on speed and is the choice when you can wait.",
            "conceptIds": [
              "c.library-comparison",
              "c.speed-accuracy-tradeoff"
            ],
            "params": {
              "options": [
                "NLTK",
                "spaCy",
                "Flair"
              ],
              "criteria": [
                {
                  "label": "Best use",
                  "values": [
                    "Learn the steps",
                    "Production speed",
                    "Higher score"
                  ]
                },
                {
                  "label": "Speed",
                  "values": [
                    "Slowest",
                    "Fastest",
                    "In the middle"
                  ],
                  "best": 1
                },
                {
                  "label": "Model",
                  "values": [
                    "Classical pipeline",
                    "Shallow feedforward",
                    "Bi-LSTM-CRF"
                  ]
                },
                {
                  "label": "Learns now",
                  "values": [
                    "No",
                    "No",
                    "No"
                  ]
                }
              ]
            }
          },
          {
            "type": "example",
            "title": "A large pile of tweets",
            "given": "You must tag a large pile of short texts before a deadline.",
            "steps": [
              "Pick spaCy when speed matters more than the last fraction of accuracy.",
              "Pick Flair when you can wait and you need the higher score.",
              "Pick NLTK when the goal is to see each step."
            ],
            "result": "spaCy is the production default in this lesson. Flair is often the most accurate of the three, and it is heavier."
          },
          {
            "type": "list",
            "label": "Under the hood",
            "items": [
              "The spaCy transition parser is a shallow feedforward network with Bloom embeddings.",
              "Flair uses a Bi-LSTM-CRF and a Flair embedding, which is a contextual string embedding. A later week teaches <a href=\"#c.lstm\">long short-term memory</a>.",
              "A pre-trained NLP model has fixed weights, so it does not learn a new tag on this call.",
              "The string embedding can separate <a href=\"#c.polysemy\">polysemy</a>."
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Start with spaCy. Flair is heavy, and many peers do not know it.",
              "Flair is often more accurate and also heavier. Choose the tool that you can justify for the task."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "A pasted NER note says spaCy uses a convolutional network or a transformer. The lesson says a shallow feedforward network.",
              "The video says Flair has a higher F1 score than spaCy. It does not give the number."
            ]
          }
        ]
      },
      {
        "id": "w03-json",
        "conceptIds": [
          "c.extract-json",
          "c.re-search",
          "c.re-dotall",
          "c.greedy-match",
          "c.re-finditer",
          "c.extract-all-json",
          "c.extract-merged-json",
          "c.ex-alice-json",
          "c.ex-two-json"
        ],
        "heading": "Pull JSON out of a mixed reply",
        "takeaway": "A greedy pattern spans from the first brace to the last, so two JSON objects fail. Use a non-greedy pattern with <code>re.finditer</code>.",
        "builds": {
          "id": "c.regex",
          "text": "The brace pattern is a regular expression, as in week 2."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "JSON is text in braces that holds keys and values. A model reply can mix prose and JSON, and the pipeline needs the dict."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Greedy and non-greedy JSON spans",
                "latex": "\\{.*\\} \\quad \\text{versus} \\quad \\{.*?\\}",
                "where": [
                  "\\(\\{.*\\}\\): greedy, from the first brace to the last brace",
                  "\\(\\{.*?\\}\\): non-greedy, one object at a time"
                ]
              }
            ]
          },
          {
            "type": "visual",
            "widget": "compare",
            "title": "A greedy span fails when the text has two objects",
            "caption": "Use the non-greedy pattern with finditer for more than one object.",
            "alt": "A greedy pattern returns an empty dict on two JSON objects. A non-greedy pattern returns each object.",
            "conceptIds": [
              "c.greedy-match",
              "c.re-finditer",
              "c.extract-json"
            ],
            "params": {
              "options": [
                "Greedy .*",
                "Non-greedy .*?"
              ],
              "criteria": [
                {
                  "label": "One object",
                  "values": [
                    "Returns the dict",
                    "Returns the dict"
                  ]
                },
                {
                  "label": "Two objects",
                  "values": [
                    "Returns {}",
                    "Returns each object"
                  ],
                  "best": 1
                },
                {
                  "label": "Call",
                  "values": [
                    "re.search",
                    "re.finditer"
                  ]
                }
              ]
            }
          },
          {
            "type": "steps",
            "label": "Extract the JSON",
            "items": [
              "Escape the braces in a raw string, and pass <code>re.DOTALL</code> so that the dot matches a newline.",
              "Call <code>re.search</code> for one object. On the Alice profile, it returns name Alice, age 30, and the email.",
              "For two objects, call <code>re.finditer</code> with a non-greedy brace pattern.",
              "Skip a block that is not valid JSON.",
              "Merge the dicts into one. A later key replaces the same earlier key."
            ]
          },
          {
            "type": "example",
            "title": "Two objects make the greedy load fail",
            "given": "The text contains {\"status\": \"ok\"} and {\"error\": null}, with other words around them.",
            "steps": [
              "Call extract_json_from_text with the greedy pattern.",
              "Watch json.loads fail on the joined span.",
              "Call re.finditer with the non-greedy pattern.",
              "Merge the two dicts into one."
            ],
            "result": "The greedy helper returns an empty dict. finditer returns status ok, then error None. The merge keeps both keys."
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Collect every JSON object with a non-greedy pattern (live lab).",
            "source": "def extract_all_json_from_text(text):\n    results = []\n    for match in re.finditer(r\"\\{.*?\\}\", text, re.DOTALL):\n        try:\n            results.append(json.loads(match.group()))\n        except json.JSONDecodeError:\n            continue\n    return results"
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Do not memorize patterns. Use a cheat sheet. JSON is the main regex use in this lab."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "A greedy match on two JSON objects returns an empty dict. <code>json.loads</code> cannot read the joined span.",
              "ABCD inside braces is not valid JSON. The helper returns an empty dict, and that pattern does not match the profile example.",
              "A JSON true becomes True in Python. The laptop example has price 999 and in_stock True."
            ]
          }
        ],
        "background": "A fenced block with score 0.92 still loads. Domain jargon can need <a href=\"#c.fine-tuning\">fine-tuning</a>, and a later week owns that step."
      }
    ]
  },
  "quick": {
    "keyIdeas": [
      "<b>Part-of-speech tagging</b> assigns a grammatical category. <b>Contextual part of speech</b> means that the sentence decides the tag.",
      "<b>spaCy POS tags</b> use <code>token.pos_</code>. <b>NLTK POS tagging</b> uses the Penn Treebank tagset, such as VB for a verb and NN for a noun.",
      "<b>Flair POS tagging</b> loads a <code>SequenceTagger</code>. <b>Dependency parsing</b> links words, and displaCy draws the tree.",
      "<b>Named entity recognition</b> finds a real-world thing. A <b>named entity type</b> says what kind of thing it is. The NER and POS difference is type versus role.",
      "<b>spaCy NER</b> reads <code>doc.ents</code>. <b>NLTK NER</b> runs ne_chunk after a POS tag. Flair NER uses a separate tagger.",
      "The <b>NLTK, spaCy, and Flair choice</b> is a <b>speed and accuracy trade-off</b>. A pre-trained NLP model does not learn during the call.",
      "<b>Extract JSON from text</b> uses <code>re.search</code>. A <b>greedy match</b> spans two objects, so use a non-greedy pattern."
    ],
    "formulas": [
      {
        "label": "Greedy and non-greedy JSON spans",
        "latex": "\\{.*\\} \\quad \\text{versus} \\quad \\{.*?\\}"
      }
    ],
    "traps": [
      "Do not tag book from a dictionary. In I will book a ticket, book is a verb.",
      "Source slip: the NLTK lab prints NN for the verb book. The correct tag is VB, or VERB in spaCy.",
      "Do not call Apple a place. In the acquisition sentence the company is ORG.",
      "A greedy match on two JSON objects returns an empty dict.",
      "In a notebook, call displacy.render. Do not call displacy.serve."
    ],
    "recall": [
      {
        "q": "What does token.pos_ return?",
        "a": "The label, such as VERB. token.pos is a number."
      },
      {
        "q": "What is the correct tag for book in I will book a ticket, and what does the NLTK lab print?",
        "a": "The correct tag is a verb: VERB in spaCy and VB in Penn tags. The NLTK lab prints NN, which is a source slip."
      },
      {
        "q": "What are the spaCy labels on the Apple sentence?",
        "a": "Apple is ORG, U.K. is GPE, $1 billion is MONEY, Elon Musk is PERSON, and December 2026 is DATE."
      },
      {
        "q": "When do you pick spaCy, Flair, or NLTK?",
        "a": "spaCy for speed, Flair for a higher score when you have time, and NLTK to learn the steps."
      },
      {
        "q": "Why does the greedy helper return an empty dict on two objects?",
        "a": "The greedy span covers both objects, and json.loads then fails."
      }
    ]
  }
};
