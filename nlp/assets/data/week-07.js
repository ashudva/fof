// Week 7 notes, schema v2. Source: _work/v2-spec/week-07.mjs. Built by scripts/notes-kit/v2-convert.mjs from _work/v1/week-07.js. Edit the spec, not this file.
window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-07"] = {
  "week": 7,
  "title": "RNN, LSTM, and GRU",
  "module": "Neural models and transformers",
  "overview": "A fixed vector drops word order, so the model cannot tell who did what. This week reads text one token at a time and keeps a hidden state. Gated units protect that memory, and the lab predicts the next token.",
  "bigIdeas": [
    {
      "text": "A recurrent network keeps word order by passing a hidden state from token to token, and one context vector links an input sequence to an output sequence.",
      "sections": [
        "w07-order",
        "w07-seq2seq",
        "w07-rnn",
        "w07-shapes"
      ]
    },
    {
      "text": "Gradients shrink or grow along a long sequence, so the gates of LSTM and GRU protect the memory.",
      "sections": [
        "w07-gradients",
        "w07-lstm",
        "w07-gru"
      ]
    },
    {
      "text": "The same recurrent units predict the next token, softmax turns scores into probabilities, and temperature sets how random the sample is.",
      "sections": [
        "w07-next",
        "w07-train",
        "w07-temperature"
      ]
    }
  ],
  "storyline": [
    {
      "section": "w07-order",
      "text": "A bag-of-words vector drops word order, so a sequential model reads one token at a time."
    },
    {
      "section": "w07-seq2seq",
      "text": "Reading in order lets a model map one sequence to another, but one context vector must hold the whole input."
    },
    {
      "section": "w07-rnn",
      "text": "A recurrent network replaces that single summary with a hidden state that updates at every token. Training that net must then send the error back through every step."
    },
    {
      "section": "w07-gradients",
      "text": "Training sends the error back through every step, and on a long input that signal shrinks or grows."
    },
    {
      "section": "w07-lstm",
      "text": "A cell state and three gates give the signal a safe path, so distant facts survive. Three gates cost more, so the next section asks if fewer gates are enough."
    },
    {
      "section": "w07-gru",
      "text": "A gated recurrent unit keeps the idea with two gates and fewer parameters, so the choice depends on text length and cost."
    },
    {
      "section": "w07-next",
      "text": "The lab applies all three units to next-token prediction, and the training loop with softmax turns scores into word probabilities."
    },
    {
      "section": "w07-temperature",
      "text": "Temperature then reshapes those probabilities, and thus controls how stable or varied the generated text is."
    }
  ],
  "detailed": {
    "sections": [
      {
        "id": "w07-order",
        "conceptIds": [
          "c.sequential-modeling",
          "c.fixed-input-problem",
          "c.loss-of-order"
        ],
        "heading": "Why does word order matter?",
        "takeaway": "Sequential modeling keeps word order, which a fixed-size bag-of-words vector loses.",
        "builds": {
          "id": "c.bag-of-words",
          "text": "A bag of words counts each word and drops the order."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A fixed-input model uses one vector size for every text. Two sentences with the same words then get the same vector. That is the loss of order. A sequential model reads one token at a time, so each word depends on the words before it."
          },
          {
            "type": "list",
            "label": "What you gain",
            "items": [
              "One rule reads a short line and a long paragraph.",
              "The phrase not good reads as bad, because not comes first."
            ]
          },
          {
            "type": "example",
            "title": "Same words, opposite meaning",
            "given": "A vocabulary of 10000 tokens forces an input of size 10000. The two sentences use the same words.",
            "steps": [
              "Build one <a href=\"#c.bag-of-words\">bag of words</a> vector for The dog bit the man.",
              "Build the vector for The man bit the dog.",
              "Compare the two vectors."
            ],
            "result": "The vectors match. Sequential modeling keeps the order that the bag of words drops."
          },
          {
            "type": "mistakes",
            "items": [
              "A feed-forward net (a net with no loop) also has a fixed input layer. A new sentence length does not add neurons."
            ]
          }
        ]
      },
      {
        "id": "w07-seq2seq",
        "conceptIds": [
          "c.seq2seq",
          "c.context-vector",
          "c.information-bottleneck"
        ],
        "heading": "How does one sequence become another?",
        "takeaway": "A sequence-to-sequence model reads the input, squeezes it into one context vector, and writes the output from that vector.",
        "blocks": [
          {
            "type": "list",
            "label": "Three terms",
            "items": [
              "<b>Sequence-to-sequence model:</b> it maps an input sequence to an output sequence. Translation, a summary, and a transcript all fit. The two lengths can differ.",
              "<b>Context vector:</b> one fixed summary of the whole input. The decoder reads it first.",
              "<b>Information bottleneck:</b> one small vector must hold the grammar, the facts, and the tone."
            ]
          },
          {
            "type": "example",
            "title": "I am fine becomes French",
            "given": "The English tokens are I, am, and fine.",
            "steps": [
              "Read I, then am, then fine.",
              "Compress the three tokens into one context vector.",
              "Write je, then vais, then bien."
            ],
            "result": "The French line is the translation of I am fine. Week 8 teaches the <a href=\"#c.encoder\">encoder</a> and the <a href=\"#c.decoder\">decoder</a> as transformer blocks. Here the encoder only writes the context vector."
          },
          {
            "type": "mistakes",
            "items": [
              "On a long input the early tokens can drop out of the context vector. Week 8 uses <a href=\"#c.attention\">attention</a> to ease this limit."
            ]
          }
        ]
      },
      {
        "id": "w07-rnn",
        "conceptIds": [
          "c.rnn",
          "c.rnn-hidden-state",
          "c.shared-rnn-weights"
        ],
        "heading": "How does a recurrent network remember?",
        "takeaway": "A recurrent neural network passes a hidden state (its memory) to the next token and reuses the same weights at every step.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A feed-forward net has no path back to earlier tokens. The loop stores what the net has already read. The hidden state is the memory at the current step. Tanh squashes each value into the range -1 to 1."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "RNN hidden state",
                "latex": "h_{t}=\\tanh(W_{hh}h_{t-1}+W_{xh}x_{t})",
                "where": [
                  "\\(h_{t}\\): hidden state at step \\(t\\)",
                  "\\(h_{t-1}\\): hidden state from the previous step",
                  "\\(x_{t}\\): current input",
                  "\\(W_{hh}\\) and \\(W_{xh}\\): weight matrices"
                ]
              }
            ]
          },
          {
            "type": "visual",
            "widget": "steps",
            "title": "Each token updates one hidden state and passes it on",
            "caption": "One step of a recurrent neural network. The weights stay the same at every token.",
            "alt": "The net reads x_t, adds it to h from the previous step, applies tanh, and passes the new h forward.",
            "conceptIds": [
              "c.rnn",
              "c.rnn-hidden-state"
            ],
            "params": {
              "itemsLabel": "State",
              "steps": [
                {
                  "label": "Read the token",
                  "detail": "The input at this step is x_t.",
                  "items": [
                    "x_t"
                  ],
                  "role": "data"
                },
                {
                  "label": "Bring the memory",
                  "detail": "The previous step sends its hidden state.",
                  "items": [
                    "h previous"
                  ],
                  "role": "context"
                },
                {
                  "label": "Add, then tanh",
                  "detail": "Add the two weighted terms. Tanh builds the new hidden state.",
                  "items": [
                    "tanh of the sum"
                  ],
                  "role": "model"
                },
                {
                  "label": "Pass it on",
                  "detail": "The next token receives this hidden state.",
                  "items": [
                    "h_t"
                  ],
                  "role": "good"
                }
              ]
            }
          },
          {
            "type": "example",
            "title": "Five words, five copies",
            "given": "A sentence has 5 words. The three matrices are W_xh, W_hh, and W_hy.",
            "steps": [
              "Unroll the net into 5 copies, one copy for each word.",
              "Pass h from copy 1 into copy 2, and so on.",
              "Use the same three matrices in every copy."
            ],
            "result": "The net learns one rule for every position. It does not learn a new matrix for word 5."
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Recurrent layer and last-step logits from lab L05.",
            "source": "self.embedding = nn.Embedding(vocab_size, embed_dim)\nself.rnn = nn.RNN(\n    embed_dim, hidden_dim, num_layers,\n    batch_first=True,\n    dropout=dropout if num_layers > 1 else 0,\n)\nout, hidden = self.rnn(emb, hidden)\nlogits = self.fc(self.dropout(out[:, -1, :]))"
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "The exam view is application, not a full derivation."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The video says the update is a product of the two terms. The update adds those terms inside tanh.",
              "Shared recurrent weights are one set of matrices. They are not a new set at each position."
            ]
          }
        ]
      },
      {
        "id": "w07-shapes",
        "conceptIds": [
          "c.many-to-one",
          "c.one-to-many",
          "c.many-to-many",
          "c.synced-many-to-many"
        ],
        "heading": "Which input-output shape fits the task?",
        "takeaway": "The task sets the shape: one label from many tokens is many-to-one, and a sequence from a sequence is many-to-many.",
        "blocks": [
          {
            "type": "compare",
            "label": "Four shapes",
            "headers": [
              "Shape",
              "Input",
              "Output"
            ],
            "rows": [
              [
                "Many-to-one",
                "A review",
                "One label"
              ],
              [
                "One-to-many",
                "One image",
                "A caption"
              ],
              [
                "Many-to-many",
                "English",
                "French"
              ],
              [
                "Synced",
                "Each frame",
                "One label"
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "A synced many-to-many network gives one label to each input step, for example one label for each video frame."
          },
          {
            "type": "example",
            "title": "Four tasks from the video",
            "given": "Each row is one shape from the video.",
            "steps": [
              "Score The movie was terrible as negative.",
              "Turn one image vector into the caption a cat sat on a sofa.",
              "Translate English to French, and let the lengths differ.",
              "Label each video frame, for example Running or Jumping."
            ],
            "result": "The first task is many-to-one. The last task is synced, with one label on each frame."
          },
          {
            "type": "mistakes",
            "items": [
              "Do not treat every sequence task as many-to-one. Translation has a sequence on both sides."
            ]
          }
        ]
      },
      {
        "id": "w07-gradients",
        "conceptIds": [
          "c.bptt",
          "c.vanishing-gradient",
          "c.exploding-gradient",
          "c.gradient-clipping"
        ],
        "heading": "Why do early words get lost in training?",
        "takeaway": "On the way back through many steps, the error signal either shrinks (vanishing gradient) or grows (exploding gradient).",
        "builds": {
          "id": "c.rnn-hidden-state",
          "text": "The hidden state links every step, so the error must travel back along the same links."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A gradient is the signal that tells each weight how to change. Backpropagation through time sends the output error from the last token back to the first token."
          },
          {
            "type": "chain",
            "label": "Vanishing gradient",
            "steps": [
              {
                "label": "Steps back toward the first token",
                "dir": "up"
              },
              {
                "label": "Gradient size",
                "dir": "down",
                "why": "The net multiplies one factor below 1 at each step, so the product shrinks toward zero."
              },
              {
                "label": "Weight updates for early tokens",
                "dir": "down",
                "why": "The net then keeps only the recent words."
              }
            ]
          },
          {
            "type": "list",
            "label": "Exploding gradient and the fix",
            "items": [
              "A factor above 1 makes the gradient grow without a bound. A factor of 1.1 grows to about 13781 after 100 steps.",
              "Gradient clipping caps the gradient. The lab uses max norm 5."
            ]
          },
          {
            "type": "visual",
            "widget": "line",
            "title": "A factor of 0.9 is almost gone after a few dozen steps",
            "caption": "The curve uses the video factor 0.9, and step 100 equals 0.0000266, not 0.000001.",
            "alt": "The factor falls from 0.900 at step 1 to 0.015 at step 40. At step 100 it is 0.0000266.",
            "conceptIds": [
              "c.vanishing-gradient",
              "c.bptt"
            ],
            "params": {
              "x": [
                1,
                5,
                10,
                20,
                40
              ],
              "series": [
                {
                  "label": "0.9 each step",
                  "values": [
                    0.9,
                    0.59,
                    0.349,
                    0.122,
                    0.015
                  ],
                  "role": "cost"
                }
              ],
              "xLabel": "Steps back",
              "yLabel": "Remaining factor",
              "format": "num",
              "digits": 3,
              "zero": true
            }
          },
          {
            "type": "example",
            "title": "France has to survive the paragraph",
            "given": "The text starts with I grew up in France and ends with I speak fluent blank.",
            "steps": [
              "The useful token is France, near the start.",
              "The loss is computed at the blank.",
              "Send that loss back through every step.",
              "A short line such as The clouds are in the sky does not need this long path."
            ],
            "result": "The target word is French. A plain recurrent net often loses France before the blank."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "A plain recurrent net fits a small dataset. Use a gated unit when the sequence is long."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The video says 0.9 to the power 100 is 0.000001. The value is 0.0000266.",
              "Gradient clipping stops an exploding gradient. It does not repair a vanishing gradient."
            ]
          }
        ]
      },
      {
        "id": "w07-lstm",
        "conceptIds": [
          "c.lstm",
          "c.cell-state",
          "c.forget-gate",
          "c.input-gate",
          "c.output-gate"
        ],
        "heading": "How do three gates protect a long memory?",
        "takeaway": "Long short-term memory (LSTM) adds a cell state and three gates: the forget gate drops, the input gate writes, and the output gate reads.",
        "builds": {
          "id": "c.vanishing-gradient",
          "text": "The cell state gives the gradient a path that does not shrink at every step."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A plain hidden state is a poor place for a distant fact. LSTM keeps a separate cell state that carries information across many steps with little change. A sigmoid gives each gate a value from 0 to 1. A value of 0 drops old content. A value of 1 keeps it."
          },
          {
            "type": "compare",
            "label": "Three gates",
            "headers": [
              "Gate",
              "Role",
              "Range"
            ],
            "rows": [
              [
                "Forget gate",
                "Drop old cell content",
                "0 to 1"
              ],
              [
                "Input gate",
                "Write new content",
                "Sigmoid and tanh"
              ],
              [
                "Output gate",
                "Build the hidden state",
                "Filter of the cell"
              ]
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "LSTM hidden state",
                "latex": "h_{t}=o_{t}\\odot\\tanh(C_{t})",
                "where": [
                  "\\(h_{t}\\): new hidden state",
                  "\\(o_{t}\\): output gate",
                  "\\(C_{t}\\): cell state"
                ]
              }
            ]
          },
          {
            "type": "example",
            "title": "The subject becomes plural",
            "given": "The subject changes from singular to plural.",
            "steps": [
              "The forget gate drops the old singular subject.",
              "The input gate stores the new number of the subject.",
              "The output gate releases a verb that matches the plural subject."
            ],
            "result": "The cell state holds the new subject. The hidden state shows only the part needed for the next word."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "If you list an LSTM on a resume, know the three gates.",
              "An LSTM tends to win on a long sequence.",
              "You can use an LSTM without a full derivation of every path."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Do not swap the gates. The forget gate drops. The input gate writes. The output gate reads the cell."
            ]
          }
        ]
      },
      {
        "id": "w07-gru",
        "conceptIds": [
          "c.gru",
          "c.update-gate",
          "c.reset-gate"
        ],
        "heading": "When is a GRU enough?",
        "takeaway": "A gated recurrent unit (GRU) merges the cell and hidden states and uses two gates, so it has fewer parameters than an LSTM.",
        "blocks": [
          {
            "type": "visual",
            "widget": "compare",
            "title": "Pick the unit from the length of the text",
            "caption": "Gate counts come from the video. The lab losses are the epoch-50 figures from the lecture.",
            "alt": "The recurrent net has no gates and loss 0.14. The LSTM has 3 gates and loss 0.19. The GRU has 2 gates and loss 0.15.",
            "conceptIds": [
              "c.rnn",
              "c.lstm",
              "c.gru"
            ],
            "params": {
              "options": [
                "RNN",
                "LSTM",
                "GRU"
              ],
              "criteria": [
                {
                  "label": "Gates",
                  "values": [
                    "None",
                    "3",
                    "2"
                  ]
                },
                {
                  "label": "Memory",
                  "values": [
                    "Hidden state",
                    "Cell and hidden",
                    "One merged state"
                  ]
                },
                {
                  "label": "Lab loss",
                  "values": [
                    "0.14",
                    "0.19",
                    "0.15"
                  ],
                  "best": 0
                },
                {
                  "label": "Long text",
                  "values": [
                    "Weak",
                    "Stronger",
                    "Often close"
                  ],
                  "best": 1
                }
              ],
              "scenarios": [
                {
                  "label": "Small lab",
                  "choose": 0,
                  "why": "On this short corpus the recurrent net has the lowest training loss."
                },
                {
                  "label": "Translation",
                  "choose": 1,
                  "why": "Long short-term memory tends to win when the sequence is long."
                },
                {
                  "label": "Short reviews",
                  "choose": 2,
                  "why": "A gated recurrent unit has fewer parameters and trains faster."
                }
              ]
            }
          },
          {
            "type": "list",
            "label": "Two gates",
            "items": [
              "<b>Update gate:</b> it mixes the forget role and the input role.",
              "<b>Reset gate:</b> it ignores the past state while the net builds a candidate.",
              "Start with a GRU for speed. Switch to an LSTM if the results are weak."
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "A GRU has lower latency than an LSTM, because it has fewer parameters.",
              "The lab corpus is too small for the LSTM to win."
            ]
          },
          {
            "type": "example",
            "title": "Which unit for which text",
            "given": "The lab trains all three nets with the same width.",
            "steps": [
              "Use a GRU for tweets or short reviews.",
              "Use an LSTM for translation and for long generation.",
              "Use a plain recurrent net as a simple base on a small corpus."
            ],
            "result": "After 50 epochs the training loss is 0.14, 0.19, and 0.15. The recurrent net is lowest only because the corpus is small."
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "The three recurrent calls in lab L05 differ by class name.",
            "source": "self.rnn = nn.RNN(embed_dim, hidden_dim, num_layers, batch_first=True)\nself.lstm = nn.LSTM(embed_dim, hidden_dim, num_layers, batch_first=True)\nself.gru = nn.GRU(embed_dim, hidden_dim, num_layers, batch_first=True)"
          },
          {
            "type": "mistakes",
            "items": [
              "The update gate is not a third copy of the reset gate. The reset gate only affects the candidate.",
              "A recurrent net fails on a large dataset. Ignore the lecture line that calls it a good base for a large dataset."
            ]
          }
        ]
      },
      {
        "id": "w07-next",
        "conceptIds": [
          "c.next-token-prediction",
          "c.ex-next-word-rnn",
          "c.sliding-window",
          "c.word-index",
          "c.keep-stopwords"
        ],
        "heading": "What does the lab predict?",
        "takeaway": "Next-token prediction reads a window of tokens and predicts the next token, and a sliding window cuts the text into those pairs.",
        "blocks": [
          {
            "type": "steps",
            "label": "Set up the lab data",
            "items": [
              "Map each vocabulary word to an integer (the word index), and keep the reverse map.",
              "Set the window to 10 tokens. The target is the next word.",
              "Keep <a href=\"#c.stopwords\">stopwords</a>, so the output can include the and a.",
              "Read only words from this vocabulary. An unknown token maps to index 0."
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "A <a href=\"#c.llm\">large language model</a> repeats this task at its core. Treat the lab as a template.",
              "The sequence length is a choice. The lab uses 10, and you can use 15 or 20.",
              "The embedding dimension is the number of values in each word vector. The lab sets it to 64."
            ]
          },
          {
            "type": "example",
            "title": "294 tokens become 284 windows",
            "given": "The corpus has 294 tokens and 161 word types. The ten most frequent words start with of, the, and a.",
            "steps": [
              "Sort the vocabulary by frequency, so of is index 0.",
              "Take the first 10 tokens as the input.",
              "Set the target to the next token, which is on.",
              "Count windows as 294 minus 10, which is 284."
            ],
            "result": "The seed text for all three models is recurrent neural networks are. A prompt outside the corpus still returns a word from this vocabulary."
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Word index and sliding window from lab L05.",
            "source": "word2idx = {w: i for i, w in enumerate(vocab)}\nidx2word = {i: w for w, i in word2idx.items()}\nSEQ_LEN = 10\ndataset = TextDataset(tokens, word2idx, SEQ_LEN)\ndataloader = DataLoader(dataset, batch_size=32, shuffle=True)"
          },
          {
            "type": "mistakes",
            "items": [
              "Index 0 is the word of, because the vocabulary is sorted by frequency. An unknown token becomes of."
            ]
          }
        ]
      },
      {
        "id": "w07-train",
        "conceptIds": [
          "c.training-loop",
          "c.dropout",
          "c.softmax",
          "c.validation-set"
        ],
        "heading": "What happens in one training epoch?",
        "takeaway": "One training epoch is one forward pass and one backward pass, and softmax turns the scores into probabilities that sum to 1.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Dropout switches off some units at random while the net trains. It is regularization, so it limits overfitting. A validation set is text that the model did not use in training. Ask for one, or you cannot know if the model is ready."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Softmax",
                "latex": "\\operatorname{softmax}(z_{i})=\\frac{e^{z_{i}}}{\\sum_{j}e^{z_{j}}}",
                "where": [
                  "\\(z_{i}\\): score for token \\(i\\)",
                  "\\(j\\): each token in the vocabulary"
                ]
              }
            ]
          },
          {
            "type": "list",
            "label": "Lab settings",
            "items": [
              "Run 50 epochs with cross-entropy loss and Adam. The learning rate is 0.001.",
              "Clip the gradient at max norm 5 on every batch.",
              "Set dropout to 0.3. With one layer, the inner recurrent dropout is 0.",
              "Call softmax when you rank the next word. Cross-entropy applies the log of softmax inside the loss."
            ]
          },
          {
            "type": "example",
            "title": "The same width for three nets",
            "given": "Hidden size 128, one layer, batch size 32, and 50 epochs.",
            "steps": [
              "Move each batch to the device.",
              "Compute logits, then cross-entropy against the next-word id.",
              "Zero the gradient, run backward, clip, and step.",
              "Print the loss at epoch 1 and at every 10th epoch."
            ],
            "result": "Stop when the loss levels off. The same team trains the model and checks it."
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Loss, Adam, and gradient clip from lab L05.",
            "source": "criterion = nn.CrossEntropyLoss()\noptimizer = optim.Adam(model.parameters(), lr=1e-3)\nlogits, _ = model(x_batch)\nloss = criterion(logits, y_batch)\noptimizer.zero_grad()\nloss.backward()\ntorch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=5)\noptimizer.step()"
          },
          {
            "type": "mistakes",
            "items": [
              "The lab passes raw logits to the loss. Softmax is applied only when you rank or sample the next word."
            ]
          }
        ]
      },
      {
        "id": "w07-temperature",
        "conceptIds": [
          "c.temperature",
          "c.autoregression"
        ],
        "heading": "How does temperature change the next word?",
        "takeaway": "Temperature divides the model scores (logits) before softmax, so a low value makes the text stable and a high value makes it more random.",
        "blocks": [
          {
            "type": "formula",
            "items": [
              {
                "label": "Temperature scaling",
                "latex": "p=\\operatorname{softmax}(z/T)",
                "where": [
                  "\\(z\\): logits",
                  "\\(T\\): temperature",
                  "\\(p\\): next-token probabilities"
                ]
              }
            ]
          },
          {
            "type": "chain",
            "label": "Why a low temperature repeats the same text",
            "steps": [
              {
                "label": "Temperature",
                "dir": "down"
              },
              {
                "label": "Gaps between the scaled logits",
                "dir": "up",
                "why": "Dividing by a small number widens the gaps."
              },
              {
                "label": "Probability of the top word",
                "dir": "up",
                "why": "Softmax puts almost all of the mass on one word."
              }
            ]
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "A low temperature puts almost all of the mass on one word",
            "caption": "The bars are softmax of the scaled logits 4, 2, and 0, which is temperature 0.5 on logits 2, 1, and 0.",
            "alt": "At temperature 0.5 the probabilities are 0.867, 0.117, and 0.016. The first word holds most of the mass.",
            "conceptIds": [
              "c.temperature",
              "c.softmax"
            ],
            "params": {
              "categories": [
                "first",
                "second",
                "third"
              ],
              "values": [
                0.867,
                0.117,
                0.016
              ],
              "highlight": "first",
              "format": "num",
              "digits": 3,
              "xLabel": "Probability",
              "role": "primary"
            }
          },
          {
            "type": "example",
            "title": "Three logits at two temperatures",
            "given": "The logits are 2, 1, and 0. generate_text divides by the temperature before softmax. predict_next_words does not.",
            "steps": [
              "Divide 2, 1, and 0 by 0.5. The scaled logits are 4, 2, and 0.",
              "Exponentiate the scaled logits: 54.598, 7.389, and 1.",
              "Divide each value by the sum 62.987.",
              "Repeat the same logits at temperature 2."
            ],
            "result": "Temperature 0.5 gives 0.867, 0.117, and 0.016. Temperature 2 gives about 0.506, 0.307, and 0.186."
          },
          {
            "type": "list",
            "label": "In the lab",
            "items": [
              "<code>generate_text</code> divides the logits by the temperature. The lab default is 0.8."
            ]
          },
          {
            "type": "text",
            "label": "Autoregression",
            "text": "Autoregression predicts the next value of a series from earlier values of that same series. It uses the same variable, not a separate target."
          },
          {
            "type": "mistakes",
            "items": [
              "<code>predict_next_words</code> does not divide by temperature. Only <code>generate_text</code> does."
            ]
          }
        ]
      }
    ]
  },
  "quick": {
    "keyIdeas": [
      "<b>Sequential modeling</b> reads text of any length and keeps word order. A sequence-to-sequence model passes one context vector from the input to the output.",
      "A <b>recurrent neural network</b> sends its hidden state from one token to the next. It reuses the same weights at every position.",
      "A many-to-one network returns one label. A many-to-many network maps a sequence to a sequence, and the two lengths can differ.",
      "A <b>vanishing gradient</b> shrinks toward zero on the way to early tokens. An exploding gradient grows without a bound and can become NaN.",
      "<b>Long short-term memory</b> keeps a cell state. The forget gate drops old content, the input gate writes new content, and the output gate builds the hidden state.",
      "A <b>gated recurrent unit</b> merges the two states. The update gate mixes forget and input, and the reset gate sets how much past state to ignore.",
      "<b>Next-token prediction</b> reads a window and predicts the next token. Softmax turns scores into probabilities, and temperature scales the logits before softmax."
    ],
    "formulas": [
      {
        "label": "RNN hidden state",
        "latex": "h_{t}=\\tanh(W_{hh}h_{t-1}+W_{xh}x_{t})"
      },
      {
        "label": "LSTM hidden state",
        "latex": "h_{t}=o_{t}\\odot\\tanh(C_{t})"
      },
      {
        "label": "Softmax",
        "latex": "\\operatorname{softmax}(z_{i})=\\frac{e^{z_{i}}}{\\sum_{j}e^{z_{j}}}"
      },
      {
        "label": "Temperature scaling",
        "latex": "p=\\operatorname{softmax}(z/T)"
      }
    ],
    "traps": [
      "Do not swap the gates. The forget gate drops old content. The input gate writes new content. The output gate builds the hidden state.",
      "Gradient clipping caps an exploding gradient. It does not fix a vanishing gradient.",
      "On a small corpus the recurrent net can have the lowest loss. On a long sequence, long short-term memory tends to win.",
      "predict_next_words does not divide by temperature. generate_text does.",
      "The video says 0.9 to the power 100 is 0.000001. The value is 0.0000266."
    ],
    "recall": [
      {
        "q": "What does the context vector hold?",
        "a": "It holds one fixed summary of the input. The decoder starts from that vector."
      },
      {
        "q": "What is the hidden-state update?",
        "a": "Add the weighted previous state and the weighted input, then apply tanh."
      },
      {
        "q": "Which gate drops old cell content?",
        "a": "The forget gate. A sigmoid of 0 drops it, and a sigmoid of 1 keeps it."
      },
      {
        "q": "When does a GRU beat an LSTM on cost?",
        "a": "A GRU has two gates and fewer parameters, so it trains faster on shorter text."
      },
      {
        "q": "What does a low temperature do?",
        "a": "It makes the next-token distribution more stable. A value near 0 repeats the same text."
      }
    ]
  }
};
