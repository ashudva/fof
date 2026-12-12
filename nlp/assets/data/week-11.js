window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-11"] = {
  week: 11,
  title: "Topic Modelling",
  module: "Applications and LLMs",
  overview: "Topic modelling finds themes in a collection when nobody has labeled the documents. This week covers Latent Dirichlet Allocation, BERTopic, latent semantic analysis, and GSDMM. Each model answers a different text length and a different need for a topic count.",
  bigIdea: "A topic is a set of words that occur together, and the right model depends on whether a document holds one theme or a mixture.",
  detailed: {
    sections: [
      {
        id: "w11-what",
        conceptIds: ["c.topic-modelling", "c.topic", "c.classification-vs-topics", "c.short-text", "c.text-classification"],
        heading: "Topics are discovered, not assigned",
        body: {
          what: "Topic modelling is unsupervised. A topic is a set of words that co-occur, each with a probability. No one supplies the label.",
          why: "You use topics to cluster documents, explore a corpus, track a trend, retrieve text, or recommend an item.",
          how: [
            "Treat <a href=\"#c.text-classification\">text classification</a> as the supervised case with known labels, such as spam or ham.",
            "Treat topic modelling as discovery. The instructor calls it clustering.",
            "Do not train on the 20 Newsgroups labels. They only told the instructor to request 20 topics.",
            "Call text short text when it has fewer than about 50 words, such as a tweet, a caption, or a product review.",
            "Expect LDA to be weak on short text. GSDMM is the short-text model in this week."
          ]
        },
        example: {
          title: "Three themes in one travel corpus",
          given: "A set of travel reviews mixes places, services, and opinions.",
          steps: [
            "A tourism topic can hold monuments and hiking.",
            "A facilities topic can hold hotels and transport.",
            "A feedback topic can hold great and bad."
          ],
          result: "The model returns word groups. You name them for a reader. The raw topic id is not the deliverable."
        },
        pitfalls: [
          "Instructor stress: topic modelling is clustering. It is not classification.",
          "A short text has too few word pairs for a stable LDA topic. Do not force LDA onto tweets."
        ]
      },
      {
        id: "w11-lda",
        conceptIds: ["c.lda", "c.topic-proportions", "c.lda-assumptions", "c.lda-limits", "c.num-topics", "c.topic-labeling", "c.ex-lda-docs"],
        heading: "LDA writes a document as a mixture",
        body: {
          what: "Latent Dirichlet Allocation is a probability model. Topic proportions say how much of each topic sits in one document, and each topic is a distribution over words.",
          why: "LDA is the baseline in this week. It is not a transformer and it does not use attention.",
          how: [
            "Lowercase the text, split it into tokens, and drop English stop words.",
            "Build a Dictionary and a bag-of-words corpus with doc2bow.",
            "Set num_topics yourself. The toy lab uses 3, random_state 42, and 10 passes.",
            "Read the four LDA assumptions: word order does not matter, topics are shared, a document is a mixture, and words are independent given the topic.",
            "Name each topic from its top words before you show the result to a client.",
            "Expect weak results on short text, on word order, and when the number of topics is a poor guess."
          ]
        },
        formula: [
          {
            label: "Topic shares",
            latex: "\\sum_k \\theta_{d,k} = 1",
            where: [
              "\\(\\theta_{d,k}\\): the share of topic \\(k\\) in document \\(d\\)",
              "The shares in one document add to 1, as in 70 percent technology and 30 percent healthcare."
            ]
          }
        ],
        example: {
          title: "Three topics on nine short lines",
          given: "The LDA lab fits num_topics = 3 on nine sentences and prints five words per topic.",
          steps: [
            "Topic 0 words start with learning, datasets, require, models, and deep.",
            "Topic 1 words start with reacted, markets, inflation, news, and stock. Topic 2 words start with football.",
            "Document 0 is Machine learning is transforming healthcare. Topic 1 is about 0.861, and those words are markets.",
            "Document 2 is Hospitals are adopting AI for diagnostics. Topic 2 is about 0.865, and those words are football.",
            "Document 1, the deep-learning line, has topic 0 at about 0.904. Those words match."
          ],
          result: "The topic id is not the human theme. Name the topic from the top words."
        },
        code: {
          lang: "python",
          caption: "LDA fit from the topic-modelling lab. The bag of words is a count vector.",
          source: `dictionary = Dictionary(processed_docs)
corpus = [dictionary.doc2bow(doc) for doc in processed_docs]
lda = LdaModel(
    corpus=corpus, id2word=dictionary,
    num_topics=3, random_state=42, passes=10)`
        },
        pitfalls: [
          "The video calls the bag-of-words matrix a word embedding. It is a count vector.",
          "Instructor stress: LDA is a probability model. It is not a transformer.",
          "Instructor stress: you set the number of topics. Change num_topics and the groups change.",
          "LDA does not use word order. A <a href=\"#c.bag-of-words\">bag of words</a> drops it on purpose."
        ]
      },
      {
        id: "w11-bertopic",
        conceptIds: ["c.bertopic", "c.document-embedding", "c.umap", "c.hdbscan", "c.c-tf-idf", "c.mmr", "c.min-topic-size", "c.outlier-topic", "c.ex-bertopic-docs"],
        heading: "BERTopic clusters embeddings",
        body: {
          what: "BERTopic embeds documents, clusters them, and names each cluster with c-TF-IDF. It does not model a word distribution the way LDA does, and it does not ask you for a topic count.",
          why: "Embeddings group sentences by meaning, so a short line can still join a theme. LDA needs word co-occurrence that a short line does not have.",
          how: [
            "Set the embedding model to sentence-transformers/all-MiniLM-L6-v2. The lab needs HF_TOKEN.",
            "Reduce dimensions with UMAP. The video compares that step with PCA.",
            "Cluster with HDBSCAN. The video also names <a href=\"#c.cosine-similarity\">cosine similarity</a> at this step.",
            "Weight the cluster words with c-TF-IDF. The c means the cluster, not the corpus.",
            "Set min_topic_size to 2 so a theme that appears once is dropped.",
            "Read topic -1 as the outlier topic, which is noise.",
            "Use MMR only when you want a more diverse word list. Smaller labs omit it."
          ]
        },
        example: {
          title: "The same nine lines, grouped by meaning",
          given: "BERTopic(min_topic_size=2) fits the nine LDA sentences.",
          steps: [
            "Topic 0 holds the three learning and health lines.",
            "Topic 1 holds the three finance lines.",
            "Topic 2 holds the three football lines.",
            "get_topic(0) starts near 0.271 for learning, then transforming, large, models, require, and deep."
          ],
          result: "A student split hospitals from machine learning and guessed four topics. The instructor says topic size is the sentence count. Zoom the plot before you call two topics the same."
        },
        code: {
          lang: "python",
          caption: "BERTopic fit from the lab. min_topic_size 2 drops a one-document theme.",
          source: `topic_model = BERTopic(min_topic_size=2)
topics, probs = topic_model.fit_transform(documents)`
        },
        visual: {
          widget: "steps",
          title: "BERTopic names a cluster after it groups the documents",
          caption: "The high-level BERTopic path from the lecture.",
          alt: "Documents are embedded, reduced with UMAP, clustered with HDBSCAN, and named with c-TF-IDF. MMR is optional.",
          conceptIds: ["c.bertopic", "c.document-embedding", "c.umap", "c.hdbscan", "c.c-tf-idf"],
          params: {
            itemsLabel: "Step",
            steps: [
              { label: "Embed documents", detail: "Turn each document into a vector.", role: "data" },
              { label: "Reduce with UMAP", detail: "Compress the vectors before clustering.", role: "model" },
              { label: "Cluster with HDBSCAN", detail: "Group nearby documents. No topic count.", role: "primary" },
              { label: "Weight with c-TF-IDF", detail: "Score words inside each cluster.", role: "good" },
              { label: "Optional MMR", detail: "Diversify the word list.", role: "context" }
            ]
          }
        },
        pitfalls: [
          "Instructor stress: min_topic_size of 2 drops a theme that appears in only one document.",
          "Instructor stress: rename the topic ids before a client sees them.",
          "Topic -1 is noise. Do not present it as a theme.",
          "c-TF-IDF is <a href=\"#c.tf-idf\">TF-IDF</a> on a cluster. It is not a new embedding."
        ]
      },
      {
        id: "w11-lsa",
        conceptIds: ["c.lsa", "c.truncated-svd", "c.lda-vs-lsa", "c.topic-coherence"],
        heading: "LSA factors a TF-IDF matrix",
        body: {
          what: "Latent semantic analysis builds a TF-IDF matrix and compresses it with Truncated SVD. LDA versus LSA is the interview contrast between a probability model and a linear-algebra model.",
          why: "LSA is a fast check or a dimension reduction. It is less interpretable than LDA, and the lecture says LDA has higher topic coherence on a large collection.",
          how: [
            "Vectorize with English stop words, max_features 1000, max_df 0.5, and smooth_idf True.",
            "On 20 Newsgroups the matrix shape is 11314 by 1000. Rows are documents. Columns are the vocabulary.",
            "Fit TruncatedSVD with n_components 20, the randomized algorithm, n_iter 100, and random_state 32.",
            "Use LSA for a quick test on a small set.",
            "Use LDA first when you need interpretable topics on a large collection.",
            "Retrain LSA when a new document arrives. LDA can score an unseen document."
          ]
        },
        example: {
          title: "What changes between the two models",
          given: "The lecture compares the two models as an interview question. Neither is always better.",
          steps: [
            "LSA maps a word toward one point, so it is weak on polysemy. LDA can place one word in several topics.",
            "LSA must be retrained for a new document. LDA scores an unseen document.",
            "LDA scales to a large collection. LSA is the faster check on a small set."
          ],
          result: "The lab does not print a numeric coherence score. The lecture only says LDA coherence is higher."
        },
        code: {
          lang: "python",
          caption: "TF-IDF and Truncated SVD from the LSA lab.",
          source: `vectorizer = TfidfVectorizer(
    stop_words="english", max_features=1000,
    max_df=0.5, smooth_idf=True)
tfidf = vectorizer.fit_transform(documents)
svd = TruncatedSVD(
    n_components=20, algorithm="randomized",
    n_iter=100, random_state=32)
lsa = svd.fit_transform(tfidf)`
        },
        visual: {
          widget: "compare",
          title: "Use LSA for a fast check and LDA for a large collection",
          caption: "The lecture contrast between linear algebra and a probability model.",
          alt: "LSA factors a TF-IDF matrix and needs a full retrain. LDA scores an unseen document and can put one word in several topics.",
          conceptIds: ["c.lda-vs-lsa", "c.lsa", "c.lda"],
          params: {
            options: ["LSA", "LDA"],
            criteria: [
              { label: "Method", values: ["Linear algebra", "Probability"] },
              { label: "New document", values: ["Full retrain", "Score unseen text"] },
              { label: "One word", values: ["One point", "Several topics"] },
              { label: "Best use", values: ["A fast check", "A large collection"], best: 1 }
            ],
            scenarios: [
              { label: "Quick test", choose: 0, why: "LSA is the faster check on a small set." },
              { label: "News archive", choose: 1, why: "LDA gives interpretable topics and can score a new document." }
            ]
          }
        },
        pitfalls: [
          "Instructor stress: for a large interpretable set, start with LDA. Use LSA when you need a fast check.",
          "LSA is weak on <a href=\"#c.polysemy\">polysemy</a> because one word moves toward one point.",
          "Do not treat a higher coherence claim as a number. The lab does not print a coherence score."
        ]
      },
      {
        id: "w11-gsdmm",
        conceptIds: ["c.gsdmm", "c.single-topic-document", "c.movie-group-process", "c.gsdmm-hyperparameters", "c.ex-gsdmm-counts"],
        heading: "GSDMM gives short text one topic",
        body: {
          what: "GSDMM is Gibbs Sampling Dirichlet Multinomial Mixture. One topic per document is the rule, unlike the LDA mixture. The lab class is MovieGroupProcess.",
          why: "A tweet does not have room for a stable mixture. One topic per document matches that limit.",
          how: [
            "Clean the text: lowercase, NFKD to ASCII, keep letters and digits, drop stop words, and stem with the Porter stemmer.",
            "Build MovieGroupProcess with K 15, alpha 0.1, beta 1, and n_iters 30.",
            "Pass n_terms, the vocabulary size, to fit.",
            "Know which argument is K. Do not memorize the rest of the syntax.",
            "Treat alpha and beta as experimental. Raise n_iters until the clusters settle.",
            "Label a document Other when its topic probability is below 0.3."
          ]
        },
        example: {
          title: "Tweet cluster sizes from the lab",
          given: "The file is tweets from 7 November 2020 to 7 January 2021. After the null filter, 932 rows remain and the table has 6 columns.",
          steps: [
            "The lab cluster counts are 247, 0, 0, 0, 0, 61, 574, 3, 0, 19, 5, 0, 0, 0, 23.",
            "Index 6 holds 574 documents. Index 0 holds 247.",
            "The next sizes are index 5 with 61, index 14 with 23, and index 9 with 19.",
            "The stemmer maps unfairly to unfairli."
          ],
          result: "Empty clusters are normal at K 15. The video sizes are a different run."
        },
        code: {
          lang: "python",
          caption: "GSDMM fit from the lab. beta is 1.",
          source: `from gsdmm.gsdmm import MovieGroupProcess
mgp = MovieGroupProcess(K=15, alpha=0.1, beta=1, n_iters=30)
y = mgp.fit(docs, n_terms)`
        },
        visual: {
          widget: "bar",
          title: "One cluster holds 574 of the 932 tweets",
          caption: "The five largest cluster counts from the saved GSDMM lab.",
          alt: "Index 6 has 574 tweets, index 0 has 247, index 5 has 61, index 14 has 23, and index 9 has 19.",
          conceptIds: ["c.gsdmm", "c.ex-gsdmm-counts"],
          params: {
            categories: ["Idx 6", "Idx 0", "Idx 5", "Idx 14", "Idx 9"],
            values: [574, 247, 61, 23, 19],
            highlight: "Idx 6",
            format: "int",
            xLabel: "Tweets",
            role: "primary"
          }
        },
        pitfalls: [
          "The video says beta is 0.1 and that index 4 has 630 documents. The lab uses beta 1. Index 6 has 574 documents and index 0 has 247.",
          "Instructor stress: use GSDMM for short text. Use LDA as the general model.",
          "GSDMM assigns one topic per document. Do not read its output as an LDA mixture."
        ]
      },
      {
        id: "w11-after",
        conceptIds: ["c.latent-class-analysis", "c.model-persistence", "c.mean-vs-average"],
        heading: "Save the model and name the mean",
        body: {
          what: "Latent class analysis is a related mixture idea with no Python library in this lecture. Model persistence means you save a trained classical model and load it later for prediction.",
          why: "A topic model is useful only after you can run it again on new text. The mean versus average note closes a question from the F1 lecture.",
          how: [
            "Know that latent class analysis is not one of the four models to implement. The lecture says it is done in R.",
            "Save a classical model, for example with pickle, and store versions of the file.",
            "For a large language model, version the prompt instead of the weights.",
            "Use the same formula for a sample mean and a population mean. The usual names are those two, not mean versus average."
          ]
        },
        pitfalls: [
          "The instructor says the mean is the formula on a sample and the average is the formula on a population. The usual names are sample mean and population mean. Both use the same formula.",
          "Instructor stress: the four models to know are LDA, LSA, BERTopic, and GSDMM. A new model still uses the same idea of a topic.",
          "Do not store an API prompt as an afterthought. Version it the way you version a saved model file."
        ]
      }
    ]
  },
  quick: {
    keyIdeas: [
      "Topic modelling discovers themes with no labels. A topic is words that co-occur. Classification versus topic modelling is supervised labels against unsupervised clustering.",
      "Latent Dirichlet Allocation writes topic proportions for each document. LDA assumptions drop word order, share topics across documents, mix topics in a document, and treat words as independent given the topic. LDA limits include short text and a bad topic count.",
      "The number of topics is manual for LDA and for latent semantic analysis. Topic labeling means you name the top words for a client. BERTopic does not need that count.",
      "BERTopic embeds documents, clusters them, and scores words with c-TF-IDF. Minimum topic size of 2 drops a one-off theme.",
      "Latent semantic analysis compresses TF-IDF with Truncated SVD. LDA versus LSA is probability and interpretability against a fast linear check.",
      "GSDMM gives one topic per document and fits short text. The lab uses MovieGroupProcess with K 15, alpha 0.1, beta 1, and 30 iterations."
    ],
    formulas: [
      { label: "Topic shares", latex: "\\sum_k \\theta_{d,k} = 1" }
    ],
    traps: [
      "The bag-of-words matrix in the LDA lab is a count vector. It is not a word embedding.",
      "Topic -1 in BERTopic is noise. Do not present it as a theme.",
      "LSA must be retrained for a new document. LDA can score an unseen document.",
      "The GSDMM lab uses beta 1. The video says beta 0.1, and its cluster sizes are a different run.",
      "Sample mean and population mean share one formula. Do not say that average is the population version of the mean."
    ],
    recall: [
      { q: "What is a topic in this week?", a: "A set of words that occur together, each with a probability. You name the set for a reader." },
      { q: "Which model does not ask you for a topic count?", a: "BERTopic. LDA, LSA, and GSDMM take a count." },
      { q: "When do you choose GSDMM over LDA?", a: "For short text, fewer than about 50 words, when one document should get one topic." },
      { q: "What does c-TF-IDF score?", a: "Words inside a cluster. The c means the cluster." },
      { q: "Which GSDMM index holds 574 tweets in the lab?", a: "Index 6. Index 0 holds 247. The lab sets beta to 1." }
    ]
  }
};
