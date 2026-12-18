// Week 11 notes, schema v2. Source: _work/v2-spec/week-11.mjs. Built by scripts/finance-v2-convert.mjs from _work/v1/week-11.js. Edit the spec, not this file.
window.FIN_NOTES = window.FIN_NOTES || { weeks: {} };
window.FIN_NOTES.weeks["week-11"] = {
  "week": 11,
  "title": "Data Science and Financial Modelling Applications and Cases (Equity)",
  "module": "Data science and financial modelling",
  "overview": "Can a machine give a better expected return than the three inputs of the Capital Asset Pricing Model (CAPM)? This week opens the Week 6 regression box, adds statistics and Bayes' theorem, and sorts machine learning into three families. Then it upgrades each Week 5 and 6 input: expected return, correlation, and beta.",
  "bigIdeas": [
    {
      "text": "Every number from data is an estimate with sampling noise. The standard error, a hypothesis test, and Bayes' theorem show how far to trust it.",
      "sections": [
        "w11-statistics",
        "w11-hypothesis-test",
        "w11-bayes",
        "w11-base-rate"
      ]
    },
    {
      "text": "Regression is the base of machine learning. Least squares fits the line, R-squared scores it, and overfitting is the main danger.",
      "sections": [
        "w11-regression",
        "w11-least-squares",
        "w11-multiple-regression",
        "w11-ml-vocabulary",
        "w11-three-families"
      ]
    },
    {
      "text": "Machine learning keeps the finance questions and improves the inputs: a return ranking, a correlation that depends on the regime, and a rolling beta.",
      "sections": [
        "w11-meera-case",
        "w11-markowitz",
        "w11-return-ranking",
        "w11-correlation",
        "w11-rolling-beta"
      ]
    },
    {
      "text": "An option premium is intrinsic value plus time value. A long call loses at most the premium and breaks even at the strike price plus the premium.",
      "sections": [
        "w11-live-options",
        "w11-live-long-call"
      ]
    }
  ],
  "storyline": [
    {
      "section": "w11-meera-case",
      "text": "Meera wants a better expected return than the three inputs of CAPM give. A machine can use about 100 inputs, but first we must know how data behaves."
    },
    {
      "section": "w11-statistics",
      "text": "Every estimate carries sampling noise. A hypothesis test and Bayes' theorem judge whether a pattern is real, so the next step is a model that learns from data."
    },
    {
      "section": "w11-regression",
      "text": "Linear regression is that model. It names beta, alpha, and the residual, and least squares fits the line."
    },
    {
      "section": "w11-multiple-regression",
      "text": "More inputs fit the past better, so overfitting appears. Machine learning sorts its methods into three families and feeds on structured and unstructured data."
    },
    {
      "section": "w11-technique-ladder",
      "text": "The ladder shows which technique answers which finance problem. Then we return to portfolio theory, whose inputs are noisy."
    },
    {
      "section": "w11-markowitz",
      "text": "Portfolio theory is correct but its inputs are estimates. The next three sections upgrade expected return, correlation, and beta in turn."
    },
    {
      "section": "w11-rolling-beta",
      "text": "A rolling beta also sets the hedge ratio of week 10. The live class then returned to options, which hedges use."
    },
    {
      "section": "w11-live-options",
      "text": "An option premium is intrinsic value plus time value. The long call payoff shows its maximum loss and its break-even."
    }
  ],
  "detailed": {
    "sections": [
      {
        "id": "w11-meera-case",
        "conceptIds": [
          "c.ex-meera-500-crore-decision",
          "c.machine-learning"
        ],
        "heading": "Machine learning answers the CAPM question from about 100 inputs",
        "takeaway": "Machine learning gives the same kind of answer as CAPM, an expected return. It learns that answer from about 100 inputs.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Meera, the fund manager from Week 10, helps manage Rs 5,000 crore. Should she put another Rs 500 crore into Reliance Industries? <b>Machine learning in finance</b> lets a computer learn from data how many inputs link to one output."
          },
          {
            "type": "compare",
            "label": "Two engines for one question",
            "headers": [
              "",
              "CAPM engine (Week 5)",
              "Machine learning engine (Week 11)"
            ],
            "rows": [
              [
                "Inputs",
                "3: risk-free rate, beta, market risk premium",
                "About 100: ratios, flows, oil, currency, news tone"
              ],
              [
                "Output",
                "Expected (required) return",
                "Expected return, the same kind of answer"
              ],
              [
                "Limit that shaped it",
                "Slow computers, little data",
                "Data quality and noise"
              ],
              [
                "Question",
                "What return should Meera expect?",
                "Unchanged"
              ]
            ]
          },
          {
            "type": "list",
            "label": "What the desk wants",
            "items": [
              "50 to 100 factors: company ratios such as P/E, return on equity, debt, and promoter holding, plus flows, oil, the rupee-dollar rate, and news tone.",
              "The machine does the number work. The finance professional keeps the judgement and the decision."
            ]
          },
          {
            "type": "example",
            "title": "Meera's desk today, without machine learning",
            "steps": [
              "Meera reads a small part of the morning news. Nobody can read all of it.",
              "Two analysts update only a few holdings in detail.",
              "The risk team works mainly with historical data."
            ],
            "result": "By the opening bell, the desk has used a small fraction of the available information. The rest of the week improves one part of this process at a time."
          },
          {
            "type": "mistakes",
            "items": [
              "Machine learning does not change the financial objective. It changes the speed, scale, and depth at which the same principles are applied.",
              "The founders of modern finance were not less intelligent. Few variables were a sensible choice under slow computers and limited data."
            ]
          }
        ],
        "background": "The committee meets at 9 a.m. In 1952 a study of 50 shares took months. In 1964 one regression needed overnight mainframe time. The case starts from CAPM (Week 5) and the same Meera who hedged with Nifty futures in Week 10."
      },
      {
        "id": "w11-statistics",
        "conceptIds": [
          "c.inferential-statistics",
          "c.population-and-sample",
          "c.sampling-noise",
          "c.standard-error"
        ],
        "heading": "Every number from data is the truth plus noise",
        "takeaway": "A sample gives an estimate of the truth plus sampling noise. The standard error measures the noise and halves with four times the data.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Inferential statistics draws conclusions about a large unseen <b>population</b> from a smaller <b>sample</b>. The population is how Reliance would perform in every possible month. The sample is the 60 monthly returns in your Excel sheet. The Week 5 average, the Week 5 sigma, and the Week 6 SLOPE beta all come from samples."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Estimate",
                "latex": "\\text{Estimate} = \\text{Truth} + \\text{Sampling noise}"
              },
              {
                "label": "Standard error of an average return",
                "latex": "SE = \\frac{\\sigma}{\\sqrt{t}}",
                "where": [
                  "\\(\\sigma\\): annual volatility of the stock",
                  "\\(t\\): years of data"
                ]
              }
            ]
          },
          {
            "type": "example",
            "title": "How far can a 5-year average land from a true 12%?",
            "given": "True expected return 12% (never observable). Volatility 30% a year. 5 years (60 months) of data.",
            "steps": [
              "SE = 30% / \\(\\sqrt{5}\\) = 30% / 2.236 = 13.4%.",
              "About 95% of 5-year estimates fall within 12% ± 1.96 × 13.4%, that is from -14.3% to 38.3%.",
              "An unlucky sample reports 4%. A lucky one reports 20%. Each is only 0.6 standard errors from 12%.",
              "With 20 years: SE = 30% / \\(\\sqrt{20}\\) = 6.7%. Four times the data halves the error."
            ],
            "result": "Analyst A (2015 to 2019) finds 4%. Analyst B (2019 to 2023) finds 20%. Neither has found the true return. Both have noisy estimates."
          },
          {
            "type": "visual",
            "widget": "bellCurve",
            "title": "A 5-year average can land anywhere from about -14% to 38% when the truth is 12%",
            "caption": "Spread of the average return over many replays of history, with 30% volatility. In the labels, σ is the standard error of the average, not the 30% stock volatility.",
            "conceptIds": [
              "c.sampling-noise",
              "c.standard-error"
            ],
            "alt": "Two bell curves centred on a true return of 12%. The 5-year curve has a standard error of 13.4% and is wide. The 20-year curve has 6.7% and is half as wide.",
            "params": {
              "series": [
                {
                  "label": "5 years of data",
                  "mean": 12,
                  "sd": 13.4,
                  "role": "risk"
                },
                {
                  "label": "20 years of data",
                  "mean": 12,
                  "sd": 6.7,
                  "role": "context"
                }
              ],
              "xLabel": "Estimated average return (% a year)",
              "domain": [
                -35,
                60
              ],
              "control": {
                "series": 0,
                "label": "Standard error of the short sample",
                "min": 5,
                "max": 30,
                "step": 0.1
              }
            }
          },
          {
            "type": "list",
            "label": "Reading the standard error",
            "items": [
              "Four times the data halves the standard error.",
              "Older data does not always help. The Reliance of 2010 is not the Reliance of today."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The video says 7 heads in 10 fair flips happens more often than once in 6 experiments. That is true for 7 or more heads (176 / 1,024 = 17.2%). Exactly 7 heads has 120 / 1,024 = 11.7%.",
              "The lesson explorer uses 60 months and annual volatility. The formula uses t in years, so 60 months gives t = 5.",
              "A fair data process can still give a sample average far from the truth."
            ]
          }
        ]
      },
      {
        "id": "w11-hypothesis-test",
        "conceptIds": [
          "c.hypothesis-test"
        ],
        "heading": "Can pure chance give this result?",
        "takeaway": "A hypothesis test asks if a pattern is real or could come from chance. A perfect record among many players is expected.",
        "blocks": [
          {
            "type": "example",
            "title": "500 coin-flipping fund managers",
            "given": "500 managers. Each year a fair coin decides if a manager beats the market.",
            "steps": [
              "Probability of 5 wins in a row = \\(0.5^5\\) = 1 / 32.",
              "Expected number with a perfect 5-year record = 500 / 32 = 15.6."
            ],
            "result": "About 15 managers beat the market every year by luck alone. They look skilled and speak with confidence."
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Data always shows patterns. Some come from luck. A winning record or a good back test (a trial of a strategy on past data) proves nothing until you rule out chance."
          },
          {
            "type": "steps",
            "label": "The test in three steps",
            "items": [
              "State the boring explanation first: pure chance.",
              "Ask how often chance alone gives a result this good.",
              "Believe the pattern only if chance rarely gives it."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "A perfect record among many players is expected, not surprising. Count the players before you praise the winner."
            ]
          }
        ],
        "background": "Week 13 develops this idea."
      },
      {
        "id": "w11-bayes",
        "conceptIds": [
          "c.bayes-theorem",
          "c.ex-star-fund-manager",
          "c.naive-bayes"
        ],
        "heading": "Bayes' theorem tells you how far to move a belief",
        "takeaway": "Bayes' theorem updates a belief. Start from what you believed (the prior), then correct it by how well the new evidence fits.",
        "builds": {
          "id": "c.hypothesis-test",
          "text": "The same 500 coin-flipping managers return. Now the question is how likely it is that a manager with a record is skilled."
        },
        "blocks": [
          {
            "type": "list",
            "label": "Three parts",
            "ordered": true,
            "hook": "Multiply prior by likelihood, then scale so the probabilities add to 1.",
            "items": [
              "<b>Prior:</b> what you believed before the evidence.",
              "<b>Likelihood:</b> how well the evidence fits each explanation.",
              "<b>Posterior:</b> the updated belief."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Bayes' theorem",
                "latex": "P(H \\mid E) = \\frac{P(E \\mid H)\\,P(H)}{P(E)}",
                "where": [
                  "\\(H\\): the explanation, for example 'the manager is skilled'",
                  "\\(E\\): the evidence, for example a 5-year winning record"
                ]
              },
              {
                "label": "Proportional form",
                "latex": "\\text{Posterior} \\propto \\text{Prior} \\times \\text{Likelihood}"
              }
            ]
          },
          {
            "type": "example",
            "title": "The star fund manager illusion",
            "given": "500 managers. 5% (25) are skilled and win 9 years in 10. 475 are unskilled and win like a fair coin.",
            "steps": [
              "Skilled managers with 5 wins: 25 × \\(0.9^5\\) = 25 × 0.590 = 14.8.",
              "Lucky managers with 5 wins: 475 × 1 / 32 = 14.8.",
              "Managers with a 5-year record: 14.8 + 14.8 = 29.6, about 30.",
              "P(skilled | record) = 14.8 / 29.6 = 50%."
            ],
            "result": "The record lifts the probability of skill from a prior of 5% to a posterior of about 50%. The evidence matters, but it does not give certainty."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "Half the managers with a perfect 5-year record are only lucky",
            "caption": "Expected number of managers out of 500 who beat the market in each of 5 years.",
            "conceptIds": [
              "c.ex-star-fund-manager",
              "c.bayes-theorem"
            ],
            "alt": "Two equal bars. About 14.8 skilled managers and about 14.8 lucky managers have a perfect 5-year record, so a record gives only about 50% confidence in skill.",
            "params": {
              "categories": [
                "Skilled, with a 5-year record",
                "Lucky, with a 5-year record"
              ],
              "values": [
                14.8,
                14.8
              ],
              "role": "risk",
              "highlight": "Lucky, with a 5-year record",
              "format": "num",
              "digits": 1,
              "xLabel": "Managers out of 500"
            }
          },
          {
            "type": "text",
            "label": "Where it is used",
            "text": "A spam filter, a credit model, and a risk model all update this way. <b>Naive Bayes</b> is a classification technique built on Bayes' theorem with a simplifying assumption. It classifies text."
          },
          {
            "type": "mistakes",
            "items": [
              "Strong claims need strong evidence. Compare an impressive back test with the many good-looking back tests that luck alone can make.",
              "The video rounds both groups to 15. The exact values are 14.76 and 14.84, and the posterior is 49.9%."
            ]
          }
        ],
        "background": "Bayes' theorem is about 260 years old. Investors get new evidence every day. The theorem tells you how far to move your belief: enough to learn, not so far that you overreact."
      },
      {
        "id": "w11-base-rate",
        "conceptIds": [
          "c.ex-crash-warning-base-rate"
        ],
        "heading": "A 90% accurate warning of a rare crash is mostly wrong",
        "takeaway": "When an event is rare, false warnings outnumber true ones. The base rate, how often the event happens, matters as much as the accuracy.",
        "builds": {
          "id": "c.bayes-theorem",
          "text": "This is Bayes' theorem with counts instead of probabilities."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A model claims 90% accuracy. Crashes happen in 2% of months. The model warns this month. Work with counts, not percentages."
          },
          {
            "type": "example",
            "title": "Count the warnings in 1,000 months",
            "given": "Base rate 2%. The model catches 90% of crashes. It gives a false warning in 10% of calm months.",
            "steps": [
              "Crash months = 2% × 1,000 = 20. True warnings = 90% × 20 = 18.",
              "Calm months = 980. False warnings = 10% × 980 = 98.",
              "All warnings = 18 + 98 = 116.",
              "P(crash | warning) = 18 / 116 = 15.5%."
            ],
            "result": "About 16%. A '90% accurate' warning is wrong about 5 times in 6 (98 / 116 = 84.5%)."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "Of 116 warnings, 98 are false: more than 5 false for each true one",
            "caption": "Warnings from a 90% accurate crash model over 1,000 months when crashes happen in 2% of months.",
            "conceptIds": [
              "c.ex-crash-warning-base-rate",
              "c.bayes-theorem"
            ],
            "alt": "Bars of 18 correct warnings and 98 false warnings, 116 warnings in all. Only 18 of 116 warnings, about 16%, come before a real crash.",
            "params": {
              "categories": [
                "Correct warnings: a crash follows",
                "False warnings: no crash"
              ],
              "values": [
                18,
                98
              ],
              "role": "risk",
              "highlight": "False warnings: no crash",
              "format": "num",
              "digits": 0,
              "xLabel": "Warnings in 1,000 months"
            }
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Crash given a warning",
                "latex": "P(\\text{crash} \\mid \\text{warning}) = \\frac{0.9 \\times 0.02}{0.9 \\times 0.02 + 0.1 \\times 0.98} = \\frac{18}{116}"
              }
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "A warning is a reason to investigate, not an instruction to sell.",
              "Do not confuse P(warning | crash) = 90% with P(crash | warning) = 15.5%."
            ]
          }
        ]
      },
      {
        "id": "w11-regression",
        "conceptIds": [
          "c.linear-regression",
          "c.regression-alpha",
          "c.residual",
          "c.ex-zomato-regression-prediction"
        ],
        "heading": "Linear regression fits one line, and its slope is beta",
        "takeaway": "Linear regression finds the line closest to all the points. The slope is beta, the intercept is alpha, and the gaps are residuals.",
        "builds": {
          "id": "c.regression-beta",
          "text": "Week 6 used =SLOPE to get beta. Regression opens that box and names its parts."
        },
        "blocks": [
          {
            "type": "visual",
            "widget": "scatter",
            "title": "The best-fit line through the monthly points has slope 1.30: that slope is beta",
            "caption": "Twelve illustrative monthly points for a Zomato-style stock against the Nifty, built so that the least-squares line has alpha 0.20% and beta 1.30.",
            "conceptIds": [
              "c.linear-regression",
              "c.regression-alpha",
              "c.residual"
            ],
            "alt": "Scatter of 12 months of stock return against market return with an upward fitted line. The line is y = 0.20 + 1.30x, so the stock moves about 1.3% for each 1% market move.",
            "params": {
              "points": [
                {
                  "x": -6.5,
                  "y": -9.8
                },
                {
                  "x": -4.8,
                  "y": -3.2
                },
                {
                  "x": -3.6,
                  "y": -7.4
                },
                {
                  "x": -2.2,
                  "y": -1.3
                },
                {
                  "x": -1.4,
                  "y": 1.9
                },
                {
                  "x": -0.5,
                  "y": -2.9
                },
                {
                  "x": 0.6,
                  "y": 0.2
                },
                {
                  "x": 1.5,
                  "y": 5
                },
                {
                  "x": 2.4,
                  "y": -0.3
                },
                {
                  "x": 3.3,
                  "y": 5.9
                },
                {
                  "x": 4.6,
                  "y": 3.8
                },
                {
                  "x": 6.1,
                  "y": 9.9
                }
              ],
              "xLabel": "Nifty monthly return (%)",
              "yLabel": "Stock monthly return (%)",
              "fit": true,
              "format": "pct",
              "digits": 0,
              "fitLabel": "Slope = beta",
              "readout": "Least-squares line: return = 0.20% + 1.30 × market return. These illustrative points give R-squared 0.79."
            }
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Plot 60 months: the Nifty return on x and the Zomato return on y. Linear regression draws the one straight line that passes closest to all the points."
          },
          {
            "type": "list",
            "label": "Read the line",
            "items": [
              "<b>Slope 1.30:</b> a 1% market move goes with about a 1.30% move in Zomato.",
              "<b>Alpha:</b> the estimated return in a month when the market return is 0.",
              "<b>Residual:</b> the gap from a point to the line. The market does not explain it. Results or a regulatory event can cause it.",
              "The line is systematic risk. The residual is unsystematic risk, which diversification removes.",
              "To predict, put next month's expected market return into the line."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Market model regression",
                "latex": "R_i = \\alpha + \\beta R_m + \\varepsilon",
                "where": [
                  "\\(\\alpha\\): intercept (alpha)",
                  "\\(\\beta\\): slope (beta)",
                  "\\(\\varepsilon\\): residual (error term)"
                ]
              },
              {
                "label": "Prediction",
                "latex": "\\hat{R}_i = \\alpha + \\beta\\, E(R_m)"
              }
            ]
          },
          {
            "type": "example",
            "title": "Predict Zomato's return, then find the residual",
            "given": "Alpha = 0.2%, beta = 1.3. Market expected to rise 2% next month. Actual Zomato return = 4%.",
            "steps": [
              "Beta × market = 1.3 × 2% = 2.6%.",
              "Predicted return = 0.2% + 2.6% = 2.8%.",
              "Residual = actual - predicted = 4% - 2.8% = 1.2%."
            ],
            "result": "The model predicts 2.8%. The extra 1.2% is company-specific news: unsystematic risk."
          },
          {
            "type": "mistakes",
            "items": [
              "The residual is not an analyst's mistake. It is the company-specific part of the return.",
              "Alpha here is the regression intercept. Week 6 Jensen's alpha measures the same idea against the CAPM line."
            ]
          }
        ],
        "background": "This is the Week 6 regression beta with its parts named. The residual and the line split the Week 5 total risk."
      },
      {
        "id": "w11-least-squares",
        "conceptIds": [
          "c.least-squares",
          "c.r-squared",
          "c.excel-regression-functions"
        ],
        "heading": "Least squares picks the line, and R-squared says how much it explains",
        "takeaway": "Least squares picks the line with the smallest sum of squared residuals. R-squared is the share of movement that the line explains.",
        "blocks": [
          {
            "type": "steps",
            "label": "How least squares picks the line",
            "items": [
              "Measure each residual for a candidate line.",
              "Square each residual. Squares stop positive and negative errors from cancelling, and they weight large errors more.",
              "Add the squares and pick the line with the smallest total."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Least squares objective",
                "latex": "\\min_{\\alpha,\\beta} \\sum_{t=1}^{n} \\left(R_{i,t} - \\alpha - \\beta R_{m,t}\\right)^2"
              },
              {
                "label": "R-squared",
                "latex": "R^2 = 1 - \\frac{\\sum \\varepsilon_t^2}{\\sum (R_{i,t} - \\bar{R}_i)^2}"
              }
            ]
          },
          {
            "type": "text",
            "label": "Read R-squared",
            "text": "R-squared is a risk split. The explained part is systematic. The rest is unsystematic."
          },
          {
            "type": "example",
            "title": "Read an R-squared of 0.45",
            "given": "Zomato regression on the Nifty, R-squared = 0.45.",
            "steps": [
              "Explained by the market: 0.45 = 45%.",
              "Unexplained: 1 - 0.45 = 0.55 = 55%."
            ],
            "result": "About 45% of Zomato's movement is systematic. The other 55% is company-specific and other factors."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "R-squared 0.45 means the market explains less than half of Zomato's movement",
            "caption": "The lesson example splits total movement into the part on the regression line and the part in the residuals.",
            "conceptIds": [
              "c.r-squared",
              "c.systematic-risk",
              "c.unsystematic-risk"
            ],
            "alt": "Two bars. 45% of the stock's movement is explained by the market, which is systematic. 55% sits in the residuals, which is unsystematic.",
            "params": {
              "categories": [
                "Explained by the market (systematic)",
                "In the residuals (unsystematic)"
              ],
              "values": [
                45,
                55
              ],
              "role": "market",
              "highlight": "Explained by the market (systematic)",
              "format": "pct",
              "digits": 0,
              "xLabel": "Share of total movement (%)"
            }
          },
          {
            "type": "compare",
            "label": "Excel functions and their machine learning versions",
            "headers": [
              "Excel function",
              "What it gives",
              "Machine learning version"
            ],
            "rows": [
              [
                "AVERAGE",
                "Sample mean return",
                "Return ranking models that respect noise"
              ],
              [
                "STDEV",
                "Spread of returns (risk)",
                "Volatility forecasting"
              ],
              [
                "CORREL",
                "Correlation of two stocks",
                "Live correlation maps across many assets"
              ],
              [
                "SLOPE, INTERCEPT",
                "Beta and alpha",
                "Regression with many inputs"
              ],
              [
                "RSQ",
                "R-squared",
                "Goodness of fit, tested on unseen data"
              ],
              [
                "LINEST, Data Analysis ToolPak",
                "All statistics, with standard errors",
                "Regularised regression"
              ],
              [
                "TREND, FORECAST",
                "Predictions from the fitted line",
                "Models that rank hundreds of shares every night"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The standard errors that LINEST reports measure sampling noise in alpha and beta. A beta of 1.30 is an estimate, not a fact.",
              "A low R-squared does not make beta wrong. It means that most of the risk is company-specific, which diversification can remove."
            ]
          }
        ],
        "background": "The method is more than 200 years old and first tracked planets."
      },
      {
        "id": "w11-multiple-regression",
        "conceptIds": [
          "c.multiple-regression",
          "c.regression-assumptions"
        ],
        "heading": "Multiple regression uses many inputs at once",
        "takeaway": "Multiple regression adds more inputs to the line. Each coefficient is a weight that the model learns.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Inputs can be momentum, valuation, size, profitability, and institutional ownership. Least squares fits all the weights together. The market return explains only part of a stock, so more inputs explain more."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Multiple regression",
                "latex": "y = b_0 + b_1 x_1 + b_2 x_2 + \\cdots + b_k x_k + \\varepsilon"
              }
            ]
          },
          {
            "type": "list",
            "label": "Assumptions of simple linear regression",
            "ordered": true,
            "items": [
              "A straight line fits.",
              "The data process stays stable.",
              "The errors are random noise."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Flexible models still face the other two problems: data that changes over time and hidden patterns in the errors.",
              "The stable-process assumption fails when beta drifts. The rolling beta section later this week fixes this."
            ]
          }
        ],
        "background": "Multiple regression is the first rung on the ladder to advanced machine learning. Econometrics tests the assumptions. Machine learning often relaxes the first one and lets the fit use curves and bends."
      },
      {
        "id": "w11-ml-vocabulary",
        "conceptIds": [
          "c.ml-vocabulary",
          "c.overfitting"
        ],
        "heading": "Machine learning renames ideas that you already know",
        "takeaway": "Linear regression is already machine learning. Most new words in this field are new names for finance ideas.",
        "blocks": [
          {
            "type": "compare",
            "label": "Finance term and machine learning term",
            "headers": [
              "Finance term",
              "Machine learning term"
            ],
            "rows": [
              [
                "Dependent variable (the return to predict)",
                "Target or label"
              ],
              [
                "Independent variables (market return, P/E, oil price)",
                "Features"
              ],
              [
                "Estimate the regression",
                "Train the model"
              ],
              [
                "Coefficients",
                "Weights"
              ],
              [
                "Fitted value",
                "Prediction"
              ],
              [
                "Error term, residual",
                "Error, residual"
              ],
              [
                "R-squared",
                "One measure of goodness of fit"
              ],
              [
                "Data mining",
                "Overfitting"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Three new words",
            "items": [
              "<b>Data-driven model:</b> it learns its rules from data, for example a worst-case loss from 500 days of returns.",
              "<b>Algorithm:</b> a fixed recipe of steps, for example the Nifty index inclusion rules.",
              "<b>Overfitting:</b> the model memorises the past instead of learning a pattern that lasts. Finance calls it data mining."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "An overfitted model looks excellent on the data that built it and fails on new data. Week 13 studies overfitting in detail.",
              "In machine learning, a model is judged on data that it did not see in training, not on its R-squared in the sample."
            ]
          }
        ],
        "background": "Most of the fear of this field comes from new words, not new substance. A small dictionary removes it."
      },
      {
        "id": "w11-three-families",
        "conceptIds": [
          "c.ml-three-families",
          "c.supervised-learning",
          "c.unsupervised-learning",
          "c.clustering",
          "c.ex-four-ml-tasks"
        ],
        "heading": "Name the family first: supervised, unsupervised, or reinforcement",
        "takeaway": "Machine learning has three families. Supervised learns from answers, unsupervised finds hidden structure, and reinforcement learns decisions from reward.",
        "blocks": [
          {
            "type": "visual",
            "widget": "table",
            "title": "Identify the type of answer first, and the family follows",
            "caption": "The three families with the four desk tasks from the lesson.",
            "conceptIds": [
              "c.ml-three-families",
              "c.supervised-learning",
              "c.unsupervised-learning",
              "c.ex-four-ml-tasks"
            ],
            "alt": "A table of the three families. Supervised covers beta forecasts and dividend cuts. Unsupervised covers grouping stocks. Reinforcement covers spreading a buy order.",
            "headers": [
              "Family",
              "What it learns from",
              "Desk task"
            ],
            "rows": [
              [
                "Supervised",
                "Past examples with answers",
                "Next-quarter beta, dividend cuts"
              ],
              [
                "Unsupervised",
                "Data with no answers",
                "Group 80 stocks into families"
              ],
              [
                "Reinforcement",
                "Trial, error, and reward",
                "Spread a Rs 40 crore buy order"
              ]
            ]
          },
          {
            "type": "list",
            "label": "One picture for each family",
            "items": [
              "<b>Supervised:</b> practice questions with an answer key.",
              "<b>Unsupervised:</b> a librarian sorting 10,000 unlabelled books.",
              "<b>Reinforcement:</b> learning to ride a bicycle by trial, error, and reward."
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "<b>Clustering</b> is the main unsupervised task. It groups items by how similar they behave. On daily returns of 200 stocks it finds banks, IT, and pharma or consumer goods groups without sector labels. Your Week 6 beta calculation was supervised learning."
          },
          {
            "type": "example",
            "title": "Classify four desk tasks",
            "steps": [
              "Predict next quarter's beta for 80 stocks: supervised (a number).",
              "Group the 80 stocks into behavioural families: unsupervised (no answer key).",
              "Spread a Rs 40 crore buy order across the trading day: reinforcement (a sequence of decisions).",
              "Identify stocks that can cut their dividend: supervised (a category from past examples)."
            ],
            "result": "Two supervised, one unsupervised, one reinforcement."
          },
          {
            "type": "mistakes",
            "items": [
              "Clustering finds behavioural families that can differ from sector labels. In the lesson chart of 67 stocks, one company labelled IT trades like a consumer goods stock.",
              "Behavioural families matter for diversification. Two stocks from different sectors that move together give little Week 5 diversification benefit."
            ]
          }
        ],
        "background": "Week 13 studies reinforcement learning."
      },
      {
        "id": "w11-data",
        "conceptIds": [
          "c.data-storage-formats",
          "c.structured-unstructured-data",
          "c.sentiment-score",
          "c.alternative-data"
        ],
        "heading": "Data is the fuel, including the kind that does not fit a table",
        "takeaway": "Structured data fits rows and columns. Unstructured data does not, but machines turn text and images into numbers.",
        "blocks": [
          {
            "type": "list",
            "label": "Four terms",
            "items": [
              "<b>Structured data</b> fits rows and columns: prices, ratios, volumes.",
              "<b>Unstructured data</b> does not: news, annual reports, earnings calls, social media, satellite images.",
              "A <b>sentiment score</b> measures how positive or negative a text is, from -1 to +1.",
              "<b>Alternative data</b> is non-traditional information that machines turn into signals before results are public."
            ]
          },
          {
            "type": "compare",
            "label": "What the machine turns into a number",
            "headers": [
              "Source",
              "What the machine turns into a number"
            ],
            "rows": [
              [
                "Headlines",
                "'Profits exceeded expectations' scores +0.8. 'Margins under pressure' scores -0.5."
              ],
              [
                "Earnings calls",
                "Counts of hesitation words: 'challenging', 'uncertain', 'we hope'"
              ],
              [
                "Satellite photos of car parks",
                "Car counts that estimate sales before results"
              ],
              [
                "Shadows on oil tanks",
                "How full the tanks are"
              ]
            ]
          },
          {
            "type": "example",
            "title": "One stock's mood in one number",
            "given": "Thousands of headlines about one stock, each scored from -1 to +1.",
            "steps": [
              "Average the scores.",
              "Result: +0.3."
            ],
            "result": "A live sign of mildly positive mood, updated through the day for every stock at once."
          },
          {
            "type": "list",
            "label": "Where the data lives",
            "items": [
              "A CSV (comma-separated values) file is a plain-text table for small datasets.",
              "A database stores millions of rows. Analysts ask it questions in SQL (structured query language).",
              "An API (application programming interface) is a service counter: one program requests live data from another system."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Excel opens a CSV file easily but cannot manage 50 million rows. That is the boundary between spreadsheets and databases. Week 12 develops this skill.",
              "The video says 'My structured query language'. The product name is MySQL, a free database system.",
              "The machine is not more intelligent. It can process 50,000 documents before breakfast, and a human team struggles to follow 10 companies."
            ]
          }
        ],
        "background": "Meera has two analysts, not 200. Software now collects, cleans, and joins 100 signals for thousands of stocks every night with little human work. Language models score every headline, then average the scores into a live mood signal for each stock."
      },
      {
        "id": "w11-technique-ladder",
        "conceptIds": [
          "c.technique-ladder",
          "c.regularisation",
          "c.ex-secretive-quant-fund"
        ],
        "heading": "Weeks 11 to 13 climb a ladder of techniques",
        "takeaway": "Each technique arrives where its finance problem appears. Regularisation charges a model for complexity, so it stops trusting chance patterns.",
        "builds": {
          "id": "c.overfitting",
          "text": "Overfitting is a model that memorises the past. Regularisation is one fix for it."
        },
        "blocks": [
          {
            "type": "steps",
            "label": "The ladder of this week",
            "items": [
              "<b>Rung 1:</b> regression with many inputs.",
              "<b>Rung 2:</b> regularisation. It keeps inputs that add real information and shrinks weak or accidental ones.",
              "<b>Rung 3:</b> clustering, to build a portfolio from behavioural families.",
              "The full workflow: data preparation, training, validation, testing, deployment, and out-of-sample evaluation."
            ]
          },
          {
            "type": "text",
            "label": "Why regularisation",
            "text": "Give plain regression 50 noisy inputs and it finds chance patterns, for example 'stocks whose names begin with R did well last year'. Regularisation stops the model from trusting such patterns."
          },
          {
            "type": "compare",
            "label": "The three-week climb",
            "headers": [
              "Week",
              "Finance problem",
              "Techniques"
            ],
            "rows": [
              [
                "11",
                "Equity: returns, correlation, beta",
                "Multiple regression, regularisation, clustering"
              ],
              [
                "12",
                "Bonds and credit",
                "Principal component analysis, classification, maximum likelihood"
              ],
              [
                "13",
                "Derivatives with bent payoffs",
                "Decision trees, random forests, simulation, reinforcement learning"
              ]
            ]
          },
          {
            "type": "example",
            "title": "The secretive quantitative fund",
            "steps": [
              "A secretive American fund hired mathematicians and code breakers.",
              "It searched huge data sets for faint statistical patterns and traded them with strict discipline.",
              "It earned extraordinary returns for decades."
            ],
            "result": "Real edges exist, but they are weak: a biased coin flipped millions of times, not a crystal ball."
          },
          {
            "type": "mistakes",
            "items": [
              "Regularisation fights overfitting. It does not create information that the data does not hold."
            ]
          }
        ]
      },
      {
        "id": "w11-markowitz",
        "conceptIds": [
          "c.ex-markowitz-own-money",
          "c.optimiser-input-sensitivity"
        ],
        "heading": "The theory is correct, but its inputs are noisy estimates",
        "takeaway": "Small errors in the estimated inputs make a portfolio optimiser give unstable portfolios. Machine learning improves the inputs, not the theory.",
        "blocks": [
          {
            "type": "visual",
            "widget": "table",
            "title": "Week 11 upgrades the three inputs that Weeks 5 and 6 treated as facts",
            "caption": "The bridge from earlier weeks: each old estimate, its hidden assumption, and its machine learning upgrade.",
            "conceptIds": [
              "c.optimiser-input-sensitivity",
              "c.ml-expected-return-ranking",
              "c.regime-dependent-correlation",
              "c.rolling-beta"
            ],
            "alt": "A table of three inputs. The Week 5 average return becomes a return ranking. The fixed Week 5 correlation becomes regime-dependent correlation. The Week 6 SLOPE beta becomes rolling beta.",
            "headers": [
              "Input",
              "Week 11 upgrade",
              "Old method and its hidden assumption"
            ],
            "rows": [
              [
                "Expected return",
                "<b>Return ranking</b>",
                "60-month average (Week 5). Assumes that 60 noisy numbers are enough."
              ],
              [
                "Correlation",
                "<b>Regime-dependent correlation</b>",
                "CORREL on 5 years (Week 6). Assumes that the past continues."
              ],
              [
                "Beta",
                "<b>Rolling beta</b>",
                "SLOPE once (Week 6). Assumes that beta is fixed."
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Harry Markowitz invented portfolio optimisation and the efficient frontier (Week 5). For his own retirement savings, he put half in stocks and half in bonds, to limit regret. The mathematics is correct. The problem is the estimated returns, correlations, and betas that go in."
          },
          {
            "type": "list",
            "label": "How the week upgrades each input",
            "items": [
              "Every layer of the Week 5 and 6 pyramid rests on estimates from historical data, each with sampling noise.",
              "For each input, follow three steps: the traditional method, its hidden assumption, and the machine learning fix."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "This is not a criticism of Markowitz. A model can be mathematically correct while its inputs cannot be trusted.",
              "Garbage in, garbage out: an optimiser fed a noisy average return puts too much weight on the stock that was lucky in the sample."
            ]
          }
        ],
        "background": "The next three sections fix the Week 5 expected return, the Week 5 correlation, and the Week 6 beta in turn. Recall the Week 5 and 6 pyramid: returns and risk at the base, then correlation and diversification, then the efficient frontier, then CAPM."
      },
      {
        "id": "w11-return-ranking",
        "conceptIds": [
          "c.ml-expected-return-ranking",
          "c.out-of-sample-testing"
        ],
        "heading": "Input 1: expected return becomes an honest ranking",
        "takeaway": "Machine learning ranks stocks instead of forecasting exact returns. Judge the ranking on data that the model did not see in training.",
        "blocks": [
          {
            "type": "compare",
            "label": "Old method and machine learning fix",
            "headers": [
              "",
              "Traditional method (Week 5)",
              "Machine learning fix"
            ],
            "rows": [
              [
                "Method",
                "Add 60 monthly returns and divide by 60.",
                "Learn from thousands of stocks and years, then rank."
              ],
              [
                "Hidden assumption",
                "60 noisy numbers give a reliable estimate.",
                "Exact returns are too noisy, so rank instead."
              ],
              [
                "Honest output",
                "Reliance will earn 14.2%.",
                "Reliance ranks among the stronger group on current signals."
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Expected return is one of the noisiest numbers in finance. A ranking by 60-month averages is only a little better than an alphabetical ranking, and one strong quarter moves the average. <b>Out-of-sample testing</b> uses data that the model did not see in training."
          },
          {
            "type": "example",
            "title": "Meera's desk with a ranking model",
            "steps": [
              "Before: two analysts reviewed 20 of 80 holdings. The other 60 stayed on 'hold' for lack of time.",
              "Now: a model ranks all 80 holdings every night, with reasons.",
              "The analysts focus on the top and the bottom of the list."
            ],
            "result": "The machine proposes. The human decides."
          },
          {
            "type": "mistakes",
            "items": [
              "A vendor says that the model picked the best stock in each of the last 3 years. Three wins can be luck, like the coin-flipping managers. Ask how well it ranked all stocks over many years on unseen data.",
              "A small real edge repeated across thousands of unseen predictions beats a few dramatic winners.",
              "No model removes noise. Machine learning cannot create information where none exists."
            ]
          }
        ]
      },
      {
        "id": "w11-correlation",
        "conceptIds": [
          "c.correlation-heat-map",
          "c.regime-dependent-correlation",
          "c.ex-quant-crisis-2007",
          "c.ex-panic-day-four-screens"
        ],
        "heading": "Input 2: correlation rises in a panic",
        "takeaway": "Correlations between stocks are not fixed. They rise sharply in a panic, when diversification is needed most.",
        "builds": {
          "id": "c.correlation-matrix",
          "text": "Week 6 built the correlation matrix from five years of history. This section asks if those numbers stay fixed."
        },
        "blocks": [
          {
            "type": "visual",
            "widget": "bar",
            "title": "Under stress, average correlation doubles and diversification weakens",
            "caption": "Meera's portfolio: one fixed estimate against the calm and stressed regime estimates from the lesson.",
            "conceptIds": [
              "c.regime-dependent-correlation",
              "c.correlation"
            ],
            "alt": "Bars of average correlation: one fixed estimate 0.40, calm regime 0.35, stressed regime 0.70. The stressed value is double the calm value.",
            "params": {
              "categories": [
                "One fixed estimate",
                "Calm regime",
                "Stressed regime"
              ],
              "values": [
                0.4,
                0.35,
                0.7
              ],
              "role": "risk",
              "highlight": "Stressed regime",
              "format": "num",
              "digits": 2,
              "xLabel": "Average pairwise correlation"
            }
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "A <b>correlation heat map</b> is a colour-coded grid with one cell for each pair of stocks: red for high correlation, green for low. Four banks form a red block near 0.75, and three IT companies form another. The green gaps between blocks give diversification."
          },
          {
            "type": "list",
            "label": "Old method and new method",
            "items": [
              "Old: =CORREL on 5 years of history, treated as fixed. It assumes that the past continues.",
              "New: classify the market as calm, uncertain, or stressed. Use a correlation map for that state. This is <b>regime-dependent correlation</b>."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Unique pairs in a portfolio of N stocks",
                "latex": "\\text{Pairs} = \\frac{N(N-1)}{2}"
              }
            ]
          },
          {
            "type": "example",
            "title": "Meera's correlation report, old and new",
            "given": "Portfolio of 100 stocks.",
            "steps": [
              "Pairs = 100 × 99 / 2 = 4,950. Nobody can read 4,950 numbers, so the team reads a heat map.",
              "Old report: average correlation 0.4, one fixed number.",
              "New report: about 0.35 in current calm conditions, about 0.7 under stress."
            ],
            "result": "The new report shows how much protection diversification gives in each regime."
          },
          {
            "type": "compare",
            "label": "Four screens on a panic day",
            "headers": [
              "Screen on a panic day",
              "What it shows"
            ],
            "rows": [
              [
                "1. Nifty 50",
                "Falls all day and closes about 6% lower"
              ],
              [
                "2. Machine sentiment",
                "Falls from mildly positive to deeply negative hours before the worst fall"
              ],
              [
                "3. Foreign institutional flows",
                "Buying on Monday and Tuesday, then thousands of crore out from Wednesday"
              ],
              [
                "4. Volume",
                "About 4 times normal, much of it automated"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "A fixed 5-year CORREL number hides the rise in a crisis. In March 2020, shares that usually behave differently fell together for some weeks.",
              "August 2007: some quantitative funds lost heavily in a few days while the market moved much less. The dangerous correlation was between strategies, because many funds held the same positions. Ask: who else owns what we own?",
              "Read the four screens together. Fear spreads through language and news first, then capital flows, then prices and automated volume."
            ]
          }
        ]
      },
      {
        "id": "w11-rolling-beta",
        "conceptIds": [
          "c.rolling-beta",
          "c.beta-forecasting"
        ],
        "heading": "Input 3: beta is a pulse, not a photograph",
        "takeaway": "Beta drifts as a business, its debt, and the market change. Re-estimate it on a moving window instead of once.",
        "builds": {
          "id": "c.regression-beta",
          "text": "Week 6 computed beta once with SLOPE. A rolling beta repeats that calculation on a moving window."
        },
        "blocks": [
          {
            "type": "visual",
            "widget": "line",
            "title": "A rolling beta drifts and spikes in a crisis while the 5-year beta stays flat",
            "caption": "Illustrative Reliance-style 1-year rolling beta over 10 years, against one static 5-year beta.",
            "conceptIds": [
              "c.rolling-beta",
              "c.beta"
            ],
            "alt": "The rolling beta rises from 0.92 in 2015, spikes to 1.48 in the 2020 crisis, and ends at 1.18. The static beta is a flat line at 1.10.",
            "params": {
              "x": [
                "'15",
                "'16",
                "'17",
                "'18",
                "'19",
                "'20",
                "'21",
                "'22",
                "'23",
                "'24"
              ],
              "series": [
                {
                  "label": "Rolling 1-year beta",
                  "values": [
                    0.92,
                    0.98,
                    1.02,
                    1.08,
                    1.12,
                    1.48,
                    1.3,
                    1.16,
                    1.14,
                    1.18
                  ],
                  "role": "market"
                },
                {
                  "label": "Static 5-year beta",
                  "values": [
                    1.1,
                    1.1,
                    1.1,
                    1.1,
                    1.1,
                    1.1,
                    1.1,
                    1.1,
                    1.1,
                    1.1
                  ],
                  "role": "context"
                }
              ],
              "xLabel": "Year (2015 to 2024)",
              "yLabel": "Beta",
              "yFormat": "num",
              "digits": 2,
              "emphasis": 0
            }
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "<b>Rolling beta</b> re-estimates beta on a recent window, like GPS on a moving car instead of a photo of where it was parked. <b>Beta forecasting</b> predicts next quarter's beta from debt, size, industry, and recent market behaviour."
          },
          {
            "type": "list",
            "label": "Ways to keep beta current",
            "items": [
              "Recalculate on a recent rolling window. It responds faster but still reacts after the change.",
              "Give more weight to recent data. It still looks backward.",
              "Forecast beta. Higher debt raises beta, and extreme betas drift back toward normal."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Rolling beta over window w",
                "latex": "\\beta_t^{(w)} = \\frac{\\operatorname{Cov}(r_s, r_m)}{\\operatorname{Var}(r_m)}",
                "where": [
                  "Computed over the trailing \\(w\\) months only",
                  "This is the Week 6 SLOPE, applied to a moving window"
                ]
              }
            ]
          },
          {
            "type": "example",
            "title": "Static and dynamic views of Reliance",
            "steps": [
              "Static view: beta 1.1, one number from old data.",
              "Dynamic view: about 1.18 today, expected near 1.10 next quarter, with named drivers.",
              "Old risk report: one portfolio beta of 1.12. New report: forecast betas with confidence ranges for all 80 holdings."
            ],
            "result": "The Monday risk meeting focuses on the 3 holdings whose risk changes most."
          },
          {
            "type": "mistakes",
            "items": [
              "Mergers and debt changes move beta fast. A crisis can raise beta at the worst moment.",
              "A wrong beta gives a wrong hedge. Week 10 sets the number of index futures from portfolio beta. Week 13 refreshes that hedge ratio with a machine-estimated beta."
            ]
          }
        ],
        "background": "In Week 6 you computed beta once from 5 years and treated it as fixed. But Reliance in 2015 was mainly oil and refining. After telecom and digital expansion, its beta can change under the same stock symbol."
      },
      {
        "id": "w11-live-options",
        "conceptIds": [
          "c.option",
          "c.call-option",
          "c.put-option",
          "c.strike-price",
          "c.option-premium",
          "c.intrinsic-value",
          "c.option-time-value"
        ],
        "heading": "An option gives a right, not an obligation",
        "takeaway": "An option gives the buyer a right, not a duty, to trade at a fixed strike price. Its premium is intrinsic value plus time value.",
        "builds": {
          "id": "c.derivative",
          "text": "An option is a derivative. Week 9 owns these ideas, and this live-class section recalls them."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "An <b>option</b> gives its buyer a right, not an obligation, to transact the underlying on the expiry date at a pre-decided price and quantity. The seller has only the obligation, so the seller asks for a premium at t = 0."
          },
          {
            "type": "compare",
            "label": "Key terms",
            "headers": [
              "Term",
              "Meaning"
            ],
            "rows": [
              [
                "Call option",
                "The right to buy. Buy a call when bullish, or to lock in today's price for a later purchase."
              ],
              [
                "Put option",
                "The right to sell. Buy a put when bearish, or to protect a stock that has risen from 75 to near 300."
              ],
              [
                "Strike price K",
                "The fixed transaction price. The spot price S moves every day."
              ],
              [
                "Option premium",
                "Intrinsic value + time value."
              ],
              [
                "Intrinsic value",
                "S - K for a call and K - S for a put, never below 0."
              ],
              [
                "Time value",
                "Pays for the chance that S moves before expiry. Higher with more time left, and 0 on expiry."
              ]
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Call price",
                "latex": "C = \\max(S - K,\\, 0) + \\text{time value}"
              },
              {
                "label": "Put price",
                "latex": "P = \\max(K - S,\\, 0) + \\text{time value}"
              }
            ]
          },
          {
            "type": "example",
            "title": "Price a call from S, K, and the time value",
            "given": "S = 100, K = 95, time value = 8 (given).",
            "steps": [
              "Intrinsic value = max(100 - 95, 0) = 5.",
              "Call premium = 5 + 8 = 13."
            ],
            "result": "C = Rs 13. A strike of 70 on the same stock gives intrinsic value 30, so the seller asks at least Rs 30."
          },
          {
            "type": "compare",
            "label": "Call intrinsic value at expiry",
            "headers": [
              "Spot on expiry, K = 95",
              "90",
              "95",
              "98",
              "102",
              "105",
              "110"
            ],
            "rows": [
              [
                "Call intrinsic value",
                "0",
                "0",
                "3",
                "7",
                "10",
                "15"
              ],
              [
                "Exercise?",
                "No",
                "No",
                "Yes",
                "Yes",
                "Yes",
                "Yes"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "The buyer has a right and the seller has an obligation. Both sides cannot hold the option.",
              "Call means you will buy the underlying in the future. Put is the reverse of call.",
              "Never attach a negative number to an asset price. K 95 and S 90 give intrinsic value 0, not -5.",
              "Exam questions give the time value, K, and S, and ask for C or P. The time value is given, not calculated."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The lecture says 'the right to buy the underlying 400 rupees' and a stock 'trading 400'. Both mean Rs 100. It also mixes rupees and dollars in the 75 to 300 example. Read all values as rupees.",
              "The instructor calls time value 'sigma'. You do not calculate it. It is given."
            ]
          }
        ]
      },
      {
        "id": "w11-live-long-call",
        "conceptIds": [
          "c.ex-long-call-break-even",
          "c.long-short-option-positions",
          "c.option-buyer-seller-risk"
        ],
        "heading": "A long call loses at most the premium and has no limit on profit",
        "takeaway": "A call buyer loses at most the premium and breaks even at the strike price plus the premium. The seller holds the mirror image.",
        "blocks": [
          {
            "type": "visual",
            "widget": "optionPayoff",
            "title": "A long call loses at most the Rs 13 premium and breaks even at 108",
            "caption": "The live-class long call with K = 95 and premium 13, at expiry. Move the premium to see the break-even shift.",
            "conceptIds": [
              "c.ex-long-call-break-even",
              "c.call-option",
              "c.option-buyer-seller-risk"
            ],
            "alt": "A flat line at -13 up to the strike of 95, then a line rising one for one. It crosses zero at 108, the break-even, and profit has no upper limit.",
            "params": {
              "legs": [
                {
                  "type": "call",
                  "side": "long",
                  "K": 95,
                  "premium": 13,
                  "qty": 1
                }
              ],
              "range": [
                70,
                130
              ],
              "control": {
                "leg": 0,
                "field": "premium",
                "label": "Call premium C",
                "min": 5,
                "max": 25,
                "step": 1
              }
            }
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "<b>Long</b> means that you bought the option. <b>Short</b> means that you sold it."
          },
          {
            "type": "compare",
            "label": "Four positions",
            "headers": [
              "Position",
              "You",
              "Profit",
              "Loss"
            ],
            "rows": [
              [
                "Long call",
                "Buy the right to buy",
                "Uncapped",
                "Capped at the premium"
              ],
              [
                "Short call",
                "Sell the right to buy from you",
                "Capped at the premium",
                "Uncapped"
              ],
              [
                "Long put",
                "Buy the right to sell",
                "Large, up to K minus premium",
                "Capped at the premium"
              ],
              [
                "Short put",
                "Sell the right to sell to you",
                "Capped at the premium",
                "Large, up to K minus premium"
              ]
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Long call break-even",
                "latex": "S_{BE} = K + C"
              }
            ]
          },
          {
            "type": "example",
            "title": "Long call with S 100, K 95, premium 13",
            "given": "Premium paid at t = 0: Rs 13. Profit at expiry = max(S - 95, 0) - 13.",
            "steps": [
              "S = 90 or 95: do not exercise. P&L = -13.",
              "S = 98: 3 - 13 = -10. S = 102: 7 - 13 = -6. S = 105: 10 - 13 = -3.",
              "Break-even = K + C = 95 + 13 = 108.",
              "S = 110: 15 - 13 = +2."
            ],
            "result": "Maximum loss Rs 13. Break-even Rs 108. Profit is unlimited above 108. The call seller keeps at most Rs 13 and loses Rs 2 at S = 110."
          },
          {
            "type": "steps",
            "label": "Read the payoff on the expiry date, when the time value is 0",
            "items": [
              "Below K the call expires and the buyer loses the premium. The kink is at K.",
              "Between K and the break-even, exercise cuts the loss.",
              "Above the break-even, profit rises in a straight line."
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Buying a right is going long. Selling a right is shorting. Define short put yourself: you sell another trader the right to sell the underlying to you.",
              "Only experienced traders sell calls."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The lecture once says 'K is 90' but uses K = 95 in every step. The correct break-even is 95 + 13 = 108."
            ]
          }
        ]
      }
    ]
  },
  "quick": {
    "keyIdeas": [
      "<b>Machine learning in finance</b> answers the CAPM question, the expected return, from about 100 inputs, not 3.",
      "Every estimate is truth + <b>sampling noise</b>. The <b>standard error</b> \\(\\sigma / \\sqrt{t}\\) halves with 4 times the data.",
      "<b>Bayes' theorem</b>: posterior = prior corrected by the likelihood. A 90% accurate crash warning is right only 18 / 116 times, about 16%.",
      "<b>Linear regression</b> opens the Week 6 SLOPE beta. <b>Alpha</b> is the intercept and the residual is unsystematic risk. The method of least squares fits the line and R-squared is the systematic share.",
      "<b>Multiple regression</b> adds inputs. <b>Overfitting</b> memorises the past. Regularisation charges for complexity. Out-of-sample testing uses unseen data.",
      "<b>Three families of machine learning</b>: <b>supervised learning</b> predicts, unsupervised learning finds structure (clustering), and reinforcement learning learns decisions. Structured and unstructured data both become numbers.",
      "<b>Optimiser input sensitivity</b> breaks the Week 5 frontier. Fix it with return rankings, <b>regime-dependent correlation</b> (0.35 calm, 0.7 stress), and a rolling beta for the hedge ratio.",
      "Live class: <b>call option</b> = right to buy, <b>put option</b> = right to sell, at strike K. Intrinsic value is never negative. The time value of an option is 0 on expiry. Option buyer versus seller risk: the buyer loses at most the premium."
    ],
    "formulas": [
      {
        "label": "Standard error of an average return",
        "latex": "SE = \\frac{\\sigma}{\\sqrt{t}}"
      },
      {
        "label": "Bayes' theorem",
        "latex": "P(H \\mid E) = \\frac{P(E \\mid H)\\,P(H)}{P(E)}"
      },
      {
        "label": "Market model regression and prediction",
        "latex": "R_i = \\alpha + \\beta R_m + \\varepsilon, \\qquad \\hat{R}_i = \\alpha + \\beta\\, E(R_m)"
      },
      {
        "label": "R-squared",
        "latex": "R^2 = 1 - \\frac{\\sum \\varepsilon_t^2}{\\sum (R_{i,t} - \\bar{R}_i)^2}"
      },
      {
        "label": "Option premium = intrinsic value + time value",
        "latex": "C = \\max(S - K,\\, 0) + \\text{time value}, \\qquad P = \\max(K - S,\\, 0) + \\text{time value}"
      },
      {
        "label": "Long call break-even",
        "latex": "S_{BE} = K + C"
      }
    ],
    "traps": [
      "Two analysts find 4% and 20% for one stock. Both have noisy estimates.",
      "A warning from a 90% accurate model of a rare event is mostly false. Investigate, do not sell.",
      "The residual is not a mistake. It is company-specific risk that diversification removes.",
      "Wins on training data prove nothing. Test the model on unseen data.",
      "Correlation and beta are not fixed. Correlations jump in a panic, and beta drifts.",
      "K 95 and S 90 give intrinsic value 0, not -5. Break-even = K + C = 108."
    ],
    "recall": [
      {
        "q": "Alpha 0.2%, beta 1.3, market +2%, actual 4%. Give the prediction and the residual.",
        "a": "0.2% + 1.3 × 2% = 2.8%. Residual = 4% - 2.8% = 1.2%."
      },
      {
        "q": "Crash base rate 2%, hit rate 90%, false warnings in 10% of calm months. P(crash | warning)?",
        "a": "18 / (18 + 98) = 18 / 116 = 15.5%, about 16%."
      },
      {
        "q": "Volatility 30% a year. Standard error of a 5-year and a 20-year average return?",
        "a": "30% / \\(\\sqrt{5}\\) = 13.4%. 30% / \\(\\sqrt{20}\\) = 6.7%."
      },
      {
        "q": "25 of 500 managers win 90% of years. 475 flip coins. What share of 5-year winners is skilled?",
        "a": "25 × 0.9⁵ = 14.8 skilled, 475 / 32 = 14.8 lucky. About 50%, up from a 5% prior."
      },
      {
        "q": "S 100, K 95, time value 8. Call premium, break-even, and buyer P&L at S = 110?",
        "a": "Premium 5 + 8 = 13. Break-even 108. P&L = 15 - 13 = +2."
      }
    ]
  },
  "chains": [
    {
      "id": "w11-more-years-of-data",
      "title": "If you estimate the average return from more years of data",
      "topic": "Models and data",
      "steps": [
        {
          "id": "c.population-and-sample",
          "label": "Years of data \\(t\\)",
          "dir": "up"
        },
        {
          "id": "c.standard-error",
          "label": "Standard error \\(SE\\)",
          "dir": "down",
          "via": "SE = \\frac{\\sigma}{\\sqrt{t}}",
          "why": "Four times the data halves the standard error."
        },
        {
          "id": "c.sampling-noise",
          "label": "Width of the 95% range of estimates",
          "dir": "down",
          "via": "\\text{Truth} \\pm 1.96 \\times SE",
          "why": "Less noise means that the sample average lands closer to the true return."
        },
        {
          "id": "c.optimiser-input-sensitivity",
          "label": "Extra weight on the lucky stock",
          "dir": "down",
          "why": "The optimiser gives too much weight to a stock that was lucky in the sample. A less noisy average gives it less room to do this."
        }
      ],
      "holds": "The volatility \\(\\sigma\\) and the true expected return stay the same.",
      "trap": "More data helps only if the data process stays stable. The Reliance of 2010 is not the Reliance of today.",
      "exam": {
        "kind": "numerical",
        "q": "A stock has a true expected return of 12% and a volatility of 30% a year. Find the standard error and the 95% range of the average return for 5 years of data and for 20 years of data.",
        "a": "5 years: \\(SE\\) = 30% / \\(\\sqrt{5}\\) = 13.4%. The range is 12% ± 1.96 × 13.4%, from -14.3% to 38.3%. 20 years: \\(SE\\) = 30% / \\(\\sqrt{20}\\) = 6.7%. The range is 12% ± 13.1%, from -1.1% to 25.1%. Four times the data halves the error."
      }
    },
    {
      "id": "w11-base-rate-falls",
      "title": "If crashes become rarer and the warning model stays the same",
      "topic": "Models and data",
      "steps": [
        {
          "id": "c.bayes-theorem",
          "label": "Prior \\(P(\\text{crash})\\), the base rate",
          "dir": "down"
        },
        {
          "id": "c.ex-crash-warning-base-rate",
          "label": "True warnings in 1,000 months",
          "dir": "down",
          "via": "0.9 \\times P(\\text{crash}) \\times 1{,}000"
        },
        {
          "id": "c.ex-crash-warning-base-rate",
          "label": "False warnings in 1,000 months",
          "dir": "up",
          "via": "0.1 \\times (1 - P(\\text{crash})) \\times 1{,}000",
          "why": "More months are calm, so the 10% false alarm rate applies to more months."
        },
        {
          "id": "c.bayes-theorem",
          "label": "Posterior \\(P(\\text{crash} \\mid \\text{warning})\\)",
          "dir": "down",
          "via": "P(\\text{crash} \\mid \\text{warning}) = \\frac{\\text{true warnings}}{\\text{true} + \\text{false warnings}}"
        },
        {
          "id": "c.accuracy-trap",
          "label": "Accuracy of a model that never warns",
          "dir": "up",
          "why": "Week 12: when an event is rare, a lazy model that always predicts the common outcome gets high accuracy and catches nothing."
        }
      ],
      "holds": "The model still catches 90% of crashes and gives a false warning in 10% of calm months.",
      "trap": "Do not confuse \\(P(\\text{warning} \\mid \\text{crash})\\) = 90% with \\(P(\\text{crash} \\mid \\text{warning})\\).",
      "exam": {
        "kind": "numerical",
        "q": "A crash model catches 90% of crashes and gives a false warning in 10% of calm months. Crashes happen in 2% of months. The base rate then falls to 1%. Find \\(P(\\text{crash} \\mid \\text{warning})\\) before and after.",
        "a": "At 2%: true warnings = 0.9 × 20 = 18. False warnings = 0.1 × 980 = 98. Posterior = 18 / 116 = 15.5%. At 1%: true warnings = 0.9 × 10 = 9. False warnings = 0.1 × 990 = 99. Posterior = 9 / 108 = 8.3%. The same model is now wrong about 11 times in 12."
      }
    },
    {
      "id": "w11-longer-winning-record",
      "title": "If a fund manager's winning record gets longer",
      "topic": "Models and data",
      "steps": [
        {
          "id": "c.hypothesis-test",
          "label": "Years in a row that beat the market \\(n\\)",
          "dir": "up"
        },
        {
          "id": "c.ex-star-fund-manager",
          "label": "Lucky managers with the record",
          "dir": "down",
          "via": "475 \\times 0.5^n",
          "why": "Chance alone gives a long record less and less often."
        },
        {
          "id": "c.ex-star-fund-manager",
          "label": "Skilled managers with the record",
          "dir": "down",
          "via": "25 \\times 0.9^n",
          "why": "This count also falls, but much more slowly than the lucky count."
        },
        {
          "id": "c.bayes-theorem",
          "label": "Posterior \\(P(\\text{skilled} \\mid \\text{record})\\)",
          "dir": "up",
          "via": "\\frac{25 \\times 0.9^n}{25 \\times 0.9^n + 475 \\times 0.5^n}"
        }
      ],
      "holds": "The prior stays at 5% skilled (25 of 500). Skilled managers win 9 years in 10. The others win like a fair coin.",
      "trap": "A perfect record among many players is expected, not surprising. Count the players before you praise the winner.",
      "exam": {
        "kind": "numerical",
        "q": "Of 500 managers, 25 are skilled and win 9 years in 10. 475 win like a fair coin. Find \\(P(\\text{skilled} \\mid \\text{record})\\) for a 5-year perfect record and for a 10-year perfect record.",
        "a": "5 years: skilled = 25 × \\(0.9^5\\) = 14.76. Lucky = 475 / 32 = 14.84. Posterior = 14.76 / 29.60 = 50%. 10 years: skilled = 25 × \\(0.9^{10}\\) = 8.72. Lucky = 475 / 1,024 = 0.46. Posterior = 8.72 / 9.18 = 95%. The longer record removes most of the lucky managers."
      }
    },
    {
      "id": "w11-more-inputs",
      "title": "If you add many more inputs to the regression",
      "topic": "Models and data",
      "steps": [
        {
          "id": "c.multiple-regression",
          "label": "Number of inputs \\(k\\)",
          "dir": "up"
        },
        {
          "id": "c.r-squared",
          "label": "In-sample R-squared",
          "dir": "up",
          "via": "R^2 = 1 - \\frac{\\sum \\varepsilon_t^2}{\\sum (R_{i,t} - \\bar{R}_i)^2}",
          "why": "Each extra weight lets least squares make the residuals on the training data smaller."
        },
        {
          "id": "c.overfitting",
          "label": "Chance patterns in the model",
          "dir": "up",
          "why": "With 50 noisy inputs, the model also fits luck, for example stocks whose names begin with R."
        },
        {
          "id": "c.out-of-sample-testing",
          "label": "Error on data that the model did not see",
          "dir": "up",
          "why": "The chance patterns do not repeat, so predictions on new data get worse."
        }
      ],
      "holds": "The data and the true relationship stay the same.",
      "trap": "A high in-sample R-squared is not proof of a good model. Judge the model on unseen data. Regularisation shrinks the weights of weak inputs, but it cannot create information.",
      "exam": {
        "kind": "theory",
        "q": "An analyst adds 45 inputs to a 5-input return model. In-sample R-squared rises from 0.30 to 0.85. On the next two years of data the predictions get worse. Explain why, and name one fix.",
        "a": "The extra inputs let the model memorise chance patterns in the sample. This is overfitting, so the in-sample fit rises. The chance patterns do not repeat, so the out-of-sample error rises. Fix: use regularisation, which shrinks the weights of weak or accidental inputs, and test the model out of sample."
      }
    },
    {
      "id": "w11-stress-regime",
      "title": "If the market moves from calm to stress",
      "topic": "Portfolio risk and return",
      "steps": [
        {
          "id": "c.regime-dependent-correlation",
          "label": "Correlation between stocks \\(\\rho\\)",
          "dir": "up",
          "why": "Meera's report: about 0.35 in calm conditions and about 0.7 under stress."
        },
        {
          "id": "c.two-asset-portfolio-variance",
          "label": "Portfolio risk \\(\\sigma_p\\)",
          "dir": "up",
          "via": "\\sigma_p = \\sqrt{w_A^2\\sigma_A^2 + w_B^2\\sigma_B^2 + 2\\rho\\,w_A w_B\\,\\sigma_A\\sigma_B}",
          "why": "Week 5: the cross term grows with \\(\\rho\\)."
        },
        {
          "id": "c.diversification-benefit",
          "label": "Diversification benefit",
          "dir": "down",
          "why": "Week 6: the gap between the weighted average sigma and \\(\\sigma_p\\) gets smaller."
        }
      ],
      "holds": "The weights and the sigmas of the single stocks stay the same.",
      "trap": "A fixed 5-year CORREL number hides this. The protection is weakest when you need it most.",
      "exam": {
        "kind": "numerical",
        "q": "A portfolio holds 50% in each of two stocks. Each stock has \\(\\sigma\\) = 30%. Find \\(\\sigma_p\\) at the calm correlation of 0.35 and at the stressed correlation of 0.7.",
        "a": "\\(\\sigma_p^2\\) = 0.25 × 900 + 0.25 × 900 + 2 × \\(\\rho\\) × 0.25 × 900 = 450 × (1 + \\(\\rho\\)). Calm: \\(\\sqrt{607.5}\\) = 24.6%. Stress: \\(\\sqrt{765}\\) = 27.7%. The cut in risk from diversification falls from 5.4 points to 2.3 points below 30%."
      }
    },
    {
      "id": "w11-rolling-beta-rises",
      "title": "If the rolling beta of the portfolio rises",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.rolling-beta",
          "label": "Current beta \\(\\beta\\)",
          "dir": "up"
        },
        {
          "id": "c.linear-regression",
          "label": "Predicted move for a given market move",
          "dir": "up",
          "via": "\\hat{R}_i = \\alpha + \\beta\\, E(R_m)"
        },
        {
          "id": "c.hedge-ratio",
          "label": "Index futures contracts needed \\(N\\)",
          "dir": "up",
          "via": "N = \\frac{\\beta_P \\times V_P}{\\text{Index level} \\times \\text{Lot size}}",
          "why": "Week 10: the hedge must cover the larger systematic exposure."
        },
        {
          "id": "c.dynamic-hedge-ratio",
          "label": "Unhedged loss with the old number of contracts",
          "dir": "up",
          "why": "Week 13: a hedge that keeps the old beta lets part of a market fall pass through."
        }
      ],
      "holds": "The portfolio value, the index level, and the lot size stay the same.",
      "trap": "The 5-year SLOPE beta is a photograph. It still shows the old value after the business or the debt has changed.",
      "exam": {
        "kind": "numerical",
        "q": "Meera's fund is Rs 5 crore. The Nifty is at 24,000 and the lot size is 25. The rolling beta rises from 1.2 to 1.5. Alpha is 0.2% and the market is expected to rise 2%. Find the predicted return and the number of contracts at each beta.",
        "a": "Beta 1.2: return = 0.2% + 1.2 × 2% = 2.6%. Contracts = 1.2 × 5 crore / (24,000 × 25) = 6 crore / 6 lakh = 100. Beta 1.5: return = 0.2% + 1.5 × 2% = 3.2%. Contracts = 7.5 crore / 6 lakh = 125. Meera must short 25 more contracts."
      }
    },
    {
      "id": "w11-spot-rises-call",
      "title": "If the spot price on expiry rises above the strike",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.call-option",
          "label": "Spot price on expiry \\(S\\)",
          "dir": "up"
        },
        {
          "id": "c.intrinsic-value",
          "label": "Call intrinsic value",
          "dir": "up",
          "via": "\\max(S - K,\\, 0)",
          "why": "Above the strike, each Rs 1 rise in \\(S\\) adds Rs 1 of value."
        },
        {
          "id": "c.ex-long-call-break-even",
          "label": "Long call profit",
          "dir": "up",
          "via": "\\max(S - K,\\, 0) - C",
          "why": "The buyer makes a profit only above the break-even \\(K + C\\)."
        },
        {
          "id": "c.option-buyer-seller-risk",
          "label": "Short call profit",
          "dir": "down",
          "via": "C - \\max(S - K,\\, 0)",
          "why": "The seller holds the mirror image. The loss has no upper limit."
        }
      ],
      "holds": "The strike and the premium paid at \\(t = 0\\) stay the same.",
      "trap": "Below the strike, the intrinsic value stays at 0, never a negative number. The kink is at \\(K\\), and the break-even is \\(K + C\\).",
      "exam": {
        "kind": "numerical",
        "q": "A call has \\(K\\) = 95 and a premium of Rs 13. Find the profit of the buyer and of the seller at expiry if \\(S\\) = 105 and if \\(S\\) = 110. Find the break-even.",
        "a": "\\(S\\) = 105: intrinsic value = 10. Buyer: 10 - 13 = -Rs 3. Seller: +Rs 3. \\(S\\) = 110: intrinsic value = 15. Buyer: 15 - 13 = +Rs 2. Seller: -Rs 2. Break-even = 95 + 13 = Rs 108."
      }
    }
  ]
};
