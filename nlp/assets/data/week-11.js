// Week 11 notes, schema v2. Source: _work/v2-spec/week-11.mjs. Built by scripts/notes-kit/v2-convert.mjs from _work/v1/week-11.js. Edit the spec, not this file.
window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-11"] = {
  "week": 11,
  "title": "Topic Modelling",
  "module": "Applications and LLMs",
  "overview": "Topic modelling finds themes in a collection when nobody has labeled the documents. This week covers Latent Dirichlet Allocation, BERTopic, latent semantic analysis, and GSDMM. Each model answers a different text length and a different need for a topic count.",
  "bigIdeas": [
    {
      "text": "A topic is a set of words that occur together, and topic modelling finds topics with no labels, so it is clustering and not classification.",
      "sections": [
        "w11-what",
        "w11-lda"
      ]
    },
    {
      "text": "LDA and LSA need a topic count that you set, while BERTopic clusters embeddings and finds the count itself.",
      "sections": [
        "w11-lda",
        "w11-bertopic",
        "w11-lsa"
      ]
    },
    {
      "text": "Document length picks the model: LDA mixes topics in a document, and GSDMM gives each short text one topic.",
      "sections": [
        "w11-what",
        "w11-lda",
        "w11-gsdmm"
      ]
    }
  ],
  "storyline": [
    {
      "section": "w11-what",
      "text": "Nobody labels the documents, so we look for word groups that occur together. That is topic modelling, and it is clustering."
    },
    {
      "section": "w11-lda",
      "text": "LDA is the baseline. It writes each document as a mix of topics, but it needs a topic count and long text."
    },
    {
      "section": "w11-bertopic",
      "text": "BERTopic drops both limits. It clusters embeddings, so short lines can join a theme and no topic count is needed. The older count-based models still matter, so LSA comes next."
    },
    {
      "section": "w11-lsa",
      "text": "LSA is the other model that needs a topic count. It is a fast linear check, while LDA stays the interpretable choice. Both still fail on very short text."
    },
    {
      "section": "w11-gsdmm",
      "text": "Tweets are too short for a mixture, so GSDMM assigns one topic to each document."
    },
    {
      "section": "w11-after",
      "text": "A topic model helps only if you can run it again, so we save the model and version the prompt."
    }
  ],
  "detailed": {
    "sections": [
      {
        "id": "w11-what",
        "conceptIds": [
          "c.topic-modelling",
          "c.topic",
          "c.classification-vs-topics",
          "c.short-text",
          "c.text-classification"
        ],
        "heading": "Topic modelling finds themes without labels",
        "takeaway": "A topic is a set of words that appear together. Topic modelling finds topics with no labels, so it is clustering, not classification.",
        "builds": {
          "id": "c.text-classification",
          "text": "Classification assigns a known label such as spam or ham. Topic modelling has no known label."
        },
        "blocks": [
          {
            "type": "compare",
            "label": "Classification versus topic modelling",
            "headers": [
              "",
              "Text classification",
              "Topic modelling"
            ],
            "rows": [
              [
                "Labels",
                "Known, such as spam or ham",
                "None. The model finds word groups"
              ],
              [
                "Learning",
                "Supervised",
                "Unsupervised"
              ],
              [
                "Output",
                "One label for each text",
                "Word groups that you name for a reader"
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Use topics to cluster documents, explore a corpus, track a trend, retrieve text, or recommend an item. Short text has fewer than about 50 words, such as a tweet, a caption, or a product review. LDA is weak on it. GSDMM is the short-text model this week."
          },
          {
            "type": "example",
            "title": "Three themes in one travel corpus",
            "given": "A set of travel reviews mixes places, services, and opinions.",
            "steps": [
              "A tourism topic can hold monuments and hiking.",
              "A facilities topic can hold hotels and transport.",
              "A feedback topic can hold great and bad."
            ],
            "result": "The model returns word groups. You name them for a reader. The raw topic id is not the deliverable."
          },
          {
            "type": "mistakes",
            "items": [
              "Do not force LDA onto tweets. A short text has too few word pairs for a stable topic.",
              "Do not train on the 20 Newsgroups labels. They only told the instructor to request 20 topics."
            ]
          }
        ]
      },
      {
        "id": "w11-lda",
        "conceptIds": [
          "c.lda",
          "c.topic-proportions",
          "c.lda-assumptions",
          "c.lda-limits",
          "c.num-topics",
          "c.topic-labeling",
          "c.ex-lda-docs"
        ],
        "heading": "Latent Dirichlet Allocation (LDA) mixes topics in each document",
        "takeaway": "LDA is a probability model, not a transformer. Each document is a mix of topics, and each topic is a set of word probabilities.",
        "builds": {
          "id": "c.bag-of-words",
          "text": "LDA reads a bag of words, so it drops word order on purpose."
        },
        "blocks": [
          {
            "type": "list",
            "label": "Four LDA assumptions",
            "ordered": true,
            "items": [
              "Word order does not matter.",
              "Topics are shared across documents.",
              "A document is a mixture of topics.",
              "Words are independent given the topic."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Topic shares",
                "latex": "\\sum_k \\theta_{d,k} = 1",
                "where": [
                  "\\(\\theta_{d,k}\\): the share of topic \\(k\\) in document \\(d\\)",
                  "The shares in one document add to 1, as in 70 percent technology and 30 percent healthcare."
                ]
              }
            ]
          },
          {
            "type": "steps",
            "label": "Fit LDA in Gensim",
            "items": [
              "Lowercase the text, split it into tokens, and drop English stop words.",
              "Build a Dictionary and a bag-of-words corpus with <code>doc2bow</code>.",
              "Set <code>num_topics</code> yourself. Change it and the groups change.",
              "Name each topic from its top words before you show the result to a client."
            ]
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "LDA fit from the topic-modelling lab. The bag of words is a count vector.",
            "source": "dictionary = Dictionary(processed_docs)\ncorpus = [dictionary.doc2bow(doc) for doc in processed_docs]\nlda = LdaModel(\n    corpus=corpus, id2word=dictionary,\n    num_topics=3, random_state=42, passes=10)"
          },
          {
            "type": "example",
            "title": "Three topics on nine short lines",
            "given": "The LDA lab fits num_topics = 3 on nine sentences and prints five words per topic.",
            "steps": [
              "Topic 0 words start with learning, datasets, require, models, and deep.",
              "Topic 1 words start with reacted, markets, inflation, news, and stock. Topic 2 words start with football.",
              "Document 0 is Machine learning is transforming healthcare. Topic 1 is about 0.861, and those words are markets.",
              "Document 2 is Hospitals are adopting AI for diagnostics. Topic 2 is about 0.865, and those words are football.",
              "Document 1, the deep-learning line, has topic 0 at about 0.904. Those words match."
            ],
            "result": "The topic id is not the human theme. Name the topic from the top words."
          },
          {
            "type": "mistakes",
            "items": [
              "The video calls the bag-of-words matrix a word embedding. It is a count vector.",
              "Do not use LDA for tweets or for meaning that depends on word order. It drops both.",
              "In the lab, the nine-line fit pairs some lines with unrelated topic words. The healthcare line scores 0.861 on the markets topic. Name a topic from its top words, then check the lines."
            ]
          }
        ]
      },
      {
        "id": "w11-bertopic",
        "conceptIds": [
          "c.bertopic",
          "c.document-embedding",
          "c.umap",
          "c.hdbscan",
          "c.c-tf-idf",
          "c.mmr",
          "c.min-topic-size",
          "c.outlier-topic",
          "c.ex-bertopic-docs"
        ],
        "heading": "BERTopic clusters embeddings, then names the clusters",
        "takeaway": "BERTopic embeds documents, clusters them by meaning, and names each cluster by scoring its words (c-TF-IDF). It needs no topic count.",
        "builds": {
          "id": "c.word-embedding",
          "text": "A dense vector places similar texts close together. BERTopic clusters those vectors."
        },
        "blocks": [
          {
            "type": "visual",
            "widget": "steps",
            "title": "BERTopic names a cluster after it groups the documents",
            "caption": "The high-level BERTopic path from the lecture.",
            "alt": "Documents are embedded, reduced with UMAP, clustered with HDBSCAN, and named with c-TF-IDF. MMR is optional.",
            "conceptIds": [
              "c.bertopic",
              "c.document-embedding",
              "c.umap",
              "c.hdbscan",
              "c.c-tf-idf"
            ],
            "params": {
              "itemsLabel": "Step",
              "steps": [
                {
                  "label": "Embed documents",
                  "detail": "Turn each document into a vector.",
                  "role": "data"
                },
                {
                  "label": "Reduce with UMAP",
                  "detail": "Compress the vectors before clustering.",
                  "role": "model"
                },
                {
                  "label": "Cluster with HDBSCAN",
                  "detail": "Group nearby documents. No topic count.",
                  "role": "primary"
                },
                {
                  "label": "Weight with c-TF-IDF",
                  "detail": "Score words inside each cluster.",
                  "role": "good"
                },
                {
                  "label": "Optional MMR",
                  "detail": "Diversify the word list.",
                  "role": "context"
                }
              ]
            }
          },
          {
            "type": "compare",
            "label": "Settings in the lab",
            "headers": [
              "Step",
              "Setting",
              "Note"
            ],
            "rows": [
              [
                "Embed",
                "sentence-transformers/all-MiniLM-L6-v2",
                "The lab needs HF_TOKEN"
              ],
              [
                "Reduce",
                "UMAP",
                "The video compares this step with PCA"
              ],
              [
                "Cluster",
                "HDBSCAN",
                "The video also names cosine similarity at this step"
              ],
              [
                "Name",
                "c-TF-IDF",
                "The c means the cluster, not the corpus"
              ],
              [
                "Filter",
                "min_topic_size = 2",
                "Drops a theme that appears in only one document"
              ],
              [
                "Diversify",
                "MMR",
                "Optional. It gives a more diverse word list. Smaller labs omit it"
              ],
              [
                "Noise",
                "Topic -1",
                "The outlier topic. Do not present it as a theme"
              ],
              [
                "Rename",
                "Topic ids",
                "Rename them before a client sees them"
              ]
            ]
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "BERTopic fit from the lab. min_topic_size 2 drops a one-document theme.",
            "source": "topic_model = BERTopic(min_topic_size=2)\ntopics, probs = topic_model.fit_transform(documents)"
          },
          {
            "type": "example",
            "title": "The same nine lines, grouped by meaning",
            "given": "BERTopic(min_topic_size=2) fits the nine LDA sentences.",
            "steps": [
              "Topic 0 holds the three learning and health lines.",
              "Topic 1 holds the three finance lines.",
              "Topic 2 holds the three football lines.",
              "get_topic(0) starts near 0.271 for learning, then transforming, large, models, require, and deep."
            ],
            "result": "A student split hospitals from machine learning and guessed four topics. The instructor says topic size is the sentence count. Zoom the plot before you call two topics the same."
          },
          {
            "type": "mistakes",
            "items": [
              "c-TF-IDF is TF-IDF on a cluster. It is not a new embedding.",
              "Topic -1 is noise, not a theme."
            ]
          }
        ],
        "background": "Embeddings group sentences by meaning, so a short line can still join a theme. LDA needs word co-occurrence that a short line does not have."
      },
      {
        "id": "w11-lsa",
        "conceptIds": [
          "c.lsa",
          "c.truncated-svd",
          "c.lda-vs-lsa",
          "c.topic-coherence"
        ],
        "heading": "Latent semantic analysis (LSA) is the fast linear check",
        "takeaway": "LSA compresses a TF-IDF matrix with Truncated SVD, a fast check. For a large set that you must interpret, start with LDA.",
        "builds": {
          "id": "c.tf-idf",
          "text": "LSA starts from a TF-IDF matrix, not from raw counts."
        },
        "blocks": [
          {
            "type": "visual",
            "widget": "compare",
            "title": "Use LSA for a fast check and LDA for a large collection",
            "caption": "The lecture contrast between linear algebra and a probability model.",
            "alt": "LSA factors a TF-IDF matrix and needs a full retrain. LDA scores an unseen document and can put one word in several topics.",
            "conceptIds": [
              "c.lda-vs-lsa",
              "c.lsa",
              "c.lda"
            ],
            "params": {
              "options": [
                "LSA",
                "LDA"
              ],
              "criteria": [
                {
                  "label": "Method",
                  "values": [
                    "Linear algebra",
                    "Probability"
                  ]
                },
                {
                  "label": "New document",
                  "values": [
                    "Full retrain",
                    "Score unseen text"
                  ]
                },
                {
                  "label": "One word",
                  "values": [
                    "One point",
                    "Several topics"
                  ]
                },
                {
                  "label": "Best use",
                  "values": [
                    "A fast check",
                    "A large collection"
                  ],
                  "best": 1
                }
              ],
              "scenarios": [
                {
                  "label": "Quick test",
                  "choose": 0,
                  "why": "LSA is the faster check on a small set."
                },
                {
                  "label": "News archive",
                  "choose": 1,
                  "why": "LDA gives interpretable topics and can score a new document."
                }
              ]
            }
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "On 20 Newsgroups the TF-IDF matrix is 11314 by 1000. Rows are documents and columns are words. Truncated SVD squeezes the 1000 word columns into 20 topic columns. Topic coherence says how related the top words of one topic are. The lab says that LDA scores higher than LSA, but it prints no number."
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "TF-IDF and Truncated SVD from the LSA lab.",
            "source": "vectorizer = TfidfVectorizer(\n    stop_words=\"english\", max_features=1000,\n    max_df=0.5, smooth_idf=True)\ntfidf = vectorizer.fit_transform(documents)\nsvd = TruncatedSVD(\n    n_components=20, algorithm=\"randomized\",\n    n_iter=100, random_state=32)\nlsa = svd.fit_transform(tfidf)"
          },
          {
            "type": "example",
            "title": "What changes between the two models",
            "given": "The lecture compares the two models as an interview question. Neither is always better.",
            "steps": [
              "LSA maps a word toward one point, so it is weak on polysemy. LDA can place one word in several topics.",
              "LSA must be retrained for a new document. LDA scores an unseen document.",
              "LDA scales to a large collection. LSA is the faster check on a small set."
            ],
            "result": "The lab does not print a numeric coherence score. The lecture only says LDA coherence is higher."
          },
          {
            "type": "mistakes",
            "items": [
              "LSA is weak on <a href=\"#c.polysemy\">polysemy</a> because one word moves toward one point.",
              "Do not treat a higher coherence claim as a number. The lab does not print a coherence score."
            ]
          }
        ]
      },
      {
        "id": "w11-gsdmm",
        "conceptIds": [
          "c.gsdmm",
          "c.single-topic-document",
          "c.movie-group-process",
          "c.gsdmm-hyperparameters",
          "c.ex-gsdmm-counts"
        ],
        "heading": "GSDMM gives each short text one topic",
        "takeaway": "GSDMM (Gibbs Sampling Dirichlet Multinomial Mixture) assigns one topic to each document, which suits short text. Use LDA as the general model.",
        "blocks": [
          {
            "type": "steps",
            "label": "Fit GSDMM in the lab",
            "items": [
              "Clean the text: lowercase, NFKD to ASCII, keep letters and digits, drop stop words, and stem with the Porter stemmer.",
              "Build <code>MovieGroupProcess</code> with K 15, alpha 0.1, beta 1, and n_iters 30.",
              "Pass <code>n_terms</code>, the vocabulary size, to <code>fit</code>.",
              "Label a document Other when its topic probability is below 0.3."
            ]
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "GSDMM fit from the lab. beta is 1.",
            "source": "from gsdmm.gsdmm import MovieGroupProcess\nmgp = MovieGroupProcess(K=15, alpha=0.1, beta=1, n_iters=30)\ny = mgp.fit(docs, n_terms)"
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "One cluster holds 574 of the 932 tweets",
            "caption": "The five largest cluster counts from the saved GSDMM lab.",
            "alt": "Index 6 has 574 tweets, index 0 has 247, index 5 has 61, index 14 has 23, and index 9 has 19.",
            "conceptIds": [
              "c.gsdmm",
              "c.ex-gsdmm-counts"
            ],
            "params": {
              "categories": [
                "Idx 6",
                "Idx 0",
                "Idx 5",
                "Idx 14",
                "Idx 9"
              ],
              "values": [
                574,
                247,
                61,
                23,
                19
              ],
              "highlight": "Idx 6",
              "format": "int",
              "xLabel": "Tweets",
              "role": "primary"
            }
          },
          {
            "type": "example",
            "title": "Tweet cluster sizes from the lab",
            "given": "The file is tweets from 7 November 2020 to 7 January 2021. After the null filter, 932 rows remain and the table has 6 columns.",
            "steps": [
              "The lab cluster counts are 247, 0, 0, 0, 0, 61, 574, 3, 0, 19, 5, 0, 0, 0, 23.",
              "Index 6 holds 574 documents. Index 0 holds 247.",
              "The next sizes are index 5 with 61, index 14 with 23, and index 9 with 19.",
              "The stemmer maps unfairly to unfairli."
            ],
            "result": "Empty clusters are normal at K 15. The video sizes are a different run."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Know which argument is K. Do not memorize the rest of the syntax.",
              "Treat alpha and beta as experimental. Raise n_iters until the clusters settle."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The video says beta is 0.1 and that index 4 has 630 documents. The lab uses beta 1. Index 6 has 574 documents and index 0 has 247.",
              "GSDMM assigns one topic per document. Do not read its output as an LDA mixture."
            ]
          }
        ]
      },
      {
        "id": "w11-after",
        "conceptIds": [
          "c.latent-class-analysis",
          "c.model-persistence",
          "c.mean-vs-average"
        ],
        "heading": "Save the model, and use the right names for the mean",
        "takeaway": "Know four models: LDA, LSA, BERTopic, and GSDMM. Save a trained model to reuse it, and version a prompt like a model file.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A topic model helps only if you can run it again on new text. Model persistence means you save a trained classical model and load it later for prediction. A new model still uses the same idea of a topic."
          },
          {
            "type": "compare",
            "label": "What to know",
            "headers": [
              "Item",
              "What to know"
            ],
            "rows": [
              [
                "Latent class analysis",
                "A related mixture idea with no Python library in this lecture. The lecture says it is done in R. It is not one of the four models to implement"
              ],
              [
                "Classical model",
                "Save it, for example with pickle, and store versions of the file"
              ],
              [
                "Large language model",
                "Version the prompt instead of the weights"
              ],
              [
                "Mean",
                "A sample mean and a population mean use the same formula"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The instructor says the mean is the formula on a sample and the average is the formula on a population. The usual names are sample mean and population mean. Both use the same formula.",
              "Do not store an API prompt as an afterthought. Version it the way you version a saved model file."
            ]
          }
        ]
      }
    ]
  },
  "quick": {
    "keyIdeas": [
      "<b>Topic modelling</b> discovers themes with no labels. A <b>topic</b> is words that occur together. Classification versus topic modelling is supervised labels against unsupervised clustering.",
      "<b>Latent Dirichlet Allocation</b> writes topic proportions for each document. LDA assumptions drop word order, share topics across documents, mix topics in a document, and treat words as independent given the topic.",
      "LDA limits include short text and a bad topic count. The number of topics is manual for LDA and for latent semantic analysis. Topic labeling means you name the top words for a client.",
      "<b>BERTopic</b> embeds documents, clusters them, and scores words with c-TF-IDF, so it does not need a topic count. Minimum topic size of 2 drops a one-off theme, and topic -1 is noise.",
      "<b>Latent semantic analysis</b> compresses TF-IDF with Truncated SVD. LDA versus LSA is probability and interpretability against a fast linear check.",
      "<b>GSDMM</b> gives one topic per document and fits short text. The lab uses MovieGroupProcess with K 15, alpha 0.1, beta 1, and 30 iterations."
    ],
    "formulas": [
      {
        "label": "Topic shares",
        "latex": "\\sum_k \\theta_{d,k} = 1"
      }
    ],
    "traps": [
      "The bag-of-words matrix in the LDA lab is a count vector. It is not a word embedding.",
      "Topic -1 in BERTopic is noise. Do not present it as a theme.",
      "LSA must be retrained for a new document. LDA can score an unseen document.",
      "The GSDMM lab uses beta 1. The video says beta 0.1, and its cluster sizes are a different run.",
      "Sample mean and population mean share one formula. Do not say that average is the population version of the mean."
    ],
    "recall": [
      {
        "q": "What is a topic in this week?",
        "a": "A set of words that occur together, each with a probability. You name the set for a reader."
      },
      {
        "q": "Which model does not ask you for a topic count?",
        "a": "BERTopic. LDA, LSA, and GSDMM take a count."
      },
      {
        "q": "When do you choose GSDMM over LDA?",
        "a": "For short text, fewer than about 50 words, when one document should get one topic."
      },
      {
        "q": "What does c-TF-IDF score?",
        "a": "Words inside a cluster. The c means the cluster."
      },
      {
        "q": "Which GSDMM index holds 574 tweets in the lab?",
        "a": "Index 6. Index 0 holds 247. The lab sets beta to 1."
      }
    ]
  }
};
