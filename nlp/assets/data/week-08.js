window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-08"] = {
  week: 8,
  title: "Transformers and Hugging Face",
  module: "Neural models and transformers",
  overview: "A recurrent net must finish one token before it reads the next, so a long document trains slowly. This week replaces that chain with attention, which scores every token against every other token in one step. You then call those models through Hugging Face.",
  bigIdea: "A transformer reads every token in parallel, and attention plus positional encoding supply the links and the order.",
  detailed: {
    sections: [
      {
        id: "w08-limit",
        conceptIds: ["c.sequential-processing", "c.long-range-dependency", "c.ex-mera-naam"],
        heading: "Token by token is slow and forgetful",
        body: {
          what: "Sequential processing means the model must finish one token before it reads the next token. A long-range dependency is a link between tokens that sit far apart.",
          why: "Word 100 waits for word 99. In a long short-term memory net, the first word often fades by word 100.",
          how: [
            "Count the wait on a document of 10000 words.",
            "A feed-forward net also has no memory of earlier tokens.",
            "A recurrent net keeps some context, and it stays sequential."
          ]
        },
        example: {
          title: "Mera naam Utkarsh hai",
          given: "The desired English line is My name is Utkarsh.",
          steps: [
            "Translate the Hindi line one word at a time with a feed-forward net.",
            "Watch the output put is at the end: my name Utkarsh is.",
            "Pass a hidden state forward in a recurrent net.",
            "Let that net place is before the name."
          ],
          result: "The feed-forward net keeps no context. The recurrent net keeps some context, and it waits for each token."
        },
        pitfalls: [
          "Instructor stress: in project work, learn how to call a transformer. The inner blocks matter most in an interview."
        ]
      },
      {
        id: "w08-paper",
        conceptIds: ["c.attention-paper", "c.transformer", "c.parallel-processing"],
        heading: "Attention replaces the recurrent chain",
        body: {
          what: "Attention Is All You Need is the 2017 paper that drops recurrent nets and convolutional nets. A transformer maps a sequence to a sequence with attention and with no recurrence.",
          why: "Parallel processing reads the whole sequence at the same time. That is how a large model trains faster than a recurrent net.",
          how: [
            "Read the paper after this week. The instructor said a first read is hard.",
            "Drop the step-by-step chain.",
            "Score every token against every other token in one step.",
            "Mark order with positional encoding, because the parallel step does not store it."
          ]
        },
        example: {
          title: "What the lecture lists as gains",
          given: "Google Brain published the paper in 2017.",
          steps: [
            "Stack blocks that you can add or remove.",
            "Process tokens in parallel.",
            "Keep early context that a long recurrent path would lose."
          ],
          result: "The video names BERT, GPT-3, Gemini, and Claude as later models from this design."
        },
        pitfalls: [
          "Instructor stress: interviews need the encoder-decoder layout, attention, and positional encoding."
        ]
      },
      {
        id: "w08-attention",
        conceptIds: ["c.self-attention", "c.attention", "c.query-key-value"],
        heading: "Each token scores every other token",
        body: {
          what: "Self-attention lets each token score its link to every token in the same sequence. Attention compares a query with each key, applies <a href=\"#c.softmax\">softmax</a>, and mixes the values.",
          why: "A pronoun has to find its noun. A high score means the two tokens are relevant to each other.",
          how: [
            "Build a query, a key, and a value for each token.",
            "Use a learned weight matrix for each of the three vectors.",
            "Take the dot product of the query and the keys.",
            "Divide by the square root of the key dimension, then apply softmax.",
            "Mix the values with those weights."
          ]
        },
        formula: [
          {
            label: "Scaled dot-product attention",
            latex: "\\operatorname{Attention}(Q,K,V)=\\operatorname{softmax}\\left(\\frac{QK^{T}}{\\sqrt{d_{k}}}\\right)V",
            where: [
              "\\(Q\\): query matrix",
              "\\(K\\): key matrix",
              "\\(V\\): value matrix",
              "\\(d_{k}\\): dimension of each key"
            ]
          },
          {
            label: "Query, key, and value",
            latex: "Q=XW_{Q},\\quad K=XW_{K},\\quad V=XW_{V}",
            where: [
              "\\(X\\): token vectors after the position mark",
              "\\(W_{Q}\\), \\(W_{K}\\), and \\(W_{V}\\): learned weight matrices"
            ]
          }
        ],
        example: {
          title: "It puts the most weight on animal",
          given: "The sentence is The animal did not cross the street because it was too tired. This worked case uses raw dots 4, 0, and 2 for animal, street, and it. The key size is 4.",
          steps: [
            "Divide the raw dots 4, 0, and 2 by 2.",
            "Exponentiate the scaled scores 2, 0, and 1.",
            "Divide 7.389, 1, and 2.718 by their sum 11.107."
          ],
          result: "The weights are 0.665, 0.090, and 0.245. Animal is highest, so it refers to the animal."
        },
        visual: {
          widget: "heatmap",
          title: "It attends to animal, not to the street",
          caption: "This worked row is softmax of the scaled scores 2, 0, and 1.",
          alt: "The query it puts weight 0.665 on animal, 0.090 on street, and 0.245 on itself.",
          conceptIds: ["c.self-attention", "c.attention"],
          params: {
            rows: ["it"],
            cols: ["animal", "street", "it"],
            values: [[0.665, 0.09, 0.245]],
            format: "num",
            digits: 3,
            rowLabel: "Query",
            colLabel: "Key",
            highlight: [0, 0],
            role: "primary"
          }
        },
        pitfalls: [
          "The video says the query is the user prompt, the key is a label, and the value is the word meaning.",
          "The lecture says the key is the position tag. Each of the three vectors is a learned projection of the token.",
          "Week 7 defines softmax. This week only uses it to turn the scores into weights."
        ]
      },
      {
        id: "w08-heads",
        conceptIds: ["c.multi-head-attention"],
        heading: "Many heads run at the same time",
        body: {
          what: "Multi-head attention runs many attention calculations in parallel and joins the outputs.",
          why: "One head can focus on grammar, another on word links, and another on pronouns. The model keeps all of those links.",
          how: [
            "Run 8 heads at the same time, as in the video.",
            "Give each head its own query, key, and value weights.",
            "Concatenate the head outputs."
          ]
        },
        visual: {
          widget: "mermaid",
          title: "The heads score one sentence, then the model joins them",
          caption: "The figure shows two of the eight heads from the video.",
          alt: "The sentence goes to a grammar head and a pronoun head at the same time. The model then joins the head outputs.",
          conceptIds: ["c.multi-head-attention"],
          code: "flowchart TD\n  A[Sentence]:::data --> B[Grammar]:::model\n  A --> C[Pronouns]:::ctx\n  B --> D[Join]:::good\n  C --> D",
          params: {}
        },
        pitfalls: [
          "The lecture says attention across different words is multi-head attention. The video uses 8 parallel heads on one sentence."
        ]
      },
      {
        id: "w08-position",
        conceptIds: ["c.positional-encoding"],
        heading: "A position mark restores the order",
        body: {
          what: "Positional encoding adds each token position to its vector with sine and cosine waves.",
          why: "The transformer reads every token at the same time, so two sentences with the same words look the same until you add order.",
          how: [
            "Add the position signal before the encoder.",
            "Use sine and cosine waves for that signal.",
            "Treat the integers in the video as a picture of those waves."
          ]
        },
        example: {
          title: "Dog and man trade places",
          given: "The lecture also tags I am student as P1, P2, and P3.",
          steps: [
            "Assign positions 1, 2, 3, 4, and 5 to The dog bit the man.",
            "In The man bit the dog, put man at position 2 and dog at position 5.",
            "Add those position marks to the token vectors."
          ],
          result: "The word dog is not the same vector in the two sentences, because its position changed."
        },
        visual: {
          widget: "table",
          title: "Dog and man swap positions, so the vectors differ",
          caption: "The integers are the video's picture of the sine and cosine signal.",
          alt: "In The dog bit the man, dog is position 2 and man is position 5. In The man bit the dog, those positions swap.",
          conceptIds: ["c.positional-encoding"],
          params: {
            headers: ["Word", "The dog bit the man", "The man bit the dog"],
            rows: [
              ["dog", "2", "5"],
              ["man", "5", "2"],
              ["bit", "3", "3"]
            ]
          }
        },
        pitfalls: [
          "The integer positions in the video are a picture. The method itself uses sine and cosine waves."
        ]
      },
      {
        id: "w08-blocks",
        conceptIds: ["c.encoder", "c.position-wise-ffn", "c.decoder", "c.cross-attention", "c.causal-mask", "c.layer-norm", "c.transformer-stack"],
        heading: "Encoders read, decoders write",
        body: {
          what: "The encoder reads the input and builds the representation that the decoder uses. The decoder writes the output one token at a time.",
          why: "An encoder supports <a href=\"#c.nlu\">natural language understanding</a>, such as a class label. A decoder supports <a href=\"#c.nlg\">natural language generation</a>.",
          how: [
            "Run self-attention, then a feed-forward sublayer, inside each encoder block.",
            "Use the same feed-forward network at every token position.",
            "Let cross-attention score each target token against the encoder outputs.",
            "Hide later target tokens with a causal mask. Training feeds the target shifted one step right.",
            "Rescale activations with layer normalization so they share one range.",
            "The 2017 model stacks 6 encoder blocks and then 6 decoder blocks."
          ]
        },
        example: {
          title: "A mask is not a reward",
          given: "The video labels the decoder input as outputs shifted right.",
          steps: [
            "Show the decoder only the target tokens that came earlier.",
            "Do not show the token it must predict next.",
            "Score the source with cross-attention while the decoder writes."
          ],
          result: "The causal mask hides future tokens. It is not reinforcement learning from human feedback."
        },
        visual: {
          widget: "steps",
          title: "A token is embedded, scored, and then written out",
          caption: "One pass from input tokens to output probabilities in the 2017 transformer.",
          alt: "Tokens get embeddings and position marks, then self-attention, a feed-forward layer, cross-attention, and softmax.",
          conceptIds: ["c.encoder", "c.decoder", "c.cross-attention"],
          params: {
            itemsLabel: "Data",
            steps: [
              { label: "Embed", detail: "Turn each token into a vector.", items: ["token vectors"], role: "data" },
              { label: "Add position", detail: "Add the sine and cosine position mark.", items: ["vectors + position"], role: "context" },
              { label: "Self-attention", detail: "Each token scores the other tokens in its sequence.", items: ["attention weights"], role: "model" },
              { label: "Feed-forward", detail: "The same feed-forward layer runs at every position.", items: ["encoder out"], role: "primary" },
              { label: "Cross-attention", detail: "Each target token scores the encoder outputs.", items: ["source context"], role: "model" },
              { label: "Softmax", detail: "Turn the decoder scores into token probabilities.", items: ["next token"], role: "good" }
            ]
          }
        },
        pitfalls: [
          "The lecture calls the causal mask reinforcement learning from human feedback. A causal mask only hides future tokens.",
          "The lecture also masks sat in The cat sat on the mat. That task is masked language modeling in week 9.",
          "BERT-Base has 12 encoder layers and no decoder. BERT-Large has 24 encoder layers. The lecture says 12 encoders and 24 decoders.",
          "The lecture says the stack count is how many words run at one time. Parallel work comes from self-attention. The stack is a series of blocks."
        ]
      },
      {
        id: "w08-families",
        conceptIds: ["c.encoder-only-model", "c.decoder-only-model", "c.encoder-decoder-model"],
        heading: "Three families keep different halves",
        body: {
          what: "An encoder-only model reads the full sentence in both directions. A decoder-only model writes the next token from earlier tokens only. An encoder-decoder model reads a source and writes a target.",
          why: "Classification needs a reader. Generation needs a writer. Translation needs both.",
          how: [
            "Use BERT, RoBERTa, or DistilBERT when the task is classification or sentiment.",
            "Use GPT-3, GPT-4, or Llama when the task is to write. The T in GPT means Transformer.",
            "Use T5 or BART for translation and summarization."
          ]
        },
        table: {
          headers: ["Family", "Sees", "Examples"],
          rows: [
            ["Encoder-only", "The whole sentence", "BERT, RoBERTa"],
            ["Decoder-only", "Earlier tokens only", "GPT-3, Llama"],
            ["Encoder-decoder", "Source, then target", "T5, BART"]
          ]
        },
        pitfalls: [
          "Do not ask an encoder-only model to write a new sentence. It returns an understanding, such as a class."
        ]
      },
      {
        id: "w08-hub",
        conceptIds: ["c.hugging-face", "c.hf-datasets", "c.hf-spaces", "c.hf-token"],
        heading: "Hugging Face hosts the models",
        body: {
          what: "Hugging Face is a site where people share models, datasets, and applications. The video says the site hosts more than 2 million models.",
          why: "You can download a finished model, and you do not train a transformer from the start. A Hugging Face token lets code download a model that asks for access.",
          how: [
            "Open a model page for the description, the Python snippet, and the browser demo.",
            "Open a dataset page for the description and the load code.",
            "Open a Space to run an application in the browser.",
            "Create a token under Access Tokens. Store it as HF_TOKEN in Colab secrets."
          ]
        },
        code: {
          lang: "python",
          caption: "Load the Colab secret from lab L03.",
          source: `from google.colab import userdata
HF_TOKEN = userdata.get('HF_TOKEN')`
        },
        example: {
          title: "A fill-mask demo in the browser",
          given: "The model page runs bert-base-uncased.",
          steps: [
            "Type Paris is the [MASK] of France.",
            "Read the top word."
          ],
          result: "The top word is capital, at about 99 percent. Other words are heart, center, centre, and city."
        },
        pitfalls: [
          "Instructor stress: do not paste an access key in the notebook. Load HF_TOKEN from Colab secrets.",
          "Not every model needs the token. The video says most models do, so load the key first."
        ]
      },
      {
        id: "w08-lab",
        conceptIds: ["c.fill-mask", "c.checkpoint", "c.ex-hf-tutorial"],
        heading: "Call a model by its checkpoint",
        body: {
          what: "Fill-mask hides one token and asks the model to predict that token. A checkpoint is the model name that from_pretrained downloads.",
          why: "The same two calls load a reader for fill-mask and a translator for English to Tamil.",
          how: [
            "Call pipeline with fill-mask and bert-base-uncased.",
            "Pass the checkpoint string to AutoTokenizer and to AutoModelForSeq2SeqLM.",
            "Generate with max length 128, and drop special tokens when you decode."
          ]
        },
        example: {
          title: "Two fill-mask lines and one translation",
          given: "The translation checkpoint is suriya7/English-to-Tamil.",
          steps: [
            "Mask the verb in The cat [MASK] on the mat.",
            "Read the top word sat, at 16.8 percent. Other high words are lay, was, landed, and collapsed.",
            "Translate hardwork never fail.",
            "Translate the cat sat on the mat and check the Tamil."
          ],
          result: "The hard-work line returns a Tamil sentence with that meaning. The cat line returns a Tamil sentence that does not mean the cat sat on the mat."
        },
        code: {
          lang: "python",
          caption: "Fill-mask and the English-to-Tamil checkpoint from lab L03.",
          source: `unmasker = pipeline("fill-mask", model="bert-base-uncased")
checkpoint = "suriya7/English-to-Tamil"
tokenizer = AutoTokenizer.from_pretrained(checkpoint)
model = AutoModelForSeq2SeqLM.from_pretrained(checkpoint)
out = model.generate(**tokenized, max_length=128)
text = tokenizer.decode(out[0], skip_special_tokens=True)`
        },
        pitfalls: [
          "The printed Tamil for the cat sat on the mat means the knife was sitting on the ship. Do not treat that printout as a correct translation.",
          "Loading bert-base-uncased for fill-mask reports unexpected pooler weights. The notebook says you can ignore them for this task.",
          "The hello-model fill-mask line returns fashion as the top word. Other words are role, new, super, and fine."
        ]
      }
    ]
  },
  quick: {
    keyIdeas: [
      "Sequential processing waits for the previous token. A transformer drops that chain and uses parallel processing.",
      "Attention Is All You Need is the 2017 paper that replaces recurrent nets with attention.",
      "Self-attention scores each token against the others. Attention mixes values with softmax weights on query, key, and value.",
      "Multi-head attention runs many heads in parallel. The video uses 8 heads. Positional encoding adds order with sine and cosine.",
      "The encoder reads the source. The decoder writes the target. Cross-attention lets the decoder read the encoder output.",
      "An encoder-only model reads the whole sentence. A decoder-only model sees only earlier tokens. An encoder-decoder model does both.",
      "Hugging Face hosts models, datasets, and Spaces. A Hugging Face token belongs in Colab secrets, not in the notebook."
    ],
    formulas: [
      {
        label: "Scaled dot-product attention",
        latex: "\\operatorname{Attention}(Q,K,V)=\\operatorname{softmax}\\left(\\frac{QK^{T}}{\\sqrt{d_{k}}}\\right)V"
      }
    ],
    traps: [
      "Do not treat the query as the user prompt. The query, the key, and the value are learned projections of the token.",
      "Multi-head attention is many parallel heads, not merely attention between two different words.",
      "A causal mask hides future target tokens. It is not reinforcement learning from human feedback.",
      "BERT is encoder-only. BERT-Base has 12 encoder layers, and BERT-Large has 24. It has no decoder.",
      "The stack count is not the number of tokens processed at one time. Self-attention does that parallel work."
    ],
    recall: [
      { q: "Why does a transformer need positional encoding?", a: "It reads tokens in parallel, so it has no order until you add a position mark." },
      { q: "What does it refer to in the animal sentence?", a: "The animal. It scores higher with animal than with street." },
      { q: "What does a causal mask hide?", a: "Later target tokens. Training also shifts the target one step to the right." },
      { q: "Which family writes the next token from the past only?", a: "A decoder-only model, such as GPT. The T in GPT means Transformer." },
      { q: "Where do you store a Hugging Face token?", a: "Store it as HF_TOKEN in Colab secrets. Do not paste it in the notebook." }
    ]
  }
};
