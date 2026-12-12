window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-07"] = {
  week: 7,
  title: "RNN, LSTM, and GRU",
  module: "Neural models and transformers",
  overview: "A fixed vector drops word order, so the model cannot tell who did what. This week reads text one token at a time and keeps a hidden state. Gated units protect that memory, and the lab predicts the next token.",
  bigIdea: "A recurrent net passes a hidden state from one token to the next, and gates decide what that memory keeps.",
  detailed: {
    sections: [
      {
        id: "w07-order",
        conceptIds: ["c.sequential-modeling", "c.fixed-input-problem", "c.loss-of-order"],
        heading: "Order is part of the meaning",
        body: {
          what: "Sequential modeling reads text of any length and keeps word order. The current word depends on the words before it.",
          why: "A fixed-input model uses one vector size for every text. Loss of order means two sentences with the same words share one vector.",
          how: [
            "Reject a single bag-of-words vector for a sentence.",
            "Read a short line and a long paragraph with the same rule.",
            "Treat not good as bad, because not comes first."
          ]
        },
        example: {
          title: "Same words, opposite meaning",
          given: "A vocabulary of 10000 tokens forces an input of size 10000. The two sentences use the same words.",
          steps: [
            "Build one <a href=\"#c.bag-of-words\">bag of words</a> vector for The dog bit the man.",
            "Build the vector for The man bit the dog.",
            "Compare the two vectors."
          ],
          result: "The vectors match. Sequential modeling keeps the order that the bag of words drops."
        },
        pitfalls: [
          "A feed-forward net also has a fixed input layer. A new sentence length does not add neurons."
        ]
      },
      {
        id: "w07-seq2seq",
        conceptIds: ["c.seq2seq", "c.context-vector", "c.information-bottleneck"],
        heading: "One vector carries the whole input",
        body: {
          what: "A sequence-to-sequence model maps an input sequence to an output sequence. The context vector is the one fixed summary that the decoder reads first.",
          why: "Translation, a summary, and a transcript are all pairs of sequences. The two lengths can differ.",
          how: [
            "Read the input one token at a time.",
            "Store the whole input in one context vector.",
            "Write the output one token at a time from that vector."
          ]
        },
        example: {
          title: "I am fine becomes French",
          given: "The English tokens are I, am, and fine.",
          steps: [
            "Read I, then am, then fine.",
            "Compress the three tokens into one context vector.",
            "Write je, then vais, then bien."
          ],
          result: "The French line is the translation of I am fine. Week 8 teaches the <a href=\"#c.encoder\">encoder</a> and the <a href=\"#c.decoder\">decoder</a> as transformer blocks. Here the encoder only writes the context vector."
        },
        pitfalls: [
          "The information bottleneck means one small vector must hold the grammar, the facts, and the tone.",
          "On a long input the early tokens can drop out of that vector. Week 8 uses <a href=\"#c.attention\">attention</a> to ease this limit."
        ]
      },
      {
        id: "w07-rnn",
        conceptIds: ["c.rnn", "c.rnn-hidden-state", "c.shared-rnn-weights"],
        heading: "The hidden state is the memory",
        body: {
          what: "A recurrent neural network reads one token at a time and sends the hidden state to the next step. The hidden state is the memory at the current step.",
          why: "A feed-forward net has no path back to earlier tokens. The loop stores what the net has already read.",
          how: [
            "Take the previous hidden state and the current input.",
            "Add the two weighted terms.",
            "Apply tanh to that sum. The result is the new hidden state.",
            "Reuse the same input, hidden, and output weights at every position."
          ]
        },
        formula: [
          {
            label: "RNN hidden state",
            latex: "h_{t}=\\tanh(W_{hh}h_{t-1}+W_{xh}x_{t})",
            where: [
              "\\(h_{t}\\): hidden state at step \\(t\\)",
              "\\(h_{t-1}\\): hidden state from the previous step",
              "\\(x_{t}\\): current input",
              "\\(W_{hh}\\) and \\(W_{xh}\\): weight matrices"
            ]
          }
        ],
        example: {
          title: "Five words, five copies",
          given: "A sentence has 5 words. The three matrices are W_xh, W_hh, and W_hy.",
          steps: [
            "Unroll the net into 5 copies, one copy for each word.",
            "Pass h from copy 1 into copy 2, and so on.",
            "Use the same three matrices in every copy."
          ],
          result: "The net learns one rule for every position. It does not learn a new matrix for word 5."
        },
        code: {
          lang: "python",
          caption: "Recurrent layer and last-step logits from lab L05.",
          source: `self.embedding = nn.Embedding(vocab_size, embed_dim)
self.rnn = nn.RNN(
    embed_dim, hidden_dim, num_layers,
    batch_first=True,
    dropout=dropout if num_layers > 1 else 0,
)
out, hidden = self.rnn(emb, hidden)
logits = self.fc(self.dropout(out[:, -1, :]))`
        },
        visual: {
          widget: "steps",
          title: "Each token updates one hidden state and passes it on",
          caption: "One step of a recurrent neural network. The weights stay the same at every token.",
          alt: "The net reads x_t, adds it to h from the previous step, applies tanh, and passes the new h forward.",
          conceptIds: ["c.rnn", "c.rnn-hidden-state"],
          params: {
            itemsLabel: "State",
            steps: [
              { label: "Read the token", detail: "The input at this step is x_t.", items: ["x_t"], role: "data" },
              { label: "Bring the memory", detail: "The previous step sends its hidden state.", items: ["h previous"], role: "context" },
              { label: "Add, then tanh", detail: "Add the two weighted terms. Tanh builds the new hidden state.", items: ["tanh of the sum"], role: "model" },
              { label: "Pass it on", detail: "The next token receives this hidden state.", items: ["h_t"], role: "good" }
            ]
          }
        },
        pitfalls: [
          "Instructor stress: the exam view is application, not a full derivation.",
          "The video says the update is a product of the two terms. The update adds those terms inside tanh.",
          "Shared recurrent weights are one set of matrices. They are not a new set at each position."
        ]
      },
      {
        id: "w07-shapes",
        conceptIds: ["c.many-to-one", "c.one-to-many", "c.many-to-many", "c.synced-many-to-many"],
        heading: "Four ways to pair inputs and outputs",
        body: {
          what: "A many-to-one network reads many tokens and returns one label. A many-to-many network maps one sequence to another sequence.",
          why: "The task decides the shape. A review needs one label. A translation needs a new sequence.",
          how: [
            "Use many-to-one when the output is one class.",
            "Use one-to-many when one input starts a sequence.",
            "Use many-to-many when both sides are sequences and the lengths can differ.",
            "Use a synced many-to-many network when each input step needs its own label."
          ]
        },
        example: {
          title: "Four tasks from the video",
          given: "Each row is one shape from the video.",
          steps: [
            "Score The movie was terrible as negative.",
            "Turn one image vector into the caption a cat sat on a sofa.",
            "Translate English to French, and let the lengths differ.",
            "Label each video frame, for example Running or Jumping."
          ],
          result: "The first task is many-to-one. The last task is synced, with one label on each frame."
        },
        table: {
          headers: ["Shape", "Input", "Output"],
          rows: [
            ["Many-to-one", "A review", "One label"],
            ["One-to-many", "One image", "A caption"],
            ["Many-to-many", "English", "French"],
            ["Synced", "Each frame", "One label"]
          ]
        },
        pitfalls: [
          "Do not treat every sequence task as many-to-one. Translation has a sequence on both sides."
        ]
      },
      {
        id: "w07-gradients",
        conceptIds: ["c.bptt", "c.vanishing-gradient", "c.exploding-gradient", "c.gradient-clipping"],
        heading: "The error has to travel back",
        body: {
          what: "Backpropagation through time sends the output error from the last token to the first token. A vanishing gradient shrinks on that path. An exploding gradient grows without a bound.",
          why: "Early weights stop their updates when the signal is near zero. The net then keeps only the recent words.",
          how: [
            "Multiply one factor at every earlier step.",
            "Watch a factor below 1 shrink toward zero.",
            "Watch a factor of 1.1 grow to about 13781 after 100 steps.",
            "Cap the gradient with gradient clipping. The lab uses max norm 5."
          ]
        },
        example: {
          title: "France has to survive the paragraph",
          given: "The text starts with I grew up in France and ends with I speak fluent blank.",
          steps: [
            "The useful token is France, near the start.",
            "The loss is computed at the blank.",
            "Send that loss back through every step.",
            "A short line such as The clouds are in the sky does not need this long path."
          ],
          result: "The target word is French. A plain recurrent net often loses France before the blank."
        },
        visual: {
          widget: "line",
          title: "A factor of 0.9 is almost gone after a few dozen steps",
          caption: "The curve uses the video factor 0.9, and step 100 equals 0.0000266, not 0.000001.",
          alt: "The factor falls from 0.900 at step 1 to 0.015 at step 40. At step 100 it is 0.0000266.",
          conceptIds: ["c.vanishing-gradient", "c.bptt"],
          params: {
            x: [1, 5, 10, 20, 40],
            series: [{ label: "0.9 each step", values: [0.9, 0.59, 0.349, 0.122, 0.015], role: "cost" }],
            xLabel: "Steps back",
            yLabel: "Remaining factor",
            format: "num",
            digits: 3,
            zero: true
          }
        },
        pitfalls: [
          "The video says 0.9 to the power 100 is 0.000001. The value is 0.0000266.",
          "Gradient clipping stops an exploding gradient. It does not repair a vanishing gradient.",
          "Instructor stress: a plain recurrent net fits a small dataset. Use a gated unit when the sequence is long."
        ]
      },
      {
        id: "w07-lstm",
        conceptIds: ["c.lstm", "c.cell-state", "c.forget-gate", "c.input-gate", "c.output-gate"],
        heading: "Three gates guard a cell state",
        body: {
          what: "Long short-term memory keeps a cell state separate from the hidden state. The cell state carries information across many steps with little change.",
          why: "A plain hidden state is a poor place for a distant fact. The cell state gives the gradient a path that does not shrink at every step.",
          how: [
            "Let the forget gate use a sigmoid. A value of 0 drops old content. A value of 1 keeps it.",
            "Let the input gate choose the new content. A sigmoid selects the update, and tanh builds a candidate.",
            "Let the output gate filter the cell state into the new hidden state."
          ]
        },
        formula: [
          {
            label: "LSTM hidden state",
            latex: "h_{t}=o_{t}\\odot\\tanh(C_{t})",
            where: [
              "\\(h_{t}\\): new hidden state",
              "\\(o_{t}\\): output gate",
              "\\(C_{t}\\): cell state"
            ]
          }
        ],
        example: {
          title: "The subject becomes plural",
          given: "The subject changes from singular to plural.",
          steps: [
            "The forget gate drops the old singular subject.",
            "The input gate stores the new number of the subject.",
            "The output gate releases a verb that matches the plural subject."
          ],
          result: "The cell state holds the new subject. The hidden state shows only the part needed for the next word."
        },
        table: {
          headers: ["Gate", "Role", "Range"],
          rows: [
            ["Forget gate", "Drop old cell content", "0 to 1"],
            ["Input gate", "Write new content", "Sigmoid and tanh"],
            ["Output gate", "Build the hidden state", "Filter of the cell"]
          ]
        },
        pitfalls: [
          "Instructor stress: if you list long short-term memory on a resume, know the three gates.",
          "Instructor stress: an LSTM tends to win on a long sequence.",
          "Do not swap the gates. The forget gate drops. The input gate writes. The output gate reads the cell.",
          "The video says you can use an LSTM without a full derivation of every path."
        ]
      },
      {
        id: "w07-gru",
        conceptIds: ["c.gru", "c.update-gate", "c.reset-gate"],
        heading: "Two gates and one state",
        body: {
          what: "A gated recurrent unit merges the cell state and the hidden state into one state. It has fewer parameters than long short-term memory.",
          why: "Three gates cost more compute. Two gates are enough for many short texts, and they train faster.",
          how: [
            "Let the update gate mix the forget role and the input role.",
            "Let the reset gate ignore past state while it builds a candidate.",
            "Start with a GRU for speed. Switch to an LSTM if the results are weak."
          ]
        },
        example: {
          title: "Which unit for which text",
          given: "The lab trains all three nets with the same width.",
          steps: [
            "Use a GRU for tweets or short reviews.",
            "Use an LSTM for translation and for long generation.",
            "Use a plain recurrent net as a simple base on a small corpus."
          ],
          result: "After 50 epochs the training loss is 0.14, 0.19, and 0.15. The recurrent net is lowest only because the corpus is small."
        },
        code: {
          lang: "python",
          caption: "The three recurrent calls in lab L05 differ by class name.",
          source: `self.rnn = nn.RNN(embed_dim, hidden_dim, num_layers, batch_first=True)
self.lstm = nn.LSTM(embed_dim, hidden_dim, num_layers, batch_first=True)
self.gru = nn.GRU(embed_dim, hidden_dim, num_layers, batch_first=True)`
        },
        visual: {
          widget: "compare",
          title: "Pick the unit from the length of the text",
          caption: "Gate counts come from the video. The lab losses are the epoch-50 figures from the lecture.",
          alt: "The recurrent net has no gates and loss 0.14. The LSTM has 3 gates and loss 0.19. The GRU has 2 gates and loss 0.15.",
          conceptIds: ["c.rnn", "c.lstm", "c.gru"],
          params: {
            options: ["RNN", "LSTM", "GRU"],
            criteria: [
              { label: "Gates", values: ["None", "3", "2"] },
              { label: "Memory", values: ["Hidden state", "Cell and hidden", "One merged state"] },
              { label: "Lab loss", values: ["0.14", "0.19", "0.15"], best: 0 },
              { label: "Long text", values: ["Weak", "Stronger", "Often close"], best: 1 }
            ],
            scenarios: [
              { label: "Small lab", choose: 0, why: "On this short corpus the recurrent net has the lowest training loss." },
              { label: "Translation", choose: 1, why: "Long short-term memory tends to win when the sequence is long." },
              { label: "Short reviews", choose: 2, why: "A gated recurrent unit has fewer parameters and trains faster." }
            ]
          }
        },
        pitfalls: [
          "Instructor stress: a GRU has lower latency than an LSTM because it has fewer parameters.",
          "Do not expect the LSTM to win on the lab corpus. The instructor said the set is too small.",
          "The update gate is not a third copy of the reset gate. The reset gate only affects the candidate.",
          "A recurrent net fails on a large dataset. Ignore the lecture line that calls it a good base for a large dataset."
        ]
      },
      {
        id: "w07-next",
        conceptIds: ["c.next-token-prediction", "c.ex-next-word-rnn", "c.sliding-window", "c.word-index", "c.keep-stopwords"],
        heading: "The lab predicts the next word",
        body: {
          what: "Next-token prediction reads a window of tokens and predicts the next token in the vocabulary. A sliding window cuts the corpus into those pairs.",
          why: "The instructor chose this task because a <a href=\"#c.llm\">large language model</a> repeats it. The lab is a template for a recurrent net, an LSTM, and a GRU.",
          how: [
            "Map each vocabulary word to an integer, and keep the reverse map.",
            "Set the window to 10 tokens. The target is the next word.",
            "Keep stop words. The model must be able to write them.",
            "Read only words from this vocabulary. An unknown token maps to index 0."
          ]
        },
        example: {
          title: "294 tokens become 284 windows",
          given: "The corpus has 294 tokens and 161 word types. The ten most frequent words start with of, the, and a.",
          steps: [
            "Sort the vocabulary by frequency, so of is index 0.",
            "Take the first 10 tokens as the input.",
            "Set the target to the next token, which is on.",
            "Count windows as 294 minus 10, which is 284."
          ],
          result: "The seed text for all three models is recurrent neural networks are. A prompt outside the corpus still returns a word from this vocabulary."
        },
        code: {
          lang: "python",
          caption: "Word index and sliding window from lab L05.",
          source: `word2idx = {w: i for i, w in enumerate(vocab)}
idx2word = {i: w for w, i in word2idx.items()}
SEQ_LEN = 10
dataset = TextDataset(tokens, word2idx, SEQ_LEN)
dataloader = DataLoader(dataset, batch_size=32, shuffle=True)`
        },
        pitfalls: [
          "Instructor stress: keep <a href=\"#c.stopwords\">stopwords</a> so the output can include the and a.",
          "Instructor stress: the embedding dimension is the number of values in each word vector. The lab sets it to 64.",
          "Instructor stress: the sequence length is a choice. The lab uses 10, and you can use 15 or 20.",
          "Index 0 is the word of, because the vocabulary is sorted by frequency. An unknown token becomes of."
        ]
      },
      {
        id: "w07-train",
        conceptIds: ["c.training-loop", "c.dropout", "c.softmax", "c.validation-set"],
        heading: "One epoch updates the weights",
        body: {
          what: "One training epoch is one forward pass and one backward pass. Softmax turns the scores into probabilities that sum to 1.",
          why: "The loss has to fall and then level off. A validation set is text the model did not use in training, and it shows if the model is ready.",
          how: [
            "Run 50 epochs with cross-entropy loss and Adam. The learning rate is 0.001.",
            "Clip the gradient at max norm 5 on every batch.",
            "Set dropout to 0.3. With one layer, the inner recurrent dropout is 0.",
            "Call softmax when you rank the next word. Cross-entropy applies the log of softmax inside the loss.",
            "Compare model answers with known answers before you trust the model."
          ]
        },
        formula: [
          {
            label: "Softmax",
            latex: "\\operatorname{softmax}(z_{i})=\\frac{e^{z_{i}}}{\\sum_{j}e^{z_{j}}}",
            where: [
              "\\(z_{i}\\): score for token \\(i\\)",
              "\\(j\\): each token in the vocabulary"
            ]
          }
        ],
        example: {
          title: "The same width for three nets",
          given: "Hidden size 128, one layer, batch size 32, and 50 epochs.",
          steps: [
            "Move each batch to the device.",
            "Compute logits, then cross-entropy against the next-word id.",
            "Zero the gradient, run backward, clip, and step.",
            "Print the loss at epoch 1 and at every 10th epoch."
          ],
          result: "Stop when the loss levels off. The same team trains the model and checks it."
        },
        code: {
          lang: "python",
          caption: "Loss, Adam, and gradient clip from lab L05.",
          source: `criterion = nn.CrossEntropyLoss()
optimizer = optim.Adam(model.parameters(), lr=1e-3)
logits, _ = model(x_batch)
loss = criterion(logits, y_batch)
optimizer.zero_grad()
loss.backward()
torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=5)
optimizer.step()`
        },
        pitfalls: [
          "Instructor stress: one epoch is one forward pass and one backward pass.",
          "Instructor stress: dropout is regularization. It limits overfitting.",
          "Instructor stress: ask for a validation set, or you cannot know if the model is ready.",
          "Python range starts at 0. The lab loop uses range(1, epochs + 1) so the printed epoch starts at 1."
        ]
      },
      {
        id: "w07-temperature",
        conceptIds: ["c.temperature", "c.autoregression"],
        heading: "Temperature sets how random the next word is",
        body: {
          what: "Temperature scales the logits before softmax. A low value makes the text more stable, and a high value makes it more varied.",
          why: "A report should stay the same on each run. A poem should change. Autoregression predicts the next value of a series from earlier values of that same series.",
          how: [
            "Divide the logits by the temperature, then apply softmax.",
            "Use the lab default 0.8 inside generate_text.",
            "Do not divide by temperature inside predict_next_words.",
            "For a time series, predict the next amount from earlier amounts of the same series."
          ]
        },
        formula: [
          {
            label: "Temperature scaling",
            latex: "p=\\operatorname{softmax}(z/T)",
            where: [
              "\\(z\\): logits",
              "\\(T\\): temperature",
              "\\(p\\): next-token probabilities"
            ]
          }
        ],
        example: {
          title: "Three logits at two temperatures",
          given: "The logits are 2, 1, and 0. generate_text divides by the temperature before softmax. predict_next_words does not.",
          steps: [
            "Divide 2, 1, and 0 by 0.5. The scaled logits are 4, 2, and 0.",
            "Exponentiate the scaled logits: 54.598, 7.389, and 1.",
            "Divide each value by the sum 62.987.",
            "Repeat the same logits at temperature 2."
          ],
          result: "Temperature 0.5 gives 0.867, 0.117, and 0.016. Temperature 2 gives about 0.506, 0.307, and 0.186."
        },
        visual: {
          widget: "bar",
          title: "A low temperature puts almost all of the mass on one word",
          caption: "The bars are softmax of the scaled logits 4, 2, and 0, which is temperature 0.5 on logits 2, 1, and 0.",
          alt: "At temperature 0.5 the probabilities are 0.867, 0.117, and 0.016. The first word holds most of the mass.",
          conceptIds: ["c.temperature", "c.softmax"],
          params: {
            categories: ["first", "second", "third"],
            values: [0.867, 0.117, 0.016],
            highlight: "first",
            format: "num",
            digits: 3,
            xLabel: "Probability",
            role: "primary"
          }
        },
        pitfalls: [
          "Instructor stress: a high temperature makes the sample more random. A value near 0 makes the output stable.",
          "predict_next_words does not divide by temperature. Only generate_text does.",
          "Instructor stress: autoregression means the forecast uses the same variable, not a separate target."
        ]
      }
    ]
  },
  quick: {
    keyIdeas: [
      "Sequential modeling keeps word order. A sequence-to-sequence model maps one sequence to another and passes one context vector to the decoder.",
      "A recurrent neural network sends the hidden state from one token to the next. The same weights run at every position.",
      "A many-to-one network returns one label. A many-to-many network maps one sequence to another, and the lengths can differ.",
      "A vanishing gradient shrinks toward zero on the way to early tokens. An exploding gradient grows without a bound and can become NaN.",
      "Long short-term memory keeps a cell state. The forget gate drops old content, the input gate writes new content, and the output gate builds the hidden state.",
      "A gated recurrent unit merges the two states. The update gate mixes forget and input. The reset gate sets how much past state to ignore.",
      "Next-token prediction reads a window and predicts the next token. Softmax turns scores into probabilities. Temperature scales the logits before softmax."
    ],
    formulas: [
      { label: "RNN hidden state", latex: "h_{t}=\\tanh(W_{hh}h_{t-1}+W_{xh}x_{t})" },
      { label: "LSTM hidden state", latex: "h_{t}=o_{t}\\odot\\tanh(C_{t})" },
      { label: "Softmax", latex: "\\operatorname{softmax}(z_{i})=\\frac{e^{z_{i}}}{\\sum_{j}e^{z_{j}}}" },
      { label: "Temperature scaling", latex: "p=\\operatorname{softmax}(z/T)" }
    ],
    traps: [
      "Do not swap the gates. The forget gate drops old content. The input gate writes new content. The output gate builds the hidden state.",
      "Gradient clipping caps an exploding gradient. It does not fix a vanishing gradient.",
      "On a small corpus the recurrent net can have the lowest loss. On a long sequence, long short-term memory tends to win.",
      "predict_next_words does not divide by temperature. generate_text does.",
      "The video says 0.9 to the power 100 is 0.000001. The value is 0.0000266."
    ],
    recall: [
      { q: "What does the context vector hold?", a: "It holds one fixed summary of the input. The decoder starts from that vector." },
      { q: "What is the hidden-state update?", a: "Add the weighted previous state and the weighted input, then apply tanh." },
      { q: "Which gate drops old cell content?", a: "The forget gate. A sigmoid of 0 drops it, and a sigmoid of 1 keeps it." },
      { q: "When does a GRU beat an LSTM on cost?", a: "A GRU has two gates and fewer parameters, so it trains faster on shorter text." },
      { q: "What does a low temperature do?", a: "It makes the next-token distribution more stable. A value near 0 repeats the same text." }
    ]
  }
};
