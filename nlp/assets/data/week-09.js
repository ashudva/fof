window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-09"] = {
  week: 9,
  title: "BERT and Fine-Tuning",
  module: "Neural models and transformers",
  overview: "A static word vector cannot change when the sentence changes. BERT reads the whole sentence with a stack of encoders and then adapts to a smaller task. The live lecture uses that idea to map a short clinical note to one procedure code.",
  bigIdea: "Pretrain BERT on unlabeled text, then fine-tune the weights on the task you need.",
  detailed: {
    sections: [
      {
        id: "w09-bert",
        conceptIds: ["c.bert", "c.transfer-learning", "c.bert-applications"],
        heading: "BERT reads in both directions",
        body: {
          what: "BERT is a stack of transformer encoders. The name means Bidirectional Encoder Representations from Transformers.",
          why: "A <a href=\"#c.static-embedding\">static embedding</a> stores one vector for a word. A <a href=\"#c.contextual-embedding\">contextual embedding</a> changes that vector when the words around it change. Week 6 owns both definitions.",
          how: [
            "Use 12 encoder layers for BERT-Base.",
            "Use 24 encoder layers for BERT-Large.",
            "Do not add a decoder. BERT was not trained to translate.",
            "Adapt the pretrained stack with transfer learning."
          ]
        },
        example: {
          title: "Bank is not one vector",
          given: "The word bank can mean a river edge or a financial firm.",
          steps: [
            "Give a static model one vector for bank in every sentence.",
            "Give BERT a vector that depends on the words around bank."
          ],
          result: "The two senses no longer share one vector."
        },
        table: {
          headers: ["Task", "What BERT returns"],
          rows: [
            ["Text classification", "A class, such as sentiment or spam"],
            ["Named entity recognition", "The entities in a sentence"],
            ["Question answering", "A span from the passage"],
            ["Natural language inference", "A relation between two texts"]
          ]
        },
        pitfalls: [
          "BERT-Base is 12 encoder layers. BERT-Large is 24 encoder layers. Neither model has a decoder."
        ]
      },
      {
        id: "w09-pretrain",
        conceptIds: ["c.pretraining", "c.masked-lm", "c.nsp"],
        heading: "Two tasks before any labels",
        body: {
          what: "Pretraining teaches BERT on unlabeled text before any labeled task. The video uses the English Wikipedia and two tasks.",
          why: "The model has to use both sides of a blank, and it has to learn how sentences fit together.",
          how: [
            "Hide a token and ask the model to restore it. That task is masked language modeling.",
            "Use the left context and the right context.",
            "Ask if one sentence follows another. That task is next sentence prediction.",
            "Use the sentence-pair task for question answering and for summarization."
          ]
        },
        example: {
          title: "A mask and a pair",
          given: "The mask sentence is The cat sat on the mat. The pair is two short lines.",
          steps: [
            "Hide sat, and set sat as the target.",
            "Train until the model restores sat from both sides.",
            "Set sentence A to The man went to the store.",
            "Set sentence B to To buy milk, and ask if B follows A."
          ],
          result: "Masked language modeling teaches the token. Next sentence prediction teaches the link between the two lines."
        },
        visual: {
          widget: "table",
          title: "One task fills a blank and the other checks the next line",
          caption: "Both tasks use unlabeled Wikipedia text.",
          alt: "Masked language modeling hides sat in The cat sat on the mat. Next sentence prediction asks if To buy milk follows The man went to the store.",
          conceptIds: ["c.masked-lm", "c.nsp"],
          params: {
            headers: ["Task", "Input", "Question"],
            rows: [
              ["Masked language modeling", "The cat [MASK] on the mat", "Restore sat"],
              ["Next sentence prediction", "The man went to the store. To buy milk.", "Does the second line follow?"]
            ]
          }
        },
        pitfalls: [
          "Do not confuse this mask with the causal mask from week 8. Here the model sees both sides of the blank.",
          "RoBERTa later drops next sentence prediction. Standard BERT trains it."
        ]
      },
      {
        id: "w09-variants",
        conceptIds: ["c.knowledge-distillation", "c.distilbert", "c.roberta", "c.albert", "c.domain-bert"],
        heading: "Smaller copies and domain copies",
        body: {
          what: "Knowledge distillation trains a small model to match the output probabilities of a large model. A domain BERT is a BERT model trained further on text from one field.",
          why: "Full BERT is large and slow. A field such as medicine uses words that general English does not cover.",
          how: [
            "Train DistilBERT so it copies the probability pattern of BERT.",
            "Train RoBERTa for longer, on more data, and without next sentence prediction.",
            "Share parameters across layers in ALBERT so the model uses less memory.",
            "Keep letter case in RoBERTa and in ALBERT."
          ]
        },
        example: {
          title: "What each copy changes",
          given: "The video gives three measured gains for DistilBERT.",
          steps: [
            "Cut the size by 40 percent.",
            "Raise the speed by 60 percent.",
            "Keep 97 percent of the BERT score.",
            "Use that copy for a mobile or real-time app."
          ],
          result: "RoBERTa usually scores higher than standard BERT. ALBERT is the lite copy with shared parameters."
        },
        table: {
          headers: ["Model", "Change", "Case"],
          rows: [
            ["DistilBERT", "Matches BERT probabilities", "Smaller and faster"],
            ["RoBERTa", "No next sentence task", "Case-sensitive"],
            ["ALBERT", "Shared parameters", "Case-sensitive"],
            ["Domain BERT", "More text from one field", "Finance, PubMed, legal"]
          ]
        },
        pitfalls: [
          "FinanceBERT, PubMedBERT, GerMedBERT, and Legal BERT are domain copies. They are not new architectures."
        ]
      },
      {
        id: "w09-tune",
        conceptIds: ["c.fine-tuning", "c.ex-bert-finetune", "c.rag"],
        heading: "Fine-tuning updates the weights",
        body: {
          what: "Fine-tuning trains a pre-trained model on new data and updates its weights. Retrieval-augmented generation does not change those weights.",
          why: "The lab needs a positive or negative label on a movie review. That task is <a href=\"#c.sentiment-analysis\">sentiment analysis</a>. Week 10 teaches the task and the metrics.",
          how: [
            "Add a linear layer on the BERT output.",
            "Update the base model and the classifier together.",
            "Slice IMDB to 1000 train rows and 200 test rows after a shuffle with seed 42.",
            "Train for 1 epoch at learning rate 2e-5 and weight decay 0.01."
          ]
        },
        visual: {
          widget: "steps",
          title: "Fine-tuning updates the base model and the new layer",
          caption: "The four steps are the lab procedure on the IMDB slice.",
          alt: "Add a classifier, keep 1000 train rows and 200 test rows, train for 1 epoch, and read accuracy 0.8750.",
          conceptIds: ["c.fine-tuning", "c.ex-bert-finetune"],
          params: {
            itemsLabel: "State",
            steps: [
              { label: "Add a linear layer", detail: "BertForSequenceClassification adds the classifier. The label count is 2.", items: ["classifier"], role: "model" },
              { label: "Feed the reviews", detail: "Shuffle with seed 42. Keep 1000 train rows and 200 test rows.", items: ["1000 train", "200 test"], role: "data" },
              { label: "Update the weights", detail: "Train for 1 epoch at learning rate 2e-5.", items: ["new weights"], role: "primary" },
              { label: "Score the test set", detail: "The lab prints accuracy and F1 on the 200 test reviews.", items: ["accuracy 0.8750"], role: "good" }
            ]
          }
        },
        example: {
          title: "One epoch on a small IMDB slice",
          given: "The full IMDB set has 25000 train reviews, 25000 test reviews, and 50000 unsupervised reviews. Labels are Negative at 0 and Positive at 1.",
          steps: [
            "Tokenize with bert-base-uncased, pad to the max length, and cut reviews past 512 tokens.",
            "Train with batch size 8. The run takes 125 steps and 114.3092 seconds.",
            "Read the training loss 0.4287740478515625.",
            "Score the 200 test reviews.",
            "Classify the review \"This movie was absolutely fantastic! The acting was superb.\" as Positive."
          ],
          result: "The lab prints <a href=\"#c.accuracy\">accuracy</a> 0.8750 and an <a href=\"#c.f1-score\">F1 score</a> of 0.8768. Week 10 defines accuracy, F1, <a href=\"#c.precision\">precision</a>, and <a href=\"#c.recall\">recall</a>."
        },
        code: {
          lang: "python",
          caption: "Data slice, classifier head, and one-epoch trainer from lab L04.",
          source: `train_dataset = dataset["train"].shuffle(seed=42).select(range(1000))
test_dataset = dataset["test"].shuffle(seed=42).select(range(200))
tokenizer = BertTokenizer.from_pretrained("bert-base-uncased")
model = BertForSequenceClassification.from_pretrained(
    "bert-base-uncased", num_labels=2)
args = TrainingArguments(
    num_train_epochs=1,
    per_device_train_batch_size=8,
    learning_rate=2e-5,
    weight_decay=0.01)
trainer = Trainer(
    model=model, args=args,
    train_dataset=tokenized_train,
    eval_dataset=tokenized_test)
trainer.train()`
        },
        pitfalls: [
          "The lab says fine-tuning and training are two names for one step. Fine-tuning is continued training of a model that is already pre-trained.",
          "Instructor stress: retrieval-augmented generation is not fine-tuning, because only fine-tuning changes the weights.",
          "The slice is for a run under 5 minutes. A production run should use the full IMDB set.",
          "bert-base-uncased lowercases the input. RoBERTa and ALBERT keep letter case."
        ]
      },
      {
        id: "w09-reject",
        conceptIds: ["c.ex-cpt-baselines", "c.cpt-code", "c.domain-shift"],
        heading: "Classification and clustering miss the code",
        body: {
          what: "The task assigns one CPT code to one clinical note. A CPT code is a 5-digit code for one clinical action.",
          why: "The hospital had about 500000 notes to map. The code list has about 12000 to 15000 codes, and each code has one description line.",
          how: [
            "Reject classification. One line of text is not enough to train about 15000 classes.",
            "Reject regression. The target is a code, not a number on a line.",
            "Reject clustering. A cluster returns many codes, and the task needs one code."
          ]
        },
        example: {
          title: "Why the usual models fail",
          given: "A validation set has about 5000 labeled notes. The lecture also says the code list is 10 to 15 thousand.",
          steps: [
            "Try a class for each code. One line of text is not enough to train it.",
            "Try a cluster of similar codes. The task needs one code.",
            "Score Word2Vec and GloVe. They land near 30 to 40 percent accuracy."
          ],
          result: "Domain shift means those models miss medical jargon and local acronyms. The same runs also land near 32 to 50 percent."
        },
        visual: {
          widget: "compare",
          title: "Semantic mapping is the method that returns one code",
          caption: "Classification and clustering do not meet the one-code requirement.",
          alt: "Classification has one line for each of about 15000 classes. Clustering returns a group. Semantic mapping returns one code.",
          conceptIds: ["c.ex-cpt-baselines", "c.domain-shift"],
          params: {
            options: ["Classify", "Cluster", "Map"],
            criteria: [
              { label: "Output", values: ["One of many classes", "A group of codes", "One code"], best: 2 },
              { label: "Data for each code", values: ["One line", "Mixed notes", "One description"] },
              { label: "Fits this task", values: ["No", "No", "Yes"], best: 2 }
            ],
            scenarios: [
              { label: "This hospital", choose: 2, why: "Each note must receive one CPT code, and each class has only one description line." }
            ]
          }
        },
        pitfalls: [
          "A fair coin is right about half the time on a two-class task. With about 15000 classes, chance is far below 50 percent. The lecture says 30 to 40 percent is worse than a coin toss.",
          "Instructor stress: clustering can help a later step. He did not describe that step."
        ]
      },
      {
        id: "w09-map",
        conceptIds: ["c.semantic-mapping", "c.cpt-code"],
        heading: "Map one note to one code",
        body: {
          what: "Semantic mapping embeds a query and each candidate, then picks the best similarity score.",
          why: "Each of the about 500000 notes had to receive one code from the CPT list.",
          how: [
            "Embed the note and every CPT description.",
            "Score pairs with <a href=\"#c.cosine-similarity\">cosine similarity</a>. Week 6 defines that score.",
            "Keep the description with the highest score, and return its code."
          ]
        },
        formula: [
          {
            label: "Best CPT code",
            latex: "c^{\\ast}=\\arg\\max_{c}\\cos(q,d_{c})",
            where: [
              "\\(q\\): embedding of the transaction",
              "\\(d_{c}\\): embedding of the description for code \\(c\\)",
              "\\(\\cos\\): cosine similarity, defined in week 6",
              "\\(c^{\\ast}\\): code with the highest score"
            ]
          }
        ],
        example: {
          title: "Count a hit on the validation set",
          given: "The validation set has about 5000 notes, and each note has the correct code.",
          steps: [
            "Embed the note and each CPT description.",
            "Rank the codes by cosine similarity.",
            "Count a hit when the top code matches the label."
          ],
          result: "Accuracy is the share of hits. The dashboard later shows the top 3 codes, with a toggle to the top 5."
        },
        visual: {
          widget: "steps",
          title: "Embed both sides, then keep the closest code",
          caption: "The procedure from the live lecture. Cosine similarity is the week 6 score.",
          alt: "Embed the note and each CPT description, score the pairs, and keep the code with the highest score.",
          conceptIds: ["c.semantic-mapping", "c.cpt-code"],
          params: {
            itemsLabel: "State",
            steps: [
              { label: "Read the note", detail: "One transaction is the query.", items: ["short note"], role: "data" },
              { label: "Embed both sides", detail: "Embed the note and every CPT description.", items: ["query vector", "code vectors"], role: "model" },
              { label: "Score pairs", detail: "Cosine similarity ranks the descriptions.", items: ["scores"], role: "primary" },
              { label: "Keep one code", detail: "Return the code with the highest score.", items: ["one CPT code"], role: "good" }
            ]
          }
        },
        pitfalls: [
          "The instructor tried Jaccard, Euclidean distance, and the dot product. Cosine similarity worked best for most of his cases.",
          "Instructor stress: pick the model that fits the task. Do not use a large language model when a smaller model solves the task."
        ]
      },
      {
        id: "w09-repair",
        conceptIds: ["c.pubmedbert", "c.data-augmentation", "c.human-review-flag"],
        heading: "Add words, then use a medical BERT",
        body: {
          what: "PubMedBERT is a BERT model already trained on PubMed medical articles. Data augmentation adds missing information to each short transaction.",
          why: "General English misses the jargon. A <a href=\"#c.short-text\">short text</a> of one or two words also gives the embedding too little to use. Week 11 owns that limit.",
          how: [
            "List non-English tokens with regular expressions.",
            "Ask the business team for a meaning of each token, and add a scraped dictionary.",
            "Write the full form into the same note, so one or two words grow to about 10 to 15 words.",
            "Download PubMedBERT from Hugging Face. It scored best among about 6 or 7 medical models.",
            "Fine-tune that model again on the local notes.",
            "Flag a note for a person when the best score is below a threshold."
          ]
        },
        example: {
          title: "Rough scores on the way to 90 percent",
          given: "The instructor said the figures are rough. He does not remember the exact values.",
          steps: [
            "Score static embeddings near 30 to 40 percent.",
            "Score a CPU run of BERT near 65 percent. He also said 75 percent. That run justified the GPUs.",
            "Score PubMedBERT near 85 percent.",
            "Add the dictionary text and reach about 90 percent.",
            "Fine-tune PubMedBERT on local notes, including a missed name such as Amrut valve.",
            "Reach about 92 to 95 percent on different batches."
          ],
          result: "The dashboard shows the note, the top 3 codes, and a toggle to the top 5. The model runs on Azure."
        },
        visual: {
          widget: "bar",
          title: "A medical BERT and added words raise the score",
          caption: "The bars use his main figures, and he also said 30, 50, 75, and 95 percent.",
          alt: "Static embeddings sit near 0.40, a CPU BERT near 0.65, PubMedBERT near 0.85, added words near 0.90, and the local fine-tune near 0.92.",
          conceptIds: ["c.pubmedbert", "c.data-augmentation", "c.domain-shift"],
          params: {
            categories: ["Static", "BERT", "PubMed", "Augment", "Local"],
            values: [0.4, 0.65, 0.85, 0.9, 0.92],
            highlight: "Local",
            format: "num",
            digits: 2,
            xLabel: "Rough accuracy",
            role: "good"
          }
        },
        pitfalls: [
          "Instructor stress: the gain on these short notes came from more embedding dimensions. He said the notes, at 1 to 5 words, left little context to use.",
          "The video says BERT is special because the vector changes with context. Both claims are in the sources. Use his reason for this case, and the video reason for BERT in general.",
          "He did not give the human-review threshold. He said the choice comes from statistics.",
          "Data augmentation here means added words in the same note. It does not mean noise, and it does not mean new synthetic rows."
        ]
      }
    ]
  },
  quick: {
    keyIdeas: [
      "BERT is a stack of encoders. BERT-Base has 12 layers and BERT-Large has 24. Transfer learning adapts that stack to a smaller task.",
      "Pretraining uses unlabeled Wikipedia text. Masked language modeling restores a hidden token from both sides. Next sentence prediction asks if one sentence follows another.",
      "Knowledge distillation trains a small model to match a large model's probabilities. RoBERTa drops next sentence prediction and usually scores higher.",
      "Fine-tuning updates the weights on new data. Retrieval-augmented generation does not change the weights.",
      "Semantic mapping embeds a note and each CPT description, then keeps the best cosine score. Domain shift is why general English models miss medical jargon.",
      "PubMedBERT starts from PubMed articles. Data augmentation writes missing meanings into the short note. A human-review flag marks a low score."
    ],
    formulas: [
      {
        label: "Best CPT code",
        latex: "c^{\\ast}=\\arg\\max_{c}\\cos(q,d_{c})"
      }
    ],
    traps: [
      "BERT has no decoder. Do not describe it as 12 encoders plus 24 decoders.",
      "Fine-tuning is not a new name for every training run. It continues training and updates the weights.",
      "Retrieval-augmented generation is not fine-tuning.",
      "Do not compare a 15000-class accuracy with a coin toss. Chance on that task is far below 50 percent.",
      "The causal mask hides future tokens. Masked language modeling lets the model see both sides of the blank."
    ],
    recall: [
      { q: "How many encoder layers does BERT-Base have?", a: "12. BERT-Large has 24. There is no decoder." },
      { q: "What does masked language modeling hide?", a: "A token. The model restores it from the left context and the right context." },
      { q: "What does fine-tuning change?", a: "The weights. The result is a new model." },
      { q: "Why did classification fail for CPT codes?", a: "There are about 15000 classes and only one description line for each class." },
      { q: "What did data augmentation add?", a: "The meaning of each acronym and each unknown word, inside the same note." }
    ]
  }
};
