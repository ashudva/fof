// Week 9 notes, schema v2. Source: _work/v2-spec/week-09.mjs. Built by scripts/notes-kit/v2-convert.mjs from _work/v1/week-09.js. Edit the spec, not this file.
window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-09"] = {
  "week": 9,
  "title": "BERT and Fine-Tuning",
  "module": "Neural models and transformers",
  "overview": "A static word vector cannot change when the sentence changes. BERT reads the whole sentence with a stack of encoders and then adapts to a smaller task. The live lecture uses that idea to map a short clinical note to one procedure code.",
  "bigIdeas": [
    {
      "text": "BERT gives each word a vector that depends on its context, and pretraining on unlabeled text with two tasks teaches it.",
      "sections": [
        "w09-bert",
        "w09-pretrain"
      ]
    },
    {
      "text": "Fine-tuning adapts a pretrained BERT to a labeled task and changes the weights, while smaller and domain copies trade size, speed, or field coverage.",
      "sections": [
        "w09-variants",
        "w09-tune"
      ]
    },
    {
      "text": "A real task needs a method that fits it: semantic mapping returns one CPT code, and a domain model with added words lifts a weak score.",
      "sections": [
        "w09-reject",
        "w09-map",
        "w09-repair"
      ]
    }
  ],
  "storyline": [
    {
      "section": "w09-bert",
      "text": "A static vector cannot change with its sentence, so BERT reads both directions and builds a vector from the context."
    },
    {
      "section": "w09-pretrain",
      "text": "BERT learns this skill before any labels, by restoring masked tokens and judging sentence pairs."
    },
    {
      "section": "w09-variants",
      "text": "Full BERT is big and general, so distilled and domain copies trade size, speed, or field coverage. Any copy still needs training for a specific task."
    },
    {
      "section": "w09-tune",
      "text": "Fine-tuning then adapts a pretrained copy to a labeled task such as sentiment, and it changes the weights. A real task, such as the hospital case, tests that method."
    },
    {
      "section": "w09-reject",
      "text": "The hospital case needs one code for each note, and classification and clustering cannot return it."
    },
    {
      "section": "w09-map",
      "text": "Semantic mapping fits that need, because it embeds the note and each description and keeps the best cosine score."
    },
    {
      "section": "w09-repair",
      "text": "General models still miss medical words in short notes, so a medical BERT and added words raise the score."
    }
  ],
  "detailed": {
    "sections": [
      {
        "id": "w09-bert",
        "conceptIds": [
          "c.bert",
          "c.transfer-learning",
          "c.bert-applications"
        ],
        "heading": "How does BERT read a word in context?",
        "takeaway": "BERT is a stack of transformer encoders that gives each word a vector that depends on the words around it.",
        "builds": {
          "id": "c.contextual-embedding",
          "text": "A contextual embedding changes a word vector when the words around it change. BERT builds that kind of vector."
        },
        "blocks": [
          {
            "type": "list",
            "label": "Facts to remember",
            "items": [
              "BERT means <b>Bidirectional Encoder Representations from Transformers</b>.",
              "BERT-Base has 12 encoder layers. BERT-Large has 24.",
              "BERT has no decoder, because it was not trained to translate.",
              "<b>Transfer learning</b> adapts the pretrained stack to a smaller task."
            ]
          },
          {
            "type": "example",
            "title": "Bank is not one vector",
            "given": "The word bank can mean a river edge or a financial firm.",
            "steps": [
              "Give a static model one vector for bank in every sentence.",
              "Give BERT a vector that depends on the words around bank."
            ],
            "result": "The two senses no longer share one vector."
          },
          {
            "type": "compare",
            "label": "What BERT returns",
            "headers": [
              "Task",
              "What BERT returns"
            ],
            "rows": [
              [
                "Text classification",
                "A class, such as sentiment or spam"
              ],
              [
                "Named entity recognition",
                "The entities in a sentence"
              ],
              [
                "Question answering",
                "A span from the passage"
              ],
              [
                "Natural language inference",
                "A relation between two texts"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Do not describe BERT as 12 encoders plus 24 decoders. BERT-Base is 12 encoder layers, BERT-Large is 24, and neither has a decoder."
            ]
          }
        ]
      },
      {
        "id": "w09-pretrain",
        "conceptIds": [
          "c.pretraining",
          "c.masked-lm",
          "c.nsp"
        ],
        "heading": "How does BERT learn before it sees labels?",
        "takeaway": "Pretraining teaches BERT on unlabeled text with two tasks: restore a hidden token, and judge if one sentence follows another.",
        "blocks": [
          {
            "type": "visual",
            "widget": "table",
            "title": "One task fills a blank and the other checks the next line",
            "caption": "Both tasks use unlabeled Wikipedia text.",
            "alt": "Masked language modeling hides sat in The cat sat on the mat. Next sentence prediction asks if To buy milk follows The man went to the store.",
            "conceptIds": [
              "c.masked-lm",
              "c.nsp"
            ],
            "params": {
              "headers": [
                "Task",
                "Input",
                "Question"
              ],
              "rows": [
                [
                  "Masked language modeling",
                  "The cat [MASK] on the mat",
                  "Restore sat"
                ],
                [
                  "Next sentence prediction",
                  "The man went to the store. To buy milk.",
                  "Does the second line follow?"
                ]
              ]
            }
          },
          {
            "type": "list",
            "label": "In plain words",
            "items": [
              "<b>Masked language modeling:</b> hide a token and ask the model to restore it from the left and right context.",
              "<b>Next sentence prediction:</b> ask if one sentence follows another. Use this pair task for question answering and for summarization.",
              "The video trains both tasks on the English Wikipedia."
            ]
          },
          {
            "type": "example",
            "title": "A mask and a pair",
            "given": "The mask sentence is The cat sat on the mat. The pair is two short lines.",
            "steps": [
              "Hide sat, and set sat as the target.",
              "Train until the model restores sat from both sides.",
              "Set sentence A to The man went to the store.",
              "Set sentence B to To buy milk, and ask if B follows A."
            ],
            "result": "Masked language modeling teaches the token. Next sentence prediction teaches the link between the two lines."
          },
          {
            "type": "mistakes",
            "items": [
              "Do not confuse this mask with the causal mask from week 8. Here the model sees both sides of the blank.",
              "RoBERTa later drops next sentence prediction. Standard BERT trains it."
            ]
          }
        ]
      },
      {
        "id": "w09-variants",
        "conceptIds": [
          "c.knowledge-distillation",
          "c.distilbert",
          "c.roberta",
          "c.albert",
          "c.domain-bert"
        ],
        "heading": "What do the smaller and domain copies change?",
        "takeaway": "Knowledge distillation trains a small model to match a large one, and a domain BERT trains further on text from one field.",
        "blocks": [
          {
            "type": "compare",
            "label": "Four copies of BERT",
            "headers": [
              "Model",
              "What changes",
              "Result in the video"
            ],
            "rows": [
              [
                "DistilBERT",
                "Copies the output probabilities of BERT (knowledge distillation)",
                "40 percent smaller, 60 percent faster, keeps 97 percent of the performance"
              ],
              [
                "RoBERTa",
                "Trains longer on more data, with no next sentence prediction",
                "Usually beats standard BERT. The video says it is case-sensitive."
              ],
              [
                "ALBERT",
                "Shares parameters across layers",
                "Uses less memory. The video says it is case-sensitive."
              ],
              [
                "Domain BERT",
                "Trains further on text from one field",
                "FinanceBERT (finance), PubMedBERT (PubMed), GerMedBERT (German medical), Legal BERT (legal)"
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Full BERT is large and slow. A field such as medicine uses words that general English does not cover."
          },
          {
            "type": "example",
            "title": "What each copy changes",
            "given": "The video gives three measured gains for DistilBERT.",
            "steps": [
              "Cut the size by 40 percent.",
              "Raise the speed by 60 percent.",
              "Keep 97 percent of the BERT score.",
              "Use that copy for a mobile or real-time app."
            ],
            "result": "RoBERTa usually scores higher than standard BERT. ALBERT is the lite copy with shared parameters."
          },
          {
            "type": "mistakes",
            "items": [
              "FinanceBERT, PubMedBERT, GerMedBERT, and Legal BERT are domain copies. They are not new architectures.",
              "The video says ALBERT is case-sensitive. The public albert-base-v2 checkpoint lowercases the input, so this claim is in doubt. Use the video claim for the exam, and check the checkpoint before you rely on it."
            ]
          }
        ]
      },
      {
        "id": "w09-tune",
        "conceptIds": [
          "c.fine-tuning",
          "c.ex-bert-finetune",
          "c.rag"
        ],
        "heading": "What does fine-tuning change?",
        "takeaway": "Fine-tuning updates the weights of a pretrained model on new data. Retrieval-augmented generation (RAG) is not fine-tuning.",
        "blocks": [
          {
            "type": "compare",
            "label": "A frequent interview question",
            "headers": [
              "Question",
              "Fine-tuning",
              "Retrieval-augmented generation (RAG)"
            ],
            "rows": [
              [
                "Is it fine-tuning?",
                "Yes",
                "No. The instructor says that RAG is not fine-tuning."
              ],
              [
                "Does it change the weights?",
                "Yes. The result is a new model.",
                "No. Only fine-tuning changes the weights."
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "The lab labels a movie review as positive or negative. That task is <a href=\"#c.sentiment-analysis\">sentiment analysis</a>. Add a linear layer on the BERT output, then update the base model and the classifier together."
          },
          {
            "type": "visual",
            "widget": "steps",
            "title": "Fine-tuning updates the base model and the new layer",
            "caption": "The four steps are the lab procedure on the IMDB slice.",
            "alt": "Add a classifier, keep 1000 train rows and 200 test rows, train for 1 epoch, and read accuracy 0.8750.",
            "conceptIds": [
              "c.fine-tuning",
              "c.ex-bert-finetune"
            ],
            "params": {
              "itemsLabel": "State",
              "steps": [
                {
                  "label": "Add a linear layer",
                  "detail": "BertForSequenceClassification adds the classifier. The label count is 2.",
                  "items": [
                    "classifier"
                  ],
                  "role": "model"
                },
                {
                  "label": "Feed the reviews",
                  "detail": "Shuffle with seed 42. Keep 1000 train rows and 200 test rows.",
                  "items": [
                    "1000 train",
                    "200 test"
                  ],
                  "role": "data"
                },
                {
                  "label": "Update the weights",
                  "detail": "Train for 1 epoch at learning rate 2e-5.",
                  "items": [
                    "new weights"
                  ],
                  "role": "primary"
                },
                {
                  "label": "Score the test set",
                  "detail": "The lab prints accuracy and F1 on the 200 test reviews.",
                  "items": [
                    "accuracy 0.8750"
                  ],
                  "role": "good"
                }
              ]
            }
          },
          {
            "type": "example",
            "title": "One epoch on a small IMDB slice",
            "given": "The full IMDB set has 25000 train reviews, 25000 test reviews, and 50000 unsupervised reviews. Labels are Negative at 0 and Positive at 1.",
            "steps": [
              "Tokenize with bert-base-uncased, pad to the max length, and cut reviews past 512 tokens.",
              "Train with batch size 8. The run takes 125 steps and 114.3092 seconds.",
              "Read the training loss 0.4287740478515625.",
              "Score the 200 test reviews.",
              "Classify the review \"This movie was absolutely fantastic! The acting was superb.\" as Positive."
            ],
            "result": "The lab prints <a href=\"#c.accuracy\">accuracy</a> 0.8750 and an <a href=\"#c.f1-score\">F1 score</a> of 0.8768. Week 10 defines accuracy, F1, <a href=\"#c.precision\">precision</a>, and <a href=\"#c.recall\">recall</a>."
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Data slice, classifier head, and one-epoch trainer from lab L04.",
            "source": "train_dataset = dataset[\"train\"].shuffle(seed=42).select(range(1000))\ntest_dataset = dataset[\"test\"].shuffle(seed=42).select(range(200))\ntokenizer = BertTokenizer.from_pretrained(\"bert-base-uncased\")\nmodel = BertForSequenceClassification.from_pretrained(\n    \"bert-base-uncased\", num_labels=2)\nargs = TrainingArguments(\n    num_train_epochs=1,\n    per_device_train_batch_size=8,\n    learning_rate=2e-5,\n    weight_decay=0.01)\ntrainer = Trainer(\n    model=model, args=args,\n    train_dataset=tokenized_train,\n    eval_dataset=tokenized_test)\ntrainer.train()"
          },
          {
            "type": "mistakes",
            "items": [
              "The lab says fine-tuning and training are two names for one step. Fine-tuning is continued training of a model that is already pretrained.",
              "bert-base-uncased lowercases the input. The video says RoBERTa and ALBERT keep letter case. See the albert-base-v2 doubt in the section on smaller copies."
            ]
          }
        ],
        "background": "The slice of 1000 train rows is for a run under 5 minutes. A production run should use the full IMDB set."
      },
      {
        "id": "w09-reject",
        "conceptIds": [
          "c.ex-cpt-baselines",
          "c.cpt-code",
          "c.domain-shift"
        ],
        "heading": "Why do classification and clustering miss the code?",
        "takeaway": "Classification and clustering fail on the CPT task, because it needs one exact code out of about 15000.",
        "blocks": [
          {
            "type": "text",
            "label": "The task",
            "text": "The task maps one clinical note to one CPT code, a 5-digit code for one clinical action. The hospital had about 500000 notes."
          },
          {
            "type": "list",
            "label": "Why each method fails",
            "items": [
              "<b>Classification:</b> the code list has about 12000 to 15000 codes with one description line each. That is too little to train a class.",
              "<b>Regression:</b> the target is a code, not a number.",
              "<b>Clustering:</b> a cluster returns many codes, and the task needs one.",
              "<b>Domain shift:</b> a model trained on general text meets a field with other words."
            ]
          },
          {
            "type": "visual",
            "widget": "compare",
            "title": "Semantic mapping is the method that returns one code",
            "caption": "Classification and clustering do not meet the one-code requirement.",
            "alt": "Classification has one line for each of about 15000 classes. Clustering returns a group. Semantic mapping returns one code.",
            "conceptIds": [
              "c.ex-cpt-baselines",
              "c.domain-shift"
            ],
            "params": {
              "options": [
                "Classify",
                "Cluster",
                "Map"
              ],
              "criteria": [
                {
                  "label": "Output",
                  "values": [
                    "One of many classes",
                    "A group of codes",
                    "One code"
                  ],
                  "best": 2
                },
                {
                  "label": "Data for each code",
                  "values": [
                    "One line",
                    "Mixed notes",
                    "One description"
                  ]
                },
                {
                  "label": "Fits this task",
                  "values": [
                    "No",
                    "No",
                    "Yes"
                  ],
                  "best": 2
                }
              ],
              "scenarios": [
                {
                  "label": "This hospital",
                  "choose": 2,
                  "why": "Each note must receive one CPT code, and each class has only one description line."
                }
              ]
            }
          },
          {
            "type": "example",
            "title": "Why the usual models fail",
            "given": "A validation set has about 5000 labeled notes. The lecture also says the code list is 10 to 15 thousand.",
            "steps": [
              "Try a class for each code. One line of text is not enough to train it.",
              "Try a cluster of similar codes. The task needs one code.",
              "Score Word2Vec and GloVe. They land near 30 to 40 percent accuracy."
            ],
            "result": "Domain shift means those models miss medical jargon and local acronyms. The same runs also land near 32 to 50 percent."
          },
          {
            "type": "mistakes",
            "items": [
              "The lecture says 30 to 40 percent is worse than a coin toss. A fair coin is right half the time on two classes. With about 15000 classes, chance is far below 50 percent."
            ]
          }
        ],
        "background": "Clustering can help a later optimization step. The instructor did not describe that step."
      },
      {
        "id": "w09-map",
        "conceptIds": [
          "c.semantic-mapping",
          "c.cpt-code"
        ],
        "heading": "How does semantic mapping pick one code?",
        "takeaway": "Semantic mapping embeds a note and every candidate description, then returns the code with the highest cosine similarity.",
        "builds": {
          "id": "c.cosine-similarity",
          "text": "Cosine similarity scores the angle between two vectors. Week 6 defines it."
        },
        "blocks": [
          {
            "type": "formula",
            "items": [
              {
                "label": "Best CPT code",
                "latex": "c^{\\ast}=\\arg\\max_{c}\\cos(q,d_{c})",
                "where": [
                  "\\(q\\): embedding of the transaction",
                  "\\(d_{c}\\): embedding of the description for code \\(c\\)",
                  "\\(\\cos\\): cosine similarity, defined in week 6",
                  "\\(c^{\\ast}\\): code with the highest score"
                ]
              }
            ]
          },
          {
            "type": "visual",
            "widget": "steps",
            "title": "Embed both sides, then keep the closest code",
            "caption": "The procedure from the live lecture. Cosine similarity is the week 6 score.",
            "alt": "Embed the note and each CPT description, score the pairs, and keep the code with the highest score.",
            "conceptIds": [
              "c.semantic-mapping",
              "c.cpt-code"
            ],
            "params": {
              "itemsLabel": "State",
              "steps": [
                {
                  "label": "Read the note",
                  "detail": "One transaction is the query.",
                  "items": [
                    "short note"
                  ],
                  "role": "data"
                },
                {
                  "label": "Embed both sides",
                  "detail": "Embed the note and every CPT description.",
                  "items": [
                    "query vector",
                    "code vectors"
                  ],
                  "role": "model"
                },
                {
                  "label": "Score pairs",
                  "detail": "Cosine similarity ranks the descriptions.",
                  "items": [
                    "scores"
                  ],
                  "role": "primary"
                },
                {
                  "label": "Keep one code",
                  "detail": "Return the code with the highest score.",
                  "items": [
                    "one CPT code"
                  ],
                  "role": "good"
                }
              ]
            }
          },
          {
            "type": "example",
            "title": "Count a hit on the validation set",
            "given": "The validation set has about 5000 notes, and each note has the correct code.",
            "steps": [
              "Embed the note and each CPT description.",
              "Rank the codes by cosine similarity.",
              "Count a hit when the top code matches the label."
            ],
            "result": "Accuracy is the share of hits. The dashboard later shows the top 3 codes, with a toggle to the top 5."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Choose the model that fits the task. Do not use a large language model when a smaller model solves the task.",
              "The instructor tried Jaccard, Euclidean distance, and the dot product. Cosine similarity worked best for most cases."
            ]
          }
        ]
      },
      {
        "id": "w09-repair",
        "conceptIds": [
          "c.pubmedbert",
          "c.data-augmentation",
          "c.human-review-flag"
        ],
        "heading": "How do a medical BERT and added words raise the score?",
        "takeaway": "PubMedBERT knows medical words, and data augmentation writes missing meaning into each short note, so both raise the score.",
        "builds": {
          "id": "c.short-text",
          "text": "A note of one or two words gives an embedding too little context. Week 11 owns that limit."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "PubMedBERT is a BERT model trained on PubMed medical articles. Data augmentation writes missing meaning into each short note."
          },
          {
            "type": "compare",
            "label": "Problem and fix",
            "headers": [
              "Problem",
              "Fix"
            ],
            "rows": [
              [
                "Non-English tokens and acronyms",
                "List them with regular expressions. Get each meaning from the business team and a scraped dictionary."
              ],
              [
                "One or two words give too little context",
                "Write the full form into the same note, so it grows to about 10 to 15 words."
              ],
              [
                "General English misses medical words",
                "Download PubMedBERT from Hugging Face. It scored best among about 6 or 7 medical models. Fine-tune it again on the local notes."
              ],
              [
                "A low best score",
                "Flag the note for a person when the best score is below a threshold."
              ]
            ]
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "A medical BERT and added words raise the score",
            "caption": "The bars use his main figures, and he also said 30, 50, 75, and 95 percent.",
            "alt": "Static embeddings sit near 0.40, a CPU BERT near 0.65, PubMedBERT near 0.85, added words near 0.90, and the local fine-tune near 0.92.",
            "conceptIds": [
              "c.pubmedbert",
              "c.data-augmentation",
              "c.domain-shift"
            ],
            "params": {
              "categories": [
                "Static",
                "BERT",
                "PubMed",
                "Augment",
                "Local"
              ],
              "values": [
                0.4,
                0.65,
                0.85,
                0.9,
                0.92
              ],
              "highlight": "Local",
              "format": "num",
              "digits": 2,
              "xLabel": "Rough accuracy",
              "role": "good"
            }
          },
          {
            "type": "example",
            "title": "Rough scores on the way to 90 percent",
            "given": "The instructor said the figures are rough. He does not remember the exact values.",
            "steps": [
              "Score static embeddings near 30 to 40 percent.",
              "Score a CPU run of BERT near 65 percent. He also said 75 percent. That run justified the GPUs.",
              "Score PubMedBERT near 85 percent.",
              "Add the dictionary text and reach about 90 percent.",
              "Fine-tune PubMedBERT on local notes, including a missed name such as Amrut valve.",
              "Reach about 92 to 95 percent on different batches."
            ],
            "result": "The dashboard shows the note, the top 3 codes, and a toggle to the top 5. The model runs on Azure."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "BERT beat the static models on these short notes because it has more embedding dimensions. Notes of 1 to 5 words left little context to use.",
              "The instructor left the review threshold open. The answer comes from statistics."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The video says BERT is special because the vector changes with context. For these short notes, the instructor gave a different reason: more embedding dimensions.",
              "Data augmentation here means added words in the same note. It does not mean noise, and it does not mean new synthetic rows."
            ]
          }
        ],
        "background": "The instructor did not train the first PubMedBERT. He downloaded a model that another team fine-tuned, then fine-tuned it again."
      }
    ]
  },
  "quick": {
    "keyIdeas": [
      "<b>BERT</b> is a stack of encoders that reads in both directions. BERT-Base has 12 layers, BERT-Large has 24, and neither has a decoder.",
      "<b>Transfer learning</b> adapts a pretrained model to a smaller task. Pretraining uses unlabeled Wikipedia text.",
      "<b>Masked language modeling</b> restores a hidden token from both sides. Next sentence prediction asks if one sentence follows another.",
      "<b>Knowledge distillation</b> trains a small model to match the probabilities of a large model. RoBERTa drops next sentence prediction and usually scores higher.",
      "<b>Fine-tuning</b> updates the weights on new data. Retrieval-augmented generation does not change the weights.",
      "<b>Semantic mapping</b> embeds a note and each CPT description, then keeps the best cosine score.",
      "<b>Domain shift</b> is why general English models miss medical jargon. PubMedBERT starts from PubMed articles.",
      "<b>Data augmentation</b> writes the missing meaning into the short note. A human-review flag marks a low score."
    ],
    "formulas": [
      {
        "label": "Best CPT code",
        "latex": "c^{\\ast}=\\arg\\max_{c}\\cos(q,d_{c})"
      }
    ],
    "traps": [
      "BERT has no decoder. Do not describe it as 12 encoders plus 24 decoders.",
      "Fine-tuning is not a new name for every training run. It continues training and updates the weights.",
      "Retrieval-augmented generation is not fine-tuning.",
      "Do not compare a 15000-class accuracy with a coin toss. Chance on that task is far below 50 percent.",
      "The causal mask hides future tokens. Masked language modeling lets the model see both sides of the blank."
    ],
    "recall": [
      {
        "q": "How many encoder layers does BERT-Base have?",
        "a": "12. BERT-Large has 24. There is no decoder."
      },
      {
        "q": "What does masked language modeling hide?",
        "a": "A token. The model restores it from the left context and the right context."
      },
      {
        "q": "What does fine-tuning change?",
        "a": "The weights. The result is a new model."
      },
      {
        "q": "Why did classification fail for CPT codes?",
        "a": "There are about 15000 classes and only one description line for each class."
      },
      {
        "q": "What did data augmentation add?",
        "a": "The meaning of each acronym and each unknown word, inside the same note."
      }
    ]
  }
};
