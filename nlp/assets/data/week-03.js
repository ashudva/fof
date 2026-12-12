window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-03"] = {
  week: 3,
  title: "POS Tagging and NER",
  module: "Foundations",
  overview: "This week labels each word with a grammatical role, then finds the real-world things in the sentence. You compare NLTK, spaCy, and Flair on the same text. The live lab then pulls JSON objects out of a mixed reply.",
  bigIdea: "A tag depends on the sentence, and the right library is the one that fits your speed and your need for accuracy.",
  detailed: {
    sections: [
      {
        id: "w03-pos",
        conceptIds: ["c.pos-tagging", "c.contextual-pos", "c.ex-book-pos"],
        heading: "The tag depends on the sentence",
        body: {
          what: "Part-of-speech tagging assigns a grammatical category to each word. Contextual part of speech means the tag comes from the sentence, not from a dictionary.",
          why: "The same spelling can be a verb in one sentence and a noun in the next. A dictionary lookup will miss that change.",
          how: [
            "Tag Natural language processing is fascinating as adjective, noun, noun, verb, adjective.",
            "Tag book as a verb in I will book a ticket.",
            "Tag book as a noun in Read this book."
          ]
        },
        example: {
          title: "book is a verb and a noun",
          given: "The two sentences are I will book a ticket and Read this book.",
          steps: [
            "Read book in the first sentence as the action.",
            "Read book in the second sentence as the object.",
            "Assign the tag from the sentence, not from a word list."
          ],
          result: "The first book is a verb. The second book is a noun."
        },
        pitfalls: [
          "Instructor stress: the tag is not a dictionary lookup.",
          "Do not keep one tag for book in every sentence."
        ]
      },
      {
        id: "w03-spacy-pos",
        conceptIds: ["c.spacy-pos", "c.dependency-parsing", "c.displacy"],
        heading: "spaCy labels the role and the link",
        body: {
          what: "spaCy POS tags use token.pos_ for the label. token.pos is a numeric id, such as 95, 87, or 100.",
          why: "Dependency parsing links a word to the word it depends on. displaCy draws that tree.",
          how: [
            "Load the small English model and read token.pos_ for each token.",
            "On I will book a ticket, book links to I and to ticket.",
            "Mark will as the auxiliary, and link ticket to a.",
            "On Read this book, book links to this, and read links to book.",
            "In a notebook, call displacy.render. Do not call displacy.serve."
          ]
        },
        example: {
          title: "Two book sentences in spaCy",
          given: "The sentences are I will book a ticket. and Read this book!",
          steps: [
            "Print token.text and token.pos_ for the first sentence.",
            "Print the same pair for the second sentence."
          ],
          result: "The first book is VERB. The second book is NOUN. The other labels are PRON, AUX, DET, and PUNCT."
        },
        code: {
          lang: "python",
          caption: "Print coarse labels with token.pos_ (lab L02 spaCy).",
          source: `nlp = spacy.load("en_core_web_sm")
doc = nlp("I will book a ticket.")
for token in doc:
    print(token.text, token.pos_)`
        },
        pitfalls: [
          "In a notebook, warning W011 says to use displacy.render, not displacy.serve.",
          "Do not read token.pos as the label. That value is a number. The label is token.pos_."
        ]
      },
      {
        id: "w03-nltk-pos",
        conceptIds: ["c.penn-treebank", "c.nltk-pos", "c.averaged-perceptron-tagger", "c.upenn-tagset"],
        heading: "NLTK prints Penn Treebank tags",
        body: {
          what: "NLTK POS tagging calls pos_tag after word_tokenize. The Penn Treebank tagset supplies those labels.",
          why: "upenn_tagset returns the gloss for one tag. DT is a determiner, NN is a common noun, and VBZ is a present verb for a third person.",
          how: [
            "Download punkt_tab, averaged_perceptron_tagger_eng, and tagsets_json.",
            "Call nltk.help.upenn_tagset with the tag you need.",
            "Treat the averaged perceptron tagger as a pre-trained model. It does not learn during the call."
          ]
        },
        example: {
          title: "book prints as NN",
          given: "The sentence is I will book a ticket. A second sentence starts with NLTK is a powerful library.",
          steps: [
            "Tag the book sentence with pos_tag.",
            "Tag the NLTK sentence with pos_tag.",
            "Read NN, VBZ, DT, JJ, and IN from the Penn set."
          ],
          result: "The lab prints book as NN. The lesson tag is VERB. NLTK itself is NNP, is is VBZ, and powerful is JJ."
        },
        code: {
          lang: "python",
          caption: "Tag the book sentence and the NLTK sentence (lab L02 NLTK).",
          source: `book = nltk.pos_tag(word_tokenize("I will book a ticket."))
sentence = nltk.pos_tag(word_tokenize("NLTK is a powerful library for natural language processing."))`
        },
        visual: {
          widget: "compare",
          title: "spaCy marks book as VERB and NLTK prints NN",
          caption: "Same sentence, two tag sets.",
          alt: "In I will book a ticket, spaCy prints VERB and the NLTK lab prints NN. VERB matches the lesson.",
          conceptIds: ["c.spacy-pos", "c.nltk-pos", "c.ex-book-pos"],
          params: {
            options: ["spaCy", "NLTK"],
            criteria: [
              { label: "book in I will book", values: ["VERB", "NN"], best: 0 },
              { label: "Tag set", values: ["Coarse label", "Penn Treebank"] },
              { label: "Learns on this call", values: ["No", "No"] }
            ]
          }
        },
        pitfalls: [
          "Instructor stress: the tagger is pre-trained. It does not learn a new tag during the call.",
          "The lab prints book as NN in I will book a ticket. The verb tag matches the lesson and spaCy. The correct label is VERB.",
          "The instructor agrees when a student calls this tagger a multi-layer perceptron. Do not use that name. The model is an averaged perceptron.",
          "NLTK tags will as MD. spaCy tags the same word as AUX."
        ]
      },
      {
        id: "w03-flair-pos",
        conceptIds: ["c.flair-pos", "c.flair"],
        heading: "Flair prints Penn tags after predict",
        body: {
          what: "Flair POS tagging loads SequenceTagger with pos, wraps the text in a Sentence, and calls predict.",
          why: "<a href=\"#c.flair\">Flair</a> is the library from week 1. The same tag list is also on <a href=\"#c.hugging-face\">Hugging Face</a>.",
          how: [
            "Load SequenceTagger with pos.",
            "Call predict before you read the tags.",
            "Read Penn tags from to_tagged_string."
          ]
        },
        example: {
          title: "Natural Language Processing as proper nouns",
          given: "The sentence is Flair is a great library for Natural Language Processing. You must check it out!",
          steps: [
            "Load the pos tagger and call predict.",
            "Read the tag on Natural, Language, and Processing."
          ],
          result: "Those three words are NNP. Flair is NNP, is is VBZ, great is JJ, must is MD, and check is VB. library is NN, for is IN, You is PRP, and out is RP."
        },
        code: {
          lang: "python",
          caption: "Tag one Flair sentence (lab L02 Flair).",
          source: `tagger = SequenceTagger.load("pos")
sentence = Sentence("Flair is a great library for Natural Language Processing. You must check it out!")
tagger.predict(sentence)
print(sentence.to_tagged_string())`
        },
        pitfalls: [
          "spaCy and NLTK tag review as a noun. Flair tags it as a verb. The verb was the intended reading.",
          "Libraries disagree because the training text and the configuration differ.",
          "Instructor stress: start with spaCy when you need a first tagger."
        ]
      },
      {
        id: "w03-ner",
        conceptIds: ["c.ner", "c.named-entity-types", "c.ner-vs-pos", "c.ner-ambiguity"],
        heading: "A named entity is a thing in the world",
        body: {
          what: "Named entity recognition finds a real-world thing and its named entity type. The usual questions are who, what, where, and when.",
          why: "The NER and POS difference is role versus type. A word can be a noun and still be an organization. Entity ambiguity means one name can be a person, a place, or an organization.",
          how: [
            "Use the POS tag and the dependency link as clues.",
            "Assign a type such as PERSON, ORG, GPE, DATE, or MONEY.",
            "Treat Apple as a noun and as an organization in Apple released a new product in India."
          ]
        },
        example: {
          title: "A person, an organization, and an open name",
          given: "Sundar Pichai is the CEO of Google. Washington can be a person, a place, or an organization.",
          steps: [
            "Mark Sundar Pichai as PERSON.",
            "Mark Google as ORG.",
            "Keep Washington open until the sentence picks one type."
          ],
          result: "The first sentence has a person and an organization. The string Washington still needs its sentence."
        },
        table: {
          headers: ["Type", "What it marks"],
          rows: [
            ["PERSON", "A person"],
            ["ORG", "A company, an agency, or another organization"],
            ["GPE", "A country, a city, or another place"],
            ["MONEY", "A monetary value"],
            ["DATE", "A date or a period"]
          ]
        },
        pitfalls: [
          "Instructor stress: the tags are metadata, so a later model can see the role and the link.",
          "A boundary can be unclear. Do not guess a span the sentence does not support.",
          "Do not treat the POS tag as the entity type. Apple can be a noun and an organization."
        ]
      },
      {
        id: "w03-spacy-ner",
        conceptIds: ["c.spacy-ner", "c.ex-apple-ner"],
        heading: "spaCy reads entities from doc.ents",
        body: {
          what: "spaCy NER walks doc.ents after the small English model parses the text. Each item has text and a label_.",
          why: "The gloss from spacy.explain tells you what the label means. ORG is an organization, GPE is a place, and MONEY is a monetary value.",
          how: [
            "Join the two lab sentences with no space after billion.",
            "Loop over doc.ents and print the text and the label.",
            "Call spacy.explain when you need the gloss."
          ]
        },
        example: {
          title: "Apple buys a startup",
          given: "Apple is looking at buying a U.K. startup for $1 billion.Elon Musk mentioned that the deal might close by December 2026.",
          steps: [
            "Parse the joined text with the small English model.",
            "Read each entity label."
          ],
          result: "Apple is ORG, U.K. is GPE, $1 billion is MONEY, Elon Musk is PERSON, and December 2026 is DATE."
        },
        code: {
          lang: "python",
          caption: "List spaCy entities on the joined Apple text (lab L03 spaCy).",
          source: `text = (
    "Apple is looking at buying a U.K. startup for $1 billion."
    "Elon Musk mentioned that the deal might close by December 2026."
)
doc = nlp(text)
for ent in doc.ents:
    print(ent.text, ent.label_)`
        },
        pitfalls: [
          "The two sentences have no space after billion. spaCy still separates the person from the money.",
          "Do not copy a pasted note that gives spaCy a convolutional network. The lesson names a different model."
        ]
      },
      {
        id: "w03-nltk-ner",
        conceptIds: ["c.nltk-ner", "c.ne-chunk", "c.outside-tag"],
        heading: "NLTK chunks entities after the POS tag",
        body: {
          what: "NLTK NER calls ne_chunk on the output of pos_tag. The outside entity tag is O, and a token with O is not an entity.",
          why: "The chunker uses five classes: GPE, PERSON, ORGANIZATION, LOCATION, and FACILITY. You still need the POS tag first.",
          how: [
            "Download punkt_tab, averaged_perceptron_tagger_eng, words, and maxent_ne_chunker_tab.",
            "Tokenise, tag the POS, then call ne_chunk.",
            "Read a Tree node as an entity. Read a bare token as O."
          ]
        },
        example: {
          title: "NLTK marks Apple as GPE",
          given: "The text is the same joined Apple sentence.",
          steps: [
            "Tag the POS, then call ne_chunk.",
            "Read the chunk label on Apple and on Musk."
          ],
          result: "The lab shows Apple as GPE with POS NNP, and Musk as PERSON. A company should be ORG, which is the spaCy label."
        },
        code: {
          lang: "python",
          caption: "Chunk entities after the POS tag (lab L03 NLTK).",
          source: `ne_tree = ne_chunk(pos_tag(word_tokenize(text)))
for chunk in ne_tree:
    if isinstance(chunk, Tree):
        print(chunk)`
        },
        visual: {
          widget: "steps",
          title: "NLTK finds an entity only after the POS tag",
          caption: "Three calls, in this order, on the Apple text.",
          alt: "Tokenise, then tag the part of speech, then chunk. A bare token is O, and a Tree node is an entity.",
          conceptIds: ["c.nltk-ner", "c.ne-chunk", "c.outside-tag"],
          params: {
            itemsLabel: "Output",
            steps: [
              { label: "Tokenise", detail: "Split the joined Apple text into words.", items: ["word_tokenize"], role: "data" },
              { label: "Tag the POS", detail: "Apple is NNP in this lab.", items: ["pos_tag", "NNP"], role: "primary" },
              { label: "Chunk", detail: "ne_chunk builds a tree. O means outside.", items: ["ne_chunk", "O"], role: "model" },
              { label: "Read the type", detail: "The lab says GPE for Apple. ORG is the company type.", items: ["GPE", "ORG"], role: "cost" }
            ]
          }
        },
        pitfalls: [
          "The lab tags Apple as GPE. A company should be ORG. spaCy uses ORG on this sentence.",
          "The spoken line swaps the POS tag and the entity tag for Apple. The lab shows POS NNP and entity GPE.",
          "Do not skip the POS tag. ne_chunk needs those tags."
        ]
      },
      {
        id: "w03-flair-ner",
        conceptIds: ["c.flair-ner"],
        heading: "Flair spans stay empty until you call predict",
        body: {
          what: "Flair NER loads SequenceTagger with ner and reads get_spans after predict.",
          why: "The span is wrong when the two sentences have no space. The person and the money must stay apart.",
          how: [
            "Load SequenceTagger with ner.",
            "Call predict, then get_spans('ner').",
            "Reject a span that glues the money to the person."
          ]
        },
        example: {
          title: "The third span glues two names",
          given: "The text is the joined Apple sentence, with no space after billion.",
          steps: [
            "Call predict, then get_spans.",
            "Read the score on Apple and on U.K.",
            "Read the third span."
          ],
          result: "Apple is ORG at 0.9987, and U.K. is LOC at 0.9987. The third span is billion.Elon Musk as ORG at 0.9429, and that span is wrong."
        },
        code: {
          lang: "python",
          caption: "Read Flair entity spans after predict (lab L03 Flair).",
          source: `ner_model = SequenceTagger.load("ner")
sentence = Sentence(text)
ner_model.predict(sentence)
for entity in sentence.get_spans("ner"):
    print(entity)`
        },
        pitfalls: [
          "Call predict before get_spans. Without that call, the spans stay empty.",
          "The third span glues the money to the person and calls the pair ORG. There is no space. The person and the money are separate.",
          "The lesson names tags such as S-ORG and B-PER. It does not define those letters."
        ]
      },
      {
        id: "w03-choice",
        conceptIds: ["c.library-comparison", "c.spacy-transition-parser", "c.bloom-embedding", "c.flair-bilstm-crf", "c.flair-embedding", "c.speed-accuracy-tradeoff", "c.pretrained-nlp-model"],
        heading: "Pick the library for speed or for accuracy",
        body: {
          what: "The NLTK, spaCy, and Flair choice is a speed and accuracy trade-off. A pre-trained NLP model does not learn during the call.",
          why: "The spaCy transition parser is a shallow feedforward network with Bloom embeddings. Flair uses a Bi-LSTM-CRF and a Flair embedding, which is a contextual string embedding. A later week teaches the <a href=\"#c.word-embedding\">word embedding</a> and <a href=\"#c.lstm\">long short-term memory</a>. The string embedding can separate <a href=\"#c.polysemy\">polysemy</a>.",
          how: [
            "Use NLTK when you are learning the steps.",
            "Use spaCy when the text is large and you need speed.",
            "Use Flair when you can spend time for a higher score.",
            "Do not expect any of the three to learn a new tag on this call."
          ]
        },
        example: {
          title: "A large pile of tweets",
          given: "You must tag a large pile of short texts before a deadline.",
          steps: [
            "Pick spaCy when speed matters more than the last fraction of accuracy.",
            "Pick Flair when you can wait and you need the higher score.",
            "Pick NLTK when the goal is to see each step."
          ],
          result: "spaCy is the production default in this lesson. Flair is often the most accurate of the three, and it is heavier."
        },
        visual: {
          widget: "compare",
          title: "NLTK teaches, spaCy is fastest, and Flair scores higher",
          caption: "Use the lesson comparison, not the pasted note in the NER lab.",
          alt: "NLTK is for learning. spaCy is fastest. Flair sits in the middle on speed and is the choice when you can wait.",
          conceptIds: ["c.library-comparison", "c.speed-accuracy-tradeoff"],
          params: {
            options: ["NLTK", "spaCy", "Flair"],
            criteria: [
              { label: "Best use", values: ["Learn the steps", "Production speed", "Higher score"] },
              { label: "Speed", values: ["Slowest", "Fastest", "In the middle"], best: 1 },
              { label: "Model", values: ["Classical pipeline", "Shallow feedforward", "Bi-LSTM-CRF"] },
              { label: "Learns now", values: ["No", "No", "No"] }
            ]
          }
        },
        pitfalls: [
          "Instructor stress: start with spaCy. Flair is heavy, and many peers do not know it.",
          "A pasted NER note says spaCy uses a convolutional network or a transformer. The lesson says a shallow feedforward network.",
          "The video says Flair has a higher F1 score than spaCy. It does not give the number.",
          "These models are pre-trained. They do not learn during the call."
        ]
      },
      {
        id: "w03-json",
        conceptIds: ["c.extract-json", "c.re-search", "c.re-dotall", "c.greedy-match", "c.re-finditer", "c.extract-all-json", "c.extract-merged-json", "c.ex-alice-json", "c.ex-two-json"],
        heading: "Pull JSON out of a mixed reply",
        body: {
          what: "Extract JSON from text finds a brace span in a reply and loads it. re.search returns the first match, and re.DOTALL lets the dot match a newline.",
          why: "A model reply mixes prose and JSON, and the pipeline needs the dict. The pattern is a <a href=\"#c.regex\">regular expression</a> from week 2. A greedy match uses .*, and that span can cover two objects.",
          how: [
            "Escape the braces in a raw string, and pass re.DOTALL.",
            "On the Alice profile, the greedy search returns name Alice, age 30, and the email.",
            "On two objects, switch to re.finditer with a non-greedy brace pattern.",
            "Skip a block that is not valid JSON.",
            "Merge into one dict. A later key replaces the same earlier key.",
            "A fenced block with score 0.92 still loads. Domain jargon can need <a href=\"#c.fine-tuning\">fine-tuning</a>, and a later week owns that step."
          ]
        },
        formula: [
          {
            label: "Greedy and non-greedy JSON spans",
            latex: "\\{.*\\} \\quad \\text{versus} \\quad \\{.*?\\}",
            where: [
              "\\(\\{.*\\}\\): greedy, from the first brace to the last brace",
              "\\(\\{.*?\\}\\): non-greedy, one object at a time"
            ]
          }
        ],
        example: {
          title: "Two objects make the greedy load fail",
          given: "The text contains {\"status\": \"ok\"} and {\"error\": null}, with other words around them.",
          steps: [
            "Call extract_json_from_text with the greedy pattern.",
            "Watch json.loads fail on the joined span.",
            "Call re.finditer with the non-greedy pattern.",
            "Merge the two dicts into one."
          ],
          result: "The greedy helper returns an empty dict. finditer returns status ok, then error None. The merge keeps both keys."
        },
        code: {
          lang: "python",
          caption: "Collect every JSON object with a non-greedy pattern (live lab).",
          source: `def extract_all_json_from_text(text):
    results = []
    for match in re.finditer(r"\\{.*?\\}", text, re.DOTALL):
        try:
            results.append(json.loads(match.group()))
        except json.JSONDecodeError:
            continue
    return results`
        },
        visual: {
          widget: "compare",
          title: "A greedy span fails when the text has two objects",
          caption: "Use the non-greedy pattern with finditer for more than one object.",
          alt: "A greedy pattern returns an empty dict on two JSON objects. A non-greedy pattern returns each object.",
          conceptIds: ["c.greedy-match", "c.re-finditer", "c.extract-json"],
          params: {
            options: ["Greedy .*", "Non-greedy .*?"],
            criteria: [
              { label: "One object", values: ["Returns the dict", "Returns the dict"] },
              { label: "Two objects", values: ["Returns {}", "Returns each object"], best: 1 },
              { label: "Call", values: ["re.search", "re.finditer"] }
            ]
          }
        },
        pitfalls: [
          "Instructor stress: do not memorize patterns. Use a cheat sheet. JSON is the main regex use in this lab.",
          "A greedy match on two JSON objects returns an empty dict. json.loads cannot read the joined span.",
          "ABCD inside braces is not valid JSON. The helper returns an empty dict, and that pattern does not match the profile example.",
          "A JSON true becomes True in Python. The laptop example has price 999 and in_stock True."
        ]
      }
    ]
  },
  quick: {
    keyIdeas: [
      "Part-of-speech tagging assigns a grammatical category. Contextual part of speech means the tag depends on the sentence.",
      "spaCy POS tags use token.pos_ for the label. NLTK POS tagging uses the Penn Treebank tagset, so book can print as NN.",
      "Flair POS tagging loads a SequenceTagger. Dependency parsing links words, and displaCy draws the tree.",
      "Named entity recognition finds a real-world thing and a named entity type. The NER and POS difference is role versus type.",
      "spaCy NER reads doc.ents. NLTK NER uses ne_chunk after a POS tag. Flair NER uses a separate tagger.",
      "The NLTK, spaCy, and Flair choice is a speed and accuracy trade-off. A pre-trained NLP model does not learn during the call.",
      "Extract JSON from text uses re.search. A greedy match spans two objects, so use a non-greedy pattern."
    ],
    formulas: [
      {
        label: "Greedy and non-greedy JSON spans",
        latex: "\\{.*\\} \\quad \\text{versus} \\quad \\{.*?\\}"
      }
    ],
    traps: [
      "Do not tag book from a dictionary. In I will book a ticket, book is a verb.",
      "NLTK prints NN for that verb. The lesson tag is VERB.",
      "Do not call Apple a place. In the acquisition sentence the company is ORG.",
      "A greedy match on two JSON objects returns an empty dict.",
      "In a notebook, call displacy.render. Do not call displacy.serve."
    ],
    recall: [
      { q: "What does token.pos_ return?", a: "The label, such as VERB. token.pos is a number." },
      { q: "What does NLTK print for book in I will book a ticket?", a: "NN. spaCy prints VERB, and VERB matches the lesson." },
      { q: "What are the spaCy labels on the Apple sentence?", a: "Apple is ORG, U.K. is GPE, $1 billion is MONEY, Elon Musk is PERSON, and December 2026 is DATE." },
      { q: "When do you pick spaCy, Flair, or NLTK?", a: "spaCy for speed, Flair for a higher score when you have time, and NLTK to learn the steps." },
      { q: "Why does the greedy helper return an empty dict on two objects?", a: "The greedy span covers both objects, and json.loads then fails." }
    ]
  }
};
