window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-13"] = {
  week: 13,
  title: "QuizGenius AI",
  module: "Applications and LLMs",
  overview: "QuizGenius AI is a quiz app that asks Gemini for questions on a topic the user chooses. The Colab notebook is the proof of concept. The local app adds a Streamlit front end, a backend, and checks that run before the model call.",
  bigIdea: "A prompt template plus a JSON schema turns a remote model into a quiz, and the app checks the inputs before it spends a call.",
  detailed: {
    sections: [
      {
        id: "w13-prompt",
        conceptIds: ["c.quizgenius", "c.quiz-json-schema", "c.prompt-template"],
        heading: "The quiz prompt fills one slot",
        body: {
          what: "QuizGenius AI asks a remote model for a multiple-choice quiz. The <a href=\"#c.prompt-template\">prompt template</a> from the previous week is the same idea: a fixed role and fixed rules, with a slot for the part that changes.",
          why: "This week adds the quiz rules and the Quiz JSON schema. The schema is what the app can parse. A free paragraph is not.",
          how: [
            "Set the role to Quiz Master.",
            "In the Colab template, ask for 3 questions at Intermediate difficulty.",
            "Require options A, B, C, and D, a marked correct option, and a short explanation.",
            "Double the JSON braces so str.format does not treat them as slots. The only Colab slot is {topic}.",
            "The local backend later fills num_questions and difficulty as well. Do not keep those two values hard-coded once the form exists."
          ]
        },
        example: {
          title: "Schema keys the app reads",
          given: "The template asks for raw JSON.",
          steps: [
            "The object has quiz_title and questions.",
            "Each question has id, text, options, correct_option, and explanation.",
            "options has keys A, B, C, and D.",
            "The sample correct_option is B. That sample is not a rule."
          ],
          result: "Mathematics produced the title Math Masters Challenge. Science produced The Intermediate Science Challenge."
        },
        code: {
          lang: "python",
          caption: "Quiz prompt from the Colab lab. Doubled braces protect the JSON.",
          source: `PROMPT_TEMPLATE = """
You are a Quiz Master.
Generate a 3-question multiple-choice quiz about: "{topic}".
RULES:
1. Difficulty: Intermediate.
2. Provide 4 options (A, B, C, D).
3. Mark the correct answer and add a short explanation.
Return raw JSON:
{{"quiz_title": "...", "questions": [
  {{"id": 1, "text": "...",
    "options": {{"A": "...", "B": "...", "C": "...", "D": "..."}},
    "correct_option": "B", "explanation": "..."}}]}}
"""`
        },
        pitfalls: [
          "correct_option B in the sample is an example. B is not always the correct option.",
          "The Colab template fixes 3 questions and Intermediate. The local backend fills num_questions and difficulty from the form."
        ]
      },
      {
        id: "w13-generate",
        conceptIds: ["c.generate-quiz", "c.json-response-mode", "c.json-cleanup"],
        heading: "generate_quiz forces JSON",
        body: {
          what: "generate_quiz sends the filled template and reads response.text. JSON response mode sets response_mime_type to application/json so the model should return JSON only.",
          why: "A fence or a stray control character still appears. JSON cleanup removes the fence and the control characters before json.loads.",
          how: [
            "Call client.models.generate_content with MODEL_NAME and the formatted prompt.",
            "Pass GenerateContentConfig with response_mime_type application/json.",
            "If the text is inside a markdown fence, keep the object inside the fence.",
            "Delete control characters from 0x00 to 0x08, 0x0B, 0x0C, and 0x0E to 0x1F. Keep tab, newline, and carriage return.",
            "On a JSON error, the Colab function prints the error and returns None.",
            "The backend raises instead. A missing questions key is ValueError: LLM response missing 'questions' key."
          ]
        },
        code: {
          lang: "python",
          caption: "generate_quiz from the Colab lab. The text field is response.text.",
          source: "def generate_quiz(topic):\n    response = client.models.generate_content(\n        model=MODEL_NAME,\n        contents=PROMPT_TEMPLATE.format(topic=topic),\n        config=types.GenerateContentConfig(\n            response_mime_type=\"application/json\"))\n    raw_json_text = response.text\n    match = re.search(\n        r\"```(?:json)?\\s*({.*})\\s*```\",\n        raw_json_text, re.DOTALL)\n    json_string = match.group(1) if match else raw_json_text\n    cleaned = re.sub(\n        r\"[\\x00-\\x08\\x0B\\x0C\\x0E-\\x1F]\", \"\", json_string)\n    return json.loads(cleaned)\n"
        },
        pitfalls: [
          "The Colab function returns None on a JSON error. The backend raises RuntimeError: Failed to parse the quiz JSON from LLM response, or Quiz generation failed.",
          "A JSON object with no questions key is still a parse success. The backend rejects it before scoring."
        ]
      },
      {
        id: "w13-runner",
        conceptIds: ["c.run-quiz-app", "c.score-bands", "c.ex-quiz-demo"],
        heading: "run_quiz_app scores the answers",
        body: {
          what: "run_quiz_app asks for a topic, calls generate_quiz, and scores the answers. Score bands are the messages the app prints from the count of correct answers.",
          why: "The total is the length of questions. A longer quiz is not stuck at 3.",
          how: [
            "Return at once when the topic is empty.",
            "Print the quiz title, then each question and its options.",
            "Read the answer with strip and upper, and compare it with correct_option.",
            "Add 1 on a match. On a miss, print the correct option.",
            "Always print the explanation, then pause for 1 second.",
            "If the score equals the total, print Perfect Score! You are a master.",
            "If the score is above 0, print Good job! Keep studying. Otherwise print Better luck next time!",
            "Streamlit stores the percent as the integer of 100 times score over total.",
            "At 100 percent, Streamlit prints a master line. At 70 percent or more, it prints Great job! You know your stuff!",
            "Above 40 percent, it prints Good effort! Keep studying! Otherwise it prints Keep learning, you will get there."
          ]
        },
        formula: [
          {
            label: "Streamlit percent",
            latex: "\\operatorname{int}\\left(100 \\cdot \\frac{\\mathrm{score}}{\\mathrm{total}}\\right)",
            where: [
              "\\(\\mathrm{score}\\): the number of correct answers",
              "\\(\\mathrm{total}\\): the number of questions",
              "1 of 3 becomes 33. 2 of 3 becomes 66."
            ]
          }
        ],
        example: {
          title: "Two Colab runs",
          given: "The notebook calls run_quiz_app twice.",
          steps: [
            "Topic Mathematics. The title is Math Masters Challenge.",
            "The score is 2 of 3. The message is Good job! Keep studying.",
            "Topic Science. The title is The Intermediate Science Challenge.",
            "The score is 1 of 3. The message is the same partial-score line."
          ],
          result: "A score of 0 would print Better luck next time! A perfect score would print Perfect Score! You are a master. On Streamlit, 1 of 3 is 33 percent, so that run would use the lowest line."
        },
        visual: {
          widget: "compare",
          title: "One correct answer of three is not the same message",
          caption: "Colab uses the score count. Streamlit uses an integer percent.",
          alt: "Colab prints Good job for 1 of 3. Streamlit prints the lowest line, because 33 percent is not above 40.",
          conceptIds: ["c.score-bands", "c.run-quiz-app"],
          params: {
            options: ["Colab", "Streamlit"],
            criteria: [
              { label: "All correct", values: ["You are a master", "Master line at 100%"] },
              { label: "2 of 3", values: ["Good job! Keep studying.", "Good effort! Keep studying!"] },
              { label: "1 of 3", values: ["Good job! Keep studying.", "Keep learning, you will get there"] },
              { label: "None correct", values: ["Better luck next time!", "Keep learning, you will get there"] }
            ],
            scenarios: [
              { label: "1 of 3", choose: 1, why: "33 percent is not above 40, so Streamlit uses the lowest line. Colab still prints the middle line." }
            ]
          }
        },
        code: {
          lang: "python",
          caption: "Score bands from the Colab runner. total is the question count.",
          source: `score = 0
total = len(quiz_data["questions"])
user_ans = input("Your Answer (A/B/C/D): ").strip().upper()
if user_ans == q["correct_option"]:
    score += 1
if score == total:
    print("Perfect Score! You are a master.")
elif score > 0:
    print("Good job! Keep studying.")
else:
    print("Better luck next time!")`
        },
        pitfalls: [
          "Colab prints Good job! Keep studying. for any score above 0. Streamlit does not.",
          "At 70 percent or more, Streamlit prints Great job! You know your stuff! The Colab notebook has no percent test.",
          "Do not hard-code the total as 3. Use the length of questions."
        ]
      },
      {
        id: "w13-flow",
        conceptIds: ["c.full-stack-llm", "c.quiz-request-flow", "c.remote-llm"],
        heading: "The model stays outside the process",
        body: {
          what: "A full-stack LLM app has a front end for any user and a backend for generation. The quiz request flow is the path from the user to Gemini and back. A remote LLM is not a library inside the process.",
          why: "A notebook serves only a person who runs Python. The chat apps people already use put the same kind of model behind a page. The model existed before the page.",
          how: [
            "The user sends a topic to the front end.",
            "The front end sends the topic to the backend.",
            "The backend calls Gemini with the API key and reads the JSON.",
            "The front end shows the quiz.",
            "The user sends answers. The backend scores them. The front end shows the score.",
            "Draw this path before you code, then revise the drawing after the files exist."
          ]
        },
        visual: {
          widget: "mermaid",
          title: "The quiz leaves the app and comes back as JSON",
          caption: "Architecture v1. The topic goes out, and the quiz comes back on the same path.",
          alt: "The user sends a topic through the frontend and the backend. Gemini returns JSON to the backend, and the frontend shows the quiz.",
          conceptIds: ["c.quiz-request-flow", "c.remote-llm", "c.full-stack-llm"],
          code: "flowchart TD\n  U[User]:::data --> F[Frontend]:::pri\n  F --> B[Backend]:::model\n  B --> G[Gemini API]:::ctx\n  G --> B\n  B --> F",
          params: {}
        },
        pitfalls: [
          "The Gemini model is not inside the backend. The backend calls it through the API.",
          "A notebook is the proof of concept. It is not the app a visitor opens in a browser."
        ]
      },
      {
        id: "w13-files",
        conceptIds: ["c.project-files", "c.env-file", "c.model-name-config", "c.conda-env", "c.dependency-pin"],
        heading: "Keep the key in the .env file",
        body: {
          what: "The repo is quizgenius_ai. The .env file holds GEMINI_API_KEY and MODEL_NAME. load_dotenv then os.getenv reads them. A missing key raises ValueError: GEMINI_API_KEY is missing. Please check your .env file.",
          why: "A pasted key in a notebook is not acceptable for the app. The gitignore already ignores .env.",
          how: [
            "Create the files: .env, .gitignore, LICENSE, README.md, requirements.txt, quiz_engine.py, and app.py.",
            "The license in the video is MIT.",
            "If MODEL_NAME is absent, os.getenv uses the Colab model name, gemini-2.5-flash-lite, as the default.",
            "Install streamlit, google-genai, and python-dotenv from requirements.txt.",
            "Pin each version from pip list with ==. The video does not print the version numbers.",
            "Create the Conda environment with conda create -n quizgenius python=3.11 and the yes flag, then conda activate quizgenius.",
            "A Python venv or a uv venv is an alternative. The video uses Conda."
          ]
        },
        pitfalls: [
          "Do not paste the API key into shared source. The Colab half uses userdata.get. The app half uses the .env file.",
          "Do not invent package versions. Pin the versions that pip list prints."
        ]
      },
      {
        id: "w13-validate",
        conceptIds: ["c.input-validation", "c.quiz-limits"],
        heading: "Stop a bad request before the call",
        body: {
          what: "Input validation returns an error string, or None when the inputs are valid. generate_quiz raises ValueError on that string. Quiz input limits are the bounds.",
          why: "A bad topic or a huge question count should fail in your code. It should not spend a model call.",
          how: [
            "Reject an empty topic with Topic cannot be empty.",
            "Reject a topic longer than MAX_TOPIC_LENGTH. That limit is 200 characters. The message says the topic is too long.",
            "Reject a question count outside MIN_QUESTIONS and MAX_QUESTIONS. Those limits are 1 and 10.",
            "Accept only Easy, Intermediate, and Hard. Any other difficulty lists the valid names.",
            "The setup form uses a slider from 1 to 10 with a start value of 3, and a select box for difficulty."
          ]
        },
        pitfalls: [
          "The spoken line says the first indexed difficulty. The select box uses index 1. The list is Easy, Intermediate, Hard, so index 1 is Intermediate.",
          "Run these checks before the LLM call. A failure returns a string. A success returns None."
        ]
      },
      {
        id: "w13-streamlit",
        conceptIds: ["c.streamlit", "c.session-state", "c.setup-page", "c.quiz-page", "c.results-page", "c.architecture-v2"],
        heading: "Three pages share session state",
        body: {
          what: "Streamlit is the Python front end, so you do not write HTML or CSS. Session state holds the quiz, the answers, the submitted flag, and current_step. Architecture v2 names the files on the first drawing: app.py, the three pages, and quiz_engine.py.",
          why: "A rerun starts the script again. Session state is how the quiz survives that rerun.",
          how: [
            "Set the page title to QuizGenius AI.",
            "Start current_step at setup, with quiz_data None, user_answers empty, and submitted False.",
            "The setup page is a form: topic, a question slider, a difficulty select box, and Generate Quiz.",
            "On success, set current_step to quiz and rerun. On failure, show the exception.",
            "The quiz page uses a radio with index None, so nothing is pre-selected. Store the first character of the choice.",
            "Warn if the answered count is below the total. Buttons are Submit Answers and Back.",
            "The results page shows the score, a percent, and a review of each option.",
            "Back and Take Another Quiz reset the state and rerun.",
            "The footer says the quiz was built with Streamlit and Gemini and that an AI quiz can be incorrect.",
            "In quiz_engine.py the order is validate, build the prompt, then generate the quiz. The .env file supplies the key."
          ]
        },
        visual: {
          widget: "steps",
          title: "Setup, then the quiz, then the score",
          caption: "The three Streamlit pages and the session step that selects each one.",
          alt: "The app starts on setup, moves to the quiz after generation, and moves to results after submit.",
          conceptIds: ["c.setup-page", "c.quiz-page", "c.results-page", "c.session-state"],
          params: {
            itemsLabel: "Step",
            steps: [
              { label: "Setup page", detail: "Topic, question count, and difficulty.", items: ["setup"], role: "data" },
              { label: "Generate the quiz", detail: "Validate the inputs, read the key from the .env file, and call Gemini.", role: "model" },
              { label: "Quiz page", detail: "One radio per question. Nothing is pre-selected.", items: ["quiz"], role: "primary" },
              { label: "Results page", detail: "Score, percent, and the review.", items: ["results"], role: "good" }
            ]
          }
        },
        pitfalls: [
          "Answer every question before submit. A partial form shows a warning and does not score.",
          "Architecture v2 is the same path as the first drawing, with file names and the three pages written on it."
        ]
      }
    ]
  },
  quick: {
    keyIdeas: [
      "QuizGenius AI is a Gemini quiz app. The prompt template from the previous week gains a Quiz JSON schema: quiz_title, questions, options A to D, correct_option, and explanation.",
      "generate_quiz calls the model in JSON response mode, with response_mime_type application/json. It reads response.text, strips a markdown fence, and drops illegal control characters.",
      "run_quiz_app scores correct answers over the question count. A perfect score says you are a master. Colab prints Good job! Keep studying. for any score above 0. Streamlit uses an integer percent, so 1 of 3 is the lowest line.",
      "A full-stack LLM app puts a page in front of a remote LLM. The quiz request flow is user, front end, backend, Gemini, then back. The model is not inside the process.",
      "The .env file holds the API key and the model name. Input validation rejects an empty topic, a topic over 200 characters, a question count outside 1 to 10, and a difficulty outside Easy, Intermediate, and Hard. Those bounds are the quiz input limits.",
      "Streamlit renders app.py. Session state stores the quiz and current_step, which is setup, quiz, or results. Architecture v2 names app.py, the three pages, and quiz_engine.py on that same path."
    ],
    formulas: [
      { label: "Streamlit percent", latex: "\\operatorname{int}\\left(100 \\cdot \\frac{\\mathrm{score}}{\\mathrm{total}}\\right)" }
    ],
    traps: [
      "The sample correct_option B is an example. It is not the answer to every question.",
      "A score of 1 of 3 is Good job in Colab. Streamlit turns that score into 33 percent, so the line is the lowest band.",
      "The difficulty select box uses index 1. On the list Easy, Intermediate, Hard, that index is Intermediate.",
      "The Colab generator returns None on bad JSON. The backend raises RuntimeError instead.",
      "Do not paste the API key into the app. Read it from the .env file."
    ],
    recall: [
      { q: "What does the Colab prompt slot contain?", a: "Only the topic. Question count and difficulty are fixed at 3 and Intermediate until the backend fills them." },
      { q: "What does JSON response mode set?", a: "response_mime_type to application/json, so the model should return JSON only." },
      { q: "When does the notebook print Good job! Keep studying.?", a: "When the score is above 0 and below the total." },
      { q: "What are the four input checks?", a: "Topic not empty, topic at most 200 characters, question count from 1 to 10, and difficulty Easy, Intermediate, or Hard." },
      { q: "What does current_step store?", a: "The page name: setup, quiz, or results. Session state keeps it across a Streamlit rerun." }
    ]
  }
};
