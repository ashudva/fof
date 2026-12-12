window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-06"] = {
  week: 6,
  title: "Word Embeddings",
  module: "Text representation",
  overview: "Sparse counts cannot show that car and automobile share a meaning. This week maps each word to a short vector so that words in similar contexts land near each other. You then score those vectors with cosine similarity and use the scores to search.",
  bigIdea: "A word embedding places words that share a context near each other, and cosine similarity reads that closeness.",
  detailed: {
    sections: [
      {
        id: "w06-word-embedding",
        conceptIds: ["c.word-embedding", "c.distributional-hypothesis"],
        heading: "Dense vectors keep shared meaning",
        body: {
          what: "A word embedding is a short vector of real numbers for one word. The distributional hypothesis says that words in similar contexts get similar vectors.",
          why: "Car and automobile share a meaning, but a sparse row treats them as unrelated columns. A <a href=\"#c.one-hot-encoding\">one-hot encoding</a> marks presence with 1, a <a href=\"#c.bag-of-words\">bag of words</a> stores counts, and <a href=\"#c.tf-idf\">TF-IDF</a> lowers the weight of words that appear in many documents.",
          how: [
            "Put words that share a context near each other.",
            "Give each word type one vector. A <a href=\"#c.vocabulary\">vocabulary</a> is the set of word types.",
            "Use a negative number when a property is absent."
          ]
        },
        example: {
          title: "A short vector can be negative",
          given: "A sparse row for one word has about 10,000 zeros and one 1.",
          steps: [
            "Replace that row with a short vector of real numbers.",
            "Use values such as 0.2, 0.5, and -0.5, as in the intro."
          ],
          result: "The vector is short, and it can be negative. The long video also draws 0.1, 0.33, -0.4, and 0.1, and says those digits are made up."
        },
        pitfalls: [
          "The intro gives a typical size of 50 to 300 values. The labs and the long video use other sizes."
        ]
      },
      {
        id: "w06-word2vec",
        conceptIds: ["c.word2vec", "c.gensim", "c.ex-word2vec-train"],
        heading: "Word2Vec stores vectors as hidden weights",
        body: {
          what: "Word2Vec trains a shallow network, and the hidden-layer weights are the word vectors. Gensim is the library that trains and loads those vectors.",
          why: "The task is to learn the vectors from text. A shallow network is enough, because the goal is the weight table.",
          how: [
            "Lowercase each sentence and split it on spaces.",
            "Call Word2Vec with vector_size 50, window 3, min_count 1, and workers 4.",
            "Read window 3 as three tokens on each side of the target.",
            "Set min_count to 1, so a word that appears once stays in the model.",
            "Leave the sg argument unset. Gensim then trains CBOW."
          ]
        },
        example: {
          title: "Neighbors of machine on six sentences",
          given: "The lab uses six sentences. They are I love Machine Learning, I love Artificial Intelligence, Machine Learning is Amazing, and Artificial Intelligence is powerful. The other two are The Cat is on the Mat and The dog is on the rug.",
          steps: [
            "Lowercase the six sentences and split them on spaces.",
            "Train with vector size 50, window 3, min count 1, and 4 workers.",
            "Ask for the three nearest words to machine."
          ],
          result: "One run returns learning at 0.1834, dog at 0.1694, and love at 0.1125. A later run can change the digits, and dog and love do not fit this tiny mixed corpus."
        },
        code: {
          lang: "python",
          caption: "Train Word2Vec on the six lab sentences (lab L02).",
          source: `preprocessed_sentences = []
for sent in sentences:
    preprocessed_sentences.append(sent.lower().split())
model = Word2Vec(
    preprocessed_sentences,
    vector_size=50,
    window=3,
    min_count=1,
    workers=4,
)
similar = model.wv.most_similar('machine', topn=3)`
        },
        pitfalls: [
          "Instructor stress: the workers argument is the number of CPU threads. It does not change the meaning of the vectors."
        ]
      },
      {
        id: "w06-cbow-skip-gram",
        conceptIds: ["c.cbow", "c.skip-gram", "c.ex-cat-window"],
        heading: "CBOW and skip-gram swap the window",
        body: {
          what: "CBOW predicts the target word from the context words. Skip-gram predicts the context words from the target word.",
          why: "The two tasks build different pairs from one window, and the hidden weights of both tasks are the embeddings. An <a href=\"#c.n-gram\">n-gram</a> keeps a short sequence as a count, and this window uses that local span to learn a dense vector.",
          how: [
            "Take the video sentence The cat sat on mat.",
            "Choose sat as the target.",
            "Feed The, cat, on, and mat to CBOW so that it predicts sat.",
            "Feed sat to skip-gram so that it predicts The, cat, on, and mat."
          ]
        },
        example: {
          title: "The cat sat on mat",
          given: "The video sentence is The cat sat on mat, and the target word is sat.",
          steps: [
            "List the context words The, cat, on, and mat.",
            "Train CBOW to predict sat from those four words.",
            "Train skip-gram to predict those four words from sat."
          ],
          result: "Both tasks use one window. They swap which side is the input."
        },
        table: {
          headers: ["Task", "CBOW", "Skip-gram"],
          rows: [
            ["Input", "Context words", "Target word"],
            ["Output", "Target word", "Context words"],
            ["Cat sentence", "Predict sat", "Predict the context"]
          ]
        },
        visual: {
          widget: "steps",
          title: "CBOW fills the blank from the words around it",
          caption: "Training pair from the sentence The cat sat on mat.",
          alt: "The target is sat. The context words are The, cat, on, and mat.",
          conceptIds: ["c.cbow", "c.ex-cat-window"],
          params: {
            itemsLabel: "Words",
            steps: [
              { label: "Read the sentence", detail: "The video uses The cat sat on mat.", items: ["The", "cat", "sat", "on", "mat"], role: "data" },
              { label: "Choose the target", detail: "The blank is the target word sat.", items: ["sat"], role: "model" },
              { label: "Take the context", detail: "CBOW reads the other words in the window.", items: ["The", "cat", "on", "mat"], role: "primary" },
              { label: "Predict the target", detail: "The network predicts sat, and the hidden weights become the word vectors.", items: ["sat"], role: "good" }
            ]
          }
        },
        pitfalls: [
          "Do not swap the two tasks. CBOW reads the context and writes the target.",
          "The lab does not set sg, so that Word2Vec run is CBOW."
        ]
      },
      {
        id: "w06-glove",
        conceptIds: ["c.glove", "c.pretrained-embedding", "c.ex-glove-similarity"],
        heading: "GloVe factors counts from the whole corpus",
        body: {
          what: "GloVe is Global Vectors for Word Representation. It factors a co-occurrence matrix for the whole corpus, while Word2Vec uses a local window.",
          why: "Ice occurs often with solid and rarely with steam, and that ratio carries a thermodynamics relation. A <a href=\"#c.corpus\">corpus</a> is the text collection that gives those pair counts.",
          how: [
            "Download a pretrained embedding, because the labs do not build the matrix.",
            "Load glove-twitter-25 for the similarity lab. The file is 104.8 MB and has 25 dimensions.",
            "Load glove-wiki-gigaword-100 for the search lab. The file is 128.1 MB, and the video suggests that table first."
          ]
        },
        example: {
          title: "King with queen, and king with car",
          given: "The model is glove-twitter-25.",
          steps: [
            "Call similarity for king and queen.",
            "Call similarity for king and car."
          ],
          result: "King and queen score 0.9202422. King and car score 0.6679351. The video rounds these to 92 percent and to 66 or 67 percent."
        },
        code: {
          lang: "python",
          caption: "Load glove-twitter-25 and score two word pairs (lab L03).",
          source: `import gensim.downloader as api
glove_model = api.load("glove-twitter-25")
glove_model.similarity('king', 'queen')
glove_model.similarity('king', 'car')`
        },
        pitfalls: [
          "The similarity lab and the plot lab use glove-twitter-25. The search lab uses glove-wiki-gigaword-100. Do not mix the two tables."
        ]
      },
      {
        id: "w06-analogy",
        conceptIds: ["c.vector-analogy", "c.relationship-vector", "c.ex-glove-analogy", "c.ex-property-arithmetic"],
        heading: "Vector arithmetic tests a relation",
        body: {
          what: "A vector analogy adds and subtracts word vectors to test a relation. A relationship vector is the difference of two word vectors, such as man to woman or India to Delhi.",
          why: "If the gender step from man to woman matches the step from king to queen, then king minus man plus woman lands near queen. The same offset gives Delhi minus India plus Russia near Moscow.",
          how: [
            "Subtract the man vector from the king vector.",
            "Add the woman vector.",
            "Find the nearest word to that sum.",
            "Skip the input words."
          ]
        },
        formula: [
          {
            label: "King analogy",
            latex: "\\mathbf{king}-\\mathbf{man}+\\mathbf{woman}\\approx\\mathbf{queen}",
            where: ["\\(\\mathbf{king}\\), \\(\\mathbf{man}\\), \\(\\mathbf{woman}\\), and \\(\\mathbf{queen}\\): word vectors"]
          }
        ],
        example: {
          title: "Eight hand-built numbers",
          given: "The table gives the four written vectors from the long video.",
          steps: [
            "Subtract the man vector from the king vector, one component at a time.",
            "Add the woman vector to that difference.",
            "Compare the sum with the queen vector."
          ],
          result: "The sum is 1, 1, 0, 1, 0.1, 0, 0, 0. Queen matches every component except the fifth, which is 0.1 against 0."
        },
        code: {
          lang: "python",
          caption: "Saved analogy call from lab L03.",
          source: `# King - Man + Woman = ?
result = glove_model.most_similar(
    positive=['woman', 'man'],
    negative=['king'],
    topn=1,
)
print(result[0][0])`
        },
        table: {
          headers: ["Word", "Written vector"],
          rows: [
            ["king", "1, 1, 0, 0, 1, 0, 0, 0"],
            ["man", "0.1, 0.2, 0, 0, 0.9, 0, 0, 0"],
            ["woman", "0.1, 0.2, 0, 1, 0, 0, 0, 0"],
            ["queen", "1, 1, 0, 1, 0, 0, 0, 0"]
          ]
        },
        pitfalls: [
          "Instructor stress: read the positive list and the negative list before you trust the comment.",
          "The saved call uses positive woman and man and negative king. That sum is woman plus man minus king, and the printed word is problem.",
          "The classic order is positive king and woman, and negative man.",
          "The instructor says that this lookup does not use cosine. The sum is arithmetic. Gensim most_similar then ranks the candidates by cosine similarity."
        ]
      },
      {
        id: "w06-static-contextual",
        conceptIds: ["c.static-embedding", "c.contextual-embedding", "c.ex-dish", "c.ex-cuisine", "c.ex-dimension-claims"],
        heading: "Static vectors cannot change sense",
        body: {
          what: "A static embedding gives one fixed vector to each word type. Word2Vec and GloVe are static. A contextual embedding builds the vector from the surrounding words. BERT and GPT embedding models do this.",
          why: "The word dish can mean food or a plate, and one static vector cannot choose. A contextual vector can move as the sentence adds rice, Indian food, spices, and meat.",
          how: [
            "Give each word type one vector if the model is static.",
            "Build a new vector from the word and its sentence if the model is contextual.",
            "Use a static table when each word has one sense.",
            "Use a contextual model when one word has two senses."
          ]
        },
        example: {
          title: "Dish narrows to biryani",
          given: "The word dish is ambiguous. Utkarsh eats Indian food, and Don Corleone eats Italian food.",
          steps: [
            "Start from dish, which also matches pasta, pizza, burger, fries, and roast chicken.",
            "Add rice dish and drop pasta, pizza, burger, fries, and roast chicken.",
            "Keep risotto, biryani, and kheer.",
            "Add Indian rice dish and drop risotto.",
            "Add spices and meat and keep biryani.",
            "On the sweet path, keep kheer."
          ],
          result: "The dish path ends at biryani. Dinner at Don Corleone's home ranks Italian first, Indian second, and Brazilian near zero. A static vector can miss that last step."
        },
        visual: {
          widget: "compare",
          title: "A static vector cannot choose the sense of dish",
          caption: "Static embeddings and contextual embeddings compared.",
          alt: "Word2Vec and GloVe keep one vector for dish. A contextual embedding moves the vector as the sentence adds rice, Indian food, and meat, and the path ends at biryani.",
          conceptIds: ["c.static-embedding", "c.contextual-embedding", "c.ex-dish"],
          params: {
            options: ["Static", "Contextual"],
            criteria: [
              { label: "Vector", values: ["One per word type", "New vector per sentence"] },
              { label: "Models", values: ["Word2Vec and GloVe", "BERT and GPT"] },
              { label: "The word dish", values: ["One sense only", "Path ends at biryani"], best: 1 },
              { label: "Best use", values: ["A reusable table", "A word with two senses"] }
            ],
            scenarios: [
              { label: "One sense", choose: 0, why: "A static table is enough when each word has one sense." },
              { label: "The word dish", choose: 1, why: "The vector must move as the sentence adds rice, Indian food, and meat." }
            ]
          }
        },
        pitfalls: [
          "Instructor stress: you do not pick the dimension, because the model ships with one. The lecture uses 384 as an example.",
          "More dimensions can hold more detail, but the gain drops. Test accuracy, latency, and cost. Some RAG apps work better with a smaller model.",
          "The long video says GloVe has about 100 to 300 dimensions and Word2Vec has 300 to 500. The labs train Word2Vec at 50 and load glove-twitter-25.",
          "The video says a large GPT embedding has 3,024 dimensions. text-embedding-3-large has 3,072. A small GPT embedding of 1,536 matches text-embedding-ada-002 and text-embedding-3-small."
        ]
      },
      {
        id: "w06-plot",
        conceptIds: ["c.embedding-plot", "c.ex-pca-clusters"],
        heading: "PCA shows three word groups",
        body: {
          what: "An embedding plot draws word vectors in two dimensions so that you can see clusters. The lab uses PCA with two components on glove-twitter-25.",
          why: "Nine words are easier to judge by eye than as rows of 25 numbers.",
          how: [
            "Take king, queen, man, woman, apple, orange, fruit, car, and bus.",
            "Skip a word that is not in the model.",
            "Fit PCA with n_components 2, and transform the vectors."
          ]
        },
        example: {
          title: "Three clusters, no printed coordinates",
          given: "The nine words above come from glove-twitter-25.",
          steps: [
            "Project each vector to two axes.",
            "Look for words that sit together."
          ],
          result: "Fruit, orange, and apple sit together. King, queen, woman, and man sit together. Car and bus sit together. The lab does not print the coordinates."
        },
        code: {
          lang: "python",
          caption: "Reduce glove-twitter-25 vectors to two axes (lab L04).",
          source: `word_list = [
    'king', 'queen', 'man', 'woman',
    'apple', 'orange', 'fruit', 'car', 'bus',
]
vectors = [
    glove_model[w]
    for w in word_list
    if w in glove_model
]
pca = PCA(n_components=2)
vectors_2d = pca.fit_transform(np.array(vectors))`
        },
        visual: {
          widget: "scatter",
          title: "Related words form three groups in the plane",
          caption: "Illustrative positions for the three groups in the video, because the lab figure has no printed coordinates.",
          alt: "King, queen, man, and woman sit together, and apple, orange, and fruit sit together. Car and bus sit apart from both groups.",
          conceptIds: ["c.embedding-plot", "c.ex-pca-clusters"],
          params: {
            hideTicks: true,
            fit: false,
            xLabel: "Dimension 1",
            yLabel: "Dimension 2",
            points: [
              { x: 0.0, y: 4.2, label: "king", role: "primary" },
              { x: 1.8, y: 3.0, label: "queen", role: "primary" },
              { x: 3.4, y: 4.4, label: "man", role: "primary" },
              { x: 4.8, y: 2.8, label: "woman", role: "primary" },
              { x: -4.6, y: 2.4, label: "apple", role: "data" },
              { x: -3.0, y: 1.0, label: "orange", role: "data" },
              { x: -4.8, y: 0.0, label: "fruit", role: "data" },
              { x: -0.8, y: -3.4, label: "car", role: "context" },
              { x: 1.6, y: -4.4, label: "bus", role: "context" }
            ]
          }
        },
        pitfalls: [
          "The coordinates in the figure are illustrative. The lab figure has no printed coordinates."
        ]
      },
      {
        id: "w06-cosine",
        conceptIds: ["c.cosine-similarity"],
        heading: "Cosine reads the angle",
        body: {
          what: "Cosine similarity is the cosine of the angle between two vectors.",
          why: "Euclidean distance misleads when the dimension count is high, because document length changes the distance. The lecture names 300, 200, 150, and 1,000 dimensions, and the live lab says about 300.",
          how: [
            "Do not expect a longer vector to raise the cosine. The formula divides by both lengths.",
            "Score 1 when the vectors point the same way.",
            "Score 0 when the angle is 90 degrees.",
            "Score -1 when the vectors point opposite ways. The lab calls -1 an antonym.",
            "Keep count vectors and TF-IDF vectors in the range 0 to 1, because those values are non-negative.",
            "Let a dense embedding reach -1, because its components can be negative."
          ]
        },
        formula: [
          {
            label: "Cosine similarity",
            latex: "\\cos\\theta=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\lVert\\mathbf{a}\\rVert\\,\\lVert\\mathbf{b}\\rVert}",
            where: [
              "\\(\\mathbf{a}\\) and \\(\\mathbf{b}\\): the two vectors",
              "\\(\\theta\\): the angle between the vectors",
              "\\(\\lVert\\mathbf{a}\\rVert\\): the length of \\(\\mathbf{a}\\)"
            ]
          }
        ],
        example: {
          title: "Why sine fails the interview question",
          given: "Two vectors meet at 0 degrees, 90 degrees, or 180 degrees.",
          steps: [
            "Evaluate cosine at those three angles.",
            "Evaluate sine at 0 degrees and at 180 degrees."
          ],
          result: "Cosine is 1, 0, and -1. Sine is 0 at both 0 degrees and 180 degrees, so sine cannot separate equal vectors from opposite vectors."
        },
        pitfalls: [
          "Instructor stress: the interview question is why cosine, not sine.",
          "The transcript says cosine of 19, and the class answers 1. That value is cosine of 0 degrees, not cosine of 19 degrees.",
          "The instructor agrees that non-negative vectors stay in the range 0 to 1, then asks for the sine reason."
        ]
      },
      {
        id: "w06-search",
        conceptIds: ["c.document-vector", "c.semantic-search", "c.matched-embedding-model", "c.oov", "c.ex-search-pasta", "c.ex-search-odd-queries"],
        heading: "Search ranks mean vectors",
        body: {
          what: "A document vector is the mean of the word vectors in the document. Semantic search ranks documents by the cosine of the query vector and those means. The instructor calls this retrieval, and it is the R in RAG.",
          why: "The query does not have to repeat the document words. If the documents and the query use different models, the scores have no meaning. The lecture compares that mix to French against Hindi.",
          how: [
            "Lowercase the document and split it on spaces.",
            "Keep a token only when it is in the model. An out-of-vocabulary word has no row.",
            "If no token remains, return a zero vector of length model.vector_size.",
            "Otherwise return the mean of the kept vectors.",
            "Build the query with the same function and the same model.",
            "Rank by cosine similarity, then flatten the score row to one dimension."
          ]
        },
        formula: [
          {
            label: "Document vector",
            latex: "\\mathbf{d}=\\frac{1}{|W|}\\sum_{w\\in W}\\mathbf{v}_{w}",
            where: [
              "\\(W\\): the words in the document that the model contains",
              "\\(\\mathbf{v}_{w}\\): the vector of word \\(w\\)",
              "\\(\\mathbf{d}\\): the document vector"
            ]
          }
        ],
        example: {
          title: "Query pasta recipe",
          given: "The model is glove-wiki-gigaword-100. Two documents are The stock market crashed today and Investors are worried about the economy. The other two are The cat is sleeping on the sofa and Delicious pasta recipe with tomato sauce.",
          steps: [
            "Average the word vectors of the query pasta recipe.",
            "Average the word vectors of each document.",
            "Rank the documents by cosine similarity."
          ],
          result: "Pasta scores 0.9193, the cat scores 0.2704, the stock crash scores 0.2054, and the investors score 0.1873. The lecture rounds these to 91, 27, 20, and 18 percent."
        },
        code: {
          lang: "python",
          caption: "Mean document vector and cosine search from the live lab.",
          source: `def get_doc_vector(doc, model):
    tokens = doc.lower().split()
    vectors = [model[word] for word in tokens if word in model]
    if not vectors:
        return np.zeros(model.vector_size)
    return np.mean(vectors, axis=0)
glove_model = api.load("glove-wiki-gigaword-100")
doc_vectors = np.array([
    get_doc_vector(doc, glove_model) for doc in docs
])
query_vec = get_doc_vector("pasta recipe", glove_model)
scores = cosine_similarity(
    query_vec.reshape(1, -1), doc_vectors
).flatten()`
        },
        visual: {
          widget: "bar",
          title: "Pasta recipe matches the food document",
          caption: "Cosine scores from the live lab for the query pasta recipe.",
          alt: "The pasta document scores 0.9193. The cat, stock, and investor documents score 0.2704, 0.2054, and 0.1873.",
          conceptIds: ["c.semantic-search", "c.ex-search-pasta", "c.cosine-similarity"],
          params: {
            categories: ["Tomato pasta", "Cat on sofa", "Stock crash", "Investors"],
            values: [0.9193, 0.2704, 0.2054, 0.1873],
            highlight: "Tomato pasta",
            format: "num",
            digits: 4,
            xLabel: "Cosine similarity",
            role: "good"
          }
        },
        pitfalls: [
          "Instructor stress: use one matched embedding model for the index and the query. The application fails when the models differ.",
          "Instructor stress: a missing word is a real failure. The code drops that token and continues.",
          "flatten only reshapes the score row to one dimension. The instructor says flatten is like PCA. It is not.",
          "The query when will it become zero scores investors 0.8510, the cat 0.8308, the stock crash 0.7999, and pasta 0.3684."
        ]
      },
      {
        id: "w06-scale",
        conceptIds: ["c.approximate-nearest-neighbor", "c.chunking"],
        heading: "Exact search and long documents have a limit",
        body: {
          what: "An approximate nearest neighbor index finds close vectors without a cosine against every document. Chunking splits a long document before you embed it.",
          why: "Exact cosine is fine near 10,000 documents and becomes a roadblock near 1 million. A chunk should hold one topic in full.",
          how: [
            "Near 10,000 documents, use brute force or Annoy.",
            "Near 1 million documents, switch to an approximate nearest neighbor index. The class names HNSW.",
            "Cluster the vectors for IVF.",
            "Compare the query with the centroids.",
            "Search inside the nearest cluster.",
            "For a fixed chunk, start at 1,000 tokens with an overlap of 10 percent.",
            "Or take the median paragraph length from about 3 of 10 documents.",
            "Add or subtract 10 percent from that median.",
            "Keep an overlap on every fixed-size chunk."
          ]
        },
        example: {
          title: "A chunk that confuses the model",
          given: "A long document has more than one topic.",
          steps: [
            "Check that one topic is not split across three chunks.",
            "Check that one chunk does not hold about ten topics."
          ],
          result: "Either failure confuses the model. The useful chunk holds one topic in full."
        },
        table: {
          headers: ["Method", "Scale"],
          rows: [
            ["Exact cosine", "Near 10,000 documents"],
            ["Annoy or brute force", "Near 10,000 documents"],
            ["ANN index such as HNSW", "Near 1 million documents"],
            ["Fixed chunk", "1,000 tokens, 10 percent overlap"]
          ]
        },
        pitfalls: [
          "Instructor stress: always keep an overlap on a fixed-size chunk.",
          "Instructor stress: exact cosine becomes a roadblock as the collection grows.",
          "The instructor first asks if ANN means artificial neural network. The correct name is approximate nearest neighbor.",
          "The instructor says that IVF clusters embeddings with KNN. The usual clustering method inside IVF is k-means. KNN is the neighbor search."
        ]
      }
    ]
  },
  quick: {
    keyIdeas: [
      "A word embedding is a short vector of real numbers for one word. The distributional hypothesis says that words in similar contexts get similar vectors.",
      "Word2Vec learns the vectors as hidden weights. CBOW predicts the target from the context. Skip-gram predicts the context from the target.",
      "GloVe factors a co-occurrence matrix for the whole corpus. A pretrained embedding is a finished table, such as glove-twitter-25.",
      "A vector analogy adds and subtracts word vectors so that king minus man plus woman lands near queen. A relationship vector is the difference that carries the relation.",
      "A static embedding keeps one vector for each word type. A contextual embedding builds a new vector from the word and the words around it.",
      "Cosine similarity is the cosine of the angle between two vectors. It is 1 for the same direction, 0 at a right angle, and -1 for opposite directions.",
      "A document vector is the mean of the known word vectors. Semantic search ranks documents by cosine with the query.",
      "A matched embedding model means the index and the query use the same model. An out-of-vocabulary word has no row, and the search code skips it."
    ],
    formulas: [
      {
        label: "Cosine similarity",
        latex: "\\cos\\theta=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\lVert\\mathbf{a}\\rVert\\,\\lVert\\mathbf{b}\\rVert}"
      },
      {
        label: "King analogy",
        latex: "\\mathbf{king}-\\mathbf{man}+\\mathbf{woman}\\approx\\mathbf{queen}"
      },
      {
        label: "Document vector",
        latex: "\\mathbf{d}=\\frac{1}{|W|}\\sum_{w\\in W}\\mathbf{v}_{w}"
      }
    ],
    traps: [
      "Do not swap what CBOW and skip-gram predict. CBOW predicts the target from the context. Skip-gram predicts the context from the target.",
      "A static embedding cannot tell two senses of dish apart. A contextual embedding can change the vector when the sentence changes.",
      "Cosine similarity does not grow when you make a vector longer. It is the cosine of the angle.",
      "Count vectors and TF-IDF vectors cannot score -1. Their values are non-negative, so cosine stays from 0 to 1.",
      "Do not use one model for the index and a different model for the query. A matched embedding model must serve both, or the scores have no meaning.",
      "The saved analogy call uses positive woman and man and negative king. That sum is not king minus man plus woman."
    ],
    recall: [
      { q: "What does CBOW predict?", a: "CBOW predicts the target word from the context words." },
      { q: "What does skip-gram predict?", a: "Skip-gram predicts the context words from the target word." },
      { q: "Why cosine similarity and not sine?", a: "Cosine is 1 and -1 for equal and opposite vectors. Sine is 0 for both." },
      { q: "What must match in semantic search?", a: "The index and the query must use one matched embedding model." },
      { q: "What is a document vector?", a: "It is the mean of the known word vectors. The code skips an out-of-vocabulary word." }
    ]
  }
};
