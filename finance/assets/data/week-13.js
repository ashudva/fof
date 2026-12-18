// Week 13 notes, schema v2. Source: _work/v2-spec/week-13.mjs. Built by scripts/finance-v2-convert.mjs from _work/v1/week-13.js. Edit the spec, not this file.
window.FIN_NOTES = window.FIN_NOTES || { weeks: {} };
window.FIN_NOTES.weeks["week-13"] = {
  "week": 13,
  "title": "Data Science and Financial Modelling Applications and Cases (Derivatives)",
  "module": "Data science and financial modelling",
  "overview": "A derivatives position can be right in the morning and wrong by lunch. This week asks how a desk keeps an option or futures position under control. Payoffs bend, volatility changes, and margin calls arrive in cash every evening. Decision trees, volatility forecasts, Monte Carlo simulation, and reinforcement learning each upgrade one part of the Weeks 9 and 10 toolkit.",
  "bigIdeas": [
    {
      "text": "A derivative hedge cannot be set once and ignored. Beta, volatility, and margin needs all change, so the desk must watch the position every day.",
      "sections": [
        "w13-meera-hedge",
        "w13-dynamic-hedge",
        "w13-margin-ledger",
        "w13-leverage"
      ]
    },
    {
      "text": "Option payoffs bend at the strike, so models must follow bends. Trees and forests learn rules from data, and simulation prices what has no formula.",
      "sections": [
        "w13-nonlinear",
        "w13-decision-tree",
        "w13-random-forest",
        "w13-monte-carlo"
      ]
    },
    {
      "text": "Volatility is the hidden input of every option price. It clusters, it hides in prices as implied volatility, it forms a smile, and it can crush.",
      "sections": [
        "w13-vol-clustering",
        "w13-implied-vol",
        "w13-smile",
        "w13-vol-crush"
      ]
    },
    {
      "text": "Trust a model only as far as its assumptions go. Report how bad as well as how often, and set hard limits and a manual stop.",
      "sections": [
        "w13-stress",
        "w13-tail-loss",
        "w13-rl",
        "w13-limits"
      ]
    }
  ],
  "storyline": [
    {
      "section": "w13-meera-hedge",
      "text": "Meera's hedge was right on day one and wrong a month later, because beta drifted. A desk needs models that watch the position. The first problem is the payoff shape."
    },
    {
      "section": "w13-nonlinear",
      "text": "An option payoff has a kink, and a straight line fits it badly. Trees and forests learn rules that follow bends. They can also forecast volatility, which comes next."
    },
    {
      "section": "w13-vol-clustering",
      "text": "Every option price also hides a volatility forecast. Volatility clusters, so a daily forecast beats a fixed number. Simulation needs such a forecast for each day of a path."
    },
    {
      "section": "w13-monte-carlo",
      "text": "Simulation prices a position that has no formula. A stress test then asks what the desk loses in the scenarios that it fears, and how much margin cash it needs."
    },
    {
      "section": "w13-margin-ledger",
      "text": "Losses arrive in cash every evening. Leverage magnifies them, so the desk must plan margin cash in advance. A stale hedge makes the cash call worse."
    },
    {
      "section": "w13-dynamic-hedge",
      "text": "A hedge that refreshes beta every day closes the gap, and the Greeks show how each option moves. Each hedge trade costs money, so the next question is how to trade a large order."
    },
    {
      "section": "w13-execution",
      "text": "Selling a large order is a plan of many decisions. Reinforcement learning learns such a plan, but only inside its simulator, so the simulator sets its limits."
    },
    {
      "section": "w13-limits",
      "text": "So set hard limits and a manual stop. Instructor stress: the exam will not ask about the machine learning topics of Weeks 11 to 13. Study Weeks 5 to 10 first, then Weeks 1 to 4."
    }
  ],
  "detailed": {
    "sections": [
      {
        "id": "w13-meera-hedge",
        "conceptIds": [
          "c.ex-meera-hedge-stopped-working"
        ],
        "heading": "Meera's hedge stopped working because nobody watched it",
        "takeaway": "A hedge is correct only on the day you set it. When its inputs drift, it leaks, so the desk must watch it daily.",
        "builds": {
          "id": "c.hedge-ratio",
          "text": "This case reuses Meera's Week 10 fund hedge and the beta-adjusted hedge ratio."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Meera's Week 10 hedge was correct on day one. Three weeks later, a 4% market fall let Rs 7 lakh pass through it. Beta, the fund's move for each market move, drifted from 1.2, and nobody watched it."
          },
          {
            "type": "example",
            "title": "Day one against the fourth Monday",
            "given": "Fund Rs 5 crore, beta 1.2. One Nifty 50 futures contract is about Rs 6 lakh. Market falls 4% on the fourth Monday.",
            "steps": [
              "Hedge value = Rs 5 crore × 1.2 = Rs 6 crore.",
              "Contracts = Rs 6 crore / Rs 6 lakh = 100 contracts short.",
              "If beta stays 1.2: stocks lose 0.04 × Rs 6 crore = Rs 24 lakh. Futures gain 100 × Rs 6 lakh × 0.04 = Rs 24 lakh. Net zero.",
              "Video, fourth Monday: stocks lose Rs 28 lakh. Futures gain Rs 21 lakh. Rs 7 lakh is unhedged.",
              "Rs 28 lakh / (Rs 5 crore × 0.04) = 28 / 20 = 1.4. The beta drifted from 1.2 to 1.4.",
              "Split the Rs 7 lakh leak: Rs 28 lakh - Rs 24 lakh = Rs 4 lakh from beta. Rs 24 lakh - Rs 21 lakh = Rs 3 lakh from the basis."
            ],
            "result": "The hedge formula did not fail. The input beta became stale."
          },
          {
            "type": "list",
            "label": "Meera's desk today, and what this week upgrades",
            "items": [
              "Hedge ratio: recalculated once a month from a 5-year beta.",
              "Volatility: a number typed into a spreadsheet.",
              "Risk and margin: one overnight figure, set by the broker."
            ]
          },
          {
            "type": "visual",
            "widget": "table",
            "title": "Week 13 upgrades the Weeks 9 and 10 derivatives toolkit with Weeks 11 and 12 data science",
            "caption": "The bridge from earlier weeks. The data science tools come from Weeks 11 and 12: rolling beta, overfitting checks, and the confusion matrix.",
            "conceptIds": [
              "c.ex-meera-hedge-stopped-working",
              "c.dynamic-hedge-ratio",
              "c.monte-carlo-simulation",
              "c.decision-tree"
            ],
            "alt": "A table of three upgrades. The Week 9 payoff kink leads to trees and volatility forecasts. The Week 10 futures price leads to Monte Carlo and stress tests. The Week 10 hedge ratio leads to a hedge that watches itself.",
            "headers": [
              "Earlier idea",
              "Week 13 upgrade"
            ],
            "rows": [
              [
                "Week 9: payoff kink",
                "Trees and volatility forecasts"
              ],
              [
                "Week 10: futures price",
                "Monte Carlo and stress tests"
              ],
              [
                "Week 10: hedge ratio",
                "Hedge that watches itself"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "You can hedge only an asset that you already hold.",
              "A hedge is not free."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Both futures gains are correct under their own assumptions. Rs 24 lakh assumes that the futures price falls the full 4%, so the leak is Rs 4 lakh from beta alone. The video's Rs 21 lakh includes the narrower basis that the video names. The futures fell only 21 / 600 = 3.5%. This adds Rs 3 lakh to the leak.",
              "The case uses Rs 6 lakh per contract: the Week 10 illustrative lot of 25 units at index 24,000. This is a simplification of the case. Week 10 gives a recent NSE target near Rs 15 lakh for one Nifty 50 futures contract. The hedge formula is the same: Rs 6 crore / Rs 15 lakh = 40 contracts."
            ]
          }
        ],
        "background": "Derivatives move faster than any earlier market in the course. Week 11 equity decisions were reviewed monthly and Week 12 bond values nightly. A derivatives position needs attention every hour. Three things changed in three weeks. The beta moved. The market mood turned nervous. The futures contract came closer to expiry, so the basis narrowed. The transcript heading reads \"The Morning Market Mirage Stopped Working\". The lesson title is \"The Morning Meera's Hedge Stopped Working\"."
      },
      {
        "id": "w13-nonlinear",
        "conceptIds": [
          "c.payoff-nonlinearity"
        ],
        "heading": "Option payoffs have a kink, and a straight line fits a kink badly",
        "takeaway": "An option payoff is flat below the strike and bends at the strike. A straight regression line fits that shape badly.",
        "builds": {
          "id": "c.linear-regression",
          "text": "A straight regression line is the Week 11 tool that fails here."
        },
        "blocks": [
          {
            "type": "visual",
            "widget": "optionPayoff",
            "title": "The call payoff is flat below the strike and bends sharply at Rs 270",
            "caption": "Rahul's long Zomato call per share. Move the strike to see where the kink sits.",
            "conceptIds": [
              "c.payoff-nonlinearity",
              "c.payoff-diagram",
              "c.long-call"
            ],
            "alt": "A hockey-stick line. Below Rs 270 the profit is flat at minus Rs 12 per share. Above Rs 270 it rises one for one and crosses zero at Rs 282.",
            "params": {
              "legs": [
                {
                  "type": "call",
                  "side": "long",
                  "K": 270,
                  "premium": 12,
                  "qty": 1
                }
              ],
              "range": [
                220,
                330
              ],
              "control": {
                "leg": 0,
                "field": "K",
                "label": "Strike price K",
                "min": 240,
                "max": 300,
                "step": 5
              }
            }
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Straddles (V-shape), strangles (flat bottom), and covered calls (ceiling) all have corners. A straight line fits worst near the strike, the region that matters most to an options trader. Derivatives need models that follow bends: trees, forests, and simulation."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Long call profit at expiry (Week 9)",
                "latex": "\\text{Profit} = \\max(S_T - K,\\ 0) - \\text{premium}",
                "where": [
                  "\\(S_T\\): share price at expiry",
                  "\\(K\\): strike price"
                ]
              }
            ]
          },
          {
            "type": "example",
            "title": "Rahul's Zomato call",
            "given": "Strike Rs 270, premium Rs 12 per share, lot 1,000 shares.",
            "steps": [
              "Below Rs 270: Rahul lets the option expire. Loss = Rs 12 × 1,000 = Rs 12,000.",
              "At Rs 282: profit = 282 - 270 - 12 = 0. This is the break-even.",
              "At Rs 320: profit = (320 - 270 - 12) × 1,000 = Rs 38,000."
            ],
            "result": "The line is flat, then bends at Rs 270. One straight line cannot follow both parts."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "A payoff diagram assumes that you stand on the expiry day, with no time value left.",
              "A long futures payoff is a straight line with no kink. No premium is paid.",
              "The exam will not ask you to draw graphs."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The volatility video says Rahul's premium is Rs 12. The case video says Rs 12,000. Both are correct: Rs 12 per share on a 1,000-share lot (Week 9).",
              "The kink is the nature of a derivative, not a small error to ignore."
            ]
          }
        ]
      },
      {
        "id": "w13-decision-tree",
        "conceptIds": [
          "c.decision-tree",
          "c.india-vix",
          "c.feature-interaction"
        ],
        "heading": "A decision tree learns yes-or-no rules from data",
        "takeaway": "A decision tree asks a chain of yes-or-no questions that the machine picks from data. Each path ends in a forecast.",
        "blocks": [
          {
            "type": "visual",
            "widget": "table",
            "title": "Each branch of the tree applies its own rule to tomorrow's volatility",
            "caption": "The tree from the lesson, one row for each leaf. The leaves after the first branch are illustrative labels.",
            "conceptIds": [
              "c.decision-tree",
              "c.india-vix",
              "c.feature-interaction"
            ],
            "alt": "The first question asks if India VIX is above 18. If yes, the tree asks about an event within 5 days, and a yes gives a high-volatility forecast. If no, it asks if the Nifty 50 moved more than 1.5% in 3 days.",
            "headers": [
              "India VIX above 18?",
              "Second question",
              "Answer",
              "Forecast"
            ],
            "rows": [
              [
                "Yes",
                "Event within 5 days?",
                "Yes",
                "High: enlarge hedge"
              ],
              [
                "Yes",
                "Event within 5 days?",
                "No",
                "Elevated"
              ],
              [
                "No",
                "Nifty 50 moved over 1.5% in 3 days?",
                "Yes",
                "Unstable"
              ],
              [
                "No",
                "Nifty 50 moved over 1.5% in 3 days?",
                "No",
                "Calm"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Three terms",
            "items": [
              "<b>Decision tree:</b> a flowchart of yes or no questions. The machine keeps the questions that best separate calm days from volatile days.",
              "<b>India VIX:</b> the NSE measure of expected volatility over the next 30 days, from Nifty 50 option prices.",
              "<b>Feature interaction:</b> one factor matters only when another condition is also true. Simple regression ignores this."
            ]
          },
          {
            "type": "example",
            "title": "Tomorrow's volatility, read top to bottom",
            "given": "India VIX is 20. The union budget is in 3 days.",
            "steps": [
              "Is India VIX above 18? Yes.",
              "Is a scheduled event within 5 days? Yes.",
              "Leaf: forecast high volatility. The desk can enlarge its hedge."
            ],
            "result": "Forecast: high volatility. If India VIX were not above 18, the tree would ask if the Nifty 50 moved more than 1.5% in the last 3 days."
          },
          {
            "type": "list",
            "label": "Strength and weakness",
            "items": [
              "A committee can print a tree and trace each forecast.",
              "Too many branches memorise chance events. This is overfitting."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Nobody wrote the questions by hand. What looks like a trader's rulebook was learned from data.",
              "A quiet market that moved sharply in the last 3 days can be less stable than a market that stayed still. The tree can learn this. One straight line cannot."
            ]
          }
        ],
        "background": "The desk asks every morning how volatile tomorrow will be. The question is about size, not direction. Volatility is conditional: it behaves one way in a quiet market and another way 3 days before the budget. Trees answer the Week 11 limits of regression assumptions and carry the Week 11 overfitting risk."
      },
      {
        "id": "w13-random-forest",
        "conceptIds": [
          "c.random-forest",
          "c.gradient-boosting"
        ],
        "heading": "Many trees averaged are steadier than one deep tree",
        "takeaway": "A random forest averages many trees, each trained on a random sample. Their errors partly cancel, so the forecast is smoother.",
        "builds": {
          "id": "c.diversification",
          "text": "A forest is the Week 5 idea of diversification applied to models: unreliable parts with imperfectly related errors combine into a stable whole."
        },
        "blocks": [
          {
            "type": "compare",
            "label": "Forest against boosting",
            "headers": [
              "",
              "Random forest",
              "Gradient boosting"
            ],
            "rows": [
              [
                "How trees are built",
                "Independently, on random samples",
                "In sequence, each fixes earlier errors"
              ],
              [
                "How predictions combine",
                "Average of all trees",
                "Sum of step-by-step corrections"
              ],
              [
                "Finance analogy",
                "A diversified portfolio of models",
                "A learner that studies its own mistakes"
              ]
            ]
          },
          {
            "type": "list",
            "label": "How a forest works",
            "items": [
              "Train each tree on a random part of the history.",
              "Average the predictions of all trees.",
              "No single tree becomes more accurate. The errors cancel because they are not perfectly related."
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "<b>Gradient boosting</b> builds trees one after another. Each new tree corrects the mistakes of the earlier trees. Extreme gradient boosting (XGBoost) is a refined version."
          },
          {
            "type": "example",
            "title": "One tree against 60 trees",
            "steps": [
              "One deep tree follows every historical point. Its predictions jump up and down.",
              "60 trees, each trained on a random sample, give 60 predictions.",
              "The average of the 60 follows the underlying pattern."
            ],
            "result": "The forest is smoother, but no individual tree improved."
          },
          {
            "type": "mistakes",
            "items": [
              "Boosting is not averaging. Each boosted tree depends on the trees before it."
            ]
          }
        ]
      },
      {
        "id": "w13-feature-importance",
        "conceptIds": [
          "c.feature-importance"
        ],
        "heading": "Feature importance shows whether a model learned sense or luck",
        "takeaway": "Feature importance ranks the inputs by how much they drive a model's predictions. A meaningless input at the top warns of a coincidence.",
        "builds": {
          "id": "c.model-explainability",
          "text": "This is the Week 12 call for model explainability, applied to trees."
        },
        "blocks": [
          {
            "type": "visual",
            "widget": "bar",
            "title": "A sensible volatility model ranks India VIX and the event calendar first",
            "caption": "Illustrative importances that sum to 1. If the day of the month were at the top, the model would need a second look.",
            "conceptIds": [
              "c.feature-importance",
              "c.india-vix",
              "c.random-forest"
            ],
            "alt": "Horizontal bars: India VIX 0.34, event within 5 days 0.24, Nifty 50 move last week 0.20, trading volume 0.14, day of the month 0.08.",
            "params": {
              "categories": [
                "India VIX today",
                "Event within 5 days",
                "Nifty 50 move last week",
                "Trading volume",
                "Day of the month"
              ],
              "values": [
                0.34,
                0.24,
                0.2,
                0.14,
                0.08
              ],
              "role": "risk",
              "highlight": "India VIX today",
              "format": "num",
              "digits": 2,
              "horizontal": true,
              "xLabel": "Feature importance (share of total)"
            }
          },
          {
            "type": "list",
            "label": "How to read the ranking",
            "items": [
              "Reasonable: current India VIX, the event calendar, and last week's market move come first.",
              "Warning sign: the day of the month comes first. It is a historical pattern that is unlikely to be a real financial relationship.",
              "Random forests and boosting models report it."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Feature importance is not proof that a model is correct. It only flags a model that learned a meaningless pattern."
            ]
          }
        ]
      },
      {
        "id": "w13-regime",
        "conceptIds": [
          "c.market-regime-classification",
          "c.ex-high-vol-forecast-actions"
        ],
        "heading": "A volatility forecast matters only if the desk acts on it",
        "takeaway": "A model can label each day as calm, trending, or stressed. The most dangerous error is to call a stressed day calm.",
        "builds": {
          "id": "c.confusion-matrix",
          "text": "Regime labels are a classification problem that the Week 12 confusion matrix checks, and the response is the Week 10 futures-versus-options choice."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Trees and forests can also forecast volatility, estimate the price impact of a large order, and flag days when a hedge is likely to fail. Do not stop at overall accuracy. Read the confusion matrix."
          },
          {
            "type": "example",
            "title": "90% accuracy that protects nobody",
            "given": "250 trading days: 225 calm and 25 stormy. The model calls every day calm.",
            "steps": [
              "Correct calls = 225 calm days.",
              "Accuracy = 225 / 250 = 90%.",
              "Stormy days caught = 0 out of 25."
            ],
            "result": "The model looks good and misses every storm. Judge it on the stormy days."
          },
          {
            "type": "compare",
            "label": "Two responses to a high-volatility forecast",
            "headers": [
              "Response to a high-volatility forecast",
              "Cost",
              "Upside"
            ],
            "rows": [
              [
                "Larger short index futures position",
                "Low: a price lock",
                "Given up"
              ],
              [
                "Buy put options",
                "Premium paid: insurance",
                "Kept"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Hedging has a cost. There is no free lunch.",
              "A long put keeps the upside after the premium.",
              "A short futures hedge on a long stock caps the upside completely and fully protects the downside."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The 250-day split is an illustration of the source's point that most trading days are quiet."
            ]
          }
        ]
      },
      {
        "id": "w13-vol-clustering",
        "conceptIds": [
          "c.volatility-clustering",
          "c.garch",
          "c.realised-volatility"
        ],
        "heading": "Volatility comes in clusters, so it can be forecast",
        "takeaway": "Calm days follow calm days, and stormy days follow stormy days. A daily forecast beats one fixed volatility number.",
        "builds": {
          "id": "c.standard-deviation",
          "text": "Volatility is the Week 5 standard deviation, tracked through time."
        },
        "blocks": [
          {
            "type": "visual",
            "widget": "line",
            "title": "A daily-updated forecast follows the storm, but one fixed number misses it",
            "caption": "Illustrative daily volatility of the Nifty 50 over 20 weeks: calm, a storm, a slow decay, then calm again.",
            "conceptIds": [
              "c.volatility-clustering",
              "c.garch",
              "c.realised-volatility"
            ],
            "alt": "The updated forecast stays near 0.7% for six weeks, jumps to 2.8% in week 9, and decays to about 0.7%. The fixed number stays at 1.2% throughout.",
            "params": {
              "x": [
                1,
                2,
                3,
                4,
                5,
                6,
                7,
                8,
                9,
                10,
                11,
                12,
                13,
                14,
                15,
                16,
                17,
                18,
                19,
                20
              ],
              "series": [
                {
                  "label": "Daily-updated forecast",
                  "values": [
                    0.7,
                    0.6,
                    0.7,
                    0.8,
                    0.7,
                    0.6,
                    1.6,
                    2.4,
                    2.8,
                    2.5,
                    2.1,
                    1.7,
                    1.3,
                    1,
                    0.9,
                    0.8,
                    0.7,
                    0.7,
                    0.7,
                    0.7
                  ],
                  "role": "risk"
                },
                {
                  "label": "One fixed number",
                  "values": [
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2
                  ],
                  "role": "context"
                }
              ],
              "xLabel": "Week",
              "yLabel": "Daily volatility (%)",
              "yFormat": "pct",
              "digits": 1,
              "zero": true,
              "emphasis": 0
            }
          },
          {
            "type": "list",
            "label": "Key terms",
            "items": [
              "<b>Volatility clustering:</b> calm periods follow calm periods, and turbulent periods follow turbulent ones.",
              "<b>Realised volatility:</b> measured from actual past price moves. It looks backward.",
              "<b>GARCH models</b> (Generalised Autoregressive Conditional Heteroscedasticity) treat volatility as changing over time. Maximum likelihood (Week 12) fits them."
            ]
          },
          {
            "type": "text",
            "label": "Why a forecast is needed",
            "text": "An option premium depends on spot, strike, and volatility. Spot and strike are on the screen. Volatility is a forecast. Machine learning adds options market signals, volume, the event calendar, and sentiment data."
          },
          {
            "type": "mistakes",
            "items": [
              "Volatility is more forecastable than direction. Nobody can say if the Nifty 50 rises tomorrow, but a desk can often say if tomorrow is likely to be calm.",
              "The fixed number 1.2% is the 20-week average."
            ]
          }
        ]
      },
      {
        "id": "w13-implied-vol",
        "conceptIds": [
          "c.implied-volatility",
          "c.black-scholes-model"
        ],
        "heading": "An option price hides a volatility forecast",
        "takeaway": "Implied volatility is the volatility forecast hidden inside a quoted option price. Run the Black-Scholes pricing model in reverse to find it.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "The <b>Black-Scholes model</b> (1973) prices an option from 5 inputs. Four are easy to see or calculate. Volatility is not, so traders run the model in reverse."
          },
          {
            "type": "compare",
            "label": "Five inputs of Black-Scholes",
            "headers": [
              "Black-Scholes input",
              "Source"
            ],
            "rows": [
              [
                "Spot price",
                "Observed on the screen"
              ],
              [
                "Strike price",
                "Observed in the contract"
              ],
              [
                "Time to expiry",
                "Calculated from the date"
              ],
              [
                "Interest rate",
                "Observed or estimated"
              ],
              [
                "Volatility",
                "Not observable: solved from the option price"
              ]
            ]
          },
          {
            "type": "steps",
            "label": "How to find implied volatility",
            "items": [
              "Enter the market price and the 4 known inputs.",
              "Solve for the volatility that makes the model price equal the market price.",
              "The answer is the implied volatility: a rupee price translated into an expected size of move."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Implied volatility by inversion",
                "latex": "\\text{find } \\sigma \\text{ such that } BS(S, K, T, r, \\sigma) = P",
                "where": [
                  "\\(S\\): spot",
                  "\\(K\\): strike",
                  "\\(T\\): time to expiry",
                  "\\(r\\): interest rate",
                  "\\(P\\): traded option price"
                ]
              }
            ]
          },
          {
            "type": "example",
            "title": "Eleven strikes, eleven forecasts",
            "steps": [
              "The Week 9 option chain showed 11 strike prices.",
              "Each of the 11 prices can be inverted through Black-Scholes."
            ],
            "result": "The chain carries 11 implied volatilities, one opinion for each strike."
          },
          {
            "type": "mistakes",
            "items": [
              "You do not need the Black-Scholes mathematics in this course. You must know the 5 inputs and the reverse use.",
              "Implied volatility looks forward from option prices. Realised volatility looks backward at actual moves. The gap between them matters to an options desk."
            ]
          }
        ],
        "background": "Every Week 9 option premium hides an implied volatility. India VIX is built from these numbers for the Nifty 50."
      },
      {
        "id": "w13-smile",
        "conceptIds": [
          "c.volatility-smile",
          "c.volatility-surface",
          "c.fat-tails",
          "c.ml-volatility-surface-tasks"
        ],
        "heading": "The market charges more volatility at low strikes: the smile",
        "takeaway": "Implied volatility is higher at low strikes and dips near the current price. Investors pay more for crash protection.",
        "builds": {
          "id": "c.black-scholes-model",
          "text": "The textbook model assumes one flat volatility for every strike. The market rejects that."
        },
        "blocks": [
          {
            "type": "visual",
            "widget": "line",
            "title": "The market charges more volatility at low strikes than the flat textbook line",
            "caption": "Illustrative nearest-expiry smile from the lesson grid, with spot at 24,500. The grey line is the flat Black-Scholes assumption.",
            "conceptIds": [
              "c.volatility-smile",
              "c.fat-tails",
              "c.black-scholes-model"
            ],
            "alt": "Implied volatility is 20.0% at strike 23,000, falls to 13.8% at 25,000, and rises to 16.3% at 26,000. The flat assumption stays at 14.0%.",
            "params": {
              "x": [
                23,
                23.5,
                24,
                24.5,
                25,
                25.5,
                26
              ],
              "series": [
                {
                  "label": "Market smile",
                  "values": [
                    20,
                    17.1,
                    15.1,
                    14,
                    13.8,
                    14.6,
                    16.3
                  ],
                  "role": "risk"
                },
                {
                  "label": "Flat assumption",
                  "values": [
                    14,
                    14,
                    14,
                    14,
                    14,
                    14,
                    14
                  ],
                  "role": "context"
                }
              ],
              "xLabel": "Strike price (thousand Nifty 50 points)",
              "yLabel": "Implied volatility (%)",
              "yFormat": "pct",
              "digits": 1,
              "points": true,
              "emphasis": 0
            }
          },
          {
            "type": "list",
            "label": "Three terms",
            "items": [
              "<b>Volatility smile:</b> for one expiry, implied volatility is high at low strikes, dips near the current price, and rises again at high strikes.",
              "<b>Volatility surface:</b> the smiles of some expiries put together, over strike and expiry.",
              "<b>Fat tails:</b> extreme moves happen more often than a neat bell curve predicts. The smile is the price of fat tails, not a market error."
            ]
          },
          {
            "type": "steps",
            "label": "Machine learning tasks on the surface",
            "items": [
              "Fit the surface to quote strikes that did not trade, like the Week 12 silent bonds.",
              "Check the fitted surface for arbitrage, so that it implies no impossible prices.",
              "Forecast how the surface rises, falls, or twists around events."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The downside wing (20.0% at 23,000) is higher than the upside wing (16.3% at 26,000). The market prices the left tail harder.",
              "The lesson grid calls strikes below spot \"in the money\". That label is for calls (Week 10 moneyness)."
            ]
          }
        ],
        "background": "Crashes are faster and deeper than rallies, so investors pay more for protection against them."
      },
      {
        "id": "w13-vol-crush",
        "conceptIds": [
          "c.volatility-crush"
        ],
        "heading": "Volatility collapses after an event, and a correct bet can still lose",
        "takeaway": "Implied volatility often rises before a big event and falls once the event ends. Option prices fall with it.",
        "builds": {
          "id": "c.straddle",
          "text": "A long straddle (Week 10) is a bet on volatility. The crush is how that bet loses."
        },
        "blocks": [
          {
            "type": "steps",
            "label": "How a correct trader loses",
            "items": [
              "A trader buys a straddle before the union budget and expects a large move in either direction.",
              "The move comes, as expected.",
              "Implied volatility collapses after the announcement. The premiums fall.",
              "The volatility in the purchase price was too expensive, so the trader loses."
            ]
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "Implied volatility builds up before the budget and collapses the day after",
            "caption": "Illustrative implied volatility around a budget. The fall from 20% to 14% is the 30% drop of the stress scenario.",
            "conceptIds": [
              "c.volatility-crush",
              "c.implied-volatility",
              "c.straddle"
            ],
            "alt": "Bars from zero in time order: normal week 15%, week before the budget 18%, day before the budget 20%, day after the budget 14%.",
            "params": {
              "categories": [
                "Normal week",
                "Week before budget",
                "Day before budget",
                "Day after budget"
              ],
              "values": [
                15,
                18,
                20,
                14
              ],
              "role": "risk",
              "highlight": "Day after budget",
              "format": "pct",
              "digits": 0,
              "horizontal": false,
              "xLabel": "Time around the budget",
              "yLabel": "Implied volatility (%)"
            }
          },
          {
            "type": "mistakes",
            "items": [
              "A 30% fall in implied volatility is relative: 20% × (1 - 0.30) = 14%. It is not 20% - 30%.",
              "A crush needs no market fall. A hedge against direction does not protect against it."
            ]
          }
        ]
      },
      {
        "id": "w13-monte-carlo",
        "conceptIds": [
          "c.monte-carlo-simulation"
        ],
        "heading": "Monte Carlo prices a position by living the future many times",
        "takeaway": "Monte Carlo simulation makes thousands of random price paths, values the position on each, averages the results, and discounts to today.",
        "builds": {
          "id": "c.implied-volatility",
          "text": "Each simulated day needs a volatility. A forecast such as implied volatility gives it."
        },
        "blocks": [
          {
            "type": "steps",
            "label": "The method",
            "items": [
              "Describe one day's move, with a volatility forecast.",
              "Use random numbers to extend the move to expiry. This gives one possible future.",
              "Value the position at the end of that future.",
              "Repeat, for example 10,000 times, and average."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Simulated option value",
                "latex": "V_0 \\approx \\frac{1}{N} \\sum_{j=1}^{N} \\text{Payoff}_j \\times \\text{discount factor}",
                "where": [
                  "\\(N\\): number of simulated paths",
                  "\\(\\text{Payoff}_j\\): payoff at the end of path \\(j\\)"
                ]
              }
            ]
          },
          {
            "type": "visual",
            "widget": "line",
            "title": "Simulated Nifty 50 paths spread wider with time, and only some end above the strike",
            "caption": "Four illustrative paths from 24,500 over 60 trading days. The call pays only on the paths that end above 25,000.",
            "conceptIds": [
              "c.monte-carlo-simulation",
              "c.call-option",
              "c.strike-price"
            ],
            "alt": "Four paths start at 24,500 and fan out to 27,100, 25,700, 24,000, and 22,700 by day 60. The strike line at 25,000 separates the two paying paths from the two that pay zero.",
            "params": {
              "x": [
                0,
                5,
                10,
                15,
                20,
                25,
                30,
                35,
                40,
                45,
                50,
                55,
                60
              ],
              "series": [
                {
                  "label": "Path A",
                  "values": [
                    24500,
                    24700,
                    24950,
                    25100,
                    25350,
                    25500,
                    25700,
                    25900,
                    26150,
                    26400,
                    26650,
                    26900,
                    27100
                  ],
                  "role": "derivative"
                },
                {
                  "label": "Path B",
                  "values": [
                    24500,
                    24600,
                    24450,
                    24700,
                    24850,
                    24750,
                    24950,
                    25100,
                    25250,
                    25200,
                    25450,
                    25600,
                    25700
                  ],
                  "role": "derivative"
                },
                {
                  "label": "Strike",
                  "values": [
                    25000,
                    25000,
                    25000,
                    25000,
                    25000,
                    25000,
                    25000,
                    25000,
                    25000,
                    25000,
                    25000,
                    25000,
                    25000
                  ],
                  "role": "context"
                },
                {
                  "label": "Path C",
                  "values": [
                    24500,
                    24400,
                    24600,
                    24550,
                    24350,
                    24450,
                    24300,
                    24150,
                    24250,
                    24050,
                    23950,
                    24100,
                    24000
                  ],
                  "role": "context"
                },
                {
                  "label": "Path D",
                  "values": [
                    24500,
                    24350,
                    24200,
                    24250,
                    23950,
                    23800,
                    23600,
                    23650,
                    23350,
                    23150,
                    23000,
                    22850,
                    22700
                  ],
                  "role": "context"
                }
              ],
              "xLabel": "Trading day",
              "yLabel": "Nifty 50 level (points)",
              "yFormat": "num",
              "digits": 0,
              "emphasis": 0
            }
          },
          {
            "type": "example",
            "title": "A Nifty 50 call with strike 25,000, from four paths",
            "given": "Four illustrative paths over 60 trading days end at 27,100, 25,700, 24,000, and 22,700. Assume a discount rate of 1.5% for the period.",
            "steps": [
              "Path A: 27,100 - 25,000 = 2,100.",
              "Path B: 25,700 - 25,000 = 700.",
              "Paths C and D end below the strike: payoff 0.",
              "Average payoff = (2,100 + 700 + 0 + 0) / 4 = 700.",
              "Value today = 700 / 1.015 = 689.66 index points."
            ],
            "result": "About 690 points. Four paths only show the method. A desk uses 10,000 or more."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "The exam cannot use large data sets."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Simulation gives the whole distribution, not one number. You can read the average, the best cases, and the worst cases. Never report the average without the spread."
            ]
          }
        ],
        "background": "Week 10 priced a futures contract with a formula: Rs 250 × 1.005 = Rs 251.25. Simulation takes over where no formula exists. Most derivatives have no such formula, for example a structure that pays only if the Nifty 50 stays between 23,000 and 25,000 for 3 months. Simulation extends the Week 12 confidence band."
      },
      {
        "id": "w13-stress",
        "conceptIds": [
          "c.scenario-stress-testing",
          "c.simulation-assumption-risk"
        ],
        "heading": "Stress tests ask what happens in the scenarios that the desk fears",
        "takeaway": "Stress testing runs severe scenarios on purpose. It shows if the hedge holds and how much margin cash the desk needs.",
        "blocks": [
          {
            "type": "compare",
            "label": "Five scenarios",
            "headers": [
              "Scenario",
              "Assumption",
              "Question for the desk"
            ],
            "rows": [
              [
                "Normal week",
                "Today's volatility continues",
                "Expected profit and routine margin"
              ],
              [
                "Budget shock",
                "Market moves 4%, volatility doubles overnight",
                "Does the hedge hold? How much margin cash?"
              ],
              [
                "March 2020 replay",
                "Market falls 10% over 3 days, volatility triples",
                "Loss, and cash to fund margin"
              ],
              [
                "Volatility crush",
                "Market barely moves, implied volatility falls 30%",
                "Loss on long straddles"
              ],
              [
                "Liquidity freeze",
                "No position can be closed for 2 trading days",
                "Extra loss from the failure to exit"
              ]
            ]
          },
          {
            "type": "steps",
            "label": "How to run a stress test",
            "items": [
              "Run each scenario through the same simulation engine.",
              "Read the loss and the margin cash for each scenario.",
              "Include scenarios that hurt without a market fall."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The last two scenarios need no big market fall. A test that asks only \"what if the market falls 10%\" misses them.",
              "A simulation is only as good as its assumptions. If it assumes a neat bell curve, the 10,000 futures contain almost no crashes, and the report looks calm until a real crash.",
              "Week 2 uses the same name for bank stress tests on capital. This week's scenarios test a hedge and its margin."
            ]
          }
        ],
        "background": "A risk committee cares about the futures that it fears most, not the average future. Fat tails from the smile section are why the simulation must include crashes."
      },
      {
        "id": "w13-tail-loss",
        "conceptIds": [
          "c.tail-loss-severity"
        ],
        "heading": "A risk report needs both how often and how bad",
        "takeaway": "Tail risk has two numbers: the chance of a loss beyond a level, and the average size of those losses.",
        "blocks": [
          {
            "type": "formula",
            "items": [
              {
                "label": "Probability of exceeding a loss",
                "latex": "P(\\text{loss} > L) \\approx \\frac{\\text{number of paths with loss} > L}{N}"
              }
            ]
          },
          {
            "type": "steps",
            "label": "How to compute both numbers",
            "items": [
              "Count the paths with a loss above the level and divide by the number of paths.",
              "Average the losses on those paths.",
              "Report both numbers."
            ]
          },
          {
            "type": "example",
            "title": "Meera's hedged portfolio, 10,000 futures",
            "given": "10,000 simulations. 500 lose more than Rs 1 crore.",
            "steps": [
              "Probability = 500 / 10,000 = 5%.",
              "Portfolio A: average loss in the worst 5% = Rs 1 crore 10 lakh.",
              "Portfolio B: average loss in the worst 5% = Rs 3 crore."
            ],
            "result": "Same 5% probability, but B's disaster is almost three times A's."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "The same 5% chance of losing Rs 1 crore can hide a Rs 3 crore disaster",
            "caption": "Average loss in the worst 5% of 10,000 simulations. In both portfolios, the worst 5% of paths lose more than the Rs 1 crore threshold.",
            "conceptIds": [
              "c.tail-loss-severity",
              "c.monte-carlo-simulation"
            ],
            "alt": "Bars from zero: portfolio A average tail loss Rs 1.1 crore, portfolio B average tail loss Rs 3.0 crore. Both have a 5% chance of a loss above Rs 1 crore.",
            "params": {
              "categories": [
                "Portfolio A: worst 5% average",
                "Portfolio B: worst 5% average"
              ],
              "values": [
                1.1,
                3
              ],
              "role": "risk",
              "highlight": "Portfolio B: worst 5% average",
              "format": "num",
              "digits": 1,
              "xLabel": "Loss (Rs crore)"
            }
          },
          {
            "type": "mistakes",
            "items": [
              "The probability alone answers \"how often\". The average tail loss answers \"how bad\". A risk report needs both."
            ]
          }
        ],
        "background": "Two portfolios can share the same loss probability and have far different disasters."
      },
      {
        "id": "w13-margin-ledger",
        "conceptIds": [
          "c.ex-rahul-margin-call"
        ],
        "heading": "In derivatives, a wrong view costs cash tonight",
        "takeaway": "The exchange settles gains and losses in cash every evening. A balance below the maintenance threshold brings a margin call.",
        "builds": {
          "id": "c.mark-to-market",
          "text": "Rahul's Week 10 margin account is the clock that runs a professional desk."
        },
        "blocks": [
          {
            "type": "steps",
            "label": "Each evening",
            "items": [
              "Revalue the position at the closing price. This is mark-to-market.",
              "Add or remove the day's gain or loss from the margin account.",
              "If the balance falls below the maintenance threshold, the broker issues a margin call.",
              "Pay the call at once, or the broker closes the position."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Closing balance",
                "latex": "\\text{Closing balance} = \\text{Opening balance} + \\text{Daily settlement}"
              }
            ]
          },
          {
            "type": "example",
            "title": "Three evenings from Rs 40,000 to a margin call",
            "given": "Futures price Rs 262, lot 1,000 shares. Deposit Rs 40,000. Maintenance threshold Rs 30,000 (lesson calculator).",
            "steps": [
              "Evening 1: price Rs 267. Settlement +5 × 1,000 = +Rs 5,000. Balance Rs 45,000.",
              "Evening 2: price Rs 255. Settlement -12 × 1,000 = -Rs 12,000. Balance Rs 33,000.",
              "Evening 3: price Rs 250. Settlement -5 × 1,000 = -Rs 5,000. Balance Rs 28,000.",
              "Rs 28,000 is below Rs 30,000. Margin call."
            ],
            "result": "To restore the Rs 40,000 deposit, Rahul must add Rs 12,000 the same evening."
          },
          {
            "type": "visual",
            "widget": "futuresMargin",
            "title": "Rahul's balance crosses the Rs 30,000 threshold on the third evening",
            "caption": "Daily mark-to-market of one long Zomato futures lot of 1,000 shares. Switch to short to see the mirror image.",
            "conceptIds": [
              "c.ex-rahul-margin-call",
              "c.mark-to-market",
              "c.margin-call",
              "c.maintenance-margin"
            ],
            "alt": "Bars of the margin balance: Rs 45,000 after day 1, Rs 33,000 after day 2, Rs 28,000 after day 3. Day 3 is below the Rs 30,000 maintenance line and shows a Rs 12,000 call.",
            "params": {
              "prices": [
                262,
                267,
                255,
                250
              ],
              "contractSize": 1000,
              "initialMargin": 40000,
              "maintenanceMargin": 30000,
              "side": "long"
            }
          },
          {
            "type": "mistakes",
            "items": [
              "The settlements +5,000, -12,000, and -5,000 match price moves of +Rs 5, -Rs 12, and -Rs 5 on a 1,000-share lot. The lot size comes from Rs 2,62,000 / Rs 262 = 1,000.",
              "The transcript says only \"below the required threshold\". The Rs 30,000 threshold comes from the lesson calculator and Week 10."
            ]
          }
        ],
        "background": "Rahul holds one long Zomato futures contract at Rs 262 per share. In equities, a wrong view costs value on paper. In derivatives, it costs cash tonight, and a trader without the cash is forced out even if the long-term view proves right."
      },
      {
        "id": "w13-leverage",
        "conceptIds": [
          "c.derivatives-leverage"
        ],
        "heading": "A small deposit controls a large position, so every move is magnified",
        "takeaway": "Leverage is the contract value divided by the deposit. It multiplies the percentage move that the deposit feels.",
        "blocks": [
          {
            "type": "formula",
            "items": [
              {
                "label": "Leverage multiple",
                "latex": "\\text{Leverage} = \\frac{\\text{Contract value}}{\\text{Deposit}}"
              },
              {
                "label": "Move on the deposit",
                "latex": "\\%\\Delta\\,\\text{Deposit} = \\%\\Delta\\,\\text{Underlying} \\times \\text{Leverage}"
              }
            ]
          },
          {
            "type": "example",
            "title": "Rahul's Zomato futures",
            "given": "Contract value Rs 2,62,000. Deposit Rs 40,000. Zomato moves 5%.",
            "steps": [
              "Leverage = 2,62,000 / 40,000 = 6.55 times.",
              "Rupee move = 0.05 × 2,62,000 = Rs 13,100.",
              "Move on the deposit = 13,100 / 40,000 = 32.75%. Check: 5% × 6.55 = 32.75%."
            ],
            "result": "A 5% move in the share moves the deposit by about one third."
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Leverage magnifies profit and loss, and it magnifies the cost of a slow reaction. An equity desk that is one day late loses one day of value. A leveraged desk can lose the whole position."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "A long futures contract is an obligation for both sides, so it gives no downside protection.",
              "With a futures price of 105 and a spot of 65 on expiry, the loss is 40 per share. That is 40,000 for 1,000 shares."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The video rounds to \"approximately 6.5 times\" and \"approximate 32%\". The exact values are 6.55 times and 32.75%."
            ]
          }
        ],
        "background": "Week 10 introduced leverage and the initial margin. The question for the desk is \"what will this position do to us tomorrow\", not \"what did it do last month\"."
      },
      {
        "id": "w13-dynamic-hedge",
        "conceptIds": [
          "c.dynamic-hedge-ratio"
        ],
        "heading": "Refresh beta every day and the hedge watches itself",
        "takeaway": "A dynamic hedge ratio re-estimates beta each day and updates the number of futures contracts. Only the beta input was weak.",
        "builds": {
          "id": "c.rolling-beta",
          "text": "The Week 11 rolling beta feeds the Week 10 hedge ratio."
        },
        "blocks": [
          {
            "type": "steps",
            "label": "How the hedge refreshes",
            "items": [
              "Re-estimate beta each day with the rolling beta.",
              "Recompute the number of contracts with the new beta.",
              "Trade the difference when it is worth the cost."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Futures hedge ratio (Week 10)",
                "latex": "N = \\frac{V_P \\times \\beta}{F}",
                "where": [
                  "\\(V_P\\): portfolio value",
                  "\\(\\beta\\): portfolio beta, re-estimated daily",
                  "\\(F\\): value of one futures contract"
                ]
              }
            ]
          },
          {
            "type": "example",
            "title": "Refresh Meera's hedge after beta drifts to 1.4",
            "given": "Portfolio Rs 5 crore. True beta now 1.4. One contract Rs 6 lakh (assume unchanged). Market falls 4%.",
            "steps": [
              "N = Rs 5 crore × 1.4 / Rs 6 lakh = 116.67, so about 117 contracts.",
              "Stocks lose Rs 5 crore × 1.4 × 0.04 = Rs 28 lakh.",
              "117 contracts gain 117 × Rs 6 lakh × 0.04 = Rs 28.08 lakh.",
              "If the futures fall the full 4%, the static 100 contracts gain Rs 24 lakh and leave Rs 4 lakh open."
            ],
            "result": "The refreshed hedge needs 17 more contracts and closes the gap."
          },
          {
            "type": "visual",
            "widget": "line",
            "title": "The true beta drifts away from the 1.2 that the static hedge still uses",
            "caption": "Illustrative true beta of Meera's portfolio over the 16 trading days to the fourth Monday. The grey line is the day-one beta.",
            "conceptIds": [
              "c.dynamic-hedge-ratio",
              "c.rolling-beta",
              "c.hedge-ratio"
            ],
            "alt": "The true beta rises from 1.20 on day 0 to 1.40 on day 15. The static hedge beta stays at 1.20, so the gap grows through the month.",
            "params": {
              "x": [
                0,
                1,
                2,
                3,
                4,
                5,
                6,
                7,
                8,
                9,
                10,
                11,
                12,
                13,
                14,
                15
              ],
              "series": [
                {
                  "label": "True beta",
                  "values": [
                    1.2,
                    1.21,
                    1.19,
                    1.22,
                    1.24,
                    1.23,
                    1.26,
                    1.25,
                    1.28,
                    1.27,
                    1.3,
                    1.31,
                    1.33,
                    1.35,
                    1.37,
                    1.4
                  ],
                  "role": "market"
                },
                {
                  "label": "Static hedge beta",
                  "values": [
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2,
                    1.2
                  ],
                  "role": "context"
                }
              ],
              "xLabel": "Trading day after the hedge",
              "yLabel": "Portfolio beta",
              "yFormat": "num",
              "digits": 2,
              "emphasis": 0
            }
          },
          {
            "type": "mistakes",
            "items": [
              "The end beta of 1.4 comes from the video's numbers: a Rs 28 lakh loss on Rs 5 crore in a 4% fall.",
              "Nobody made a poor decision on day one. The estimate became outdated."
            ]
          }
        ],
        "background": "The Week 10 hedge ratio formula is fine. Week 11 showed that beta is a pulse, not a fixed trait. A static hedge keeps beta 1.2 while the true beta moves, and the gap is unhedged market risk. In the lesson, the cumulative hedging error of the static hedge grows all month. The refreshed hedge keeps it much smaller."
      },
      {
        "id": "w13-greeks",
        "conceptIds": [
          "c.option-greeks",
          "c.delta",
          "c.gamma",
          "c.vega",
          "c.theta"
        ],
        "heading": "Each Greek answers one question about an option",
        "takeaway": "The Greeks measure how an option's value responds to one factor at a time. Each one answers one question.",
        "blocks": [
          {
            "type": "list",
            "label": "The four Greeks",
            "hook": "Delta: how much. Gamma: how fast. Vega: volatility. Theta: time.",
            "items": [
              "<b>Delta:</b> the change in option value for a Rs 1 change in the underlying. It is the hedge ratio of the options market.",
              "<b>Gamma:</b> how fast delta changes. A hedge correct at Nifty 50 24,000 can be wrong at 24,400.",
              "<b>Vega:</b> the change in option value when volatility changes.",
              "<b>Theta:</b> the value lost because one more day passed."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Delta",
                "latex": "\\Delta = \\frac{\\text{change in option value}}{\\text{change in underlying price}}"
              }
            ]
          },
          {
            "type": "example",
            "title": "Delta hedge of one Zomato call lot (illustrative delta)",
            "given": "Rahul's 270 call, lot 1,000 shares. Assume delta = 0.5 with Zomato near Rs 270.",
            "steps": [
              "Share-equivalent = 0.5 × 1,000 = 500 shares.",
              "Zomato rises Rs 1: the option lot gains about 0.5 × 1,000 = Rs 500.",
              "To hedge, sell 500 shares.",
              "Zomato rises and delta becomes 0.6 (gamma at work). Share-equivalent = 600.",
              "Sell 600 - 500 = 100 more shares."
            ],
            "result": "Delta sets the hedge size, and gamma tells how often the size must change."
          },
          {
            "type": "visual",
            "widget": "table",
            "title": "Each Greek answers one question about an option's value",
            "caption": "The four Greeks from the lesson and the earlier-week idea that each one extends.",
            "conceptIds": [
              "c.option-greeks",
              "c.delta",
              "c.gamma",
              "c.vega",
              "c.theta"
            ],
            "alt": "A table. Delta is the change for a Rs 1 move and links to duration. Gamma is the change in delta. Vega is the change for a volatility move. Theta is the daily loss of time value.",
            "headers": [
              "Greek",
              "Question",
              "Earlier idea"
            ],
            "rows": [
              [
                "Delta",
                "Value change for a Rs 1 move in the underlying",
                "Hedge ratio (Week 10), duration (Week 8)"
              ],
              [
                "Gamma",
                "How fast delta changes",
                "Convexity of a bond (Week 8)"
              ],
              [
                "Vega",
                "Value change when volatility changes",
                "Volatility as a premium driver (Week 9)"
              ],
              [
                "Theta",
                "Value lost as one day passes",
                "Time value of an option (Week 9)"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The source gives no delta values. The 0.5 and 0.6 in the example are illustrative.",
              "The source links delta to duration. The gamma-to-convexity link in the table is an analogy from these notes, not from the lesson.",
              "You do not need the Greek formulas. You need the question that each one answers."
            ]
          }
        ],
        "background": "A desk with 200 positions must know its total delta, gamma, vega, and theta at all times and trade to keep them within limits. No person can do this by hand all day, so derivatives trading automated early. Delta is close to bond duration (Week 8), and theta is the loss of time value from Week 9."
      },
      {
        "id": "w13-ml-desk",
        "conceptIds": [
          "c.ml-surrogate-pricing",
          "c.hedge-rebalancing-tradeoff",
          "c.margin-call-forecasting",
          "c.futures-arbitrage-monitoring"
        ],
        "heading": "Machine learning helps the desk value faster, hedge smarter, and plan cash",
        "takeaway": "Machine learning gives a derivatives desk faster valuation, smarter hedging, margin call forecasts, and a watch on futures mispricing.",
        "builds": {
          "id": "c.futures-price",
          "text": "The mispricing monitor compares each futures price with the Week 10 theoretical price."
        },
        "blocks": [
          {
            "type": "list",
            "label": "Four jobs",
            "items": [
              "<b>Surrogate pricing:</b> train a model on the prices of a slow simulation pricer. It gives similar prices faster.",
              "<b>Smarter hedging:</b> every hedge trade costs money, so the desk accepts a small unhedged risk.",
              "<b>Margin call forecasting:</b> size margin needs from the volatility forecast, so the treasurer arranges cash early.",
              "<b>Mispricing monitor:</b> if futures trade well above spot × (1 + r), sell futures, buy the shares, and lock in the gap. Gaps last seconds."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Additional margin (lesson calculator)",
                "latex": "\\text{Additional margin} = \\text{Exposure} \\times \\sigma_{\\text{daily}} \\times \\sqrt{\\text{days}}"
              },
              {
                "label": "Theoretical futures price (Week 10)",
                "latex": "F = S \\times (1 + r)",
                "where": [
                  "\\(r\\): risk-free rate for the remaining period"
                ]
              }
            ]
          },
          {
            "type": "example",
            "title": "Monday's margin forecast for a scaled-up Rahul desk",
            "given": "Lesson calculator defaults: 1,000 Zomato futures contracts at Rs 2,62,000 each. Medium daily volatility 1.5%. Horizon 3 days.",
            "steps": [
              "Exposure = 1,000 × Rs 2,62,000 = Rs 26.2 crore.",
              "Central estimate = Rs 26.2 crore × 0.015 × \\(\\sqrt{3}\\) = Rs 68.07 lakh.",
              "One-in-four figure = 1.5 × Rs 68.07 lakh = Rs 1.02 crore.",
              "Futures check: spot Rs 250 at 0.5% for one month gives Rs 250 × 1.005 = Rs 251.25."
            ],
            "result": "The treasurer arranges about Rs 1 crore on Monday, in calm conditions, not on Thursday afternoon."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "Doubling the volatility forecast doubles the margin cash to arrange",
            "caption": "Central estimate of extra margin over 3 days for Rs 26.2 crore of exposure, at the three volatility levels of the lesson calculator.",
            "conceptIds": [
              "c.margin-call-forecasting",
              "c.volatility-clustering"
            ],
            "alt": "Bars from zero: low volatility 0.8% gives Rs 36.3 lakh, medium 1.5% gives Rs 68.1 lakh, high 3.0% gives Rs 136.1 lakh.",
            "params": {
              "categories": [
                "Low volatility (0.8% a day)",
                "Medium volatility (1.5% a day)",
                "High volatility (3.0% a day)"
              ],
              "values": [
                36.3,
                68.07,
                136.14
              ],
              "role": "risk",
              "highlight": "High volatility (3.0% a day)",
              "format": "num",
              "digits": 1,
              "xLabel": "Extra margin over 3 days (Rs lakh)"
            }
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Law of convergence: on expiry the futures price equals the spot price.",
              "Futures pricing is a basic time value of money application that depends on the spot price.",
              "Hedging is not free. A put costs a premium. A short futures hedge gives up the upside."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The video's desk example: a 1 in 4 chance of needing an extra Rs 18 crore of margin by Thursday. The video's desk is larger, thus its figure is Rs 18 crore. The forecast is a range, not one number.",
              "A visible futures price gap is not always a profit. Dividends, borrowing costs, and rates are estimates. Brokerage, taxes, bid-ask spreads, financing, and market impact can remove the gain."
            ]
          }
        ],
        "background": "A large book must be repriced thousands of times a day under thousands of scenarios. A textbook hedge rebalances all the time. Cash raised late in a falling market can turn a manageable loss into a forced exit. The mispricing monitor also uses the Week 4 trading costs."
      },
      {
        "id": "w13-execution",
        "conceptIds": [
          "c.market-impact",
          "c.market-depth",
          "c.optimal-trade-execution"
        ],
        "heading": "Selling a large order is a plan, not a forecast",
        "takeaway": "A large order moves the price against you. Optimal trade execution spreads the trades over the day to do the least damage.",
        "builds": {
          "id": "c.liquidity",
          "text": "Market impact and depth extend the Week 4 idea of market liquidity."
        },
        "blocks": [
          {
            "type": "list",
            "label": "Three terms",
            "items": [
              "<b>Market impact:</b> the price move that your own large order causes.",
              "<b>Market depth:</b> how much can trade without a large price move.",
              "<b>Optimal trade execution:</b> the sequence and speed of trades that do the least damage."
            ]
          },
          {
            "type": "list",
            "label": "Three ways to sell Rs 40 crore of Nifty 50 futures",
            "items": [
              "Sell all in the first 15 minutes. It is fast, but it uses up the depth.",
              "Sell equal amounts every 15 minutes. This sells as much in the quiet middle as at the busy open.",
              "Follow market depth: trade more when depth is high."
            ]
          },
          {
            "type": "example",
            "title": "Splitting Rs 40 crore across the trading day",
            "given": "Trading day 9:15 to 15:30 = 375 minutes = 25 intervals of 15 minutes.",
            "steps": [
              "Equal split: Rs 40 crore / 25 = Rs 1.6 crore in each interval.",
              "Midday block (12:00 to 13:30, 6 intervals): equal split sells 6 × 1.6 = Rs 9.6 crore.",
              "Depth-following plan sells Rs 12, 8, 4, 6, and 10 crore in the five blocks.",
              "Check: 12 + 8 + 4 + 6 + 10 = Rs 40 crore."
            ],
            "result": "The depth-following plan sells Rs 4 crore at midday, not Rs 9.6 crore."
          },
          {
            "type": "compare",
            "label": "Equal split against depth-following",
            "headers": [
              "Block",
              "Minutes",
              "Equal split (Rs crore)",
              "Depth-following (Rs crore)"
            ],
            "rows": [
              [
                "9:15 to 10:30 (open)",
                "75",
                "8.0",
                "12"
              ],
              [
                "10:30 to 12:00",
                "90",
                "9.6",
                "8"
              ],
              [
                "12:00 to 13:30 (midday)",
                "90",
                "9.6",
                "4"
              ],
              [
                "13:30 to 14:45",
                "75",
                "8.0",
                "6"
              ],
              [
                "14:45 to 15:30 (close)",
                "45",
                "4.8",
                "10"
              ]
            ]
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "Follow market depth: sell most at the open and close, least at midday",
            "caption": "An illustrative depth-following plan for a Rs 40 crore sale of Nifty 50 futures. An equal split sells Rs 8.0, 9.6, 9.6, 8.0, and 4.8 crore in the same blocks.",
            "conceptIds": [
              "c.optimal-trade-execution",
              "c.market-depth",
              "c.market-impact"
            ],
            "alt": "Bars from zero: open Rs 12 crore, late morning Rs 8 crore, midday Rs 4 crore, afternoon Rs 6 crore, close Rs 10 crore.",
            "params": {
              "categories": [
                "Open",
                "Late morning",
                "Midday",
                "Afternoon",
                "Close"
              ],
              "values": [
                12,
                8,
                4,
                6,
                10
              ],
              "role": "market",
              "highlight": "Midday",
              "format": "num",
              "digits": 0,
              "xLabel": "Amount sold (Rs crore)"
            }
          },
          {
            "type": "mistakes",
            "items": [
              "The block amounts are illustrative. The source gives the three strategies, not the numbers.",
              "A liquidity model gives a forecast for one moment. Execution needs a plan over many moments."
            ]
          }
        ],
        "background": "Depth is high near the open, lower at midday, and higher again near the close. Selling all at once causes market impact. Selling too slowly leaves Meera open to market risk for hours. The machine found the depth-following rule over millions of simulated days."
      },
      {
        "id": "w13-rl",
        "conceptIds": [
          "c.reinforcement-learning",
          "c.rolling-futures",
          "c.market-making"
        ],
        "heading": "Reinforcement learning learns a plan by trial, error, and reward",
        "takeaway": "Reinforcement learning learns a sequence of decisions from rewards. It suits execution, because each decision changes the next one.",
        "builds": {
          "id": "c.optimal-trade-execution",
          "text": "Execution is a plan of many decisions, and reinforcement learning learns that plan. Week 11 previewed it with a Rs 40 crore buy order."
        },
        "blocks": [
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "The agent learns from a loop of action, market response, and reward",
            "caption": "The reinforcement learning loop for trade execution.",
            "conceptIds": [
              "c.reinforcement-learning",
              "c.optimal-trade-execution"
            ],
            "alt": "A loop. The agent chooses an amount to sell, and the simulated market moves price and depth. The agent gets a reward for a low impact cost, then chooses again.",
            "code": "flowchart TD\n  A[\"Agent: execution policy\"] --> B[\"Action: sell an amount now\"]\n  B --> C[\"Simulated market: new price and depth\"]\n  C --> D[\"Reward: low impact cost\"]\n  D --> A\n  class A deriv\n  class B,C,D ctx"
          },
          {
            "type": "list",
            "label": "Other uses",
            "items": [
              "When to rebalance a hedge after costs.",
              "<b>Rolling a futures position:</b> close the near-month contract and open the next-month contract before expiry (Week 9).",
              "<b>Market making:</b> quote buy and sell prices and change them with inventory."
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Options and futures expire in 1 to 3 months. The exchange creates a new contract for each month, so a hedger can always roll over.",
              "The exam will not ask about machine learning. Study Weeks 5 to 10, then Weeks 1 to 4."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The strongest real use of reinforcement learning today is trade execution: narrow, fast, repeated decisions with short feedback."
            ]
          }
        ],
        "background": "Execution has two features that a prediction model lacks. The decisions come in a sequence, because what you sell now changes what is left. The full result arrives late, at the end of the day. The agent chooses an action, the market responds with a new state, and the agent gets a reward. Over millions of simulated days, it learns a policy."
      },
      {
        "id": "w13-limits",
        "conceptIds": [
          "c.rl-simulator-limits",
          "c.data-snooping"
        ],
        "heading": "A simulator-trained policy knows only what its simulator contains",
        "takeaway": "A system that practises in a simulator knows only what the simulator holds. Set hard limits and a manual stop.",
        "builds": {
          "id": "c.overfitting",
          "text": "These standards close the loop on Week 11 overfitting, out-of-sample testing, and sampling noise."
        },
        "blocks": [
          {
            "type": "list",
            "label": "Where a simulator misleads",
            "items": [
              "If the simulator has no crashes, the policy never meets one in training.",
              "If the simulator never pushes back on large orders, the policy learns to trade too aggressively."
            ]
          },
          {
            "type": "list",
            "label": "Protect and evaluate",
            "items": [
              "Set hard risk limits that override the policy.",
              "Give a human a manual stop (a kill switch).",
              "Judge every strategy by out-of-sample evidence, an honest count of the strategies tried, and position sizes that reflect estimation error."
            ]
          },
          {
            "type": "example",
            "title": "A calm-trained policy on a crash day",
            "given": "A policy trained on a simulator built from three calm years. Today the market falls 6% and liquidity disappears.",
            "steps": [
              "The policy has never seen this market state.",
              "Its behaviour cannot be predicted from training.",
              "Hard limits override it, and a supervisor can stop it at once."
            ],
            "result": "Expect unpredictable behaviour. Every serious system needs a manual stop."
          },
          {
            "type": "mistakes",
            "items": [
              "Reinforcement learning is not a machine that learns to predict markets by playing against them.",
              "If you test 100 strategies and report the best one, chance alone can make it look good. Count every strategy that you tried."
            ]
          }
        ],
        "background": "A bank cannot let a learning system lose real money millions of times. It must practise in a simulator, and a simulator is only a model of the market."
      }
    ]
  },
  "quick": {
    "keyIdeas": [
      "<b>Non-linear derivative payoffs</b> bend at the strike, where a straight line fits worst.",
      "A <b>decision tree</b> learns yes or no rules from data. A <b>random forest</b> averages many trees. Feature importance flags a model that learned a coincidence.",
      "Volatility clustering makes volatility more forecastable than direction. <b>Implied volatility</b> is the forecast inside an option price, solved with the <b>Black-Scholes model</b>.",
      "The volatility smile is higher at low strikes because of fat tails. A <b>volatility crush</b> after an event can make a correct straddle lose.",
      "<b>Monte Carlo simulation</b> prices what has no formula. Stress testing with scenarios includes a crush and a liquidity freeze. Report tail loss probability and severity.",
      "<b>Leverage in derivatives</b> (6.55 times for Rahul) magnifies losses, and mark-to-market demands cash every evening.",
      "A dynamic (machine-refreshed) hedge ratio re-estimates beta daily. The Greeks measure option sensitivities. <b>Delta</b> is the options hedge ratio, close to bond duration.",
      "<b>Optimal trade execution</b> balances market impact against market risk. Reinforcement learning learns the plan by trial, error, and reward. Limits of simulator-trained policies: set hard limits and a manual stop."
    ],
    "formulas": [
      {
        "label": "Futures hedge ratio",
        "latex": "N = \\frac{V_P \\times \\beta}{F}"
      },
      {
        "label": "Leverage and deposit move",
        "latex": "\\text{Leverage} = \\frac{\\text{Contract value}}{\\text{Deposit}}, \\qquad \\%\\Delta\\,\\text{Deposit} = \\%\\Delta\\,\\text{Underlying} \\times \\text{Leverage}"
      },
      {
        "label": "Simulated option value",
        "latex": "V_0 \\approx \\frac{1}{N} \\sum_{j=1}^{N} \\text{Payoff}_j \\times \\text{discount factor}"
      },
      {
        "label": "Tail loss probability",
        "latex": "P(\\text{loss} > L) \\approx \\frac{\\text{paths with loss} > L}{N}"
      },
      {
        "label": "Implied volatility",
        "latex": "\\text{find } \\sigma \\text{ such that } BS(S, K, T, r, \\sigma) = P"
      },
      {
        "label": "Margin forecast",
        "latex": "\\text{Exposure} \\times \\sigma_{\\text{daily}} \\times \\sqrt{\\text{days}}"
      }
    ],
    "traps": [
      "The hedge formula does not fail. Beta goes stale. Re-estimate it.",
      "A regime model with 90% accuracy can miss every storm. Read the confusion matrix.",
      "A correct view on the move can still lose to a volatility crush.",
      "A bell-curve simulation hides crashes.",
      "A 30% fall in implied volatility from 20% gives 14%, not -10%.",
      "Instructor stress: you can hedge only an asset that you hold. A hedge is not free. A put keeps the upside, and a short futures hedge gives it up. A long futures contract gives no downside protection."
    ],
    "recall": [
      {
        "q": "Rahul controls Rs 2,62,000 of Zomato futures with Rs 40,000. Give the leverage and the effect of a 5% move.",
        "a": "2,62,000 / 40,000 = 6.55 times. The deposit moves 5% × 6.55 = 32.75%."
      },
      {
        "q": "Rahul's balance starts at Rs 40,000. Settlements are +5,000, -12,000, and -5,000. The threshold is Rs 30,000. What happens?",
        "a": "Balances Rs 45,000, Rs 33,000, Rs 28,000. A margin call of Rs 12,000 restores Rs 40,000."
      },
      {
        "q": "In 10,000 simulations, 500 lose more than Rs 1 crore. What did you calculate, and what is missing?",
        "a": "A 5% probability of a loss above Rs 1 crore. Missing: the severity, the average loss in those 500 paths."
      },
      {
        "q": "Meera's Rs 5 crore portfolio beta drifts from 1.2 to 1.4. One contract is Rs 6 lakh. How many contracts does the dynamic hedge ratio give?",
        "a": "N = 5 crore × 1.4 / 6 lakh = 116.67, about 117 contracts. The static hedge has 100."
      },
      {
        "q": "Exposure Rs 26.2 crore, daily volatility 1.5%, horizon 3 days. Give the central margin forecast and the one-in-four figure.",
        "a": "26.2 crore × 0.015 × \\(\\sqrt{3}\\) = Rs 68.07 lakh. One-in-four = 1.5 × 68.07 lakh = Rs 1.02 crore."
      }
    ]
  },
  "chains": [
    {
      "id": "w13-beta-drifts-static-hedge",
      "title": "If the true beta drifts up and the hedge keeps the old beta",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.dynamic-hedge-ratio",
          "label": "True portfolio beta \\(\\beta\\)",
          "dir": "up"
        },
        {
          "id": "c.hedge-ratio",
          "label": "Futures contracts needed \\(N\\)",
          "dir": "up",
          "via": "N = \\frac{V_P \\times \\beta}{F}",
          "why": "Week 10: the formula is correct. Only its input beta has changed."
        },
        {
          "id": "c.systematic-risk",
          "label": "Stock loss in a market fall",
          "dir": "up",
          "via": "\\text{Loss} = V_P \\times \\beta \\times \\text{market fall}",
          "why": "Week 5: a higher beta means more systematic risk."
        },
        {
          "id": "c.ex-meera-hedge-stopped-working",
          "label": "Unhedged loss with the static hedge",
          "dir": "up",
          "why": "The futures gain stays at the old size, so the gap passes through."
        }
      ],
      "holds": "The portfolio value, the value of one futures contract, and the number of contracts held stay the same.",
      "trap": "Nobody made a poor decision on day one. The input beta became stale. Re-estimate it each day with the Week 11 rolling beta.",
      "exam": {
        "kind": "numerical",
        "q": "Meera hedges a Rs 5 crore fund at beta 1.2 with Nifty futures of Rs 6 lakh each. The beta drifts to 1.4 and the market falls 4%. Assume the futures fall the full 4%. Find the unhedged loss with the static hedge, and the number of contracts that a refreshed hedge needs.",
        "a": "Static: 5 crore × 1.2 / 6 lakh = 100 contracts. Futures gain = 100 × 6 lakh × 0.04 = Rs 24 lakh. Stocks lose 5 crore × 1.4 × 0.04 = Rs 28 lakh. Unhedged loss = Rs 4 lakh. Refreshed: 5 crore × 1.4 / 6 lakh = 116.67, about 117 contracts. They gain 117 × 6 lakh × 0.04 = Rs 28.08 lakh."
      }
    },
    {
      "id": "w13-simulated-volatility-rises",
      "title": "If the volatility used in the simulation rises",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.monte-carlo-simulation",
          "label": "Volatility in the simulated paths",
          "dir": "up"
        },
        {
          "id": "c.monte-carlo-simulation",
          "label": "Spread of the Nifty levels at expiry",
          "dir": "up",
          "why": "Each day's random move is larger, so the paths fan out wider."
        },
        {
          "id": "c.payoff-nonlinearity",
          "label": "Average call payoff",
          "dir": "up",
          "via": "\\max(S_T - K,\\ 0)",
          "why": "High paths pay more. Low paths still pay 0 because of the kink at the strike."
        },
        {
          "id": "c.monte-carlo-simulation",
          "label": "Call value today \\(V_0\\)",
          "dir": "up",
          "via": "V_0 \\approx \\frac{1}{N} \\sum_{j=1}^{N} \\text{Payoff}_j \\times \\text{discount factor}"
        }
      ],
      "holds": "The start level, the strike, the discount rate, and the number of paths stay the same.",
      "trap": "A wider spread does not change the average level of the index. The call gains only because its payoff is bent at the strike.",
      "exam": {
        "kind": "numerical",
        "q": "A Nifty call has strike 25,000. Four paths from 24,500 end at 27,100, 25,700, 24,000, and 22,700. The discount rate is 1.5% for the period. Find the value. Then assume a higher volatility stretches each path's distance from 24,500 by 1.5 times. Find the new value.",
        "a": "Old: payoffs 2,100, 700, 0, 0. Average = 700. Value = 700 / 1.015 = 689.66 points. New ends: 28,400, 26,300, 23,750, 21,800. Payoffs 3,400, 1,300, 0, 0. Average = 1,175. Value = 1,175 / 1.015 = 1,157.64 points."
      }
    },
    {
      "id": "w13-volatility-crush",
      "title": "If implied volatility collapses after the budget",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.volatility-crush",
          "label": "Implied volatility",
          "dir": "down",
          "via": "\\sigma_{\\text{new}} = \\sigma_{\\text{old}} \\times (1 - \\text{fall})"
        },
        {
          "id": "c.vega",
          "label": "Option premium from volatility",
          "dir": "down",
          "why": "Vega gives the change in option value when volatility changes."
        },
        {
          "id": "c.volatility",
          "label": "Value of a long straddle",
          "dir": "mixed",
          "why": "Week 10: the market move adds value and the volatility fall removes value. The net result depends on which is larger."
        }
      ],
      "holds": "Spot, strike, time, and the interest rate are treated as unchanged in the vega step.",
      "trap": "A 30% fall in implied volatility is relative: 20% × 0.7 = 14%, not 20% - 30%. A hedge against direction does not protect against a crush.",
      "exam": {
        "kind": "numerical",
        "q": "A trader buys a Nifty straddle the day before the budget at an implied volatility of 20%. After the budget, implied volatility falls 30%. Assume the straddle's vega is Rs 20 for each 1 point of volatility (illustrative). The market move adds Rs 100 of value. Find the new volatility and the net result.",
        "a": "New volatility = 20% × (1 - 0.30) = 14%, a fall of 6 points. Loss from vega = 6 × 20 = Rs 120. Net result = 100 - 120 = -Rs 20. The trader was right about the move and still lost."
      }
    },
    {
      "id": "w13-volatility-forecast-margin",
      "title": "If the volatility forecast rises",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.volatility-clustering",
          "label": "Daily volatility forecast \\(\\sigma_{\\text{daily}}\\)",
          "dir": "up",
          "why": "Turbulent days follow turbulent days, so the forecast rises in a storm."
        },
        {
          "id": "c.margin-call-forecasting",
          "label": "Additional margin to arrange",
          "dir": "up",
          "via": "\\text{Additional margin} = \\text{Exposure} \\times \\sigma_{\\text{daily}} \\times \\sqrt{\\text{days}}",
          "why": "The margin need moves in proportion to the volatility forecast."
        },
        {
          "id": "c.margin-call",
          "label": "Risk of a forced exit",
          "dir": "down",
          "why": "Week 10: if the cash is ready before the margin call, the broker does not close the position."
        }
      ],
      "holds": "The exposure and the horizon in days stay the same.",
      "trap": "The forecast is a range, not one number. The margin need grows with the square root of the days, not in proportion to the days.",
      "exam": {
        "kind": "numerical",
        "q": "A desk holds 1,000 Zomato futures contracts of Rs 2,62,000 each. The horizon is 3 days. Find the central margin estimate at a daily volatility of 1.5% and at 3.0%. Find the one-in-four figure (1.5 times the central estimate) at 3.0%.",
        "a": "Exposure = Rs 26.2 crore. At 1.5%: 26.2 crore × 0.015 × \\(\\sqrt{3}\\) = Rs 68.07 lakh. At 3.0%: Rs 1.36 crore, double. One-in-four at 3.0% = 1.5 × 1.36 crore = Rs 2.04 crore."
      }
    },
    {
      "id": "w13-futures-price-falls",
      "title": "If the futures price falls on a leveraged long position",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.ex-rahul-margin-call",
          "label": "Zomato futures price",
          "dir": "down"
        },
        {
          "id": "c.ex-rahul-margin-call",
          "label": "Daily settlement",
          "dir": "down",
          "via": "\\text{MTM}_t = (F_t - F_{t-1}) \\times \\text{lot size}",
          "why": "The exchange takes the loss from the margin account in cash each evening."
        },
        {
          "id": "c.derivatives-leverage",
          "label": "Percentage fall of the deposit",
          "dir": "up",
          "via": "\\%\\Delta\\,\\text{Deposit} = \\%\\Delta\\,\\text{Underlying} \\times \\text{Leverage}",
          "why": "A small deposit controls a large contract."
        },
        {
          "id": "c.margin-call",
          "label": "Margin call",
          "dir": "up",
          "why": "Week 10: when the balance falls below the maintenance threshold, the broker asks for cash at once."
        }
      ],
      "holds": "The lot size, the deposit, and the maintenance threshold stay the same.",
      "trap": "A trader without cash is forced out tonight, even if the long-term view proves right.",
      "exam": {
        "kind": "numerical",
        "q": "Rahul is long one Zomato futures lot of 1,000 shares at Rs 262. Deposit Rs 40,000. Maintenance threshold Rs 30,000. The price closes at 267, 255, and 250. Find each balance and the margin call. What is the leverage?",
        "a": "Evening 1: +5 × 1,000 = +Rs 5,000. Balance Rs 45,000. Evening 2: -12 × 1,000 = -Rs 12,000. Balance Rs 33,000. Evening 3: -5 × 1,000 = -Rs 5,000. Balance Rs 28,000, below Rs 30,000. Rahul must add Rs 12,000 to return to Rs 40,000. Leverage = 2,62,000 / 40,000 = 6.55 times. A 3.8% fall from 262 (Rs 10) cuts the deposit by 25%."
      }
    },
    {
      "id": "w13-thin-tails-assumed",
      "title": "If the simulation assumes a neat bell curve instead of fat tails",
      "topic": "Models and data",
      "steps": [
        {
          "id": "c.simulation-assumption-risk",
          "label": "Fatness of the tails in the simulation",
          "dir": "down"
        },
        {
          "id": "c.monte-carlo-simulation",
          "label": "Crash paths in the 10,000 futures",
          "dir": "down",
          "why": "A neat bell curve makes extreme moves very rare."
        },
        {
          "id": "c.tail-loss-severity",
          "label": "Reported tail loss probability and severity",
          "dir": "down",
          "via": "P(\\text{loss} > L) \\approx \\frac{\\text{number of paths with loss} > L}{N}",
          "why": "Fewer bad paths give a smaller count and a smaller average loss."
        },
        {
          "id": "c.scenario-stress-testing",
          "label": "Margin cash planned for a crash",
          "dir": "down",
          "why": "The report looks calm, so the desk prepares too little cash until a real crash comes."
        }
      ],
      "holds": "The positions, the number of paths, and the average volatility stay the same.",
      "trap": "Fat tails are real. The volatility smile prices them. A simulation is only as good as its assumptions.",
      "exam": {
        "kind": "theory",
        "q": "A risk team runs 10,000 simulated futures from a normal distribution. The report shows a very small chance of a large loss. Explain why the committee can be misled.",
        "a": "Extreme moves happen more often than a bell curve predicts. A normal simulation contains almost no crash paths. Thus the tail loss probability and the average tail loss are both too low, and the desk plans too little margin cash. Add fat tails and named scenarios, such as a March 2020 replay, to the test."
      }
    },
    {
      "id": "w13-more-trees",
      "title": "If you replace one deep tree with a forest of many trees",
      "topic": "Models and data",
      "steps": [
        {
          "id": "c.random-forest",
          "label": "Number of trees averaged",
          "dir": "up"
        },
        {
          "id": "c.decision-tree",
          "label": "Jumps in the forecast",
          "dir": "down",
          "why": "Each tree chases different noise. The errors are not perfectly related, so they partly cancel in the average."
        },
        {
          "id": "c.overfitting",
          "label": "Overfitting",
          "dir": "down",
          "why": "Week 11: the average follows the underlying pattern, not chance events."
        },
        {
          "id": "c.out-of-sample-testing",
          "label": "Error on unseen days",
          "dir": "down",
          "why": "Week 11: a model that learned less noise does better on data that it did not see."
        }
      ],
      "holds": "Each single tree is no more accurate than before.",
      "trap": "This is Week 5 diversification applied to models. It works only because the tree errors are not perfectly correlated.",
      "exam": {
        "kind": "theory",
        "q": "A single deep decision tree fits past volatility almost perfectly but its forecasts jump from day to day. Why does an average of 60 trees, each trained on a random sample, forecast better?",
        "a": "A deep tree memorises chance events, so it overfits. The 60 trees chase different noise, and their errors are not perfectly related. In the average, the errors partly cancel, as in a diversified portfolio. The forest is smoother and has a lower error out of sample, although no single tree improved."
      }
    }
  ]
};
