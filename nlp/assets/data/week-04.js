// Week 4 notes, schema v2. Source: _work/v2-spec/week-04.mjs. Built by scripts/notes-kit/v2-convert.mjs from _work/v1/week-04.js. Edit the spec, not this file.
window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-04"] = {
  "week": 4,
  "title": "Text Corpora",
  "module": "Text representation",
  "overview": "A model learns the patterns in the text you give it, so the text collection comes before any vector. This week measures that collection: unique words, repetition, and the kind of corpus. Those counts later shape frequency vectors.",
  "bigIdeas": [
    {
      "text": "A corpus is the full text, a vocabulary counts each word once, and the type-token ratio divides the type count by the token count.",
      "sections": [
        "w04-corpus",
        "w04-vocabulary",
        "w04-ttr",
        "w04-brown"
      ]
    },
    {
      "text": "Word counts show that a few words dominate and most words are rare. Zipf's law describes that skew roughly, and a word cloud draws it.",
      "sections": [
        "w04-frequency",
        "w04-zipf",
        "w04-word-cloud"
      ]
    },
    {
      "text": "The kind of corpus decides what a model can do. The model absorbs any skew in the text, and translation needs paired sentences.",
      "sections": [
        "w04-kinds",
        "w04-bias",
        "w04-language"
      ]
    }
  ],
  "storyline": [
    {
      "section": "w04-corpus",
      "text": "A model learns only from its text, so the first step is to name that text. Documents form a corpus, and the next step counts its words."
    },
    {
      "section": "w04-vocabulary",
      "text": "A vocabulary counts each word once, so a repeat adds nothing. Types and tokens then give one number for a text."
    },
    {
      "section": "w04-ttr",
      "text": "The type-token ratio lets you compare two corpora with one number. That number hides which words repeat, so the next step counts each word."
    },
    {
      "section": "w04-frequency",
      "text": "The counts show that a few words dominate. That imbalance has a rough shape, so the next step names it."
    },
    {
      "section": "w04-zipf",
      "text": "Zipf's law gives the shape: frequency falls as rank rises. Counts also depend on the text you chose, so the next step sorts corpora by kind."
    },
    {
      "section": "w04-kinds",
      "text": "Each kind of corpus fits some tasks and fails on others. Each choice of text and labels can also add a skew, so the next step names the skew."
    },
    {
      "section": "w04-bias",
      "text": "The model absorbs the skew of its text and does not invent it. Some tasks also need more than one language, so the last step covers paired sentences."
    },
    {
      "section": "w04-language",
      "text": "Translation needs a parallel corpus of paired sentences, and a monolingual corpus cannot supply the target sentence."
    }
  ],
  "detailed": {
    "sections": [
      {
        "id": "w04-corpus",
        "conceptIds": [
          "c.corpus",
          "c.document",
          "c.dataset"
        ],
        "heading": "A corpus is the text a model learns from",
        "takeaway": "A corpus is a collection of documents. A model learns only from its corpus, so a poor corpus gives a poor model.",
        "blocks": [
          {
            "type": "list",
            "label": "Three terms, from small to large",
            "ordered": true,
            "hook": "A garbage corpus leads to a garbage model.",
            "items": [
              "<b>Document</b>: one unit of text, such as one book, one article, or one review.",
              "<b>Corpus</b>: a structured collection of documents that shows how language is used. A shelf of 500 books or a million reviews is one corpus.",
              "<b>Dataset</b>: a corpus organized for one task, with labels such as sentiment or named entities."
            ]
          },
          {
            "type": "example",
            "title": "Two senses of bank",
            "given": "The same spelling bank can mean a river edge or a financial business.",
            "steps": [
              "Find the neighboring words of bank in the corpus.",
              "Separate the two senses by those neighbors."
            ],
            "result": "The corpus separates the senses. You do not write a separate rule for each sense."
          }
        ]
      },
      {
        "id": "w04-vocabulary",
        "conceptIds": [
          "c.vocabulary",
          "c.type"
        ],
        "heading": "A vocabulary counts each word once",
        "takeaway": "A vocabulary is the set of unique words in a corpus. A repeated word is not a new type.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Think of the words that a person knows, not how often the person says them. A token is one piece of text that the tokenizer returns. A type is one distinct word form."
          },
          {
            "type": "compare",
            "headers": [
              "Term",
              "What it counts",
              "Does a repeat add one?"
            ],
            "rows": [
              [
                "Token",
                "Every piece of text that the tokenizer returns",
                "Yes"
              ],
              [
                "Type",
                "One distinct word form",
                "No"
              ],
              [
                "Vocabulary size",
                "The number of types",
                "No"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "A corpus is the full text. A vocabulary counts each word once.",
              "The token count can exceed the word count, because the tokenizer can split one spelling."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The slide sentence NLP is fun and NLP is powerful has 7 words, but the slide counts 8 tokens. A token is not always one word.",
              "The instructor says 100 words give about 125 to 135 tokens on average. The instructor uses 150 tokens for 100 words as a safe limit."
            ]
          }
        ]
      },
      {
        "id": "w04-ttr",
        "conceptIds": [
          "c.type-token-ratio",
          "c.ex-alice-stats",
          "c.gutenberg-corpus"
        ],
        "heading": "Type-token ratio divides types by tokens",
        "takeaway": "The type-token ratio is types divided by tokens. Use it to compare texts, not to score a model.",
        "builds": {
          "id": "c.type",
          "text": "Count each distinct word form once for the types. Count every occurrence for the tokens."
        },
        "blocks": [
          {
            "type": "formula",
            "items": [
              {
                "label": "Type-token ratio",
                "latex": "\\mathrm{TTR}=\\frac{\\text{types}}{\\text{tokens}}",
                "where": [
                  "\\(\\text{types}\\): the number of distinct word forms",
                  "\\(\\text{tokens}\\): the number of word occurrences after the same cleanup"
                ]
              }
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": [
              "A high ratio means varied wording. A low ratio means repetitive wording.",
              "The lab loads Alice from the Gutenberg Corpus, a book collection in <a href=\"#c.nltk\">NLTK</a>, file carroll-alice.txt. It lowercases each token and keeps alphabetic tokens. That cleanup is for analysis, not for modeling."
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Use the ratio only to compare corpora. The ratio falls as the token count grows.",
              "The ratio describes a corpus. It is not a score for a deployed model."
            ]
          },
          {
            "type": "example",
            "title": "Cleaned Alice",
            "given": "Raw Alice has 34,110 tokens and 1,703 sentences. The first tokens include brackets, the year 1865, and a split of Alice's.",
            "steps": [
              "Lowercase each token and keep alphabetic tokens.",
              "Count the cleaned tokens. The lab gets 27,333.",
              "Count the types with a set. The lab gets 2,569.",
              "Divide 2,569 by 27,333.",
              "Round the quotient to four decimals, as the lab does."
            ],
            "result": "The type-token ratio rounds to 0.094. Literary text tends to sit high, but the ratio is a comparison, not an absolute judgment."
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Type-token ratio for cleaned Alice (lab L03).",
            "source": "words = gutenberg.words('carroll-alice.txt')\nwords = [w.lower() for w in words if w.isalpha()]\nvocab = set(words)\nttr = round(len(vocab) / len(words), 4)"
          },
          {
            "type": "visual",
            "widget": "steps",
            "title": "Cleanup cuts Alice from 34,110 tokens to 27,333",
            "caption": "Alphabetic lowercase tokens from carroll-alice.txt in the lab.",
            "alt": "Raw Alice has 34,110 tokens. After lowercase alphabetic cleanup the lab has 27,333 tokens, 2,569 types, and a type-token ratio of 0.094.",
            "conceptIds": [
              "c.type-token-ratio",
              "c.ex-alice-stats"
            ],
            "params": {
              "itemsLabel": "Count",
              "steps": [
                {
                  "label": "Read the raw book",
                  "detail": "gutenberg.words returns 34,110 tokens, including punctuation.",
                  "items": [
                    "34,110 tokens"
                  ],
                  "role": "data"
                },
                {
                  "label": "Keep letters",
                  "detail": "Lowercase each token and drop tokens that are not letters.",
                  "items": [
                    "27,333 tokens"
                  ],
                  "role": "primary"
                },
                {
                  "label": "Count the types",
                  "detail": "A set keeps each word form once.",
                  "items": [
                    "2,569 types"
                  ],
                  "role": "model"
                },
                {
                  "label": "Divide by tokens",
                  "detail": "2,569 divided by 27,333 rounds to 0.094 at four decimals.",
                  "items": [
                    "TTR 0.094"
                  ],
                  "role": "good"
                }
              ]
            }
          },
          {
            "type": "mistakes",
            "items": [
              "The video says the divisor is the vocabulary size. That ratio would be 1. Divide the type count by the token count."
            ]
          }
        ]
      },
      {
        "id": "w04-frequency",
        "conceptIds": [
          "c.corpus-statistics",
          "c.word-frequency",
          "c.long-tail",
          "c.ex-custom-stopword"
        ],
        "heading": "A few words dominate the counts",
        "takeaway": "Corpus statistics count words before any model is trained. A few words occur again and again, and most words are rare.",
        "builds": {
          "id": "c.stopwords",
          "text": "Stopwords are common function words that you can drop from the counts."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Corpus statistics measure vocabulary size, repetition, and which words dominate. A word frequency distribution counts how often each word occurs."
          },
          {
            "type": "steps",
            "label": "Read a frequency count",
            "items": [
              "Count each cleaned word with a counter.",
              "Read the head first. A few words occur again and again, and most words are rare. That shape is a long-tail distribution.",
              "Drop stopwords such as the and of when you want content words.",
              "Add a word such as said to the stopword list when that word dominates a genre."
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "These counts are exploratory analysis before any model. Stopword removal is a design choice, not a rule.",
              "The long-tail shape is an observation, not a rule that you impose."
            ]
          },
          {
            "type": "example",
            "title": "Alice head, then content words",
            "given": "The tokens are the cleaned Alice words from the lab.",
            "steps": [
              "Count each word.",
              "Read the top counts. the is 1,642 and and is 872.",
              "Remove stopwords and read the content words."
            ],
            "result": "The head is a few function words. After stopword removal the leading content words include said, alice, little, and queen."
          },
          {
            "type": "mistakes",
            "items": [
              "The lab prints most_common(50) under the label Top 10. The call returns 50 words, not 10."
            ]
          }
        ],
        "background": "These counts are the basis of the frequency methods in the next module. The same imbalance later affects TF-IDF, embeddings, and language-model behavior."
      },
      {
        "id": "w04-zipf",
        "conceptIds": [
          "c.zipfs-law",
          "c.ex-zipf-alice"
        ],
        "heading": "Zipf's law is close, not exact",
        "takeaway": "Zipf's law says a word's frequency is inversely proportional to its rank. The top word appears about twice as often as the second.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A few words fill most of the tokens. Rare words fill most of the vocabulary."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Zipf's law",
                "latex": "f(r)\\propto\\frac{1}{r}",
                "where": [
                  "\\(r\\): the rank of a word, with 1 for the most frequent word",
                  "\\(f(r)\\): the frequency of the word at that rank"
                ]
              }
            ]
          },
          {
            "type": "steps",
            "label": "Test the law",
            "items": [
              "Sort word counts from largest to smallest.",
              "Compare the second count with half of the first count.",
              "Plot rank against frequency on a log-log scale. An exact law gives a straight line."
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "The match is rough. It holds on large corpora and often fails on a short paragraph.",
              "After you remove stopwords, the law does not apply, because the distribution has changed."
            ]
          },
          {
            "type": "example",
            "title": "Half of the in Alice",
            "given": "Cleaned Alice counts from the video.",
            "steps": [
              "Take the count of the, which is 1,642.",
              "Divide that count by 2.",
              "Compare 821 with the count of and, which is 872."
            ],
            "result": "The second word is close to half the first, not equal. Brown news is also close: of is 2,861 and half of 6,386 is 3,193."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "The second Alice word is close to half the first",
            "caption": "Counts of the and and in cleaned Alice, next to half of 1,642.",
            "alt": "the has 1,642, and has 872, and half of 1,642 is 821.",
            "conceptIds": [
              "c.zipfs-law",
              "c.ex-zipf-alice"
            ],
            "params": {
              "categories": [
                "the",
                "and",
                "half of the"
              ],
              "values": [
                1642,
                872,
                821
              ],
              "format": "int",
              "xLabel": "Count",
              "role": "primary"
            }
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Log-log rank plot for cleaned Alice (live lab).",
            "source": "words = [w.lower() for w in words if w.isalpha()]\ncounts = sorted(Counter(words).values(), reverse=True)\nplt.loglog(range(1, len(counts) + 1), counts)"
          },
          {
            "type": "mistakes",
            "items": [
              "Do not expect an exact factor of two.",
              "The Alice curve on the log-log plot follows the law but is not a perfectly straight line."
            ]
          }
        ]
      },
      {
        "id": "w04-kinds",
        "conceptIds": [
          "c.general-purpose-corpus",
          "c.domain-specific-corpus",
          "c.raw-corpus",
          "c.annotated-corpus",
          "c.task-specific-corpus"
        ],
        "heading": "The kind of corpus limits the model",
        "takeaway": "Pick a corpus that fits the task. A model trained on movie reviews fails on medical text.",
        "blocks": [
          {
            "type": "compare",
            "label": "The five kinds",
            "headers": [
              "Kind",
              "What it contains"
            ],
            "rows": [
              [
                "General-purpose corpus",
                "Broad language, such as Brown or Gutenberg"
              ],
              [
                "Domain-specific corpus",
                "One field, such as medicine or law"
              ],
              [
                "Raw corpus",
                "Plain text with no labels"
              ],
              [
                "Annotated corpus",
                "Labels such as tags or sentiment"
              ],
              [
                "Task-specific corpus",
                "One input and one output"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Pick by task",
            "items": [
              "Use a <b>raw corpus</b> for language modeling, word embeddings, or topic modeling. Gutenberg books and Wikipedia dumps are raw.",
              "Use an <b>annotated corpus</b> when the task needs labels, such as part-of-speech tags, named entities, or sentiment.",
              "Use a <b>task-specific corpus</b> when the input and the output are fixed, such as IMDB reviews or SQuAD.",
              "A general-purpose corpus is a poor fit for finance, healthcare, or law."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "A narrow task limits linguistic diversity. Do not treat a task-specific corpus as a picture of all language."
            ]
          }
        ]
      },
      {
        "id": "w04-bias",
        "conceptIds": [
          "c.corpus-bias",
          "c.source-bias",
          "c.representation-bias",
          "c.historical-bias",
          "c.annotation-bias"
        ],
        "heading": "A model absorbs the skew in its text",
        "takeaway": "Corpus bias is skew that enters through who wrote, chose, and labeled the text. The model absorbs it and does not invent it.",
        "blocks": [
          {
            "type": "compare",
            "label": "Four kinds of skew",
            "headers": [
              "Kind",
              "What is skewed"
            ],
            "rows": [
              [
                "Source bias",
                "The lens of news, social media, or books"
              ],
              [
                "Representation bias",
                "Some groups or dialects are too common or almost absent"
              ],
              [
                "Historical bias",
                "Older text keeps past norms"
              ],
              [
                "Annotation bias",
                "Labelers apply their own judgment"
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": [
              "People wrote, chose, and labeled the text. Check the source, who appears, the date, and the labels.",
              "The harm shows up as skewed predictions, stereotypes, and unequal performance across groups."
            ]
          },
          {
            "type": "example",
            "title": "Doctor and nurse",
            "given": "A corpus repeats older patterns of jobs and gender.",
            "steps": [
              "Train word vectors on that corpus.",
              "Compare the neighbors of doctor and nurse."
            ],
            "result": "The vectors can place doctor nearer to man and nurse nearer to woman. The pattern comes from the text, not from the model."
          },
          {
            "type": "mistakes",
            "items": [
              "Do not blame the model for a pattern that the training text repeats."
            ]
          }
        ]
      },
      {
        "id": "w04-brown",
        "conceptIds": [
          "c.brown-corpus",
          "c.ex-brown-news-fiction"
        ],
        "heading": "News and fiction use different words",
        "takeaway": "News and fiction in the Brown Corpus have different type-token ratios. Fiction has fewer tokens but the higher ratio.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "The Brown Corpus is a balanced collection of modern American English across genres. The NLTK copy has 1,161,192 tokens. Token count alone does not show how a genre uses language."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "Fiction has a slightly higher type-token ratio than news",
            "caption": "Type-token ratio after alphabetic cleanup of Brown news and Brown fiction.",
            "alt": "News is 0.1334 and fiction is 0.1426.",
            "conceptIds": [
              "c.brown-corpus",
              "c.ex-brown-news-fiction"
            ],
            "params": {
              "categories": [
                "News",
                "Fiction"
              ],
              "values": [
                0.1334,
                0.1426
              ],
              "format": "num",
              "digits": 4,
              "highlight": "Fiction",
              "xLabel": "Type-token ratio",
              "role": "good"
            }
          },
          {
            "type": "example",
            "title": "News against fiction",
            "given": "News has 100,554 raw tokens and fiction has 68,488.",
            "steps": [
              "Lowercase both lists and keep alphabetic tokens.",
              "Divide the type count by the token count for each genre.",
              "Round each quotient to four decimals, as the lab does.",
              "Remove stopwords, then add said to the stopword list."
            ],
            "result": "News TTR rounds to 0.1334 and fiction TTR rounds to 0.1426. After said joins the list, the list grows from 198 words to 199, and would replaces said at the top of the news chart."
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Type-token ratio for Brown news and fiction (lab L03).",
            "source": "def preprocess(words):\n    return [w.lower() for w in words if w.isalpha()]\n\nnews_clean = preprocess(brown.words(categories='news'))\nfiction_clean = preprocess(brown.words(categories='fiction'))\nnews_ttr = round(len(set(news_clean)) / len(news_clean), 4)\nfiction_ttr = round(len(set(fiction_clean)) / len(fiction_clean), 4)"
          },
          {
            "type": "mistakes",
            "items": [
              "Do not rank genres by raw token count. Fiction has fewer tokens and the higher type-token ratio."
            ]
          }
        ]
      },
      {
        "id": "w04-language",
        "conceptIds": [
          "c.monolingual-corpus",
          "c.parallel-corpus",
          "c.transliteration",
          "c.back-translation",
          "c.cross-lingual-nlp"
        ],
        "heading": "Translation uses paired sentences",
        "takeaway": "A translation model needs a parallel corpus, which pairs the same sentences across languages. A monolingual corpus holds only one language.",
        "blocks": [
          {
            "type": "visual",
            "widget": "compare",
            "title": "A translation model uses a parallel corpus",
            "caption": "A monolingual corpus and a parallel corpus compared.",
            "alt": "A monolingual corpus is one language and supports a model for that language. A parallel corpus pairs the same sentences and supports translation.",
            "conceptIds": [
              "c.monolingual-corpus",
              "c.parallel-corpus"
            ],
            "params": {
              "options": [
                "Monolingual",
                "Parallel"
              ],
              "criteria": [
                {
                  "label": "Languages",
                  "values": [
                    "One",
                    "Two or more"
                  ]
                },
                {
                  "label": "Alignment",
                  "values": [
                    "None",
                    "Same sentences paired"
                  ]
                },
                {
                  "label": "Typical use",
                  "values": [
                    "A model for one language",
                    "Machine translation"
                  ],
                  "best": 1
                },
                {
                  "label": "Availability",
                  "values": [
                    "High",
                    "Low for many languages"
                  ]
                }
              ],
              "scenarios": [
                {
                  "label": "One language",
                  "choose": 0,
                  "why": "A model for one language trains on a monolingual corpus."
                },
                {
                  "label": "Translate",
                  "choose": 1,
                  "why": "Translation must see the source sentence and the target sentence."
                }
              ]
            }
          },
          {
            "type": "list",
            "label": "Related terms",
            "items": [
              "Two languages make a bilingual corpus. More than two make a multilingual corpus.",
              "<b>Back-translation</b> builds a synthetic parallel corpus. Translate monolingual text out and back.",
              "<b>Cross-lingual NLP</b> uses a parallel corpus to compare a pattern that one language has and the other lacks.",
              "<b>Transliteration</b> writes the sounds of a word in another script."
            ]
          },
          {
            "type": "example",
            "title": "An English line and a Hindi line",
            "given": "The lecture pairs an English sentence with the same sentence in Hindi.",
            "steps": [
              "Keep both sentences as one aligned pair.",
              "Drop the pair if either side is missing."
            ],
            "result": "The pair is a parallel corpus. If you only rewrite the Hindi sounds in Latin letters, that is transliteration, not a translation."
          },
          {
            "type": "mistakes",
            "items": [
              "Transliteration changes the script, not the meaning. It is not a translation."
            ]
          }
        ],
        "background": "The instructor says that the monolingual and parallel contrast is more useful for research than for a typical application."
      },
      {
        "id": "w04-word-cloud",
        "conceptIds": [
          "c.word-cloud"
        ],
        "heading": "A word cloud draws frequency as size",
        "takeaway": "A word cloud draws each word at a size that matches its frequency.",
        "blocks": [
          {
            "type": "steps",
            "label": "Make a word cloud",
            "items": [
              "Count the words first.",
              "Draw frequent words large and rare words small.",
              "Read the cloud as a picture of frequency, not as a model."
            ]
          },
          {
            "type": "example",
            "title": "The lecture demo",
            "given": "The live lecture shows one word cloud. The labs in this week do not include the drawing code.",
            "steps": [
              "Find the largest word.",
              "Find the small words.",
              "Place the middle words between those sizes."
            ],
            "result": "knowledge is the largest word. dope and vision are small, and student and learning sit in between."
          },
          {
            "type": "mistakes",
            "items": [
              "The instructor says spaCy has a built-in word cloud method. The usual tool is the wordcloud package. spaCy can tokenize the text."
            ]
          }
        ]
      }
    ]
  },
  "quick": {
    "keyIdeas": [
      "A <b>corpus</b> is a collection of documents. A <b>document</b> is one unit of text. A dataset is a corpus organized for one task.",
      "A <b>vocabulary</b> is the set of unique words. A type is one distinct word form. Repeats do not increase the vocabulary.",
      "The <b>type-token ratio</b> divides the type count by the token count. The labs use it on the Gutenberg Corpus book Alice and on the Brown Corpus genres.",
      "<b>Corpus statistics</b> and a <b>word frequency distribution</b> describe the text before you train a model. A few words dominate.",
      "<b>Zipf's law</b> says frequency falls as rank rises. The top word appears about twice as often as the second. The match is rough.",
      "A general-purpose corpus aims at broad language, and a domain-specific corpus covers one field. A raw corpus has no labels, and an annotated corpus adds labels. A task-specific corpus has one input and one output.",
      "<b>Corpus bias</b> enters from who wrote, chose, and labeled the text. The model absorbs that skew and does not invent it.",
      "A <b>monolingual corpus</b> holds one language. A <b>parallel corpus</b> aligns the same sentences across languages, so a translation model uses it."
    ],
    "formulas": [
      {
        "label": "Type-token ratio",
        "latex": "\\mathrm{TTR}=\\frac{\\text{types}}{\\text{tokens}}"
      },
      {
        "label": "Zipf's law",
        "latex": "f(r)\\propto\\frac{1}{r}"
      }
    ],
    "traps": [
      "Do not count a repeated word as a new vocabulary item. A vocabulary counts each type once.",
      "Do not divide the type-token ratio by the vocabulary size. Divide the type count by the token count. Cleaned Alice is 2,569 divided by 27,333, which rounds to 0.094.",
      "Do not treat the type-token ratio as a score for a deployed model. Use it only to compare corpora.",
      "Do not expect Zipf's law to give an exact factor of two. Do not apply the law after you remove stopwords.",
      "Do not treat transliteration as translation. Transliteration changes the script, not the meaning.",
      "Do not train on one field and expect the model to work on another. A movie-review sentiment model fails on medical text."
    ],
    "recall": [
      {
        "q": "What is a vocabulary?",
        "a": "A vocabulary is the set of unique words. Repeats do not increase it."
      },
      {
        "q": "How do you compute the type-token ratio?",
        "a": "Divide the number of types by the number of tokens. Cleaned Alice is 2,569 divided by 27,333, which rounds to 0.094."
      },
      {
        "q": "What does Zipf's law say?",
        "a": "The frequency of a word is inversely proportional to its rank. The top word appears about twice as often as the second word."
      },
      {
        "q": "Which corpus does a translation model use?",
        "a": "A parallel corpus. It pairs the same sentences in the source language and the target language."
      },
      {
        "q": "Why does the type-token ratio fall on a long text?",
        "a": "The token count grows faster than the type count, so the ratio falls. Use it to compare corpora, not as a model score."
      }
    ]
  }
};
