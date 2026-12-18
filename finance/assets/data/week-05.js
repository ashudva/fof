// Week 5 notes, schema v2. Source: _work/v2-spec/week-05.mjs. Built by scripts/finance-v2-convert.mjs from _work/v1/week-05.js. Edit the spec, not this file.
window.FIN_NOTES = window.FIN_NOTES || { weeks: {} };
window.FIN_NOTES.weeks["week-05"] = {
  "week": 5,
  "title": "Equity Portfolio Management (Part 1)",
  "module": "Equity portfolio management",
  "overview": "Why do investors hold portfolios and not one stock? This week turns a column of prices into return and risk, shows how correlation cuts portfolio risk, finds the efficient frontier, and prices risk with the Capital Asset Pricing Model (CAPM).",
  "bigIdeas": [
    {
      "text": "Every asset has a reward (the average return) and a risk (sigma). At equal reward, a rational investor picks the lower risk.",
      "sections": [
        "w05-return-and-risk",
        "w05-single-return",
        "w05-sigma"
      ]
    },
    {
      "text": "Diversification removes company risk but never market risk. Correlation below +1 puts portfolio risk below the weighted average of the risks.",
      "sections": [
        "w05-diversification",
        "w05-correlation",
        "w05-two-asset-risk",
        "w05-efficient-frontier"
      ]
    },
    {
      "text": "The market pays only for the risk that diversification cannot remove. Beta measures that risk, and CAPM turns beta into a required return.",
      "sections": [
        "w05-market-portfolio",
        "w05-risk-free-asset",
        "w05-beta",
        "w05-capm"
      ]
    },
    {
      "text": "Money has a time value. Compounding moves a value forward and discounting moves it back, and every later week uses both.",
      "sections": [
        "w05-time-value"
      ]
    }
  ],
  "storyline": [
    {
      "section": "w05-portfolio",
      "text": "Investors hold a set of assets, so they need a way to judge each asset and the whole set. Reward and risk give that way."
    },
    {
      "section": "w05-return-and-risk",
      "text": "Each asset has a reward and a risk. Prices give both numbers, and sigma is the number for risk. With risk as a number, we can test what a mix of stocks does to it."
    },
    {
      "section": "w05-diversification",
      "text": "More stocks remove company risk but leave market risk. The reason is how stocks move together, so we need correlation."
    },
    {
      "section": "w05-two-asset-risk",
      "text": "Correlation and weights give the risk of a mix, and it is lower than the weighted average. Each mix is one point on a graph."
    },
    {
      "section": "w05-efficient-frontier",
      "text": "The best points form the efficient frontier. If we mix every risky asset, we reach the market portfolio."
    },
    {
      "section": "w05-market-portfolio",
      "text": "The market portfolio holds only market risk, and the risk-free asset sets the floor of the risk ladder. Now we need a measure of the market risk of one stock."
    },
    {
      "section": "w05-beta",
      "text": "Beta measures market risk. The market pays for beta, so the next step turns beta into a return."
    },
    {
      "section": "w05-capm",
      "text": "CAPM gives the required return from beta. The live class then adds the time value of money, which later weeks use to value cash flows."
    }
  ],
  "detailed": {
    "sections": [
      {
        "id": "w05-portfolio",
        "conceptIds": [
          "c.portfolio",
          "c.portfolio-theory"
        ],
        "heading": "A portfolio is a set of assets chosen for one goal",
        "takeaway": "A portfolio is a set of financial assets chosen for one goal. Judge each asset by what it adds to the whole.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A set of stocks only is an <b>equity portfolio</b>. Rs 10 lakh in one stock carries one company's risk. <b>Portfolio theory</b> asks how much risk a spread of assets removes."
          },
          {
            "type": "list",
            "label": "Two rules of portfolio theory",
            "ordered": true,
            "items": [
              "Judge each asset by what it adds to the risk of the whole portfolio, not by its own risk.",
              "Combine assets that do not move perfectly together. Risk falls, and the expected return does not fall with it."
            ]
          },
          {
            "type": "example",
            "title": "Three portfolios with one idea",
            "steps": [
              "A photographer puts her finest images in one folder.",
              "An architect collects his best designs to win clients.",
              "An investor assembles stocks into one equity portfolio."
            ],
            "result": "Each is a selected collection for an objective. In finance, the items are financial assets."
          },
          {
            "type": "mistakes",
            "items": [
              "A portfolio is not \"many stocks\". It is a set chosen for an objective, with weights that you decide."
            ]
          }
        ]
      },
      {
        "id": "w05-return-and-risk",
        "conceptIds": [
          "c.risk",
          "c.investment-horizon",
          "c.dominance",
          "c.risk-return-tradeoff"
        ],
        "heading": "Every investment has two sides: reward and risk",
        "takeaway": "Reward never comes alone. Higher risk must pay a higher expected reward, and at equal reward you choose the lower risk.",
        "blocks": [
          {
            "type": "list",
            "label": "Three terms",
            "items": [
              "<b>Return</b> is the reward: how much you expect to gain.",
              "<b>Risk</b> is the spread of possible returns at time 1. A wide, flat bell curve is high risk. A tall, narrow one is low risk.",
              "<b>Investment horizon</b> runs from time 0 (you commit money) to time 1 (you see the realised return)."
            ]
          },
          {
            "type": "visual",
            "widget": "bellCurve",
            "title": "Same 12% average, but the wide curve can land almost anywhere",
            "caption": "Two assets with the same expected return. The shaded band is one standard deviation each side of the mean. Move the slider to widen the high-risk curve.",
            "conceptIds": [
              "c.risk",
              "c.standard-deviation",
              "c.dominance"
            ],
            "alt": "Two bell curves centred on 12%. The low-risk curve is tall and narrow. The high-risk curve is low and wide, so its outcomes spread much further.",
            "params": {
              "series": [
                {
                  "label": "Low risk",
                  "mean": 12,
                  "sd": 5,
                  "role": "return"
                },
                {
                  "label": "High risk",
                  "mean": 12,
                  "sd": 30,
                  "role": "risk"
                }
              ],
              "xLabel": "Return at time 1 (%)",
              "domain": [
                -90,
                110
              ],
              "control": {
                "series": 1,
                "label": "σ of the high-risk asset",
                "min": 8,
                "max": 40,
                "step": 1
              }
            }
          },
          {
            "type": "list",
            "label": "Two rules to remember",
            "items": [
              "<b>Dominance:</b> at equal expected return, a rational investor picks the asset with the lower risk. Check: two portfolios return 1.09%, with risk 0.10 and 2.49. The 2.49 one is dominated.",
              "<b>Risk-return trade-off:</b> higher risk must offer a higher expected return, or nobody holds it. The instructor called this one of the most important principles."
            ]
          },
          {
            "type": "example",
            "title": "Same reward, different risk",
            "given": "Option A: 12% expected return, high risk. Option B: 12% expected return, low risk.",
            "steps": [
              "The rewards are equal.",
              "Option B gives the same reward for less uncertainty."
            ],
            "result": "Choose Option B. Option A is dominated."
          },
          {
            "type": "compare",
            "label": "High risk against low risk",
            "headers": [
              "",
              "High-risk asset",
              "Low-risk asset"
            ],
            "rows": [
              [
                "Range of returns",
                "-90% to +200%",
                "-10% to +10%"
              ],
              [
                "Bell curve",
                "Wide and flat",
                "Tall and narrow"
              ],
              [
                "Sigma",
                "Large, uncertain",
                "Small, predictable"
              ],
              [
                "Investor appeal",
                "Only if the reward is higher",
                "Preferred at equal reward"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Risk is not \"losing money\". Risk is the spread of outcomes, up and down.",
              "The horizon can be minutes for a trader or decades for a retirement saver. The logic from time 0 to time 1 stays the same."
            ]
          }
        ]
      },
      {
        "id": "w05-market-data",
        "conceptIds": [
          "c.market-data",
          "c.stylised-facts"
        ],
        "heading": "Analysts watch the share price, not the company reports",
        "takeaway": "The share price is live, easy to measure, and already holds what investors know. Everyone gets the same price, so the edge is analysis.",
        "blocks": [
          {
            "type": "compare",
            "label": "Corporate data against market data",
            "headers": [
              "Corporate data",
              "Market data"
            ],
            "rows": [
              [
                "Statements, annual report, board minutes",
                "One number: the share price"
              ],
              [
                "Slow and backward-looking",
                "Live"
              ],
              [
                "Can be faked",
                "Prices in everything"
              ],
              [
                "Hard to compare",
                "Measurable"
              ]
            ]
          },
          {
            "type": "text",
            "label": "Where the price comes from",
            "text": "Corporate reports are slow and can be faked, as in the Satyam case (an Indian IT firm that faked its books). Everyone gets the same price feed: exchanges (NSE, BSE), aggregators (Yahoo, Google, Screener), and brokers (Zerodha, Groww)."
          },
          {
            "type": "list",
            "label": "Four stylised facts: patterns that price series show",
            "ordered": true,
            "items": [
              "<b>Sequential:</b> the prices come in time order.",
              "<b>Evenly spaced:</b> one price for each day.",
              "<b>Clustered:</b> calm periods, then storms.",
              "<b>Noisy:</b> no clean pattern."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The course data for ABC Ltd ignores weekends and holidays. Real price series skip those days."
            ]
          }
        ]
      },
      {
        "id": "w05-single-return",
        "conceptIds": [
          "c.return",
          "c.roi",
          "c.expected-return"
        ],
        "heading": "A return is the percentage change in price",
        "takeaway": "Return is the change in price divided by the old price. The average of many returns is the reward of the stock.",
        "blocks": [
          {
            "type": "formula",
            "items": [
              {
                "label": "Single-period return",
                "latex": "R_t = \\frac{P_t - P_{t-1}}{P_{t-1}}",
                "where": [
                  "\\(P_t\\): price today",
                  "\\(P_{t-1}\\): price yesterday"
                ]
              },
              {
                "label": "ROI (live lecture)",
                "latex": "ROI = \\frac{FV - PV}{PV} = \\frac{P_1 - P_0}{P_0}"
              },
              {
                "label": "Average return",
                "latex": "\\bar{R} = \\frac{1}{n}\\sum_{i=1}^{n} R_i"
              }
            ]
          },
          {
            "type": "steps",
            "label": "From prices to the reward",
            "items": [
              "Subtract the old price from the new price. Divide by the old price.",
              "Do this for each day. 15 prices give 14 returns, because day 1 has no earlier price.",
              "Add the 14 returns and divide by 14 to get the arithmetic mean (Excel: AVERAGE)."
            ]
          },
          {
            "type": "text",
            "label": "Why returns",
            "text": "Prices of different stocks are not comparable, but returns are. <b>Return on investment (ROI)</b> is the same idea: the gain divided by the money you put in."
          },
          {
            "type": "example",
            "title": "ABC Ltd, 1 to 15 May",
            "given": "1 May price Rs 100. 2 May price Rs 98.30. 15 daily prices in all.",
            "steps": [
              "Return on 2 May = (98.30 - 100) / 100 = -1.70%.",
              "Do the same for each day: 14 returns.",
              "Average of the 14 returns = -1.23%."
            ],
            "result": "Reward: on a typical day the stock lost about 1.23%."
          },
          {
            "type": "mistakes",
            "items": [
              "ROI uses the gain only. Rs 100 that becomes Rs 107 earns 7 / 100 = 7%, not 107 / 100.",
              "The video shows -1.73% for 2 May. The formula gives (98.30 - 100) / 100 = -1.70%.",
              "The lesson summary defines expected return as a probability-weighted average. The videos use the arithmetic mean of past returns as the estimate."
            ]
          }
        ]
      },
      {
        "id": "w05-sigma",
        "conceptIds": [
          "c.standard-deviation",
          "c.variance",
          "c.ex-abc-return-risk"
        ],
        "heading": "Standard deviation turns risk into one number",
        "takeaway": "Standard deviation, sigma, measures how widely returns spread around their average. Variance is sigma squared.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A wide bell curve shows high risk, but finance needs one number to compare risk. Sigma is that number."
          },
          {
            "type": "steps",
            "label": "How to compute sigma",
            "items": [
              "Subtract the mean from each return and square the result.",
              "Add the squares and divide by \\(n - 1\\) (sample data). This gives the variance.",
              "Take the square root. In Excel, STDEV does all steps on the returns."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Standard deviation (sample)",
                "latex": "\\sigma = \\sqrt{\\frac{\\sum_{i=1}^{n}(R_i - \\bar{R})^2}{n-1}}"
              },
              {
                "label": "Variance",
                "latex": "\\sigma^2 = \\frac{\\sum_{i=1}^{n}(R_i - \\bar{R})^2}{n-1}"
              }
            ]
          },
          {
            "type": "example",
            "title": "Risk of ABC Ltd",
            "given": "14 daily returns, mean -1.23%.",
            "steps": [
              "In Excel, select the 14 returns and use =STDEV(range).",
              "Result: \\(\\sigma\\) = 1.66%."
            ],
            "result": "Reward -1.23% a day, risk 1.66% a day. Both are daily figures in the same unit."
          },
          {
            "type": "mistakes",
            "items": [
              "Sigma has the same unit as the returns. A daily sigma is not an annual sigma.",
              "Divide by \\(n - 1\\), not \\(n\\), for a sample. With 14 returns, divide by 13.",
              "Standard deviation is the square root of variance, not its square."
            ]
          }
        ]
      },
      {
        "id": "w05-diversification",
        "conceptIds": [
          "c.diversification",
          "c.unsystematic-risk",
          "c.systematic-risk",
          "c.total-risk",
          "c.diversification-graph"
        ],
        "heading": "Diversification removes company risk but not market risk",
        "takeaway": "Adding stocks cancels the risk of single companies. It never removes the risk that hits all stocks at once.",
        "blocks": [
          {
            "type": "compare",
            "label": "Two kinds of risk",
            "headers": [
              "",
              "Unsystematic risk",
              "Systematic risk"
            ],
            "rows": [
              [
                "Source",
                "One company",
                "The market as a whole"
              ],
              [
                "Examples",
                "Scandal (Satyam, Enron), factory fire, failed launch, lawsuit",
                "RBI rate hike, budget, recession, crude oil move"
              ],
              [
                "Scope",
                "One firm at a time",
                "Every stock at once"
              ],
              [
                "On the graph",
                "The falling shaded band",
                "The flat floor"
              ],
              [
                "Diversifiable?",
                "Yes",
                "No: the irreducible minimum"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Other names and the sum",
            "items": [
              "Unsystematic risk is also called diversifiable, company-specific, unique, or idiosyncratic risk.",
              "Systematic risk is also called market or non-diversifiable risk.",
              "<b>Total risk</b> = systematic risk + unsystematic risk."
            ]
          },
          {
            "type": "text",
            "label": "Why it works",
            "text": "Company shocks are independent, so across many firms they cancel. Market-wide forces push all stocks together, so nothing cancels them. Going from 1 to 10 stocks removes a large part of company risk. Going from 20 to 30 removes only a sliver."
          },
          {
            "type": "visual",
            "widget": "diversification",
            "title": "Risk falls fast for the first 10 stocks, then flattens on a floor",
            "caption": "Illustrative numbers: one stock has 40% risk and the market floor is 15%. Move the slider to add stocks.",
            "conceptIds": [
              "c.diversification-graph",
              "c.unsystematic-risk",
              "c.systematic-risk"
            ],
            "alt": "Portfolio risk falls from 40% with one stock to about 17% with 30 stocks. It approaches but never crosses the 15% systematic-risk floor.",
            "params": {
              "sigmaSystematic": 15,
              "sigmaSingle": 40,
              "maxN": 40,
              "n": 10
            }
          },
          {
            "type": "example",
            "title": "Concept check: 500 stocks, zero risk?",
            "given": "An investor holds 500 NSE stocks and says her risk is zero.",
            "steps": [
              "500 stocks remove almost all unsystematic risk.",
              "Interest rates, recessions, and oil prices still move all 500 stocks."
            ],
            "result": "She is wrong. Her risk falls to the systematic floor, never below it."
          },
          {
            "type": "mistakes",
            "items": [
              "The fall is non-linear. Each new stock helps less than the one before it.",
              "The curve settles on the systematic risk floor. It never goes below it."
            ]
          }
        ],
        "background": "The insight that diversification removes unique risk earned a Nobel Prize (Markowitz). The video calls the diversification graph one of the most important graphs in finance."
      },
      {
        "id": "w05-correlation",
        "conceptIds": [
          "c.correlation"
        ],
        "heading": "Correlation shows how far two stocks move together",
        "takeaway": "Correlation runs from -1 to +1. The lower it is, the more two stocks cancel each other's swings.",
        "blocks": [
          {
            "type": "compare",
            "label": "Three landmarks",
            "headers": [
              "Correlation",
              "Movement",
              "Diversification benefit"
            ],
            "rows": [
              [
                "\\(\\rho = +1\\)",
                "Move perfectly together",
                "None"
              ],
              [
                "\\(\\rho = 0\\)",
                "Unrelated",
                "Moderate"
              ],
              [
                "\\(\\rho = -1\\)",
                "Move in opposite directions",
                "Maximum"
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "When two stocks do not move in step, a day that pulls one down can push the other up. Their swings partly cancel, so the combined path is smoother."
          },
          {
            "type": "list",
            "label": "In Excel",
            "items": [
              "Use =CORREL(returns of A, returns of B).",
              "Correlation, each stock's return, and each stock's risk are set by the market. You do not control them."
            ]
          },
          {
            "type": "example",
            "title": "Two friends walking",
            "steps": [
              "If one friend slows when the other speeds up, their combined pace is steadier.",
              "Infosys and Reliance: when tech sentiment sours, energy can hold firm."
            ],
            "result": "ABC and XYZ returns have \\(\\rho\\) = 0.33: they move together only weakly."
          },
          {
            "type": "mistakes",
            "items": [
              "CORREL on prices gives a wrong, inflated number. Convert prices to returns first."
            ]
          }
        ]
      },
      {
        "id": "w05-weights-return",
        "conceptIds": [
          "c.portfolio-weights",
          "c.portfolio-expected-return"
        ],
        "heading": "Weights set the mix, and portfolio return is their weighted average",
        "takeaway": "A weight is the share of your money in one asset. Portfolio expected return is the weighted average of the asset returns.",
        "blocks": [
          {
            "type": "steps",
            "label": "How to find the portfolio return",
            "items": [
              "Divide the money in each asset by the total. These are the weights.",
              "Make sure that the weights sum to 1 and are not negative. This course has no short selling.",
              "Multiply each expected return by its weight and add."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Weights",
                "latex": "w_i = \\frac{\\text{amount in asset } i}{\\text{total amount}}, \\qquad \\sum_i w_i = 1,\\ w_i \\ge 0"
              },
              {
                "label": "Portfolio expected return",
                "latex": "E(R_p) = w_A\\,E(R_A) + w_B\\,E(R_B)"
              }
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Weights are the one lever that you control. Choosing them is <b>asset allocation</b>."
          },
          {
            "type": "example",
            "title": "Rs 10,000 split across ABC and XYZ",
            "given": "Rs 3,000 in ABC (mean -1.23%), Rs 7,000 in XYZ (mean -0.42%).",
            "steps": [
              "\\(w_{ABC}\\) = 3,000 / 10,000 = 0.3 and \\(w_{XYZ}\\) = 0.7.",
              "\\(E(R_p)\\) = 0.3 × (-1.23%) + 0.7 × (-0.42%) = -0.369% - 0.294%."
            ],
            "result": "\\(E(R_p)\\) = -0.66%."
          }
        ]
      },
      {
        "id": "w05-two-asset-risk",
        "conceptIds": [
          "c.two-asset-portfolio-variance",
          "c.ex-abc-xyz-portfolio"
        ],
        "heading": "Portfolio risk is not the average of the risks",
        "takeaway": "Portfolio risk depends on the weights, each risk, and the correlation. It is not the weighted average of the risks.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "The correlation term lets the shocks of the two stocks partly cancel. That is where the missing risk goes."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Two-asset portfolio risk",
                "latex": "\\sigma_p = \\sqrt{w_A^2\\sigma_A^2 + w_B^2\\sigma_B^2 + 2\\rho_{AB}\\,w_A w_B\\,\\sigma_A\\sigma_B}"
              },
              {
                "label": "Special case: no diversification",
                "latex": "\\rho_{AB} = 1 \\;\\Rightarrow\\; \\sigma_p = w_A\\sigma_A + w_B\\sigma_B"
              }
            ]
          },
          {
            "type": "steps",
            "label": "Three steps",
            "items": [
              "Square each weight times each sigma.",
              "Add the cross term \\(2\\rho w_A w_B \\sigma_A \\sigma_B\\).",
              "Take the square root."
            ]
          },
          {
            "type": "example",
            "title": "Risk of the 30/70 ABC-XYZ portfolio",
            "given": "\\(w_A\\) = 0.3, \\(\\sigma_A\\) = 1.66%. \\(w_B\\) = 0.7, \\(\\sigma_B\\) = 2.07%. \\(\\rho\\) = 0.33.",
            "steps": [
              "\\(w_A^2\\sigma_A^2\\) = 0.09 × 2.7556 = 0.2480.",
              "\\(w_B^2\\sigma_B^2\\) = 0.49 × 4.2849 = 2.0996.",
              "Cross term = 2 × 0.33 × 0.3 × 0.7 × 1.66 × 2.07 = 0.4762.",
              "\\(\\sigma_p = \\sqrt{0.2480 + 2.0996 + 0.4762} = \\sqrt{2.8238}\\)."
            ],
            "result": "\\(\\sigma_p\\) = 1.68%, below both averages of the two risks."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "The portfolio is less risky than either average of its parts",
            "caption": "Daily risk of ABC, XYZ, and the 30/70 portfolio, against the two averages that intuition expects.",
            "conceptIds": [
              "c.two-asset-portfolio-variance",
              "c.correlation"
            ],
            "alt": "Bar chart. ABC 1.66%, XYZ 2.07%, simple average 1.87%, weighted average 1.95%, portfolio 1.68%. The portfolio bar is the highlight.",
            "params": {
              "categories": [
                "ABC alone",
                "XYZ alone",
                "Simple average",
                "Weighted average (30/70)",
                "Portfolio (30/70)"
              ],
              "values": [
                1.66,
                2.07,
                1.865,
                1.947,
                1.68
              ],
              "highlight": "Portfolio (30/70)",
              "role": "return",
              "format": "pct",
              "digits": 2,
              "xLabel": "Daily risk, σ (%)"
            }
          },
          {
            "type": "mistakes",
            "items": [
              "Return is a weighted average. Risk is not. Do not average the sigmas.",
              "The video says common sense expects \"roughly 1.66%\". The simple average of 1.66% and 2.07% is 1.865%, about 1.86% to 1.87%. The weighted average is 1.95%.",
              "70% of the money sits in the riskier stock, yet the portfolio risk (1.68%) is almost the same as ABC alone (1.66%)."
            ]
          }
        ]
      },
      {
        "id": "w05-efficient-frontier",
        "conceptIds": [
          "c.efficient-frontier",
          "c.minimum-variance-portfolio",
          "c.ex-eleven-portfolios",
          "c.harry-markowitz"
        ],
        "heading": "Mixing two stocks traces a bullet, and only the upper half is efficient",
        "takeaway": "The efficient frontier is the set of portfolios with the highest expected return at each risk level.",
        "blocks": [
          {
            "type": "steps",
            "label": "How to draw the frontier",
            "items": [
              "Fix the returns, risks, and correlation. Change only the weights.",
              "Compute \\(E(R_p)\\) and \\(\\sigma_p\\) for each mix. Plot risk (x) against return (y).",
              "The points trace a sideways bullet. The upper half is efficient. The lower half is dominated."
            ]
          },
          {
            "type": "visual",
            "widget": "riskReturn",
            "title": "Mixing ABC and XYZ cuts risk until about 66% ABC, then raises it again",
            "caption": "The 11 sample portfolios A to K, from 100% XYZ to 100% ABC. Move the weight to trace the bullet. Move the correlation to see the curve bend.",
            "conceptIds": [
              "c.efficient-frontier",
              "c.minimum-variance-portfolio",
              "c.correlation"
            ],
            "alt": "A bullet-shaped curve of risk against return for ABC and XYZ. The leftmost point, the minimum variance portfolio, is at about 66% ABC with 1.48% risk. The upper half, towards XYZ, is efficient.",
            "params": {
              "assets": [
                {
                  "name": "ABC",
                  "ret": -1.23,
                  "sd": 1.66
                },
                {
                  "name": "XYZ",
                  "ret": -0.42,
                  "sd": 2.07
                }
              ],
              "rho": 0.33,
              "weight": 30,
              "highlight": "D",
              "controls": [
                "weight",
                "rho"
              ],
              "period": "daily"
            }
          },
          {
            "type": "list",
            "label": "Read the bullet",
            "items": [
              "The <b>minimum variance portfolio</b> is the leftmost point: about 66% ABC, with 1.48% risk.",
              "It splits the efficient half from the dominated half.",
              "Only the weights move you from one portfolio to the next."
            ]
          },
          {
            "type": "compare",
            "label": "The 11 sample portfolios",
            "headers": [
              "Portfolio",
              "ABC weight",
              "XYZ weight",
              "Return \\(E(R_p)\\)",
              "Risk \\(\\sigma_p\\)"
            ],
            "rows": [
              [
                "A",
                "0%",
                "100%",
                "-0.42%",
                "2.07%"
              ],
              [
                "B",
                "10%",
                "90%",
                "-0.50%",
                "1.92%"
              ],
              [
                "C",
                "20%",
                "80%",
                "-0.58%",
                "1.79%"
              ],
              [
                "D",
                "30%",
                "70%",
                "-0.66%",
                "1.68%"
              ],
              [
                "E",
                "40%",
                "60%",
                "-0.74%",
                "1.59%"
              ],
              [
                "F",
                "50%",
                "50%",
                "-0.83%",
                "1.53%"
              ],
              [
                "G",
                "60%",
                "40%",
                "-0.91%",
                "1.49%"
              ],
              [
                "H",
                "70%",
                "30%",
                "-0.99%",
                "1.49%"
              ],
              [
                "I",
                "80%",
                "20%",
                "-1.07%",
                "1.52%"
              ],
              [
                "J",
                "90%",
                "10%",
                "-1.15%",
                "1.57%"
              ],
              [
                "K",
                "100%",
                "0%",
                "-1.23%",
                "1.66%"
              ]
            ]
          },
          {
            "type": "example",
            "title": "Why nobody picks portfolio J",
            "given": "E (40% ABC): risk 1.59%, return -0.74%. J (90% ABC): risk 1.57%, return -1.15%.",
            "steps": [
              "E and J have about the same risk.",
              "E gives a higher return."
            ],
            "result": "J is dominated. It sits below E on the lower half of the bullet."
          },
          {
            "type": "mistakes",
            "items": [
              "The whole curve sits below zero only because ABC and XYZ had negative average returns in this window. With positive returns the same bullet floats above the axis.",
              "The minimum variance point is between G and H, at about 66% ABC."
            ]
          }
        ],
        "background": "Harry Markowitz (1927 to 2023) published \"Portfolio Selection\" in 1952, a 14-page paper. He got the Nobel Prize in Economics in 1990."
      },
      {
        "id": "w05-market-portfolio",
        "conceptIds": [
          "c.market-portfolio",
          "c.passive-investing"
        ],
        "heading": "The market portfolio holds everything, so only market risk remains",
        "takeaway": "The market portfolio holds all risky assets, weighted by size. It has no company risk left, and every rational investor wants it.",
        "blocks": [
          {
            "type": "list",
            "label": "What to know",
            "items": [
              "<b>Weights:</b> each asset has a weight equal to its market capitalisation, the total value of its shares.",
              "<b>Real-world proxy:</b> an index fund on the Nifty 50 or Sensex (India) or the S&P 500 (US).",
              "<b>Passive investing:</b> you hold the index, you hold everything, and you do not pick stocks."
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "It is the end point of diversification. Company risk goes to zero and only market risk remains."
          },
          {
            "type": "mistakes",
            "items": [
              "The market portfolio still has risk: all of it systematic."
            ]
          }
        ]
      },
      {
        "id": "w05-risk-free-asset",
        "conceptIds": [
          "c.risk-free-asset",
          "c.risk-return-hierarchy",
          "c.stocks-vs-bonds-risk"
        ],
        "heading": "The risk-free asset is the floor of the risk ladder",
        "takeaway": "A government bond has zero risk and sits at the bottom of the risk ladder. It pays the lowest return, Rf. Riskier assets pay more.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "The government does not default because it can print currency. So its bond pays guaranteed interest and principal, with \\(\\sigma = 0\\). Its return \\(R_f\\) roughly pays for inflation."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "Each step down the risk ladder asks for a lower return",
            "caption": "The class example, with illustrative numbers from the live lecture. The risk-free asset is the floor of the ladder.",
            "conceptIds": [
              "c.risk-return-hierarchy",
              "c.risk-free-asset"
            ],
            "alt": "Horizontal bars of required return: very high risk 35%, high 30%, moderate 25%, low 10%, very low 8%, risk-free 6%.",
            "params": {
              "categories": [
                "Very high risk",
                "High risk",
                "Moderate risk",
                "Low risk",
                "Very low risk",
                "Risk-free (G-Sec)"
              ],
              "values": [
                35,
                30,
                25,
                10,
                8,
                6
              ],
              "role": "safe",
              "highlight": "Risk-free (G-Sec)",
              "format": "pct",
              "digits": 0,
              "xLabel": "Required return (%)"
            }
          },
          {
            "type": "list",
            "label": "On the risk-return graph",
            "items": [
              "Risk (\\(\\sigma\\)) is on x and return is on y. The line slopes up from the intercept \\(R_f\\), where \\(\\sigma = 0\\)."
            ]
          },
          {
            "type": "compare",
            "label": "A stock is riskier than its own bond",
            "headers": [
              "",
              "Bondholder",
              "Shareholder"
            ],
            "rows": [
              [
                "Cash flows",
                "Fixed and known",
                "Residual: what is left after all expenses and interest"
              ],
              [
                "Risk",
                "Lower",
                "Higher"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Revise intercept and slope from school maths.",
              "The ranking of returns must match the ranking of risk. A low-risk class that pays more breaks the theory."
            ]
          }
        ]
      },
      {
        "id": "w05-beta",
        "conceptIds": [
          "c.beta",
          "c.beta-vs-standard-deviation"
        ],
        "heading": "Beta is the slope of a stock against the market",
        "takeaway": "Beta measures how much a stock moves when the market moves. A diversified investor carries only this market risk.",
        "blocks": [
          {
            "type": "compare",
            "label": "What each beta means",
            "headers": [
              "Beta",
              "Behaviour",
              "Examples from the lesson"
            ],
            "rows": [
              [
                "\\(\\beta > 1\\)",
                "Aggressive: amplifies market moves both ways",
                "Small caps, metals, real estate"
              ],
              [
                "\\(\\beta = 1\\)",
                "Moves with the market",
                "Diversified large cap, index fund"
              ],
              [
                "\\(0 < \\beta < 1\\)",
                "Defensive: mutes the swings",
                "FMCG, pharma, utilities"
              ],
              [
                "\\(\\beta < 0\\)",
                "Insurance: moves against the market",
                "Gold ETF"
              ]
            ]
          },
          {
            "type": "steps",
            "label": "How to find beta",
            "items": [
              "Plot one dot a day: market return on x, stock return on y.",
              "Beta is the slope of the line through the dots, called the <b>security characteristic line</b>.",
              "In Excel, use =SLOPE(stock returns, market returns). The stock goes first.",
              "A steep line reacts strongly to the market. A shallow line barely moves."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Beta in Excel",
                "latex": "\\beta = \\text{SLOPE}(R_{\\text{stock}},\\ R_{\\text{market}})"
              }
            ]
          },
          {
            "type": "compare",
            "label": "Sigma or beta?",
            "headers": [
              "",
              "Standard deviation",
              "Beta"
            ],
            "rows": [
              [
                "Measures",
                "Total risk of one stock alone",
                "Systematic risk relative to the market"
              ],
              [
                "Includes company risk",
                "Yes",
                "No"
              ],
              [
                "The market pays for it",
                "No",
                "Yes"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Swap the SLOPE arguments and beta is wrong. Stock first (y), market second (x).",
              "Sigma includes the wobble that diversification cancels. A diversified investor needs beta, not sigma."
            ]
          }
        ]
      },
      {
        "id": "w05-capm",
        "conceptIds": [
          "c.capm",
          "c.risk-free-rate",
          "c.market-risk-premium",
          "c.risk-premium",
          "c.ex-capm-required-return",
          "c.ex-solve-for-beta"
        ],
        "heading": "CAPM gives the return that a stock must pay for its risk",
        "takeaway": "Required return equals the risk-free rate plus beta times the market risk premium. The first part pays for waiting, the second for risk.",
        "builds": {
          "id": "c.beta",
          "text": "CAPM takes beta as the measure of risk. Beta sets how much of the market premium a stock earns."
        },
        "blocks": [
          {
            "type": "formula",
            "items": [
              {
                "label": "CAPM",
                "latex": "E(R_i) = R_f + \\beta_i\\,\\big(E(R_m) - R_f\\big)",
                "where": [
                  "\\(R_f\\): risk-free rate",
                  "\\(E(R_m)\\): expected market return",
                  "\\(\\beta_i\\): beta of the asset",
                  "\\(E(R_i)\\): required return (the output)"
                ]
              },
              {
                "label": "Solve for beta",
                "latex": "\\beta_i = \\frac{E(R_i) - R_f}{E(R_m) - R_f}"
              }
            ]
          },
          {
            "type": "steps",
            "label": "How to compute it",
            "items": [
              "Market risk premium = \\(E(R_m) - R_f\\).",
              "Stock risk premium = \\(\\beta\\) × market risk premium.",
              "Required return = \\(R_f\\) + stock risk premium."
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "A 7% fixed deposit pays for time. An 18% stock pays for the risk that you agree to carry. <b>Risk premium</b> is the extra return above \\(R_f\\)."
          },
          {
            "type": "list",
            "label": "Indian inputs",
            "items": [
              "\\(R_f\\) comes from the 91-day T-bill or 10-year G-Sec yield (RBI).",
              "\\(E(R_m)\\) comes from Nifty 50 history, about 12% to 15%."
            ]
          },
          {
            "type": "example",
            "title": "Required return for a stock with beta 1.2",
            "given": "\\(R_f\\) = 6%, \\(E(R_m)\\) = 15%, \\(\\beta\\) = 1.2.",
            "steps": [
              "Market risk premium = 15% - 6% = 9%.",
              "Stock risk premium = 1.2 × 9% = 10.8%.",
              "\\(E(R_i)\\) = 6% + 10.8%."
            ],
            "result": "Required return = 16.8%. Beta 1.2 means 20% more systematic risk than the market."
          },
          {
            "type": "example",
            "title": "Solve for beta",
            "given": "\\(R_f\\) = 6%, \\(E(R_m)\\) = 15%, \\(E(R_i)\\) = 24%.",
            "steps": [
              "\\(\\beta\\) = (24 - 6) / (15 - 6).",
              "\\(\\beta\\) = 18 / 9."
            ],
            "result": "\\(\\beta\\) = 2.0."
          },
          {
            "type": "visual",
            "widget": "sml",
            "title": "Required return rises in a straight line with beta",
            "caption": "CAPM with Rf = 6% and E(Rm) = 15%. Move beta to read the required return. The second worked example (beta 2.0, 24%) is marked.",
            "conceptIds": [
              "c.capm",
              "c.beta",
              "c.risk-free-rate"
            ],
            "alt": "A straight line from 6% at beta 0 through the market at beta 1 and 15%. At beta 1.2 the required return is 16.8%. At beta 2.0 it is 24%.",
            "params": {
              "rf": 6,
              "rm": 15,
              "beta": 1.2,
              "betaMin": -0.5,
              "betaMax": 2.2,
              "points": [
                {
                  "label": "Check 2: β = 2.0, 24%",
                  "beta": 2
                }
              ]
            }
          },
          {
            "type": "mistakes",
            "items": [
              "Do not add the market return to the premium. The premium is \\(\\beta\\) times the <i>excess</i> market return, \\(E(R_m) - R_f\\).",
              "The lesson takes a 9% market risk premium. History in India gives about 5% to 8%."
            ]
          }
        ],
        "background": "The argument comes from Markowitz (1952), and Sharpe, Lintner, and Mossin finished it in the 1960s. Next week, the line on the chart becomes the security market line, and CAPM gives the discount rate for valuation."
      },
      {
        "id": "w05-time-value",
        "conceptIds": [
          "c.time-value-of-money",
          "c.present-value",
          "c.future-value",
          "c.compounding",
          "c.discounting",
          "c.simple-interest",
          "c.compound-interest",
          "c.reinvestment-assumption",
          "c.solving-for-r",
          "c.ex-compounding-10000"
        ],
        "heading": "A rupee today is worth more than a rupee later",
        "takeaway": "Rs 100 today is worth more than Rs 100 later. Compounding moves value forward and discounting moves it back.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Money that you get earlier can earn a return at once. The instructor calls this the first principle of finance. Understand it before you move on."
          },
          {
            "type": "compare",
            "label": "Two directions",
            "headers": [
              "",
              "Compounding",
              "Discounting"
            ],
            "rows": [
              [
                "Direction",
                "Forward in time",
                "Back in time"
              ],
              [
                "Rule",
                "Multiply by \\((1 + r)^n\\)",
                "Divide by \\((1 + r)^n\\)"
              ],
              [
                "Result",
                "Future value (FV), the value at \\(t = n\\)",
                "Present value (PV), the value at \\(t = 0\\)"
              ]
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Compounding",
                "latex": "FV_n = PV\\,(1+r)^n"
              },
              {
                "label": "Discounting",
                "latex": "PV = \\frac{FV_n}{(1+r)^n}"
              },
              {
                "label": "Simple interest",
                "latex": "FV_n = PV\\,(1 + n\\,r)"
              },
              {
                "label": "Solve for the annual rate",
                "latex": "r = \\left(\\frac{FV_n}{PV}\\right)^{1/n} - 1"
              }
            ]
          },
          {
            "type": "list",
            "label": "Key terms",
            "items": [
              "<b>Simple interest</b> earns on the principal only. <b>Compound interest</b> earns interest on interest.",
              "<b>Reinvestment assumption:</b> every interim cash flow earns the same rate until maturity. All valuers use it.",
              "Every problem gives 3 of the 4 values (PV, FV, r, n). Solve for the fourth. A solved r is an annual rate, not a rate spread over the n years."
            ]
          },
          {
            "type": "example",
            "title": "Rs 10,000 at 7% a year",
            "given": "PV = Rs 10,000, r = 7%.",
            "steps": [
              "Year 1: 10,000 × 1.07 = Rs 10,700. Year 2: Rs 11,449. Year 3: Rs 12,250.43.",
              "Discounting: Rs 1,00,000 needed at \\(t = 3\\) is worth 1,00,000 / 1.07³ = Rs 81,630 today.",
              "Solving for r: (12,250.43 / 10,000)^(1/3) - 1 = 7% a year."
            ],
            "result": "The 7% is an annual rate, not a rate for the full 3 years."
          },
          {
            "type": "visual",
            "widget": "growth",
            "title": "Interest on interest pulls compound growth away from simple growth",
            "caption": "Rs 10,000 invested for 10 years. Move the rate to see the gap widen.",
            "conceptIds": [
              "c.compounding",
              "c.compound-interest",
              "c.simple-interest"
            ],
            "alt": "Two lines from Rs 10,000. At 7% for 10 years, compound growth reaches Rs 19,672 and simple growth reaches Rs 17,000.",
            "params": {
              "pv": 10000,
              "rate": 7,
              "years": 10,
              "showSimple": true
            }
          },
          {
            "type": "mistakes",
            "items": [
              "The lecture says Rs \"10,007\" for year 1. The correct value is Rs 10,700. The lecture says Rs 81,629. Rounded, the value is Rs 81,630.",
              "The course uses annual periods only. EMI calculations are not part of this course."
            ]
          }
        ],
        "background": "Week 7 owns these ideas and uses them to price bonds."
      }
    ]
  },
  "quick": {
    "keyIdeas": [
      "Every investment has a <b>return</b> (reward) and a risk (uncertainty). <b>Dominance and efficient choice</b>: at equal return, pick the lower risk. The risk-return trade-off says that more risk must pay more.",
      "Return = (P1 - P0) / P0. <b>Return on investment (ROI)</b> is the gain over the money invested. The expected return is the average of the returns, and standard deviation (sigma) measures risk.",
      "<b>Diversification</b> removes <b>unsystematic risk</b>. Systematic risk is the floor that no number of stocks removes.",
      "<b>Correlation</b> below +1 puts portfolio risk below the average of the risks. Portfolio weights are your one lever. Portfolio expected return is a weighted average, but two-asset portfolio variance has a correlation term.",
      "The <b>Markowitz efficient frontier</b> is the upper half of the risk-return bullet. Its leftmost point is the <b>minimum variance portfolio</b>.",
      "The <b>market portfolio</b> (index fund) has only systematic risk, and <b>beta</b> measures that risk. The risk-free asset has sigma = 0, and the risk-free rate is the intercept.",
      "<b>Capital Asset Pricing Model (CAPM):</b> required return = risk-free rate + beta × market risk premium. The <b>risk premium</b> pays for risk and Rf pays for time.",
      "<b>Time value of money:</b> present value and future value link through compounding (compound interest) and discounting, under the reinvestment assumption. Solving for the rate of return gives an annual rate."
    ],
    "formulas": [
      {
        "label": "Return",
        "latex": "R_t = \\frac{P_t - P_{t-1}}{P_{t-1}}"
      },
      {
        "label": "Standard deviation",
        "latex": "\\sigma = \\sqrt{\\frac{\\sum (R_i - \\bar{R})^2}{n-1}}"
      },
      {
        "label": "Portfolio return",
        "latex": "E(R_p) = w_A E(R_A) + w_B E(R_B)"
      },
      {
        "label": "Two-asset portfolio risk",
        "latex": "\\sigma_p = \\sqrt{w_A^2\\sigma_A^2 + w_B^2\\sigma_B^2 + 2\\rho_{AB} w_A w_B \\sigma_A\\sigma_B}"
      },
      {
        "label": "CAPM",
        "latex": "E(R_i) = R_f + \\beta_i\\,(E(R_m) - R_f)"
      },
      {
        "label": "Compounding and discounting",
        "latex": "FV_n = PV(1+r)^n, \\qquad PV = \\frac{FV_n}{(1+r)^n}"
      }
    ],
    "traps": [
      "Do not average the sigmas. Portfolio risk includes the correlation term and is lower.",
      "Use returns, not prices, in CORREL and SLOPE. In SLOPE, the stock goes first.",
      "500 stocks do not give zero risk. Systematic risk stays.",
      "Sigma is total risk. CAPM pays only for beta (systematic risk).",
      "The CAPM premium is beta × (E(Rm) - Rf), not beta × E(Rm).",
      "Return on investment (ROI) is the gain over the investment: Rs 100 to Rs 107 is 7%, not 107%."
    ],
    "recall": [
      {
        "q": "ABC has mean -1.23% and \\(\\sigma\\) 1.66%. XYZ has -0.42% and 2.07%. \\(\\rho\\) = 0.33. Give the return and risk of a 30/70 portfolio.",
        "a": "Return = 0.3 × (-1.23%) + 0.7 × (-0.42%) = -0.66%. Risk = \\(\\sqrt{0.248 + 2.100 + 0.476}\\) = 1.68%, below both averages of the two risks."
      },
      {
        "q": "An investor holds 500 stocks and says that her risk is zero. Is she correct?",
        "a": "No. She removed almost all unsystematic risk. Systematic risk (rates, recession, oil) stays as a floor."
      },
      {
        "q": "Rf = 6%, E(Rm) = 15%, beta = 1.2. What is the required return?",
        "a": "6% + 1.2 × (15% - 6%) = 6% + 10.8% = 16.8%."
      },
      {
        "q": "Why is beta, not standard deviation, the right risk measure for a diversified investor?",
        "a": "Standard deviation is total risk. Diversification removes the unsystematic part, so only systematic risk, measured by beta, remains and is paid for."
      },
      {
        "q": "What separates the efficient half of the frontier from the dominated half?",
        "a": "The minimum variance portfolio. Above it, each portfolio has the highest return for its risk. Below it, another portfolio gives more return at the same risk."
      }
    ]
  },
  "chains": [
    {
      "id": "w05-correlation-falls",
      "title": "If the correlation between the two stocks falls",
      "topic": "Portfolio risk and return",
      "steps": [
        {
          "id": "c.correlation",
          "label": "Correlation \\(\\rho_{AB}\\)",
          "dir": "down"
        },
        {
          "id": "c.two-asset-portfolio-variance",
          "label": "Cross term",
          "dir": "down",
          "via": "2\\rho_{AB}\\,w_A w_B\\,\\sigma_A\\sigma_B",
          "why": "The cross term is the only part of the formula that holds \\(\\rho\\)."
        },
        {
          "id": "c.two-asset-portfolio-variance",
          "label": "Portfolio risk \\(\\sigma_p\\)",
          "dir": "down",
          "via": "\\sigma_p = \\sqrt{w_A^2\\sigma_A^2 + w_B^2\\sigma_B^2 + 2\\rho_{AB}\\,w_A w_B\\,\\sigma_A\\sigma_B}",
          "why": "The other two terms do not change."
        },
        {
          "id": "c.efficient-frontier",
          "label": "Frontier bullet",
          "dir": "shift",
          "why": "Every mix moves to the left, so the bullet bends further left."
        }
      ],
      "holds": "The weights, the two sigmas, and the two expected returns stay the same.",
      "trap": "The expected return \\(E(R_p)\\) does not change. Correlation changes risk only.",
      "exam": {
        "kind": "numerical",
        "q": "The 30/70 ABC-XYZ portfolio has \\(\\sigma_p\\) = 1.68% at \\(\\rho\\) = 0.33 (\\(\\sigma_A\\) = 1.66%, \\(\\sigma_B\\) = 2.07%). Find \\(\\sigma_p\\) at \\(\\rho\\) = 0 and at \\(\\rho\\) = 1.",
        "a": "At \\(\\rho\\) = 0 the cross term is 0: \\(\\sigma_p = \\sqrt{0.2480 + 2.0996} = \\sqrt{2.3476}\\) = 1.53%. At \\(\\rho\\) = 1: \\(\\sigma_p\\) = 0.3 × 1.66% + 0.7 × 2.07% = 1.95%, the weighted average. The return stays at -0.66% in both cases."
      }
    },
    {
      "id": "w05-weight-shifts",
      "title": "If you move money from XYZ to ABC",
      "topic": "Portfolio risk and return",
      "steps": [
        {
          "id": "c.portfolio-weights",
          "label": "Weight in ABC \\(w_A\\)",
          "dir": "up"
        },
        {
          "id": "c.portfolio-expected-return",
          "label": "Expected return \\(E(R_p)\\)",
          "dir": "down",
          "via": "E(R_p) = w_A E(R_A) + w_B E(R_B)",
          "why": "ABC has the lower mean (-1.23% against -0.42%). The return moves in a straight line."
        },
        {
          "id": "c.minimum-variance-portfolio",
          "label": "Portfolio risk \\(\\sigma_p\\)",
          "dir": "mixed",
          "why": "Risk falls until about 66% ABC, the minimum variance point. After that, risk rises toward 1.66%."
        },
        {
          "id": "c.efficient-frontier",
          "label": "Position on the frontier",
          "dir": "shift",
          "why": "Past 66% ABC, the mix is on the dominated lower half."
        }
      ],
      "holds": "The returns, sigmas, and correlation of the two stocks stay the same.",
      "trap": "Return is linear in the weights. Risk is not.",
      "exam": {
        "kind": "numerical",
        "q": "The weight in ABC goes from 30% to 90%. Find the new expected return. Is the move sensible?",
        "a": "\\(E(R_p)\\) = 0.9 × (-1.23%) + 0.1 × (-0.42%) = -1.15% (portfolio J). J has a risk of 1.57%. Portfolio E (40% ABC) has about the same risk (1.59%) and a higher return (-0.74%). J is dominated, so the move is not sensible."
      }
    },
    {
      "id": "w05-more-stocks",
      "title": "If you add more stocks to the portfolio",
      "topic": "Portfolio risk and return",
      "steps": [
        {
          "id": "c.diversification",
          "label": "Number of stocks",
          "dir": "up"
        },
        {
          "id": "c.unsystematic-risk",
          "label": "Unsystematic risk",
          "dir": "down",
          "why": "Company-specific shocks cancel each other."
        },
        {
          "id": "c.total-risk",
          "label": "Total risk",
          "dir": "down",
          "via": "\\text{Total risk} = \\text{systematic} + \\text{unsystematic}",
          "why": "Total risk falls toward a floor."
        },
        {
          "id": "c.systematic-risk",
          "label": "Systematic risk (the floor)",
          "dir": "same",
          "why": "Rates, recession, and oil hit all stocks together."
        },
        {
          "id": "c.beta",
          "label": "Risk that earns a premium",
          "dir": "same",
          "why": "The market pays only for the risk that stays. Beta measures it."
        }
      ],
      "holds": "The stocks are not perfectly correlated.",
      "trap": "Diversification never takes risk to zero.",
      "exam": {
        "kind": "theory",
        "q": "Stock P has \\(\\sigma\\) = 40%. Stock Q has \\(\\sigma\\) = 25%. An analyst says that P must have the higher required return. Is this true for a diversified investor?",
        "a": "Not always. A diversified investor removes the unsystematic part of sigma. CAPM uses beta only. If Q has the higher beta, Q has the higher required return."
      }
    },
    {
      "id": "w05-beta-rises",
      "title": "If the beta of a stock rises",
      "topic": "Portfolio risk and return",
      "steps": [
        {
          "id": "c.beta",
          "label": "Beta \\(\\beta_i\\)",
          "dir": "up"
        },
        {
          "id": "c.risk-premium",
          "label": "Risk premium",
          "dir": "up",
          "via": "\\beta_i\\,(E(R_m) - R_f)"
        },
        {
          "id": "c.capm",
          "label": "Required return \\(E(R_i)\\)",
          "dir": "up",
          "via": "E(R_i) = R_f + \\beta_i\\,(E(R_m) - R_f)"
        },
        {
          "id": "c.discount-rate",
          "label": "Discount rate",
          "dir": "up",
          "why": "Week 6 uses the CAPM return as the discount rate."
        },
        {
          "id": "c.valuation-principle",
          "label": "Value of the stock",
          "dir": "down",
          "via": "PV = \\frac{CF_n}{(1+r)^n}",
          "why": "A higher rate shrinks the present value of every cash flow."
        }
      ],
      "holds": "\\(R_f\\), \\(E(R_m)\\), and the cash flows stay the same.",
      "trap": "The premium is \\(\\beta \\times (E(R_m) - R_f)\\), not \\(\\beta \\times E(R_m)\\).",
      "exam": {
        "kind": "numerical",
        "q": "\\(R_f\\) = 6%, \\(E(R_m)\\) = 15%. Beta rises from 1.2 to 1.5. Find the new required return. A cash flow of Rs 1,000 is due in one year. By how much does its value fall?",
        "a": "Old: 6% + 1.2 × 9% = 16.8%. New: 6% + 1.5 × 9% = 19.5%. Value: 1,000 / 1.168 = Rs 856.16, and 1,000 / 1.195 = Rs 836.82. The value falls by Rs 19.34."
      }
    },
    {
      "id": "w05-risk-free-rises",
      "title": "If the risk-free rate rises and the market return stays the same",
      "topic": "Portfolio risk and return",
      "steps": [
        {
          "id": "c.risk-free-rate",
          "label": "Risk-free rate \\(R_f\\)",
          "dir": "up"
        },
        {
          "id": "c.market-risk-premium",
          "label": "Market risk premium",
          "dir": "down",
          "via": "E(R_m) - R_f"
        },
        {
          "id": "c.capm",
          "label": "Required return \\(E(R_i)\\)",
          "dir": "mixed",
          "via": "E(R_i) = R_f\\,(1 - \\beta_i) + \\beta_i\\,E(R_m)",
          "why": "It rises if beta is below 1. It falls if beta is above 1."
        },
        {
          "id": "c.security-market-line",
          "label": "Security market line",
          "dir": "shift",
          "why": "Week 6: the intercept rises and the slope falls."
        }
      ],
      "holds": "\\(E(R_m)\\) stays the same.",
      "trap": "If the question holds the market premium fixed instead, every required return rises by the full change in \\(R_f\\).",
      "exam": {
        "kind": "numerical",
        "q": "\\(R_f\\) rises from 6% to 7%. \\(E(R_m)\\) stays at 15%. What happens to the required return of a stock with beta 1.2, and of a stock with beta 0.5?",
        "a": "Beta 1.2: 7% + 1.2 × 8% = 16.6%, down from 16.8%. Beta 0.5: 7% + 0.5 × 8% = 11%, up from 6% + 0.5 × 9% = 10.5%."
      }
    },
    {
      "id": "w05-rate-rises",
      "title": "If the interest rate rises",
      "topic": "Rates, money, and banks",
      "steps": [
        {
          "id": "c.discounting",
          "label": "Rate \\(r\\)",
          "dir": "up"
        },
        {
          "id": "c.present-value",
          "label": "Present value of a future amount",
          "dir": "down",
          "via": "PV = \\frac{FV_n}{(1+r)^n}"
        },
        {
          "id": "c.price-yield-relationship",
          "label": "Bond price",
          "dir": "down",
          "why": "Week 7: a bond price is the present value of its coupons and face value."
        },
        {
          "id": "c.duration",
          "label": "Size of the fall for a long bond",
          "dir": "up",
          "why": "Week 8: the same rate change has a larger effect on far cash flows. Duration measures this."
        }
      ],
      "holds": "The future amount and the time to wait stay the same.",
      "trap": "The future value of money invested today rises. Only values brought back to today fall.",
      "exam": {
        "kind": "numerical",
        "q": "You need Rs 1,00,000 in 3 years. The rate rises from 7% to 10%. How much must you set aside today? Do the same for 10 years.",
        "a": "3 years: 1,00,000 / 1.07³ = Rs 81,630 falls to 1,00,000 / 1.10³ = Rs 75,131, a fall of 8.0%. 10 years: Rs 50,835 falls to Rs 38,554, a fall of 24.2%. The longer the wait, the larger the effect of the same rate change."
      }
    },
    {
      "id": "w05-rates-fall-reinvestment",
      "title": "If rates fall after you buy a bond",
      "topic": "Rates, money, and banks",
      "steps": [
        {
          "id": "c.reinvestment-assumption",
          "label": "Rate on reinvested coupons",
          "dir": "down"
        },
        {
          "id": "c.reinvestment-risk",
          "label": "Realised return compared with YTM",
          "dir": "down",
          "why": "Week 7: YTM assumes that each coupon is reinvested at the YTM."
        },
        {
          "id": "c.price-reinvestment-offset",
          "label": "Bond price before maturity",
          "dir": "up",
          "why": "Week 8: the price gain offsets the lower reinvestment income."
        }
      ],
      "holds": "You hold the bond and the coupons are paid on time.",
      "trap": "YTM is a promised return only if every coupon is reinvested at the same rate.",
      "exam": {
        "kind": "theory",
        "q": "You buy a 5-year bond at a YTM of 8% and hold it to maturity. Rates fall to 6% the next day and stay there. Is your realised return 8%?",
        "a": "No. YTM assumes that every coupon is reinvested at 8%. The coupons now earn 6%, so the realised return is below 8%. The bond price rises, but an investor who holds to maturity does not collect that gain."
      }
    }
  ]
};
