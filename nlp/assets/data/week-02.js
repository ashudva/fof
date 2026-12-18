// Week 2 notes, schema v2. Source: _work/v2-spec/week-02.mjs. Built by scripts/notes-kit/v2-convert.mjs from _work/v1/week-02.js. Edit the spec, not this file.
window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-02"] = {
  "week": 2,
  "title": "Text Preprocessing",
  "module": "Foundations",
  "overview": "This week turns raw text into tokens a later model can use. You clean noise, split tokens, drop stopwords, and then stem or lemmatise. The last step finds phrases you already know.",
  "bigIdeas": [
    {
      "text": "Clean the text first, then split it into tokens. A bad input gives a bad output, and a wrong split spoils every later step.",
      "sections": [
        "w02-clean",
        "w02-tokenize",
        "w02-noise"
      ]
    },
    {
      "text": "Stopword removal, stemming, and lemmatisation shrink the vocabulary, but each one can delete meaning that the task needs.",
      "sections": [
        "w02-stop",
        "w02-stem",
        "w02-lemma"
      ]
    },
    {
      "text": "A pipeline runs the steps in a fixed order and keeps only the steps that the task needs. Phrase matching finds phrases that you listed in advance.",
      "sections": [
        "w02-pipeline",
        "w02-phrase"
      ]
    }
  ],
  "storyline": [
    {
      "section": "w02-clean",
      "text": "Raw text holds markup and noise, so cleaning comes before the language steps. Those steps start with a split into tokens."
    },
    {
      "section": "w02-tokenize",
      "text": "Tokenisation splits the text into units, and every later step reads those units. Dirty text gives dirty tokens, so cleaning needs a tool."
    },
    {
      "section": "w02-noise",
      "text": "A regular expression strips tags, symbols, and extra spaces, so the tokens are words and not markup. Clean tokens still hold common words."
    },
    {
      "section": "w02-stop",
      "text": "Stopwords are common words that add little meaning, but removal must keep words such as not. The words that stay still come in many forms."
    },
    {
      "section": "w02-stem",
      "text": "Stemming cuts each word to a root with rules, which is fast but can leave a non-word. A real dictionary form needs another method."
    },
    {
      "section": "w02-lemma",
      "text": "Lemmatisation returns a real dictionary form, but it needs a tag to work well. All single-word steps now exist, so a pipeline can join them."
    },
    {
      "section": "w02-pipeline",
      "text": "A pipeline joins all of these steps in one order and drops the steps that the task does not need. Some tasks only need known phrases."
    },
    {
      "section": "w02-phrase",
      "text": "When you already know the phrases, phrase matching finds them without a model that must learn."
    }
  ],
  "detailed": {
    "sections": [
      {
        "id": "w02-clean",
        "conceptIds": [
          "c.text-cleaning",
          "c.text-preprocessing",
          "c.garbage-in-garbage-out"
        ],
        "heading": "Clean the text before you normalise it",
        "takeaway": "Text cleaning removes markup and extra spaces first. Language steps follow. Bad input gives bad output.",
        "blocks": [
          {
            "type": "compare",
            "label": "Two jobs, one order",
            "headers": [
              "Job",
              "Text cleaning",
              "Text preprocessing"
            ],
            "rows": [
              [
                "Does",
                "Removes HTML, special characters, and extra spaces",
                "Splits the text into words, drops common words, then cuts each word to a base form"
              ],
              [
                "Comes",
                "First",
                "After the cleaning"
              ],
              [
                "Why",
                "The later steps then see words, not markup",
                "Each step must fit the task, because a wrong cut can drop meaning"
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Garbage in, garbage out means that a bad input gives a bad output. Even the right tool fails on dirty text."
          },
          {
            "type": "mistakes",
            "items": [
              "Do not swap the two jobs. Cleaning is not stemming, and stemming is not cleaning."
            ]
          }
        ]
      },
      {
        "id": "w02-tokenize",
        "conceptIds": [
          "c.tokenization",
          "c.word-tokenize",
          "c.sent-tokenize",
          "c.nltk"
        ],
        "heading": "A tokeniser splits text into units",
        "takeaway": "Tokenisation splits raw text into words, sentences, subwords, or characters. A wrong split makes every later step wrong.",
        "blocks": [
          {
            "type": "code",
            "lang": "python",
            "caption": "Split one sentence into words (lab L02 tokenisation).",
            "source": "text = \"Natural Language Processing is fascinating!\"\ntokens = word_tokenize(text)"
          },
          {
            "type": "example",
            "title": "Six tokens from one sentence",
            "given": "The sentence is Natural Language Processing is fascinating!",
            "steps": [
              "Call word_tokenize on that sentence.",
              "Keep the exclamation mark as the last token."
            ],
            "result": "The tokens are Natural, Language, Processing, is, fascinating, and the mark."
          },
          {
            "type": "list",
            "label": "Remember",
            "items": [
              "A token is one unit of text. For now, treat a token as a word.",
              "<code>word_tokenize</code> splits words. <code>sent_tokenize</code> splits sentences. On the lab paragraph, the second call returns three sentences.",
              "<a href=\"#c.nltk\">NLTK</a> supplies both calls. The first call needs the <code>punkt_tab</code> download.",
              "A model tokeniser can split OpenAI and keep an apostrophe s as its own token."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "There is no single correct tokeniser. A dotted short form, a hyphenated compound, a number, or an emoji can split in more than one way.",
              "You must be online for <code>nltk.download('punkt_tab')</code> before the first split."
            ]
          }
        ]
      },
      {
        "id": "w02-noise",
        "conceptIds": [
          "c.noise",
          "c.regex",
          "c.html-tag-removal",
          "c.special-character-removal",
          "c.whitespace-normalization"
        ],
        "heading": "A regular expression strips noise",
        "takeaway": "Noise is text that adds no meaning. A regular expression, which is a character pattern, strips HTML tags, symbols, and extra spaces.",
        "builds": {
          "id": "c.text-cleaning",
          "text": "This section shows the three cleaning jobs in code."
        },
        "blocks": [
          {
            "type": "compare",
            "label": "Three cleaning jobs",
            "headers": [
              "Job",
              "Pattern",
              "Result"
            ],
            "rows": [
              [
                "HTML tags",
                "Angle brackets, non-greedy",
                "This is important text."
              ],
              [
                "Special characters",
                "Negated letter and space class",
                "NLP is  awesome (two spaces)"
              ],
              [
                "Whitespace",
                "One space, then strip",
                "NLP is awesome"
              ]
            ]
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Strip tags, symbols, and extra spaces (lab L02 noise removal).",
            "source": "html = \"<p>This is <b>important</b> text.</p>\"\nhtml = re.sub('<.*?>', '', html)\nspecial = \"@NLP!!! is $$$ awesome ###\"\nspecial = re.sub(r'[^a-zA-Z\\s]', '', special)\nspaces = \"NLP is  awesome  \"\nspaces = re.sub(r'\\s+', ' ', spaces).strip()"
          },
          {
            "type": "example",
            "title": "Three substitutions",
            "given": "The tag line is a p element around the word important. The symbol line is @NLP!!! is $$$ awesome ###.",
            "steps": [
              "Substitute the tag pattern with an empty string.",
              "Substitute the negated letter class with an empty string.",
              "Substitute a whitespace run with one space and strip the ends."
            ],
            "result": "The tag line becomes This is important text. The symbol line keeps two spaces, as in NLP is awesome."
          },
          {
            "type": "list",
            "label": "Remember",
            "items": [
              "A caret inside a character class selects the opposite set.",
              "Keep numbers in finance or medicine, emoji in social text, and marks for questions."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Replace a whitespace run with one space. The video first uses an empty string, and that glues the words into one string.",
              "The pattern is case sensitive. <code>important</code> does not match IMPORTANT."
            ]
          }
        ]
      },
      {
        "id": "w02-stop",
        "conceptIds": [
          "c.stopwords",
          "c.custom-stopwords",
          "c.ex-negation-stopword",
          "c.sklearn-stopwords",
          "c.stop-words-library"
        ],
        "heading": "Stopwords are a design choice",
        "takeaway": "Stopwords are common words such as the, is, and of. Remove them only when the task does not need them.",
        "blocks": [
          {
            "type": "visual",
            "widget": "compare",
            "title": "Keep not when the label depends on it",
            "caption": "Dropping stopwords is a choice, and sentiment is the case that breaks.",
            "alt": "Search can drop common words. Sentiment must keep not, no, and never, or the label flips.",
            "conceptIds": [
              "c.stopwords",
              "c.ex-negation-stopword"
            ],
            "params": {
              "options": [
                "Drop stopwords",
                "Keep stopwords"
              ],
              "criteria": [
                {
                  "label": "Search",
                  "values": [
                    "Often useful",
                    "Keeps common words"
                  ]
                },
                {
                  "label": "Sentiment",
                  "values": [
                    "Can flip not",
                    "Keeps not, no, never"
                  ],
                  "best": 1
                },
                {
                  "label": "Questions",
                  "values": [
                    "Can drop the structure",
                    "Keeps function words"
                  ],
                  "best": 1
                }
              ]
            }
          },
          {
            "type": "example",
            "title": "Not flips the label",
            "given": "The sentence is This movie is not good. The computer-science sentence is lowercased before the NLTK list.",
            "steps": [
              "Drop is, a, and of from the computer-science sentence.",
              "Keep natural, language, processing, fascinating, area, computer, and science.",
              "Leave not in the movie sentence."
            ],
            "result": "The movie sentence stays negative. If not goes, the line reads as positive."
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Drop the NLTK English list after lowercasing (lab L02 stopwords).",
            "source": "stop_words = set(stopwords.words(\"english\"))\ntext = \"Natural Language Processing is a fascinating area of computer science\"\ntokens = word_tokenize(text.lower())\nfiltered = [word for word in tokens if word not in stop_words]"
          },
          {
            "type": "list",
            "label": "Ways to remove stopwords",
            "items": [
              "NLTK: lowercase first, then drop the NLTK English list.",
              "spaCy: add example to its list of 326 words, or remove is from it.",
              "stop-words library: call <code>get_stop_words('en')</code>. Its English list is much longer than the NLTK list, so on the lab sentence it also drops area and computer.",
              "scikit-learn: pass <code>stop_words='english'</code> to <code>CountVectorizer</code>. The output is sorted, so the word order is lost.",
              "<a href=\"#c.gensim\">Gensim</a>: <code>remove_stopwords</code> is case sensitive. On the lab sentence it keeps area and drops computer, because the Gensim list includes computer."
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Keep not, no, and never when the task is sentiment.",
              "The custom list is the important part, because each problem needs its own list."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Stopwords are words such as a and the. They are not punctuation.",
              "Each library has its own stopword list. The stop-words library drops area and computer because its list includes them. NLTK, spaCy, and scikit-learn keep both words in the lab.",
              "The transcript inserts a page footer before movie. The sentence is This movie is not good."
            ]
          }
        ]
      },
      {
        "id": "w02-stem",
        "conceptIds": [
          "c.stemming",
          "c.porter-stemmer",
          "c.snowball-stemmer",
          "c.over-stemming",
          "c.under-stemming"
        ],
        "heading": "Stemming cuts with rules and ignores meaning",
        "takeaway": "Stemming cuts a word to a root form with rules. The root can be a non-word, such as studi.",
        "blocks": [
          {
            "type": "list",
            "label": "Remember",
            "items": [
              "Porter is the usual NLTK stemmer. Snowball is the later one.",
              "Connect, connected, connecting, and connection all map to connect. Play, playing, and played map to play.",
              "<b>Over-stemming</b> merges words that should stay apart, such as organization and organ.",
              "<b>Under-stemming</b> leaves forms that should merge, such as better and ran."
            ]
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Compare Porter and Snowball on the program list (lab L03).",
            "source": "ps = PorterStemmer()\nss = SnowballStemmer(\"english\")\nwords = [\"program\", \"programs\", \"programmer\", \"programming\", \"programmed\"]\nfor w in words:\n    print(w, ps.stem(w), ss.stem(w))"
          },
          {
            "type": "example",
            "title": "Porter on studies, running, and better",
            "given": "The words are running, ran, better, studies, and doing. A second list is program, programs, programmer, programming, and programmed.",
            "steps": [
              "Stem the first list with Porter.",
              "Stem the second list with Porter and with Snowball."
            ],
            "result": "Porter returns run, ran, better, studi, and do. Both stemmers return programm for programmer, and program for the other program words."
          },
          {
            "type": "visual",
            "widget": "compare",
            "title": "A stem is a rule and a lemma is a dictionary form",
            "caption": "Same three words, two different cuts.",
            "alt": "Porter maps studies to studi and leaves better. A lemma with the right tag maps studies to study and better to good.",
            "conceptIds": [
              "c.stemming",
              "c.porter-stemmer",
              "c.lemmatization"
            ],
            "params": {
              "options": [
                "Porter stem",
                "Lemma with a tag"
              ],
              "criteria": [
                {
                  "label": "studies",
                  "values": [
                    "studi",
                    "study"
                  ]
                },
                {
                  "label": "running",
                  "values": [
                    "run",
                    "run with tag v"
                  ]
                },
                {
                  "label": "better",
                  "values": [
                    "better",
                    "good with tag a"
                  ]
                },
                {
                  "label": "Method",
                  "values": [
                    "Rules, no meaning",
                    "Dictionary form"
                  ]
                }
              ]
            }
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Use a stem for search when a small error is acceptable. Switch to a lemma, the dictionary form, when meaning matters."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The lab calls the stem of programming a non-word. <code>program</code> is a word. The non-word in that table is programm."
            ]
          }
        ]
      },
      {
        "id": "w02-lemma",
        "conceptIds": [
          "c.lemmatization",
          "c.pos-aware-lemmatization",
          "c.wordnet-lemmatizer",
          "c.spacy-lemmatizer",
          "c.spacy",
          "c.textblob",
          "c.stanza"
        ],
        "heading": "A lemma is the dictionary form",
        "takeaway": "Lemmatisation returns the dictionary form of a word. NLTK needs a tag such as verb, or it treats every word as a noun.",
        "builds": {
          "id": "c.stemming",
          "text": "A lemma goes one step beyond a stem: it returns a real dictionary word."
        },
        "blocks": [
          {
            "type": "compare",
            "label": "WordNet tag codes",
            "headers": [
              "Tag",
              "Part of speech",
              "Result"
            ],
            "rows": [
              [
                "none or n",
                "Noun (default)",
                "rocks becomes rock, corpora becomes corpus, running stays running"
              ],
              [
                "v",
                "Verb",
                "running becomes run"
              ],
              [
                "a",
                "Adjective",
                "better becomes good"
              ],
              [
                "r",
                "Adverb",
                "No lab example"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Libraries to try",
            "items": [
              "<a href=\"#c.spacy\">spaCy</a> first: read <code>token.lemma_</code> after you load the small English model. spaCy picks the tag itself.",
              "If spaCy fails, try NLTK, TextBlob, or Stanza.",
              "TextBlob: <code>Word('running').lemmatize('v')</code>. With tag v, dancing becomes dance.",
              "Stanza: build a pipeline with tokenize, pos, and lemma.",
              "Stanza on the bats sentence gives stripe, bat, be, hang, foot, eat, good, and fish.",
              "Keep playing when it is a noun. A verb tag turns playing into play."
            ]
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Read token.lemma_ from the small English model (lab L03).",
            "source": "nlp = spacy.load(\"en_core_web_sm\")\ndoc = nlp(\"The striped bats are hanging on their feet for best flying\")\nfor token in doc:\n    print(token.text, token.lemma_)"
          },
          {
            "type": "example",
            "title": "running stays running until you pass a verb tag",
            "given": "The WordNet words are rocks, corpora, better, and running. The spaCy sentence is The striped bats are hanging on their feet for best flying.",
            "steps": [
              "Lemmatise better with pos a, and running with pos v.",
              "Lemmatise running with no tag.",
              "Read token.lemma_ for each spaCy token."
            ],
            "result": "better becomes good, and running with tag v becomes run. With no tag, running stays running. On the spaCy sentence, bats becomes bat, are becomes be, hanging becomes hang, feet becomes foot, and best becomes good."
          },
          {
            "type": "mistakes",
            "items": [
              "spaCy does not stem. The spaCy developers treat stemming as a poor use of time.",
              "One tag on a whole paragraph does not tag each word. Pass a tag when you can.",
              "Do not call <code>utils.lemmatize</code> in Gensim. Version 4 removed it."
            ]
          }
        ]
      },
      {
        "id": "w02-pipeline",
        "conceptIds": [
          "c.case-folding",
          "c.preprocessing-pipeline",
          "c.ex-preprocess-pipeline",
          "c.task-aware-preprocessing"
        ],
        "heading": "One pipeline joins the steps in order",
        "takeaway": "A pipeline runs the steps in one order: lowercase, clean, tokenise, drop stopwords, lemmatise. Keep only the steps that the task needs.",
        "blocks": [
          {
            "type": "formula",
            "items": [
              {
                "label": "Preprocessing pipeline",
                "latex": "t' = \\mathrm{lemma}(\\mathrm{drop}(\\mathrm{tokenize}(\\mathrm{clean}(t))))",
                "where": [
                  "\\(t\\): the raw text",
                  "\\(\\mathrm{clean}\\): lowercase, tags, symbols, and spaces",
                  "\\(\\mathrm{drop}\\): stopword removal",
                  "\\(\\mathrm{lemma}\\): the dictionary form"
                ]
              }
            ]
          },
          {
            "type": "visual",
            "widget": "steps",
            "title": "The AI sentence loses stopwords and keeps six tokens",
            "caption": "Lab order on Natural Language Processing is an exciting field of AI!",
            "alt": "After cleaning and stopword removal, the tokens are natural, language, processing, exciting, field, and ai.",
            "conceptIds": [
              "c.preprocessing-pipeline",
              "c.ex-preprocess-pipeline"
            ],
            "params": {
              "itemsLabel": "Tokens",
              "steps": [
                {
                  "label": "Case fold",
                  "detail": "Lowercase the whole sentence.",
                  "items": [
                    "natural",
                    "language",
                    "processing",
                    "is",
                    "an",
                    "exciting",
                    "field",
                    "of",
                    "ai"
                  ],
                  "role": "data"
                },
                {
                  "label": "Remove noise",
                  "detail": "Strip tags, symbols, and extra spaces.",
                  "items": [
                    "natural",
                    "language",
                    "processing",
                    "is",
                    "an",
                    "exciting",
                    "field",
                    "of",
                    "ai"
                  ],
                  "role": "context"
                },
                {
                  "label": "Tokenise",
                  "detail": "Split on words. The mark is already gone.",
                  "items": [
                    "natural",
                    "language",
                    "processing",
                    "is",
                    "an",
                    "exciting",
                    "field",
                    "of",
                    "ai"
                  ],
                  "role": "primary"
                },
                {
                  "label": "Drop stopwords",
                  "detail": "Remove is, an, and of.",
                  "items": [
                    "natural",
                    "language",
                    "processing",
                    "exciting",
                    "field",
                    "ai"
                  ],
                  "role": "cost"
                },
                {
                  "label": "Lemmatise",
                  "detail": "Default noun tag. These six words stay.",
                  "items": [
                    "natural",
                    "language",
                    "processing",
                    "exciting",
                    "field",
                    "ai"
                  ],
                  "role": "good"
                }
              ]
            }
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Clean, tokenise, drop stopwords, and lemmatise (lab L04 pipeline).",
            "source": "def clean_text(text):\n    text = text.lower()\n    text = re.sub(r'<.*?>', '', text)\n    text = re.sub(r'[^a-zA-Z\\s]', '', text)\n    text = re.sub(r'\\s+', ' ', text).strip()\n    return text\n\ndef preprocess_text(text):\n    tokens = word_tokenize(clean_text(text))\n    tokens = [word for word in tokens if word not in stop_words]\n    return [lemmatizer.lemmatize(word) for word in tokens]"
          },
          {
            "type": "compare",
            "label": "Task-aware preprocessing",
            "headers": [
              "Task",
              "Choice"
            ],
            "rows": [
              [
                "Sentiment analysis",
                "Keep negation such as not"
              ],
              [
                "Topic modelling",
                "Can drop stopwords"
              ],
              [
                "Named entity work",
                "Stay light"
              ],
              [
                "Search",
                "Can prefer a stem"
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Case folding lowercases the text first, because the stopword lists are lowercase."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Remove stopwords before lemmatisation, so the lemma step sees only the content words."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "A wrong order can drop a word that you still need.",
              "The default lemma is a noun, so this pipeline does not turn better into good.",
              "Do not use one pipeline for every task. Sentiment must keep not."
            ]
          }
        ]
      },
      {
        "id": "w02-phrase",
        "conceptIds": [
          "c.phrase-matching",
          "c.phrase-matcher",
          "c.en-core-web-sm",
          "c.model-parameters"
        ],
        "heading": "Phrase matching finds a list you already wrote",
        "takeaway": "Phrase matching finds multi-word phrases that you listed in advance. It cannot find a phrase or a spelling that you did not list.",
        "builds": {
          "id": "c.tokenization",
          "text": "PhraseMatcher compares token sequences, not raw characters."
        },
        "blocks": [
          {
            "type": "steps",
            "label": "Match a phrase list",
            "items": [
              "Load <code>en_core_web_sm</code> and build a <code>PhraseMatcher</code> on its vocab.",
              "Lowercase each phrase and the document.",
              "Add the patterns under one label, then run the matcher.",
              "List a spelling variant yourself. The matcher will not invent it."
            ]
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Match four phrases on the lowercased spend sentence (live lab).",
            "source": "nlp = spacy.load(\"en_core_web_sm\")\nmatcher = PhraseMatcher(nlp.vocab)\nphrases = [\"machine learning\", \"natural language processing\", \"New York\", \"credit card\"]\npatterns = [nlp(text.lower()) for text in phrases]\nmatcher.add(\"TECH_PHRASES\", patterns)\nsentence = (\n    \"I love to spend lots of money using my credit card \"\n    \"on natural language processing and Machine Learning \"\n    \"courses while eating food in New York.\"\n)\ndoc = nlp(sentence.lower())\nmatches = matcher(doc)"
          },
          {
            "type": "example",
            "title": "Four phrases in a spend sentence",
            "given": "The phrases are machine learning, natural language processing, New York, and credit card. The document is the lowercased spend sentence.",
            "steps": [
              "Lowercase the phrases and the document.",
              "Match token sequences, not raw characters.",
              "Read each hit span."
            ],
            "result": "The hits are credit card, natural language processing, machine learning, and new york."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "There is no ignore-case flag. Lowercase the phrase and the document.",
              "Use phrase matching when the vocabulary is controlled and precision matters more than recall.",
              "<code>en_core_web_sm</code> is the small English model. It has fewer parameters, so it loads faster. A model parameter is a weight."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The instructor blames letter case after the text was already lowercased. A broken token sequence is the plausible cause.",
              "A spelling variant such as Delhi and Dilli does not match unless you list both."
            ]
          }
        ]
      }
    ]
  },
  "quick": {
    "keyIdeas": [
      "<b>Text cleaning</b> removes HTML, symbols, and extra spaces. <b>Text preprocessing</b> then does the language steps. Text noise is text that adds no meaning.",
      "<b>Tokenisation</b> splits text into units. NLTK gives <b>word tokenisation</b> through <code>word_tokenize</code>. A regular expression removes noise before that split.",
      "<b>Stopwords</b> such as the, is, and of are a design choice. <b>Custom stopwords</b> add domain words.",
      "<b>Stemming</b> cuts a word with rules. The <b>Porter stemmer</b> maps studies to studi and running to run.",
      "<b>Lemmatisation</b> returns a dictionary form. <b>POS-aware lemmatisation</b> needs a tag, or running stays running. The spaCy lemmatiser reads <code>token.lemma_</code>.",
      "<b>Case folding</b> lowercases text before the lists. A <b>preprocessing pipeline</b> then cleans, tokenises, drops stopwords, and lemmatises.",
      "<b>Task-aware preprocessing</b> keeps not for sentiment. <b>Phrase matching</b> with en_core_web_sm finds phrases that you listed in advance.",
      "Start with <b>spaCy</b>. Use <b>NLTK</b> as a second tool."
    ],
    "formulas": [
      {
        "label": "Preprocessing pipeline",
        "latex": "t' = \\mathrm{lemma}(\\mathrm{drop}(\\mathrm{tokenize}(\\mathrm{clean}(t))))"
      }
    ],
    "traps": [
      "Replace a whitespace run with one space. An empty replacement glues the words.",
      "Do not drop not from a sentiment sentence. This movie is not good flips if not goes.",
      "Porter maps programmer to programm. That string is the real stem.",
      "Lowercase both sides of a phrase match. There is no ignore-case flag.",
      "Do not stem with spaCy. Use a lemma."
    ],
    "recall": [
      {
        "q": "What is the lab pipeline order?",
        "a": "Lowercase and clean, then tokenise, drop stopwords, and lemmatise as a noun."
      },
      {
        "q": "What does Porter return for studies, running, and better?",
        "a": "studi, run, and better."
      },
      {
        "q": "Which tags turn better into good and running into run?",
        "a": "pos a for better, and pos v for running. With no tag, running stays running."
      },
      {
        "q": "What tokens remain from the AI sentence?",
        "a": "natural, language, processing, exciting, field, and ai."
      },
      {
        "q": "Why can Machine Learning miss a lowercase pattern?",
        "a": "There is no ignore-case flag. Lowercase the phrase and the document."
      }
    ]
  }
};
