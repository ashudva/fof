// Week 12 notes, schema v2. Source: _work/v2-spec/week-12.mjs. Built by scripts/finance-v2-convert.mjs from _work/v1/week-12.js. Edit the spec, not this file.
window.FIN_NOTES = window.FIN_NOTES || { weeks: {} };
window.FIN_NOTES.weeks["week-12"] = {
  "week": 12,
  "title": "Data Science and Financial Modelling Applications and Cases (Bond)",
  "module": "Data science and financial modelling",
  "overview": "What is a bond worth when nobody traded it today? This week cleans thin bond data and prices silent bonds from a fitted yield curve. It explains the curve with three movements and predicts default with logistic regression. The live class finishes options: payoff diagram rules, lot size, and squaring off.",
  "bigIdeas": [
    {
      "text": "Bond markets give too little data. A model estimates the missing prices from similar bonds or a fitted curve, and it says how sure it is.",
      "sections": [
        "w12-silent-bonds",
        "w12-matrix-pricing",
        "w12-curve-fitting",
        "w12-flag-band"
      ]
    },
    {
      "text": "A few hidden drivers move all yields: level, slope, and curvature. Maximum likelihood chooses the model numbers that fit the data.",
      "sections": [
        "w12-pca",
        "w12-three-movements",
        "w12-mle"
      ]
    },
    {
      "text": "A default model gives a probability, not a verdict. Judge it by the defaults that it misses, and set the threshold by the cost of each mistake.",
      "sections": [
        "w12-rating-photograph",
        "w12-logistic",
        "w12-accuracy-trap",
        "w12-threshold"
      ]
    },
    {
      "text": "Draw an option payoff on expiry with the kink at the strike. Multiply by the lot size. Close the position by squaring off.",
      "sections": [
        "w12-live-payoff-rules",
        "w12-live-lot",
        "w12-live-square-off"
      ]
    }
  ],
  "storyline": [
    {
      "section": "w12-silent-bonds",
      "text": "Most bonds do not trade on a given day, so a fund has no price for them. A model must estimate the prices, and a model needs clean data."
    },
    {
      "section": "w12-cleaning",
      "text": "Raw data arrives dirty. Clean data lets the model price a silent bond from similar bonds."
    },
    {
      "section": "w12-curve-fitting",
      "text": "A fitted curve through today's trades prices every silent bond. Each price is an estimate, so it needs a flag and a band."
    },
    {
      "section": "w12-pca",
      "text": "The same yield data also shows risk. PCA reduces 15 yields to level, slope, and curvature. A curve and PCA are both models, and each model needs settings."
    },
    {
      "section": "w12-mle",
      "text": "Maximum likelihood chooses the settings that fit the data best. The default model uses the same method, so it comes next."
    },
    {
      "section": "w12-rating-photograph",
      "text": "A rating is a photograph, so a daily default probability adds early warning. The confusion matrix and the threshold judge that model. A migration matrix then shows how ratings move."
    },
    {
      "section": "w12-migration",
      "text": "A migration matrix shows the chance of each rating move in one year. The bond part of the week ends here, and the live class turns to options."
    },
    {
      "section": "w12-live-square-off",
      "text": "The live class finishes options: the payoff rules, the lot size, and squaring off. These sections carry exam hints. Instructor stress (Week 13 lecture): the exam will not ask about the machine learning topics of Weeks 11 to 13."
    }
  ],
  "detailed": {
    "sections": [
      {
        "id": "w12-silent-bonds",
        "conceptIds": [
          "c.bond-data-scarcity",
          "c.ex-arvind-300-crore-bond-fund"
        ],
        "heading": "Most bonds do not trade today, so the fund has no price for them",
        "takeaway": "A bond fund must value every bond each night, but most bonds do not trade. A model must estimate their prices.",
        "builds": {
          "id": "c.price-yield-relationship",
          "text": "When market yields rise, bond prices fall. This is why the fund lost Rs 300 crore with no default."
        },
        "blocks": [
          {
            "type": "list",
            "label": "The problem in numbers",
            "items": [
              "Arvind's bond fund is worth Rs 10,000 crore at 9 a.m. and Rs 9,700 crore at 3:30 p.m.",
              "Nobody defaulted and no coupon was missed. Only the market interest rate changed.",
              "<b>Bond market data scarcity:</b> tonight he must value 268 bonds, but only 28 traded.",
              "The other 240 are <b>silent bonds</b>: bonds with no trade and no price today."
            ]
          },
          {
            "type": "compare",
            "label": "Equity data against bond data",
            "headers": [
              "Same trading day",
              "Equity market",
              "Bond market"
            ],
            "rows": [
              [
                "Securities",
                "50 stocks",
                "268 bonds"
              ],
              [
                "Prices produced",
                "About 3,50,000",
                "28 bonds traded, 240 silent"
              ],
              [
                "Problem",
                "Too much information",
                "Too little information"
              ],
              [
                "Job of the machine (Week 11 and Week 12)",
                "Help us choose",
                "Help us see"
              ]
            ]
          },
          {
            "type": "text",
            "label": "The new job of the machine",
            "text": "Fill in each missing price, and say how sure the model is about each one."
          },
          {
            "type": "visual",
            "widget": "table",
            "title": "Week 12 gives Week 7 and Week 8 bond tools the inputs that silent markets do not supply",
            "caption": "Bridge from earlier weeks. Week 11 regression and Bayes power both the silent-bond prices and the default model.",
            "conceptIds": [
              "c.bond-data-scarcity",
              "c.yield-curve-fitting",
              "c.pca",
              "c.probability-of-default"
            ],
            "alt": "Week 7 and Week 8 bond price, YTM and comparable bonds lead to silent-bond pricing. Week 8 yield curve and duration lead to level, slope and curvature. Week 7 and Week 8 default risk and credit spread lead to probability of default.",
            "headers": [
              "Earlier-week tool",
              "Week 12 upgrade"
            ],
            "rows": [
              [
                "Weeks 7 and 8: price, YTM, comparable bonds",
                "Price silent bonds"
              ],
              [
                "Week 8: yield curve, duration",
                "Level, slope, curvature"
              ],
              [
                "Weeks 7 and 8: default risk, spread",
                "Probability of default"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The Rs 300 crore loss is interest rate risk, not default risk. Rates rose, so bond prices fell.",
              "The video says that Rahul's Week 8 bond shows Rs 96.37 one month after purchase, when new bonds yield 9%. Neither the Week 8 nor the Week 12 video explains this value.",
              "At a 9% yield, a full 5-year 8% annual-coupon bond prices at Rs 96.11. One month later, the price without accrued interest is about Rs 96.14. Rs 96.37 matches a yield near 8.94%. Use the method, not the video value."
            ]
          }
        ],
        "background": "Without machines, two analysts check the 240 silent bonds by hand. For small holdings they carry yesterday's price forward. Credit reviews happen once or twice a year. Every Week 7 and Week 8 bond tool needs one input: a current and trustworthy yield. Most of Arvind's bonds do not have one tonight."
      },
      {
        "id": "w12-data-shapes",
        "conceptIds": [
          "c.cross-sectional-data",
          "c.time-series-data",
          "c.panel-data",
          "c.financial-data-sources",
          "c.data-collection-methods"
        ],
        "heading": "The question decides which shape of data you need",
        "takeaway": "Data has three shapes: many items on one date, one item on many dates, or many items on many dates.",
        "blocks": [
          {
            "type": "compare",
            "label": "Three shapes of data",
            "headers": [
              "Shape",
              "Items and dates",
              "Bond example",
              "Question it answers"
            ],
            "rows": [
              [
                "Cross-sectional",
                "Many items, one date",
                "268 bonds tonight",
                "What is each bond worth now?"
              ],
              [
                "Time series",
                "One item, many dates",
                "Weekly yield of one bond for 5 years",
                "What is the trend? Where can rates go?"
              ],
              [
                "Panel",
                "Many items, many dates",
                "200 bonds every month for 10 years",
                "Which borrowers defaulted, and what warning signs came first?"
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Picture a grid. Rows are bonds and columns are dates. A cross-section is one column. A time series is one row. Panel data is the whole grid."
          },
          {
            "type": "list",
            "label": "Where bond data comes from",
            "items": [
              "<b>Sources:</b> exchange and depository files (NSE, BSE), regulator sites (RBI), rating agency publications (Crisil, ICRA, CARE Ratings), and data vendors.",
              "Rating agency default records give the known outcomes, called labels, that train a default model.",
              "<b>Collection, simple to advanced:</b> manual CSV download, application programming interface (API), and web scraping.",
              "Scraping must follow the site's terms of use. Thousands of automated requests overload a public site.",
              "Finding, cleaning, and preparing data takes about four-fifths of project time."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "A wrong shape is one of the most common beginner mistakes. Let the question choose the shape.",
              "Arvind's valuation tonight needs cross-sectional data. A default model (a model that predicts default) needs panel data, because it compares borrowers that defaulted with borrowers that did not.",
              "A one-time download can be a manual CSV. A daily job needs an API."
            ]
          }
        ]
      },
      {
        "id": "w12-cleaning",
        "conceptIds": [
          "c.data-cleaning-checklist",
          "c.missing-value-handling",
          "c.ex-500-bond-cleaning",
          "c.cleaning-is-modelling"
        ],
        "heading": "Raw bond data arrives dirty, and six steps clean it",
        "takeaway": "Clean data has one row per bond, one format in each column, and every estimate marked. Never type a guess into a cell.",
        "blocks": [
          {
            "type": "steps",
            "label": "The six-step checklist",
            "items": [
              "Fix identifiers: write each international securities identification number (ISIN) the same way everywhere.",
              "Fix units: choose rupees or paise, percent or basis points. A yield of 7.9% and 790 basis points are the same value.",
              "Standardise dates into one format.",
              "Remove duplicate records.",
              "<b>Handle missing values:</b> never type a guess into the cell. A missing price is not zero.",
              "Check reasonableness with finance knowledge. A corporate bond yield of 45% is far more likely an error than an opportunity."
            ]
          },
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "Six checks turn a dirty download into one honest row per bond",
            "caption": "The six-step checklist in order. Step 5 is where beginners cause the most damage.",
            "conceptIds": [
              "c.data-cleaning-checklist",
              "c.missing-value-handling"
            ],
            "alt": "A flow of six steps: fix identifiers, fix units, standardise dates, remove duplicates, handle missing values, and check reasonableness. The output is a clean file with one row per bond and estimates flagged.",
            "code": "flowchart TD\n  S1[\"1. Fix identifiers (ISIN)\"] --> S2[\"2. Fix units\"]\n  S2 --> S3[\"3. Standardise dates\"]\n  S3 --> S4[\"4. Remove duplicates\"]\n  S4 --> S5[\"5. Handle missing values\"]\n  S5 --> S6[\"6. Reasonableness check\"]\n  S6 --> OUT[\"Clean file: one row per bond, estimates flagged\"]\n  class S1,S2,S3,S4,S6 ctx\n  class S5 risk\n  class OUT safe"
          },
          {
            "type": "compare",
            "label": "Which step finds which problem",
            "headers": [
              "Problem in a 500-bond file",
              "Cleaning step that finds it"
            ],
            "rows": [
              [
                "12 bonds with a price of zero",
                "Handle missing or invalid values"
              ],
              [
                "3 bonds with yields above 60%",
                "Reasonableness check"
              ],
              [
                "One ISIN appears twice",
                "Fix identifiers and remove duplicates"
              ],
              [
                "Same ISIN at 101.2 and at 1012",
                "Fix identifiers and fix units"
              ]
            ]
          },
          {
            "type": "example",
            "title": "Three honest ways to handle a missing price",
            "given": "A bond shows \"not available\" for today's price.",
            "steps": [
              "Option 1: drop the row and disclose that you dropped it.",
              "Option 2: carry the last observed price forward and label it.",
              "Option 3: estimate the price with a model and flag it as an estimate."
            ],
            "result": "Each option is honest because the reader can see what you did. Option 3 is the topic of the next sections."
          },
          {
            "type": "text",
            "label": "Cleaning is modelling",
            "text": "<b>Data cleaning is part of modelling.</b> Each cleaning choice teaches the model what the world looks like. Professional teams document their cleaning rules and review them like the model itself."
          },
          {
            "type": "mistakes",
            "items": [
              "Zeros in place of blank prices make the portfolio value collapse on paper and teach the model false relationships.",
              "Do not delete every unusual row. Distressed bonds look unusual, and a credit model needs them most. Delete them and the model learns that trouble never happens.",
              "Two analysts with the same file and the same algorithm can build different models, because their cleaning choices differ."
            ]
          }
        ],
        "background": "Raw bond data can show one bond twice, in capitals and in lowercase. It can show prices as \"not available\", three date formats, and a blank last row."
      },
      {
        "id": "w12-covenants",
        "conceptIds": [
          "c.bond-covenant"
        ],
        "heading": "Covenants are promises that sit inside the bond documents",
        "takeaway": "A bond covenant is the borrower's written promise to the lender. A breach gives the lender extra rights and can signal distress.",
        "blocks": [
          {
            "type": "list",
            "label": "Examples of covenants",
            "items": [
              "Keep debt below three times profits.",
              "Do not sell the main factory.",
              "Cap dividends at a set level."
            ]
          },
          {
            "type": "steps",
            "label": "How a language model helps",
            "items": [
              "It extracts every covenant from thousands of offer documents into a table.",
              "Each quarter it compares each covenant with the latest financial statements. It can warn that a company is three months from a breach.",
              "It also spots rating-agency wording that changes from \"stable\" to \"under pressure\"."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Much bond information is unstructured text, not a table. Week 11 called this unstructured data."
            ]
          }
        ],
        "background": "The bond documents run to hundreds of pages, and many were never read again after purchase."
      },
      {
        "id": "w12-matrix-pricing",
        "conceptIds": [
          "c.matrix-pricing",
          "c.imputation"
        ],
        "heading": "A silent bond borrows the yield of similar bonds",
        "takeaway": "Matrix pricing values a bond that did not trade from the yields of similar bonds. Similar means the same maturity, credit grade, and industry.",
        "builds": {
          "id": "c.bond-price",
          "text": "The estimated yield goes into the Week 7 bond price formula and gives a price."
        },
        "blocks": [
          {
            "type": "steps",
            "label": "Two views of the same method",
            "items": [
              "Dealer view: find bonds that look like the silent bond and use their traded yields.",
              "Machine view: feed in the maturity, rating, industry, issue size, and coupon. The estimated yield comes out.",
              "Turn the estimated yield into a price. A machine does this for 240 bonds at once."
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "<b>Imputation</b> estimates a missing value from patterns in the values that you have. Matrix pricing is imputation."
          },
          {
            "type": "example",
            "title": "A 5-year AA power company bond that did not trade",
            "given": "Three comparable 5-year AA bonds traded at 7.85%, 7.90% and 7.95% (illustrative values inside the source's range of 7.85% to 7.95%). The silent bond pays an 8% annual coupon on Rs 100 (illustrative).",
            "steps": [
              "Estimated yield = (7.85 + 7.90 + 7.95) / 3 = 7.90%.",
              "Price = 8/1.079 + 8/1.079^2 + 8/1.079^3 + 8/1.079^4 + 108/1.079^5.",
              "Price = Rs 100.40."
            ],
            "result": "Estimated yield about 7.90%, price about Rs 100.40. Flag it as a modelled price."
          },
          {
            "type": "mistakes",
            "items": [
              "Matrix pricing is the Week 8 comparable-bond idea: similar risk and maturity should give a similar yield, or arbitrage appears.",
              "The coupon is above the yield (8% against 7.90%), so the price is above face value. This matches the Week 7 rule."
            ]
          }
        ]
      },
      {
        "id": "w12-curve-fitting",
        "conceptIds": [
          "c.yield-curve-fitting",
          "c.bootstrapping",
          "c.nelson-siegel"
        ],
        "heading": "A fitted curve through today's trades prices every silent bond",
        "takeaway": "Fit a smooth curve through the yields of bonds that traded. Then read each silent bond's yield off the curve at its maturity.",
        "builds": {
          "id": "c.yield-curve",
          "text": "Bonds of similar credit quality sit along one yield curve, so a few trades can price many bonds."
        },
        "blocks": [
          {
            "type": "steps",
            "label": "How to price a silent bond",
            "items": [
              "Plot each traded bond: maturity on x, yield on y.",
              "Fit a smooth curve through the points. It bends, so this is regression with a curve, not a straight line.",
              "Read the yield of each silent bond at its own maturity."
            ]
          },
          {
            "type": "list",
            "label": "Two ways to build the curve",
            "items": [
              "<b>Bootstrapping</b> builds the curve step by step, from the shortest maturity outward.",
              "<b>Nelson-Siegel</b> is a curve formula with few parameters that still fits the usual shapes. Its parameters map to level, slope, and curvature."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Nelson-Siegel (reference only)",
                "latex": "y(\\tau) = \\beta_0 + \\beta_1 \\left[\\frac{1 - e^{-\\tau/\\lambda}}{\\tau/\\lambda}\\right] + \\beta_2 \\left[\\frac{1 - e^{-\\tau/\\lambda}}{\\tau/\\lambda} - e^{-\\tau/\\lambda}\\right]",
                "where": [
                  "\\(\\beta_0\\): level",
                  "\\(\\beta_1\\): slope",
                  "\\(\\beta_2\\): curvature",
                  "\\(\\lambda\\): decay",
                  "\\(\\tau\\): years to maturity"
                ]
              }
            ]
          },
          {
            "type": "visual",
            "widget": "line",
            "title": "Eight trades out to 10 years are enough to read a 15-year yield off the fitted curve",
            "caption": "Illustrative numbers: a Nelson-Siegel curve fitted to 8 traded bonds. The silent 15-year bond reads 7.87% from the curve.",
            "conceptIds": [
              "c.yield-curve-fitting",
              "c.nelson-siegel",
              "c.imputation"
            ],
            "alt": "Eight grey traded yields from 6.56% at 3 months to 7.78% at 10 years sit close to a blue fitted curve. The curve continues to 7.93% at 30 years. An orange point marks the silent 15-year bond at 7.87%, where no bond traded.",
            "params": {
              "x": [
                0.25,
                0.5,
                1,
                2,
                3,
                5,
                7,
                10,
                15,
                20,
                30
              ],
              "series": [
                {
                  "label": "Fitted curve",
                  "values": [
                    6.53,
                    6.65,
                    6.85,
                    7.15,
                    7.35,
                    7.58,
                    7.7,
                    7.8,
                    7.87,
                    7.9,
                    7.93
                  ],
                  "role": "return"
                },
                {
                  "label": "Traded today",
                  "values": [
                    6.56,
                    6.63,
                    6.87,
                    7.12,
                    7.37,
                    7.56,
                    7.73,
                    7.78,
                    null,
                    null,
                    null
                  ],
                  "role": "context"
                },
                {
                  "label": "Silent 15-year bond",
                  "values": [
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    7.87,
                    null,
                    null
                  ],
                  "role": "risk"
                }
              ],
              "xLabel": "Years to maturity",
              "yLabel": "Yield (%)",
              "yFormat": "pct",
              "digits": 2,
              "emphasis": 0
            }
          },
          {
            "type": "example",
            "title": "A 15-year bond that did not trade all week",
            "given": "8 bonds traded today, with maturities from 3 months to 10 years.",
            "steps": [
              "Fit the curve through the 8 traded yields.",
              "Go to 15 years on the x axis.",
              "Read the curve: 7.87%."
            ],
            "result": "Modelled yield 7.87%. No trade exists beyond 10 years, so the confidence band at 15 years is wider than at 5 years."
          },
          {
            "type": "mistakes",
            "items": [
              "Students need the purpose of bootstrapping and Nelson-Siegel, not their mathematics.",
              "Week 11's linear regression drew a straight line through points. Curve fitting uses the same idea with a line that can bend."
            ]
          }
        ]
      },
      {
        "id": "w12-flag-band",
        "conceptIds": [
          "c.confidence-band",
          "c.modelled-price-flag"
        ],
        "heading": "Flag every estimate and publish how sure you are",
        "takeaway": "Mark each modelled price as modelled, and give it a confidence band. A wide band says that the estimate is weak.",
        "blocks": [
          {
            "type": "list",
            "label": "Two professional rules",
            "items": [
              "<b>Flag:</b> a price from a model is not a price from a trade. The flag stays with the number through the whole valuation.",
              "<b>Confidence band:</b> a range around an estimate that shows how sure the model is.",
              "Many recent trades near the bond give a narrow band. Few or no trades near the bond give a wide band."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Confidence band",
                "latex": "\\hat{y}(\\tau) \\pm z \\cdot SE(\\tau)",
                "where": [
                  "\\(\\hat{y}(\\tau)\\): modelled yield at maturity \\(\\tau\\)",
                  "\\(SE(\\tau)\\): standard error of the estimate",
                  "\\(z\\): multiplier for the confidence level"
                ]
              }
            ]
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "A thinly traded 15-year bond carries a band 30 times wider than a busy 5-year bond",
            "caption": "The two bands from the video: 7.88% to 7.92% and 8.4% to 9.6%.",
            "conceptIds": [
              "c.confidence-band"
            ],
            "alt": "Bar chart of band width. The 5-year top-rated bond has a band 0.04 percentage points wide. The 15-year bond of a small issuer has a band 1.20 percentage points wide.",
            "params": {
              "categories": [
                "5-year top-rated bond, many trades",
                "15-year bond, small rarely traded issuer"
              ],
              "values": [
                0.04,
                1.2
              ],
              "role": "risk",
              "highlight": "15-year bond, small rarely traded issuer",
              "format": "num",
              "digits": 2,
              "xLabel": "Width of the confidence band (percentage points)"
            }
          },
          {
            "type": "example",
            "title": "Narrow band against wide band",
            "steps": [
              "5-year top-rated bond: 7.92% - 7.88% = 0.04 percentage points.",
              "15-year small-issuer bond: 9.6% - 8.4% = 1.2 percentage points.",
              "1.2 / 0.04 = 30."
            ],
            "result": "The wide band is not a weakness to hide. It can be the most useful number in the report."
          },
          {
            "type": "mistakes",
            "items": [
              "Do not publish one confident column of numbers. Mark each value as observed or modelled, and give its band.",
              "The band is the estimate plus and minus a multiple of its standard error (Week 11). A wide band tells the risk committee which valuations need caution."
            ]
          }
        ]
      },
      {
        "id": "w12-pca",
        "conceptIds": [
          "c.pca",
          "c.pca-uses-bond-risk"
        ],
        "heading": "A few hidden drivers sit behind many yields",
        "takeaway": "Principal component analysis (PCA) reduces many variables that move together to a few hidden drivers. Yields of different maturities move together.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Arvind tracks 15 maturities, from 3 months to 30 years. The 15 yields do not move alone. PCA finds the hidden structure in past daily changes. It is unsupervised learning: nobody gives the machine the answers."
          },
          {
            "type": "list",
            "label": "What a risk manager gains",
            "items": [
              "<b>Risk report:</b> three sentences, not 15 sensitivities.",
              "<b>Stress test:</b> move the curve as it moved in the past.",
              "<b>Hedge:</b> duration protects mainly against level moves. PCA shows the slope and curvature exposure that duration misses."
            ]
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "Level alone explains about 70% of yield curve moves, and three movements explain about 97%",
            "caption": "Approximate shares of historical yield curve movement from the video. The remainder is what three movements leave out.",
            "conceptIds": [
              "c.pca",
              "c.yield-curve-level",
              "c.yield-curve-slope",
              "c.yield-curve-curvature"
            ],
            "alt": "Horizontal bars: level 70%, slope 20%, curvature 7%, everything else about 3%. Level is the highlight.",
            "params": {
              "categories": [
                "Level",
                "Slope",
                "Curvature",
                "Everything else"
              ],
              "values": [
                70,
                20,
                7,
                3
              ],
              "role": "return",
              "highlight": "Level",
              "format": "pct",
              "digits": 0,
              "xLabel": "Share of yield curve movement explained (%)"
            }
          },
          {
            "type": "example",
            "title": "A PCA risk report for an investment committee",
            "steps": [
              "If the level rises 1 percentage point, the portfolio loses Rs 40 crore.",
              "If the curve steepens, the portfolio gains Rs 12 crore.",
              "Curvature changes affect the portfolio only a little."
            ],
            "result": "Three clear statements that a committee can discuss, in place of 15 separate sensitivities."
          },
          {
            "type": "mistakes",
            "items": [
              "PCA does not name the components. People attach the labels level, slope and curvature afterwards. Other datasets can give components with no clear meaning.",
              "A duration-matched portfolio (Week 8 immunisation) can still lose money if the curve steepens or flattens.",
              "70% + 20% + 7% = 97%. Three movements explain almost every normal day, not every day."
            ]
          }
        ],
        "background": "Clustering (Week 11) groups similar assets. PCA reduces related variables to common drivers."
      },
      {
        "id": "w12-three-movements",
        "conceptIds": [
          "c.yield-curve-level",
          "c.yield-curve-slope",
          "c.yield-curve-curvature",
          "c.ex-repo-cut-slope"
        ],
        "heading": "Level, slope, and curvature explain a whole bond market",
        "takeaway": "A yield curve moves in three ways: all yields shift together, the curve tilts, or the middle bends.",
        "blocks": [
          {
            "type": "list",
            "label": "The three movements",
            "items": [
              "<b>Level</b> (about 70%): all yields rise or fall together. This is the Week 8 <b>parallel shift</b>. Add the same change at every maturity.",
              "<b>Slope</b> (about 20%): short and long yields move by different amounts. The curve gets steeper or flatter.",
              "<b>Curvature</b> (about 7%): the middle bulges up or sags against the two ends. Change the middle and keep the ends about fixed."
            ]
          },
          {
            "type": "text",
            "label": "Why three is enough",
            "text": "In the right amounts, the three movements rebuild almost any normal day. A manager watches three drivers, not 15 rates."
          },
          {
            "type": "visual",
            "widget": "line",
            "title": "Level moves every maturity, slope tilts the curve, curvature bends only the middle",
            "caption": "Illustrative change in yield at each maturity for one example of each movement. Zero is today's curve.",
            "conceptIds": [
              "c.yield-curve-level",
              "c.yield-curve-slope",
              "c.yield-curve-curvature"
            ],
            "alt": "Three lines of yield change. Level is flat at +1.00 point everywhere. Slope runs from -0.50 at 3 months to +0.30 at 30 years. Curvature is 0 at the ends and peaks at +0.40 at 5 years.",
            "params": {
              "x": [
                "3M",
                "1Y",
                "2Y",
                "5Y",
                "10Y",
                "30Y"
              ],
              "series": [
                {
                  "label": "Level",
                  "values": [
                    1,
                    1,
                    1,
                    1,
                    1,
                    1
                  ],
                  "role": "return"
                },
                {
                  "label": "Slope (steeper)",
                  "values": [
                    -0.5,
                    -0.4,
                    -0.25,
                    0,
                    0.15,
                    0.3
                  ],
                  "role": "context"
                },
                {
                  "label": "Curvature (bulge)",
                  "values": [
                    0,
                    0.15,
                    0.3,
                    0.4,
                    0.2,
                    0.05
                  ],
                  "role": "context"
                }
              ],
              "xLabel": "Maturity",
              "yLabel": "Change in yield (percentage points)",
              "yFormat": "num",
              "digits": 2,
              "emphasis": 0
            }
          },
          {
            "type": "example",
            "title": "RBI cuts the repo rate",
            "given": "Short-term yields fall 0.5 percentage point. 30-year yields hardly move.",
            "steps": [
              "The two ends move by different amounts, so the shape changes. It is not a level movement.",
              "The short end falls and the long end stays, so the curve gets steeper.",
              "The middle does not bulge against both ends, so it is not mainly curvature."
            ],
            "result": "Mainly a slope movement (steepening). A duration-only hedge does not cover it, because short and long holdings react differently."
          },
          {
            "type": "compare",
            "label": "Change after the repo cut",
            "headers": [
              "Maturity",
              "Change after the repo cut (illustrative)"
            ],
            "rows": [
              [
                "3 months",
                "-0.50 point"
              ],
              [
                "2 years",
                "-0.30 point"
              ],
              [
                "10 years",
                "-0.05 point"
              ],
              [
                "30 years",
                "about 0"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Do not call every rate change a parallel shift. A policy rate cut moves the short end most.",
              "Week 8 duration assumes a parallel shift. That is only the level movement, about 70% of the story."
            ]
          }
        ],
        "background": "This section resolves the Week 8 link to the three movements of the yield curve."
      },
      {
        "id": "w12-mle",
        "conceptIds": [
          "c.maximum-likelihood",
          "c.ex-mle-coin-seven-heads"
        ],
        "heading": "A model picks the numbers that make the data least surprising",
        "takeaway": "Maximum likelihood estimation (MLE) chooses the model settings under which the observed data is most probable.",
        "builds": {
          "id": "c.least-squares",
          "text": "Least squares assumes well-behaved, symmetric errors. MLE lets the model state its own assumptions."
        },
        "blocks": [
          {
            "type": "steps",
            "label": "The method",
            "items": [
              "Ask: if this model were true, how likely is today's data?",
              "Try different settings.",
              "Keep the setting under which the data is most likely."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Maximum likelihood estimate",
                "latex": "\\hat{\\theta} = \\arg\\max_{\\theta} \\, L(\\theta \\mid \\text{data})"
              },
              {
                "label": "Likelihood of 7 heads in 10 flips",
                "latex": "L(p) = \\binom{10}{7} p^7 (1-p)^3 = 120\\, p^7 (1-p)^3"
              }
            ]
          },
          {
            "type": "visual",
            "widget": "line",
            "title": "Seven heads in ten flips is most likely when the chance of heads is 0.7",
            "caption": "Likelihood of 7 heads in 10 flips for each candidate value of p. The peak is the maximum likelihood estimate.",
            "conceptIds": [
              "c.maximum-likelihood",
              "c.ex-mle-coin-seven-heads"
            ],
            "alt": "A hump-shaped curve over p from 0 to 1. It is near zero at p = 0.2 and 0.117 at p = 0.5. It peaks at 0.267 at p = 0.7, where a label marks the maximum, and falls to 0.057 at p = 0.9.",
            "params": {
              "x": [
                0,
                0.1,
                0.2,
                0.3,
                0.4,
                0.5,
                0.6,
                0.7,
                0.8,
                0.9,
                1
              ],
              "series": [
                {
                  "label": "Likelihood",
                  "values": [
                    0,
                    0,
                    0.0008,
                    0.009,
                    0.0425,
                    0.1172,
                    0.215,
                    0.2668,
                    0.2013,
                    0.0574,
                    0
                  ],
                  "role": "return"
                },
                {
                  "label": "Maximum at p = 0.7",
                  "values": [
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    null,
                    0.2668,
                    null,
                    null,
                    null
                  ],
                  "role": "return"
                }
              ],
              "xLabel": "Candidate probability of heads, p",
              "yLabel": "Likelihood of 7 heads in 10 flips",
              "yFormat": "num",
              "digits": 3,
              "zero": true
            }
          },
          {
            "type": "example",
            "title": "A coin gives 7 heads in 10 flips",
            "given": "10 flips, 7 heads. Candidate values of p: 0.2, 0.5, 0.7, 0.9.",
            "steps": [
              "C(10, 7) = 10 × 9 × 8 / (3 × 2 × 1) = 120.",
              "p = 0.2: 120 × 0.2^7 × 0.8^3 = 0.0008. Extremely unusual.",
              "p = 0.5: 120 × 0.5^10 = 0.1172. Possible, but lucky.",
              "p = 0.7: 120 × 0.7^7 × 0.3^3 = 0.2668. Exactly what we expect.",
              "p = 0.9: 120 × 0.9^7 × 0.1^3 = 0.0574. We expect about 9 heads."
            ],
            "result": "The maximum likelihood estimate is p = 0.7. The data is about 2.3 times more likely under 0.7 than under 0.5."
          },
          {
            "type": "list",
            "label": "Where the method is used",
            "items": [
              "Yield curve: choose the level, slope, and curvature settings under which today's 8 traded yields are most likely.",
              "A sharp likelihood peak gives a narrow confidence band. A flat peak gives a wide band.",
              "The default model and the rate forecasting models also use MLE."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Likelihood is not the probability that p = 0.7 is true. It is the probability of the data if p were 0.7.",
              "The video tests the four values in words. The formula gives the same ranking and the same answer."
            ]
          }
        ],
        "background": "Defaults are rare, thinly traded bonds have larger errors, and extreme moves are more frequent than a bell curve suggests. MLE copes with this better than least squares."
      },
      {
        "id": "w12-rating-photograph",
        "conceptIds": [
          "c.credit-rating-photograph",
          "c.credit-rating"
        ],
        "heading": "A credit rating is a photograph, not a live video",
        "takeaway": "A credit rating is a grade that an agency gives on one day. Companies change every day, so a rating can lag the risk.",
        "blocks": [
          {
            "type": "compare",
            "label": "Rating against machine measure",
            "headers": [
              "",
              "Credit rating",
              "Machine measure"
            ],
            "rows": [
              [
                "Analogy",
                "Photograph",
                "Live video"
              ],
              [
                "Updates",
                "Occasional steps after a committee meets",
                "Every day"
              ],
              [
                "Strength",
                "Deep professional judgement",
                "Watches 2,000 or more borrowers"
              ],
              [
                "Role",
                "The anchor",
                "Early warning between reviews"
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "A <b>credit rating</b> is a grade, such as AAA, AA or BBB, from an agency such as Crisil, ICRA or CARE Ratings. AAA is the highest grade. A downgrade raises the yield that investors want, so the bond price falls."
          },
          {
            "type": "list",
            "label": "How the gap hurts",
            "items": [
              "March: the largest customer cancels a contract. The AA rating does not change.",
              "June: the promoter pledges shares. The rating does not change.",
              "The company's bonds trade at distressed yields. The rating still shows AA."
            ]
          },
          {
            "type": "visual",
            "widget": "line",
            "title": "The rating stays at AA while a daily default measure climbs after March and June",
            "caption": "Illustrative numbers. The contract loss in March and the share pledge in June come from the video. The AA line uses the 0.05% one-year default chance of the migration matrix below.",
            "conceptIds": [
              "c.credit-rating-photograph",
              "c.credit-rating",
              "c.probability-of-default"
            ],
            "alt": "From January to August, the default chance that the AA rating implies stays flat at 0.05%. The daily machine estimate stays near 0.1% until February, jumps after March and June, and reaches 12% in August.",
            "params": {
              "x": [
                "Jan",
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun",
                "Jul",
                "Aug"
              ],
              "series": [
                {
                  "label": "Daily machine PD",
                  "values": [
                    0.1,
                    0.1,
                    1.5,
                    2.5,
                    3.5,
                    7,
                    9.5,
                    12
                  ],
                  "role": "risk"
                },
                {
                  "label": "AA rating",
                  "values": [
                    0.05,
                    0.05,
                    0.05,
                    0.05,
                    0.05,
                    0.05,
                    0.05,
                    0.05
                  ],
                  "role": "context"
                }
              ],
              "xLabel": "Month (illustrative year)",
              "yLabel": "Probability of default in 12 months (%)",
              "yFormat": "pct",
              "digits": 2,
              "tickDigits": 0,
              "zero": true,
              "emphasis": 0
            }
          },
          {
            "type": "mistakes",
            "items": [
              "The point is not that rating analysts are wrong. A periodic judgement gains from a daily measurement.",
              "Week 8's IL&FS default (2018) is the warning: the company held the highest rating until it defaulted."
            ]
          }
        ],
        "background": "Analysts study the business and meet management before they assign a rating. Ratings change in occasional steps after committee reviews, and losses happen in the gap. A daily machine measure adds to the analysts' rating. It does not replace it."
      },
      {
        "id": "w12-logistic",
        "conceptIds": [
          "c.classification",
          "c.logistic-regression",
          "c.interest-coverage-ratio",
          "c.default-model-features",
          "c.probability-of-default"
        ],
        "heading": "Logistic regression turns a score into a probability of default",
        "takeaway": "Classification predicts a category, such as default or no default. Logistic regression gives a probability that always stays between 0 and 1.",
        "builds": {
          "id": "c.linear-regression",
          "text": "A straight line does not know where to stop. It can give a probability above 1 or below 0."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "<b>Classification</b> predicts a category, not a number: default or no default in the next 12 months. Rating agency default records give the labels, so this is supervised learning. The <b>probability of default</b> (PD) is the honest output: a chance, not a verdict."
          },
          {
            "type": "steps",
            "label": "From inputs to PD",
            "items": [
              "Compute the score z from the inputs and their weights.",
              "Put z into the logistic function. The output is the PD.",
              "Low interest coverage pushes the PD toward 1. High coverage pushes it toward 0."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Logistic regression",
                "latex": "P(\\text{default}) = \\frac{1}{1 + e^{-z}}, \\quad z = b_0 + b_1 x_1 + \\cdots + b_k x_k"
              },
              {
                "label": "Interest coverage ratio",
                "latex": "\\text{ICR} = \\frac{\\text{Profit}}{\\text{Interest expense}}"
              }
            ]
          },
          {
            "type": "visual",
            "widget": "line",
            "title": "The logistic curve keeps default probability between 0% and 100%, but a straight line does not",
            "caption": "Illustrative model with z = 3 - 2 × ICR. The PD is 50% at an interest coverage ratio of 1.5.",
            "conceptIds": [
              "c.logistic-regression",
              "c.probability-of-default",
              "c.interest-coverage-ratio"
            ],
            "alt": "The blue S-curve falls from 95.3% at an interest coverage ratio of 0 to 50% at 1.5 and 0.09% at 5. A grey straight line falls from 110% to -40%, outside the possible range.",
            "params": {
              "x": [
                0,
                0.5,
                1,
                1.5,
                2,
                2.5,
                3,
                3.5,
                4,
                4.5,
                5
              ],
              "series": [
                {
                  "label": "Logistic PD",
                  "values": [
                    95.26,
                    88.08,
                    73.11,
                    50,
                    26.89,
                    11.92,
                    4.74,
                    1.8,
                    0.67,
                    0.25,
                    0.09
                  ],
                  "role": "risk"
                },
                {
                  "label": "Straight line",
                  "values": [
                    110,
                    95,
                    80,
                    65,
                    50,
                    35,
                    20,
                    5,
                    -10,
                    -25,
                    -40
                  ],
                  "role": "context"
                }
              ],
              "xLabel": "Interest coverage ratio (profit / interest)",
              "yLabel": "Probability of default in 12 months (%)",
              "yFormat": "pct",
              "digits": 1,
              "emphasis": 0
            }
          },
          {
            "type": "example",
            "title": "PD for two borrowers (illustrative weights)",
            "given": "z = 3 - 2 × ICR. Borrower A has ICR 1.0. Borrower B has ICR 3.0.",
            "steps": [
              "Borrower A: z = 3 - 2 × 1.0 = 1.",
              "PD = 1 / (1 + e^-1) = 1 / (1 + 0.3679) = 0.731.",
              "Borrower B: z = 3 - 2 × 3.0 = -3.",
              "PD = 1 / (1 + e^3) = 1 / (1 + 20.09) = 0.047."
            ],
            "result": "Borrower A: PD 73.1%. Borrower B: PD 4.7%. Both are probabilities, not verdicts."
          },
          {
            "type": "list",
            "label": "Inputs of a default model",
            "items": [
              "<b>Interest coverage ratio:</b> profit divided by interest expense.",
              "Debt to equity, cash against debt due next year, and margin trend.",
              "Yield spread, share price and its volatility, and news tone."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Say \"an 8% probability of default in the next 12 months\", not \"this borrower will default\".",
              "A borrower with an 8% PD is not automatically bad. Price and size its bond for 8% default risk.",
              "Logistic regression is fitted by maximum likelihood, not by least squares."
            ]
          }
        ],
        "background": "A human analyst can follow about 15 borrowers in this detail. A machine can follow 2,000 or more. The curve is steepest near 50%."
      },
      {
        "id": "w12-confusion",
        "conceptIds": [
          "c.confusion-matrix"
        ],
        "heading": "A confusion matrix counts the four kinds of answer",
        "takeaway": "The confusion matrix counts four kinds of answer, so you see which mistakes a model makes. One accuracy number hides them.",
        "blocks": [
          {
            "type": "visual",
            "widget": "table",
            "title": "The model is right on 953 of 1,000 bonds, but it misses 5 of 18 defaults",
            "caption": "The video's model on 1,000 bonds. Totals are added for reading.",
            "conceptIds": [
              "c.confusion-matrix",
              "c.false-alarm-vs-missed-default"
            ],
            "alt": "Confusion matrix: 940 safe bonds called safe, 42 false alarms, 5 missed defaults, 13 caught defaults. 18 bonds defaulted in total.",
            "headers": [
              "",
              "Model said safe",
              "Model said risky",
              "Total"
            ],
            "rows": [
              [
                "Safe in fact",
                "940 (correct)",
                "42 (false alarms)",
                "982"
              ],
              [
                "Defaulted in fact",
                "5 (missed defaults)",
                "13 (caught)",
                "18"
              ],
              [
                "Total",
                "945",
                "55",
                "1,000"
              ]
            ]
          },
          {
            "type": "list",
            "label": "How to read it",
            "items": [
              "Four counts: safe bonds called safe, defaulters caught, false alarms (safe bonds called risky), and missed defaults (defaulters called safe).",
              "Rows: what happened (safe or defaulted).",
              "Columns: what the model said (safe or risky).",
              "Also count how many actual defaults the model caught."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Accuracy",
                "latex": "\\text{Accuracy} = \\frac{\\text{correct safe} + \\text{caught defaults}}{\\text{total bonds}}"
              }
            ]
          },
          {
            "type": "example",
            "title": "Score the video's model",
            "given": "940 correct safe, 13 caught, 42 false alarms, 5 missed. Total 1,000.",
            "steps": [
              "Accuracy = (940 + 13) / 1,000 = 953 / 1,000 = 95.3%.",
              "Actual defaults = 13 + 5 = 18.",
              "Defaults caught = 13 / 18 = 72.2%."
            ],
            "result": "95.3% accuracy sounds good, but 5 of the 18 defaulters got through."
          }
        ],
        "background": "Despite its name, the confusion matrix is one of the clearest report cards for a classifier."
      },
      {
        "id": "w12-accuracy-trap",
        "conceptIds": [
          "c.accuracy-trap"
        ],
        "heading": "High accuracy can hide a useless default model",
        "takeaway": "For a rare event, a lazy model that never predicts it can still score high accuracy. Judge a model by the events that it misses.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Defaults are rare. If 2% of bonds default, a lazy model that always says \"no default\" is right 98% of the time and catches no defaults."
          },
          {
            "type": "steps",
            "label": "Three checks",
            "items": [
              "Check the base rate first: what share of cases are defaults?",
              "Compare accuracy with the lazy model that always predicts the common class.",
              "Judge a default model on the defaults that it misses, not on accuracy."
            ]
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "A lazy model scores 98.2% accuracy and catches zero defaults",
            "caption": "Both models on the same 1,000 bonds with 18 defaults. The lazy model always says safe. Accuracy uses all 1,000 bonds. Defaults caught uses the 18 defaults.",
            "conceptIds": [
              "c.accuracy-trap",
              "c.confusion-matrix"
            ],
            "alt": "Bars: video model accuracy 95.3% and defaults caught 72.2%. Lazy model accuracy 98.2% and defaults caught 0%.",
            "params": {
              "categories": [
                "Video model: accuracy",
                "Video model: defaults caught",
                "Lazy model: accuracy",
                "Lazy model: defaults caught"
              ],
              "values": [
                95.3,
                72.2,
                98.2,
                0
              ],
              "role": "risk",
              "highlight": "Lazy model: accuracy",
              "format": "pct",
              "digits": 1,
              "xLabel": "Percent (%)"
            }
          },
          {
            "type": "example",
            "title": "The lazy model on the video's 1,000 bonds",
            "given": "1,000 bonds, 18 defaults. The lazy model calls every bond safe.",
            "steps": [
              "Correct calls = 1,000 - 18 = 982.",
              "Accuracy = 982 / 1,000 = 98.2%.",
              "Defaults caught = 0 / 18 = 0%."
            ],
            "result": "The useless model beats the real model on accuracy (98.2% against 95.3%)."
          },
          {
            "type": "mistakes",
            "items": [
              "This is the Week 11 Bayes lesson from the crash alarm. With a rare base rate, look at the counts under the headline number."
            ]
          }
        ]
      },
      {
        "id": "w12-threshold",
        "conceptIds": [
          "c.classification-threshold",
          "c.false-alarm-vs-missed-default",
          "c.ex-default-threshold-exercise"
        ],
        "heading": "The threshold trades false alarms for missed defaults",
        "takeaway": "The classification threshold is the PD cut-off for risky bonds. A lower cut-off means fewer missed defaults but more false alarms.",
        "blocks": [
          {
            "type": "compare",
            "label": "What each change does",
            "headers": [
              "Action",
              "Bonds flagged risky",
              "False alarms",
              "Missed defaults"
            ],
            "rows": [
              [
                "Loosen the threshold (lower cut-off)",
                "More",
                "More",
                "Fewer"
              ],
              [
                "Tighten the threshold (higher cut-off)",
                "Fewer",
                "Fewer",
                "More"
              ]
            ]
          },
          {
            "type": "list",
            "label": "The two mistakes",
            "items": [
              "A <b>false alarm</b> calls a safe bond risky. It gives up some yield.",
              "A <b>missed default</b> calls a defaulter safe. It can lose much of the principal.",
              "Credit managers often accept more false alarms to miss fewer defaults."
            ]
          },
          {
            "type": "visual",
            "widget": "line",
            "title": "A higher threshold cuts false alarms but lets more defaults through",
            "caption": "The lesson's interactive classifier on 1,000 bonds with a 1.8% base default rate. At a 10% threshold it gives the video's confusion matrix.",
            "conceptIds": [
              "c.classification-threshold",
              "c.false-alarm-vs-missed-default"
            ],
            "alt": "As the threshold rises from 5% to 30%, false alarms fall from 69 to 3. Missed defaults rise from 3 to 13.",
            "params": {
              "x": [
                5,
                10,
                15,
                20,
                25,
                30
              ],
              "series": [
                {
                  "label": "Missed defaults",
                  "values": [
                    3,
                    5,
                    7,
                    11,
                    11,
                    13
                  ],
                  "role": "risk"
                },
                {
                  "label": "False alarms",
                  "values": [
                    69,
                    42,
                    19,
                    11,
                    8,
                    3
                  ],
                  "role": "context"
                }
              ],
              "xLabel": "Classification threshold (PD, %)",
              "yLabel": "Number of bonds",
              "yFormat": "num",
              "digits": 0,
              "zero": true,
              "emphasis": 0
            }
          },
          {
            "type": "example",
            "title": "Loosen or tighten?",
            "given": "The model flags 60 bonds as risky, and 9 default. It calls 940 bonds safe, and 4 default. Total 1,000.",
            "steps": [
              "False alarms = 60 - 9 = 51.",
              "Missed defaults = 4. Actual defaults = 9 + 4 = 13.",
              "Defaults caught = 9 / 13 = 69.2%.",
              "Loosen the threshold to flag more bonds. Some of the 4 missed defaults get caught, at the cost of more false alarms."
            ],
            "result": "Many credit managers loosen the threshold, because a missed default costs far more than a false alarm."
          },
          {
            "type": "mistakes",
            "items": [
              "The lesson's interactive classifier starts at a 20% threshold, a 1.8% base default rate, and a missed default that costs 20 times a false alarm.",
              "With that cost ratio, 51 false alarms and 4 missed defaults cost 51 + 4 × 20 = 131 false-alarm units. Each missed default weighs as much as 20 false alarms."
            ]
          }
        ],
        "background": "The choice of threshold is a professional judgement that comes from years in bond markets."
      },
      {
        "id": "w12-explainability",
        "conceptIds": [
          "c.model-explainability"
        ],
        "heading": "A credit decision must come with reasons",
        "takeaway": "Model explainability means that every credit decision has reasons that a borrower, a regulator, or a committee can check and challenge.",
        "blocks": [
          {
            "type": "list",
            "label": "What a good explanation does",
            "items": [
              "It gives reasons: \"PD 12%, mainly because interest coverage fell below 1.5 and debt rose for four quarters in a row.\"",
              "A human credit analyst can check it against their own judgement.",
              "It catches errors. A model that calls a borrower risky because its ISIN starts with certain characters has learned a meaningless pattern."
            ]
          },
          {
            "type": "text",
            "label": "Why it matters",
            "text": "Supervisors in many countries, and increasingly in India, want credit decisions to be explainable. Logistic regression stays popular because people can read its weights."
          },
          {
            "type": "mistakes",
            "items": [
              "A meaningless pattern that fits past data is the Week 11 overfitting problem. Explanations help expose it."
            ]
          }
        ]
      },
      {
        "id": "w12-migration",
        "conceptIds": [
          "c.rating-migration-matrix"
        ],
        "heading": "A migration matrix shows where each rating goes in one year",
        "takeaway": "A rating migration matrix gives the chance that a bond moves from its rating to each other rating, or to default, in one year.",
        "builds": {
          "id": "c.credit-spread",
          "text": "Every downgrade raises the required risk premium, so the spread widens and the price falls."
        },
        "blocks": [
          {
            "type": "visual",
            "widget": "table",
            "title": "Most bonds keep their rating, and weaker ratings drift toward default",
            "caption": "Illustrative one-year matrix, grouped. Up and Down add the cells above and below the rating. Default comes first, and each row sums to 100%.",
            "conceptIds": [
              "c.rating-migration-matrix",
              "c.probability-of-default"
            ],
            "alt": "AAA stays AAA with 90% and almost never defaults. BBB stays BBB with 80%, moves down with 12.9% and defaults with 2.8%. BB defaults with 6%.",
            "headers": [
              "Rating",
              "Default",
              "Stays",
              "Up",
              "Down"
            ],
            "rows": [
              [
                "AAA",
                "<b>0.0%</b>",
                "90.0%",
                "0.0%",
                "10.0%"
              ],
              [
                "AA",
                "<b>0.05%</b>",
                "89.5%",
                "1.0%",
                "9.45%"
              ],
              [
                "A",
                "<b>0.1%</b>",
                "90.0%",
                "2.6%",
                "7.3%"
              ],
              [
                "BBB",
                "<b>2.8%</b>",
                "80.0%",
                "4.3%",
                "12.9%"
              ],
              [
                "BB",
                "<b>6.0%</b>",
                "75.0%",
                "6.6%",
                "12.4%"
              ]
            ]
          },
          {
            "type": "compare",
            "label": "Full one-year matrix",
            "headers": [
              "From",
              "AAA",
              "AA",
              "A",
              "BBB",
              "BB",
              "B or lower",
              "Default"
            ],
            "rows": [
              [
                "AAA",
                "<b>90.0%</b>",
                "8.5%",
                "1.0%",
                "0.4%",
                "0.1%",
                "0.0%",
                "0.0%"
              ],
              [
                "AA",
                "1.0%",
                "<b>89.5%</b>",
                "8.0%",
                "1.0%",
                "0.3%",
                "0.15%",
                "0.05%"
              ],
              [
                "A",
                "0.1%",
                "2.5%",
                "<b>90.0%</b>",
                "6.0%",
                "1.0%",
                "0.3%",
                "0.1%"
              ],
              [
                "BBB",
                "0.0%",
                "0.3%",
                "4.0%",
                "<b>80.0%</b>",
                "9.0%",
                "3.9%",
                "2.8%"
              ],
              [
                "BB",
                "0.0%",
                "0.1%",
                "0.5%",
                "6.0%",
                "<b>75.0%</b>",
                "12.4%",
                "6.0%"
              ]
            ]
          },
          {
            "type": "steps",
            "label": "How to read it",
            "items": [
              "Find the row of the current rating.",
              "Read across the row. Each cell is the chance of ending the year in that column.",
              "Expect the largest values on the diagonal: most ratings do not change.",
              "Weaker ratings show more chance of moving down or into default."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Read across a row, not down a column.",
              "The video gives AAA default as \"close to 0\". The table rounds it to 0.0%."
            ]
          }
        ],
        "background": "A machine can estimate these probabilities for one borrower from current data, not only from an industry average table."
      },
      {
        "id": "w12-live-payoff-rules",
        "conceptIds": [
          "c.option-payoff-diagram-rules",
          "c.payoff-diagram",
          "c.intrinsic-value"
        ],
        "heading": "Two rules make every option payoff diagram easy to draw",
        "takeaway": "Stand on the expiry date, and put the kink at the strike price. Then the option is worth its intrinsic value.",
        "builds": {
          "id": "c.intrinsic-value",
          "text": "Intrinsic value is what the option is worth if you exercise it now. On expiry nothing else is left."
        },
        "blocks": [
          {
            "type": "list",
            "label": "The two rules",
            "ordered": true,
            "hook": "Stand on expiry. Kink at strike.",
            "items": [
              "Assume that you stand on expiry. A call is worth \\(\\max(S - K, 0)\\). A put is worth \\(\\max(K - S, 0)\\).",
              "The line changes direction (the kink) at the strike price."
            ]
          },
          {
            "type": "text",
            "label": "Draw it",
            "text": "Put the spot price on expiry on the x axis and profit on the y axis."
          },
          {
            "type": "compare",
            "label": "Payoff by position",
            "headers": [
              "Position",
              "Value on expiry",
              "Maximum loss",
              "Maximum gain"
            ],
            "rows": [
              [
                "Long call",
                "\\(\\max(S - K, 0)\\)",
                "Premium",
                "Unlimited"
              ],
              [
                "Short call",
                "Mirror of long call",
                "Unlimited",
                "Premium"
              ],
              [
                "Long put",
                "\\(\\max(K - S, 0)\\)",
                "Premium",
                "K minus premium"
              ],
              [
                "Short put",
                "Mirror of long put",
                "K minus premium",
                "Premium"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "The instructor gave these two thumb rules.",
              "Never write a negative intrinsic value. The minimum is 0.",
              "The exam has no graphs (Week 13 lecture). Use the rules to find payoffs."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "For a bought option, the premium paid at \\(t = 0\\) is the maximum loss. In the class diagrams, a premium of Rs 10,000 puts the long call and long put floor at -10,000.",
              "A short position is the mirror image of the long position, with the same break-even."
            ]
          }
        ]
      },
      {
        "id": "w12-live-lot",
        "conceptIds": [
          "c.option-exercise-steps",
          "c.notional-value",
          "c.option-lot-size",
          "c.ex-abc-call-lot-profit",
          "c.lot-size",
          "c.exercise"
        ],
        "heading": "One option contract controls a whole lot of shares",
        "takeaway": "The exchange sets the lot size. Multiply every per-share premium and payoff by the lot size and the number of lots.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "One contract controls a fixed lot of shares. The <b>notional value</b> is the rupee size that the exchange targets for one contract."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Lot size from notional value",
                "latex": "\\text{Lot size} = \\frac{\\text{Notional value}}{\\text{Spot price}}"
              },
              {
                "label": "Cash outflow at t = 0",
                "latex": "\\text{Outflow} = \\text{Premium} \\times \\text{Lot size} \\times \\text{Lots}"
              },
              {
                "label": "Cash inflow at expiry (call)",
                "latex": "\\text{Inflow} = \\max(S - K, 0) \\times \\text{Lot size} \\times \\text{Lots}"
              }
            ]
          },
          {
            "type": "steps",
            "label": "Exercise a call on expiry",
            "items": [
              "Compare S with K. For a call, find \\(S - K\\).",
              "If the intrinsic value is positive, exercise and buy the shares at K.",
              "Sell the shares at once at S.",
              "Subtract the premium paid at \\(t = 0\\)."
            ]
          },
          {
            "type": "example",
            "title": "ABC Limited call with lot size",
            "given": "Long 1 call on ABC Limited, K = Rs 150, expiry 31 December 2026, premium Rs 10. Spot today Rs 150. Notional value Rs 3 lakh.",
            "steps": [
              "Lot size = 3,00,000 / 150 = 2,000 shares.",
              "Today S = K = 150, so intrinsic value = 0. The whole Rs 10 is time value.",
              "Outflow at t = 0 = 10 × 2,000 = Rs 20,000.",
              "Spot 175 on expiry: intrinsic value = 175 - 150 = 25. Inflow = 25 × 2,000 = Rs 50,000.",
              "Net profit = 50,000 - 20,000 = Rs 30,000 (Rs 15 a share).",
              "Spot 145 on expiry: intrinsic value = 0. Loss = Rs 20,000, that is -100%."
            ],
            "result": "Each Rs 1 rise in S above K adds Rs 2,000 per lot. Break-even is Rs 160. You buy whole lots only: 10 lots put Rs 2 lakh at stake, and 100 lots put Rs 20 lakh at stake."
          },
          {
            "type": "visual",
            "widget": "optionPayoff",
            "title": "The ABC call loses the full Rs 10 premium at any expiry price up to Rs 150",
            "caption": "Long 1 ABC Limited call, K = Rs 150, premium Rs 10, per share. Multiply by the lot of 2,000 for rupees. Move the premium to see the break-even shift.",
            "conceptIds": [
              "c.ex-abc-call-lot-profit",
              "c.payoff-diagram",
              "c.break-even-point"
            ],
            "alt": "Long call payoff per share. The line is flat at -10 up to 150, kinks at the strike, crosses zero at 160, and reaches +15 at 175.",
            "params": {
              "legs": [
                {
                  "type": "call",
                  "side": "long",
                  "K": 150,
                  "premium": 10,
                  "qty": 1
                }
              ],
              "range": [
                110,
                200
              ],
              "control": {
                "leg": 0,
                "field": "premium",
                "label": "Premium per share",
                "min": 2,
                "max": 20,
                "step": 1
              }
            }
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Compute \\(S - K\\) (calls) or \\(K - S\\) (puts) first, not the premium. Mixing the two causes big exam mistakes.",
              "The exam gives the lot size. Multiply the per-share premium and payoff by it.",
              "Option buying is risky. If the stock does not pass the strike by expiry, the buyer loses 100% of the premium. Retail traders usually lose money in futures and options."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "A student answer in class gives Rs 5 per share. The correct net profit is 25 - 10 = Rs 15 per share.",
              "The lecture once says \"cash inflow at t equal to 0\" and then corrects it. The inflow happens at expiry. The transcript shows some amounts with a dollar sign, but all amounts in the class are in rupees.",
              "Nifty: the lot is about 65 and the notional value stays around Rs 15 lakh. In high volatility the exchange can raise it to Rs 17 lakh. Open positions keep their lot size."
            ]
          }
        ]
      },
      {
        "id": "w12-live-square-off",
        "conceptIds": [
          "c.square-off",
          "c.exchange-as-counterparty",
          "c.closing-option-position",
          "c.exchange-guarantee"
        ],
        "heading": "Traders close an option with the reverse trade instead of exercising",
        "takeaway": "To square off, close the position with the reverse trade in the same contract. About 99% of option trades end this way.",
        "blocks": [
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "Squaring off earns the same Rs 15 a share as exercise, without share transaction costs",
            "caption": "Two ways to collect the ABC call profit when the spot is Rs 175 near expiry.",
            "conceptIds": [
              "c.square-off",
              "c.option-exercise-steps",
              "c.exchange-as-counterparty"
            ],
            "alt": "Exercise means buying 2,000 shares at 150 and selling at 175, with costs twice, for less than Rs 15 a share. Squaring off sells the call at about Rs 25 to the exchange, for Rs 15 a share.",
            "code": "flowchart TD\n  L[\"Long ABC call, K 150, Rs 10\"] --> X{\"Near expiry, S = 175\"}\n  X -->|Exercise| E[\"Exercise: buy at 150, sell at 175\"]\n  X -->|Square off| Q[\"Square off: sell call at Rs 25\"]\n  E --> R1[\"Below Rs 15 after costs\"]\n  Q --> R2[\"Rs 15 a share\"]\n  class L,X ctx\n  class E,R1 risk\n  class Q,R2 deriv"
          },
          {
            "type": "steps",
            "label": "How to square off",
            "items": [
              "Find the exact contract: the underlying, expiry date, and strike price must all match. A 155 strike is a different contract.",
              "Open the position in your demat account and click square off.",
              "You can square off at any time before expiry. Near expiry, the option trades near its intrinsic value."
            ]
          },
          {
            "type": "example",
            "title": "Square off the ABC call",
            "given": "Long call bought at Rs 10. Near expiry, S = 175, so intrinsic value = 25.",
            "steps": [
              "Sell the same call at about its intrinsic value, Rs 25.",
              "Net profit = 25 - 10 = Rs 15 a share.",
              "Per lot = 15 × 2,000 = Rs 30,000, with no share transaction costs."
            ],
            "result": "Same profit as exercise, and you avoid the costs of buying and selling 2,000 shares."
          },
          {
            "type": "text",
            "label": "The exchange is your counterparty",
            "text": "You never know the other party. The exchange is always your counterparty, and it makes sure that every party honours the contract. Exercise costs you twice, once to buy and once to sell the shares. Square off and you skip those costs."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "About 99% of option trades are squared off, not exercised.",
              "A contract is identified by its underlying, expiry date, and strike price."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The lecture says the call is squared off \"around its intrinsic value, which is 15\" and later calls 15 \"your premium\". The intrinsic value is 25. Rs 15 is the net profit.",
              "The seller also prefers to square off. Assignment would force the seller to buy 2,000 shares at 175 and deliver them at 150."
            ]
          }
        ]
      },
      {
        "id": "w12-live-benchmark",
        "conceptIds": [
          "c.benchmark-index"
        ],
        "heading": "The Nifty 50 is the barometer of the Indian stock market",
        "takeaway": "A benchmark index is a basket of stocks whose value tracks the market. The Nifty 50 holds 50 large blue-chip stocks.",
        "blocks": [
          {
            "type": "list",
            "label": "What to know",
            "items": [
              "The basket includes HDFC Bank, SBI, Reliance Industries, TCS, and Infosys. Its value moves as those stocks move.",
              "An index fund lets an investor hold all 50 stocks without managing 50 stocks.",
              "Banking can rise while IT and FMCG struggle, so sectors partly offset each other (Week 5 diversification).",
              "Diversification can extend across companies, sectors, and countries."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The lecture says \"only 15 stocks\" once. The Nifty 50 has 50 stocks."
            ]
          }
        ],
        "background": "The instructor set up hedging a Nifty holding with options and moved the worked example to the next class."
      }
    ]
  },
  "quick": {
    "keyIdeas": [
      "<b>Bond market data scarcity:</b> only 28 of 268 bonds traded today. A model prices the 240 silent bonds.",
      "<b>Cross-sectional data</b> is many bonds on one date. Time series data is one bond on many dates. Panel data is both. The six-step data cleaning checklist includes handling missing values.",
      "<b>Matrix pricing</b> uses comparable bonds. Fitting a yield curve to price silent bonds reads each yield at its maturity. Flag every estimate and give its <b>confidence band</b>.",
      "<b>Principal component analysis</b> (PCA) finds three movements. They are the level movement of the yield curve (about 70%), the slope movement of the yield curve (about 20%), and curvature (about 7%).",
      "<b>Maximum likelihood estimation</b> (MLE) picks the settings that make the data most probable. 7 heads in 10 flips gives p = 0.7.",
      "A <b>credit rating</b> is an agency's grade of default risk. A credit rating is a photograph, and a daily model is the live video. Classification with logistic regression gives a probability of default, not a verdict. A rating migration matrix gives one-year moves.",
      "The <b>confusion matrix</b> counts mistakes. Beware the accuracy trap for rare events. The classification threshold sets false alarms versus missed defaults. Model explainability gives checkable reasons.",
      "Two rules for drawing option payoff diagrams: stand on expiry, and put the kink at the strike. Option lot size = notional value / spot. Traders <b>square off</b> and do not exercise."
    ],
    "formulas": [
      {
        "label": "Logistic regression",
        "latex": "P(\\text{default}) = \\frac{1}{1 + e^{-z}}, \\quad z = b_0 + b_1 x_1 + \\cdots + b_k x_k"
      },
      {
        "label": "Accuracy",
        "latex": "\\text{Accuracy} = \\frac{\\text{correct safe} + \\text{caught defaults}}{\\text{total bonds}}"
      },
      {
        "label": "Interest coverage ratio",
        "latex": "\\text{ICR} = \\frac{\\text{Profit}}{\\text{Interest expense}}"
      },
      {
        "label": "Confidence band",
        "latex": "\\hat{y}(\\tau) \\pm z \\cdot SE(\\tau)"
      },
      {
        "label": "Maximum likelihood",
        "latex": "\\hat{\\theta} = \\arg\\max_{\\theta} L(\\theta \\mid \\text{data}), \\qquad L(p) = 120\\, p^7 (1-p)^3"
      },
      {
        "label": "Lot size and option cash flows",
        "latex": "\\text{Lot} = \\frac{\\text{Notional}}{S}, \\quad \\text{Inflow} = \\max(S - K, 0) \\times \\text{Lot} \\times \\text{Lots}"
      }
    ],
    "traps": [
      "A missing price is not zero.",
      "High accuracy on rare defaults proves nothing. Count the missed defaults.",
      "Duration covers only level moves.",
      "Never write a negative intrinsic value. Multiply per-share amounts by the lot size.",
      "Near expiry, a call squares off at about its intrinsic value (Rs 25 for ABC). Rs 15 is the net profit."
    ],
    "recall": [
      {
        "q": "940 correct safe, 13 caught, 42 false alarms, 5 missed. Find the accuracy and the defaults caught.",
        "a": "Accuracy = 953 / 1,000 = 95.3%. Caught 13 / 18 = 72.2%."
      },
      {
        "q": "A repo cut lowers short yields 0.5 point. 30-year yields hardly move. Which movement is this?",
        "a": "Mainly slope: the curve steepens. Duration alone does not hedge it."
      },
      {
        "q": "With z = 3 - 2 × ICR, what is the PD at an ICR of 1.0?",
        "a": "z = 1. PD = 1 / (1 + e^-1) = 73.1%."
      },
      {
        "q": "Notional Rs 3 lakh, spot Rs 150, ABC call K 150 at Rs 10. Find the lot, the outflow and the profit at 175.",
        "a": "Lot 2,000. Outflow Rs 20,000. Profit (25 - 10) × 2,000 = Rs 30,000."
      },
      {
        "q": "What do bands of 7.88% to 7.92% (5-year) and 8.4% to 9.6% (15-year) tell the committee?",
        "a": "Widths 0.04 and 1.2 points. Treat the 15-year valuation with caution."
      }
    ]
  },
  "chains": [
    {
      "id": "w12-level-rises",
      "title": "If the level of the yield curve rises",
      "topic": "Bonds",
      "steps": [
        {
          "id": "c.yield-curve-level",
          "label": "Level of the yield curve",
          "dir": "up"
        },
        {
          "id": "c.yield-curve",
          "label": "Yield at every maturity",
          "dir": "up",
          "why": "Week 8: a level move is the parallel shift. All maturities move by about the same amount."
        },
        {
          "id": "c.price-yield-relationship",
          "label": "Price of every bond in the fund",
          "dir": "down",
          "why": "Week 7: bond prices and yields move in opposite directions."
        },
        {
          "id": "c.modified-duration",
          "label": "Fund value",
          "dir": "down",
          "via": "\\%\\Delta P \\approx -D_{Mod} \\times \\Delta y",
          "why": "Week 8: duration measures the size of the fall for a level move."
        }
      ],
      "holds": "No issuer defaults and no coupon is missed. The slope and the curvature stay the same.",
      "trap": "Arvind's Rs 300 crore loss is interest rate risk, not default risk. Duration covers the level move only, about 70% of normal days.",
      "exam": {
        "kind": "numerical",
        "q": "Arvind's bond fund is worth Rs 10,000 crore. Assume a modified duration of 3 (illustrative). Find the rise in level that explains a close of Rs 9,700 crore. Then find the fund value after a level rise of 0.5 percentage point from Rs 10,000 crore.",
        "a": "The loss is 300 / 10,000 = 3%. \\(\\Delta y\\) = 3% / 3 = 1 percentage point. For 0.5 point: \\(\\%\\Delta P\\) = -3 × 0.5% = -1.5%. New value = 10,000 × 0.985 = Rs 9,850 crore."
      }
    },
    {
      "id": "w12-repo-cut-steepens",
      "title": "If the RBI cuts the repo rate and long yields stay the same",
      "topic": "Bonds",
      "steps": [
        {
          "id": "c.ex-repo-cut-slope",
          "label": "Short-end yields",
          "dir": "down"
        },
        {
          "id": "c.yield-curve-slope",
          "label": "Slope of the yield curve",
          "dir": "up",
          "why": "The short end falls and the long end stays, so the curve gets steeper."
        },
        {
          "id": "c.price-yield-relationship",
          "label": "Price of short-maturity bonds",
          "dir": "up",
          "why": "Week 7: their yields fall, so their prices rise. Long bond prices hardly move."
        },
        {
          "id": "c.portfolio-duration",
          "label": "Protection from a duration match",
          "dir": "down",
          "via": "\\%\\Delta P \\approx -D_{Mod} \\times \\Delta y",
          "why": "Week 8: a duration match assumes that every yield moves by the same amount. Here the two ends move differently."
        }
      ],
      "holds": "The long end of the curve stays about the same.",
      "trap": "Do not call every rate change a parallel shift. A policy rate cut moves the short end most.",
      "exam": {
        "kind": "numerical",
        "q": "A portfolio is long Rs 100 crore of 10-year bonds (modified duration 7) and short Rs 350 crore of 2-year bonds (modified duration 2). After the repo cut, the 2-year yield falls 0.30 point and the 10-year yield falls 0.05 point. Find the result. Is the portfolio duration-hedged?",
        "a": "Rupee duration: 100 × 7 = 700 long and 350 × 2 = 700 short, so a parallel move gives zero. Long side gains 100 × 7 × 0.05% = Rs 0.35 crore. Short side loses 350 × 2 × 0.30% = Rs 2.10 crore. Net loss = Rs 1.75 crore. The duration hedge does not cover a slope move."
      }
    },
    {
      "id": "w12-coverage-falls",
      "title": "If a borrower's interest coverage ratio falls",
      "topic": "Bonds",
      "steps": [
        {
          "id": "c.interest-coverage-ratio",
          "label": "Interest coverage ratio",
          "dir": "down",
          "via": "\\text{ICR} = \\frac{\\text{Profit}}{\\text{Interest expense}}"
        },
        {
          "id": "c.logistic-regression",
          "label": "Score \\(z\\)",
          "dir": "up",
          "via": "z = b_0 + b_1 x_1 + \\cdots + b_k x_k",
          "why": "The weight on ICR is negative, so a lower ICR raises the score."
        },
        {
          "id": "c.probability-of-default",
          "label": "Probability of default (PD)",
          "dir": "up",
          "via": "PD = \\frac{1}{1 + e^{-z}}",
          "why": "The S-curve keeps PD between 0 and 1. It is steepest near 50%."
        },
        {
          "id": "c.credit-spread",
          "label": "Credit spread",
          "dir": "up",
          "why": "Week 8: a higher PD calls for a wider credit spread."
        },
        {
          "id": "c.price-yield-relationship",
          "label": "Bond price",
          "dir": "down",
          "why": "Week 7: the higher yield lowers the price."
        }
      ],
      "holds": "The other inputs and the model weights stay the same.",
      "trap": "PD is a probability, not a verdict. Say an 8% probability of default in the next 12 months, not that the borrower will default.",
      "exam": {
        "kind": "numerical",
        "q": "A default model has \\(z = 3 - 2 \\times \\text{ICR}\\). A borrower's ICR falls from 3.0 to 1.0. Find the PD before and after.",
        "a": "ICR 3.0: \\(z\\) = 3 - 6 = -3. PD = 1 / (1 + \\(e^{3}\\)) = 1 / 21.09 = 4.7%. ICR 1.0: \\(z\\) = 3 - 2 = 1. PD = 1 / (1 + \\(e^{-1}\\)) = 1 / 1.3679 = 73.1%. The PD rises about 15 times."
      }
    },
    {
      "id": "w12-downgrade",
      "title": "If a bond's credit rating is cut",
      "topic": "Bonds",
      "steps": [
        {
          "id": "c.credit-rating",
          "label": "Credit rating",
          "dir": "down"
        },
        {
          "id": "c.credit-spread",
          "label": "Credit spread",
          "dir": "up",
          "via": "\\text{Spread} = YTM_{\\text{corporate}} - YTM_{\\text{G-Sec}}",
          "why": "Week 8: a downgrade raises the required risk premium."
        },
        {
          "id": "c.matrix-pricing",
          "label": "Yield of the comparable bonds",
          "dir": "up",
          "why": "Rating is a feature of matrix pricing. The bond now sits with weaker comparable bonds."
        },
        {
          "id": "c.bond-price",
          "label": "Bond price",
          "dir": "down",
          "via": "P_0 = \\sum_{t=1}^{n} \\frac{C}{(1+r)^t} + \\frac{M}{(1+r)^n}",
          "why": "Week 7: a higher yield lowers the present value of every cash flow."
        }
      ],
      "holds": "The coupon, the face value, and the maturity stay the same. Government yields stay the same.",
      "trap": "A rating is a photograph. The price can fall long before the agency cuts the rating, as with IL&FS.",
      "exam": {
        "kind": "numerical",
        "q": "A silent 5-year bond pays an 8% annual coupon on Rs 100. Comparable AA bonds yield 7.90%. After a downgrade, the comparable yield is 8.40%. Find the price before and after.",
        "a": "Before: 8/1.079 + 8/1.079² + 8/1.079³ + 8/1.079⁴ + 108/1.079⁵ = Rs 100.40. After: the same cash flows at 8.40% give Rs 98.42. The price falls by Rs 1.98 and is now below face value, because the coupon is below the yield."
      }
    },
    {
      "id": "w12-lower-threshold",
      "title": "If you lower the default classification threshold",
      "topic": "Models and data",
      "steps": [
        {
          "id": "c.classification-threshold",
          "label": "PD threshold",
          "dir": "down"
        },
        {
          "id": "c.confusion-matrix",
          "label": "Bonds flagged risky",
          "dir": "up",
          "why": "More bonds have a PD above the lower cut-off."
        },
        {
          "id": "c.false-alarm-vs-missed-default",
          "label": "Missed defaults",
          "dir": "down",
          "why": "More of the real defaulters are now flagged."
        },
        {
          "id": "c.false-alarm-vs-missed-default",
          "label": "False alarms",
          "dir": "up",
          "why": "More safe bonds are flagged too. Each false alarm gives up some yield."
        },
        {
          "id": "c.accuracy-trap",
          "label": "Overall accuracy",
          "dir": "mixed",
          "via": "\\text{Accuracy} = \\frac{\\text{correct safe} + \\text{caught defaults}}{\\text{total bonds}}",
          "why": "Accuracy can fall while the total cost of mistakes also falls. It depends on how many false alarms each caught default costs."
        }
      ],
      "holds": "The model, its PD values, and the 1.8% base default rate stay the same.",
      "trap": "Do not choose the threshold by accuracy. A missed default can cost much of the principal. A false alarm costs only some yield.",
      "exam": {
        "kind": "numerical",
        "q": "1,000 bonds, 18 defaults. At a 20% threshold the model gives 11 false alarms and 11 missed defaults. At 10% it gives 42 false alarms and 5 missed defaults. A missed default costs 20 times a false alarm. Compare accuracy and cost.",
        "a": "20%: caught = 7. Accuracy = (971 + 7) / 1,000 = 97.8%. Cost = 11 + 11 × 20 = 231 units. 10%: caught = 13. Accuracy = (940 + 13) / 1,000 = 95.3%. Cost = 42 + 5 × 20 = 142 units. The lower threshold has lower accuracy but a much lower cost, so the fund prefers 10%."
      }
    },
    {
      "id": "w12-fewer-trades",
      "title": "If fewer comparable bonds trade near a silent bond",
      "topic": "Bonds",
      "steps": [
        {
          "id": "c.yield-curve-fitting",
          "label": "Traded yields near the bond's maturity",
          "dir": "down"
        },
        {
          "id": "c.standard-error",
          "label": "Standard error of the modelled yield",
          "dir": "up",
          "why": "Week 11: less data near the point gives a noisier estimate."
        },
        {
          "id": "c.confidence-band",
          "label": "Width of the confidence band",
          "dir": "up",
          "via": "\\hat{y}(\\tau) \\pm z \\cdot SE(\\tau)"
        },
        {
          "id": "c.modelled-price-flag",
          "label": "Caution needed on the valuation",
          "dir": "up",
          "why": "The risk committee treats a wide-band, flagged price with care."
        }
      ],
      "holds": "The fitted curve and the method stay the same.",
      "trap": "A wide band is not a weakness to hide. It can be the most useful number in the report.",
      "exam": {
        "kind": "numerical",
        "q": "Use \\(z\\) = 2. A busy 5-year top-rated bond has a modelled yield of 7.90% with \\(SE\\) = 0.01 point. A thinly traded 15-year small-issuer bond has 9.0% with \\(SE\\) = 0.30 point. Find each band and compare the widths.",
        "a": "5-year: 7.90% ± 0.02, from 7.88% to 7.92%, width 0.04 point. 15-year: 9.0% ± 0.60, from 8.4% to 9.6%, width 1.2 points. The second band is 1.2 / 0.04 = 30 times wider."
      }
    }
  ]
};
