window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-02"] = {
  week: 2,
  title: "Text Preprocessing",
  module: "Foundations",
  overview: "This week turns raw text into tokens a later model can use. You clean noise, split tokens, drop stopwords, and then stem or lemmatise. The last step finds phrases you already know.",
  bigIdea: "Clean text first, then normalise the words, and keep a step only when the task still needs it.",
  detailed: {
    sections: [
      {
        id: "w02-clean",
        conceptIds: ["c.text-cleaning", "c.text-preprocessing", "c.garbage-in-garbage-out"],
        heading: "Clean the text before you normalise it",
        body: {
          what: "Text cleaning removes HTML, special characters, and extra spaces. Text preprocessing is the linguistic work that follows, such as tokenisation and a stem or a lemma.",
          why: "Garbage in, garbage out means a bad input gives a bad output. Clean first, then do the linguistic steps.",
          how: [
            "Remove markup, symbols, and extra spaces first.",
            "Tokenise, drop stopwords, and stem or lemmatise after the clean.",
            "Choose each step for the task. A wrong cut can drop meaning."
          ]
        },
        example: {
          title: "Two jobs, one order",
          given: "A raw page can hold tags, emoji, and extra spaces around the words.",
          steps: [
            "Strip the tags, the symbols, and the extra spaces.",
            "Only then split words and map them to a base form."
          ],
          result: "The linguistic steps see words, not markup."
        },
        pitfalls: [
          "Instructor stress: garbage in, garbage out. The right tool still fails on a bad input.",
          "Do not swap the two jobs. Cleaning is not stemming, and stemming is not cleaning."
        ]
      },
      {
        id: "w02-tokenize",
        conceptIds: ["c.tokenization", "c.word-tokenize", "c.sent-tokenize", "c.nltk"],
        heading: "Tokenisation splits text into units",
        body: {
          what: "Tokenisation breaks raw text into words, sentences, subwords, or characters. Word tokenisation is the word split, and sentence tokenisation is the sentence split.",
          why: "If the split is wrong, every later step is wrong. NLTK supplies word_tokenize and sent_tokenize, and the first call needs the punkt_tab download.",
          how: [
            "Call word_tokenize on the fascinating sentence. The mark is its own token.",
            "Call sent_tokenize on the lab paragraph. It returns three sentences.",
            "Treat a token as a word for now.",
            "Expect a model to split OpenAI, and to keep apostrophe s as its own token."
          ]
        },
        example: {
          title: "Six tokens from one sentence",
          given: "The sentence is Natural Language Processing is fascinating!",
          steps: [
            "Call word_tokenize on that sentence.",
            "Keep the exclamation mark as the last token."
          ],
          result: "The tokens are Natural, Language, Processing, is, fascinating, and the mark."
        },
        code: {
          lang: "python",
          caption: "Split one sentence into words (lab L02 tokenisation).",
          source: `text = "Natural Language Processing is fascinating!"
tokens = word_tokenize(text)`
        },
        pitfalls: [
          "Instructor stress: if tokenisation is wrong, every later step is wrong.",
          "There is no single correct tokeniser. A dotted short form, a hyphenated compound, a number, or an emoji can split in more than one way.",
          "You must be online for nltk.download('punkt_tab') before the first split."
        ]
      },
      {
        id: "w02-noise",
        conceptIds: ["c.noise", "c.regex", "c.html-tag-removal", "c.special-character-removal", "c.whitespace-normalization"],
        heading: "A regular expression strips noise",
        body: {
          what: "Text noise is text that adds no meaning and grows the vocabulary. HTML tags and special characters cover almost all of that noise.",
          why: "A regular expression is a character pattern, and it is case sensitive. A caret inside a class selects the opposite set.",
          how: [
            "Strip tags with a non-greedy pattern between angle brackets.",
            "Keep letters and spaces with a negated class. Drop every other character.",
            "Replace a whitespace run with one space, then strip the ends.",
            "Keep numbers in finance or medicine, emoji in social text, and marks for questions."
          ]
        },
        example: {
          title: "Three substitutions",
          given: "The tag line is a p element around the word important. The symbol line is @NLP!!! is $$$ awesome ###.",
          steps: [
            "Substitute the tag pattern with an empty string.",
            "Substitute the negated letter class with an empty string.",
            "Substitute a whitespace run with one space and strip the ends."
          ],
          result: "The tag line becomes This is important text. The symbol line keeps two spaces, as in NLP is awesome."
        },
        code: {
          lang: "python",
          caption: "Strip tags, symbols, and extra spaces (lab L02 noise removal).",
          source: `html = "<p>This is <b>important</b> text.</p>"
html = re.sub('<.*?>', '', html)
special = "@NLP!!! is $$$ awesome ###"
special = re.sub(r'[^a-zA-Z\\s]', '', special)
spaces = "NLP is  awesome  "
spaces = re.sub(r'\\s+', ' ', spaces).strip()`
        },
        table: {
          headers: ["Job", "Pattern", "Result"],
          rows: [
            ["HTML tags", "Angle brackets, non-greedy", "This is important text."],
            ["Special characters", "Negated letter and space class", "NLP is  awesome (two spaces)"],
            ["Whitespace", "One space, then strip", "NLP is awesome"]
          ]
        },
        pitfalls: [
          "Replace a whitespace run with one space. The video first uses an empty string, and that glues the words into one string.",
          "The pattern is case sensitive. important does not match IMPORTANT.",
          "The symbol substitution leaves two spaces. Collapse them in the next step.",
          "Do not drop digits or emoji when the task needs them."
        ]
      },
      {
        id: "w02-stop",
        conceptIds: ["c.stopwords", "c.custom-stopwords", "c.ex-negation-stopword", "c.sklearn-stopwords", "c.stop-words-library"],
        heading: "Stopwords are a design choice",
        body: {
          what: "Stopwords are common words such as the, is, and of. Custom stopwords add or remove words for one domain.",
          why: "Removal can shrink the vocabulary, and it can also delete the word that carries the label. <a href=\"#c.gensim\">Gensim</a> remove_stopwords is case sensitive, so it keeps Natural and drops computer. Computer is not a stopword, and a later week owns that library.",
          how: [
            "Lowercase first, then drop the NLTK English list.",
            "Add example with spaCy, or remove is from its list of 326 words.",
            "Call get_stop_words('en') for the stop-words library.",
            "Pass stop_words='english' to CountVectorizer. The output is sorted, so the order is lost.",
            "Keep not, no, and never when the task is sentiment."
          ]
        },
        example: {
          title: "Not flips the label",
          given: "The sentence is This movie is not good. The computer-science sentence is lowercased before the NLTK list.",
          steps: [
            "Drop is, a, and of from the computer-science sentence.",
            "Keep natural, language, processing, fascinating, area, computer, and science.",
            "Leave not in the movie sentence."
          ],
          result: "The movie sentence stays negative. If not goes, the line reads as positive."
        },
        code: {
          lang: "python",
          caption: "Drop the NLTK English list after lowercasing (lab L02 stopwords).",
          source: `stop_words = set(stopwords.words("english"))
text = "Natural Language Processing is a fascinating area of computer science"
tokens = word_tokenize(text.lower())
filtered = [word for word in tokens if word not in stop_words]`
        },
        visual: {
          widget: "compare",
          title: "Keep not when the label depends on it",
          caption: "Dropping stopwords is a choice, and sentiment is the case that breaks.",
          alt: "Search can drop common words. Sentiment must keep not, no, and never, or the label flips.",
          conceptIds: ["c.stopwords", "c.ex-negation-stopword"],
          params: {
            options: ["Drop stopwords", "Keep stopwords"],
            criteria: [
              { label: "Search", values: ["Often useful", "Keeps common words"] },
              { label: "Sentiment", values: ["Can flip not", "Keeps not, no, never"], best: 1 },
              { label: "Questions", values: ["Can drop the structure", "Keeps function words"], best: 1 }
            ]
          }
        },
        pitfalls: [
          "Instructor stress: stopwords are words such as a and the. They are not punctuation.",
          "The stop-words library output drops area and computer. Those words are not stopwords.",
          "The transcript inserts a page footer before movie. The sentence is This movie is not good.",
          "Remove stopwords before lemmatisation. A later lemma step should see the content words."
        ]
      },
      {
        id: "w02-stem",
        conceptIds: ["c.stemming", "c.porter-stemmer", "c.snowball-stemmer", "c.over-stemming", "c.under-stemming"],
        heading: "Stemming cuts with rules and ignores meaning",
        body: {
          what: "Stemming reduces a word to a root or base form with rules. The Porter stemmer is the usual NLTK stemmer, and the Snowball stemmer is the later one.",
          why: "The exact form often does not matter in search. Over-stemming merges words that should stay apart. Under-stemming leaves forms that should merge.",
          how: [
            "Map connect, connected, connecting, and connection to connect.",
            "Map play, playing, and played to play.",
            "Use a stem for search when a small error is acceptable.",
            "Switch to a lemma when the dictionary form matters."
          ]
        },
        example: {
          title: "Porter on studies, running, and better",
          given: "The words are running, ran, better, studies, and doing. A second list is program, programs, programmer, programming, and programmed.",
          steps: [
            "Stem the first list with Porter.",
            "Stem the second list with Porter and with Snowball."
          ],
          result: "Porter returns run, ran, better, studi, and do. Both stemmers return programm for programmer, and program for the other program words."
        },
        code: {
          lang: "python",
          caption: "Compare Porter and Snowball on the program list (lab L03).",
          source: `ps = PorterStemmer()
ss = SnowballStemmer("english")
words = ["program", "programs", "programmer", "programming", "programmed"]
for w in words:
    print(w, ps.stem(w), ss.stem(w))`
        },
        visual: {
          widget: "compare",
          title: "A stem is a rule and a lemma is a dictionary form",
          caption: "Same three words, two different cuts.",
          alt: "Porter maps studies to studi and leaves better. A lemma with the right tag maps studies to study and better to good.",
          conceptIds: ["c.stemming", "c.porter-stemmer", "c.lemmatization"],
          params: {
            options: ["Porter stem", "Lemma with a tag"],
            criteria: [
              { label: "studies", values: ["studi", "study"] },
              { label: "running", values: ["run", "run with tag v"] },
              { label: "better", values: ["better", "good with tag a"] },
              { label: "Method", values: ["Rules, no meaning", "Dictionary form"] }
            ]
          }
        },
        pitfalls: [
          "Instructor stress: use a stem for search when a small error is acceptable.",
          "The lab calls the stem of programming a non-word. program is a word. The non-word in that table is programm.",
          "Over-stemming can give organization and organ a similar stem.",
          "Under-stemming leaves better as better and ran as ran."
        ]
      },
      {
        id: "w02-lemma",
        conceptIds: ["c.lemmatization", "c.pos-aware-lemmatization", "c.wordnet-lemmatizer", "c.spacy-lemmatizer", "c.spacy", "c.textblob", "c.stanza"],
        heading: "A lemma is the dictionary form",
        body: {
          what: "Lemmatisation returns the dictionary form of a word. POS-aware lemmatisation passes a tag, because the default WordNet tag is a noun.",
          why: "The spaCy lemmatiser reads token.lemma_ and does not stem. spaCy is the library to try first. If it fails, try NLTK, TextBlob, or Stanza.",
          how: [
            "Call WordNetLemmatizer with no tag for a noun. rocks becomes rock, and corpora becomes corpus.",
            "Pass pos v for a verb and pos a for an adjective. The codes are n, v, a, and r.",
            "Read token.lemma_ after you load the small English model.",
            "Call Word('running').lemmatize('v') in TextBlob. dancing with tag v becomes dance.",
            "Build a Stanza pipeline with tokenize, pos, and lemma.",
            "Run Stanza on The striped bats were hanging on their feet and ate best fishes.",
            "Read the lemmas stripe, bat, be, hang, foot, eat, good, and fish.",
            "Keep playing when it is a noun. A verb tag turns playing into play.",
            "Do not call utils.lemmatize in <a href=\"#c.gensim\">Gensim</a>. Version 4 removed it."
          ]
        },
        example: {
          title: "running stays running until you pass a verb tag",
          given: "The WordNet words are rocks, corpora, better, and running. The spaCy sentence is The striped bats are hanging on their feet for best flying.",
          steps: [
            "Lemmatise better with pos a, and running with pos v.",
            "Lemmatise running with no tag.",
            "Read token.lemma_ for each spaCy token."
          ],
          result: "better becomes good, and running with tag v becomes run. With no tag, running stays running. On the spaCy sentence, bats becomes bat, are becomes be, hanging becomes hang, feet becomes foot, and best becomes good."
        },
        code: {
          lang: "python",
          caption: "Read token.lemma_ from the small English model (lab L03).",
          source: `nlp = spacy.load("en_core_web_sm")
doc = nlp("The striped bats are hanging on their feet for best flying")
for token in doc:
    print(token.text, token.lemma_)`
        },
        pitfalls: [
          "Instructor stress: start with spaCy. If it fails, try NLTK or another library.",
          "spaCy does not stem. The authors treat stemming as a poor use of time.",
          "One tag on a whole paragraph does not tag each word. Pass a tag when you can.",
          "Without pos v, running stays running. Without pos a, better stays better."
        ]
      },
      {
        id: "w02-pipeline",
        conceptIds: ["c.case-folding", "c.preprocessing-pipeline", "c.ex-preprocess-pipeline", "c.task-aware-preprocessing"],
        heading: "One pipeline joins the steps in order",
        body: {
          what: "A preprocessing pipeline joins cleaning, tokenisation, stopwords, and a stem or a lemma. Case folding lowercases the text before those lists, because the lists are lowercase.",
          why: "Task-aware preprocessing keeps a step only when the task needs it. <a href=\"#c.sentiment-analysis\">Sentiment analysis</a> keeps negation. <a href=\"#c.topic-modelling\">Topic modelling</a> can drop stopwords. Named entity work stays light, and search can prefer a stem.",
          how: [
            "Lowercase the text.",
            "Strip tags, then non-letters, then extra spaces.",
            "Tokenise, drop stopwords, and lemmatise with the default noun tag.",
            "Change that order only when the task needs the missing word."
          ]
        },
        formula: [
          {
            label: "Preprocessing pipeline",
            latex: "t' = \\mathrm{lemma}(\\mathrm{drop}(\\mathrm{tokenize}(\\mathrm{clean}(t))))",
            where: [
              "\\(t\\): the raw text",
              "\\(\\mathrm{clean}\\): lowercase, tags, symbols, and spaces",
              "\\(\\mathrm{drop}\\): stopword removal",
              "\\(\\mathrm{lemma}\\): the dictionary form"
            ]
          }
        ],
        example: {
          title: "An exciting field of AI",
          given: "The sentence is Natural Language Processing is an exciting field of AI!",
          steps: [
            "Lowercase, strip non-letters, and collapse spaces.",
            "Tokenise and drop stopwords.",
            "Lemmatise each remaining word as a noun."
          ],
          result: "The tokens are natural, language, processing, exciting, field, and ai."
        },
        code: {
          lang: "python",
          caption: "Clean, tokenise, drop stopwords, and lemmatise (lab L04 pipeline).",
          source: `def clean_text(text):
    text = text.lower()
    text = re.sub(r'<.*?>', '', text)
    text = re.sub(r'[^a-zA-Z\\s]', '', text)
    text = re.sub(r'\\s+', ' ', text).strip()
    return text

def preprocess_text(text):
    tokens = word_tokenize(clean_text(text))
    tokens = [word for word in tokens if word not in stop_words]
    return [lemmatizer.lemmatize(word) for word in tokens]`
        },
        visual: {
          widget: "steps",
          title: "The AI sentence loses stopwords and keeps six tokens",
          caption: "Lab order on Natural Language Processing is an exciting field of AI!",
          alt: "After cleaning and stopword removal, the tokens are natural, language, processing, exciting, field, and ai.",
          conceptIds: ["c.preprocessing-pipeline", "c.ex-preprocess-pipeline"],
          params: {
            itemsLabel: "Tokens",
            steps: [
              { label: "Case fold", detail: "Lowercase the whole sentence.", items: ["natural", "language", "processing", "is", "an", "exciting", "field", "of", "ai"], role: "data" },
              { label: "Remove noise", detail: "Strip tags, symbols, and extra spaces.", items: ["natural", "language", "processing", "is", "an", "exciting", "field", "of", "ai"], role: "context" },
              { label: "Tokenise", detail: "Split on words. The mark is already gone.", items: ["natural", "language", "processing", "is", "an", "exciting", "field", "of", "ai"], role: "primary" },
              { label: "Drop stopwords", detail: "Remove is, an, and of.", items: ["natural", "language", "processing", "exciting", "field", "ai"], role: "cost" },
              { label: "Lemmatise", detail: "Default noun tag. These six words stay.", items: ["natural", "language", "processing", "exciting", "field", "ai"], role: "good" }
            ]
          }
        },
        pitfalls: [
          "Instructor stress: remove stopwords before lemmatisation.",
          "A wrong order can drop a word you still need.",
          "The default lemma is a noun, so this pipeline does not turn better into good.",
          "Do not use one pipeline for every task. Sentiment must keep not."
        ]
      },
      {
        id: "w02-phrase",
        conceptIds: ["c.phrase-matching", "c.phrase-matcher", "c.en-core-web-sm", "c.model-parameters"],
        heading: "Phrase matching finds a list you already wrote",
        body: {
          what: "Phrase matching finds multi-word expressions you listed in advance. PhraseMatcher compares token sequences, not characters, and it has no ignore-case flag.",
          why: "Use it when the vocabulary is controlled and precision matters more than recall. en_core_web_sm is the small English model. A model parameter is a weight, and it can include a bias. The small model has fewer parameters and is faster.",
          how: [
            "Load en_core_web_sm and build a PhraseMatcher on its vocab.",
            "Lowercase each phrase and the document.",
            "Add the patterns under one label, then run the matcher.",
            "List a spelling variant yourself. The matcher will not invent it."
          ]
        },
        example: {
          title: "Four phrases in a spend sentence",
          given: "The phrases are machine learning, natural language processing, New York, and credit card. The document is the lowercased spend sentence.",
          steps: [
            "Lowercase the phrases and the document.",
            "Match token sequences, not raw characters.",
            "Read each hit span."
          ],
          result: "The hits are credit card, natural language processing, machine learning, and new york."
        },
        code: {
          lang: "python",
          caption: "Match four phrases on the lowercased spend sentence (live lab).",
          source: `nlp = spacy.load("en_core_web_sm")
matcher = PhraseMatcher(nlp.vocab)
phrases = ["machine learning", "natural language processing", "New York", "credit card"]
patterns = [nlp(text.lower()) for text in phrases]
matcher.add("TECH_PHRASES", patterns)
sentence = (
    "I love to spend lots of money using my credit card "
    "on natural language processing and Machine Learning "
    "courses while eating food in New York."
)
doc = nlp(sentence.lower())
matches = matcher(doc)`
        },
        pitfalls: [
          "Instructor stress: there is no ignore-case flag. Lowercase the phrase and the document.",
          "The instructor blames letter case after the text was already lowercased. A broken token sequence is the plausible cause.",
          "A spelling variant such as Delhi and Dilli does not match unless you list both.",
          "The matcher will not find a phrase you did not list."
        ]
      }
    ]
  },
  quick: {
    keyIdeas: [
      "Text cleaning removes HTML, symbols, and extra spaces. Text preprocessing then does tokenisation, stopwords, and a stem or a lemma. Text noise is the text that adds no meaning.",
      "NLTK gives word tokenisation through word_tokenize. A regular expression removes noise before that split.",
      "Stopwords such as the, is, and of are a design choice. Custom stopwords add domain words. The stop-words library is one extra list.",
      "Stemming cuts a word with rules. The Porter stemmer maps studies to studi and running to run.",
      "Lemmatisation returns a dictionary form. POS-aware lemmatisation needs a tag, or running stays running. The spaCy lemmatiser reads token.lemma_ and does not stem.",
      "Case folding lowercases text before the lists. A preprocessing pipeline then cleans, tokenises, drops stopwords, and lemmatises.",
      "Task-aware preprocessing keeps not for sentiment and stays light for names. Phrase matching on en_core_web_sm finds phrases you already listed."
    ],
    formulas: [
      {
        label: "Preprocessing pipeline",
        latex: "t' = \\mathrm{lemma}(\\mathrm{drop}(\\mathrm{tokenize}(\\mathrm{clean}(t))))"
      }
    ],
    traps: [
      "Replace a whitespace run with one space. An empty replacement glues the words.",
      "Do not drop not from a sentiment sentence. This movie is not good flips if not goes.",
      "Porter maps programmer to programm. That string is the real stem.",
      "Lowercase both sides of a phrase match. There is no ignore-case flag.",
      "Do not stem with spaCy. Use a lemma."
    ],
    recall: [
      { q: "What is the lab pipeline order?", a: "Lowercase and clean, then tokenise, drop stopwords, and lemmatise as a noun." },
      { q: "What does Porter return for studies, running, and better?", a: "studi, run, and better." },
      { q: "Which tags turn better into good and running into run?", a: "pos a for better, and pos v for running. With no tag, running stays running." },
      { q: "What tokens remain from the AI sentence?", a: "natural, language, processing, exciting, field, and ai." },
      { q: "Why can Machine Learning miss a lowercase pattern?", a: "There is no ignore-case flag. Lowercase the phrase and the document." }
    ]
  }
};
