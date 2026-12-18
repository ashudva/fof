// Week 13 notes, schema v2. Source: _work/v2-spec/week-13.mjs. Built by scripts/notes-kit/v2-convert.mjs from _work/v1/week-13.js. Edit the spec, not this file.
window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-13"] = {
  "week": 13,
  "title": "QuizGenius AI",
  "module": "Applications and LLMs",
  "overview": "QuizGenius AI is a quiz app that asks Gemini for questions on a topic the user chooses. The Colab notebook is the proof of concept. The local app adds a Streamlit front end, a backend, and checks that run before the model call.",
  "bigIdeas": [
    {
      "text": "A prompt template plus a JSON schema turns a remote model into a quiz that the app can parse.",
      "sections": [
        "w13-prompt",
        "w13-generate"
      ]
    },
    {
      "text": "The app checks the inputs before the call and scores the answers in its own code, so the model only writes the quiz.",
      "sections": [
        "w13-validate",
        "w13-runner"
      ]
    },
    {
      "text": "A full-stack LLM app puts a front end and a backend between the user and the remote model. It keeps the key in a .env file.",
      "sections": [
        "w13-flow",
        "w13-files",
        "w13-streamlit"
      ]
    }
  ],
  "storyline": [
    {
      "section": "w13-prompt",
      "text": "The app needs a quiz that code can read, so the prompt template asks for JSON with a fixed schema. A model can still break that schema, so the next step cleans the reply."
    },
    {
      "section": "w13-generate",
      "text": "generate_quiz sets JSON mode and cleans the reply before it parses. With a parsed quiz in hand, the next step scores the answers."
    },
    {
      "section": "w13-runner",
      "text": "The app scores the answers in its own code and prints a band from the count. A notebook serves only one person, so the next step builds a real app."
    },
    {
      "section": "w13-flow",
      "text": "A front end and a backend sit between the user and the remote model. The backend needs a key and a model name, so the next step stores them."
    },
    {
      "section": "w13-files",
      "text": "A .env file holds the key and the model name outside the shared source. Now the backend can run, but a bad request should fail early."
    },
    {
      "section": "w13-validate",
      "text": "Validation rejects a bad topic, count, or difficulty before the backend spends a model call. The form that collects those inputs needs a front end."
    },
    {
      "section": "w13-streamlit",
      "text": "Streamlit gives the user three pages, and session state carries the quiz between reruns until the score shows."
    }
  ],
  "detailed": {
    "sections": [
      {
        "id": "w13-prompt",
        "conceptIds": [
          "c.quizgenius",
          "c.quiz-json-schema",
          "c.prompt-template"
        ],
        "heading": "The quiz prompt has one slot and a JSON schema",
        "takeaway": "QuizGenius AI fills a fixed prompt template with a topic and asks for raw JSON, because an app can parse JSON.",
        "builds": {
          "id": "c.prompt-template",
          "text": "The prompt template has fixed rules and one slot. QuizGenius adds quiz rules and a JSON schema to that idea."
        },
        "blocks": [
          {
            "type": "list",
            "label": "Template rules",
            "items": [
              "Set the role to Quiz Master.",
              "Ask for 3 questions at Intermediate difficulty. Require options A, B, C, and D, a marked correct option, and a short explanation.",
              "Double the JSON braces so <code>str.format</code> does not treat them as slots. The only Colab slot is {topic}."
            ]
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Quiz prompt from the Colab lab. Doubled braces protect the JSON.",
            "source": "PROMPT_TEMPLATE = \"\"\"\nYou are a Quiz Master.\nGenerate a 3-question multiple-choice quiz about: \"{topic}\".\nRULES:\n1. Difficulty: Intermediate.\n2. Provide 4 options (A, B, C, D).\n3. Mark the correct answer and add a short explanation.\nReturn raw JSON:\n{{\"quiz_title\": \"...\", \"questions\": [\n  {{\"id\": 1, \"text\": \"...\",\n    \"options\": {{\"A\": \"...\", \"B\": \"...\", \"C\": \"...\", \"D\": \"...\"}},\n    \"correct_option\": \"B\", \"explanation\": \"...\"}}]}}\n\"\"\""
          },
          {
            "type": "example",
            "title": "Schema keys the app reads",
            "given": "The template asks for raw JSON.",
            "steps": [
              "The object has quiz_title and questions.",
              "Each question has id, text, options, correct_option, and explanation.",
              "options has keys A, B, C, and D.",
              "The sample correct_option is B. That sample is not a rule."
            ],
            "result": "Mathematics produced the title Math Masters Challenge. Science produced The Intermediate Science Challenge."
          },
          {
            "type": "mistakes",
            "items": [
              "The sample correct_option B is an example. B is not always the correct option.",
              "The Colab template fixes 3 questions and Intermediate. The local backend fills num_questions and difficulty from the form, so do not keep them hard-coded."
            ]
          }
        ]
      },
      {
        "id": "w13-generate",
        "conceptIds": [
          "c.generate-quiz",
          "c.json-response-mode",
          "c.json-cleanup"
        ],
        "heading": "generate_quiz asks for JSON and cleans the reply",
        "takeaway": "generate_quiz sets JSON response mode, then strips a markdown fence and control characters before it parses the text.",
        "builds": {
          "id": "c.gemini-client",
          "text": "The Gemini client and its generate_content call from Week 12 send the filled prompt."
        },
        "blocks": [
          {
            "type": "steps",
            "label": "Inside generate_quiz",
            "items": [
              "Call <code>client.models.generate_content</code> with MODEL_NAME and the formatted prompt.",
              "Pass <code>GenerateContentConfig</code> with <code>response_mime_type</code> set to application/json.",
              "If the text sits inside a markdown fence, keep the object inside the fence.",
              "Delete control characters from 0x00 to 0x08, 0x0B, 0x0C, and 0x0E to 0x1F. Keep tab, newline, and carriage return.",
              "Parse the cleaned text with <code>json.loads</code>."
            ]
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "generate_quiz from the Colab lab. The text field is response.text.",
            "source": "def generate_quiz(topic):\n    response = client.models.generate_content(\n        model=MODEL_NAME,\n        contents=PROMPT_TEMPLATE.format(topic=topic),\n        config=types.GenerateContentConfig(\n            response_mime_type=\"application/json\"))\n    raw_json_text = response.text\n    match = re.search(\n        r\"```(?:json)?\\s*({.*})\\s*```\",\n        raw_json_text, re.DOTALL)\n    json_string = match.group(1) if match else raw_json_text\n    cleaned = re.sub(\n        r\"[\\x00-\\x08\\x0B\\x0C\\x0E-\\x1F]\", \"\", json_string)\n    return json.loads(cleaned)\n"
          },
          {
            "type": "compare",
            "label": "Bad output",
            "headers": [
              "Case",
              "Result"
            ],
            "rows": [
              [
                "Invalid JSON in Colab",
                "The function prints the error and returns None"
              ],
              [
                "Invalid JSON in the backend",
                "RuntimeError: Failed to parse the quiz JSON from LLM response, or Quiz generation failed"
              ],
              [
                "Valid JSON with no questions key",
                "A parse success, but the backend raises ValueError: LLM response missing 'questions' key before scoring"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "JSON response mode asks for JSON only. A fence or a stray control character can still appear, so clean the text before <code>json.loads</code>."
            ]
          }
        ]
      },
      {
        "id": "w13-runner",
        "conceptIds": [
          "c.run-quiz-app",
          "c.score-bands",
          "c.ex-quiz-demo"
        ],
        "heading": "run_quiz_app scores answers and prints a band",
        "takeaway": "run_quiz_app counts correct answers over the number of questions, then prints a score band. The Colab bands differ from the web app bands.",
        "blocks": [
          {
            "type": "compare",
            "label": "Score bands",
            "headers": [
              "Where",
              "Test",
              "Message"
            ],
            "rows": [
              [
                "Colab",
                "Score equals total",
                "Perfect Score! You are a master."
              ],
              [
                "Colab",
                "Score above 0",
                "Good job! Keep studying."
              ],
              [
                "Colab",
                "Score is 0",
                "Better luck next time!"
              ],
              [
                "Streamlit",
                "100 percent",
                "A master line"
              ],
              [
                "Streamlit",
                "70 percent or more",
                "Great job! You know your stuff!"
              ],
              [
                "Streamlit",
                "Above 40 percent",
                "Good effort! Keep studying!"
              ],
              [
                "Streamlit",
                "40 percent or less",
                "Keep learning, you will get there"
              ]
            ]
          },
          {
            "type": "visual",
            "widget": "compare",
            "title": "One correct answer of three is not the same message",
            "caption": "Colab uses the score count. Streamlit uses an integer percent.",
            "alt": "Colab prints Good job for 1 of 3. Streamlit prints the lowest line, because 33 percent is not above 40.",
            "conceptIds": [
              "c.score-bands",
              "c.run-quiz-app"
            ],
            "params": {
              "options": [
                "Colab",
                "Streamlit"
              ],
              "criteria": [
                {
                  "label": "All correct",
                  "values": [
                    "You are a master",
                    "Master line at 100%"
                  ]
                },
                {
                  "label": "2 of 3",
                  "values": [
                    "Good job! Keep studying.",
                    "Good effort! Keep studying!"
                  ]
                },
                {
                  "label": "1 of 3",
                  "values": [
                    "Good job! Keep studying.",
                    "Keep learning, you will get there"
                  ]
                },
                {
                  "label": "None correct",
                  "values": [
                    "Better luck next time!",
                    "Keep learning, you will get there"
                  ]
                }
              ],
              "scenarios": [
                {
                  "label": "1 of 3",
                  "choose": 1,
                  "why": "33 percent is not above 40, so Streamlit uses the lowest line. Colab still prints the middle line."
                }
              ]
            }
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Streamlit builds the web app in the last section. Its bands sit here for comparison. The runner returns at once when the topic is empty. It prints the title and each question with its options. After each answer, it adds 1 on a match, prints the correct option on a miss, prints the explanation, and pauses for 1 second."
          },
          {
            "type": "code",
            "lang": "python",
            "caption": "Score bands from the Colab runner. total is the question count.",
            "source": "score = 0\ntotal = len(quiz_data[\"questions\"])\nuser_ans = input(\"Your Answer (A/B/C/D): \").strip().upper()\nif user_ans == q[\"correct_option\"]:\n    score += 1\nif score == total:\n    print(\"Perfect Score! You are a master.\")\nelif score > 0:\n    print(\"Good job! Keep studying.\")\nelse:\n    print(\"Better luck next time!\")"
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Streamlit percent",
                "latex": "\\operatorname{int}\\left(100 \\cdot \\frac{\\mathrm{score}}{\\mathrm{total}}\\right)",
                "where": [
                  "\\(\\mathrm{score}\\): the number of correct answers",
                  "\\(\\mathrm{total}\\): the number of questions",
                  "1 of 3 becomes 33. 2 of 3 becomes 66."
                ]
              }
            ]
          },
          {
            "type": "example",
            "title": "Two Colab runs",
            "given": "The notebook calls run_quiz_app twice.",
            "steps": [
              "Topic Mathematics. The title is Math Masters Challenge.",
              "The score is 2 of 3. The message is Good job! Keep studying.",
              "Topic Science. The title is The Intermediate Science Challenge.",
              "The score is 1 of 3. The message is the same partial-score line."
            ],
            "result": "A score of 0 would print Better luck next time! A perfect score would print Perfect Score! You are a master. On Streamlit, 1 of 3 is 33 percent, so that run would use the lowest line."
          },
          {
            "type": "mistakes",
            "items": [
              "Colab prints Good job! Keep studying. for any score above 0. Streamlit does not.",
              "Do not hard-code the total as 3. Use the length of questions."
            ]
          }
        ]
      },
      {
        "id": "w13-flow",
        "conceptIds": [
          "c.full-stack-llm",
          "c.quiz-request-flow",
          "c.remote-llm"
        ],
        "heading": "The model stays outside your app",
        "takeaway": "In a full-stack LLM app, the front end talks to the backend, and the backend calls a remote model through its API.",
        "blocks": [
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "The quiz leaves the app and comes back as JSON",
            "caption": "Architecture v1. The topic goes out, and the quiz comes back on the same path.",
            "alt": "The user sends a topic through the frontend and the backend. Gemini returns JSON to the backend, and the frontend shows the quiz.",
            "conceptIds": [
              "c.quiz-request-flow",
              "c.remote-llm",
              "c.full-stack-llm"
            ],
            "code": "flowchart TD\n  U[User]:::data --> F[Frontend]:::pri\n  F --> B[Backend]:::model\n  B --> G[Gemini API]:::ctx\n  G --> B\n  B --> F",
            "params": {}
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "A notebook serves only a person who runs Python. A front end serves any user. The user sends answers back along the same path, and the backend scores them. Draw this path before you code, then revise the drawing after the files exist."
          },
          {
            "type": "mistakes",
            "items": [
              "The Gemini model is not inside the backend. The backend calls it through the API.",
              "A notebook is the proof of concept. It is not the app that a visitor opens in a browser."
            ]
          }
        ],
        "background": "The chat apps that people already use put the same kind of model behind a page. The model existed before the page."
      },
      {
        "id": "w13-files",
        "conceptIds": [
          "c.project-files",
          "c.env-file",
          "c.model-name-config",
          "c.conda-env",
          "c.dependency-pin"
        ],
        "heading": "Keep the key and the model name in a .env file",
        "takeaway": "A .env file holds GEMINI_API_KEY and MODEL_NAME, and the code reads them with load_dotenv, so no key sits in shared source.",
        "builds": {
          "id": "c.api-key",
          "text": "The API key from last week moves from Colab secrets to a .env file."
        },
        "blocks": [
          {
            "type": "steps",
            "label": "Set up the project",
            "items": [
              "Create .env, .gitignore, LICENSE, README.md, requirements.txt, quiz_engine.py, and app.py.",
              "Put GEMINI_API_KEY and MODEL_NAME in .env. The gitignore already ignores .env.",
              "List streamlit, google-genai, and python-dotenv in requirements.txt. Pin each version from <code>pip list</code> with ==.",
              "Create an isolated Conda environment: <code>conda create -n quizgenius python=3.11</code> with the yes flag.",
              "Run <code>conda activate quizgenius</code>."
            ]
          },
          {
            "type": "compare",
            "label": "Facts about the project",
            "headers": [
              "Item",
              "Value"
            ],
            "rows": [
              [
                "Repo",
                "quizgenius_ai"
              ],
              [
                "License in the video",
                "MIT"
              ],
              [
                "Read the settings",
                "load_dotenv, then os.getenv"
              ],
              [
                "Default model",
                "If MODEL_NAME is absent, os.getenv uses gemini-2.5-flash-lite, the Colab model name"
              ],
              [
                "Missing key",
                "ValueError: GEMINI_API_KEY is missing. Please check your .env file."
              ],
              [
                "Other environments",
                "A Python venv or a uv venv. The video uses Conda"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Do not paste the API key into shared source. The Colab half uses userdata.get. The app half uses the .env file.",
              "Do not invent package versions. Pin the versions that pip list prints. The video does not print them."
            ]
          }
        ]
      },
      {
        "id": "w13-validate",
        "conceptIds": [
          "c.input-validation",
          "c.quiz-limits"
        ],
        "heading": "Validate the inputs before you call the model",
        "takeaway": "Input validation returns an error string, or None when the inputs are valid, so a bad request never spends a model call.",
        "blocks": [
          {
            "type": "compare",
            "label": "Quiz input limits",
            "headers": [
              "Input",
              "Rule",
              "Result when it fails"
            ],
            "rows": [
              [
                "Topic",
                "Not empty",
                "Topic cannot be empty"
              ],
              [
                "Topic",
                "At most MAX_TOPIC_LENGTH, which is 200 characters",
                "The message says the topic is too long"
              ],
              [
                "Question count",
                "From MIN_QUESTIONS 1 to MAX_QUESTIONS 10",
                "An error string"
              ],
              [
                "Difficulty",
                "Easy, Intermediate, or Hard",
                "The message lists the valid names"
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "generate_quiz raises ValueError on the error string. The setup form uses a slider from 1 to 10 with a start value of 3, and a select box for difficulty."
          },
          {
            "type": "mistakes",
            "items": [
              "The spoken line says the first indexed difficulty. The select box uses index 1. The list is Easy, Intermediate, Hard, so index 1 is Intermediate.",
              "Run these checks before the model call. A failure returns a string. A success returns None."
            ]
          }
        ]
      },
      {
        "id": "w13-streamlit",
        "conceptIds": [
          "c.streamlit",
          "c.session-state",
          "c.setup-page",
          "c.quiz-page",
          "c.results-page",
          "c.architecture-v2"
        ],
        "heading": "Three Streamlit pages share one session state",
        "takeaway": "Session state keeps the quiz alive across Streamlit reruns, and current_step picks the setup, quiz, or results page.",
        "blocks": [
          {
            "type": "visual",
            "widget": "steps",
            "title": "Setup, then the quiz, then the score",
            "caption": "The three Streamlit pages and the session step that selects each one.",
            "alt": "The app starts on setup, moves to the quiz after generation, and moves to results after submit.",
            "conceptIds": [
              "c.setup-page",
              "c.quiz-page",
              "c.results-page",
              "c.session-state"
            ],
            "params": {
              "itemsLabel": "Step",
              "steps": [
                {
                  "label": "Setup page",
                  "detail": "Topic, question count, and difficulty.",
                  "items": [
                    "setup"
                  ],
                  "role": "data"
                },
                {
                  "label": "Generate the quiz",
                  "detail": "Validate the inputs, read the key from the .env file, and call Gemini.",
                  "role": "model"
                },
                {
                  "label": "Quiz page",
                  "detail": "One radio per question. Nothing is pre-selected.",
                  "items": [
                    "quiz"
                  ],
                  "role": "primary"
                },
                {
                  "label": "Results page",
                  "detail": "Score, percent, and the review.",
                  "items": [
                    "results"
                  ],
                  "role": "good"
                }
              ]
            }
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Streamlit is a Python front end, so you write no HTML or CSS. A rerun starts the script again. Session state holds the quiz, the answers, the submitted flag, and current_step. At the start, current_step is setup, quiz_data is None, user_answers is empty, and submitted is False."
          },
          {
            "type": "compare",
            "label": "The three pages",
            "headers": [
              "Page",
              "current_step",
              "What it does"
            ],
            "rows": [
              [
                "Setup",
                "setup",
                "A form with the topic, a question slider, a difficulty select box, and Generate Quiz. On success, set current_step to quiz and rerun. On failure, show the exception"
              ],
              [
                "Quiz",
                "quiz",
                "One radio for each question, with index None so nothing is pre-selected. Store the first character of the choice. Warn if the answered count is below the total. Buttons: Submit Answers and Back"
              ],
              [
                "Results",
                "results",
                "The score, a percent, and a review of each option. Back and Take Another Quiz reset the state and rerun"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Architecture v2",
            "items": [
              "app.py sets the page title QuizGenius AI, shows the three pages, and ends with a footer.",
              "The footer says the quiz was built with Streamlit and Gemini and that an AI quiz can be incorrect.",
              "quiz_engine.py runs validate, builds the prompt, then generates the quiz. The .env file supplies the key."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Answer every question before submit. A partial form shows a warning and does not score.",
              "Architecture v2 is the same path as the first drawing, with the file names and the three pages written on it."
            ]
          }
        ]
      }
    ]
  },
  "quick": {
    "keyIdeas": [
      "<b>QuizGenius AI</b> is a Gemini quiz app. The prompt template from the previous week gains a <b>Quiz JSON schema</b>: quiz_title, questions, options A to D, correct_option, and explanation.",
      "generate_quiz calls the model in JSON response mode, with response_mime_type application/json. It reads response.text, strips a markdown fence, and drops illegal control characters.",
      "run_quiz_app scores correct answers over the question count. A perfect score says you are a master. Colab prints Good job! Keep studying. for any score above 0. Streamlit uses an integer percent, so 1 of 3 is the lowest line.",
      "A <b>full-stack LLM app</b> puts a page in front of a <b>remote LLM</b>. The quiz request flow is user, front end, backend, Gemini, then back. The model is not inside the process.",
      "The .env file holds the API key and the model name. Never paste the key into the app.",
      "Input validation rejects an empty topic, a topic over 200 characters, a question count outside 1 to 10, and an unknown difficulty. Those bounds are the quiz input limits.",
      "Streamlit renders app.py. Session state stores the quiz and current_step, which is setup, quiz, or results. Architecture v2 names app.py, the three pages, and quiz_engine.py on that same path."
    ],
    "formulas": [
      {
        "label": "Streamlit percent",
        "latex": "\\operatorname{int}\\left(100 \\cdot \\frac{\\mathrm{score}}{\\mathrm{total}}\\right)"
      }
    ],
    "traps": [
      "The sample correct_option B is an example. It is not the answer to every question.",
      "A score of 1 of 3 is Good job in Colab. Streamlit turns that score into 33 percent, so the line is the lowest band.",
      "The difficulty select box uses index 1. On the list Easy, Intermediate, Hard, that index is Intermediate.",
      "The Colab generator returns None on bad JSON. The backend raises RuntimeError instead.",
      "Do not paste the API key into the app. Read it from the .env file."
    ],
    "recall": [
      {
        "q": "What does the Colab prompt slot contain?",
        "a": "Only the topic. Question count and difficulty are fixed at 3 and Intermediate until the backend fills them."
      },
      {
        "q": "What does JSON response mode set?",
        "a": "response_mime_type to application/json, so the model should return JSON only."
      },
      {
        "q": "When does the notebook print Good job! Keep studying.?",
        "a": "When the score is above 0 and below the total."
      },
      {
        "q": "What are the four input checks?",
        "a": "Topic not empty, topic at most 200 characters, question count from 1 to 10, and difficulty Easy, Intermediate, or Hard."
      },
      {
        "q": "What does current_step store?",
        "a": "The page name: setup, quiz, or results. Session state keeps it across a Streamlit rerun."
      }
    ]
  }
};
