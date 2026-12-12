window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-04"] = {
  week: 4,
  title: "Text Corpora",
  module: "Text representation",
  overview: "A model learns the patterns in the text you give it, so the text collection comes before any vector. This week measures that collection: unique words, repetition, and the kind of corpus. Those counts later shape frequency vectors.",
  bigIdea: "A corpus is the full text, a vocabulary counts each word once, and the type-token ratio divides types by tokens.",
  detailed: {
    sections: [
      {
        id: "w04-corpus",
        conceptIds: ["c.corpus", "c.document", "c.dataset"],
        heading: "A corpus is the text a model learns from",
        body: {
          what: "A corpus is a structured collection of documents, built to show how language is used. A document is one unit of that collection, such as one book, one article, or one review.",
          why: "A change in the corpus changes the model. The video says a garbage corpus leads to a garbage model.",
          how: [
            "Treat one book as one document, and a shelf of 500 books as a corpus.",
            "Treat one review as one document, and a million reviews as a corpus.",
            "Call the collection a dataset when it is organized for one task and carries labels, such as sentiment or named entities."
          ]
        },
        example: {
          title: "Two senses of bank",
          given: "The same spelling bank can mean a river edge or a financial business.",
          steps: [
            "Find the neighboring words of bank in the corpus.",
            "Separate the two senses by those neighbors."
          ],
          result: "The corpus separates the senses. You do not write a separate rule for each sense."
        },
        pitfalls: [
          "Instructor stress: the corpus is the full text. The vocabulary is the set of unique words, and repeats do not increase it."
        ]
      },
      {
        id: "w04-vocabulary",
        conceptIds: ["c.vocabulary", "c.type"],
        heading: "A vocabulary counts each word once",
        body: {
          what: "A vocabulary is the set of unique words in a corpus. A type is one distinct word form, and the vocabulary size is the number of types.",
          why: "Repeats do not add a new type. The lecture compares a vocabulary to the words a person knows, not to how often that person repeats a word.",
          how: [
            "Count each spelling once.",
            "Do not add a type when the same word appears again.",
            "Expect the token count to exceed the word count, because the tokenizer can split one spelling."
          ]
        },
        pitfalls: [
          "Instructor stress: a corpus is the full text, and a vocabulary counts each word once.",
          "The slide sentence NLP is fun and NLP is powerful has 7 words. The slide counts 8 tokens. A token is not always one word.",
          "The instructor says 100 words give about 125 to 135 tokens on average. The instructor uses 150 tokens for 100 words as a safe limit."
        ]
      },
      {
        id: "w04-ttr",
        conceptIds: ["c.type-token-ratio", "c.ex-alice-stats", "c.gutenberg-corpus"],
        heading: "Type-token ratio divides types by tokens",
        body: {
          what: "The type-token ratio is the number of types divided by the number of tokens. A high ratio means varied wording, and a low ratio means repetitive wording.",
          why: "The ratio describes a corpus so you can compare texts. It is not a score for a deployed model.",
          how: [
            "Load Alice from the Gutenberg Corpus in <a href=\"#c.nltk\">NLTK</a>, file carroll-alice.txt.",
            "Lowercase each token and keep alphabetic tokens. The lab does this for analysis, not for modeling.",
            "Divide the type count by the cleaned token count."
          ]
        },
        formula: [
          {
            label: "Type-token ratio",
            latex: "\\mathrm{TTR}=\\frac{\\text{types}}{\\text{tokens}}",
            where: [
              "\\(\\text{types}\\): the number of distinct word forms",
              "\\(\\text{tokens}\\): the number of word occurrences after the same cleanup"
            ]
          }
        ],
        example: {
          title: "Cleaned Alice",
          given: "Raw Alice has 34,110 tokens and 1,703 sentences. The first tokens include brackets, the year 1865, and a split of Alice's.",
          steps: [
            "Lowercase each token and keep alphabetic tokens.",
            "Count the cleaned tokens. The lab gets 27,333.",
            "Count the types with a set. The lab gets 2,569.",
            "Divide 2,569 by 27,333.",
            "Round the quotient to four decimals, as the lab does."
          ],
          result: "The type-token ratio rounds to 0.094. Literary text tends to sit high, but the ratio is a comparison, not an absolute judgment."
        },
        code: {
          lang: "python",
          caption: "Type-token ratio for cleaned Alice (lab L03).",
          source: `words = gutenberg.words('carroll-alice.txt')
words = [w.lower() for w in words if w.isalpha()]
vocab = set(words)
ttr = round(len(vocab) / len(words), 4)`
        },
        visual: {
          widget: "steps",
          title: "Cleanup cuts Alice from 34,110 tokens to 27,333",
          caption: "Alphabetic lowercase tokens from carroll-alice.txt in the lab.",
          alt: "Raw Alice has 34,110 tokens. After lowercase alphabetic cleanup the lab has 27,333 tokens, 2,569 types, and a type-token ratio of 0.094.",
          conceptIds: ["c.type-token-ratio", "c.ex-alice-stats"],
          params: {
            itemsLabel: "Count",
            steps: [
              { label: "Read the raw book", detail: "gutenberg.words returns 34,110 tokens, including punctuation.", items: ["34,110 tokens"], role: "data" },
              { label: "Keep letters", detail: "Lowercase each token and drop tokens that are not letters.", items: ["27,333 tokens"], role: "primary" },
              { label: "Count the types", detail: "A set keeps each word form once.", items: ["2,569 types"], role: "model" },
              { label: "Divide by tokens", detail: "2,569 divided by 27,333 rounds to 0.094 at four decimals.", items: ["TTR 0.094"], role: "good" }
            ]
          }
        },
        pitfalls: [
          "Instructor stress: use the type-token ratio only to compare corpora. The ratio falls as the token count grows. It is not a score for a deployed model.",
          "The video says the divisor is the vocabulary size. That ratio would be 1. The lab divides 2,569 types by 27,333 tokens. That quotient rounds to 0.094."
        ]
      },
      {
        id: "w04-frequency",
        conceptIds: ["c.corpus-statistics", "c.word-frequency", "c.long-tail", "c.ex-custom-stopword"],
        heading: "A few words dominate the counts",
        body: {
          what: "Corpus statistics measure vocabulary size, repetition, and which words dominate. A word frequency distribution counts how often each word occurs.",
          why: "These counts are descriptive analytics, before any model. The same imbalance later affects TF-IDF, embeddings, and language-model behavior.",
          how: [
            "Count each cleaned word with a counter.",
            "Read the head first. A few words are very common, and most words are rare. That shape is a long-tail distribution.",
            "Drop <a href=\"#c.stopwords\">stopwords</a> such as the and of when you want content words. Add a word such as said when that word dominates a genre."
          ]
        },
        example: {
          title: "Alice head, then content words",
          given: "The tokens are the cleaned Alice words from the lab.",
          steps: [
            "Count each word.",
            "Read the top counts. the is 1,642 and and is 872.",
            "Remove stopwords and read the content words."
          ],
          result: "The head is a few function words. After stopword removal the leading content words include said, alice, little, and queen."
        },
        pitfalls: [
          "Instructor stress: these counts are exploratory analysis, like a summary of a table, before you train a model.",
          "Instructor stress: stopword removal is a design choice. You do not have to do it for every corpus. The long-tail shape is an observation, not a rule you impose.",
          "The lab prints most_common(50) under the label Top 10. The call returns 50 words, not 10."
        ]
      },
      {
        id: "w04-zipf",
        conceptIds: ["c.zipfs-law", "c.ex-zipf-alice"],
        heading: "Zipf's law is close, not exact",
        body: {
          what: "Zipf's law says that the frequency of a word is inversely proportional to its rank. The top word appears about twice as often as the second word, and about three times as often as the third.",
          why: "The shape explains why a few words fill most of the token count while rare words fill most of the vocabulary.",
          how: [
            "Sort word counts from largest to smallest.",
            "Compare the second count with half of the first count.",
            "Plot rank against frequency on a log-log scale. An exact law would be a straight line."
          ]
        },
        formula: [
          {
            label: "Zipf's law",
            latex: "f(r)\\propto\\frac{1}{r}",
            where: [
              "\\(r\\): the rank of a word, with 1 for the most frequent word",
              "\\(f(r)\\): the frequency of the word at that rank"
            ]
          }
        ],
        example: {
          title: "Half of the in Alice",
          given: "Cleaned Alice counts from the video.",
          steps: [
            "Take the count of the, which is 1,642.",
            "Divide that count by 2.",
            "Compare 821 with the count of and, which is 872."
          ],
          result: "The second word is close to half the first, not equal. Brown news is also close: of is 2,861 and half of 6,386 is 3,193."
        },
        code: {
          lang: "python",
          caption: "Log-log rank plot for cleaned Alice (live lab).",
          source: `words = [w.lower() for w in words if w.isalpha()]
counts = sorted(Counter(words).values(), reverse=True)
plt.loglog(range(1, len(counts) + 1), counts)`
        },
        visual: {
          widget: "bar",
          title: "The second Alice word is close to half the first",
          caption: "Counts of the and and in cleaned Alice, next to half of 1,642.",
          alt: "the has 1,642, and has 872, and half of 1,642 is 821.",
          conceptIds: ["c.zipfs-law", "c.ex-zipf-alice"],
          params: {
            categories: ["the", "and", "half of the"],
            values: [1642, 872, 821],
            format: "int",
            xLabel: "Count",
            role: "primary"
          }
        },
        pitfalls: [
          "Instructor stress: the match is rough. It holds on large corpora and often fails on a short paragraph. Do not expect an exact factor of two.",
          "After you remove stopwords, Zipf's law does not apply, because the distribution has changed.",
          "The Alice curve on the log-log plot follows the law and is not a perfect straight line."
        ]
      },
      {
        id: "w04-kinds",
        conceptIds: ["c.general-purpose-corpus", "c.domain-specific-corpus", "c.raw-corpus", "c.annotated-corpus", "c.task-specific-corpus"],
        heading: "The kind of corpus limits the model",
        body: {
          what: "A general-purpose corpus aims at broad language. A domain-specific corpus covers one field. A raw corpus is plain text, and an annotated corpus adds labels.",
          why: "A sentiment model trained on movie reviews fails on medical text. A general-purpose corpus is a poor fit for finance, healthcare, or law.",
          how: [
            "Use a raw corpus for language modeling, word embeddings, or topic modeling. Gutenberg books and Wikipedia dumps are raw.",
            "Use an annotated corpus when the task needs labels, such as part-of-speech tags, named entities, or sentiment.",
            "Use a task-specific corpus when the input and the output are fixed, such as IMDB reviews or SQuAD."
          ]
        },
        table: {
          headers: ["Kind", "What it contains"],
          rows: [
            ["General-purpose corpus", "Broad language, such as Brown or Gutenberg"],
            ["Domain-specific corpus", "One field, such as medicine or law"],
            ["Raw corpus", "Plain text with no labels"],
            ["Annotated corpus", "Labels such as tags or sentiment"],
            ["Task-specific corpus", "One input and one output"]
          ]
        },
        pitfalls: [
          "A narrow task limits linguistic diversity. Do not treat a task-specific corpus as a picture of all language."
        ]
      },
      {
        id: "w04-bias",
        conceptIds: ["c.corpus-bias", "c.source-bias", "c.representation-bias", "c.historical-bias", "c.annotation-bias"],
        heading: "The model absorbs the skew in the text",
        body: {
          what: "Corpus bias is a skew that enters a model because people wrote, chose, and labeled the text. The model absorbs the skew and does not invent it.",
          why: "The harm shows up as skewed predictions, stereotypes, and unequal performance across groups.",
          how: [
            "Check the source. News, social media, literature, and academic text each carry a different lens. That lens is source bias.",
            "Check who appears. Representation bias means some groups, dialects, or views appear too often or almost not at all.",
            "Check the date and the labels. Historical bias keeps past norms. Annotation bias is the judgment of the labelers."
          ]
        },
        example: {
          title: "Doctor and nurse",
          given: "A corpus repeats older patterns of jobs and gender.",
          steps: [
            "Train word vectors on that corpus.",
            "Compare the neighbors of doctor and nurse."
          ],
          result: "The vectors can place doctor nearer to man and nurse nearer to woman. The pattern comes from the text, not from the model."
        },
        table: {
          headers: ["Kind", "What is skewed"],
          rows: [
            ["Source bias", "The lens of news, social media, or books"],
            ["Representation bias", "Some groups or dialects are too common or almost absent"],
            ["Historical bias", "Older text keeps past norms"],
            ["Annotation bias", "Labelers apply their own judgment"]
          ]
        },
        pitfalls: [
          "Do not blame the model for a pattern that the training text repeats."
        ]
      },
      {
        id: "w04-brown",
        conceptIds: ["c.brown-corpus", "c.ex-brown-news-fiction"],
        heading: "Brown news and fiction do not match",
        body: {
          what: "The Brown Corpus is a balanced corpus of modern American English across genres. The NLTK copy has 1,161,192 tokens.",
          why: "Token count alone does not show how a genre uses language. News and fiction prefer different content words.",
          how: [
            "Read news with brown.words(categories='news') and fiction with categories='fiction'.",
            "Clean both with the same lowercase alphabetic filter before you compare type-token ratios.",
            "Remove stopwords, then add said when that word dominates the news chart."
          ]
        },
        example: {
          title: "News against fiction",
          given: "News has 100,554 raw tokens and fiction has 68,488.",
          steps: [
            "Lowercase both lists and keep alphabetic tokens.",
            "Divide the type count by the token count for each genre.",
            "Round each quotient to four decimals, as the lab does.",
            "Remove stopwords, then add said to the stopword list."
          ],
          result: "News TTR rounds to 0.1334 and fiction TTR rounds to 0.1426. After said joins the list, the list grows from 198 words to 199, and would replaces said at the top of the news chart."
        },
        code: {
          lang: "python",
          caption: "Type-token ratio for Brown news and fiction (lab L03).",
          source: `def preprocess(words):
    return [w.lower() for w in words if w.isalpha()]

news_clean = preprocess(brown.words(categories='news'))
fiction_clean = preprocess(brown.words(categories='fiction'))
news_ttr = round(len(set(news_clean)) / len(news_clean), 4)
fiction_ttr = round(len(set(fiction_clean)) / len(fiction_clean), 4)`
        },
        visual: {
          widget: "bar",
          title: "Fiction has a slightly higher type-token ratio than news",
          caption: "Type-token ratio after alphabetic cleanup of Brown news and Brown fiction.",
          alt: "News is 0.1334 and fiction is 0.1426.",
          conceptIds: ["c.brown-corpus", "c.ex-brown-news-fiction"],
          params: {
            categories: ["News", "Fiction"],
            values: [0.1334, 0.1426],
            format: "num",
            digits: 4,
            highlight: "Fiction",
            xLabel: "Type-token ratio",
            role: "good"
          }
        },
        pitfalls: [
          "Do not rank genres by raw token count. Fiction has fewer tokens and the higher type-token ratio."
        ]
      },
      {
        id: "w04-language",
        conceptIds: ["c.monolingual-corpus", "c.parallel-corpus", "c.transliteration", "c.back-translation", "c.cross-lingual-nlp"],
        heading: "Translation uses paired sentences",
        body: {
          what: "A monolingual corpus contains text in one language. A parallel corpus pairs the same sentences across two or more languages.",
          why: "A language model for one language uses a monolingual corpus. A translation model must see the source language and the target language, so it uses a parallel corpus.",
          how: [
            "Call two languages bilingual and more than two multilingual.",
            "Build a synthetic parallel corpus with back-translation: translate monolingual text out and back.",
            "Use a parallel corpus for cross-lingual NLP when you compare a pattern that one language has and the other lacks.",
            "Do not call a script change a translation. Transliteration writes the sounds of a word in another script."
          ]
        },
        example: {
          title: "An English line and a Hindi line",
          given: "The lecture pairs an English sentence with the same sentence in Hindi.",
          steps: [
            "Keep both sentences as one aligned pair.",
            "Drop the pair if either side is missing."
          ],
          result: "The pair is a parallel corpus. If you only rewrite the Hindi sounds in Latin letters, that is transliteration, not a translation."
        },
        visual: {
          widget: "compare",
          title: "A translation model uses a parallel corpus",
          caption: "A monolingual corpus and a parallel corpus compared.",
          alt: "A monolingual corpus is one language and supports a model for that language. A parallel corpus pairs the same sentences and supports translation.",
          conceptIds: ["c.monolingual-corpus", "c.parallel-corpus"],
          params: {
            options: ["Monolingual", "Parallel"],
            criteria: [
              { label: "Languages", values: ["One", "Two or more"] },
              { label: "Alignment", values: ["None", "Same sentences paired"] },
              { label: "Typical use", values: ["A model for one language", "Machine translation"], best: 1 },
              { label: "Availability", values: ["High", "Low for many languages"] }
            ],
            scenarios: [
              { label: "One language", choose: 0, why: "A model for one language trains on a monolingual corpus." },
              { label: "Translate", choose: 1, why: "Translation must see the source sentence and the target sentence." }
            ]
          }
        },
        pitfalls: [
          "Instructor stress: a translation model uses a parallel corpus. A monolingual corpus does not supply the target sentence.",
          "Transliteration changes the script. It does not change the meaning, so it is not a translation.",
          "The instructor says the monolingual and parallel contrast is more useful for research than for a typical application."
        ]
      },
      {
        id: "w04-word-cloud",
        conceptIds: ["c.word-cloud"],
        heading: "A word cloud draws frequency as size",
        body: {
          what: "A word cloud draws each word at a size that matches its frequency.",
          why: "The picture shows the head of a frequency distribution without a table of counts.",
          how: [
            "Count the words first.",
            "Draw frequent words large and rare words small.",
            "Read the cloud as a frequency picture, not as a model."
          ]
        },
        example: {
          title: "The lecture demo",
          given: "The live lecture shows one word cloud. The labs in this week do not include the drawing code.",
          steps: [
            "Find the largest word.",
            "Find the small words.",
            "Place the middle words between those sizes."
          ],
          result: "knowledge is the largest word. dope and vision are small, and student and learning sit in between."
        },
        pitfalls: [
          "The instructor says spaCy has a built-in word cloud method. The usual tool is the wordcloud package. spaCy can tokenize the text."
        ]
      }
    ]
  },
  quick: {
    keyIdeas: [
      "A corpus is a collection of documents. A document is one unit of text, such as one book or one review. A dataset is a corpus organized for one task, often with labels.",
      "A vocabulary is the set of unique words. A type is one distinct word form. Repeats do not increase the vocabulary.",
      "The type-token ratio divides the type count by the token count. Corpus statistics and a word frequency distribution describe the text before you train a model.",
      "Zipf's law says frequency falls as rank rises. The top word appears about twice as often as the second word. The match is rough.",
      "A general-purpose corpus aims at broad language, and a domain-specific corpus covers one field. A raw corpus has no labels, and an annotated corpus adds labels. A task-specific corpus has one input and one output.",
      "Corpus bias enters from who wrote, chose, and labeled the text. The model absorbs that skew and does not invent it.",
      "The Gutenberg Corpus and the Brown Corpus are the collections in the labs. News and fiction do not share one type-token ratio.",
      "A monolingual corpus holds one language. A parallel corpus aligns the same sentences across languages."
    ],
    formulas: [
      { label: "Type-token ratio", latex: "\\mathrm{TTR}=\\frac{\\text{types}}{\\text{tokens}}" },
      { label: "Zipf's law", latex: "f(r)\\propto\\frac{1}{r}" }
    ],
    traps: [
      "Do not count a repeated word as a new vocabulary item. A vocabulary counts each type once.",
      "Do not divide the type-token ratio by the vocabulary size. Divide the type count by the token count. Cleaned Alice is 2,569 divided by 27,333, which rounds to 0.094.",
      "Do not treat the type-token ratio as a score for a deployed model. Use it only to compare corpora.",
      "Do not expect Zipf's law to give an exact factor of two. Do not apply the law after you remove stopwords.",
      "Do not treat transliteration as translation. Transliteration changes the script, not the meaning.",
      "Do not train on one field and expect the model to work on another. A movie-review sentiment model fails on medical text."
    ],
    recall: [
      { q: "What is a vocabulary?", a: "A vocabulary is the set of unique words. Repeats do not increase it." },
      { q: "How do you compute the type-token ratio?", a: "Divide the number of types by the number of tokens. Cleaned Alice is 2,569 divided by 27,333, which rounds to 0.094." },
      { q: "What does Zipf's law say?", a: "The frequency of a word is inversely proportional to its rank. The top word appears about twice as often as the second word." },
      { q: "Which corpus does a translation model use?", a: "A parallel corpus. It pairs the same sentences in the source language and the target language." },
      { q: "Why does the type-token ratio fall on a long text?", a: "The token count grows faster than the type count, so the ratio falls. Use it to compare corpora, not as a model score." }
    ]
  }
};
