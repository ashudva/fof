// Week 12 notes, schema v2. Source: _work/v2-spec/week-12.mjs. Built by scripts/notes-kit/v2-convert.mjs from _work/v1/week-12.js. Edit the spec, not this file.
window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-12"] = {
  "week": 12,
  "title": "Natural Language Generation with Large Language Models",
  "module": "Applications and LLMs",
  "overview": "This week asks how a large language model writes text from a prompt, and how you control that text. You set top-k, top-p, and a temperature range, and you write the prompt. You also score the text with n-gram metrics or with a second model.",
  "bigIdeas": [
    {
      "text": "A large language model writes one likely next token at a time, so fluent text can still be wrong.",
      "sections": [
        "w12-nlg",
        "w12-turns"
      ]
    },
    {
      "text": "The sampling settings and the prompt decide what the model writes: temperature, top-k, and top-p shape the choice, and the prompt sets the behavior.",
      "sections": [
        "w12-sampling",
        "w12-prompts",
        "w12-shots"
      ]
    },
    {
      "text": "Each provider call changes only the method, the model name, and the text field, and BLEU, ROUGE, METEOR, or a judge model score the text.",
      "sections": [
        "w12-clients",
        "w12-other-clients",
        "w12-eval"
      ]
    }
  ],
  "storyline": [
    {
      "section": "w12-nlg",
      "text": "A decoder-only model already predicts the next token, so generation is that step in a loop. This course keeps the scope to one prompt and one response."
    },
    {
      "section": "w12-turns",
      "text": "Single-turn text has no memory, so the prompt is all that the model sees. At each step the model still has many likely tokens, so the next section shows how it picks one."
    },
    {
      "section": "w12-sampling",
      "text": "Temperature, top-k, and top-p control which token the model picks. The settings do not state the task, so the prompt comes next."
    },
    {
      "section": "w12-prompts",
      "text": "The prompt is the input that you control, so a clear role, input, and output rule shapes the answer. When a rule is not enough, examples can show the format."
    },
    {
      "section": "w12-shots",
      "text": "Zero-shot, one-shot, and few-shot differ in how many examples the prompt holds. A finished prompt still needs a model to run it, so the next section calls one."
    },
    {
      "section": "w12-clients",
      "text": "To run a prompt, you call a hosted model with an API key that you keep secret. Other providers do the same job, so the next section compares them."
    },
    {
      "section": "w12-other-clients",
      "text": "OpenAI and Groq use a different method and text field, so the idea stays the same. Whichever model writes the text, we still need to score it."
    },
    {
      "section": "w12-eval",
      "text": "We score the text with n-gram metrics against a reference, or with a judge model and a rubric."
    }
  ],
  "detailed": {
    "sections": [
      {
        "id": "w12-nlg",
        "conceptIds": [
          "c.nlg",
          "c.traditional-nlg",
          "c.llm",
          "c.autoregressive-generation",
          "c.probabilistic-generation",
          "c.decoder-only-model",
          "c.next-token-prediction",
          "c.pretraining"
        ],
        "heading": "A large language model writes one token at a time",
        "takeaway": "A large language model picks a likely next token, adds it to the context, and repeats, so fluent text can be wrong.",
        "builds": {
          "id": "c.masked-lm",
          "text": "BERT hides a token and reads both sides. A large language model predicts the next token instead."
        },
        "blocks": [
          {
            "type": "visual",
            "widget": "steps",
            "title": "Each new token joins the context",
            "caption": "Autoregressive generation from the lecture on decoder-only models.",
            "alt": "The model reads the context, samples one token, appends that token, and repeats.",
            "conceptIds": [
              "c.autoregressive-generation",
              "c.next-token-prediction"
            ],
            "params": {
              "itemsLabel": "Context",
              "steps": [
                {
                  "label": "Read the context",
                  "detail": "Start from the prompt tokens only.",
                  "items": [
                    "The",
                    "cat",
                    "sat",
                    "on",
                    "the"
                  ],
                  "role": "data"
                },
                {
                  "label": "Score the next token",
                  "detail": "Use the next-token score from the earlier week.",
                  "role": "model"
                },
                {
                  "label": "Append the token",
                  "detail": "Add the chosen token to the context.",
                  "items": [
                    "mat"
                  ],
                  "role": "primary"
                },
                {
                  "label": "Repeat",
                  "detail": "The next score sees the new token too.",
                  "role": "good"
                }
              ]
            }
          },
          {
            "type": "list",
            "label": "Key points",
            "items": [
              "Natural language generation writes readable text from a prompt, such as a summary or a paraphrase.",
              "A large language model is large in parameters, training text, and sequence length.",
              "A decoder-only model predicts the next token from earlier tokens, so it fits generation.",
              "Probabilistic generation picks a likely token. It does not look up an answer.",
              "If the training text says that Bill Clinton is the US president, the next token follows that text.",
              "Pretraining here predicts the next token on huge text and uses no task labels.",
              "Traditional NLG used hand rules for one domain. A new prompt on one pretrained model replaces a new rule set."
            ]
          },
          {
            "type": "example",
            "title": "Two contexts and the next token",
            "given": "The model continues the text you already gave it.",
            "steps": [
              "Context: I love Natural language processing. NLP is very. A likely next token is powerful.",
              "Context: The cat sat on the. Likely tokens include mat, table, and floor.",
              "Token 1 comes from the context. Token 2 comes from the context plus token 1."
            ],
            "result": "Fluent text can still be wrong. The model is a next-word engine."
          },
          {
            "type": "mistakes",
            "items": [
              "Do not say that the model retrieved the answer. It sampled a likely token.",
              "Large language model pretraining predicts the next token. Do not answer with the masked-token task.",
              "A <a href=\"#c.rnn\">recurrent neural network</a> does not keep the span that a large language model keeps."
            ]
          }
        ]
      },
      {
        "id": "w12-turns",
        "conceptIds": [
          "c.single-turn",
          "c.multi-turn",
          "c.knowledge-cutoff"
        ],
        "heading": "Single-turn text has no memory",
        "takeaway": "This course covers single-turn generation: one prompt, one response, and no memory of earlier calls.",
        "blocks": [
          {
            "type": "compare",
            "label": "Single-turn versus multi-turn",
            "headers": [
              "Single-turn",
              "Multi-turn"
            ],
            "rows": [
              [
                "One prompt and one response",
                "Earlier turns stay in the context"
              ],
              [
                "Ask one self-contained question",
                "A follow-up pronoun can point back"
              ],
              [
                "The second call does not remember the first call",
                "The product keeps the earlier turns"
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "A knowledge cutoff is the date after which the training text has no facts. Check any fact that sits after that date."
          },
          {
            "type": "example",
            "title": "A pronoun with no earlier turn",
            "given": "First prompt: Who is the president of the USA? Second prompt, sent alone: What is his age?",
            "steps": [
              "The second prompt has no person for his to point at.",
              "A Playground follow-up that keeps the chat can resolve the pronoun.",
              "That Playground answer named Joe Biden, the 46th president, in office from 20 January 2021, age 81, born 20 November 1942.",
              "The video says the president at lesson time was Donald Trump."
            ],
            "result": "The gap is the knowledge cutoff, not a failure of grammar."
          },
          {
            "type": "mistakes",
            "items": [
              "A second prompt does not inherit the first prompt unless the app sends the earlier turn.",
              "The Playground answer says, \"He is the 46th president and assumed office on January 20, 2021.\" The video says that a different person is the current president. The doubt is the word current, not the number 46. The video blames the knowledge cutoff."
            ]
          }
        ]
      },
      {
        "id": "w12-sampling",
        "conceptIds": [
          "c.top-k-sampling",
          "c.top-p-sampling",
          "c.decoding-guidelines",
          "c.temperature"
        ],
        "heading": "Temperature, top-k, and top-p control the next token",
        "takeaway": "Top-k keeps a fixed number of tokens, top-p keeps tokens until their probabilities reach p, and temperature sets how peaked the choice is.",
        "builds": {
          "id": "c.softmax",
          "text": "Softmax turns scores into token probabilities. Top-k and top-p cut that list."
        },
        "blocks": [
          {
            "type": "list",
            "label": "Top-k and top-p",
            "items": [
              "Top-p sampling, also called nucleus sampling, keeps the smallest set whose probabilities sum to at least p.",
              "Set k to 1 for greedy decoding. A small k is conservative. A large k, such as 50, is more varied and more risky.",
              "Prefer top-p when the set size should follow the distribution. A moderate p is a safe start.",
              "There is no best setting for every task."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Top-p cutoff",
                "latex": "\\sum_{i=1}^{m} P(t_i) \\ge p",
                "where": [
                  "\\(t_i\\): the next token, in probability order",
                  "\\(m\\): the smallest count whose probabilities reach \\(p\\)",
                  "\\(p\\): the nucleus cutoff"
                ]
              }
            ]
          },
          {
            "type": "example",
            "title": "A cutoff on the cat sentence",
            "given": "The context is The cat sat on the. The heights below are illustrative.",
            "steps": [
              "Suppose mat is 0.40, table is 0.25, floor is 0.15, desk is 0.12, and tree is 0.08.",
              "Top-k of 2 keeps mat and table.",
              "Top-p of 0.7 needs a third token, because 0.40 + 0.25 = 0.65, which is still below 0.7.",
              "mat, table, and floor sum to 0.80, so those three stay."
            ],
            "result": "The Playground demo used temperature 0.65, and the shown default temperature is 1. One Playground Top P was 0.95. The OpenAI demo used Top P 0.9."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "Top-p of 0.7 keeps the first three tokens",
            "caption": "Bar heights are illustrative, not from the video. They show a top-p cutoff of 0.7.",
            "alt": "mat, table, and floor sum to 0.80, so they stay inside top-p of 0.7. desk and tree fall outside.",
            "conceptIds": [
              "c.top-p-sampling",
              "c.top-k-sampling"
            ],
            "params": {
              "categories": [
                "mat",
                "table",
                "floor",
                "desk",
                "tree"
              ],
              "values": [
                0.4,
                0.25,
                0.15,
                0.12,
                0.08
              ],
              "highlight": [
                "mat",
                "table",
                "floor"
              ],
              "format": "num",
              "digits": 2,
              "xLabel": "Probability",
              "role": "primary"
            }
          },
          {
            "type": "compare",
            "label": "Temperature by task",
            "headers": [
              "Task",
              "Temperature"
            ],
            "rows": [
              [
                "Code, extraction, and factual answers",
                "About 0.0 to 0.3"
              ],
              [
                "Brainstorming, poetry, and creative text",
                "About 0.7 to 1"
              ],
              [
                "Any task",
                "Stay inside 0 to 1. Some models accept 0 to 2, and a value above 1 can be nonsense"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The video example sets p to 0.5. It says three tokens with sum 0.45 stay, and four tokens with sum 0.65 are not available. That claim breaks the video definition of top-p. Top-p keeps the smallest set whose sum is at least p. Three tokens give 0.45, which is below 0.5, so add the fourth. Four tokens give 0.65, which is at least 0.5, so stop and keep all four.",
              "Hallucination is not a temperature value."
            ]
          }
        ]
      },
      {
        "id": "w12-prompts",
        "conceptIds": [
          "c.prompt",
          "c.prompt-engineering",
          "c.prompt-components",
          "c.prompt-template",
          "c.prompt-guidelines"
        ],
        "heading": "A good prompt describes the behavior you want",
        "takeaway": "A prompt has a role, an input, and an output expectation. Be explicit, because a bad prompt gives a bad answer.",
        "blocks": [
          {
            "type": "visual",
            "widget": "steps",
            "title": "Role, input, and output come before examples",
            "caption": "The prompt components from the prompt-engineering lecture.",
            "alt": "A prompt sets a role, gives the input, states the output, and can add examples.",
            "conceptIds": [
              "c.prompt-components",
              "c.prompt-template"
            ],
            "params": {
              "itemsLabel": "Piece",
              "steps": [
                {
                  "label": "Set the role",
                  "detail": "Say who answers, and for whom.",
                  "items": [
                    "Physics teacher",
                    "3rd grade"
                  ],
                  "role": "primary"
                },
                {
                  "label": "Give the input",
                  "detail": "State the task or the source text.",
                  "role": "data"
                },
                {
                  "label": "Set the output",
                  "detail": "State format, length, and tone.",
                  "role": "good"
                },
                {
                  "label": "Add examples",
                  "detail": "Optional. Use them when the format must match.",
                  "role": "context"
                }
              ]
            }
          },
          {
            "type": "list",
            "label": "Prompt guidelines",
            "items": [
              "Prompt engineering is the design of the input. You describe the behavior. You do not code it.",
              "State the audience in the role when the reader is not an expert.",
              "State the format, the length, and the tone in the output expectation.",
              "Be explicit. Add constraints. Test the prompt and change it.",
              "Store a prompt template when the same instructions wrap a new slot, such as a topic."
            ]
          },
          {
            "type": "example",
            "title": "A physics prompt template",
            "given": "The lecture template fills a role, a task, and an output rule.",
            "steps": [
              "Role: You are a Physics teacher conducting a class for 3rd grade.",
              "Task: Explain the top 3 concepts of Quantum Physics.",
              "Output: Use analogies, tie each concept back to its analogy, and use simple language and a friendly tone.",
              "A shorter output rule is Respond in 3 bullet points, or Limit your response to 100 words."
            ],
            "result": "There is no single correct prompt. Prompting is an experiment."
          },
          {
            "type": "mistakes",
            "items": [
              "Do not leave the format vague. Say the number of bullets, the length, or the tone.",
              "A prompt template has slots. Do not hard-code the part that should change."
            ]
          }
        ]
      },
      {
        "id": "w12-shots",
        "conceptIds": [
          "c.zero-shot-prompting",
          "c.one-shot-prompting",
          "c.few-shot-prompting"
        ],
        "heading": "Shots are examples inside the prompt",
        "takeaway": "Zero-shot gives no example, one-shot gives one, and few-shot gives several. Examples fix the format but do not guarantee a correct answer.",
        "blocks": [
          {
            "type": "compare",
            "label": "Three ways to prompt",
            "headers": [
              "Style",
              "Examples in the prompt",
              "Use it when"
            ],
            "rows": [
              [
                "Zero-shot prompting",
                "None",
                "The task is clear and the format can vary"
              ],
              [
                "One-shot prompting",
                "One",
                "The label or the layout must match a pattern"
              ],
              [
                "Few-shot prompting",
                "Several. Include a negative case and a neutral case",
                "Production traffic needs a stable format"
              ]
            ]
          },
          {
            "type": "example",
            "title": "Sentiment shots",
            "given": "The task line is: The food at the new restaurant was delicious, but the service was terribly slow.",
            "steps": [
              "Zero-shot asks only: Explain the concept of overfitting in machine learning.",
              "One-shot shows The movie was absolutely fantastic! and the label Positive, then asks for the task line.",
              "Few-shot adds a negative line, I waited for three hours and nobody ever called me back, and a neutral line, The package arrived on Tuesday as scheduled."
            ],
            "result": "Few-shot is common in production. It still does not prove the label is correct."
          },
          {
            "type": "mistakes",
            "items": [
              "Few-shot costs more tokens. It still does not prove that the label is correct.",
              "Zero-shot can change the format from call to call. Add an output rule when the format matters."
            ]
          }
        ]
      },
      {
        "id": "w12-clients",
        "conceptIds": [
          "c.api-key",
          "c.colab-secrets",
          "c.gemini-client",
          "c.google-ai-studio",
          "c.system-instruction"
        ],
        "heading": "Keep the API key secret and call Gemini",
        "takeaway": "An API key is a secret that lets you call a model, so keep it in Colab secrets and never in shared code.",
        "blocks": [
          {
            "type": "steps",
            "label": "Call Gemini from Colab",
            "items": [
              "Open Secrets in Colab and turn notebook access on.",
              "Read the key with <code>userdata.get('GEMINI_API_KEY')</code>.",
              "Call <code>generate_content</code> with the lab model, gemini-2.5-flash-lite.",
              "Read <code>response.text</code>."
            ]
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Gemini call from the live-session lab. The text field is response.text.",
            "source": "client = genai.Client(api_key=GEMINI_API_KEY)\nresponse = client.models.generate_content(\n    model=\"gemini-2.5-flash-lite\",\n    contents=\"Explain how AI works in a few words\")\nprint(response.text)"
          },
          {
            "type": "compare",
            "label": "Three clients",
            "headers": [
              "Client",
              "Import and text field"
            ],
            "rows": [
              [
                "Gemini",
                "google genai, response.text"
              ],
              [
                "OpenAI",
                "responses.create, response.output_text"
              ],
              [
                "Groq",
                "from groq import Groq, message.content"
              ]
            ]
          },
          {
            "type": "example",
            "title": "What each notebook prints",
            "given": "The shared prompt is Explain how AI works in a few words.",
            "steps": [
              "Gemini returns AI learns from data to make predictions or decisions.",
              "OpenAI, on a bedtime prompt, returns a story about a unicorn named Luna in a moonlit meadow.",
              "Groq returns a short answer about algorithms, often neural networks. One lab usage line is 79 prompt tokens, 101 completion tokens, and 180 total tokens.",
              "A Google AI Studio joke under the poem rule still has to be a poem. The joke says scientists do not trust atoms, because the atoms make up everything."
            ],
            "result": "The text field is the part you print. The rest of the response object is usage, not a new method."
          },
          {
            "type": "list",
            "label": "Errors and settings",
            "items": [
              "A missing Gemini key raises No API key was provided. A missing OpenAI key raises The api_key client option must be set.",
              "OpenAI error 429 means the account has no credits. Gemini has some free use.",
              "Set a system instruction when every reply must follow a standing rule, such as Always respond in a poem.",
              "Model names change. A new key can need a newer Flash model."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The lecture says Grok. The notebook imports Groq.",
              "Gemini text is response.text and OpenAI text is response.output_text. The spoken names differ.",
              "Error 429 means the account has no credits. It does not mean that the prompt is wrong."
            ]
          }
        ],
        "background": "The local pattern in the next week is a .env file. The instructor added 10 dollars to the OpenAI account."
      },
      {
        "id": "w12-other-clients",
        "conceptIds": [
          "c.openai-client",
          "c.groq-client",
          "c.max-tokens"
        ],
        "heading": "OpenAI and Groq change the call, not the idea",
        "takeaway": "The OpenAI and Groq calls do the same job as the Gemini call. Only the method, the model name, and the text field change.",
        "blocks": [
          {
            "type": "compare",
            "label": "Two more clients",
            "headers": [
              "Client",
              "Method",
              "Model in the lab",
              "Text field"
            ],
            "rows": [
              [
                "OpenAI",
                "responses.create",
                "gpt-5.4",
                "response.output_text"
              ],
              [
                "Groq",
                "chat.completions.create",
                "openai/gpt-oss-120b",
                "choices[0].message.content"
              ]
            ]
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "OpenAI and Groq calls from the live-session lab.",
            "source": "from openai import OpenAI\nfrom groq import Groq\nclient = OpenAI(api_key=OPENAI_API_KEY)\nresponse = client.responses.create(\n    model=\"gpt-5.4\",\n    input=\"Write a one-sentence bedtime story about a unicorn.\")\nprint(response.output_text)\nclient = Groq(api_key=GROQ_API_KEY)\nchat_completion = client.chat.completions.create(\n    messages=[{\"role\": \"user\", \"content\": \"Explain how AI works in a few words\"}],\n    model=\"openai/gpt-oss-120b\")\nprint(chat_completion.choices[0].message.content)"
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "The OpenAI demo caps the output at 2048 tokens. That cap is max tokens."
          },
          {
            "type": "mistakes",
            "items": [
              "The Groq text field is choices[0].message.content. It is not response.text.",
              "Import Groq with <code>from groq import Groq</code>. The lecture says Grok for this notebook.",
              "A retired model name returns an access error. Change the model and run the call again."
            ]
          }
        ]
      },
      {
        "id": "w12-eval",
        "conceptIds": [
          "c.bleu",
          "c.rouge",
          "c.meteor",
          "c.llm-as-judge",
          "c.hallucination",
          "c.faithfulness",
          "c.relevance",
          "c.coherence",
          "c.toxicity"
        ],
        "heading": "Score generated text with n-gram metrics or a judge model",
        "takeaway": "BLEU, ROUGE, and METEOR compare n-grams with a reference. An LLM as a judge scores an answer with a rubric instead.",
        "blocks": [
          {
            "type": "compare",
            "label": "N-gram metrics",
            "headers": [
              "Metric",
              "Links to",
              "How it scores"
            ],
            "rows": [
              [
                "BLEU",
                "<a href=\"#c.precision\">Precision</a>",
                "Checks the n-grams of the answer against a human reference"
              ],
              [
                "ROUGE",
                "<a href=\"#c.recall\">Recall</a>",
                "Checks the n-grams of the reference against the answer. Often used for a summary"
              ],
              [
                "METEOR",
                "<a href=\"#c.stemming\">Stemming</a>",
                "Also matches stems and WordNet synonyms, so running and runs can match"
              ]
            ]
          },
          {
            "type": "compare",
            "label": "What a judge checks",
            "headers": [
              "Criterion",
              "Question it asks"
            ],
            "rows": [
              [
                "Hallucination",
                "Is the content missing from the source and from the training data?"
              ],
              [
                "Faithfulness",
                "Does the answer stay on the source? It falls as hallucination rises. Another name is groundedness"
              ],
              [
                "Relevance",
                "Does the answer address the query?"
              ],
              [
                "Coherence",
                "Is the order logical?"
              ],
              [
                "Toxicity and bias",
                "Does the text hold unsafe content, private data, or unequal treatment that the prompt did not ask for?"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Judge setup",
            "items": [
              "Prefer a judge when you have no single reference. For a 0 to 5 rubric, define every score.",
              "For a retrieval answer, pass the query, the response, and the source documents.",
              "For hallucination alone, the response and the source can be enough.",
              "A judge can be biased. Test more than one judge after you pick a strong model.",
              "Google Search grounding is the product control for faithfulness."
            ]
          },
          {
            "type": "example",
            "title": "A picture the prompt did not request",
            "given": "The user asks for a left hand. The model draws a right hand, twice.",
            "steps": [
              "The right hand is not in the request, so the image is a hallucination.",
              "A summary of an article that does not exist is the same failure.",
              "An image that shows one gender, one language, and one campus, when the prompt named none of them, is a bias from the training data."
            ],
            "result": "If the user asks for three items, coherence means you cover them in that order."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Define each score on a small scale, such as 0 to 5. A vague 0 to 10 scale is a weak choice.",
              "The exam tests fundamentals, not syntax. Pseudocode is enough when the steps are right."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Hallucination is not temperature. It means that the content is not in the source.",
              "BLEU links to precision and ROUGE links to recall. Do not swap them."
            ]
          }
        ]
      }
    ]
  },
  "quick": {
    "keyIdeas": [
      "<b>Natural language generation</b> writes text from a prompt. A large language model is a decoder-only model trained on next-token prediction on huge text. That pretraining is not the masked-token task.",
      "<b>Autoregressive generation</b> appends each new token to the context. Probabilistic generation picks a likely token. It does not retrieve an answer.",
      "Single-turn generation sends one prompt and keeps no memory. A follow-up pronoun fails unless the app sends the earlier turn.",
      "<b>Top-k sampling</b> keeps the k highest tokens, and k = 1 is greedy decoding. <b>Top-p sampling</b> keeps tokens until the cumulative probability reaches p. Temperature is the spread of that distribution. Use a low value for facts and a higher value for creative text.",
      "A prompt is the input. Prompt engineering designs it. Prompt components are the role, the input, and the output expectation. A prompt template wraps a slot, such as a topic.",
      "Zero-shot prompting gives no example. Few-shot prompting gives several. Few-shot costs more tokens and does not guarantee a correct answer.",
      "An API key is a secret. Gemini reads response.text, OpenAI reads response.output_text, and the notebook imports Groq.",
      "BLEU, ROUGE, and METEOR compare n-grams with a reference. An <b>LLM as a judge</b> scores with a rubric. <b>Hallucination</b> is content missing from the source. Faithfulness falls as hallucination rises."
    ],
    "formulas": [
      {
        "label": "Top-p cutoff",
        "latex": "\\sum_{i=1}^{m} P(t_i) \\ge p"
      }
    ],
    "traps": [
      "Top-p keeps tokens until the sum reaches p, so the last token can push the sum past p. If p is 0.5 and three tokens sum to 0.45, add the fourth token. The sum 0.65 is correct, and all four stay.",
      "Temperature above 1 can be nonsense. Stay from 0 to 1. Hallucination is not a temperature setting.",
      "The notebook imports Groq, not the spoken name Grok. Gemini text is response.text. OpenAI text is response.output_text.",
      "A second single-turn prompt does not remember the first prompt.",
      "A judge with a vague 0 to 10 scale is a weak choice. Define each score, for example on 0 to 5."
    ],
    "recall": [
      {
        "q": "Why do decoder-only models dominate generation?",
        "a": "They are trained to write the next token from earlier tokens, which is the generation task."
      },
      {
        "q": "What is the difference between top-k and top-p?",
        "a": "Top-k keeps a fixed count. Top-p keeps the smallest set whose probabilities reach p, so the count can change."
      },
      {
        "q": "What are the three prompt components?",
        "a": "The role, the input, and the output expectation. Examples are optional."
      },
      {
        "q": "Which field holds the Gemini text in the notebook?",
        "a": "response.text. The OpenAI field is response.output_text. The Groq field is message.content."
      },
      {
        "q": "What is a hallucination?",
        "a": "Content that is not in the source or the training data. It is not a temperature value. Faithfulness falls when hallucination rises."
      }
    ]
  }
};
