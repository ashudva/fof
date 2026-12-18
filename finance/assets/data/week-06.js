// Week 6 notes, schema v2. Source: _work/v2-spec/week-06.mjs. Built by scripts/finance-v2-convert.mjs from _work/v1/week-06.js. Edit the spec, not this file.
window.FIN_NOTES = window.FIN_NOTES || { weeks: {} };
window.FIN_NOTES.weeks["week-06"] = {
  "week": 6,
  "title": "Equity Portfolio Management (Part 2)",
  "module": "Equity portfolio management",
  "overview": "Where does beta come from, and what do we do with it? This week estimates beta by regression and draws CAPM as the security market line. It uses the CAPM return as the discount rate, grades funds on risk, measures a four-stock portfolio with matrices, and splits wealth across asset classes.",
  "bigIdeas": [
    {
      "text": "Beta comes from a regression of stock returns on market returns. CAPM turns beta into a required return, and that return is the discount rate that values cash flows.",
      "sections": [
        "w06-regression-beta",
        "w06-sml",
        "w06-valuation",
        "w06-discount-rate"
      ]
    },
    {
      "text": "Judge a fund by its return for the risk it took. Alpha, the Sharpe ratio, and the Treynor ratio define that risk in different ways.",
      "sections": [
        "w06-risk-adjusted",
        "w06-portfolio-beta",
        "w06-jensens-alpha",
        "w06-sharpe-treynor"
      ]
    },
    {
      "text": "Portfolio return adds up, but portfolio risk does not. The covariance matrix uses every pair of stocks to measure the risk of a portfolio.",
      "sections": [
        "w06-diversification-benefit",
        "w06-correlation-matrix",
        "w06-matrix-variance"
      ]
    },
    {
      "text": "Asset allocation matters most. Your goal, horizon, and age set the mix of equity, debt, gold, and real estate.",
      "sections": [
        "w06-asset-allocation",
        "w06-asset-classes",
        "w06-allocation-framework"
      ]
    }
  ],
  "storyline": [
    {
      "section": "w06-returns-not-prices",
      "text": "Prices sit on different scales, so we compare assets through their returns. Beta comes from returns too."
    },
    {
      "section": "w06-regression-beta",
      "text": "Week 5 defined beta as a slope. A regression of stock returns on market returns estimates it. CAPM then turns beta into a return."
    },
    {
      "section": "w06-sml",
      "text": "The security market line plots that CAPM return against beta. A stock above the line is cheap and a stock below it is expensive. The same return also serves as a discount rate."
    },
    {
      "section": "w06-valuation",
      "text": "Value is the present value of cash flows, and CAPM gives the discount rate. A riskier asset has a higher rate and a lower value. Risk now has a price, so we can grade a fund against it."
    },
    {
      "section": "w06-risk-adjusted",
      "text": "Three measures grade a fund against its risk: alpha, the Sharpe ratio, and the Treynor ratio. They use the beta or the sigma of a whole portfolio."
    },
    {
      "section": "w06-sharpe-treynor",
      "text": "Sharpe divides by portfolio sigma, and that sigma depends on how every pair of stocks moves. So we need a method for many stocks."
    },
    {
      "section": "w06-matrix-variance",
      "text": "The matrix method measures the risk of any number of stocks. Next, the question becomes how to split money across asset classes."
    },
    {
      "section": "w06-asset-allocation",
      "text": "The split across asset classes matters most. Goals, horizon, and age decide the mix."
    }
  ],
  "detailed": {
    "sections": [
      {
        "id": "w06-returns-not-prices",
        "conceptIds": [
          "c.returns-not-prices",
          "c.annualization"
        ],
        "heading": "Compare assets by their returns, not their prices",
        "takeaway": "A share price alone says nothing about the quality of a company. Convert prices to returns first, then do all later work on returns.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Prices of different companies sit on different scales. Average, sigma, correlation, and beta all use returns."
          },
          {
            "type": "example",
            "title": "A stock split",
            "given": "You hold one share at Rs 100. The company splits each share into two.",
            "steps": [
              "After the split, you hold two shares.",
              "Each share trades at Rs 50.",
              "Your holding is 2 × Rs 50 = Rs 100."
            ],
            "result": "The price halves, but the value stays at Rs 100. The company is not worse because its price is Rs 50."
          },
          {
            "type": "compare",
            "label": "Wrong and correct comparisons",
            "headers": [
              "Wrong comparison",
              "Correct comparison"
            ],
            "rows": [
              [
                "FMCG stock at Rs 5,000 is better than a pharma stock at Rs 2,500",
                "Compare the average returns and the sigmas of the two stocks"
              ],
              [
                "The price fell from Rs 100 to Rs 50 after a split, so the firm is weaker",
                "The return over the split is zero for the holder"
              ]
            ]
          },
          {
            "type": "text",
            "label": "Annualising",
            "text": "Mean daily returns are close to zero. To put a daily mean on an annual scale, multiply it by about 250 to 252 trading days."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Annualised mean return (not in the exam)",
                "latex": "\\bar{R}_{\\text{annual}} \\approx 252 \\times \\bar{R}_{\\text{daily}}"
              }
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Much of the analysis in finance happens on returns, not on companies or prices. Beta also tracks returns.",
              "You must compute a percent return from consecutive prices in the exam. The exam does not ask annualisation."
            ]
          }
        ]
      },
      {
        "id": "w06-regression-beta",
        "conceptIds": [
          "c.regression-beta",
          "c.linear-regression",
          "c.ex-abc-beta"
        ],
        "heading": "Beta is the slope of the line through stock returns and market returns",
        "takeaway": "Beta is the slope of the best-fit line of stock returns against market returns. It shows how strongly the stock follows the market.",
        "builds": {
          "id": "c.beta",
          "text": "Week 5 defined beta as a slope. This section estimates it from real returns."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A doctor measures a fever with a thermometer. An investor measures market risk with beta."
          },
          {
            "type": "steps",
            "label": "How to estimate beta",
            "items": [
              "Convert the stock prices and the Nifty 50 index levels to returns.",
              "Plot one dot a day: market return on x, stock return on y.",
              "<b>Linear regression</b> fits the best straight line through the cloud. The slope is beta. The intercept is alpha, the return that the market does not explain.",
              "In Excel, use =SLOPE(ABC returns, Nifty 50 returns). Y first, X second."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Security characteristic line",
                "latex": "R_i = \\alpha + \\beta\\,R_m",
                "where": [
                  "\\(R_i\\): return of the stock (y)",
                  "\\(R_m\\): return of the market (x)",
                  "\\(\\beta\\): slope, the sensitivity to the market",
                  "\\(\\alpha\\): intercept, the return not explained by the market"
                ]
              },
              {
                "label": "Beta in Excel",
                "latex": "\\beta = \\text{SLOPE}(R_{\\text{ABC}},\\, R_{\\text{Nifty}})"
              }
            ]
          },
          {
            "type": "example",
            "title": "ABC Ltd against the Nifty 50",
            "given": "Daily returns of ABC Ltd (y) and of the Nifty 50 (x).",
            "steps": [
              "Type =SLOPE(ABC returns, Nifty 50 returns).",
              "Excel gives beta = 1.4.",
              "Market up 10%: ABC rises about 1.4 × 10% = 14%.",
              "Market down 10%: ABC falls about 14%."
            ],
            "result": "Beta 1.4 is above 1. ABC amplifies the market both ways. It is an aggressive stock."
          },
          {
            "type": "visual",
            "widget": "scatter",
            "title": "The slope of the line through the daily dots is beta",
            "caption": "Illustrative data: 14 trading days with the Nifty 50 on x and ABC Ltd on y. Most dots sit in the market-up, stock-up and market-down, stock-down quadrants.",
            "conceptIds": [
              "c.regression-beta",
              "c.linear-regression",
              "c.ex-abc-beta"
            ],
            "alt": "Scatter of 14 daily returns. The fitted line has slope 1.40 and passes through the origin, so alpha is about zero.",
            "params": {
              "points": [
                {
                  "x": -1.8,
                  "y": -2.22
                },
                {
                  "x": -1.3,
                  "y": -2.22
                },
                {
                  "x": -0.9,
                  "y": -1.06
                },
                {
                  "x": -0.6,
                  "y": -1.14
                },
                {
                  "x": -0.3,
                  "y": -0.32
                },
                {
                  "x": -0.2,
                  "y": 0.22
                },
                {
                  "x": 0.1,
                  "y": -0.06
                },
                {
                  "x": 0.3,
                  "y": -0.18
                },
                {
                  "x": 0.4,
                  "y": 0.86
                },
                {
                  "x": 0.7,
                  "y": 0.78
                },
                {
                  "x": 1,
                  "y": 1.8
                },
                {
                  "x": 1.2,
                  "y": 1.38
                },
                {
                  "x": 1.5,
                  "y": 2.3
                },
                {
                  "x": -0.1,
                  "y": -0.14
                }
              ],
              "xLabel": "Nifty 50 daily return (%)",
              "yLabel": "ABC Ltd daily return (%)",
              "format": "pct",
              "digits": 1,
              "fitLabel": "Beta",
              "readout": "Slope = beta = 1.40. Intercept = alpha = 0.00, so the line passes through the origin."
            }
          },
          {
            "type": "compare",
            "label": "Where the dots fall",
            "headers": [
              "Quadrant",
              "Market",
              "Stock",
              "How often for a positive-beta stock"
            ],
            "rows": [
              [
                "1",
                "Up",
                "Up",
                "Most days"
              ],
              [
                "3",
                "Down",
                "Down",
                "Most days"
              ],
              [
                "2 and 4",
                "One up, one down",
                "Opposite move",
                "Rare"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Swap the SLOPE arguments and Excel gives a wrong beta. Stock first (y), market second (x). The video calls this the one rule that trips everyone up.",
              "Beta does not say if a stock is good. It says how strongly the stock follows the market. Sigma is the total spread, and beta is the part that the market drives."
            ]
          }
        ],
        "background": "Week 11 owns linear regression. This week needs only the intuition: one variable moves, and the other responds on average, like rainfall and umbrella sales. The beta from this line is the x-axis of the security market line in the next section."
      },
      {
        "id": "w06-sml",
        "conceptIds": [
          "c.security-market-line",
          "c.ex-sml-mispricing"
        ],
        "heading": "A stock above the security market line is cheap, and one below is expensive",
        "takeaway": "The security market line plots the CAPM return against beta. A stock above the line is underpriced. A stock below it is overpriced.",
        "blocks": [
          {
            "type": "formula",
            "items": [
              {
                "label": "SML (CAPM)",
                "latex": "E(R_i) = R_f + \\beta_i\\,\\big(E(R_m) - R_f\\big)",
                "where": [
                  "Intercept: \\(R_f\\)",
                  "Slope: \\(E(R_m) - R_f\\)"
                ]
              }
            ]
          },
          {
            "type": "list",
            "label": "How to read the line",
            "items": [
              "The intercept is \\(R_f\\), where \\(\\beta = 0\\). The slope is the market risk premium, \\(E(R_m) - R_f\\).",
              "\\(R_f\\) and \\(E(R_m)\\) are the same for every stock. Only beta changes along the line."
            ]
          },
          {
            "type": "compare",
            "label": "Where the stock sits",
            "headers": [
              "Position",
              "The stock offers",
              "Price is",
              "What happens"
            ],
            "rows": [
              [
                "Above the line",
                "More than CAPM asks",
                "Underpriced (undervalued)",
                "Buyers push the price up until it sits on the line"
              ],
              [
                "On the line",
                "Exactly what CAPM asks",
                "Fair",
                "No pressure"
              ],
              [
                "Below the line",
                "Less than CAPM asks",
                "Overpriced (overvalued)",
                "Sellers push the price down"
              ]
            ]
          },
          {
            "type": "example",
            "title": "Stock A versus stock B, both with beta 2",
            "given": "\\(R_f\\) = 6%, \\(E(R_m)\\) = 15%, \\(\\beta\\) = 2 for both stocks. Stock B offers 28%. Stock A offers less than the line.",
            "steps": [
              "Required return on the SML = 6% + 2 × (15% - 6%) = 6% + 18% = 24%.",
              "Stock B offers 28% > 24%. It sits above the SML: undervalued, so its price will rise.",
              "Stock A offers less than 24%. It sits below the SML: overvalued, so its price will fall."
            ],
            "result": "Stock B is attractive. Both prices move until each stock offers 24%, the return on the line."
          },
          {
            "type": "visual",
            "widget": "sml",
            "title": "Stock B pays more than the line asks for beta 2, so its price must rise",
            "caption": "SML with Rf = 6% and E(Rm) = 15%. Stock B (28%, above the line) is undervalued and stock A (below the line) is overvalued. Stock B is from the live class. The 20% for stock A is illustrative, because the class says only \"below 24%\".",
            "conceptIds": [
              "c.security-market-line",
              "c.ex-sml-mispricing"
            ],
            "alt": "The security market line rises from 6% at beta 0 to 24% at beta 2. At beta 2, stock B at 28% is above the line and stock A at 20% is below it.",
            "params": {
              "rf": 6,
              "rm": 15,
              "beta": 2,
              "betaMin": 0,
              "betaMax": 2.6,
              "regions": false,
              "assets": [
                {
                  "label": "Stock B: 28%",
                  "beta": 2,
                  "ret": 28,
                  "role": "return"
                },
                {
                  "label": "Stock A: 20%",
                  "beta": 2,
                  "ret": 20,
                  "role": "risk"
                }
              ]
            }
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Compare a stock with the SML return at the same beta, not with another stock.",
              "Undervalued means that the price will rise. Overvalued means that the price will fall."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The live class once says \"required return on the market is 24%\". The instructor means the required return on the stock with beta 2. The market return is 15%."
            ]
          }
        ],
        "background": "Week 5 solved for this beta: \\(\\beta\\) = (24% - 6%) / (15% - 6%) = 2."
      },
      {
        "id": "w06-valuation",
        "conceptIds": [
          "c.valuation-principle",
          "c.cash-generating-ability",
          "c.common-valuation-model"
        ],
        "heading": "Value is the present value of future cash flows",
        "takeaway": "An asset is worth the present value of the cash flows that it will make. Price is what we see. Value is our estimate.",
        "blocks": [
          {
            "type": "steps",
            "label": "How to value an asset",
            "items": [
              "Draw a timeline from \\(t = 0\\). Put each expected cash flow at its date.",
              "Discount each cash flow once for each year that it is away.",
              "Add the present values. The sum is the value today."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Single period",
                "latex": "V_0 = \\frac{CF_1}{1+r}"
              },
              {
                "label": "Two periods",
                "latex": "V_0 = \\frac{CF_1}{1+r} + \\frac{CF_2}{(1+r)^2}"
              },
              {
                "label": "Value equation, T periods",
                "latex": "V_0 = \\sum_{t=1}^{T} \\frac{CF_t}{(1+r)^t}"
              }
            ]
          },
          {
            "type": "text",
            "label": "Two inputs",
            "text": "Every model needs two inputs: the cash flow and the discount rate r. Here CAPM gives r."
          },
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "Week 5 tools feed the one input that valuation still needs",
            "caption": "The chain from regression beta to value. The cash flow is given in this course, so CAPM supplies the only missing input.",
            "conceptIds": [
              "c.valuation-principle",
              "c.discount-rate",
              "c.regression-beta"
            ],
            "alt": "The risk-free rate goes into CAPM with beta. CAPM gives the discount rate. That rate values the cash flows, and that value is the bond price.",
            "code": "flowchart TD\n  RF[\"Risk-free rate\"] --> C[\"CAPM with beta\"]\n  C --> R[\"Discount rate r\"]\n  R --> V[\"Value of cash flows\"]\n  V --> BP[\"Bond price later\"]\n  class RF safe\n  class C,BP ctx\n  class R,V ret"
          },
          {
            "type": "compare",
            "label": "Where the value of an asset lives",
            "headers": [
              "Asset",
              "Where its value lives"
            ],
            "rows": [
              [
                "Education",
                "Costs money now, pays back as higher lifetime earnings"
              ],
              [
                "A laptop",
                "A tool that helps to earn future income"
              ],
              [
                "An Infosys share",
                "A claim on the future cash flows of the company"
              ],
              [
                "A city flat",
                "Rent or resale value in the future"
              ]
            ]
          },
          {
            "type": "compare",
            "label": "Two ideas behind valuation",
            "headers": [
              "Idea",
              "Meaning"
            ],
            "rows": [
              [
                "Cash generating ability",
                "An asset has value because it will create economic value later. It is the second defining trait of an asset, after liquidity."
              ],
              [
                "Common valuation model",
                "Two skilled analysts never get one value for one company. A shared model keeps the results consistent and comparable."
              ]
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "This course does not value stocks. That comes next trimester. Weeks 7 and 8 use the same idea for bonds."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "In valuation, \"value\" and \"present value\" mean the same thing: the worth today of money that comes later."
            ]
          }
        ],
        "background": "Painting analogy: artists with the same scene and the same tools still paint different canvases. Aim for a shared method, not for one perfect number. Week 7 owns present value and discounting. This section only applies them."
      },
      {
        "id": "w06-discount-rate",
        "conceptIds": [
          "c.discount-rate",
          "c.ex-discount-rate-sensitivity"
        ],
        "heading": "A riskier asset has a higher discount rate, so it is worth less today",
        "takeaway": "The discount rate r turns a future cash flow into a present value. Higher risk means higher r, and higher r means lower value.",
        "builds": {
          "id": "c.capm",
          "text": "CAPM gives the discount rate: the risk-free rate plus beta times the market risk premium."
        },
        "blocks": [
          {
            "type": "chain",
            "label": "From risk to value",
            "steps": [
              {
                "label": "Beta of the asset",
                "dir": "up"
              },
              {
                "label": "Discount rate r",
                "dir": "up",
                "via": "r = R_f + \\beta\\,\\big(E(R_m) - R_f\\big)",
                "why": "Riskier asset, higher r."
              },
              {
                "label": "Present value",
                "dir": "down",
                "via": "PV = \\frac{CF}{(1+r)^n}",
                "why": "The more distant the cash flow, the stronger the effect of r."
              }
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Discount rate from CAPM",
                "latex": "r = R_f + \\beta\\,\\big(E(R_m) - R_f\\big)"
              },
              {
                "label": "Present value of one cash flow",
                "latex": "PV = \\frac{CF}{(1+r)^n}"
              }
            ]
          },
          {
            "type": "example",
            "title": "Rs 1,000 due in one year at 0% and at 30%",
            "given": "CF = Rs 1,000, n = 1.",
            "steps": [
              "At r = 0%: PV = 1,000 / 1.00 = Rs 1,000. This is the highest value that the cash flow can have.",
              "At r = 30%: PV = 1,000 / 1.30 = Rs 769.23.",
              "At r = 30% for 7 years: PV = 1,000 / 1.30⁷ = Rs 159.37."
            ],
            "result": "One year at 30% cuts the value by 23%. A fall of more than 80% needs a cash flow about 7 years away."
          },
          {
            "type": "visual",
            "widget": "line",
            "title": "Value falls as the discount rate rises, and falls faster for distant cash flows",
            "caption": "Present value of Rs 1,000 due in 1 year and in 7 years, at discount rates from 0% to 30%.",
            "conceptIds": [
              "c.discount-rate",
              "c.ex-discount-rate-sensitivity"
            ],
            "alt": "Two falling curves start at Rs 1,000 at 0%. At 30%, the one-year cash flow is worth Rs 769 and the seven-year cash flow is worth Rs 159.",
            "params": {
              "x": [
                0,
                5,
                10,
                15,
                20,
                25,
                30
              ],
              "series": [
                {
                  "label": "Due in 1 year",
                  "values": [
                    1000,
                    952.38,
                    909.09,
                    869.57,
                    833.33,
                    800,
                    769.23
                  ]
                },
                {
                  "label": "Due in 7 years",
                  "values": [
                    1000,
                    710.68,
                    513.16,
                    375.94,
                    279.08,
                    209.72,
                    159.37
                  ]
                }
              ],
              "xLabel": "Discount rate, r (%)",
              "yLabel": "Present value (Rs)",
              "yFormat": "num",
              "digits": 0,
              "zero": true,
              "emphasis": 0
            }
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "The riskier the asset, the higher the discount rate. Small changes in r swing today's value a lot."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The video says that Rs 1,000 at 30% falls to Rs 167, \"a fall of more than 80%\". For one year, the correct value is 1,000 / 1.30 = Rs 769.",
              "This discount rate is the required return in valuation. It is not the central bank lending rate of Week 2."
            ]
          }
        ],
        "background": "Week 7 uses the same r, called the required return, to price bonds."
      },
      {
        "id": "w06-risk-adjusted",
        "conceptIds": [
          "c.risk-adjusted-performance"
        ],
        "heading": "A high return means little until you know the risk behind it",
        "takeaway": "Judge a return against the risk taken to earn it. A return number alone cannot tell skill from luck.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Two fund managers can both report 18%. One earned it through skill. The other took large risks and got lucky. Compare the return with a measure of risk: total risk (sigma) or systematic risk (beta)."
          },
          {
            "type": "example",
            "title": "Two runners, one race",
            "given": "Arjun runs 10 km in 48 minutes on a flat road. Rohan runs 10 km in 52 minutes uphill with a 20 kg backpack.",
            "steps": [
              "On raw time, Arjun wins.",
              "Adjust for the difficulty: Rohan carried far more load."
            ],
            "result": "Rohan gave the better performance. In investing, the backpack is the risk."
          },
          {
            "type": "compare",
            "label": "Three measures of a portfolio",
            "headers": [
              "Measure",
              "Risk used",
              "Question that it answers"
            ],
            "rows": [
              [
                "Jensen's alpha",
                "Beta, through CAPM",
                "Did the fund beat the return that CAPM predicts for its beta?"
              ],
              [
                "Sharpe ratio",
                "Sigma (total risk)",
                "How much excess return for each unit of total risk?"
              ],
              [
                "Treynor ratio",
                "Beta (systematic risk)",
                "How much excess return for each unit of systematic risk?"
              ]
            ]
          },
          {
            "type": "text",
            "label": "Memory hook",
            "text": "Think of the three measures as the term exams for a portfolio."
          },
          {
            "type": "mistakes",
            "items": [
              "A higher return is not automatically better. Two students with 90% can have different skill."
            ]
          }
        ]
      },
      {
        "id": "w06-diversification-benefit",
        "conceptIds": [
          "c.diversification-benefit",
          "c.weight-simulation"
        ],
        "heading": "Return adds up, risk does not, and the gap is the diversification benefit",
        "takeaway": "Return is linear in the weights but risk is not. Correlation below +1 puts portfolio risk below the straight line.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "The gap between the straight line and the curve is the <b>diversification benefit</b>. It is the risk that you save."
          },
          {
            "type": "steps",
            "label": "How to trace the curve",
            "items": [
              "Keep the same assets. Their returns, sigmas, and correlation are fixed.",
              "Change only the weights, which sum to 1. Each set of weights is one portfolio.",
              "Compute the return and risk of each portfolio and plot the point. A computer can make one lakh scenarios.",
              "The points trace the Markowitz curve. Week 5 owns the frontier."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Return: linear in the weights",
                "latex": "E(R_p) = w_1 R_1 + w_2 R_2 + \\dots + w_n R_n"
              },
              {
                "label": "Risk with correlation +1 (no benefit)",
                "latex": "\\sigma_p = w_A\\sigma_A + w_B\\sigma_B"
              }
            ]
          },
          {
            "type": "example",
            "title": "The 50/50 ABC-XYZ portfolio from Week 5",
            "given": "\\(\\sigma_{ABC}\\) = 1.66%, \\(\\sigma_{XYZ}\\) = 2.07%, \\(\\rho\\) = 0.33, 50% in each stock.",
            "steps": [
              "Straight-line risk (\\(\\rho = +1\\)) = 0.5 × 1.66% + 0.5 × 2.07% = 1.865%.",
              "ABC term = 0.25 × 2.7556 = 0.6889. XYZ term = 0.25 × 4.2849 = 1.0712.",
              "Cross term = 2 × 0.33 × 0.25 × 1.66 × 2.07 = 0.5670.",
              "Actual risk = \\(\\sqrt{0.6889 + 1.0712 + 0.5670} = \\sqrt{2.3271}\\) = 1.525%.",
              "Diversification benefit = 1.865% - 1.525% = 0.34%."
            ],
            "result": "At 50/50 you keep the average return, but you carry about 0.34% less daily risk."
          },
          {
            "type": "visual",
            "widget": "line",
            "title": "Correlation below +1 bends risk below the straight line",
            "caption": "ABC and XYZ from Week 5. The grey line is the risk with no diversification benefit, \\(\\rho = +1\\). The blue curve is the actual risk. The gap between them is the risk you save. At 100% ABC both lines meet again at 1.66%.",
            "conceptIds": [
              "c.diversification-benefit",
              "c.weight-simulation"
            ],
            "alt": "Two lines of daily risk against the weight in ABC from 0% to 100%. The straight line falls from 2.07% to 1.66%. The curve dips to 1.49% near 60% to 70% ABC, then meets the straight line at 1.66%.",
            "params": {
              "x": [
                0,
                10,
                20,
                30,
                40,
                50,
                60,
                70,
                80,
                90,
                100
              ],
              "series": [
                {
                  "label": "ρ = 0.33",
                  "values": [
                    2.07,
                    1.924,
                    1.793,
                    1.68,
                    1.59,
                    1.525,
                    1.491,
                    1.487,
                    1.516,
                    1.574,
                    1.66
                  ]
                },
                {
                  "label": "ρ = +1",
                  "values": [
                    2.07,
                    2.029,
                    1.988,
                    1.947,
                    1.906,
                    1.865,
                    1.824,
                    1.783,
                    1.742,
                    1.701,
                    1.66
                  ]
                }
              ],
              "xLabel": "Weight in ABC (%)",
              "yLabel": "Daily risk, σ (%)",
              "yFormat": "pct",
              "digits": 2,
              "emphasis": 0
            }
          },
          {
            "type": "mistakes",
            "items": [
              "The weights are the only lever of a fund manager. The skill is in the choice of weights.",
              "If risk added up like return, the risk-return graph would be a straight line. The curve is the sign of diversification."
            ]
          }
        ]
      },
      {
        "id": "w06-portfolio-beta",
        "conceptIds": [
          "c.portfolio-beta",
          "c.ex-portfolio-beta"
        ],
        "heading": "Portfolio beta is the weighted average of the betas",
        "takeaway": "Betas add up as a weighted average. Sigmas do not. Beta has no correlation term, so company risk drops out.",
        "blocks": [
          {
            "type": "formula",
            "items": [
              {
                "label": "Portfolio beta",
                "latex": "\\beta_p = \\sum_{i=1}^{n} w_i\\,\\beta_i",
                "where": [
                  "\\(w_i\\): weight of security i",
                  "\\(\\beta_i\\): beta of security i"
                ]
              }
            ]
          },
          {
            "type": "example",
            "title": "Three securities",
            "given": "Security 1: w = 0.50, \\(\\beta\\) = 1.20. Security 2: w = 0.30, \\(\\beta\\) = 0.80. Security 3: w = 0.20, \\(\\beta\\) = 1.50.",
            "steps": [
              "0.50 × 1.20 = 0.60.",
              "0.30 × 0.80 = 0.24.",
              "0.20 × 1.50 = 0.30.",
              "\\(\\beta_p\\) = 0.60 + 0.24 + 0.30."
            ],
            "result": "\\(\\beta_p\\) = 1.14. The portfolio is a little more volatile than the market."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "Three weighted betas add up to a portfolio beta of 1.14",
            "caption": "Each bar is weight × beta for one security. Weights 0.50, 0.30, 0.20. Betas 1.20, 0.80, 1.50.",
            "conceptIds": [
              "c.portfolio-beta",
              "c.ex-portfolio-beta"
            ],
            "alt": "Horizontal bars: security 1 contributes 0.60, security 2 contributes 0.24, security 3 contributes 0.30. The portfolio bar is 1.14.",
            "params": {
              "categories": [
                "Security 1",
                "Security 2",
                "Security 3",
                "Portfolio beta"
              ],
              "values": [
                0.6,
                0.24,
                0.3,
                1.14
              ],
              "role": "market",
              "highlight": "Portfolio beta",
              "format": "num",
              "digits": 2,
              "xLabel": "Contribution to portfolio beta"
            }
          },
          {
            "type": "compare",
            "label": "Sigma and beta of a portfolio",
            "headers": [
              "",
              "Portfolio sigma",
              "Portfolio beta"
            ],
            "rows": [
              [
                "Measures",
                "Total risk",
                "Systematic (market) risk only"
              ],
              [
                "Weighted average?",
                "No",
                "Yes"
              ],
              [
                "Why",
                "Correlation interferes",
                "No correlation term, company risk is diversified away"
              ],
              [
                "Drives",
                "The curved Markowitz frontier",
                "The required return under CAPM"
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "CAPM assumes that investors hold diversified portfolios. Company risk then falls to almost zero, so beta is the risk that matters. Above 1, the portfolio swings more than the market. Below 1, it swings less."
          },
          {
            "type": "mistakes",
            "items": [
              "Do not average the sigmas. Do average the betas.",
              "The 1.14 is the input for alpha and the Treynor ratio of a portfolio."
            ]
          }
        ]
      },
      {
        "id": "w06-jensens-alpha",
        "conceptIds": [
          "c.jensens-alpha"
        ],
        "heading": "Jensen's alpha asks if the manager beat the CAPM return",
        "takeaway": "Jensen's alpha is the actual return minus the CAPM return for the portfolio beta. A positive alpha means skill.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A fund in a rising market can beat the index only because it carries more beta. Alpha gives each portfolio its own benchmark, set by its beta."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Jensen's alpha",
                "latex": "\\alpha_p = R_p - \\big[R_f + \\beta_p\\,(R_m - R_f)\\big]",
                "where": [
                  "\\(R_p\\): actual return of the portfolio",
                  "\\(R_m\\): return of the market (Nifty 50)"
                ]
              }
            ]
          },
          {
            "type": "compare",
            "label": "Read the sign",
            "headers": [
              "Alpha",
              "Meaning"
            ],
            "rows": [
              [
                "\\(\\alpha > 0\\)",
                "Skill: the manager added value"
              ],
              [
                "\\(\\alpha = 0\\)",
                "No value added"
              ],
              [
                "\\(\\alpha < 0\\)",
                "Value destroyed"
              ]
            ]
          },
          {
            "type": "example",
            "title": "ABC growth fund",
            "given": "\\(R_f\\) = 6%, \\(\\beta_p\\) = 1.2, \\(R_m\\) = 13%, \\(R_p\\) = 18%.",
            "steps": [
              "CAPM benchmark = 6% + 1.2 × (13% - 6%) = 6% + 8.4% = 14.4%.",
              "\\(\\alpha\\) = 18% - 14.4%."
            ],
            "result": "\\(\\alpha\\) = +3.6%. The manager added value after the adjustment for risk."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "ABC beats its CAPM benchmark by 3.6%, not the market by 5%",
            "caption": "ABC growth fund with Rf = 6%, Rm = 13%, and beta 1.2. Alpha is the gap from the benchmark bar to the fund bar.",
            "conceptIds": [
              "c.jensens-alpha",
              "c.capm"
            ],
            "alt": "Bars of annual return: risk-free rate 6%, market 13%, CAPM benchmark for beta 1.2 14.4%, ABC growth fund 18%. The gap of 3.6% is alpha.",
            "params": {
              "categories": [
                "Risk-free rate",
                "Market (Nifty 50)",
                "CAPM benchmark, β 1.2",
                "ABC growth fund"
              ],
              "values": [
                6,
                13,
                14.4,
                18
              ],
              "role": "return",
              "highlight": "ABC growth fund",
              "format": "pct",
              "digits": 1,
              "xLabel": "Annual return (%)"
            }
          },
          {
            "type": "mistakes",
            "items": [
              "The raw gap from the market is 18% - 13% = 5%. The risk-adjusted excess is only 3.6%. Alpha tells the honest story.",
              "A negative alpha is a red flag that a high headline return can hide."
            ]
          }
        ]
      },
      {
        "id": "w06-sharpe-treynor",
        "conceptIds": [
          "c.sharpe-ratio",
          "c.treynor-ratio",
          "c.sharpe-vs-treynor",
          "c.ex-fund-comparison"
        ],
        "heading": "Sharpe and Treynor divide excess return by two kinds of risk",
        "takeaway": "Both ratios give the excess return for each unit of risk. Sharpe divides by sigma. Treynor divides by beta. Higher is better.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Excess return is the portfolio return minus \\(R_f\\). A fund that earns more is not better if it took much more risk. The ratios put funds with different risk on one scale."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Sharpe ratio",
                "latex": "S_p = \\frac{R_p - R_f}{\\sigma_p}"
              },
              {
                "label": "Treynor ratio",
                "latex": "T_p = \\frac{R_p - R_f}{\\beta_p}"
              }
            ]
          },
          {
            "type": "example",
            "title": "ABC growth fund versus XYZ balanced fund",
            "given": "\\(R_f\\) = 6%. ABC: return 18%, \\(\\sigma\\) = 20%, \\(\\beta\\) = 1.2. XYZ: return 16%, \\(\\sigma\\) = 12%.",
            "steps": [
              "Sharpe of ABC = (18% - 6%) / 20% = 0.60.",
              "Sharpe of XYZ = (16% - 6%) / 12% = 0.83.",
              "Treynor of ABC = (18% - 6%) / 1.2 = 10.0."
            ],
            "result": "0.83 > 0.60. XYZ wins on Sharpe, although its headline return is lower. A rational investor prefers the fund that earned less."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "The fund that earns 16% gives more reward for each unit of risk than the fund that earns 18%",
            "caption": "Sharpe ratios with Rf = 6%. ABC: 18% return, 20% sigma. XYZ: 16% return, 12% sigma.",
            "conceptIds": [
              "c.sharpe-ratio",
              "c.ex-fund-comparison"
            ],
            "alt": "Two bars. The ABC growth fund has a Sharpe ratio of 0.60. The XYZ balanced fund has a Sharpe ratio of 0.83 and is the highlight.",
            "params": {
              "categories": [
                "ABC growth fund",
                "XYZ balanced fund"
              ],
              "values": [
                0.6,
                0.83
              ],
              "role": "return",
              "highlight": "XYZ balanced fund",
              "format": "num",
              "digits": 2,
              "xLabel": "Sharpe ratio (excess return per 1% of sigma)"
            }
          },
          {
            "type": "compare",
            "label": "Reading the measures for the ABC growth fund",
            "headers": [
              "Measure for ABC growth fund",
              "Result",
              "Reading"
            ],
            "rows": [
              [
                "Jensen's alpha",
                "+3.6%",
                "Earned 3.6% above the CAPM benchmark"
              ],
              [
                "Sharpe ratio",
                "0.60",
                "0.60% of excess return for each 1% of total risk"
              ],
              [
                "Treynor ratio",
                "10.0",
                "10 units of excess return for each unit of beta"
              ],
              [
                "Use Sharpe when",
                "Entire wealth",
                "Total risk matters"
              ],
              [
                "Use Treynor when",
                "One slice of a diversified holding",
                "Only systematic risk matters"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The only difference between Sharpe and Treynor is the denominator: sigma for Sharpe, beta for Treynor.",
              "The source gives no beta for XYZ, so its Treynor ratio and alpha are not computable here.",
              "A ranking can change with the measure, because each measure defines risk in a different way. Read all three for the full picture."
            ]
          }
        ],
        "background": "In the live class, a student asked how the three measures link and which one to use when. The instructor said that the answer depends on what the portfolio is."
      },
      {
        "id": "w06-correlation-matrix",
        "conceptIds": [
          "c.correlation-matrix",
          "c.unique-pairs",
          "c.ex-four-stock-correlation",
          "c.correlation-vs-causation"
        ],
        "heading": "A correlation matrix keeps every pair in one grid",
        "takeaway": "A correlation matrix holds the correlation of every pair of stocks. The diagonal is 1.00 and the grid is symmetric.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Two stocks have one correlation. Four stocks have six. Fifty stocks have 1,225. A grid keeps every pair in view. A lower value means a better diversifier."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Unique pairs",
                "latex": "\\text{pairs} = \\frac{n(n-1)}{2}"
              }
            ]
          },
          {
            "type": "visual",
            "widget": "line",
            "title": "Pairs grow far faster than stocks: 6 pairs for 4 stocks, 1,225 for 50",
            "caption": "Unique correlation pairs, n(n - 1) / 2, against the number of stocks.",
            "conceptIds": [
              "c.unique-pairs",
              "c.correlation-matrix"
            ],
            "alt": "Two lines against the number of stocks from 2 to 50. The number of stocks rises to 50. The number of unique pairs curves up to 1,225.",
            "params": {
              "x": [
                2,
                4,
                10,
                20,
                30,
                40,
                50
              ],
              "series": [
                {
                  "label": "Unique pairs",
                  "values": [
                    1,
                    6,
                    45,
                    190,
                    435,
                    780,
                    1225
                  ]
                },
                {
                  "label": "Stocks",
                  "values": [
                    2,
                    4,
                    10,
                    20,
                    30,
                    40,
                    50
                  ]
                }
              ],
              "xLabel": "Number of stocks, n",
              "yLabel": "Count",
              "yFormat": "num",
              "digits": 0,
              "zero": true,
              "emphasis": 0
            }
          },
          {
            "type": "steps",
            "label": "How to build it in Excel",
            "items": [
              "Put the daily returns of each stock in its own column. Make a 4 × 4 grid of stock names.",
              "Type 1.00 on the diagonal. A stock is perfectly correlated with itself.",
              "Use CORREL for each unique pair, for example =CORREL(B2:B15, C2:C15) for ABC and XYZ.",
              "Copy each value to its mirror cell. The grid has 16 cells but needs only 6 CORREL formulas."
            ]
          },
          {
            "type": "example",
            "title": "Read the four-stock matrix",
            "given": "The matrix below, from the lesson.",
            "steps": [
              "ABC and XYZ: 0.33, moderate positive. This is the Week 5 pair.",
              "ABC and PQR: 0.65, high positive. They rise together strongly.",
              "XYZ and LMN: 0.71, strongly linked.",
              "LMN and ABC: -0.12, negative. LMN tends to rise when ABC falls."
            ],
            "result": "LMN is the best single diversifier, because of its negative link with ABC."
          },
          {
            "type": "compare",
            "label": "The four-stock matrix",
            "headers": [
              "",
              "ABC",
              "XYZ",
              "PQR",
              "LMN"
            ],
            "rows": [
              [
                "ABC",
                "1.00",
                "0.33",
                "0.65",
                "-0.12"
              ],
              [
                "XYZ",
                "0.33",
                "1.00",
                "—",
                "0.71"
              ],
              [
                "PQR",
                "0.65",
                "—",
                "1.00",
                "—"
              ],
              [
                "LMN",
                "-0.12",
                "0.71",
                "—",
                "1.00"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "The off-diagonal cells matter. In the live class, PFMC (FMCG) had negative or near-zero correlation with the other four stocks. Such a pair is \"priceless\"."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Correlation is not causation. It shows that two series move together or apart. It does not show that one causes the other.",
              "The transcript does not read out XYZ-PQR and PQR-LMN, so the table shows a dash. Negative correlation is rare. In India, gold often moves opposite to equities."
            ]
          }
        ],
        "background": "The lesson colours cells green for high positive, purple for low or moderate positive, and red for negative. Week 5 owns correlation. This section scales it from one pair to every pair."
      },
      {
        "id": "w06-matrix-variance",
        "conceptIds": [
          "c.matrix-portfolio-variance",
          "c.covariance",
          "c.covariance-matrix",
          "c.ex-four-stock-portfolio"
        ],
        "heading": "The matrix method gives the risk of any number of stocks",
        "takeaway": "Portfolio variance equals the weights times the covariance matrix times the weights. Take the square root to get portfolio risk.",
        "blocks": [
          {
            "type": "compare",
            "label": "Three terms",
            "headers": [
              "Term",
              "Meaning"
            ],
            "rows": [
              [
                "Covariance",
                "How two assets move together, in units of return squared. It equals the correlation times the two sigmas."
              ],
              [
                "Variance-covariance matrix",
                "Each variance on the diagonal and each covariance off the diagonal."
              ],
              [
                "Multi-asset portfolio variance",
                "The weights vector times the covariance matrix times the weights vector."
              ]
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Covariance",
                "latex": "\\text{Cov}(i,j) = \\rho_{ij}\\,\\sigma_i\\,\\sigma_j, \\qquad \\text{Cov}(i,i) = \\sigma_i^2"
              },
              {
                "label": "Matrix form",
                "latex": "\\sigma_p^2 = \\mathbf{w}^{\\top}\\,\\Sigma\\,\\mathbf{w}"
              },
              {
                "label": "Same thing as a sum",
                "latex": "\\sigma_p^2 = \\sum_{i}\\sum_{j} w_i w_j\\,\\rho_{ij}\\,\\sigma_i\\sigma_j, \\qquad \\sigma_p = \\sqrt{\\sigma_p^2}"
              },
              {
                "label": "Portfolio return",
                "latex": "E(R_p) = \\text{SUMPRODUCT}(\\mathbf{w}, \\mathbf{R})"
              }
            ]
          },
          {
            "type": "steps",
            "label": "How to do it in Excel",
            "items": [
              "Build the covariance matrix: each cell = \\(\\rho_{ij}\\sigma_i\\sigma_j\\). The diagonal = \\(\\sigma_i^2\\).",
              "Put the weights in one column, B2:B5.",
              "Type =MMULT(TRANSPOSE(B2:B5), covariance matrix) to get a 1 × 4 row. Press Ctrl+Shift+Enter.",
              "Type =MMULT(that row, B2:B5) to get the portfolio variance.",
              "Type =SQRT(variance) to get the portfolio sigma."
            ]
          },
          {
            "type": "example",
            "title": "Four-stock portfolio in Excel",
            "given": "Weights 0.30, 0.25, 0.25, 0.20. Returns 14%, 11%, 16%, 9%. Sigmas 18%, 14%, 22%, 10% (ABC, XYZ, PQR, LMN).",
            "steps": [
              "Return: =SUMPRODUCT(B2:B5, C2:C5) = 0.30 × 14% + 0.25 × 11% + 0.25 × 16% + 0.20 × 9% = 12.75%.",
              "Tempting but wrong: weighted average of the sigmas = 5.4% + 3.5% + 5.5% + 2.0% = 16.4%.",
              "Covariance of ABC and PQR = 0.65 × 0.18 × 0.22 = 0.02574. Covariance of ABC and LMN = -0.12 × 0.18 × 0.10 = -0.00216.",
              "MMULT twice with the full covariance matrix: portfolio variance = 0.0146.",
              "SQRT(0.0146) = 0.1208."
            ],
            "result": "Return 12.75%, risk 12.08%. The risk is below the 16.4% average and below the 15% to 18% sigma of the Nifty 50."
          },
          {
            "type": "compare",
            "label": "The covariance matrix",
            "headers": [
              "Covariance",
              "ABC",
              "XYZ",
              "PQR",
              "LMN"
            ],
            "rows": [
              [
                "ABC",
                "0.0324",
                "0.0083",
                "0.0257",
                "-0.0022"
              ],
              [
                "XYZ",
                "0.0083",
                "0.0196",
                "—",
                "0.0099"
              ],
              [
                "PQR",
                "0.0257",
                "—",
                "0.0484",
                "—"
              ],
              [
                "LMN",
                "-0.0022",
                "0.0099",
                "—",
                "0.0100"
              ]
            ]
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "The four-stock portfolio is less risky than any average of its parts",
            "caption": "Annual sigma of each stock, the weighted average of the sigmas, the Nifty 50, and the portfolio from the matrix method.",
            "conceptIds": [
              "c.matrix-portfolio-variance",
              "c.ex-four-stock-portfolio"
            ],
            "alt": "Horizontal bars of annual risk: LMN 10%, XYZ 14%, ABC 18%, PQR 22%, weighted average 16.4%, Nifty 50 low end 15%, portfolio 12.08%. The portfolio bar is the highlight.",
            "params": {
              "categories": [
                "LMN alone",
                "XYZ alone",
                "ABC alone",
                "PQR alone",
                "Weighted average of σ",
                "Nifty 50, low end",
                "Four-stock portfolio"
              ],
              "values": [
                10,
                14,
                18,
                22,
                16.4,
                15,
                12.08
              ],
              "role": "risk",
              "highlight": "Four-stock portfolio",
              "format": "pct",
              "digits": 2,
              "xLabel": "Annual risk, σ (%)"
            }
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "The matrix method for portfolio variance is the major emphasis of the week. Matrix algebra is not a prerequisite. Follow the steps."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The instructor says \"standard deviation is the square of the variance\" in the live class. It is the square root.",
              "The portfolio variance (0.0146) is an intermediate number. Interpret the sigma (12.08%), not the variance.",
              "The transcript does not read out two correlations (XYZ-PQR and PQR-LMN). The four given pairs and the diagonal give 0.01341. The two other pairs add the rest, about 0.0012."
            ]
          }
        ],
        "background": "The two-asset formula of Week 5 has three terms and is the 2 × 2 case of this matrix. With four or fifty stocks the terms multiply, and the matrix does every pair in two Excel steps. ABC and LMN have a negative covariance because their correlation is negative."
      },
      {
        "id": "w06-asset-allocation",
        "conceptIds": [
          "c.asset-allocation"
        ],
        "heading": "Asset allocation is the most important investment decision",
        "takeaway": "Asset allocation splits money across groups of assets, such as stocks and bonds. It explains more than 90% of the variation in long-term returns.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Asset allocation matches the split of your money across asset classes (groups of similar assets) to your goals, horizon, and risk tolerance. Brinson, Hood, and Beebower (1986) measured what drives long-term returns."
          },
          {
            "type": "compare",
            "label": "What explains long-term returns",
            "headers": [
              "Source",
              "Share of the variation"
            ],
            "rows": [
              [
                "Asset allocation",
                "More than 90%"
              ],
              [
                "Stock picking, market timing, and trading",
                "Less than 10%"
              ]
            ]
          },
          {
            "type": "list",
            "label": "How to use it",
            "items": [
              "Decide the mix across classes first. Pick stocks inside each class later.",
              "Use every tool of the module: return and risk, correlation, the frontier, and CAPM with beta.",
              "Allocation is the choice of your point on the efficient frontier."
            ]
          },
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "Every tool of Weeks 5 and 6 points to one decision: the mix",
            "caption": "From the asset allocation lesson: allocation chooses your point on the frontier, and more equity gives a higher portfolio beta.",
            "conceptIds": [
              "c.asset-allocation",
              "c.efficient-frontier",
              "c.portfolio-beta"
            ],
            "alt": "Risk and correlation set the efficient frontier. The frontier feeds asset allocation, and the mix sets beta.",
            "code": "flowchart TD\n  RC[\"Risk and correlation\"] --> EF[\"Efficient frontier\"]\n  EF --> AA[\"Asset allocation\"]\n  AA --> B[\"The mix sets beta\"]\n  class RC,B ctx\n  class EF,AA ret"
          },
          {
            "type": "example",
            "title": "Packing a bag",
            "given": "A bag has four compartments.",
            "steps": [
              "For mountains in December, pack mostly warm clothes.",
              "For a beach in summer, pack the opposite."
            ],
            "result": "The destination decides the packing. Your goals decide the mix of the four asset classes."
          },
          {
            "type": "mistakes",
            "items": [
              "The hours spent to find the next Infosys matter far less than the calm decision on the split across classes.",
              "The heavier your equity, the higher your portfolio beta."
            ]
          }
        ]
      },
      {
        "id": "w06-asset-classes",
        "conceptIds": [
          "c.asset-classes",
          "c.allocation-golden-rule"
        ],
        "heading": "No asset class wins every season, so hold a mix",
        "takeaway": "Equity, debt, gold, and real estate each have their own return and risk. No class leads in every market season.",
        "blocks": [
          {
            "type": "compare",
            "label": "Four asset classes",
            "headers": [
              "Class",
              "Return",
              "Risk",
              "Source of return",
              "Key trait"
            ],
            "rows": [
              [
                "Equity (stocks)",
                "12% to 18%",
                "High",
                "Price rise and dividends",
                "Strongest long-run wealth creator"
              ],
              [
                "Debt (bonds, FDs)",
                "6% to 10%",
                "Low",
                "Fixed interest",
                "Stable, limited upside"
              ],
              [
                "Gold",
                "8% to 12%",
                "Medium",
                "Store of value",
                "Often rises when equity falls"
              ],
              [
                "Real estate (property, REITs)",
                "8% to 15%",
                "Medium to high",
                "Rent and capital rise",
                "Relatively illiquid"
              ]
            ]
          },
          {
            "type": "list",
            "label": "The role of each class",
            "hook": "Equity grows, debt steadies, gold diversifies, real estate earns.",
            "items": [
              "Equity for growth.",
              "Debt for stability.",
              "Gold as a diversifier.",
              "Real estate for income."
            ]
          },
          {
            "type": "text",
            "label": "Golden rule",
            "text": "No asset class wins in every market season. You cannot predict the season, so hold a mix that works in all of them. Equity and gold have low correlation, so they are good partners."
          },
          {
            "type": "visual",
            "widget": "table",
            "title": "Each market season has a different leader",
            "caption": "The golden rule of allocation, from the lesson.",
            "conceptIds": [
              "c.allocation-golden-rule",
              "c.asset-classes"
            ],
            "alt": "Table of four seasons. Equity leads in a bull market, debt and gold in a recession, gold and real estate in high inflation, and gilt bonds in a crisis.",
            "headers": [
              "Season",
              "Leader",
              "Why"
            ],
            "rows": [
              [
                "Bull market",
                "Equity",
                "Optimism drives stock gains"
              ],
              [
                "Recession",
                "Debt and gold",
                "Caution favours defensive assets"
              ],
              [
                "High inflation",
                "Gold and real estate",
                "Real assets hold their value"
              ],
              [
                "Crisis",
                "Gilt bonds",
                "The safe haven when fear dominates"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The return ranges are typical long-run figures from the lesson, not promises."
            ]
          }
        ],
        "background": "Week 5 ranks asset classes on the risk ladder. Week 7 opens the debt class with bonds."
      },
      {
        "id": "w06-allocation-framework",
        "conceptIds": [
          "c.allocation-framework",
          "c.ex-life-stage-allocation",
          "c.age-rule"
        ],
        "heading": "Your mix depends on four questions, and your age gives a rule of thumb",
        "takeaway": "Ask four questions before you allocate: goal, horizon, risk tolerance, and constraints. As a rough guide, hold 100 minus your age in equity.",
        "blocks": [
          {
            "type": "list",
            "label": "The allocation decision framework",
            "ordered": true,
            "items": [
              "<b>Goal:</b> the return that you need. Example: Rs 5 crore in 25 years.",
              "<b>Horizon:</b> a long horizon can hold through downturns. A short one needs stability.",
              "<b>Risk tolerance:</b> can you live through a 30% crash? Example: moderate.",
              "<b>Constraints:</b> liquidity, tax, legal, and ethical limits. Example: keep Rs 2 lakh liquid."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Age rule of thumb",
                "latex": "\\text{Equity share (\\%)} = 100 - \\text{age}"
              }
            ]
          },
          {
            "type": "text",
            "label": "Age rule of thumb",
            "text": "Start from 100 minus your age. Older investors have less time to recover from a downturn. Planners also use 110 or 120 minus age."
          },
          {
            "type": "example",
            "title": "Age rule at three ages",
            "given": "Equity share = 100 - age.",
            "steps": [
              "Age 25: 100 - 25 = 75% equity.",
              "Age 45: 100 - 45 = 55% equity.",
              "Age 60: 100 - 60 = 40% equity."
            ],
            "result": "Equity falls by 10% for each 10 years of age."
          },
          {
            "type": "compare",
            "label": "Three investors",
            "headers": [
              "Investor",
              "Risk and horizon",
              "Equity",
              "Debt",
              "Gold",
              "Real estate"
            ],
            "rows": [
              [
                "Age 25, young professional",
                "High risk, long horizon",
                "70%",
                "15%",
                "10%",
                "Not given"
              ],
              [
                "Age 45, middle-aged",
                "Moderate risk, medium horizon",
                "50%",
                "25%",
                "15%",
                "10%"
              ],
              [
                "Age 65, retired",
                "Low risk, short horizon",
                "20%",
                "55%",
                "15%",
                "10%"
              ]
            ]
          },
          {
            "type": "visual",
            "widget": "line",
            "title": "Every version of the rule cuts equity as you age",
            "caption": "Equity share under 100, 110, and 120 minus age, with the three example investors of the lesson.",
            "conceptIds": [
              "c.age-rule",
              "c.ex-life-stage-allocation"
            ],
            "alt": "Three parallel falling lines for 100, 110, and 120 minus age, from 75%, 85%, and 95% at age 25. The example investors fall from 70% at 25 to 50% at 45 and 20% at 65.",
            "params": {
              "x": [
                25,
                35,
                45,
                55,
                65
              ],
              "series": [
                {
                  "label": "100 minus age",
                  "values": [
                    75,
                    65,
                    55,
                    45,
                    35
                  ]
                },
                {
                  "label": "110 minus age",
                  "values": [
                    85,
                    75,
                    65,
                    55,
                    45
                  ]
                },
                {
                  "label": "120 minus age",
                  "values": [
                    95,
                    85,
                    75,
                    65,
                    55
                  ]
                },
                {
                  "label": "Examples",
                  "values": [
                    70,
                    null,
                    50,
                    null,
                    20
                  ],
                  "role": "context"
                }
              ],
              "xLabel": "Age (years)",
              "yLabel": "Equity share (%)",
              "yFormat": "pct",
              "digits": 0,
              "zero": true,
              "emphasis": 0
            }
          },
          {
            "type": "mistakes",
            "items": [
              "The age-25 mix (70% + 15% + 10%) adds up to 95%. The lesson gives no fourth figure. A 5% real estate share completes it.",
              "The retiree still holds 20% equity, to protect against inflation."
            ]
          }
        ]
      }
    ]
  },
  "quick": {
    "keyIdeas": [
      "<b>Analyse returns, not prices.</b> <b>Regression beta</b> (security characteristic line) is the slope of stock returns (y) on Nifty 50 returns (x): =SLOPE(stock, market). ABC has beta 1.4.",
      "The <b>security market line (SML)</b> plots CAPM: intercept \\(R_f\\), slope \\(E(R_m) - R_f\\). Above the line, a stock is undervalued and its price rises. Below, it is overvalued.",
      "<b>Value as present value of future cash flows:</b> the cash flow is given, and CAPM gives the <b>discount rate</b>. Higher r means lower value.",
      "<b>Risk-adjusted performance:</b> judge a return against its risk. Return is a weighted average, but risk is not.",
      "<b>Portfolio beta</b> is the weighted average of the betas. <b>Jensen's alpha</b> = actual return - CAPM return. The Sharpe ratio and the Treynor ratio divide excess return by sigma and by beta.",
      "<b>Sharpe versus Treynor:</b> use Sharpe for your entire wealth, and Treynor for one slice of a diversified holding.",
      "The <b>correlation matrix</b> holds every pair: diagonal 1.00, symmetric, n(n - 1)/2 pairs. Covariance = \\(\\rho\\sigma_i\\sigma_j\\). <b>Multi-asset portfolio variance</b> uses MMULT and TRANSPOSE, then SQRT.",
      "<b>Asset allocation</b> explains more than 90% of long-term outcomes. The four major asset classes are equity, debt, gold, and real estate. The age rule of thumb: equity = 100 - age."
    ],
    "formulas": [
      {
        "label": "Security characteristic line",
        "latex": "R_i = \\alpha + \\beta\\,R_m"
      },
      {
        "label": "Value equation",
        "latex": "V_0 = \\sum_{t=1}^{T} \\frac{CF_t}{(1+r)^t}, \\qquad r = R_f + \\beta\\,(E(R_m) - R_f)"
      },
      {
        "label": "Portfolio beta",
        "latex": "\\beta_p = \\sum_i w_i\\,\\beta_i"
      },
      {
        "label": "Jensen's alpha",
        "latex": "\\alpha_p = R_p - [R_f + \\beta_p\\,(R_m - R_f)]"
      },
      {
        "label": "Sharpe and Treynor",
        "latex": "S_p = \\frac{R_p - R_f}{\\sigma_p}, \\qquad T_p = \\frac{R_p - R_f}{\\beta_p}"
      },
      {
        "label": "Covariance and portfolio variance",
        "latex": "\\text{Cov}(i,j) = \\rho_{ij}\\sigma_i\\sigma_j, \\qquad \\sigma_p^2 = \\mathbf{w}^{\\top}\\Sigma\\,\\mathbf{w}"
      },
      {
        "label": "Unique pairs",
        "latex": "\\text{pairs} = \\frac{n(n-1)}{2}"
      }
    ],
    "traps": [
      "In SLOPE, the stock goes first (y) and the market second (x). Swap them and beta is wrong.",
      "Compare a stock with the SML return at its own beta, not with another stock.",
      "Sharpe divides by sigma. Treynor divides by beta. Nothing else differs.",
      "Alpha is the gap from the CAPM benchmark (14.4%), not from the market (13%).",
      "Do not average the sigmas (16.4%). The matrix method gives 12.08%. Do average the betas.",
      "Rs 1,000 at 30% for one year is Rs 769, not Rs 167."
    ],
    "recall": [
      {
        "q": "Rf = 6%, beta = 1.2, Rm = 13%, Rp = 18%. Find Jensen's alpha.",
        "a": "CAPM benchmark = 6% + 1.2 × 7% = 14.4%. Alpha = 18% - 14.4% = +3.6%, so the manager added value."
      },
      {
        "q": "ABC: 18% return, sigma 20%. XYZ: 16% return, sigma 12%. Rf = 6%. Which fund wins on Sharpe?",
        "a": "ABC = 12 / 20 = 0.60. XYZ = 10 / 12 = 0.83. XYZ wins, although it earns less."
      },
      {
        "q": "Weights 0.50, 0.30, 0.20 and betas 1.20, 0.80, 1.50. Find the portfolio beta.",
        "a": "0.60 + 0.24 + 0.30 = 1.14."
      },
      {
        "q": "A stock with beta 2 offers 28%. Rf = 6%, E(Rm) = 15%. Is it fairly priced?",
        "a": "The SML asks 6% + 2 × 9% = 24%. The stock is above the line: undervalued, so its price will rise."
      },
      {
        "q": "How many unique correlation pairs do 10 stocks have?",
        "a": "10 × 9 / 2 = 45. Portfolio risk depends on every pair, thus the matrix method."
      }
    ]
  },
  "chains": [
    {
      "id": "w06-stock-above-sml",
      "title": "If a stock offers more than its SML return",
      "topic": "Portfolio risk and return",
      "steps": [
        {
          "id": "c.security-market-line",
          "label": "Offered return above the SML",
          "dir": "up"
        },
        {
          "id": "c.supply-demand-prices",
          "label": "Demand for the stock",
          "dir": "up",
          "why": "Week 1: the stock is undervalued and attractive, so buyers come in. More demand pushes the price up."
        },
        {
          "id": "c.ex-sml-mispricing",
          "label": "Price of the stock",
          "dir": "up",
          "why": "Undervalued means that the price will rise."
        },
        {
          "id": "c.return",
          "label": "Return offered to a new buyer",
          "dir": "down",
          "via": "R = \\frac{P_1 - P_0}{P_0}",
          "why": "Week 5: the same future payoff on a higher price today gives a lower return."
        },
        {
          "id": "c.security-market-line",
          "label": "Gap above the SML",
          "dir": "down",
          "why": "The price stops rising when the stock offers the return on the line."
        }
      ],
      "holds": "Beta, \\(R_f\\), \\(E(R_m)\\), and the expected future payoff stay the same.",
      "trap": "Undervalued does not mean a low price. It means a return above the SML for the same beta. A stock below the line works the other way: sellers push the price down.",
      "exam": {
        "kind": "numerical",
        "q": "\\(R_f\\) = 6%, \\(E(R_m)\\) = 15%. Stock B has beta 2. It trades at Rs 100 and is expected to be worth Rs 128 in one year. Is it fairly priced? At what price does it sit on the SML?",
        "a": "SML return = 6% + 2 × 9% = 24%. Stock B offers (128 - 100) / 100 = 28%, above the line, so it is undervalued. Fair price = 128 / 1.24 = Rs 103.23. At that price the stock offers 24%."
      }
    },
    {
      "id": "w06-market-premium-rises",
      "title": "If the expected market return rises and the risk-free rate stays the same",
      "topic": "Portfolio risk and return",
      "steps": [
        {
          "id": "c.security-market-line",
          "label": "Slope of the SML \\(E(R_m) - R_f\\)",
          "dir": "up"
        },
        {
          "id": "c.security-market-line",
          "label": "Security market line",
          "dir": "shift",
          "why": "The line turns upward around its intercept. The intercept \\(R_f\\) stays the same."
        },
        {
          "id": "c.capm",
          "label": "Required return \\(E(R_i)\\)",
          "dir": "up",
          "via": "\\Delta E(R_i) = \\beta_i \\times \\Delta E(R_m)",
          "why": "The rise is beta times the change. A high-beta stock rises most. A stock with beta 0 does not change."
        },
        {
          "id": "c.discount-rate",
          "label": "Discount rate r",
          "dir": "up",
          "why": "CAPM gives the discount rate."
        },
        {
          "id": "c.valuation-principle",
          "label": "Value of the stock",
          "dir": "down",
          "via": "V_0 = \\sum_{t=1}^{T} \\frac{CF_t}{(1+r)^t}"
        }
      ],
      "holds": "\\(R_f\\), the betas, and the cash flows stay the same.",
      "trap": "This is a turn of the line, not a parallel move. Week 5 shows the other case: a rise in \\(R_f\\) with the same \\(E(R_m)\\) raises the intercept and lowers the slope.",
      "exam": {
        "kind": "numerical",
        "q": "\\(R_f\\) = 6%. \\(E(R_m)\\) rises from 15% to 17%. Find the new required return for beta 0.5 and for beta 2. A beta-2 stock pays Rs 1,000 in one year. Find its value before and after. Stock B (beta 2) offers 28%. Is it still undervalued?",
        "a": "Beta 0.5: 10.5% rises to 6% + 0.5 × 11% = 11.5%. Beta 2: 24% rises to 6% + 2 × 11% = 28%. Value: 1,000 / 1.24 = Rs 806.45 falls to 1,000 / 1.28 = Rs 781.25. Stock B now sits on the line at 28%, so it is fairly priced."
      }
    },
    {
      "id": "w06-fund-beta-rises",
      "title": "If a fund earns the same return with a higher beta",
      "topic": "Portfolio risk and return",
      "steps": [
        {
          "id": "c.portfolio-beta",
          "label": "Portfolio beta \\(\\beta_p\\)",
          "dir": "up"
        },
        {
          "id": "c.capm",
          "label": "CAPM benchmark return",
          "dir": "up",
          "via": "R_f + \\beta_p\\,(R_m - R_f)",
          "why": "More systematic risk sets a higher bar."
        },
        {
          "id": "c.jensens-alpha",
          "label": "Jensen's alpha",
          "dir": "down",
          "via": "\\alpha_p = R_p - \\big[R_f + \\beta_p\\,(R_m - R_f)\\big]",
          "why": "The actual return stays the same, so the gap above the benchmark shrinks."
        },
        {
          "id": "c.treynor-ratio",
          "label": "Treynor ratio",
          "dir": "down",
          "via": "T_p = \\frac{R_p - R_f}{\\beta_p}",
          "why": "The same excess return is spread over more units of beta."
        }
      ],
      "holds": "The fund return, \\(R_f\\), \\(R_m\\), and the fund sigma stay the same. Thus the Sharpe ratio does not change.",
      "trap": "Alpha is the gap from the CAPM benchmark, not from the market return.",
      "exam": {
        "kind": "numerical",
        "q": "ABC growth fund: \\(R_p\\) = 18%, \\(R_f\\) = 6%, \\(R_m\\) = 13%. Its beta rises from 1.2 to 1.5. Find alpha and the Treynor ratio before and after.",
        "a": "Before: benchmark = 6% + 1.2 × 7% = 14.4%, alpha = +3.6%, Treynor = 12 / 1.2 = 10.0. After: benchmark = 6% + 1.5 × 7% = 16.5%, alpha = 18% - 16.5% = +1.5%, Treynor = 12 / 1.5 = 8.0. The manager still adds value, but less."
      }
    },
    {
      "id": "w06-fund-sigma-rises",
      "title": "If a fund takes more company-specific risk and its beta stays the same",
      "topic": "Portfolio risk and return",
      "steps": [
        {
          "id": "c.sharpe-vs-treynor",
          "label": "Company-specific risk in the fund",
          "dir": "up"
        },
        {
          "id": "c.total-risk",
          "label": "Fund sigma \\(\\sigma_p\\)",
          "dir": "up",
          "via": "\\text{Total risk} = \\text{systematic} + \\text{unsystematic}",
          "why": "Week 5: the unsystematic part of sigma rises."
        },
        {
          "id": "c.sharpe-ratio",
          "label": "Sharpe ratio",
          "dir": "down",
          "via": "S_p = \\frac{R_p - R_f}{\\sigma_p}"
        },
        {
          "id": "c.treynor-ratio",
          "label": "Treynor ratio",
          "dir": "same",
          "via": "T_p = \\frac{R_p - R_f}{\\beta_p}",
          "why": "Beta does not see company-specific risk."
        },
        {
          "id": "c.sharpe-vs-treynor",
          "label": "Appeal of the fund as an investor's entire wealth",
          "dir": "down",
          "why": "This investor carries the total risk, so Sharpe is the right measure. Treynor suits a fund that is one slice of a diversified holding."
        }
      ],
      "holds": "The fund return, \\(R_f\\), and the fund beta stay the same.",
      "trap": "Sharpe and Treynor differ only in the denominator. A ranking can change with the measure.",
      "exam": {
        "kind": "numerical",
        "q": "\\(R_f\\) = 6%. ABC growth fund earns 18% with beta 1.2. Its sigma rises from 20% to 30%. XYZ balanced fund earns 16% with sigma 12%. Find the Sharpe and Treynor ratios of ABC after the change. Which fund suits an investor who puts all wealth in one fund?",
        "a": "ABC Sharpe = 12 / 30 = 0.40, down from 0.60. ABC Treynor = 12 / 1.2 = 10.0, no change. XYZ Sharpe = 10 / 12 = 0.83. For entire wealth, use Sharpe: XYZ wins by a wider margin."
      }
    },
    {
      "id": "w06-weight-to-high-beta",
      "title": "If you move money into the highest-beta security",
      "topic": "Portfolio risk and return",
      "steps": [
        {
          "id": "c.portfolio-beta",
          "label": "Weight in the high-beta security",
          "dir": "up"
        },
        {
          "id": "c.portfolio-beta",
          "label": "Portfolio beta \\(\\beta_p\\)",
          "dir": "up",
          "via": "\\beta_p = \\sum_{i=1}^{n} w_i\\,\\beta_i",
          "why": "Beta has no correlation term, so the weighted average moves in a straight line."
        },
        {
          "id": "c.capm",
          "label": "Required return of the portfolio",
          "dir": "up",
          "via": "E(R_p) = R_f + \\beta_p\\,(E(R_m) - R_f)"
        },
        {
          "id": "c.hedge-ratio",
          "label": "Index futures needed for a hedge",
          "dir": "up",
          "via": "N = \\frac{\\beta_P \\times V_P}{\\text{Index level} \\times \\text{Lot size}}",
          "why": "Week 10: a portfolio with a higher beta needs more contracts to cancel its market moves."
        }
      ],
      "holds": "The beta of each security, \\(R_f\\), and \\(E(R_m)\\) stay the same.",
      "trap": "Average the betas, but never average the sigmas. Sigma has a correlation term.",
      "exam": {
        "kind": "numerical",
        "q": "Weights 0.50, 0.30, 0.20 and betas 1.20, 0.80, 1.50. You move 10% from security 2 to security 3. Find the new portfolio beta. With \\(R_f\\) = 6% and \\(E(R_m)\\) = 15%, how does the required return change?",
        "a": "Before: 0.60 + 0.24 + 0.30 = 1.14. After: 0.50 × 1.20 + 0.20 × 0.80 + 0.30 × 1.50 = 0.60 + 0.16 + 0.45 = 1.21. Required return: 6% + 1.14 × 9% = 16.26% rises to 6% + 1.21 × 9% = 16.89%."
      }
    },
    {
      "id": "w06-correlation-cell-rises",
      "title": "If one correlation in the matrix rises",
      "topic": "Portfolio risk and return",
      "steps": [
        {
          "id": "c.correlation-matrix",
          "label": "ABC-LMN correlation \\(\\rho\\)",
          "dir": "up"
        },
        {
          "id": "c.covariance",
          "label": "Covariance of ABC and LMN",
          "dir": "up",
          "via": "\\text{Cov}(i,j) = \\rho_{ij}\\,\\sigma_i\\,\\sigma_j",
          "why": "The two sigmas stay the same, so the covariance moves with \\(\\rho\\). The cell and its mirror cell both change."
        },
        {
          "id": "c.matrix-portfolio-variance",
          "label": "Portfolio risk \\(\\sigma_p\\)",
          "dir": "up",
          "via": "\\sigma_p^2 = \\sum_{i}\\sum_{j} w_i w_j\\,\\rho_{ij}\\,\\sigma_i\\sigma_j",
          "why": "The pair appears twice in the sum, so the variance rises by \\(2 w_i w_j \\Delta\\rho\\,\\sigma_i\\sigma_j\\)."
        },
        {
          "id": "c.diversification-benefit",
          "label": "Diversification benefit",
          "dir": "down",
          "why": "The gap between the weighted average of the sigmas and the true sigma gets smaller."
        },
        {
          "id": "c.sharpe-ratio",
          "label": "Sharpe ratio of the portfolio",
          "dir": "down",
          "via": "S_p = \\frac{R_p - R_f}{\\sigma_p}"
        }
      ],
      "holds": "The weights, the sigmas, the returns, and every other correlation stay the same.",
      "trap": "The portfolio return of 12.75% does not change. Correlation changes risk only.",
      "exam": {
        "kind": "numerical",
        "q": "Four-stock portfolio: weights ABC 0.30 and LMN 0.20, \\(\\sigma_{ABC}\\) = 18%, \\(\\sigma_{LMN}\\) = 10%. The portfolio variance is 0.0146 and the return is 12.75%. The ABC-LMN correlation rises from -0.12 to 0.30. Find the new sigma. With \\(R_f\\) = 6%, how does the Sharpe ratio change?",
        "a": "Change in variance = 2 × 0.30 × 0.20 × 0.42 × 0.18 × 0.10 = 0.000907. New variance = 0.0146 + 0.000907 = 0.015507. New sigma = \\(\\sqrt{0.015507}\\) = 12.45%, up from 12.08%. Sharpe = 6.75 / 12.08 = 0.56 falls to 6.75 / 12.45 = 0.54."
      }
    },
    {
      "id": "w06-investor-ages",
      "title": "If the investor gets older",
      "topic": "Portfolio risk and return",
      "steps": [
        {
          "id": "c.age-rule",
          "label": "Age of the investor",
          "dir": "up"
        },
        {
          "id": "c.age-rule",
          "label": "Equity share",
          "dir": "down",
          "via": "\\text{Equity share (\\%)} = 100 - \\text{age}",
          "why": "Less time is left to recover from a downturn."
        },
        {
          "id": "c.portfolio-beta",
          "label": "Portfolio beta",
          "dir": "down",
          "why": "The heavier the equity, the higher the portfolio beta. Less equity gives a lower beta."
        },
        {
          "id": "c.portfolio-expected-return",
          "label": "Expected return of the portfolio",
          "dir": "down",
          "via": "E(R_p) = w_1 R_1 + w_2 R_2 + \\dots + w_n R_n",
          "why": "Week 5: weight moves from equity to debt, which has the lower return."
        }
      ],
      "holds": "The return and risk of each asset class stay the same. Only the weights change.",
      "trap": "The age rule is a rough guide, not a precise formula. A retiree still holds some equity to protect against inflation.",
      "exam": {
        "kind": "numerical",
        "q": "Use the 100 minus age rule with only equity and debt. Assume equity returns 15% and debt returns 8%. Find the equity share and the expected return at age 25 and at age 45.",
        "a": "Age 25: 75% equity. \\(E(R_p)\\) = 0.75 × 15% + 0.25 × 8% = 13.25%. Age 45: 55% equity. \\(E(R_p)\\) = 0.55 × 15% + 0.45 × 8% = 11.85%. The investor gives up 1.4% of expected return for a lower-risk mix."
      }
    }
  ]
};
