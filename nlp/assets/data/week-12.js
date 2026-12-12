window.NOTES = window.NOTES || { weeks: {} };
window.NOTES.weeks["week-12"] = {
  week: 12,
  title: "Natural Language Generation with Large Language Models",
  module: "Applications and LLMs",
  overview: "This week asks how a large language model writes text from a prompt, and how you control that text. You set top-k, top-p, and a temperature range, and you write the prompt. You also score the text with n-gram metrics or with a second model.",
  bigIdea: "The prompt and the sampling settings decide the text, because the model writes a likely next token.",
  detailed: {
    sections: [
      {
        id: "w12-nlg",
        conceptIds: ["c.nlg", "c.traditional-nlg", "c.llm", "c.autoregressive-generation", "c.probabilistic-generation", "c.decoder-only-model", "c.next-token-prediction", "c.pretraining"],
        heading: "Generation is the next token",
        body: {
          what: "Natural language generation writes human-readable text from a prompt, such as a summary, an expansion, a paraphrase, or an explanation. A large language model is large in its parameter count, its training text, and the length of the sequences it scores.",
          why: "A <a href=\"#c.decoder-only-model\">decoder-only model</a> already writes the next token from earlier tokens. That objective is generation, so these models dominate natural language generation.",
          how: [
            "Use the next-token score from the earlier week. This week appends the chosen token to the context.",
            "That loop is autoregressive generation.",
            "Probabilistic generation picks a higher-probability token. It does not look up an answer.",
            "If the training text says the US president is Bill Clinton, the next token follows that text.",
            "Week 9 <a href=\"#c.pretraining\">pretraining</a> hides a token and uses both sides. This week, pretraining predicts the next token on huge text and uses no task labels.",
            "Traditional NLG used hand rules for one domain. A new prompt on one pretrained model replaces a new rule set."
          ]
        },
        example: {
          title: "Two contexts and the next token",
          given: "The model continues the text you already gave it.",
          steps: [
            "Context: I love Natural language processing. NLP is very. A likely next token is powerful.",
            "Context: The cat sat on the. Likely tokens include mat, table, and floor.",
            "Token 1 comes from the context. Token 2 comes from the context plus token 1."
          ],
          result: "Fluent text can still be wrong. The model is a next-word engine."
        },
        visual: {
          widget: "steps",
          title: "Each new token joins the context",
          caption: "Autoregressive generation from the lecture on decoder-only models.",
          alt: "The model reads the context, samples one token, appends that token, and repeats.",
          conceptIds: ["c.autoregressive-generation", "c.next-token-prediction"],
          params: {
            itemsLabel: "Context",
            steps: [
              { label: "Read the context", detail: "Start from the prompt tokens only.", items: ["The", "cat", "sat", "on", "the"], role: "data" },
              { label: "Score the next token", detail: "Use the next-token score from the earlier week.", role: "model" },
              { label: "Append the token", detail: "Add the chosen token to the context.", items: ["mat"], role: "primary" },
              { label: "Repeat", detail: "The next score sees the new token too.", role: "good" }
            ]
          }
        },
        pitfalls: [
          "Instructor stress: an LLM is a next-word engine. Fluent text can be wrong.",
          "Do not say the model retrieved the answer. It sampled a likely token.",
          "LLM pretraining predicts the next token on huge text. Do not answer that question with the masked-token task.",
          "An <a href=\"#c.rnn\">recurrent neural network</a> does not keep the span that a large language model keeps."
        ]
      },
      {
        id: "w12-turns",
        conceptIds: ["c.single-turn", "c.multi-turn", "c.knowledge-cutoff"],
        heading: "Single-turn text has no memory",
        body: {
          what: "Single-turn generation is one prompt and one response. The course scope is that case. Multi-turn generation keeps earlier turns in the context.",
          why: "A follow-up pronoun has nothing to point at when the earlier turn is gone. A knowledge cutoff is the date after which the training text has no facts.",
          how: [
            "Ask one self-contained question when you use single-turn generation.",
            "Do not expect the second call to remember the first call.",
            "Use multi-turn only when the product keeps the earlier turns.",
            "Check a fact that sits after the cutoff. The training text can omit it."
          ]
        },
        example: {
          title: "A pronoun with no earlier turn",
          given: "First prompt: Who is the president of the USA? Second prompt, sent alone: What is his age?",
          steps: [
            "The second prompt has no person for his to point at.",
            "A Playground follow-up that keeps the chat can resolve the pronoun.",
            "That Playground answer named Joe Biden, the 46th president, in office from 20 January 2021, age 81, born 20 November 1942.",
            "The video says the president at lesson time was Donald Trump."
          ],
          result: "The gap is the knowledge cutoff, not a failure of grammar."
        },
        pitfalls: [
          "Instructor stress: this course focuses on single-turn generation.",
          "A second prompt does not inherit the first prompt unless the app sends the earlier turn."
        ]
      },
      {
        id: "w12-sampling",
        conceptIds: ["c.top-k-sampling", "c.top-p-sampling", "c.decoding-guidelines", "c.temperature"],
        heading: "Temperature, top-k, and top-p together",
        body: {
          what: "Top-k sampling keeps the k most probable tokens. Top-p sampling, also called nucleus sampling, keeps the smallest set whose probabilities sum to at least p.",
          why: "Top-k sets a fixed count. Top-p sets a probability mass, so the count can change. <a href=\"#c.temperature\">Temperature</a> only changes how peaked that distribution is.",
          how: [
            "Use a temperature from about 0.0 to 0.3 for code, extraction, and factual answers.",
            "Use about 0.7 to 1 for brainstorming, poetry, and other creative text.",
            "Stay inside 0 to 1. Some models accept 0 to 2, and a value above 1 can be nonsense.",
            "Set k to 1 for greedy decoding. A small k is conservative. A large k, such as 50, is more varied and more risky.",
            "Prefer top-p when you want the set size to follow the distribution. A moderate p is a safe start.",
            "There is no best triple for every task. Low temperature for facts, higher temperature for creative text, and top-p as the usual cutoff."
          ]
        },
        formula: [
          {
            label: "Top-p cutoff",
            latex: "\\sum_{i=1}^{m} P(t_i) \\ge p",
            where: [
              "\\(t_i\\): the next token, in probability order",
              "\\(m\\): the smallest count whose probabilities reach \\(p\\)",
              "\\(p\\): the nucleus cutoff"
            ]
          }
        ],
        example: {
          title: "A cutoff on the cat sentence",
          given: "The context is The cat sat on the. The heights below are illustrative.",
          steps: [
            "Suppose mat is 0.40, table is 0.25, floor is 0.15, desk is 0.12, and tree is 0.08.",
            "Top-k of 2 keeps mat and table.",
            "Top-p of 0.7 needs a third token, because 0.40 + 0.25 = 0.65, which is still below 0.7.",
            "mat, table, and floor sum to 0.80, so those three stay."
          ],
          result: "The Playground demo used temperature 0.65, and the shown default temperature is 1. One Playground Top P was 0.95. The OpenAI demo used Top P 0.9."
        },
        visual: {
          widget: "bar",
          title: "Top-p of 0.7 keeps the first three tokens",
          caption: "Bar heights are illustrative, not from the video. They show a top-p cutoff of 0.7.",
          alt: "mat, table, and floor sum to 0.80, so they stay inside top-p of 0.7. desk and tree fall outside.",
          conceptIds: ["c.top-p-sampling", "c.top-k-sampling"],
          params: {
            categories: ["mat", "table", "floor", "desk", "tree"],
            values: [0.40, 0.25, 0.15, 0.12, 0.08],
            highlight: ["mat", "table", "floor"],
            format: "num",
            digits: 2,
            xLabel: "Probability",
            role: "primary"
          }
        },
        pitfalls: [
          "The video says a set that sums to 0.65 is not available when p is 0.5. If three tokens sum to 0.45, add the fourth. Those four tokens stay, then stop.",
          "Temperature above 1 can produce nonsense. Stay from 0 to 1 unless you have a reason to leave that range.",
          "k = 1 is greedy decoding. It is still top-k sampling.",
          "Instructor stress: there is no best setting for every task. Hallucination is not a temperature value."
        ]
      },
      {
        id: "w12-prompts",
        conceptIds: ["c.prompt", "c.prompt-engineering", "c.prompt-components", "c.prompt-template", "c.prompt-guidelines"],
        heading: "A prompt describes the behavior",
        body: {
          what: "A prompt is the input that starts generation. Prompt engineering is the design of that input. You describe the behavior. You do not code it.",
          why: "A weak prompt produces a weak answer. The instructor repeats that a bad input gives a bad output, for generation and for a later judge.",
          how: [
            "Write the prompt components in order: a role, the input, and the output expectation. Examples are optional.",
            "State the audience in the role when the reader is not an expert.",
            "State the format, the length, and the tone in the output expectation.",
            "Be explicit. Set the format. Add constraints. Test the prompt and change it.",
            "Store a prompt template when the same instructions wrap a new slot, such as a topic."
          ]
        },
        example: {
          title: "A physics prompt template",
          given: "The lecture template fills a role, a task, and an output rule.",
          steps: [
            "Role: You are a Physics teacher conducting a class for 3rd grade.",
            "Task: Explain the top 3 concepts of Quantum Physics.",
            "Output: Use analogies, tie each concept back to its analogy, and use simple language and a friendly tone.",
            "A shorter output rule is Respond in 3 bullet points, or Limit your response to 100 words."
          ],
          result: "There is no single correct prompt. Prompting is an experiment."
        },
        visual: {
          widget: "steps",
          title: "Role, input, and output come before examples",
          caption: "The prompt components from the prompt-engineering lecture.",
          alt: "A prompt sets a role, gives the input, states the output, and can add examples.",
          conceptIds: ["c.prompt-components", "c.prompt-template"],
          params: {
            itemsLabel: "Piece",
            steps: [
              { label: "Set the role", detail: "Say who answers, and for whom.", items: ["Physics teacher", "3rd grade"], role: "primary" },
              { label: "Give the input", detail: "State the task or the source text.", role: "data" },
              { label: "Set the output", detail: "State format, length, and tone.", role: "good" },
              { label: "Add examples", detail: "Optional. Use them when the format must match.", role: "context" }
            ]
          }
        },
        pitfalls: [
          "Instructor stress: a bad prompt gives a bad answer.",
          "Do not leave the format vague. Say the number of bullets, the length, or the tone.",
          "A prompt template has slots. Do not hard-code the part that should change."
        ]
      },
      {
        id: "w12-shots",
        conceptIds: ["c.zero-shot-prompting", "c.one-shot-prompting", "c.few-shot-prompting"],
        heading: "Zero-shot, one-shot, and few-shot",
        body: {
          what: "A shot is an example inside the prompt. Zero-shot prompting gives the task and no example. One-shot prompting gives one example. Few-shot prompting gives several.",
          why: "Examples show the format you want. They cost tokens, and they do not guarantee a correct answer.",
          how: [
            "Start with zero-shot when the task is clear and the format can vary.",
            "Add one example when the label or the layout must match a pattern.",
            "Add a few examples when production traffic needs a stable format.",
            "Include a negative case and a neutral case when the labels are not only positive."
          ]
        },
        example: {
          title: "Sentiment shots",
          given: "The task line is: The food at the new restaurant was delicious, but the service was terribly slow.",
          steps: [
            "Zero-shot asks only: Explain the concept of overfitting in machine learning.",
            "One-shot shows The movie was absolutely fantastic! and the label Positive, then asks for the task line.",
            "Few-shot adds a negative line, I waited for three hours and nobody ever called me back, and a neutral line, The package arrived on Tuesday as scheduled."
          ],
          result: "Few-shot is common in production. It still does not prove the label is correct."
        },
        pitfalls: [
          "Few-shot costs more tokens. It does not guarantee a correct answer.",
          "Zero-shot can change the format from call to call. Add an output rule when the format matters."
        ]
      },
      {
        id: "w12-clients",
        conceptIds: ["c.api-key", "c.colab-secrets", "c.gemini-client", "c.google-ai-studio", "c.system-instruction"],
        heading: "Store the key and call Gemini",
        body: {
          what: "An API key is the secret that authorizes a call. Store it in Colab secrets or in a local .env file. Do not paste it into shared source.",
          why: "A missing key stops the call before the model runs. The next section shows the OpenAI field and the Groq field.",
          how: [
            "In Colab, open Secrets, turn notebook access on, and call userdata.get('GEMINI_API_KEY'). The local pattern in the next week is a .env file.",
            "A missing Gemini key raises No API key was provided. A missing OpenAI key raises The api_key client option must be set.",
            "OpenAI error 429 means the account has no credits. The instructor added 10 dollars. Gemini has some free use.",
            "Read response.text for Gemini. The lab model is gemini-2.5-flash-lite.",
            "Set a system instruction when every reply must follow a standing rule, such as Always respond in a poem.",
            "Model names change. A new key can need a newer Flash model. Update the call when a model is retired."
          ]
        },
        example: {
          title: "What each notebook prints",
          given: "The shared prompt is Explain how AI works in a few words.",
          steps: [
            "Gemini returns AI learns from data to make predictions or decisions.",
            "OpenAI, on a bedtime prompt, returns a story about a unicorn named Luna in a moonlit meadow.",
            "Groq returns a short answer about algorithms, often neural networks. One lab usage line is 79 prompt tokens, 101 completion tokens, and 180 total tokens.",
            "A Google AI Studio joke under the poem rule still has to be a poem. The joke says scientists do not trust atoms, because the atoms make up everything."
          ],
          result: "The text field is the part you print. The rest of the response object is usage, not a new method."
        },
        code: {
          lang: "python",
          caption: "Gemini call from the live-session lab. The text field is response.text.",
          source: `client = genai.Client(api_key=GEMINI_API_KEY)
response = client.models.generate_content(
    model="gemini-2.5-flash-lite",
    contents="Explain how AI works in a few words")
print(response.text)`
        },
        table: {
          headers: ["Client", "Import and text field"],
          rows: [
            ["Gemini", "google genai, response.text"],
            ["OpenAI", "responses.create, response.output_text"],
            ["Groq", "from groq import Groq, message.content"]
          ]
        },
        pitfalls: [
          "The lecture says Grok. The notebook imports Groq.",
          "The notebook reads response.text for Gemini and response.output_text for OpenAI. The spoken names differ.",
          "Error 429 means the account has no credits. It does not mean the prompt is wrong.",
          "Instructor stress: model names change. Copy the field and the model the notebook actually uses, and use a model the key can call."
        ]
      },
      {
        id: "w12-other-clients",
        conceptIds: ["c.openai-client", "c.groq-client", "c.max-tokens"],
        heading: "OpenAI and Groq use different fields",
        body: {
          what: "The OpenAI client calls responses.create and reads response.output_text. The Groq client calls chat.completions.create and reads choices[0].message.content.",
          why: "The three labs do the same job. The text field and the model argument are the parts that change.",
          how: [
            "Pass model gpt-5.4 and the bedtime prompt to responses.create.",
            "Pass model openai/gpt-oss-120b and a user message to the Groq call.",
            "The OpenAI demo caps the output at 2048 tokens. That cap is max tokens.",
            "Import Groq with from groq import Groq. The lecture says Grok for this notebook."
          ]
        },
        code: {
          lang: "python",
          caption: "OpenAI and Groq calls from the live-session lab.",
          source: `from openai import OpenAI
from groq import Groq
client = OpenAI(api_key=OPENAI_API_KEY)
response = client.responses.create(
    model="gpt-5.4",
    input="Write a one-sentence bedtime story about a unicorn.")
print(response.output_text)
client = Groq(api_key=GROQ_API_KEY)
chat_completion = client.chat.completions.create(
    messages=[{"role": "user", "content": "Explain how AI works in a few words"}],
    model="openai/gpt-oss-120b")
print(chat_completion.choices[0].message.content)`
        },
        pitfalls: [
          "The Groq text field is choices[0].message.content. It is not response.text.",
          "A retired model name returns an access error. Change the model and run the call again."
        ]
      },
      {
        id: "w12-eval",
        conceptIds: ["c.bleu", "c.rouge", "c.meteor", "c.llm-as-judge", "c.hallucination", "c.faithfulness", "c.relevance", "c.coherence", "c.toxicity"],
        heading: "Score the text, then judge it",
        body: {
          what: "BLEU is precision on n-grams against a human reference. ROUGE is recall on those n-grams, often for a summary. METEOR also matches stems and WordNet synonyms. An LLM as a judge is a second model that scores an answer with a rubric.",
          why: "N-gram scores need a reference and miss a good paraphrase. A judge can read the source, but the judge prompt is the real control, and a judge can also be biased.",
          how: [
            "Link BLEU to <a href=\"#c.precision\">precision</a> and ROUGE to <a href=\"#c.recall\">recall</a>. An <a href=\"#c.n-gram\">n-gram</a> is the unit. METEOR uses <a href=\"#c.stemming\">stemming</a>, so running and runs can match.",
            "Prefer a judge when you have no single reference. For a 0 to 5 rubric, define every score.",
            "For a retrieval answer, pass the query, the response, and the source documents.",
            "For hallucination alone, the response and the source can be enough.",
            "Call the output a hallucination when the content is not in the source or the training data.",
            "Faithfulness, also called groundedness, falls as hallucination rises. Google Search grounding is the product control.",
            "Relevance asks whether the answer addresses the query. Coherence asks whether the order is logical.",
            "Toxicity covers unsafe text, private data, and unequal treatment that the prompt did not ask for."
          ]
        },
        example: {
          title: "A picture the prompt did not request",
          given: "The user asks for a left hand. The model draws a right hand, twice.",
          steps: [
            "The right hand is not in the request, so the image is a hallucination.",
            "A summary of an article that does not exist is the same failure.",
            "An image that shows one gender, one language, and one campus, when the prompt named none of them, is a bias from the training data."
          ],
          result: "If the user asks for three items, coherence means you cover them in that order."
        },
        pitfalls: [
          "Instructor stress: define each score on a small scale, such as 0 to 5. A vague 0 to 10 scale is a weak choice.",
          "Hallucination is not temperature. It means the content is not in the source.",
          "A judge can be biased. Test more than one judge after you pick a strong model.",
          "Instructor stress: the exam is fundamentals, not syntax. Pseudocode is enough when the steps are right."
        ]
      }
    ]
  },
  quick: {
    keyIdeas: [
      "Natural language generation writes text from a prompt. Autoregressive generation appends each new token. Probabilistic generation picks a likely token. It does not retrieve an answer. LLM pretraining predicts the next token on huge text. It is not the masked-token task.",
      "Single-turn generation sends one prompt and keeps no memory. A follow-up pronoun fails unless the app sends the earlier turn.",
      "Top-k sampling keeps the k highest tokens. k = 1 is greedy decoding. Top-p sampling keeps tokens until the cumulative probability reaches p. Do not drop the token that pushes the sum past p. Temperature is the spread of that distribution. Use a low value for facts and a higher value for creative text.",
      "A prompt is the input. Prompt engineering designs it. Prompt components are the role, the input, and the output expectation. A prompt template wraps a slot, such as a topic.",
      "Zero-shot prompting gives no example. Few-shot prompting gives several. Few-shot costs more tokens and does not guarantee a correct answer.",
      "An API key is a secret. Gemini reads response.text. OpenAI reads response.output_text. The notebook imports Groq.",
      "BLEU, ROUGE, and METEOR compare n-grams with a reference. An LLM as a judge scores with a rubric. Hallucination is content missing from the source. Faithfulness falls as hallucination rises."
    ],
    formulas: [
      { label: "Top-p cutoff", latex: "\\sum_{i=1}^{m} P(t_i) \\ge p" }
    ],
    traps: [
      "Top-p keeps tokens until the sum reaches p. If three tokens sum to 0.45 and p is 0.5, add the next token. Do not drop it because the new sum is 0.65.",
      "Temperature above 1 can be nonsense. Stay from 0 to 1. Hallucination is not a temperature setting.",
      "The notebook imports Groq, not the spoken name Grok. Gemini text is response.text. OpenAI text is response.output_text.",
      "A second single-turn prompt does not remember the first prompt.",
      "A judge with a vague 0 to 10 scale is a weak choice. Define each score, for example on 0 to 5."
    ],
    recall: [
      { q: "Why do decoder-only models dominate generation?", a: "They are trained to write the next token from earlier tokens, which is the generation task." },
      { q: "What is the difference between top-k and top-p?", a: "Top-k keeps a fixed count. Top-p keeps the smallest set whose probabilities reach p, so the count can change." },
      { q: "What are the three prompt components?", a: "The role, the input, and the output expectation. Examples are optional." },
      { q: "Which field holds the Gemini text in the notebook?", a: "response.text. The OpenAI field is response.output_text. The Groq field is message.content." },
      { q: "What is a hallucination?", a: "Content that is not in the source or the training data. It is not a temperature value. Faithfulness falls when hallucination rises." }
    ]
  }
};
