// Week 10 notes, schema v2. Source: _work/v2-spec/week-10.mjs. Built by scripts/notes-kit/v2-convert.mjs from _work/v1/week-10.js. Edit the spec, not this file.
window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-10"] = {
  "week": 10,
  "title": "Text Classification",
  "module": "Applications and LLMs",
  "overview": "This week asks how to assign a known label to text. Sentiment analysis labels tone, and precision, recall, and the F1 score show when accuracy is not enough. A spam lab puts the same metrics on an imbalanced message file.",
  "bigIdeas": [
    {
      "text": "Text classification gives a document one known label, and sentiment analysis is the case where the label is a tone.",
      "sections": [
        "w10-sentiment",
        "w10-vader",
        "w10-pipeline",
        "w10-other-tools"
      ]
    },
    {
      "text": "A word-score tool such as VADER is fast and readable, but a sentence model reads the whole text, so it handles mixed tone better.",
      "sections": [
        "w10-vader",
        "w10-pipeline",
        "w10-other-tools"
      ]
    },
    {
      "text": "Accuracy hides a rare class, so read the confusion matrix and use precision, recall, and the F1 score, as in the spam file.",
      "sections": [
        "w10-metrics",
        "w10-spam"
      ]
    }
  ],
  "storyline": [
    {
      "section": "w10-sentiment",
      "text": "Sentiment analysis labels tone, but sarcasm and negation make single words a poor guide, so we need tools that score whole texts."
    },
    {
      "section": "w10-vader",
      "text": "VADER scores words from a lexicon into one compound score. It is fast and readable, but it lets mixed clauses cancel."
    },
    {
      "section": "w10-pipeline",
      "text": "A transformer pipeline reads the whole sentence, so it fixes the mixed-clause case. It costs speed and readability."
    },
    {
      "section": "w10-other-tools",
      "text": "Flair and spaCy give more opinions on the same sentences. The tools do not always agree, so we need a way to measure them."
    },
    {
      "section": "w10-metrics",
      "text": "The confusion matrix and the scores built on it give that measure, but accuracy alone fails when one class is rare."
    },
    {
      "section": "w10-spam",
      "text": "The spam file is imbalanced, so we judge the Naive Bayes classifier with more than accuracy."
    }
  ],
  "detailed": {
    "sections": [
      {
        "id": "w10-sentiment",
        "conceptIds": [
          "c.text-classification",
          "c.sentiment-analysis",
          "c.document-sentiment",
          "c.sentence-sentiment",
          "c.absa",
          "c.sarcasm",
          "c.context-dependent-sentiment"
        ],
        "heading": "Sentiment analysis puts a tone label on text",
        "takeaway": "Text classification gives a document one known label, and sentiment analysis is the case where the label is a tone.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A classifier puts the same label rule on every text, so nobody reads each email by hand. Spam, language, intent, topic, and tone are all labels."
          },
          {
            "type": "compare",
            "label": "Three levels of sentiment",
            "headers": [
              "Level",
              "What it labels"
            ],
            "rows": [
              [
                "Document",
                "The whole text"
              ],
              [
                "Sentence",
                "Each sentence"
              ],
              [
                "Aspect",
                "The thing the tone is about"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Why tone is hard",
            "items": [
              "<b>Sarcasm</b> is a negative meaning in positive words. Oh great, my flight is delayed again is negative, so do not score it from the word great alone.",
              "<b>Context-dependent sentiment</b> follows the domain. The plot was unpredictable is positive for a thriller and negative for a driving manual.",
              "A <a href=\"#c.negation\">negation problem</a> can make not bad look negative to a word list.",
              "<a href=\"#c.polysemy\">Polysemy</a> means one word has several senses. Long is positive for a battery and negative for a wait."
            ]
          },
          {
            "type": "example",
            "title": "Food and service in one review",
            "given": "The review is: The food was great, but the service was slow.",
            "steps": [
              "Find the two aspects, food and service.",
              "Mark food as positive.",
              "Mark service as negative."
            ],
            "result": "Aspect-based sentiment analysis keeps both labels. One document label would hide one of them."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "This week is classification. The next week, topic modelling, is clustering."
            ]
          }
        ]
      },
      {
        "id": "w10-vader",
        "conceptIds": [
          "c.vader",
          "c.compound-score",
          "c.vader-rules",
          "c.ex-vader-labels"
        ],
        "heading": "VADER turns word scores into one compound score",
        "takeaway": "VADER adds word scores from a lexicon into one compound score from -1 to +1. You choose the cutoffs for each label.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "VADER is a rule-based model in NLTK, tuned for social media text. A lexicon is a word list with a tone score for each word. It runs without a GPU."
          },
          {
            "type": "compare",
            "label": "Cutoffs in the lab",
            "headers": [
              "Compound score",
              "Label"
            ],
            "rows": [
              [
                "0.05 or higher",
                "Positive"
              ],
              [
                "-0.05 or lower",
                "Negative"
              ],
              [
                "Between the two, including 0",
                "Neutral"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Intensity rules",
            "items": [
              "Capitals, extra exclamation marks, and degree words such as extremely raise the score.",
              "The word but shifts weight onto the second clause. The waiting sentence stays neutral because the two halves cancel."
            ]
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Compound score thresholds from the VADER lab.",
            "source": "sia = SentimentIntensityAnalyzer()\nscores = sia.polarity_scores(text)\ncompound = scores[\"compound\"]\nif compound >= 0.05:\n    sentiment = \"Positive\"\nelif compound <= -0.05:\n    sentiment = \"Negative\"\nelse:\n    sentiment = \"Neutral\""
          },
          {
            "type": "example",
            "title": "Five shared sentences",
            "given": "The same five sentences go to VADER, the transformer pipeline, Flair, and spaCy.",
            "steps": [
              "Score I love this product! The compound score is 0.6696, so the label is positive. The parts are negative 0.0, neutral 0.308, and positive 0.692.",
              "Score This is the worst experience ever. The label is negative.",
              "Score The movie was okay, nothing special. VADER calls it negative.",
              "Score I usually hate waiting, but this was worth it! The compound score is 0.0, so the label is neutral.",
              "Score The food was good but the service was terrible. The compound score is -0.4939, so the label is negative."
            ],
            "result": "The video gives Good a valence of +1.9 and Horrible a valence of -2.5. GOOD outscores good, and Good!!! outscores Good."
          },
          {
            "type": "mistakes",
            "items": [
              "The video says greater than 0.05 and less than -0.05. The lab uses 0.05 or higher and -0.05 or lower, so a score of exactly 0.05 is positive.",
              "A compound score of 0 is neutral. Do not call it negative."
            ]
          }
        ]
      },
      {
        "id": "w10-pipeline",
        "conceptIds": [
          "c.hf-sentiment-pipeline",
          "c.token-truncation",
          "c.vader-bert-tradeoff"
        ],
        "heading": "A transformer pipeline reads the whole sentence",
        "takeaway": "The Hugging Face pipeline reads the whole sentence, so it is slower but more accurate than VADER on mixed sentences.",
        "builds": {
          "id": "c.transformer",
          "text": "A transformer reads each word with its neighbors, so the pipeline keeps context that a word list loses."
        },
        "blocks": [
          {
            "type": "visual",
            "widget": "compare",
            "title": "Use VADER for speed and the pipeline for accuracy",
            "caption": "The video comparison of the lexicon model and the sentence model.",
            "alt": "VADER is fast and readable. The transformer pipeline is slower and more accurate on mixed sentences.",
            "conceptIds": [
              "c.vader-bert-tradeoff",
              "c.vader",
              "c.hf-sentiment-pipeline"
            ],
            "params": {
              "options": [
                "VADER",
                "Pipeline"
              ],
              "criteria": [
                {
                  "label": "What it reads",
                  "values": [
                    "Word valences",
                    "The whole sentence"
                  ]
                },
                {
                  "label": "Speed",
                  "values": [
                    "Fast",
                    "Slower"
                  ],
                  "best": 0
                },
                {
                  "label": "Hardware",
                  "values": [
                    "No heavy GPU",
                    "Heavy compute"
                  ]
                },
                {
                  "label": "Best use",
                  "values": [
                    "Social monitoring",
                    "High-accuracy routing"
                  ]
                }
              ],
              "scenarios": [
                {
                  "label": "Social feed",
                  "choose": 0,
                  "why": "You need a fast score and a lexicon you can inspect."
                },
                {
                  "label": "Ticket routing",
                  "choose": 1,
                  "why": "A wrong label is costly, so the sentence model is the better fit."
                }
              ]
            }
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Call <code>pipeline('sentiment-analysis')</code>. The lab passes no model name. Pass <code>truncation=True</code> so a text longer than 512 tokens still runs."
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Default sentiment pipeline from the BERT lab.",
            "source": "sentiment_pipeline = pipeline(\"sentiment-analysis\")\nresult = sentiment_pipeline(text, truncation=True)\nlabel = result[0][\"label\"]\nscore = result[0][\"score\"]"
          },
          {
            "type": "example",
            "title": "Where the pipeline disagrees with VADER",
            "given": "The waiting sentence is I usually hate waiting, but this was worth it!",
            "steps": [
              "VADER returns a compound score of 0.0 and the label neutral.",
              "The pipeline returns POSITIVE with confidence 0.9998.",
              "I love this product! is POSITIVE at 0.9999.",
              "The movie was okay, nothing special is NEGATIVE at 0.9925."
            ],
            "result": "The pipeline follows the clause after but. VADER cancels the two halves."
          },
          {
            "type": "mistakes",
            "items": [
              "The video calls this pipeline BERT. The lab default model is distilbert-base-uncased-finetuned-sst-2-english.",
              "Token truncation cuts input above 512 tokens. It does not change a short sentence.",
              "Do not expect a lexicon explanation from the pipeline. The video calls it a black box."
            ]
          }
        ]
      },
      {
        "id": "w10-other-tools",
        "conceptIds": [
          "c.flair-sentiment",
          "c.polarity",
          "c.subjectivity"
        ],
        "heading": "Flair and spaCy give a third and a fourth opinion",
        "takeaway": "Polarity is tone from -1 to +1, subjectivity is opinion from 0 to 1, and Flair gives a label with a confidence.",
        "blocks": [
          {
            "type": "compare",
            "label": "Two spaCy TextBlob scores",
            "headers": [
              "Score",
              "Range",
              "Near the low end",
              "Near the high end"
            ],
            "rows": [
              [
                "Polarity",
                "-1 to +1",
                "Negative",
                "Positive"
              ],
              [
                "Subjectivity",
                "0 to 1",
                "Fact",
                "Opinion"
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Flair predicts a label and a confidence. spaCy gets polarity and subjectivity from the <code>spacytextblob</code> pipe on <code>en_core_web_sm</code>."
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Flair label and spaCy polarity from the sentiment labs.",
            "source": "tagger = Classifier.load(\"sentiment\")\ntagger.predict(sentence)\nnlp = spacy.load(\"en_core_web_sm\")\nnlp.add_pipe(\"spacytextblob\")\ndoc = nlp(text)\npolarity = doc._.blob.polarity\nsubjectivity = doc._.blob.subjectivity"
          },
          {
            "type": "example",
            "title": "Polarity on the shared lines",
            "given": "spaCy TextBlob returns a number from -1 to +1. The video often says that number as a percent.",
            "steps": [
              "I am feeling very good has polarity 0.90 and subjectivity 0.78. The video says 90 percent and 78 percent.",
              "This is the worst experience ever has polarity -1.",
              "I love this product! has polarity 0.62. The video says 62 percent.",
              "The movie was okay, nothing special has polarity +0.42. The video says 42 percent.",
              "I usually hate waiting, but this was worth it! has polarity about -0.21.",
              "The food was good but the service was terrible has polarity about -0.15."
            ],
            "result": "Flair marks I love Delhi as POSITIVE at 99.12 percent. On the waiting sentence, Flair agrees with the pipeline and says POSITIVE."
          },
          {
            "type": "mistakes",
            "items": [
              "A polarity of +0.42 is positive. The video calls 42 percent neutral to negative.",
              "Subjectivity is not tone. A factual sentence can sit near 0 even when the words look strong."
            ]
          }
        ],
        "background": "The Flair weights are a distilled BERT sentiment model. The download is large."
      },
      {
        "id": "w10-metrics",
        "conceptIds": [
          "c.confusion-matrix",
          "c.accuracy",
          "c.precision",
          "c.recall",
          "c.f1-score",
          "c.class-imbalance",
          "c.ex-search-metrics",
          "c.roc-auc",
          "c.llm-response-metrics"
        ],
        "heading": "Accuracy can hide errors, so read the confusion matrix",
        "takeaway": "A confusion matrix counts four kinds of result. Under class imbalance, accuracy hides a rare class, so read precision, recall, and F1 score.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A false negative is a positive case that the model calls negative. Class imbalance means one label is much larger than the other. A near 50-50 split is balanced."
          },
          {
            "type": "visual",
            "widget": "heatmap",
            "title": "Eight of the ten dummy labels match",
            "caption": "Counts from the ten dummy labels in the confusion-matrix lab.",
            "alt": "True negatives are 4 and true positives are 4. There is 1 false positive and 1 false negative.",
            "conceptIds": [
              "c.confusion-matrix",
              "c.accuracy"
            ],
            "params": {
              "rows": [
                "True neg",
                "True pos"
              ],
              "cols": [
                "Pred neg",
                "Pred pos"
              ],
              "values": [
                [
                  4,
                  1
                ],
                [
                  1,
                  4
                ]
              ],
              "format": "int",
              "rowLabel": "True label",
              "colLabel": "Predicted label",
              "highlight": [
                1,
                0
              ],
              "role": "primary"
            }
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Accuracy",
                "latex": "\\frac{\\mathrm{TP}+\\mathrm{TN}}{\\mathrm{TP}+\\mathrm{TN}+\\mathrm{FP}+\\mathrm{FN}}",
                "where": [
                  "\\(\\mathrm{TP}\\): true positives",
                  "\\(\\mathrm{TN}\\): true negatives",
                  "\\(\\mathrm{FP}\\): false positives",
                  "\\(\\mathrm{FN}\\): false negatives"
                ]
              },
              {
                "label": "Precision",
                "latex": "\\frac{\\mathrm{TP}}{\\mathrm{TP}+\\mathrm{FP}}",
                "where": [
                  "\\(\\mathrm{TP}\\): true positives",
                  "\\(\\mathrm{FP}\\): false positives"
                ]
              },
              {
                "label": "Recall",
                "latex": "\\frac{\\mathrm{TP}}{\\mathrm{TP}+\\mathrm{FN}}",
                "where": [
                  "\\(\\mathrm{TP}\\): true positives",
                  "\\(\\mathrm{FN}\\): false negatives"
                ]
              },
              {
                "label": "F1 score",
                "latex": "\\frac{2 \\cdot P \\cdot R}{P + R}",
                "where": [
                  "\\(P\\): precision",
                  "\\(R\\): recall"
                ]
              }
            ]
          },
          {
            "type": "example",
            "title": "A search over four true items",
            "given": "The true items are 3, 4, 5, and 8.",
            "steps": [
              "Return 3 and 4. Precision is 2/2 = 1. Recall is 2/4 = 0.5.",
              "Return 3, 4, and 9. Precision is 2/3. Recall stays 2/4 = 0.5.",
              "A later return has precision 3/5 and recall 3/4."
            ],
            "result": "Precision falls when you add a wrong item. Recall stays flat until you find another true item. If precision and recall are both 1, the fraction without the 2 is 0.5, and the 2 brings the F1 score back to 1."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Name a cell from the predicted label and the true label, not from its position.",
              "Accuracy fails on imbalanced classes. For a COVID test, raise recall so false negatives fall.",
              "The factor 2 in the F1 score normalizes the mean. Expect these formulas on the exam."
            ]
          },
          {
            "type": "list",
            "label": "For generated text (Week 12 defines the judge)",
            "items": [
              "The instructor names hallucination, groundedness, faithfulness, coverage, relevance, and coherence.",
              "Groundedness and faithfulness mean the answer stays on the source. Hallucination is the opposite."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Precision does not contain false negatives. Use recall when a missed positive is the costly error.",
              "Do not compute hallucination from this grid. Week 12 defines it."
            ]
          }
        ]
      },
      {
        "id": "w10-spam",
        "conceptIds": [
          "c.spam-detection",
          "c.ham",
          "c.spam-filters",
          "c.multinomial-nb",
          "c.message-repair",
          "c.roc-auc",
          "c.spam-miss-checks"
        ],
        "heading": "Spam detection shows why imbalance matters",
        "takeaway": "Spam detection labels a message as spam or ham, and the file is imbalanced, so accuracy alone can mislead.",
        "builds": {
          "id": "c.bag-of-words",
          "text": "CountVectorizer builds a bag of words, and Naive Bayes reads those counts."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "The lab encodes spam as 1 and ham as 0. A filter can read the message body, the email header, a hand-written rule, or a trained model."
          },
          {
            "type": "compare",
            "label": "Terms in the spam lab",
            "headers": [
              "Term",
              "Meaning"
            ],
            "rows": [
              [
                "Ham",
                "A legitimate message"
              ],
              [
                "ROC AUC",
                "The area under the receiver operating characteristic (ROC) curve, which plots the true positive rate against the false positive rate. A score of 1 is a perfect ranking of spam above ham. A score of 0.5 is a random guess"
              ],
              [
                "<a href=\"#c.word-cloud\">Word cloud</a>",
                "A picture of spam tokens. A bigger word is more frequent"
              ]
            ]
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "Spam is 653 of 5169 messages",
            "caption": "Ham and spam counts from the SMS file in the spam lab.",
            "alt": "Ham has 4516 messages. Spam has 653 messages, which is 12.63 percent of the file.",
            "conceptIds": [
              "c.spam-detection",
              "c.class-imbalance",
              "c.ham"
            ],
            "params": {
              "categories": [
                "Ham",
                "Spam"
              ],
              "values": [
                4516,
                653
              ],
              "highlight": "Spam",
              "format": "int",
              "xLabel": "Messages",
              "role": "cost"
            }
          },
          {
            "type": "steps",
            "label": "Spam lab",
            "items": [
              "Merge stray cells into the message before you drop empty columns. Do not delete a null column on sight.",
              "Turn each message into word counts with <code>CountVectorizer</code>.",
              "Classify the counts with Multinomial Naive Bayes.",
              "Compare train ROC AUC with test ROC AUC. Close scores suggest that the model is not overfit."
            ]
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Count vectorizer and Multinomial Naive Bayes from the spam lab.",
            "source": "classifier = Pipeline([\n    (\"vectorizer\", CountVectorizer()),\n    (\"nb\", MultinomialNB()),\n])\nprediction = classifier.predict([email_msg])"
          },
          {
            "type": "example",
            "title": "SMS counts and two sample lines",
            "given": "The file has 5169 rows and 5 columns. Ham is 4516 rows (87.37 percent). Spam is 653 rows (12.63 percent).",
            "steps": [
              "The three extra columns are mostly empty: about 5126, 5159, and 5164 missing values. Some filled cells hold the rest of the message, such as a PO Box line.",
              "After the merge, the message count matches the row count.",
              "Free Tickets for IPL!!!! is Spam.",
              "Hi how are you? is Ham."
            ],
            "result": "Test precision, recall, accuracy, and F1 are about 0.985. Train ROC AUC is about 0.971 and test ROC AUC is about 0.954."
          },
          {
            "type": "mistakes",
            "items": [
              "If a greeting is labeled spam, check the labels, the training size, the examples of that greeting, and the class balance.",
              "On a product-review page, the instructor says Hi how are you? should be spam. In this SMS lab it is ham."
            ]
          }
        ]
      }
    ]
  },
  "quick": {
    "keyIdeas": [
      "<b>Text classification</b> assigns a predefined label. <b>Sentiment analysis</b> labels tone as positive, negative, or neutral.",
      "Document-level sentiment labels a whole text. Aspect-based sentiment analysis keeps two tones in one sentence. The negation problem and sarcasm fool a word list.",
      "<b>VADER</b> is a lexicon model. Its <b>compound score</b> runs from -1 to +1. At least 0.05 is positive, and at most -0.05 is negative. VADER intensity rules raise capitals, exclamation marks, and degree words.",
      "The <b>Hugging Face sentiment pipeline</b> scores the whole sentence. The VADER and BERT tradeoff is a fast readable lexicon against a slower black box. The lab default is DistilBERT.",
      "Polarity from spaCy TextBlob runs from -1 to +1, and subjectivity runs from 0 to 1.",
      "A <b>confusion matrix</b> counts true positives, false positives, true negatives, and false negatives.",
      "<b>Accuracy</b> fails under class imbalance. Precision is true positives over predicted positives. Recall is true positives over real positives. The F1 score balances both.",
      "<b>Spam detection</b> labels spam or ham. <b>Multinomial Naive Bayes</b> classifies count vectors. In the SMS file, spam is 653 of 5169 messages, which is 12.63 percent."
    ],
    "formulas": [
      {
        "label": "Accuracy",
        "latex": "\\frac{\\mathrm{TP}+\\mathrm{TN}}{\\mathrm{TP}+\\mathrm{TN}+\\mathrm{FP}+\\mathrm{FN}}"
      },
      {
        "label": "Precision",
        "latex": "\\frac{\\mathrm{TP}}{\\mathrm{TP}+\\mathrm{FP}}"
      },
      {
        "label": "Recall",
        "latex": "\\frac{\\mathrm{TP}}{\\mathrm{TP}+\\mathrm{FN}}"
      },
      {
        "label": "F1 score",
        "latex": "\\frac{2 \\cdot P \\cdot R}{P + R}"
      }
    ],
    "traps": [
      "Do not name a confusion-matrix cell from its corner. Match the predicted label to the true label.",
      "Precision does not include false negatives. Use recall when a missed positive is the costly error.",
      "A compound score of 0 is neutral. Positive starts at 0.05, and negative starts at -0.05.",
      "A polarity of +0.42 is positive. The video calls that 42 percent result neutral to negative.",
      "Accuracy looks strong when ham is 87 percent of the rows. Check recall on the rare spam class."
    ],
    "recall": [
      {
        "q": "What does aspect-based sentiment analysis add?",
        "a": "It links each tone to the thing it describes, so one sentence can be positive about food and negative about service."
      },
      {
        "q": "When is a VADER compound score neutral?",
        "a": "When it sits strictly between -0.05 and 0.05. A score of 0 is neutral."
      },
      {
        "q": "What model does the sentiment pipeline download by default?",
        "a": "distilbert-base-uncased-finetuned-sst-2-english. The video calls the pipeline BERT."
      },
      {
        "q": "Why multiply precision and recall by 2 in the F1 score?",
        "a": "Without the 2, precision 1 and recall 1 give 0.5. The 2 returns the score to 1."
      },
      {
        "q": "What is ham, and how is spam encoded?",
        "a": "Ham is a legitimate message. The lab encodes spam as 1 and ham as 0."
      }
    ]
  }
};
