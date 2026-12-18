// Week 6 notes, schema v2. Source: _work/v2-spec/week-06.mjs. Built by scripts/notes-kit/v2-convert.mjs from _work/v1/week-06.js. Edit the spec, not this file.
window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-06"] = {
  "week": 6,
  "title": "Word Embeddings",
  "module": "Text representation",
  "overview": "Sparse counts cannot show that car and automobile share a meaning. This week maps each word to a short vector so that words in similar contexts land near each other. You then score those vectors with cosine similarity and use the scores to search.",
  "bigIdeas": [
    {
      "text": "Dense word vectors place words that share a context close together, learned from local windows in Word2Vec or global counts in GloVe.",
      "sections": [
        "w06-word-embedding",
        "w06-word2vec",
        "w06-cbow-skip-gram",
        "w06-glove",
        "w06-plot"
      ]
    },
    {
      "text": "Static tables store one fixed vector per word type and capture analogies, while contextual embeddings shift each vector with the sentence.",
      "sections": [
        "w06-analogy",
        "w06-static-contextual"
      ]
    },
    {
      "text": "Semantic search averages known word vectors per document and scores them against the query by cosine similarity under one matched model. Large collections add ANN indexes and chunking.",
      "sections": [
        "w06-cosine",
        "w06-search",
        "w06-scale"
      ]
    }
  ],
  "storyline": [
    {
      "section": "w06-word-embedding",
      "text": "Sparse counts treat synonyms as unrelated columns, so short dense vectors learned from context replace them. Word2Vec is the first way to learn those vectors."
    },
    {
      "section": "w06-word2vec",
      "text": "Word2Vec trains the vectors as hidden weights of a shallow network on a local word window. That window supports two training tasks."
    },
    {
      "section": "w06-cbow-skip-gram",
      "text": "CBOW predicts the blank from the context, and skip-gram predicts the context from the word. Both read one local window, so the next method counts across the whole corpus."
    },
    {
      "section": "w06-glove",
      "text": "GloVe uses global co-occurrence counts instead of local windows, and labs load pretrained tables directly. Those tables are ready to test for relations."
    },
    {
      "section": "w06-analogy",
      "text": "Word vectors encode relations as differences, which works well until one word has more than one sense. Contextual vectors address that limit."
    },
    {
      "section": "w06-static-contextual",
      "text": "Contextual models shift each vector with its sentence, and PCA lets you view static clusters in two dimensions. A plot shows groups, but a search needs a score."
    },
    {
      "section": "w06-cosine",
      "text": "Cosine similarity scores the angle between two vectors, so related words score high. That score can rank whole documents for a query."
    },
    {
      "section": "w06-search",
      "text": "Averaging word vectors builds a document vector for small semantic search. Large collections need ANN indexes and chunking."
    }
  ],
  "detailed": {
    "sections": [
      {
        "id": "w06-word-embedding",
        "conceptIds": [
          "c.word-embedding",
          "c.distributional-hypothesis"
        ],
        "heading": "Dense vectors keep shared meaning",
        "takeaway": "A word embedding maps each word to a short list of real numbers. Words in similar contexts get similar vectors.",
        "builds": {
          "id": "c.tf-idf",
          "text": "Sparse counts and TF-IDF give car and automobile unrelated columns. Dense vectors place them close together."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A <a href=\"#c.one-hot-encoding\">one-hot encoding</a> row has thousands of zeros and one 1. A <a href=\"#c.bag-of-words\">bag of words</a> row stores raw counts. A dense word vector uses 50 to 300 real numbers for one <a href=\"#c.vocabulary\">vocabulary</a> word type. Negative values mark properties that are absent."
          },
          {
            "type": "list",
            "label": "Core rule",
            "items": [
              "<b>Distributional hypothesis:</b> words that appear in similar contexts get similar vectors."
            ]
          },
          {
            "type": "example",
            "title": "A short vector can be negative",
            "given": "A sparse row for one word has about 10,000 zeros and one 1.",
            "steps": [
              "Replace that row with a short vector of real numbers.",
              "Use values such as 0.2, 0.5, and -0.5, as in the intro."
            ],
            "result": "The vector is short, and it can be negative. The long video also draws 0.1, 0.33, -0.4, and 0.1, and says those digits are made up."
          },
          {
            "type": "mistakes",
            "items": [
              "The intro gives 50 to 300 values as a typical vector length. The labs and the long video use other sizes."
            ]
          }
        ]
      },
      {
        "id": "w06-word2vec",
        "conceptIds": [
          "c.word2vec",
          "c.gensim",
          "c.ex-word2vec-train"
        ],
        "heading": "Word2Vec stores vectors as hidden weights",
        "takeaway": "Word2Vec trains a shallow network on local word windows. The hidden-layer weights become the word vectors.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A network adjusts its internal numbers (weights) to fit examples. Word2Vec keeps those weights as the word table."
          },
          {
            "type": "steps",
            "label": "Train Word2Vec in Gensim",
            "items": [
              "Lowercase each sentence and split it on spaces.",
              "Set <code>vector_size</code> (50) for length and <code>window</code> (3) for tokens on each side.",
              "Set <code>min_count</code> to 1 so rare words stay in the model.",
              "Leave <code>sg</code> unset. The next section names the task that this default trains."
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "<code>workers</code> sets the CPU threads for training. It does not change vector meaning."
            ]
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Train Word2Vec on the six lab sentences (lab L02).",
            "source": "preprocessed_sentences = []\nfor sent in sentences:\n    preprocessed_sentences.append(sent.lower().split())\nmodel = Word2Vec(\n    preprocessed_sentences,\n    vector_size=50,\n    window=3,\n    min_count=1,\n    workers=4,\n)\nsimilar = model.wv.most_similar('machine', topn=3)"
          },
          {
            "type": "example",
            "title": "Neighbors of machine on six sentences",
            "given": "The lab uses six sentences. They are I love Machine Learning, I love Artificial Intelligence, Machine Learning is Amazing, and Artificial Intelligence is powerful. The other two are The Cat is on the Mat and The dog is on the rug.",
            "steps": [
              "Lowercase the six sentences and split them on spaces.",
              "Train with vector size 50, window 3, min count 1, and 4 workers.",
              "Ask for the three nearest words to machine."
            ],
            "result": "One run returns learning at 0.1834, dog at 0.1694, and love at 0.1125. A later run can change the digits, and dog and love do not fit this tiny mixed corpus."
          }
        ],
        "background": "Gensim is the Python library that trains Word2Vec and downloads pretrained word vector tables in this week's labs."
      },
      {
        "id": "w06-cbow-skip-gram",
        "conceptIds": [
          "c.cbow",
          "c.skip-gram",
          "c.ex-cat-window"
        ],
        "heading": "CBOW and skip-gram swap the window",
        "takeaway": "CBOW predicts a target word from its context words. Skip-gram predicts the context words from the target word.",
        "builds": {
          "id": "c.n-gram",
          "text": "An n-gram keeps a short span as a count. Word2Vec uses a similar local window to train dense vectors."
        },
        "blocks": [
          {
            "type": "compare",
            "label": "Two tasks on one window",
            "headers": [
              "Task",
              "CBOW",
              "Skip-gram"
            ],
            "rows": [
              [
                "Input",
                "Context words",
                "Target word"
              ],
              [
                "Output",
                "Target word",
                "Context words"
              ],
              [
                "Cat sentence",
                "Predict sat",
                "Predict the context"
              ]
            ]
          },
          {
            "type": "widget",
            "widget": "steps",
            "title": "CBOW fills the blank from the words around it",
            "caption": "Training pair from the sentence The cat sat on mat.",
            "alt": "The target is sat. The context words are The, cat, on, and mat.",
            "conceptIds": [
              "c.cbow",
              "c.ex-cat-window"
            ],
            "params": {
              "itemsLabel": "Words",
              "steps": [
                {
                  "label": "Read the sentence",
                  "detail": "The video uses The cat sat on mat.",
                  "items": [
                    "The",
                    "cat",
                    "sat",
                    "on",
                    "mat"
                  ],
                  "role": "data"
                },
                {
                  "label": "Choose the target",
                  "detail": "The blank is the target word sat.",
                  "items": [
                    "sat"
                  ],
                  "role": "model"
                },
                {
                  "label": "Take the context",
                  "detail": "CBOW reads the other words in the window.",
                  "items": [
                    "The",
                    "cat",
                    "on",
                    "mat"
                  ],
                  "role": "primary"
                },
                {
                  "label": "Predict the target",
                  "detail": "The network predicts sat, and the hidden weights become the word vectors.",
                  "items": [
                    "sat"
                  ],
                  "role": "good"
                }
              ]
            }
          },
          {
            "type": "example",
            "title": "The cat sat on mat",
            "given": "The video sentence is The cat sat on mat, and the target word is sat.",
            "steps": [
              "List the context words The, cat, on, and mat.",
              "Train CBOW to predict sat from those four words.",
              "Train skip-gram to predict those four words from sat."
            ],
            "result": "Both tasks use one window. They swap which side is the input."
          },
          {
            "type": "mistakes",
            "items": [
              "Do not swap the two tasks. CBOW reads the context and predicts the target.",
              "The lab omits sg, so that Word2Vec call trains CBOW."
            ]
          }
        ]
      },
      {
        "id": "w06-glove",
        "conceptIds": [
          "c.glove",
          "c.pretrained-embedding",
          "c.ex-glove-similarity"
        ],
        "heading": "GloVe factors counts from the whole corpus",
        "takeaway": "GloVe learns word vectors from counts of word pairs across the whole corpus. In practice, labs download a finished pretrained table.",
        "builds": {
          "id": "c.corpus",
          "text": "Word2Vec reads local windows. GloVe counts word pairs across the whole corpus."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Co-occurrence means that two words appear near each other. GloVe factors the pair counts of the whole corpus. The ratio of counts carries meaning: ice appears often with solid and rarely with steam, so that ratio captures thermodynamics."
          },
          {
            "type": "list",
            "label": "Pretrained tables in the labs",
            "items": [
              "<code>glove-twitter-25</code>: 25 dimensions, 104.8 MB, used in the similarity and plot labs.",
              "<code>glove-wiki-gigaword-100</code>: 100 dimensions, 128.1 MB, used in the search lab."
            ]
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Load glove-twitter-25 and score two word pairs (lab L03).",
            "source": "import gensim.downloader as api\nglove_model = api.load(\"glove-twitter-25\")\nglove_model.similarity('king', 'queen')\nglove_model.similarity('king', 'car')"
          },
          {
            "type": "example",
            "title": "King with queen, and king with car",
            "given": "The model is glove-twitter-25.",
            "steps": [
              "Call similarity for king and queen.",
              "Call similarity for king and car."
            ],
            "result": "King and queen score 0.9202422. King and car score 0.6679351. The video rounds these to 92 percent and to 66 or 67 percent."
          },
          {
            "type": "mistakes",
            "items": [
              "The similarity lab and plot lab use glove-twitter-25, while the search lab uses glove-wiki-gigaword-100. Do not mix the two tables."
            ]
          }
        ]
      },
      {
        "id": "w06-analogy",
        "conceptIds": [
          "c.vector-analogy",
          "c.relationship-vector",
          "c.ex-glove-analogy",
          "c.ex-property-arithmetic"
        ],
        "heading": "Vector arithmetic tests a relation",
        "takeaway": "A relationship vector is the difference of two word vectors. Adding that offset to another word lands near its match.",
        "blocks": [
          {
            "type": "formula",
            "items": [
              {
                "label": "King analogy",
                "latex": "\\mathbf{king}-\\mathbf{man}+\\mathbf{woman}\\approx\\mathbf{queen}",
                "where": [
                  "\\(\\mathbf{king}\\), \\(\\mathbf{man}\\), \\(\\mathbf{woman}\\), and \\(\\mathbf{queen}\\): word vectors"
                ]
              }
            ]
          },
          {
            "type": "example",
            "title": "Eight hand-built numbers",
            "given": "The table gives the four written vectors from the long video.",
            "steps": [
              "Subtract the man vector from the king vector, one component at a time.",
              "Add the woman vector to that difference.",
              "Compare the sum with the queen vector."
            ],
            "result": "The sum is 1, 1, 0, 1, 0.1, 0, 0, 0. Queen matches every component except the fifth, which is 0.1 against 0."
          },
          {
            "type": "compare",
            "label": "Written 8-number vectors",
            "headers": [
              "Word",
              "Written vector"
            ],
            "rows": [
              [
                "king",
                "1, 1, 0, 0, 1, 0, 0, 0"
              ],
              [
                "man",
                "0.1, 0.2, 0, 0, 0.9, 0, 0, 0"
              ],
              [
                "woman",
                "0.1, 0.2, 0, 1, 0, 0, 0, 0"
              ],
              [
                "queen",
                "1, 1, 0, 1, 0, 0, 0, 0"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Read the <code>positive</code> and <code>negative</code> word lists before you trust a code comment."
            ]
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Saved analogy call from lab L03.",
            "source": "# King - Man + Woman = ?\nresult = glove_model.most_similar(\n    positive=['woman', 'man'],\n    negative=['king'],\n    topn=1,\n)\nprint(result[0][0])"
          },
          {
            "type": "mistakes",
            "items": [
              "The saved lab call puts woman and man in positive and king in negative. That sum computes woman + man - king and prints problem.",
              "The classic analogy puts king and woman in positive and man in negative.",
              "The vector sum is arithmetic. Then most_similar ranks candidate words by cosine similarity, which a later section defines."
            ]
          }
        ],
        "background": "The same capital-city offset maps Delhi - India + Russia near Moscow."
      },
      {
        "id": "w06-static-contextual",
        "conceptIds": [
          "c.static-embedding",
          "c.contextual-embedding",
          "c.ex-dish",
          "c.ex-cuisine",
          "c.ex-dimension-claims"
        ],
        "heading": "Static vectors cannot change sense",
        "takeaway": "Static embeddings give one fixed vector per word type. Contextual embeddings build a new vector from the surrounding sentence.",
        "blocks": [
          {
            "type": "visual",
            "widget": "compare",
            "title": "A static vector cannot choose the sense of dish",
            "caption": "Static embeddings and contextual embeddings compared.",
            "alt": "Word2Vec and GloVe keep one vector for dish. A contextual embedding moves the vector as the sentence adds rice, Indian food, and meat, and the path ends at biryani.",
            "conceptIds": [
              "c.static-embedding",
              "c.contextual-embedding",
              "c.ex-dish"
            ],
            "params": {
              "options": [
                "Static",
                "Contextual"
              ],
              "criteria": [
                {
                  "label": "Vector",
                  "values": [
                    "One per word type",
                    "New vector per sentence"
                  ]
                },
                {
                  "label": "Models",
                  "values": [
                    "Word2Vec and GloVe",
                    "BERT and GPT"
                  ]
                },
                {
                  "label": "The word dish",
                  "values": [
                    "One sense only",
                    "Path ends at biryani"
                  ],
                  "best": 1
                },
                {
                  "label": "Best use",
                  "values": [
                    "A reusable table",
                    "A word with two senses"
                  ]
                }
              ],
              "scenarios": [
                {
                  "label": "One sense",
                  "choose": 0,
                  "why": "A static table is enough when each word has one sense."
                },
                {
                  "label": "The word dish",
                  "choose": 1,
                  "why": "The vector must move as the sentence adds rice, Indian food, and meat."
                }
              ]
            }
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Pretrained models ship with a fixed size, such as 384. You do not pick the dimension.",
              "More dimensions hold more detail, but gains drop. Test accuracy, latency, and cost. Some RAG apps work better with a smaller model."
            ]
          },
          {
            "type": "example",
            "title": "Dish narrows to biryani",
            "given": "The word dish is ambiguous. Utkarsh eats Indian food, and Don Corleone eats Italian food.",
            "steps": [
              "Start from dish, which also matches pasta, pizza, burger, fries, and roast chicken.",
              "Add rice dish and drop pasta, pizza, burger, fries, and roast chicken.",
              "Keep risotto, biryani, and kheer.",
              "Add Indian rice dish and drop risotto.",
              "Add spices and meat and keep biryani.",
              "On the sweet path, keep kheer."
            ],
            "result": "The dish path ends at biryani. Dinner at Don Corleone's home ranks Italian first, Indian second, and Brazilian near zero. A static vector can miss that last step."
          },
          {
            "type": "mistakes",
            "items": [
              "The long video states 100 to 300 dimensions for GloVe and 300 to 500 for Word2Vec. The labs use 25 and 50.",
              "The video states 3,024 dimensions for a large GPT embedding. text-embedding-3-large has 3,072, and small GPT models have 1,536."
            ]
          }
        ],
        "background": "Word2Vec and GloVe are static tables. Modern models such as BERT and GPT produce contextual embeddings."
      },
      {
        "id": "w06-plot",
        "conceptIds": [
          "c.embedding-plot",
          "c.ex-pca-clusters"
        ],
        "heading": "PCA shows three word groups",
        "takeaway": "PCA reduces high-dimensional word vectors to two axes so related words appear as visible clusters on a scatter plot.",
        "blocks": [
          {
            "type": "steps",
            "label": "Project nine words to 2D",
            "items": [
              "Collect vectors for nine words (king, queen, man, woman, apple, orange, fruit, car, bus) present in the model.",
              "Fit PCA with <code>n_components=2</code> and transform the vectors.",
              "Plot the two axes as a scatter chart."
            ]
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Reduce glove-twitter-25 vectors to two axes (lab L04).",
            "source": "word_list = [\n    'king', 'queen', 'man', 'woman',\n    'apple', 'orange', 'fruit', 'car', 'bus',\n]\nvectors = [\n    glove_model[w]\n    for w in word_list\n    if w in glove_model\n]\npca = PCA(n_components=2)\nvectors_2d = pca.fit_transform(np.array(vectors))"
          },
          {
            "type": "visual",
            "widget": "scatter",
            "title": "Related words form three groups in the plane",
            "caption": "Illustrative positions for the three groups in the video, because the lab figure has no printed coordinates.",
            "alt": "King, queen, man, and woman sit together, and apple, orange, and fruit sit together. Car and bus sit apart from both groups.",
            "conceptIds": [
              "c.embedding-plot",
              "c.ex-pca-clusters"
            ],
            "params": {
              "hideTicks": true,
              "fit": false,
              "xLabel": "Dimension 1",
              "yLabel": "Dimension 2",
              "points": [
                {
                  "x": 0,
                  "y": 4.2,
                  "label": "king",
                  "role": "primary"
                },
                {
                  "x": 1.8,
                  "y": 3,
                  "label": "queen",
                  "role": "primary"
                },
                {
                  "x": 3.4,
                  "y": 4.4,
                  "label": "man",
                  "role": "primary"
                },
                {
                  "x": 4.8,
                  "y": 2.8,
                  "label": "woman",
                  "role": "primary"
                },
                {
                  "x": -4.6,
                  "y": 2.4,
                  "label": "apple",
                  "role": "data"
                },
                {
                  "x": -3,
                  "y": 1,
                  "label": "orange",
                  "role": "data"
                },
                {
                  "x": -4.8,
                  "y": 0,
                  "label": "fruit",
                  "role": "data"
                },
                {
                  "x": -0.8,
                  "y": -3.4,
                  "label": "car",
                  "role": "context"
                },
                {
                  "x": 1.6,
                  "y": -4.4,
                  "label": "bus",
                  "role": "context"
                }
              ]
            }
          },
          {
            "type": "example",
            "title": "Three clusters, no printed coordinates",
            "given": "The nine words above come from glove-twitter-25.",
            "steps": [
              "Project each vector to two axes.",
              "Look for words that sit together."
            ],
            "result": "Fruit, orange, and apple sit together. King, queen, woman, and man sit together. Car and bus sit together. The lab does not print the coordinates."
          },
          {
            "type": "mistakes",
            "items": [
              "The scatter plot positions are illustrative. The lab figure has no printed axis numbers."
            ]
          }
        ]
      },
      {
        "id": "w06-cosine",
        "conceptIds": [
          "c.cosine-similarity"
        ],
        "heading": "Cosine reads the angle",
        "takeaway": "Cosine similarity scores 1 for the same direction, 0 at 90 degrees, and -1 for opposite vectors, regardless of vector length.",
        "blocks": [
          {
            "type": "formula",
            "items": [
              {
                "label": "Cosine similarity",
                "latex": "\\cos\\theta=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\lVert\\mathbf{a}\\rVert\\,\\lVert\\mathbf{b}\\rVert}",
                "where": [
                  "\\(\\mathbf{a}\\) and \\(\\mathbf{b}\\): the two vectors",
                  "\\(\\theta\\): the angle between the vectors",
                  "\\(\\lVert\\mathbf{a}\\rVert\\): the length of \\(\\mathbf{a}\\)"
                ]
              }
            ]
          },
          {
            "type": "compare",
            "label": "Angles and vector ranges",
            "headers": [
              "Case",
              "Cosine score",
              "Meaning"
            ],
            "rows": [
              [
                "0 degrees",
                "1",
                "Same direction, identical meaning"
              ],
              [
                "90 degrees",
                "0",
                "Perpendicular, unrelated"
              ],
              [
                "180 degrees",
                "-1",
                "Opposite direction, antonym (dense vectors only)"
              ],
              [
                "Counts and TF-IDF",
                "0 to 1",
                "Non-negative values never score -1"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Expect the interview question: why cosine instead of sine? Sine gives 0 at both 0 and 180 degrees."
            ]
          },
          {
            "type": "example",
            "title": "Why sine fails the interview question",
            "given": "Two vectors meet at 0 degrees, 90 degrees, or 180 degrees.",
            "steps": [
              "Evaluate cosine at those three angles.",
              "Evaluate sine at 0 degrees and at 180 degrees."
            ],
            "result": "Cosine is 1, 0, and -1. Sine is 0 at both 0 degrees and 180 degrees, so sine cannot separate equal vectors from opposite vectors."
          },
          {
            "type": "mistakes",
            "items": [
              "A longer vector does not raise the cosine score. The formula divides by both vector lengths.",
              "The transcript prints cosine of 19 when the class answers 1. That angle is 0 degrees."
            ]
          }
        ],
        "background": "Euclidean distance misleads in high spaces such as 150, 200, 300, or 1,000 dimensions because document length changes distance."
      },
      {
        "id": "w06-search",
        "conceptIds": [
          "c.document-vector",
          "c.semantic-search",
          "c.matched-embedding-model",
          "c.oov",
          "c.ex-search-pasta",
          "c.ex-search-odd-queries"
        ],
        "heading": "Search ranks mean vectors",
        "takeaway": "Semantic search averages the known word vectors of each document and ranks documents by cosine with the query. Use one model for both.",
        "builds": {
          "id": "c.cosine-similarity",
          "text": "Each document becomes one mean vector, and cosine similarity scores it against the query."
        },
        "blocks": [
          {
            "type": "steps",
            "label": "Index and search",
            "items": [
              "Lowercase each text and keep tokens present in the model (skip out-of-vocabulary words).",
              "Take the mean of kept vectors, or a zero vector if none remain.",
              "Embed the query with the same model and rank documents by cosine."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Document vector",
                "latex": "\\mathbf{d}=\\frac{1}{|W|}\\sum_{w\\in W}\\mathbf{v}_{w}",
                "where": [
                  "\\(W\\): the words in the document that the model contains",
                  "\\(\\mathbf{v}_{w}\\): the vector of word \\(w\\)",
                  "\\(\\mathbf{d}\\): the document vector"
                ]
              }
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Use one matched embedding model for documents and queries, or scores fail.",
              "A missing word is a real failure. The code drops that token and moves on."
            ]
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Mean document vector and cosine search from the live lab.",
            "source": "def get_doc_vector(doc, model):\n    tokens = doc.lower().split()\n    vectors = [model[word] for word in tokens if word in model]\n    if not vectors:\n        return np.zeros(model.vector_size)\n    return np.mean(vectors, axis=0)\nglove_model = api.load(\"glove-wiki-gigaword-100\")\ndoc_vectors = np.array([\n    get_doc_vector(doc, glove_model) for doc in docs\n])\nquery_vec = get_doc_vector(\"pasta recipe\", glove_model)\nscores = cosine_similarity(\n    query_vec.reshape(1, -1), doc_vectors\n).flatten()"
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "Pasta recipe matches the food document",
            "caption": "Cosine scores from the live lab for the query pasta recipe.",
            "alt": "The pasta document scores 0.9193. The cat, stock, and investor documents score 0.2704, 0.2054, and 0.1873.",
            "conceptIds": [
              "c.semantic-search",
              "c.ex-search-pasta",
              "c.cosine-similarity"
            ],
            "params": {
              "categories": [
                "Tomato pasta",
                "Cat on sofa",
                "Stock crash",
                "Investors"
              ],
              "values": [
                0.9193,
                0.2704,
                0.2054,
                0.1873
              ],
              "highlight": "Tomato pasta",
              "format": "num",
              "digits": 4,
              "xLabel": "Cosine similarity",
              "role": "good"
            }
          },
          {
            "type": "example",
            "title": "Query pasta recipe",
            "given": "The model is glove-wiki-gigaword-100. Two documents are The stock market crashed today and Investors are worried about the economy. The other two are The cat is sleeping on the sofa and Delicious pasta recipe with tomato sauce.",
            "steps": [
              "Average the word vectors of the query pasta recipe.",
              "Average the word vectors of each document.",
              "Rank the documents by cosine similarity."
            ],
            "result": "Pasta scores 0.9193, the cat scores 0.2704, the stock crash scores 0.2054, and the investors score 0.1873. The lecture rounds these to 91, 27, 20, and 18 percent."
          },
          {
            "type": "mistakes",
            "items": [
              "flatten only reshapes the score row to one dimension. It is not PCA.",
              "Odd queries still rank. The query when will it become zero scores 0.8510 on investors, 0.8308 on the cat, 0.7999 on the stock crash, and 0.3684 on pasta."
            ]
          }
        ],
        "background": "Semantic search is the retrieval step (the R) in RAG. Mixing two models compares vectors from different spaces, like French against Hindi."
      },
      {
        "id": "w06-scale",
        "conceptIds": [
          "c.approximate-nearest-neighbor",
          "c.chunking"
        ],
        "heading": "Exact search and long documents have a limit",
        "takeaway": "Switch from exact cosine to an approximate nearest neighbor (ANN) index near 1 million documents. Chunk long text with one topic and an overlap.",
        "blocks": [
          {
            "type": "chain",
            "label": "Why large collections switch to ANN",
            "steps": [
              {
                "label": "Document count",
                "dir": "up"
              },
              {
                "label": "Exact cosine time",
                "dir": "up",
                "why": "Every query must score every document vector."
              },
              {
                "label": "Search method",
                "dir": "shift",
                "why": "Near 1 million rows, switch from exact scan to an ANN index such as HNSW or IVF."
              }
            ]
          },
          {
            "type": "compare",
            "label": "Method and chunking scale",
            "headers": [
              "Method",
              "Scale"
            ],
            "rows": [
              [
                "Exact cosine",
                "Near 10,000 documents"
              ],
              [
                "Annoy or brute force",
                "Near 10,000 documents"
              ],
              [
                "ANN index such as HNSW",
                "Near 1 million documents"
              ],
              [
                "Fixed chunk",
                "1,000 tokens, 10 percent overlap"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Exact cosine fits near 10,000 documents (brute force or Annoy) and stalls near 1 million.",
              "Always keep an overlap (such as 10%) on fixed-size chunks (start at 1,000 tokens, or median paragraph length across 3 of 10 documents plus or minus 10%). Hierarchical chunking is a named alternative."
            ]
          },
          {
            "type": "example",
            "title": "A chunk that confuses the model",
            "given": "A long document has more than one topic.",
            "steps": [
              "Check that one topic is not split across three chunks.",
              "Check that one chunk does not hold about ten topics."
            ],
            "result": "Either failure confuses the model. The useful chunk holds one topic in full."
          },
          {
            "type": "mistakes",
            "items": [
              "ANN means approximate nearest neighbor, not artificial neural network.",
              "IVF clusters vectors with k-means, then searches inside the nearest cluster. KNN is neighbor search, not the clustering step."
            ]
          }
        ]
      }
    ]
  },
  "quick": {
    "keyIdeas": [
      "A <b>word embedding</b> maps each word to a short real vector. The <b>distributional hypothesis</b> places words with similar contexts close together.",
      "Word2Vec learns vectors as hidden weights. <b>CBOW</b> predicts the target from context, and <b>skip-gram</b> predicts context from the target.",
      "<b>GloVe</b> factors corpus-wide co-occurrence counts. A <b>pretrained embedding</b> such as glove-twitter-25 gives a ready table.",
      "A <b>vector analogy</b> adds and subtracts vectors (king - man + woman near queen) using a <b>relationship vector</b> offset.",
      "A <b>static embedding</b> gives one vector per word type. A <b>contextual embedding</b> shifts the vector based on surrounding words.",
      "<b>Cosine similarity</b> measures the angle between vectors: 1 for same direction, 0 at 90 degrees, and -1 for opposite directions.",
      "A <b>document vector</b> averages known word vectors so <b>semantic search</b> can rank documents by cosine with the query.",
      "Search needs a <b>matched embedding model</b> for index and query. The code skips an <b>out-of-vocabulary word</b>."
    ],
    "formulas": [
      {
        "label": "Cosine similarity",
        "latex": "\\cos\\theta=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\lVert\\mathbf{a}\\rVert\\,\\lVert\\mathbf{b}\\rVert}"
      },
      {
        "label": "King analogy",
        "latex": "\\mathbf{king}-\\mathbf{man}+\\mathbf{woman}\\approx\\mathbf{queen}"
      },
      {
        "label": "Document vector",
        "latex": "\\mathbf{d}=\\frac{1}{|W|}\\sum_{w\\in W}\\mathbf{v}_{w}"
      }
    ],
    "traps": [
      "Do not swap what CBOW and skip-gram predict. CBOW predicts the target from the context. Skip-gram predicts the context from the target.",
      "A static embedding cannot tell two senses of dish apart. A contextual embedding can change the vector when the sentence changes.",
      "Cosine similarity does not grow when you make a vector longer. It is the cosine of the angle.",
      "Count vectors and TF-IDF vectors cannot score -1. Their values are non-negative, so cosine stays from 0 to 1.",
      "Do not use one model for the index and a different model for the query. A matched embedding model must serve both, or the scores have no meaning.",
      "The saved analogy call uses positive woman and man and negative king. That sum is not king minus man plus woman."
    ],
    "recall": [
      {
        "q": "What does CBOW predict?",
        "a": "CBOW predicts the target word from the context words."
      },
      {
        "q": "What does skip-gram predict?",
        "a": "Skip-gram predicts the context words from the target word."
      },
      {
        "q": "Why cosine similarity and not sine?",
        "a": "Cosine is 1 and -1 for equal and opposite vectors. Sine is 0 for both."
      },
      {
        "q": "What must match in semantic search?",
        "a": "The index and the query must use one matched embedding model."
      },
      {
        "q": "What is a document vector?",
        "a": "It is the mean of the known word vectors. The code skips an out-of-vocabulary word."
      }
    ]
  }
};
