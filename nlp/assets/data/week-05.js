// Week 5 notes, schema v2. Source: _work/v2-spec/week-05.mjs. Built by scripts/notes-kit/v2-convert.mjs from _work/v1/week-05.js. Edit the spec, not this file.
window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-05"] = {
  "week": 5,
  "title": "Count Vectors",
  "module": "Text representation",
  "overview": "A model computes on numbers, so this week turns each sentence into a vector. One-hot encoding marks presence, a bag of words stores counts, and TF-IDF down-weights common words. An n-gram keeps a short sequence that those unigram methods drop.",
  "bigIdeas": [
    {
      "text": "Three count methods turn text into vectors: one-hot encoding marks presence, a bag of words stores counts, and TF-IDF down-weights common words.",
      "sections": [
        "w05-vectorisation",
        "w05-one-hot",
        "w05-bow",
        "w05-tfidf"
      ]
    },
    {
      "text": "Those methods score words one by one and lose word order. An n-gram keeps a short run of it, and the same idea gives character n-grams and a bigram language model.",
      "sections": [
        "w05-ngram",
        "w05-char",
        "w05-lm"
      ]
    },
    {
      "text": "Wider n-grams give vectors that are mostly zeros, because V word types allow V to the power n columns and the corpus fills few of them.",
      "sections": [
        "w05-ngram",
        "w05-sparsity"
      ]
    }
  ],
  "storyline": [
    {
      "section": "w05-vectorisation",
      "text": "A model computes on numbers, so each document becomes a vector with one column for each vocabulary word. The first counting rule is the simplest."
    },
    {
      "section": "w05-one-hot",
      "text": "One-hot encoding marks a word as present or absent. It loses how often a word occurs, so the next rule stores counts."
    },
    {
      "section": "w05-bow",
      "text": "A bag of words stores counts. A common word then gets a large count, so the next rule shrinks it."
    },
    {
      "section": "w05-tfidf",
      "text": "TF-IDF shrinks common words. It still scores each word alone and loses word order, so the next idea keeps a short run of words."
    },
    {
      "section": "w05-ngram",
      "text": "An n-gram keeps a short run of words, so a phrase such as not bad stays together. A wider run has a cost, so the next step counts it."
    },
    {
      "section": "w05-sparsity",
      "text": "A wider n-gram window adds columns fast, and most of those columns stay empty. The same slicing idea also works on letters."
    },
    {
      "section": "w05-char",
      "text": "Slicing words into characters keeps a typo near the right spelling, which word vectors cannot do. The same counting idea on words in order also predicts the next word."
    },
    {
      "section": "w05-lm",
      "text": "Counting bigrams gives a model that predicts the next word. Unseen pairs get probability 0, which shows the limit of counts."
    }
  ],
  "detailed": {
    "sections": [
      {
        "id": "w05-vectorisation",
        "conceptIds": [
          "c.vectorisation"
        ],
        "heading": "Models need numbers, so text becomes vectors",
        "takeaway": "Vectorisation turns text into numbers so a model can compute on it. Each document becomes one row of numbers.",
        "builds": {
          "id": "c.vocabulary",
          "text": "The columns of each vector are the vocabulary, the set of word types."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A model cannot add or compare raw strings. This course also calls this step a traditional word embedding."
          },
          {
            "type": "steps",
            "label": "Build text vectors",
            "items": [
              "Clean the text before you build the vectors.",
              "Pick a counting rule for the cells. The next sections teach each rule.",
              "Keep a short phrase together when the task needs it. A later section shows how."
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Clean the text first. The vectors stay sparse (mostly zeros) after that cleanup."
            ]
          }
        ]
      },
      {
        "id": "w05-one-hot",
        "conceptIds": [
          "c.one-hot-encoding",
          "c.ex-ohe-matrix"
        ],
        "heading": "One-hot encoding marks presence",
        "takeaway": "One-hot encoding marks each vocabulary word as present (1) or absent (0). It does not store how often a word occurs.",
        "blocks": [
          {
            "type": "visual",
            "widget": "heatmap",
            "title": "I love NLP marks three words, not one",
            "caption": "Binary rows for three sentences. Columns follow the sorted vocabulary.",
            "alt": "I love NLP is 0, 1, 1, 0, 0, 1. I love AI is 1, 1, 0, 0, 0, 1. NLP is future is 0, 0, 1, 1, 1, 0.",
            "conceptIds": [
              "c.one-hot-encoding",
              "c.ex-ohe-matrix"
            ],
            "params": {
              "rows": [
                "I love NLP",
                "I love AI",
                "NLP is future"
              ],
              "cols": [
                "AI",
                "I",
                "NLP",
                "future",
                "is",
                "love"
              ],
              "values": [
                [
                  0,
                  1,
                  1,
                  0,
                  0,
                  1
                ],
                [
                  1,
                  1,
                  0,
                  0,
                  0,
                  1
                ],
                [
                  0,
                  0,
                  1,
                  1,
                  1,
                  0
                ]
              ],
              "format": "int",
              "rowLabel": "Sentence",
              "colLabel": "Vocabulary word",
              "highlight": [
                0,
                2
              ],
              "showValues": true
            }
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": [
              "A sentence with three words has three 1s. Every other cell is 0.",
              "Dog and puppy are different columns, so the model cannot see that the words are related."
            ]
          },
          {
            "type": "example",
            "title": "Three short sentences",
            "given": "The documents are I love NLP, I love AI, and NLP is future. The sorted vocabulary is AI, I, NLP, future, is, love.",
            "steps": [
              "Build a zero row with one cell for each vocabulary word.",
              "Set a cell to 1 when that word occurs in the sentence."
            ],
            "result": "I love NLP is 0, 1, 1, 0, 0, 1. I love AI is 1, 1, 0, 0, 0, 1. NLP is future is 0, 0, 1, 1, 1, 0."
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Binary rows for three sentences (lab L02).",
            "source": "documents = [\"I love NLP\", \"I love AI\", \"NLP is future\"]\nvocab = sorted(set(\" \".join(documents).split()))\none_hot_vectors = []\nfor doc in documents:\n    vec = [0] * len(vocab)\n    for token in doc.split():\n        vec[vocab.index(token)] = 1\n    one_hot_vectors.append(vec)"
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Do not drop one column to avoid a dummy-variable trap. Correlation does not help, because the cells are only 0 and 1."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The lecture says one-hot encoding normalizes a count, and that each method counts how often words occur. It marks presence with 1. It does not count or normalize.",
              "The limitations video says a sentence vector has 9,999 zeros and one 1. That describes one word. The lab sentence I love NLP has three 1s."
            ]
          }
        ]
      },
      {
        "id": "w05-bow",
        "conceptIds": [
          "c.bag-of-words",
          "c.term-frequency",
          "c.ex-bow-matrix",
          "c.ex-bow-bite"
        ],
        "heading": "A bag of words stores counts",
        "takeaway": "A bag of words stores how often each word occurs and drops grammar and word order.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Tip the words of a sentence into a bag. You keep the counts and lose the order. This can help a simple keyword task such as spam detection."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Term frequency",
                "latex": "\\mathrm{tf}(t,d)=c(t,d)",
                "where": [
                  "\\(t\\): a vocabulary word",
                  "\\(d\\): one document",
                  "\\(c(t,d)\\): how many times \\(t\\) occurs in \\(d\\)"
                ]
              }
            ]
          },
          {
            "type": "list",
            "label": "Read the matrix",
            "items": [
              "A cell is the term frequency of a word in a document. It is a raw count.",
              "CountVectorizer lowercases tokens and keeps words of at least two characters.",
              "Cat and cats stay in different columns. The vectorizer does not merge them."
            ]
          },
          {
            "type": "example",
            "title": "the occurs twice",
            "given": "The corpus is The cat sat on the mat, The dog sat on the log, and Cats and dogs are enemies.",
            "steps": [
              "Fit CountVectorizer.",
              "Read the column the in the first row.",
              "Compare The man bit the dog with The dog bit the man."
            ],
            "result": "The matrix is 3 by 12 and has 15 non-zero cells. the is 2 in the first row and 2 in the second row. The two bite sentences share one vector."
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Count matrix for three sentences (lab L03).",
            "source": "corpus = [\n    \"The cat sat on the mat\",\n    \"The dog sat on the log\",\n    \"Cats and dogs are enemies\",\n]\nvectorizer = CountVectorizer()\nX = vectorizer.fit_transform(corpus)"
          },
          {
            "type": "mistakes",
            "items": [
              "A bag of words cannot tell who did the action. The man bit the dog and the dog bit the man share one vector.",
              "Do not read term frequency as a share of the document length. In this module it is a raw count."
            ]
          }
        ]
      },
      {
        "id": "w05-tfidf",
        "conceptIds": [
          "c.inverse-document-frequency",
          "c.tf-idf",
          "c.ex-tfidf-matrix"
        ],
        "heading": "TF-IDF down-weights common words",
        "takeaway": "TF-IDF multiplies a word's count in a document by how rare the word is across documents. Common words shrink.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A word such as the is in almost every sentence, so it should not dominate. A rare word such as mitochondria can dominate a biology paper. Inverse document frequency is high when a term occurs in few documents."
          },
          {
            "type": "chain",
            "label": "Why common words shrink",
            "steps": [
              {
                "label": "Documents that contain the word (df)",
                "dir": "up"
              },
              {
                "label": "Inverse document frequency",
                "dir": "down",
                "via": "\\log\\frac{N}{\\mathrm{df}(t)}",
                "why": "N is the number of documents. A larger df makes N divided by df smaller."
              },
              {
                "label": "TF-IDF weight",
                "dir": "down",
                "why": "TF-IDF multiplies term frequency by inverse document frequency."
              }
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "TF-IDF",
                "latex": "\\mathrm{tfidf}(t,d)=\\mathrm{tf}(t,d)\\cdot\\log\\frac{N}{\\mathrm{df}(t)}",
                "where": [
                  "\\(\\mathrm{tf}(t,d)\\): the count of term \\(t\\) in document \\(d\\)",
                  "\\(N\\): the number of documents",
                  "\\(\\mathrm{df}(t)\\): the number of documents that contain \\(t\\)"
                ]
              }
            ]
          },
          {
            "type": "example",
            "title": "car in three sentences",
            "given": "The corpus is The car is fast, The race car is fast, and The car is parked.",
            "steps": [
              "Fit TfidfVectorizer.",
              "Read the column car in each row.",
              "Round each weight to two decimals."
            ],
            "result": "The matrix is 3 by 6 and has 13 non-zero cells. car is 0.46, then 0.36, then 0.41. Those are the rounded vectorizer outputs, not the raw count times log of N over df."
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "TF-IDF matrix for three car sentences (lab L04).",
            "source": "corpus = [\n    \"The car is fast\",\n    \"The race car is fast\",\n    \"The car is parked\",\n]\ntfidf = TfidfVectorizer()\nX_tfidf = tfidf.fit_transform(corpus)"
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "The same word car gets a different weight in each sentence",
            "caption": "Rounded TF-IDF weights for car from the lab.",
            "alt": "car is 0.46 in The car is fast, 0.36 in The race car is fast, and 0.41 in The car is parked.",
            "conceptIds": [
              "c.tf-idf",
              "c.ex-tfidf-matrix"
            ],
            "params": {
              "categories": [
                "Car is fast",
                "Race car",
                "Car parked"
              ],
              "values": [
                0.46,
                0.36,
                0.41
              ],
              "format": "num",
              "digits": 2,
              "highlight": "Race car",
              "xLabel": "TF-IDF weight",
              "role": "primary"
            }
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Clean the text first. The vectors stay sparse after that cleanup."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The video says TF-IDF removes the need for stopword deletion. The live lecture still starts with cleanup.",
              "The lab weights are not the raw product in the formula. TfidfVectorizer uses a smoothed IDF and then an L2 norm.",
              "TF-IDF still ignores meaning. Dog and puppy stay unrelated columns."
            ]
          }
        ]
      },
      {
        "id": "w05-ngram",
        "conceptIds": [
          "c.unigram",
          "c.n-gram",
          "c.word-order",
          "c.negation",
          "c.ex-movie-ngrams",
          "c.ex-live-ngram",
          "c.ex-review-order"
        ],
        "heading": "An n-gram keeps a short run of words",
        "takeaway": "An n-gram is a run of n tokens in a row. It keeps a short piece of the word order that single words lose.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A unigram is one word. The earlier methods score words one by one. They do not score a phrase."
          },
          {
            "type": "list",
            "label": "Why word order matters",
            "items": [
              "The phrase not bad can mean good, but unigrams score not and bad as separate negative words. That is the negation problem.",
              "The food was good not bad and the food was bad not good share one unigram vector. Unigrams plus bigrams separate them."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "N-gram count",
                "latex": "k-n+1",
                "where": [
                  "\\(k\\): the number of tokens in the sentence",
                  "\\(n\\): the width of the window"
                ]
              }
            ]
          },
          {
            "type": "visual",
            "widget": "steps",
            "title": "A window of two tokens builds the bigrams",
            "caption": "Bigrams from The movie was not bad at all.",
            "alt": "Seven tokens produce six bigrams. One of those bigrams is not bad.",
            "conceptIds": [
              "c.n-gram",
              "c.ex-movie-ngrams",
              "c.negation"
            ],
            "params": {
              "itemsLabel": "Tokens",
              "steps": [
                {
                  "label": "Split the sentence",
                  "detail": "Lowercase the review and split it into 7 tokens.",
                  "items": [
                    "the",
                    "movie",
                    "was",
                    "not",
                    "bad",
                    "at",
                    "all"
                  ],
                  "role": "data"
                },
                {
                  "label": "Set n to 2",
                  "detail": "A bigram is two adjacent tokens.",
                  "items": [
                    "n = 2"
                  ],
                  "role": "model"
                },
                {
                  "label": "Slide the window",
                  "detail": "Each step moves one token and keeps two.",
                  "items": [
                    "the movie",
                    "movie was",
                    "was not",
                    "not bad",
                    "bad at",
                    "at all"
                  ],
                  "role": "primary"
                },
                {
                  "label": "Count the pairs",
                  "detail": "7 tokens and n = 2 give 7 - 2 + 1 = 6 bigrams.",
                  "items": [
                    "6 bigrams"
                  ],
                  "role": "good"
                }
              ]
            }
          },
          {
            "type": "example",
            "title": "The movie was not bad at all",
            "given": "The sentence has 7 tokens after lowercasing: the, movie, was, not, bad, at, all.",
            "steps": [
              "List the 7 unigrams.",
              "Slide a window of 2 and list the bigrams.",
              "Slide a window of 3 and list the trigrams.",
              "Find the bigram not bad."
            ],
            "result": "The counts are 7, 6, and 5. not bad is one bigram, so the positive phrase stays intact. Unigrams cannot do that."
          },
          {
            "type": "steps",
            "label": "Set n in scikit-learn",
            "items": [
              "Slide a window of n tokens from the start of the sentence to the end.",
              "Set n to 1 for unigrams, 2 for bigrams, and 3 for trigrams.",
              "Use ngram_range=(1, 2) for unigrams and bigrams together.",
              "Shrink the feature list with min_df=2 or max_features=5000."
            ]
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Saved bigram call on the live cat corpus (live lab).",
            "source": "corpus = [\n    \"The cat sat on the mat\",\n    \"The dog sat on the log\",\n    \"Cats and dogs are enemies\",\n]\nn = 2\nngram_vectorizer = CountVectorizer(ngram_range=(n, n))\nX = ngram_vectorizer.fit_transform(corpus)"
          },
          {
            "type": "mistakes",
            "items": [
              "The class first set n to 3 and called that run a bigram. A run with n = 3 is a trigram."
            ]
          }
        ]
      },
      {
        "id": "w05-sparsity",
        "conceptIds": [
          "c.sparsity",
          "c.curse-of-dimensionality",
          "c.ex-ngram-growth"
        ],
        "heading": "Most n-gram columns never occur",
        "takeaway": "A sparse vector is mostly zeros. V word types give V to the power n possible n-gram columns. This is the curse of dimensionality.",
        "builds": {
          "id": "c.n-gram",
          "text": "A wider n-gram window gives more possible columns."
        },
        "blocks": [
          {
            "type": "chain",
            "label": "Why wide vectors cause trouble",
            "steps": [
              {
                "label": "N-gram width n",
                "dir": "up"
              },
              {
                "label": "Possible columns",
                "dir": "up",
                "via": "V^{n}",
                "why": "V is the number of word types."
              },
              {
                "label": "Share of columns that occur",
                "dir": "down",
                "why": "Most higher-order n-grams never occur, and most seen ones occur in one document."
              },
              {
                "label": "Wasted memory and overfitting",
                "dir": "up",
                "why": "The model can overfit the few n-grams that do occur."
              }
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Sparsity and the curse of dimensionality sit on every traditional method, including n-grams."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Possible n-grams",
                "latex": "V^{n}",
                "where": [
                  "\\(V\\): the number of word types",
                  "\\(n\\): the n-gram width"
                ]
              }
            ]
          },
          {
            "type": "example",
            "title": "Eight sentences, V = 35",
            "given": "The growth corpus has 35 word types.",
            "steps": [
              "For n = 1, compare 35 seen columns with 35 possible columns.",
              "For n = 2, compare 46 seen columns with 1,225 possible columns.",
              "For n = 3, compare 42 seen columns with 42,875 possible columns."
            ],
            "result": "The seen shares are 100 percent, 3.76 percent, and 0.10 percent. Of the seen bigrams, 87 percent occur in only one document. Of the seen trigrams, 93 percent occur in only one document."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "Almost every higher-order n-gram never occurs",
            "caption": "Seen columns as a percent of the possible columns, with V = 35.",
            "alt": "Unigrams fill 100 percent of 35 columns. Bigrams fill 3.76 percent of 1,225. Trigrams fill 0.10 percent of 42,875.",
            "conceptIds": [
              "c.curse-of-dimensionality",
              "c.ex-ngram-growth"
            ],
            "params": {
              "categories": [
                "Unigram",
                "Bigram",
                "Trigram"
              ],
              "values": [
                100,
                3.76,
                0.1
              ],
              "format": "num",
              "digits": 2,
              "highlight": "Unigram",
              "xLabel": "Percent of possible columns",
              "role": "primary"
            }
          },
          {
            "type": "mistakes",
            "items": [
              "A one-word vector over 10,000 types has 9,999 zeros. In the labs, 15 of 36 bag-of-words cells and 13 of 18 TF-IDF cells are non-zero."
            ]
          }
        ]
      },
      {
        "id": "w05-char",
        "conceptIds": [
          "c.character-n-gram",
          "c.ex-char-similarity"
        ],
        "heading": "Character n-grams keep a typo nearby",
        "takeaway": "A character n-gram is a short slice of letters inside a word. It keeps a typo close to the right spelling.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": [
              "A one-letter typo is a different word type, so a word vector gives it no overlap. Shared character slices keep it near the intended spelling.",
              "The lab uses analyzer char_wb with widths 2 and 3. It pads each word with a space at each end.",
              "The scores are <a href=\"#c.cosine-similarity\">cosine similarity</a> values. Week 6 defines that measure."
            ]
          },
          {
            "type": "example",
            "title": "sentence and sentense",
            "given": "The four spellings are sentence, sentences, sentense, and presence.",
            "steps": [
              "Score sentence against sentense with word vectors.",
              "Score the same pair with character n-grams.",
              "Score sentence against sentences and against presence.",
              "Round each character score to two decimals, as the lab does."
            ],
            "result": "The word-level score of sentence and sentense is 0. The character scores, rounded, are 0.85 for sentences, 0.75 for sentense, and 0.56 for presence."
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Character n-grams for four spellings (n-gram lab).",
            "source": "words = [\"sentence\", \"sentences\", \"sentense\", \"presence\"]\nword_vec = CountVectorizer()\nX_word = word_vec.fit_transform(words)\nchar_vec = CountVectorizer(\n    analyzer=\"char_wb\", ngram_range=(2, 3)\n)\nX_char = char_vec.fit_transform(words)\ncosine_similarity(X_word[0], X_word[2])\ncosine_similarity(X_char).round(2)"
          },
          {
            "type": "mistakes",
            "items": [
              "Character overlap measures spelling, not meaning. sentence and presence score 0.56 because both end in ence."
            ]
          }
        ]
      },
      {
        "id": "w05-lm",
        "conceptIds": [
          "c.ngram-language-model",
          "c.add-one-smoothing",
          "c.ex-bigram-prob"
        ],
        "heading": "A bigram model predicts the next word",
        "takeaway": "An n-gram language model predicts the next word from the previous n - 1 words. A bigram model uses one previous word.",
        "builds": {
          "id": "c.n-gram",
          "text": "A bigram is a two-token n-gram. The model counts bigrams and divides by word counts."
        },
        "blocks": [
          {
            "type": "formula",
            "items": [
              {
                "label": "Bigram probability",
                "latex": "P(w_i\\mid w_{i-1})=\\frac{\\mathrm{count}(w_{i-1},w_i)}{\\mathrm{count}(w_{i-1})}",
                "where": [
                  "\\(w_{i-1}\\): the previous word",
                  "\\(w_i\\): the candidate next word",
                  "\\(\\mathrm{count}(w_{i-1},w_i)\\): how often that pair occurs"
                ]
              }
            ]
          },
          {
            "type": "steps",
            "label": "Predict the next word",
            "items": [
              "Count each word and each adjacent pair.",
              "Divide the pair count by the count of the previous word.",
              "Choose the word with the highest probability as the next word."
            ]
          },
          {
            "type": "text",
            "label": "Unseen pairs",
            "text": "Add-one smoothing gives an unseen bigram a small count, so its probability is not zero. The lab names this fix and does not apply it."
          },
          {
            "type": "example",
            "title": "The word after i",
            "given": "The text is i like nlp . i like deep learning . i love nlp .",
            "steps": [
              "Count the word i. It occurs three times.",
              "Count how often like follows i. It follows twice.",
              "Divide 2 by 3, and divide 1 by 3 for love after i.",
              "Round each quotient to two decimals, as the lab does.",
              "Repeat the division for deep after love."
            ],
            "result": "P(like | i) rounds to 0.67 and P(love | i) rounds to 0.33, so the most likely word after i is like. P(nlp | like) is 0.5, P(nlp | love) is 1.0, and P(deep | love) is 0."
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Bigram probabilities for one short text (n-gram lab).",
            "source": "text = \"i like nlp . i like deep learning . i love nlp .\"\ntokens = text.split()\nunigram_counts = Counter(tokens)\nbigram_counts = Counter(zip(tokens, tokens[1:]))\n\ndef bigram_prob(prev, word):\n    return bigram_counts[(prev, word)] / unigram_counts[prev]\n\nround(bigram_prob(\"i\", \"like\"), 2)\nround(bigram_prob(\"i\", \"love\"), 2)"
          },
          {
            "type": "mistakes",
            "items": [
              "An unseen bigram has probability 0 in the lab. Do not treat that zero as a smoothed probability."
            ]
          }
        ]
      }
    ]
  },
  "quick": {
    "keyIdeas": [
      "<b>Vectorisation</b> turns text into numbers. Clean the text first, but the vectors stay sparse.",
      "<b>One-hot encoding</b> marks each word as present (1) or absent (0). It does not store a count.",
      "A <b>bag of words</b> stores the term frequency of each word, which is a raw count. It drops word order.",
      "<b>Inverse document frequency</b> is high when a term is in few documents. <b>TF-IDF</b> multiplies term frequency by that factor.",
      "A unigram is one word. An <b>n-gram</b> is a run of n tokens, so it keeps a short piece of word order.",
      "The <b>negation problem</b>: unigrams score not and bad as two negative words. A bigram keeps not bad together.",
      "<b>Sparsity</b> means most cells are zero. The <b>curse of dimensionality</b> is the explosion of columns as n grows.",
      "An <b>n-gram language model</b> predicts the next word from the previous n - 1 words. A bigram model uses one previous word."
    ],
    "formulas": [
      {
        "label": "TF-IDF",
        "latex": "\\mathrm{tfidf}(t,d)=\\mathrm{tf}(t,d)\\cdot\\log\\frac{N}{\\mathrm{df}(t)}"
      },
      {
        "label": "N-gram count",
        "latex": "k-n+1"
      },
      {
        "label": "Bigram probability",
        "latex": "P(w_i\\mid w_{i-1})=\\frac{\\mathrm{count}(w_{i-1},w_i)}{\\mathrm{count}(w_{i-1})}"
      }
    ],
    "traps": [
      "Do not treat one-hot encoding as a normalized count. It marks presence with 1 and does not store how often the word occurs.",
      "Do not expect a bag of words to tell who did the action. Two sentences with the same words in opposite order share one vector.",
      "Do not skip cleaning because TF-IDF down-weights common words. Clean the text first. The vectors stay sparse.",
      "Do not expect unigrams to keep a phrase intact. Unigrams score not and bad as two separate words.",
      "Do not expect a higher n to fill the table. With 35 word types, trigrams fill 0.10 percent of the possible columns.",
      "Do not give an unseen bigram a probability above 0 unless you smooth it. The lab names add-one smoothing and does not apply it."
    ],
    "recall": [
      {
        "q": "What does one-hot encoding store?",
        "a": "It stores 1 when a word is present and 0 when it is absent. It does not store a count, and it does not normalize."
      },
      {
        "q": "What is term frequency in this module?",
        "a": "Term frequency is the raw count of a word in one document. In the cat sentence, the occurs twice, so its term frequency is 2."
      },
      {
        "q": "What does TF-IDF do to a word that is in every document?",
        "a": "Inverse document frequency is small, so the TF-IDF weight shrinks. A rare word keeps a larger weight."
      },
      {
        "q": "How many trigrams does a sentence of 7 tokens have?",
        "a": "A sentence of k tokens has k - n + 1 n-grams. For n = 3 that is 5 trigrams."
      },
      {
        "q": "Why is P(deep | love) equal to 0 in the lab text?",
        "a": "That bigram never occurs, so the count is 0. Add-one smoothing would change the zero, and the lab does not apply it."
      }
    ]
  }
};
