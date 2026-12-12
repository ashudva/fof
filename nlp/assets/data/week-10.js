window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-10"] = {
  week: 10,
  title: "Text Classification",
  module: "Applications and LLMs",
  overview: "This week asks how to assign a known label to text. Sentiment analysis labels tone, and precision, recall, and the F1 score show when accuracy is not enough. A spam lab puts the same metrics on an imbalanced message file.",
  bigIdea: "Text classification assigns a known label, and the confusion matrix tells you which mistakes the accuracy score hides.",
  detailed: {
    sections: [
      {
        id: "w10-sentiment",
        conceptIds: ["c.text-classification", "c.sentiment-analysis", "c.document-sentiment", "c.sentence-sentiment", "c.absa", "c.sarcasm", "c.context-dependent-sentiment"],
        heading: "Sentiment analysis labels tone",
        body: {
          what: "Text classification assigns a predefined label to a document. Sentiment analysis is the case that labels emotional tone as positive, negative, or neutral.",
          why: "A person cannot read every email or review. A classifier applies the same label rule at scale, for spam, language, intent, topic, or tone.",
          how: [
            "Use document-level sentiment for one label on a whole text, such as a movie review.",
            "Use sentence-level sentiment when each sentence can differ.",
            "Use aspect-based sentiment analysis when one sentence holds two tones.",
            "Treat sarcasm as a negative meaning in positive words.",
            "Read context-dependent sentiment from the domain, not from the word alone."
          ]
        },
        example: {
          title: "Food and service in one review",
          given: "The review is: The food was great, but the service was slow.",
          steps: [
            "Find the two aspects, food and service.",
            "Mark food as positive.",
            "Mark service as negative."
          ],
          result: "Aspect-based sentiment analysis keeps both labels. One document label would hide one of them."
        },
        table: {
          headers: ["Level", "What it labels"],
          rows: [
            ["Document", "The whole text"],
            ["Sentence", "Each sentence"],
            ["Aspect", "The thing the tone is about"]
          ]
        },
        pitfalls: [
          "Instructor stress: this week is classification. The next week, topic modelling, is clustering.",
          "Oh great, my flight is delayed again uses positive words for a negative meaning. Do not score it from the word great alone.",
          "The plot was unpredictable is positive for a thriller and negative for a driving manual.",
          "A <a href=\"#c.negation\">negation problem</a> can make not bad look negative to a word list. <a href=\"#c.polysemy\">Polysemy</a> can make long positive for a battery and negative for a wait."
        ]
      },
      {
        id: "w10-vader",
        conceptIds: ["c.vader", "c.compound-score", "c.vader-rules", "c.ex-vader-labels"],
        heading: "VADER scores a lexicon",
        body: {
          what: "VADER is a rule-based sentiment model in NLTK, tuned for social media text. The compound score is its normalized tone from -1 to +1.",
          why: "A lexicon can run without a GPU, and you can point at the word scores that produced the label.",
          how: [
            "Download the VADER lexicon and build a SentimentIntensityAnalyzer.",
            "Read scores['compound'].",
            "Call the text positive when the compound score is at least 0.05.",
            "Call it negative when the compound score is at most -0.05.",
            "Call every other score neutral.",
            "Raise the score for capitals, extra exclamation marks, and degree words such as extremely.",
            "Let the word but shift weight onto the second clause."
          ]
        },
        example: {
          title: "Five shared sentences",
          given: "The same five sentences go to VADER, the transformer pipeline, Flair, and spaCy.",
          steps: [
            "Score I love this product! The compound score is 0.6696, so the label is positive. The parts are negative 0.0, neutral 0.308, and positive 0.692.",
            "Score This is the worst experience ever. The label is negative.",
            "Score The movie was okay, nothing special. VADER calls it negative.",
            "Score I usually hate waiting, but this was worth it! The compound score is 0.0, so the label is neutral.",
            "Score The food was good but the service was terrible. The compound score is -0.4939, so the label is negative."
          ],
          result: "The video gives Good a valence of +1.9 and Horrible a valence of -2.5. GOOD outscores good, and Good!!! outscores Good."
        },
        code: {
          lang: "python",
          caption: "Compound score thresholds from the VADER lab.",
          source: `sia = SentimentIntensityAnalyzer()
scores = sia.polarity_scores(text)
compound = scores["compound"]
if compound >= 0.05:
    sentiment = "Positive"
elif compound <= -0.05:
    sentiment = "Negative"
else:
    sentiment = "Neutral"`
        },
        pitfalls: [
          "Instructor stress: you choose the 0.05 cutoffs. They are not fixed laws.",
          "The video says greater than 0.05 and less than -0.05. The lab uses >= 0.05 and <= -0.05. A score of exactly 0.05 is positive in the lab.",
          "A compound score of 0 is neutral. Do not call it negative.",
          "The word but puts more weight on the second clause. The waiting sentence is still neutral because the two halves cancel."
        ]
      },
      {
        id: "w10-pipeline",
        conceptIds: ["c.hf-sentiment-pipeline", "c.token-truncation", "c.vader-bert-tradeoff"],
        heading: "A transformer pipeline reads the sentence",
        body: {
          what: "The Hugging Face sentiment pipeline scores the whole sentence, not a bag of word valences. The VADER and BERT tradeoff is speed and a readable lexicon against higher accuracy and a black box.",
          why: "Sarcasm and negation need the words around the target word. A sentence model can keep that context. VADER cannot.",
          how: [
            "Call pipeline('sentiment-analysis'). The lab does not pass a model name.",
            "Pass truncation=True so a text longer than 512 tokens still runs.",
            "Read result[0]['label'] and result[0]['score'].",
            "Use VADER for social media monitoring when you need a fast, readable score.",
            "Use the pipeline when a wrong label is costly, such as support-ticket routing."
          ]
        },
        example: {
          title: "Where the pipeline disagrees with VADER",
          given: "The waiting sentence is I usually hate waiting, but this was worth it!",
          steps: [
            "VADER returns a compound score of 0.0 and the label neutral.",
            "The pipeline returns POSITIVE with confidence 0.9998.",
            "I love this product! is POSITIVE at 0.9999.",
            "The movie was okay, nothing special is NEGATIVE at 0.9925."
          ],
          result: "The pipeline follows the clause after but. VADER cancels the two halves."
        },
        code: {
          lang: "python",
          caption: "Default sentiment pipeline from the BERT lab.",
          source: `sentiment_pipeline = pipeline("sentiment-analysis")
result = sentiment_pipeline(text, truncation=True)
label = result[0]["label"]
score = result[0]["score"]`
        },
        visual: {
          widget: "compare",
          title: "Use VADER for speed and the pipeline for accuracy",
          caption: "The video comparison of the lexicon model and the sentence model.",
          alt: "VADER is fast and readable. The transformer pipeline is slower and more accurate on mixed sentences.",
          conceptIds: ["c.vader-bert-tradeoff", "c.vader", "c.hf-sentiment-pipeline"],
          params: {
            options: ["VADER", "Pipeline"],
            criteria: [
              { label: "What it reads", values: ["Word valences", "The whole sentence"] },
              { label: "Speed", values: ["Fast", "Slower"], best: 0 },
              { label: "Hardware", values: ["No heavy GPU", "Heavy compute"] },
              { label: "Best use", values: ["Social monitoring", "High-accuracy routing"] }
            ],
            scenarios: [
              { label: "Social feed", choose: 0, why: "You need a fast score and a lexicon you can inspect." },
              { label: "Ticket routing", choose: 1, why: "A wrong label is costly, so the sentence model is the better fit." }
            ]
          }
        },
        pitfalls: [
          "The video calls this pipeline BERT. The lab default model is distilbert-base-uncased-finetuned-sst-2-english.",
          "Token truncation cuts input above 512 tokens. It does not change a short sentence.",
          "Do not expect a lexicon explanation from the pipeline. The video calls it a black box."
        ]
      },
      {
        id: "w10-other-tools",
        conceptIds: ["c.flair-sentiment", "c.polarity", "c.subjectivity"],
        heading: "Flair labels tone and spaCy splits polarity",
        body: {
          what: "The Flair sentiment classifier predicts a label and a confidence. Polarity from spaCy TextBlob measures tone from -1 to +1, and subjectivity measures opinion from 0 to 1.",
          why: "The same five sentences show that a third and a fourth tool need not match VADER or the pipeline.",
          how: [
            "Load Flair with Classifier.load('sentiment') and call tagger.predict(sentence).",
            "Load en_core_web_sm and add the spacytextblob pipe.",
            "Read doc._.blob.polarity and doc._.blob.subjectivity.",
            "Treat polarity near -1 as negative and polarity near +1 as positive.",
            "Treat subjectivity near 0 as fact and subjectivity near 1 as opinion."
          ]
        },
        example: {
          title: "Polarity on the shared lines",
          given: "spaCy TextBlob returns a number from -1 to +1. The video often says that number as a percent.",
          steps: [
            "I am feeling very good has polarity 0.90 and subjectivity 0.78. The video says 90 percent and 78 percent.",
            "This is the worst experience ever has polarity -1.",
            "I love this product! has polarity 0.62. The video says 62 percent.",
            "The movie was okay, nothing special has polarity +0.42. The video says 42 percent.",
            "I usually hate waiting, but this was worth it! has polarity about -0.21.",
            "The food was good but the service was terrible has polarity about -0.15."
          ],
          result: "Flair marks I love Delhi as POSITIVE at 99.12 percent. On the waiting sentence, Flair agrees with the pipeline and says POSITIVE."
        },
        code: {
          lang: "python",
          caption: "Flair label and spaCy polarity from the sentiment labs.",
          source: `tagger = Classifier.load("sentiment")
tagger.predict(sentence)
nlp = spacy.load("en_core_web_sm")
nlp.add_pipe("spacytextblob")
doc = nlp(text)
polarity = doc._.blob.polarity
subjectivity = doc._.blob.subjectivity`
        },
        pitfalls: [
          "A polarity of +0.42 is positive. The video calls 42 percent neutral to negative.",
          "The Flair weights are a distilled BERT sentiment model. The download is large.",
          "Subjectivity is not tone. A factual sentence can sit near 0 even when the words look strong."
        ]
      },
      {
        id: "w10-metrics",
        conceptIds: ["c.confusion-matrix", "c.accuracy", "c.precision", "c.recall", "c.f1-score", "c.class-imbalance", "c.ex-search-metrics", "c.roc-auc", "c.llm-response-metrics"],
        heading: "Read errors before you trust accuracy",
        body: {
          what: "A confusion matrix counts true positives, false positives, true negatives, and false negatives. Accuracy, precision, recall, and the F1 score are four ways to read that grid.",
          why: "Accuracy hides a rare class. Class imbalance is the case where one label is much larger than the other, and a near 50-50 split is the balanced reference.",
          how: [
            "Name each cell from the predicted label and the true label.",
            "A false negative is a positive case that the model calls negative.",
            "Divide correct predictions by all predictions to get accuracy.",
            "Divide true positives by true positives plus false positives to get precision.",
            "Divide true positives by true positives plus false negatives to get recall.",
            "Use the F1 score when you need one number that balances precision and recall.",
            "For generated text, the instructor names hallucination, groundedness, faithfulness, coverage, relevance, and coherence.",
            "Groundedness and faithfulness mean the answer stays on the source. Hallucination is the opposite. Week 12 defines the judge."
          ]
        },
        formula: [
          {
            label: "Accuracy",
            latex: "\\frac{\\mathrm{TP}+\\mathrm{TN}}{\\mathrm{TP}+\\mathrm{TN}+\\mathrm{FP}+\\mathrm{FN}}",
            where: [
              "\\(\\mathrm{TP}\\): true positives",
              "\\(\\mathrm{TN}\\): true negatives",
              "\\(\\mathrm{FP}\\): false positives",
              "\\(\\mathrm{FN}\\): false negatives"
            ]
          },
          {
            label: "Precision",
            latex: "\\frac{\\mathrm{TP}}{\\mathrm{TP}+\\mathrm{FP}}",
            where: ["\\(\\mathrm{TP}\\): true positives", "\\(\\mathrm{FP}\\): false positives"]
          },
          {
            label: "Recall",
            latex: "\\frac{\\mathrm{TP}}{\\mathrm{TP}+\\mathrm{FN}}",
            where: ["\\(\\mathrm{TP}\\): true positives", "\\(\\mathrm{FN}\\): false negatives"]
          },
          {
            label: "F1 score",
            latex: "\\frac{2 \\cdot P \\cdot R}{P + R}",
            where: ["\\(P\\): precision", "\\(R\\): recall"]
          }
        ],
        example: {
          title: "A search over four true items",
          given: "The true items are 3, 4, 5, and 8.",
          steps: [
            "Return 3 and 4. Precision is 2/2 = 1. Recall is 2/4 = 0.5.",
            "Return 3, 4, and 9. Precision is 2/3. Recall stays 2/4 = 0.5.",
            "A later return has precision 3/5 and recall 3/4."
          ],
          result: "Precision falls when you add a wrong item. Recall stays flat until you find another true item. If precision and recall are both 1, the fraction without the 2 is 0.5, and the 2 brings the F1 score back to 1."
        },
        visual: {
          widget: "heatmap",
          title: "Eight of the ten dummy labels match",
          caption: "Counts from the ten dummy labels in the confusion-matrix lab.",
          alt: "True negatives are 4 and true positives are 4. There is 1 false positive and 1 false negative.",
          conceptIds: ["c.confusion-matrix", "c.accuracy"],
          params: {
            rows: ["True neg", "True pos"],
            cols: ["Pred neg", "Pred pos"],
            values: [[4, 1], [1, 4]],
            format: "int",
            rowLabel: "True label",
            colLabel: "Predicted label",
            highlight: [1, 0],
            role: "primary"
          }
        },
        pitfalls: [
          "Instructor stress: do not name a cell from its position. Match the predicted label to the true label.",
          "Instructor stress: accuracy fails on imbalanced classes. For a COVID test, raise recall so false negatives fall.",
          "Instructor stress: the factor 2 in the F1 score normalizes the mean. You can need these formulas on the exam.",
          "Precision does not contain false negatives. Do not compute hallucination from this grid. Week 12 defines it."
        ]
      },
      {
        id: "w10-spam",
        conceptIds: ["c.spam-detection", "c.ham", "c.spam-filters", "c.multinomial-nb", "c.message-repair", "c.roc-auc", "c.spam-miss-checks"],
        heading: "Spam detection on an imbalanced file",
        body: {
          what: "Spam detection labels a message as spam or ham. Ham is a legitimate message. The lab encodes spam as 1 and ham as 0.",
          why: "The SMS file is imbalanced, so accuracy alone can look strong while the rare class is the one you care about.",
          how: [
            "Filters can read the message body, the email header, a hand-written rule, or a trained model.",
            "Merge stray cells into the message before you drop empty columns.",
            "Vectorize with CountVectorizer and classify with Multinomial Naive Bayes.",
            "Compare train ROC AUC with test ROC AUC. A small gap means the fit is generalized.",
            "A <a href=\"#c.word-cloud\">word cloud</a> draws spam tokens, and the size of a word is its frequency."
          ]
        },
        example: {
          title: "SMS counts and two sample lines",
          given: "The file has 5169 rows and 5 columns. Ham is 4516 rows (87.37 percent). Spam is 653 rows (12.63 percent).",
          steps: [
            "The three extra columns are mostly empty: about 5126, 5159, and 5164 missing values. Some filled cells hold the rest of the message, such as a PO Box line.",
            "After the merge, the message count matches the row count.",
            "Free Tickets for IPL!!!! is Spam.",
            "Hi how are you? is Ham."
          ],
          result: "Test precision, recall, accuracy, and F1 are about 0.985. Train ROC AUC is about 0.971 and test ROC AUC is about 0.954."
        },
        code: {
          lang: "python",
          caption: "Count vectorizer and Multinomial Naive Bayes from the spam lab.",
          source: `classifier = Pipeline([
    ("vectorizer", CountVectorizer()),
    ("nb", MultinomialNB()),
])
prediction = classifier.predict([email_msg])`
        },
        visual: {
          widget: "bar",
          title: "Spam is 653 of 5169 messages",
          caption: "Ham and spam counts from the SMS file in the spam lab.",
          alt: "Ham has 4516 messages. Spam has 653 messages, which is 12.63 percent of the file.",
          conceptIds: ["c.spam-detection", "c.class-imbalance", "c.ham"],
          params: {
            categories: ["Ham", "Spam"],
            values: [4516, 653],
            highlight: "Spam",
            format: "int",
            xLabel: "Messages",
            role: "cost"
          }
        },
        pitfalls: [
          "Instructor stress: do not delete a null column on sight. In this file the extra cells can hold the rest of the text.",
          "Instructor stress: similar train and test ROC curves mean the model is not overfit.",
          "If a greeting is labeled spam, check the labels, the training size, the examples of that greeting, and the class balance.",
          "On a product-review page, the instructor says Hi how are you? should be spam. In this SMS lab it is ham."
        ]
      }
    ]
  },
  quick: {
    keyIdeas: [
      "Text classification assigns a predefined label. Sentiment analysis labels tone as positive, negative, or neutral. Document-level sentiment labels the whole text. Aspect-based sentiment analysis can keep two tones in one sentence.",
      "VADER is a lexicon model. The compound score runs from -1 to +1. At least 0.05 is positive, and at most -0.05 is negative. VADER intensity rules raise capitals, exclamation marks, and degree words, and the word but shifts weight to the second clause.",
      "The Hugging Face sentiment pipeline scores the whole sentence. The VADER and BERT tradeoff is a fast readable lexicon against a slower black box. The lab default is DistilBERT, and the video calls that pipeline BERT.",
      "Polarity from spaCy TextBlob runs from -1 to +1. A confusion matrix counts true positives, false positives, true negatives, and false negatives. Read each cell from the labels.",
      "Accuracy divides correct predictions by all predictions and fails under class imbalance. Precision is true positives over predicted positives. Recall is true positives over real positives. The F1 score balances precision and recall.",
      "Spam detection labels spam or ham. Multinomial Naive Bayes classifies count vectors. In the SMS file, spam is 653 of 5169 messages, which is 12.63 percent."
    ],
    formulas: [
      { label: "Accuracy", latex: "\\frac{\\mathrm{TP}+\\mathrm{TN}}{\\mathrm{TP}+\\mathrm{TN}+\\mathrm{FP}+\\mathrm{FN}}" },
      { label: "Precision", latex: "\\frac{\\mathrm{TP}}{\\mathrm{TP}+\\mathrm{FP}}" },
      { label: "Recall", latex: "\\frac{\\mathrm{TP}}{\\mathrm{TP}+\\mathrm{FN}}" },
      { label: "F1 score", latex: "\\frac{2 \\cdot P \\cdot R}{P + R}" }
    ],
    traps: [
      "Do not name a confusion-matrix cell from its corner. Match the predicted label to the true label.",
      "Precision does not include false negatives. Use recall when a missed positive is the costly error.",
      "A compound score of 0 is neutral. Positive starts at 0.05, and negative starts at -0.05.",
      "A polarity of +0.42 is positive. The video calls that 42 percent result neutral to negative.",
      "Accuracy looks strong when ham is 87 percent of the rows. Check recall on the rare spam class."
    ],
    recall: [
      { q: "What does aspect-based sentiment analysis add?", a: "It links each tone to the thing it describes, so one sentence can be positive about food and negative about service." },
      { q: "When is a VADER compound score neutral?", a: "When it sits strictly between -0.05 and 0.05. A score of 0 is neutral." },
      { q: "What model does the sentiment pipeline download by default?", a: "distilbert-base-uncased-finetuned-sst-2-english. The video calls the pipeline BERT." },
      { q: "Why multiply precision and recall by 2 in the F1 score?", a: "Without the 2, precision 1 and recall 1 give 0.5. The 2 returns the score to 1." },
      { q: "What is ham, and how is spam encoded?", a: "Ham is a legitimate message. The lab encodes spam as 1 and ham as 0." }
    ]
  }
};
