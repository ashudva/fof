// Week 8 notes, schema v2. Source: _work/v2-spec/week-08.mjs. Built by scripts/notes-kit/v2-convert.mjs from _work/v1/week-08.js. Edit the spec, not this file.
window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-08"] = {
  "week": 8,
  "title": "Transformers and Hugging Face",
  "module": "Neural models and transformers",
  "overview": "A recurrent net must finish one token before it reads the next, so a long document trains slowly. This week replaces that chain with attention, which scores every token against every other token in one step. You then call those models through Hugging Face.",
  "bigIdeas": [
    {
      "text": "A transformer drops the recurrent chain and reads all tokens at once, so self-attention supplies the links and positional encoding supplies the order.",
      "sections": [
        "w08-limit",
        "w08-paper",
        "w08-attention",
        "w08-heads",
        "w08-position"
      ]
    },
    {
      "text": "Encoder blocks read and decoder blocks write, and the three model families keep one half or both halves.",
      "sections": [
        "w08-blocks",
        "w08-families"
      ]
    },
    {
      "text": "Hugging Face gives you finished transformers that you call by checkpoint name, with the access token kept in Colab secrets.",
      "sections": [
        "w08-hub",
        "w08-lab"
      ]
    }
  ],
  "storyline": [
    {
      "section": "w08-limit",
      "text": "A recurrent net makes each token wait and loses early context, so long texts train slowly."
    },
    {
      "section": "w08-paper",
      "text": "The 2017 paper removes the chain, and the transformer reads all tokens at the same time. Those tokens still need links to each other."
    },
    {
      "section": "w08-attention",
      "text": "Self-attention gives that parallel read its links, because each token scores every other token, and many heads repeat the scoring."
    },
    {
      "section": "w08-position",
      "text": "Parallel reading loses order, so positional encoding adds a position signal to each token. Then the parts are ready to join in blocks."
    },
    {
      "section": "w08-blocks",
      "text": "Encoder blocks and decoder blocks combine these parts, and cross-attention joins the two halves. A task can keep one half or both."
    },
    {
      "section": "w08-families",
      "text": "A task can need only the reader, only the writer, or both, and that choice gives three model families."
    },
    {
      "section": "w08-hub",
      "text": "You do not train these models from the start, because Hugging Face hosts finished ones, and a token gives access."
    },
    {
      "section": "w08-lab",
      "text": "A checkpoint name loads a model in a few lines, and the lab calls one reader and one translator."
    }
  ],
  "detailed": {
    "sections": [
      {
        "id": "w08-limit",
        "conceptIds": [
          "c.sequential-processing",
          "c.long-range-dependency",
          "c.ex-mera-naam"
        ],
        "heading": "Why is token-by-token reading a problem?",
        "takeaway": "Sequential processing makes each token wait for the previous one, and tokens that sit far apart lose their link.",
        "blocks": [
          {
            "type": "chain",
            "label": "What a long document costs",
            "steps": [
              {
                "label": "Document length",
                "dir": "up"
              },
              {
                "label": "Training time",
                "dir": "up",
                "why": "Word 100 waits for word 99. A document of 10000 words has 10000 waits in a row."
              },
              {
                "label": "Early context",
                "dir": "down",
                "why": "In a long short-term memory net, the first word often fades by word 100."
              }
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "A long-range dependency is a link between tokens that sit far apart."
          },
          {
            "type": "example",
            "title": "Mera naam Utkarsh hai",
            "given": "The desired English line is My name is Utkarsh.",
            "steps": [
              "Translate the Hindi line one word at a time with a feed-forward net.",
              "Watch the output put is at the end: my name Utkarsh is.",
              "Pass a hidden state forward in a recurrent net.",
              "Let that net place is before the name."
            ],
            "result": "The feed-forward net keeps no context. The recurrent net keeps some context, and it waits for each token."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "In project work, learn how to call a transformer. In an interview, the inner blocks matter most."
            ]
          }
        ]
      },
      {
        "id": "w08-paper",
        "conceptIds": [
          "c.attention-paper",
          "c.transformer",
          "c.parallel-processing"
        ],
        "heading": "One paper replaced the recurrent chain",
        "takeaway": "The 2017 paper Attention Is All You Need drops the recurrent chain, so a transformer reads all tokens at the same time.",
        "blocks": [
          {
            "type": "list",
            "label": "What changed",
            "items": [
              "Drop the step-by-step chain. Recurrent nets and convolutional nets leave the design.",
              "Score every token against every other token in one step.",
              "Mark order with a position signal, because reading in parallel does not store it.",
              "Parallel processing reads the whole sequence at the same time, so a large model trains faster."
            ]
          },
          {
            "type": "example",
            "title": "What the lecture lists as gains",
            "given": "Google Brain published the paper in 2017.",
            "steps": [
              "Stack blocks that you can add or remove.",
              "Process tokens in parallel.",
              "Keep early context that a long recurrent path would lose."
            ],
            "result": "The video names BERT, GPT-3, Gemini, and Claude as later models from this design."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Interviews need the encoder-decoder layout, attention, and positional encoding.",
              "A first read of the paper is hard. Read it after this week."
            ]
          }
        ]
      },
      {
        "id": "w08-attention",
        "conceptIds": [
          "c.self-attention",
          "c.attention",
          "c.query-key-value"
        ],
        "heading": "How does a token find the tokens that matter?",
        "takeaway": "Self-attention gives each token a score for every token in its sentence. It then mixes the tokens by those scores.",
        "builds": {
          "id": "c.softmax",
          "text": "Softmax turns the scaled scores into weights that sum to 1."
        },
        "blocks": [
          {
            "type": "formula",
            "items": [
              {
                "label": "Scaled dot-product attention",
                "latex": "\\operatorname{Attention}(Q,K,V)=\\operatorname{softmax}\\left(\\frac{QK^{T}}{\\sqrt{d_{k}}}\\right)V",
                "where": [
                  "\\(Q\\): query matrix",
                  "\\(K\\): key matrix",
                  "\\(V\\): value matrix",
                  "\\(d_{k}\\): dimension of each key"
                ]
              },
              {
                "label": "Query, key, and value",
                "latex": "Q=XW_{Q},\\quad K=XW_{K},\\quad V=XW_{V}",
                "where": [
                  "\\(X\\): token vectors after the position mark",
                  "\\(W_{Q}\\), \\(W_{K}\\), and \\(W_{V}\\): learned weight matrices"
                ]
              }
            ]
          },
          {
            "type": "steps",
            "label": "Score and mix",
            "items": [
              "Make a query, a key, and a value for each token with three learned weight matrices.",
              "Take the dot product of the query and each key.",
              "Divide by the square root of the key dimension, then apply softmax.",
              "Mix the values with those weights."
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "A pronoun has to find its noun. A high score means that two tokens are relevant to each other."
          },
          {
            "type": "example",
            "title": "It puts the most weight on animal",
            "given": "The sentence is The animal did not cross the street because it was too tired. This worked case uses raw dots 4, 0, and 2 for animal, street, and it. The key size is 4.",
            "steps": [
              "Divide the raw dots 4, 0, and 2 by 2.",
              "Exponentiate the scaled scores 2, 0, and 1.",
              "Divide 7.389, 1, and 2.718 by their sum 11.107."
            ],
            "result": "The weights are 0.665, 0.090, and 0.245. Animal is highest, so it refers to the animal."
          },
          {
            "type": "visual",
            "widget": "heatmap",
            "title": "It attends to animal, not to the street",
            "caption": "This worked row is softmax of the scaled scores 2, 0, and 1.",
            "alt": "The query it puts weight 0.665 on animal, 0.090 on street, and 0.245 on itself.",
            "conceptIds": [
              "c.self-attention",
              "c.attention"
            ],
            "params": {
              "rows": [
                "it"
              ],
              "cols": [
                "animal",
                "street",
                "it"
              ],
              "values": [
                [
                  0.665,
                  0.09,
                  0.245
                ]
              ],
              "format": "num",
              "digits": 3,
              "rowLabel": "Query",
              "colLabel": "Key",
              "highlight": [
                0,
                0
              ],
              "role": "primary"
            }
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Remember that attention is a function of Q, K, and V."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The video calls the query the user prompt, and the lecture calls the key a position tag. The query, the key, and the value are learned projections of the token."
            ]
          }
        ]
      },
      {
        "id": "w08-heads",
        "conceptIds": [
          "c.multi-head-attention"
        ],
        "heading": "Why run many attention heads?",
        "takeaway": "Multi-head attention runs many attention calculations at the same time, so each head can look at a different kind of link.",
        "blocks": [
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "The heads score one sentence, then the model joins them",
            "caption": "The figure shows two of the eight heads from the video.",
            "alt": "The sentence goes to a grammar head and a pronoun head at the same time. The model then joins the head outputs.",
            "conceptIds": [
              "c.multi-head-attention"
            ],
            "code": "flowchart TD\n  A[Sentence]:::data --> B[Grammar]:::model\n  A --> C[Pronouns]:::ctx\n  B --> D[Join]:::good\n  C --> D",
            "params": {}
          },
          {
            "type": "steps",
            "label": "Build the heads",
            "items": [
              "Run 8 heads at the same time, as in the video.",
              "Give each head its own query, key, and value weights.",
              "Concatenate the head outputs."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Multi-head attention is many parallel heads on one sentence. It is not attention between two different words."
            ]
          }
        ]
      },
      {
        "id": "w08-position",
        "conceptIds": [
          "c.positional-encoding"
        ],
        "heading": "How does a transformer know the word order?",
        "takeaway": "Positional encoding adds a sine and cosine position signal to each token vector, so one word at two positions gets two vectors.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A transformer reads every token at the same time, so two sentences with the same words look the same. Add the position signal to the token vectors before the encoder reads them."
          },
          {
            "type": "example",
            "title": "Dog and man trade places",
            "given": "The lecture also tags I am student as P1, P2, and P3.",
            "steps": [
              "Assign positions 1, 2, 3, 4, and 5 to The dog bit the man.",
              "In The man bit the dog, put man at position 2 and dog at position 5.",
              "Add those position marks to the token vectors."
            ],
            "result": "The word dog is not the same vector in the two sentences, because its position changed."
          },
          {
            "type": "visual",
            "widget": "table",
            "title": "Dog and man swap positions, so the vectors differ",
            "caption": "The integers are the video's picture of the sine and cosine signal.",
            "alt": "In The dog bit the man, dog is position 2 and man is position 5. In The man bit the dog, those positions swap.",
            "conceptIds": [
              "c.positional-encoding"
            ],
            "params": {
              "headers": [
                "Word",
                "The dog bit the man",
                "The man bit the dog"
              ],
              "rows": [
                [
                  "dog",
                  "2",
                  "5"
                ],
                [
                  "man",
                  "5",
                  "2"
                ],
                [
                  "bit",
                  "3",
                  "3"
                ]
              ]
            }
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Positional encoding keeps order when many tokens run together. It is one of the three interview topics."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The integer positions in the video are a picture. The method itself uses sine and cosine waves."
            ]
          }
        ]
      },
      {
        "id": "w08-blocks",
        "conceptIds": [
          "c.encoder",
          "c.position-wise-ffn",
          "c.decoder",
          "c.cross-attention",
          "c.causal-mask",
          "c.layer-norm",
          "c.transformer-stack"
        ],
        "heading": "What do encoder and decoder blocks do?",
        "takeaway": "The encoder reads the input and builds a representation, and the decoder uses it to write the output one token at a time.",
        "blocks": [
          {
            "type": "visual",
            "widget": "steps",
            "title": "A token is embedded, scored, and then written out",
            "caption": "One pass from input tokens to output probabilities in the 2017 transformer.",
            "alt": "Tokens get embeddings and position marks, then self-attention, a feed-forward layer, cross-attention, and softmax.",
            "conceptIds": [
              "c.encoder",
              "c.decoder",
              "c.cross-attention"
            ],
            "params": {
              "itemsLabel": "Data",
              "steps": [
                {
                  "label": "Embed",
                  "detail": "Turn each token into a vector.",
                  "items": [
                    "token vectors"
                  ],
                  "role": "data"
                },
                {
                  "label": "Add position",
                  "detail": "Add the sine and cosine position mark.",
                  "items": [
                    "vectors + position"
                  ],
                  "role": "context"
                },
                {
                  "label": "Self-attention",
                  "detail": "Each token scores the other tokens in its sequence.",
                  "items": [
                    "attention weights"
                  ],
                  "role": "model"
                },
                {
                  "label": "Feed-forward",
                  "detail": "The same feed-forward layer runs at every position.",
                  "items": [
                    "encoder out"
                  ],
                  "role": "primary"
                },
                {
                  "label": "Cross-attention",
                  "detail": "Each target token scores the encoder outputs.",
                  "items": [
                    "source context"
                  ],
                  "role": "model"
                },
                {
                  "label": "Softmax",
                  "detail": "Turn the decoder scores into token probabilities.",
                  "items": [
                    "next token"
                  ],
                  "role": "good"
                }
              ]
            }
          },
          {
            "type": "list",
            "label": "Parts of the 2017 transformer",
            "items": [
              "<b>Encoder:</b> self-attention, then a feed-forward sublayer. It supports <a href=\"#c.nlu\">natural language understanding</a>, such as a class label.",
              "The same feed-forward network runs at every token position.",
              "<b>Decoder:</b> it supports <a href=\"#c.nlg\">natural language generation</a>.",
              "<b>Cross-attention:</b> each target token scores the encoder outputs.",
              "<b>Causal mask:</b> it hides later target tokens. Training feeds the target shifted one step right.",
              "<b>Layer normalization:</b> it rescales activations so that they share one range.",
              "The 2017 model stacks 6 encoder blocks and then 6 decoder blocks."
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "An encoder does the understanding step and does not write new text. Swap the decoder when the target language changes."
            ]
          },
          {
            "type": "example",
            "title": "A mask is not a reward",
            "given": "The video labels the decoder input as outputs shifted right.",
            "steps": [
              "Show the decoder only the target tokens that came earlier.",
              "Do not show the token it must predict next.",
              "Score the source with cross-attention while the decoder writes."
            ],
            "result": "The causal mask hides future tokens. It is not reinforcement learning from human feedback."
          },
          {
            "type": "mistakes",
            "items": [
              "The lecture calls the causal mask reinforcement learning from human feedback. A causal mask only hides later target tokens. The lecture also hides sat in The cat sat on the mat. That task is masked language modeling in week 9.",
              "BERT-Base has 12 encoder layers and no decoder. BERT-Large has 24 encoder layers. The lecture says 12 encoders and 24 decoders.",
              "The lecture says the stack count is how many words run at one time. Parallel work comes from self-attention. The stack is a series of blocks."
            ]
          }
        ]
      },
      {
        "id": "w08-families",
        "conceptIds": [
          "c.encoder-only-model",
          "c.decoder-only-model",
          "c.encoder-decoder-model"
        ],
        "heading": "Which transformer family fits which task?",
        "takeaway": "Pick the family by the task: an encoder-only model reads, a decoder-only model writes, and an encoder-decoder model reads and then writes.",
        "blocks": [
          {
            "type": "compare",
            "label": "Three families",
            "headers": [
              "Family",
              "Sees",
              "Examples"
            ],
            "rows": [
              [
                "Encoder-only",
                "The whole sentence",
                "BERT, RoBERTa"
              ],
              [
                "Decoder-only",
                "Earlier tokens only",
                "GPT-3, Llama"
              ],
              [
                "Encoder-decoder",
                "Source, then target",
                "T5, BART"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Use each family for",
            "items": [
              "<b>Encoder-only:</b> classification or sentiment, with BERT, RoBERTa, or DistilBERT.",
              "<b>Decoder-only:</b> writing, with GPT-3, GPT-4, or Llama. The T in GPT means Transformer.",
              "<b>Encoder-decoder:</b> translation and summarization, with T5 or BART."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Do not ask an encoder-only model to write a new sentence. It returns an understanding, such as a class."
            ]
          }
        ]
      },
      {
        "id": "w08-hub",
        "conceptIds": [
          "c.hugging-face",
          "c.hf-datasets",
          "c.hf-spaces",
          "c.hf-token"
        ],
        "heading": "Where do I get a finished model?",
        "takeaway": "Hugging Face hosts shared models, datasets, and apps, so you download a finished model and do not train a transformer from the start.",
        "blocks": [
          {
            "type": "list",
            "label": "What the site holds",
            "items": [
              "<b>Model page:</b> a description, a Python snippet, and a browser demo. The video says the site hosts more than 2 million models.",
              "<b>Dataset page:</b> a description and the load code.",
              "<b>Space:</b> an application that runs in the browser."
            ]
          },
          {
            "type": "steps",
            "label": "Get a Hugging Face token",
            "items": [
              "Create a token under Access Tokens. The token is a private key that lets code download a model that asks for access.",
              "Store it as HF_TOKEN in Colab secrets.",
              "Load it in the notebook with the code below."
            ]
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Load the Colab secret from lab L03.",
            "source": "from google.colab import userdata\nHF_TOKEN = userdata.get('HF_TOKEN')"
          },
          {
            "type": "example",
            "title": "A fill-mask demo in the browser",
            "given": "The model page runs bert-base-uncased.",
            "steps": [
              "Type Paris is the [MASK] of France.",
              "Read the top word."
            ],
            "result": "The top word is capital, at about 99 percent. Other words are heart, center, centre, and city."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Do not show an access key on the screen or paste it in the notebook. Load HF_TOKEN from Colab secrets."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Not every model needs the token. The video says most models do, so load the key first."
            ]
          }
        ]
      },
      {
        "id": "w08-lab",
        "conceptIds": [
          "c.fill-mask",
          "c.checkpoint",
          "c.ex-hf-tutorial"
        ],
        "heading": "How do I call a model by its checkpoint?",
        "takeaway": "A checkpoint is a model name that from_pretrained downloads, and fill-mask asks that model to predict a hidden token.",
        "blocks": [
          {
            "type": "steps",
            "label": "Call the models",
            "items": [
              "Call pipeline with fill-mask and bert-base-uncased.",
              "Pass the checkpoint string to AutoTokenizer and to AutoModelForSeq2SeqLM.",
              "Generate with max length 128, and drop special tokens when you decode."
            ]
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Fill-mask and the English-to-Tamil checkpoint from lab L03.",
            "source": "unmasker = pipeline(\"fill-mask\", model=\"bert-base-uncased\")\ncheckpoint = \"suriya7/English-to-Tamil\"\ntokenizer = AutoTokenizer.from_pretrained(checkpoint)\nmodel = AutoModelForSeq2SeqLM.from_pretrained(checkpoint)\nout = model.generate(**tokenized, max_length=128)\ntext = tokenizer.decode(out[0], skip_special_tokens=True)"
          },
          {
            "type": "example",
            "title": "Two fill-mask lines and one translation",
            "given": "The translation checkpoint is suriya7/English-to-Tamil.",
            "steps": [
              "Mask the verb in The cat [MASK] on the mat.",
              "Read the top word sat, at 16.8 percent. Other high words are lay, was, landed, and collapsed.",
              "Translate hardwork never fail.",
              "Translate the cat sat on the mat and check the Tamil."
            ],
            "result": "The hard-work line returns a Tamil sentence with that meaning. The cat line returns a Tamil sentence that does not mean the cat sat on the mat."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Check the Tamil output yourself. The instructor cannot read it."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The printed Tamil for the cat sat on the mat means the knife was sitting on the ship. Do not treat that printout as a correct translation."
            ]
          }
        ],
        "background": [
          "Loading bert-base-uncased for fill-mask reports unexpected pooler weights. The notebook says you can ignore them for this task.",
          "The hello-model fill-mask line returns fashion as the top word. Other words are role, new, super, and fine."
        ]
      }
    ]
  },
  "quick": {
    "keyIdeas": [
      "<b>Sequential processing</b> makes each token wait for the previous one. A transformer drops that chain and reads all tokens at the same time.",
      "<b>Attention Is All You Need</b> is the 2017 paper that replaces recurrent nets with attention.",
      "<b>Self-attention</b> scores each token against the other tokens. Attention mixes the values with softmax weights built from queries and keys.",
      "<b>Multi-head attention</b> runs many heads in parallel. The video uses 8 heads.",
      "<b>Positional encoding</b> adds order to the token vectors with sine and cosine waves.",
      "The encoder reads the source. The decoder writes the target. Cross-attention lets the decoder read the encoder output.",
      "An <b>encoder-only model</b> reads the whole sentence. A decoder-only model sees only earlier tokens. An encoder-decoder model reads and then writes.",
      "<b>Hugging Face</b> hosts models, datasets, and Spaces. A Hugging Face token belongs in Colab secrets, not in the notebook."
    ],
    "formulas": [
      {
        "label": "Scaled dot-product attention",
        "latex": "\\operatorname{Attention}(Q,K,V)=\\operatorname{softmax}\\left(\\frac{QK^{T}}{\\sqrt{d_{k}}}\\right)V"
      }
    ],
    "traps": [
      "Do not treat the query as the user prompt. The query, the key, and the value are learned projections of the token.",
      "Multi-head attention is many parallel heads, not merely attention between two different words.",
      "A causal mask hides future target tokens. It is not reinforcement learning from human feedback.",
      "BERT is encoder-only. BERT-Base has 12 encoder layers, and BERT-Large has 24. It has no decoder.",
      "The stack count is not the number of tokens processed at one time. Self-attention does that parallel work."
    ],
    "recall": [
      {
        "q": "Why does a transformer need positional encoding?",
        "a": "It reads tokens in parallel, so it has no order until you add a position mark."
      },
      {
        "q": "What does it refer to in the animal sentence?",
        "a": "The animal. It scores higher with animal than with street."
      },
      {
        "q": "What does a causal mask hide?",
        "a": "Later target tokens. Training also shifts the target one step to the right."
      },
      {
        "q": "Which family writes the next token from the past only?",
        "a": "A decoder-only model, such as GPT. The T in GPT means Transformer."
      },
      {
        "q": "Where do you store a Hugging Face token?",
        "a": "Store it as HF_TOKEN in Colab secrets. Do not paste it in the notebook."
      }
    ]
  }
};
