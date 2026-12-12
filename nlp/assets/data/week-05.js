window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-05"] = {
  week: 5,
  title: "Count Vectors",
  module: "Text representation",
  overview: "A model computes on numbers, so this week turns each sentence into a vector. One-hot encoding marks presence, a bag of words stores counts, and TF-IDF down-weights common words. An n-gram keeps a short sequence that those unigram methods drop.",
  bigIdea: "One-hot encoding marks presence, a bag of words stores counts, and an n-gram keeps a short sequence.",
  detailed: {
    sections: [
      {
        id: "w05-vectorisation",
        conceptIds: ["c.vectorisation"],
        heading: "Vectorisation turns text into numbers",
        body: {
          what: "Vectorisation turns text into numbers so a model can compute on it. In this module the course also calls that step a traditional word embedding.",
          why: "A model cannot add or compare raw strings. The columns of each vector are the <a href=\"#c.vocabulary\">vocabulary</a>, the set of word types.",
          how: [
            "Clean the text before you build the vectors.",
            "Choose a counting rule. The recorded methods are one-hot encoding, bag of words, and TF-IDF.",
            "Add n-grams when the task must keep a short phrase. The live lecture adds that method."
          ]
        },
        pitfalls: [
          "Instructor stress: clean the text first, but the vectors stay sparse after that cleanup.",
          "The lecture says each method counts how often words occur. One-hot encoding does not. It marks presence with 1."
        ]
      },
      {
        id: "w05-one-hot",
        conceptIds: ["c.one-hot-encoding", "c.ex-ohe-matrix"],
        heading: "One-hot encoding marks presence",
        body: {
          what: "One-hot encoding marks each vocabulary word as present or absent in a document. A sentence with more than one word has more than one 1, and every other cell is 0.",
          why: "The vector is simple, but dog and puppy are different columns, so the model cannot see that the words are related.",
          how: [
            "Sort the vocabulary.",
            "Build one row of zeros for each sentence.",
            "Set a cell to 1 when the word occurs. Do not store the count."
          ]
        },
        example: {
          title: "Three short sentences",
          given: "The documents are I love NLP, I love AI, and NLP is future. The sorted vocabulary is AI, I, NLP, future, is, love.",
          steps: [
            "Build a zero row with one cell for each vocabulary word.",
            "Set a cell to 1 when that word occurs in the sentence."
          ],
          result: "I love NLP is 0, 1, 1, 0, 0, 1. I love AI is 1, 1, 0, 0, 0, 1. NLP is future is 0, 0, 1, 1, 1, 0."
        },
        code: {
          lang: "python",
          caption: "Binary rows for three sentences (lab L02).",
          source: `documents = ["I love NLP", "I love AI", "NLP is future"]
vocab = sorted(set(" ".join(documents).split()))
one_hot_vectors = []
for doc in documents:
    vec = [0] * len(vocab)
    for token in doc.split():
        vec[vocab.index(token)] = 1
    one_hot_vectors.append(vec)`
        },
        visual: {
          widget: "heatmap",
          title: "I love NLP marks three words, not one",
          caption: "Binary rows for three sentences. Columns follow the sorted vocabulary.",
          alt: "I love NLP is 0, 1, 1, 0, 0, 1. I love AI is 1, 1, 0, 0, 0, 1. NLP is future is 0, 0, 1, 1, 1, 0.",
          conceptIds: ["c.one-hot-encoding", "c.ex-ohe-matrix"],
          params: {
            rows: ["I love NLP", "I love AI", "NLP is future"],
            cols: ["AI", "I", "NLP", "future", "is", "love"],
            values: [
              [0, 1, 1, 0, 0, 1],
              [1, 1, 0, 0, 0, 1],
              [0, 0, 1, 1, 1, 0]
            ],
            format: "int",
            rowLabel: "Sentence",
            colLabel: "Vocabulary word",
            highlight: [0, 2],
            showValues: true
          }
        },
        pitfalls: [
          "Instructor stress: do not drop one column to avoid a dummy-variable trap. Correlation does not help, because the cells are only 0 and 1.",
          "The lecture says one-hot encoding normalizes a count. It marks presence with 1. It does not normalize.",
          "The limitations video says a sentence vector has 9,999 zeros and one 1. That describes one word. The lab sentence I love NLP has three 1s."
        ]
      },
      {
        id: "w05-bow",
        conceptIds: ["c.bag-of-words", "c.term-frequency", "c.ex-bow-matrix", "c.ex-bow-bite"],
        heading: "A bag of words stores counts",
        body: {
          what: "A bag of words stores how often each vocabulary word occurs and drops grammar and word order. Term frequency in this module is that raw count, not a share of the document length.",
          why: "The method answers only this question: does the word appear, and how many times? It can help a simple keyword task such as spam detection.",
          how: [
            "Fit CountVectorizer on the sentences. It lowercases tokens and keeps words of at least two characters.",
            "Read a cell as the term frequency of that word in that document.",
            "Keep cat and cats as different columns. The vectorizer does not merge them."
          ]
        },
        formula: [
          {
            label: "Term frequency",
            latex: "\\mathrm{tf}(t,d)=c(t,d)",
            where: [
              "\\(t\\): a vocabulary word",
              "\\(d\\): one document",
              "\\(c(t,d)\\): how many times \\(t\\) occurs in \\(d\\)"
            ]
          }
        ],
        example: {
          title: "the occurs twice",
          given: "The corpus is The cat sat on the mat, The dog sat on the log, and Cats and dogs are enemies.",
          steps: [
            "Fit CountVectorizer.",
            "Read the column the in the first row.",
            "Compare The man bit the dog with The dog bit the man."
          ],
          result: "The matrix is 3 by 12 and stores 15 numbers. the is 2 in the first row and 2 in the second row. The two bite sentences share one vector."
        },
        code: {
          lang: "python",
          caption: "Count matrix for three sentences (lab L03).",
          source: `corpus = [
    "The cat sat on the mat",
    "The dog sat on the log",
    "Cats and dogs are enemies",
]
vectorizer = CountVectorizer()
X = vectorizer.fit_transform(corpus)`
        },
        pitfalls: [
          "A bag of words cannot tell who did the action. The man bit the dog and the dog bit the man share one vector.",
          "Do not read term frequency as a share of the document length. In this module it is a raw count."
        ]
      },
      {
        id: "w05-tfidf",
        conceptIds: ["c.inverse-document-frequency", "c.tf-idf", "c.ex-tfidf-matrix"],
        heading: "TF-IDF down-weights common words",
        body: {
          what: "Inverse document frequency is high when a term occurs in few documents. TF-IDF multiplies term frequency by that factor, so common words shrink and rarer words grow.",
          why: "A word such as the is in almost every sentence, so it should not dominate. A rare word such as mitochondria can dominate a biology paper.",
          how: [
            "Count how many documents contain the term. Call that count df.",
            "Take the log of N divided by df, where N is the number of documents.",
            "Multiply by the term frequency in the document.",
            "Do not treat the lab printout as that raw product. The lab uses a smoothed IDF and then an L2 norm."
          ]
        },
        formula: [
          {
            label: "TF-IDF",
            latex: "\\mathrm{tfidf}(t,d)=\\mathrm{tf}(t,d)\\cdot\\log\\frac{N}{\\mathrm{df}(t)}",
            where: [
              "\\(\\mathrm{tf}(t,d)\\): the count of term \\(t\\) in document \\(d\\)",
              "\\(N\\): the number of documents",
              "\\(\\mathrm{df}(t)\\): the number of documents that contain \\(t\\)"
            ]
          }
        ],
        example: {
          title: "car in three sentences",
          given: "The corpus is The car is fast, The race car is fast, and The car is parked.",
          steps: [
            "Fit TfidfVectorizer.",
            "Read the column car in each row.",
            "Round each weight to two decimals."
          ],
          result: "The matrix is 3 by 6 and stores 13 numbers. car is 0.46, then 0.36, then 0.41. Those are the rounded vectorizer outputs, not the raw count times log of N over df."
        },
        code: {
          lang: "python",
          caption: "TF-IDF matrix for three car sentences (lab L04).",
          source: `corpus = [
    "The car is fast",
    "The race car is fast",
    "The car is parked",
]
tfidf = TfidfVectorizer()
X_tfidf = tfidf.fit_transform(corpus)`
        },
        visual: {
          widget: "bar",
          title: "The same word car gets a different weight in each sentence",
          caption: "Rounded TF-IDF weights for car from the lab.",
          alt: "car is 0.46 in The car is fast, 0.36 in The race car is fast, and 0.41 in The car is parked.",
          conceptIds: ["c.tf-idf", "c.ex-tfidf-matrix"],
          params: {
            categories: ["Car is fast", "Race car", "Car parked"],
            values: [0.46, 0.36, 0.41],
            format: "num",
            digits: 2,
            highlight: "Race car",
            xLabel: "TF-IDF weight",
            role: "primary"
          }
        },
        pitfalls: [
          "Instructor stress: clean the text first. The vectors stay sparse after that cleanup.",
          "The video says you do not need stopword removal with TF-IDF. The live lecture still starts with cleanup.",
          "The lab weights are not the raw product in the formula. TfidfVectorizer uses a smoothed IDF and then an L2 norm.",
          "TF-IDF still ignores meaning. Dog and puppy stay unrelated columns."
        ]
      },
      {
        id: "w05-ngram",
        conceptIds: ["c.unigram", "c.n-gram", "c.word-order", "c.negation", "c.ex-movie-ngrams", "c.ex-live-ngram", "c.ex-review-order"],
        heading: "An n-gram keeps a short sequence",
        body: {
          what: "A unigram is a single word, the case n = 1. An n-gram is a contiguous sequence of n tokens. A sentence of k tokens has k - n + 1 n-grams.",
          why: "One-hot encoding and bag of words drop word order. An n-gram keeps a short piece of it. The phrase not bad can mean good, and unigrams score not and bad as separate negative words.",
          how: [
            "Set n to 1 for unigrams, 2 for bigrams, and 3 for trigrams.",
            "Slide a window of n tokens from the start of the sentence to the end.",
            "Use ngram_range=(1, 2) when you want unigrams and bigrams together.",
            "Shrink the feature list with min_df=2 or max_features=5000."
          ]
        },
        formula: [
          {
            label: "N-gram count",
            latex: "k-n+1",
            where: [
              "\\(k\\): the number of tokens in the sentence",
              "\\(n\\): the width of the window"
            ]
          }
        ],
        example: {
          title: "The movie was not bad at all",
          given: "The sentence has 7 tokens after lowercasing: the, movie, was, not, bad, at, all.",
          steps: [
            "List the 7 unigrams.",
            "Slide a window of 2 and list the bigrams.",
            "Slide a window of 3 and list the trigrams.",
            "Find the bigram not bad."
          ],
          result: "The counts are 7, 6, and 5. not bad is one bigram, so the positive phrase stays intact. Unigrams cannot do that."
        },
        code: {
          lang: "python",
          caption: "Saved bigram call on the live cat corpus (live lab).",
          source: `corpus = [
    "The cat sat on the mat",
    "The dog sat on the log",
    "Cats and dogs are enemies",
]
n = 2
ngram_vectorizer = CountVectorizer(ngram_range=(n, n))
X = ngram_vectorizer.fit_transform(corpus)`
        },
        visual: {
          widget: "steps",
          title: "A window of two tokens builds the bigrams",
          caption: "Bigrams from The movie was not bad at all.",
          alt: "Seven tokens produce six bigrams. One of those bigrams is not bad.",
          conceptIds: ["c.n-gram", "c.ex-movie-ngrams", "c.negation"],
          params: {
            itemsLabel: "Tokens",
            steps: [
              { label: "Split the sentence", detail: "Lowercase the review and split it into 7 tokens.", items: ["the", "movie", "was", "not", "bad", "at", "all"], role: "data" },
              { label: "Set n to 2", detail: "A bigram is two adjacent tokens.", items: ["n = 2"], role: "model" },
              { label: "Slide the window", detail: "Each step moves one token and keeps two.", items: ["the movie", "movie was", "was not", "not bad", "bad at", "at all"], role: "primary" },
              { label: "Count the pairs", detail: "7 tokens and n = 2 give 7 - 2 + 1 = 6 bigrams.", items: ["6 bigrams"], role: "good" }
            ]
          }
        },
        pitfalls: [
          "Instructor stress: one-hot encoding, bag of words, and TF-IDF score words one by one. They do not score a phrase.",
          "The class first set n to 3 and called that run a bigram. A run with n = 3 is a trigram.",
          "the food was good not bad and the food was bad not good share one unigram vector. Unigrams plus bigrams separate them.",
          "Instructor stress: the frequency methods lose word order. An n-gram keeps only a short piece of it."
        ]
      },
      {
        id: "w05-sparsity",
        conceptIds: ["c.sparsity", "c.curse-of-dimensionality", "c.ex-ngram-growth"],
        heading: "Most n-gram columns never occur",
        body: {
          what: "A sparse vector is mostly zeros. The curse of dimensionality is the explosion of columns as n grows: V word types give V to the power n possible n-grams.",
          why: "Wide vectors waste memory. The model can also overfit the few n-grams that do occur.",
          how: [
            "Count the possible columns as V to the power n.",
            "Count the columns that the corpus actually contains.",
            "Expect most higher-order columns to be missing, and most of the seen ones to occur in only one document."
          ]
        },
        formula: [
          {
            label: "Possible n-grams",
            latex: "V^{n}",
            where: [
              "\\(V\\): the number of word types",
              "\\(n\\): the n-gram width"
            ]
          }
        ],
        example: {
          title: "Eight sentences, V = 35",
          given: "The growth corpus has 35 word types.",
          steps: [
            "For n = 1, compare 35 seen columns with 35 possible columns.",
            "For n = 2, compare 46 seen columns with 1,225 possible columns.",
            "For n = 3, compare 42 seen columns with 42,875 possible columns."
          ],
          result: "The seen shares are 100 percent, 3.76 percent, and 0.10 percent. Of the seen bigrams, 87 percent occur in only one document. Of the seen trigrams, 93 percent occur in only one document."
        },
        table: {
          headers: ["n", "Possible", "Seen", "Seen share"],
          rows: [
            ["1", "35", "35", "100 percent"],
            ["2", "1,225", "46", "3.76 percent"],
            ["3", "42,875", "42", "0.10 percent"]
          ]
        },
        visual: {
          widget: "bar",
          title: "Almost every higher-order n-gram never occurs",
          caption: "Seen columns as a percent of the possible columns, with V = 35.",
          alt: "Unigrams fill 100 percent of 35 columns. Bigrams fill 3.76 percent of 1,225. Trigrams fill 0.10 percent of 42,875.",
          conceptIds: ["c.curse-of-dimensionality", "c.ex-ngram-growth"],
          params: {
            categories: ["Unigram", "Bigram", "Trigram"],
            values: [100, 3.76, 0.1],
            format: "num",
            digits: 2,
            highlight: "Unigram",
            xLabel: "Percent of possible columns",
            role: "primary"
          }
        },
        pitfalls: [
          "Instructor stress: sparsity and the curse of dimensionality sit on every traditional method, including n-grams.",
          "A one-word vector over 10,000 types has 9,999 zeros. The bag-of-words lab stores 15 numbers, and the TF-IDF lab stores 13."
        ]
      },
      {
        id: "w05-char",
        conceptIds: ["c.character-n-gram", "c.ex-char-similarity"],
        heading: "Character n-grams keep a typo nearby",
        body: {
          what: "A character n-gram is a short slice of characters inside a word. The lab uses analyzer char_wb with widths 2 and 3, and pads each word with a space at each end.",
          why: "A one-letter typo is a different word type, so a word vector gives it no overlap. Shared character slices keep the typo near the intended spelling. The scores below are <a href=\"#c.cosine-similarity\">cosine similarity</a>. Week 6 defines that measure.",
          how: [
            "Build a word vector and a character vector for the same spellings.",
            "Compare sentence with sentense, sentences, and presence.",
            "Read a high character score as shared spelling, not as shared meaning."
          ]
        },
        example: {
          title: "sentence and sentense",
          given: "The four spellings are sentence, sentences, sentense, and presence.",
          steps: [
            "Score sentence against sentense with word vectors.",
            "Score the same pair with character n-grams.",
            "Score sentence against sentences and against presence.",
            "Round each character score to two decimals, as the lab does."
          ],
          result: "The word-level score of sentence and sentense is 0. The character scores, rounded, are 0.85 for sentences, 0.75 for sentense, and 0.56 for presence."
        },
        code: {
          lang: "python",
          caption: "Character n-grams for four spellings (n-gram lab).",
          source: `words = ["sentence", "sentences", "sentense", "presence"]
word_vec = CountVectorizer()
X_word = word_vec.fit_transform(words)
char_vec = CountVectorizer(
    analyzer="char_wb", ngram_range=(2, 3)
)
X_char = char_vec.fit_transform(words)
cosine_similarity(X_word[0], X_word[2])
cosine_similarity(X_char).round(2)`
        },
        pitfalls: [
          "Character overlap measures spelling, not meaning. sentence and presence score 0.56 because both end in ence."
        ]
      },
      {
        id: "w05-lm",
        conceptIds: ["c.ngram-language-model", "c.add-one-smoothing", "c.ex-bigram-prob"],
        heading: "A bigram model predicts the next word",
        body: {
          what: "An n-gram language model predicts the next word from the previous n - 1 words. A bigram model uses only the one previous word.",
          why: "Any bigram that never occurs gets probability 0. Add-one smoothing gives an unseen n-gram a small count so the probability is not zero. The lab names that fix and does not apply it.",
          how: [
            "Count each word and each adjacent pair.",
            "Divide the pair count by the count of the previous word.",
            "Choose the word with the highest probability as the next word."
          ]
        },
        formula: [
          {
            label: "Bigram probability",
            latex: "P(w_i\\mid w_{i-1})=\\frac{\\mathrm{count}(w_{i-1},w_i)}{\\mathrm{count}(w_{i-1})}",
            where: [
              "\\(w_{i-1}\\): the previous word",
              "\\(w_i\\): the candidate next word",
              "\\(\\mathrm{count}(w_{i-1},w_i)\\): how often that pair occurs"
            ]
          }
        ],
        example: {
          title: "The word after i",
          given: "The text is i like nlp . i like deep learning . i love nlp .",
          steps: [
            "Count the word i. It occurs three times.",
            "Count how often like follows i. It follows twice.",
            "Divide 2 by 3, and divide 1 by 3 for love after i.",
            "Round each quotient to two decimals, as the lab does.",
            "Repeat the division for deep after love."
          ],
          result: "P(like | i) rounds to 0.67 and P(love | i) rounds to 0.33, so the most likely word after i is like. P(nlp | like) is 0.5, P(nlp | love) is 1.0, and P(deep | love) is 0."
        },
        code: {
          lang: "python",
          caption: "Bigram probabilities for one short text (n-gram lab).",
          source: `text = "i like nlp . i like deep learning . i love nlp ."
tokens = text.split()
unigram_counts = Counter(tokens)
bigram_counts = Counter(zip(tokens, tokens[1:]))

def bigram_prob(prev, word):
    return bigram_counts[(prev, word)] / unigram_counts[prev]

round(bigram_prob("i", "like"), 2)
round(bigram_prob("i", "love"), 2)`
        },
        pitfalls: [
          "An unseen bigram has probability 0. Do not treat that zero as a smoothed probability. The lab does not apply add-one smoothing."
        ]
      }
    ]
  },
  quick: {
    keyIdeas: [
      "Vectorisation turns text into numbers. One-hot encoding marks each word as present or absent, so a cell is 1 or 0.",
      "A bag of words stores the term frequency of each word and drops word order. A count can exceed 1.",
      "Inverse document frequency is high when a term is in few documents. TF-IDF multiplies term frequency by that factor.",
      "A unigram is one word. An n-gram is a contiguous sequence of n tokens, so it keeps a short piece of word order.",
      "The negation problem is a positive phrase that unigrams score as negative. A bigram can keep not bad together.",
      "Sparsity means most cells are zero. The curse of dimensionality is the explosion of columns as n grows.",
      "An n-gram language model predicts the next word from the previous n - 1 words. A bigram model uses only the one previous word."
    ],
    formulas: [
      { label: "TF-IDF", latex: "\\mathrm{tfidf}(t,d)=\\mathrm{tf}(t,d)\\cdot\\log\\frac{N}{\\mathrm{df}(t)}" },
      { label: "N-gram count", latex: "k-n+1" },
      { label: "Bigram probability", latex: "P(w_i\\mid w_{i-1})=\\frac{\\mathrm{count}(w_{i-1},w_i)}{\\mathrm{count}(w_{i-1})}" }
    ],
    traps: [
      "Do not treat one-hot encoding as a normalized count. It marks presence with 1 and does not store how often the word occurs.",
      "Do not expect a bag of words to tell who did the action. Two sentences with the same words in opposite order share one vector.",
      "Do not skip cleaning because TF-IDF down-weights common words. Clean the text first. The vectors stay sparse.",
      "Do not expect unigrams to keep a phrase intact. Unigrams score not and bad as two separate words.",
      "Do not expect a higher n to fill the table. With 35 word types, trigrams fill 0.10 percent of the possible columns.",
      "Do not give an unseen bigram a probability above 0 unless you smooth it. The lab names add-one smoothing and does not apply it."
    ],
    recall: [
      { q: "What does one-hot encoding store?", a: "It stores 1 when a word is present and 0 when it is absent. It does not store a count, and it does not normalize." },
      { q: "What is term frequency in this module?", a: "Term frequency is the raw count of a word in one document. In the cat sentence, the occurs twice, so its term frequency is 2." },
      { q: "What does TF-IDF do to a word that is in every document?", a: "Inverse document frequency is small, so the TF-IDF weight shrinks. A rare word keeps a larger weight." },
      { q: "How many trigrams does a sentence of 7 tokens have?", a: "A sentence of k tokens has k - n + 1 n-grams. For n = 3 that is 5 trigrams." },
      { q: "Why is P(deep | love) equal to 0 in the lab text?", a: "That bigram never occurs, so the count is 0. Add-one smoothing would change the zero, and the lab does not apply it." }
    ]
  }
};
