// Week 12 notes. Author: Group E note worker. Sources: week-12/transcripts.md, lecture.txt, l39-l40 lesson HTML, reading.html, reference.html.
window.FIN_NOTES = window.FIN_NOTES || { weeks: {} };
window.FIN_NOTES.weeks["week-12"] = {
  week: 12,
  title: "Data Science and Financial Modelling Applications and Cases (Bond)",
  module: "Data science and financial modelling",
  overview: "What is a bond worth when nobody traded it today? This week cleans thin bond data and prices silent bonds from a fitted yield curve. It explains the curve with three movements and predicts default with logistic regression. The live class finishes options: payoff diagram rules, lot size, and squaring off.",
  bigIdea: "In equities the machine helps us choose. In bonds the machine helps us see: it fills in missing prices, says how sure it is, and watches every borrower every day.",
  detailed: {
    sections: [
      {
        id: "w12-silent-bonds",
        conceptIds: ["c.bond-data-scarcity", "c.ex-arvind-300-crore-bond-fund"],
        heading: "Three hundred crore, and nobody rang a bell",
        body: {
          what: [
            "Arvind runs a Rs 10,000 crore bond fund. At 9 a.m. it is worth Rs 10,000 crore. By 3:30 p.m. it is worth Rs 9,700 crore.",
            "Nobody defaulted and no coupon was missed. Only the market interest rate changed.",
            "<b>Bond market data scarcity:</b> tonight Arvind must value 268 bonds, but only 28 traded today. The other 240 are <b>silent bonds</b>."
          ],
          why: "Every Week 7 and Week 8 tool (bond price, yield to maturity, duration, immunisation) needs one input: a current, trustworthy yield. Most of Arvind's bonds do not have one tonight.",
          how: [
            "Equity problem: too much information. 50 stocks can give about 3,50,000 prices in one day.",
            "Bond problem: too little information. Most bonds give no price at all.",
            "The machine's new job: fill in each missing price and say how confident it is in each estimate.",
            "Without machines, two analysts check the 240 silent bonds by hand. For small holdings they carry yesterday's price forward. Credit reviews happen once or twice a year."
          ]
        },
        table: {
          headers: ["Same trading day", "Equity market", "Bond market"],
          rows: [
            ["Securities", "50 stocks", "268 bonds"],
            ["Prices produced", "About 3,50,000", "28 bonds traded, 240 silent"],
            ["Problem", "Too much information", "Too little information"],
            ["Job of the machine (Week 11 and Week 12)", "Help us choose", "Help us see"]
          ]
        },
        visual: {
          widget: "table",
          title: "Week 12 gives Week 7 and Week 8 bond tools the inputs that silent markets do not supply",
          caption: "Bridge from earlier weeks. Week 11 regression and Bayes power both the silent-bond prices and the default model.",
          conceptIds: ["c.bond-data-scarcity", "c.yield-curve-fitting", "c.pca", "c.probability-of-default"],
          alt: "Week 7 and Week 8 bond price, YTM and comparable bonds lead to silent-bond pricing. Week 8 yield curve and duration lead to level, slope and curvature. Week 7 and Week 8 default risk and credit spread lead to probability of default.",
          headers: ["Earlier-week tool", "Week 12 upgrade"],
          rows: [
            ["Weeks 7 and 8: price, YTM, comparable bonds", "Price silent bonds"],
            ["Week 8: yield curve, duration", "Level, slope, curvature"],
            ["Weeks 7 and 8: default risk, spread", "Probability of default"]
          ]
        },
        pitfalls: [
          "The Rs 300 crore loss is interest rate risk, not default risk. Rates rose, so bond prices fell (Week 7 inverse price-yield relationship).",
          "The video says that Rahul's Week 8 bond shows Rs 96.37 one month after purchase, when new bonds yield 9%. Neither the Week 8 nor the Week 12 video explains this value.",
          "At a 9% yield, a full 5-year 8% annual-coupon bond prices at Rs 96.11. One month later, the price without accrued interest is about Rs 96.14. Rs 96.37 matches a yield near 8.94%. Use the method, not the video value."
        ],
        connectsNote: "This section reuses the Week 7 price-yield link and Week 8 duration and immunisation. Each of these tools needs data that bond markets rarely give."
      },
      {
        id: "w12-data-shapes",
        conceptIds: ["c.cross-sectional-data", "c.time-series-data", "c.panel-data", "c.financial-data-sources", "c.data-collection-methods"],
        heading: "The three shapes of data, and where data comes from",
        body: {
          what: [
            "<b>Cross-sectional data:</b> many items at one point in time. One photograph of the whole market.",
            "<b>Time series data:</b> one item across many dates. The life story of one bond.",
            "<b>Panel data:</b> many items across many dates. The richest shape, and the hardest to collect."
          ],
          why: "The question decides the shape. A wrong shape is one of the most common beginner mistakes. Finding, cleaning and preparing data takes about four-fifths of project time.",
          how: [
            "Picture a grid: rows are bonds, columns are dates. Cross-section is one column. Time series is one row. Panel is the full grid.",
            "Four sources: exchange and depository files (NSE, BSE), regulator and central bank websites (RBI), rating agency publications (Crisil, ICRA, CARE Ratings), and data vendors.",
            "Rating agency default records give the known outcomes (labels) that train a default model.",
            "Three collection methods, simple to advanced: manual CSV download, application programming interface (API), and web scraping.",
            "Web scraping must respect the website's terms of use. Thousands of automated requests put an unfair load on a public site."
          ]
        },
        table: {
          headers: ["Shape", "Items and dates", "Bond example", "Question it answers"],
          rows: [
            ["Cross-sectional", "Many items, one date", "268 bonds tonight", "What is each bond worth now?"],
            ["Time series", "One item, many dates", "Weekly yield of one bond for 5 years", "What is the trend? Where can rates go?"],
            ["Panel", "Many items, many dates", "200 bonds every month for 10 years", "Which borrowers defaulted, and what warning signs came first?"]
          ]
        },
        pitfalls: [
          "Arvind's valuation tonight needs cross-sectional data. A default model needs panel data, because it compares borrowers that defaulted with borrowers that did not.",
          "A one-time download can be a manual CSV. A daily job needs an API."
        ]
      },
      {
        id: "w12-cleaning",
        conceptIds: ["c.data-cleaning-checklist", "c.missing-value-handling", "c.ex-500-bond-cleaning", "c.cleaning-is-modelling"],
        heading: "Why data arrives dirty, and how to clean it",
        body: {
          what: "Raw bond data can show one bond twice, in capitals and in lowercase. It has prices shown as \"not available\", three date formats, and a blank last row. The <b>six-step data cleaning checklist</b> fixes these problems.",
          why: "A clean file has one row per bond, one format in each column, and every estimated value marked. Then nobody takes an estimate for a real market price.",
          how: [
            "Fix identifiers: write each international securities identification number (ISIN) the same way everywhere.",
            "Fix units: choose rupees or paise, percent or basis points. A yield of 7.9% and 790 basis points are the same value.",
            "Standardise dates into one format.",
            "Remove duplicate records.",
            "<b>Handling missing values:</b> never type a guess into the cell. A missing price is not zero.",
            "Check reasonableness with finance knowledge: a corporate bond yield of 45% is much more likely an error than an opportunity."
          ]
        },
        visual: {
          widget: "mermaid",
          title: "Six checks turn a dirty download into one honest row per bond",
          caption: "The six-step checklist in order. Step 5 is where beginners cause the most damage.",
          conceptIds: ["c.data-cleaning-checklist", "c.missing-value-handling"],
          alt: "A flow of six steps: fix identifiers, fix units, standardise dates, remove duplicates, handle missing values, and check reasonableness. The output is a clean file with one row per bond and estimates flagged.",
          code: "flowchart TD\n  S1[\"1. Fix identifiers (ISIN)\"] --> S2[\"2. Fix units\"]\n  S2 --> S3[\"3. Standardise dates\"]\n  S3 --> S4[\"4. Remove duplicates\"]\n  S4 --> S5[\"5. Handle missing values\"]\n  S5 --> S6[\"6. Reasonableness check\"]\n  S6 --> OUT[\"Clean file: one row per bond, estimates flagged\"]\n  class S1,S2,S3,S4,S6 ctx\n  class S5 risk\n  class OUT safe"
        },
        table: {
          headers: ["Problem in a 500-bond file", "Cleaning step that finds it"],
          rows: [
            ["12 bonds with a price of zero", "Handle missing or invalid values"],
            ["3 bonds with yields above 60%", "Reasonableness check"],
            ["One ISIN appears twice", "Fix identifiers and remove duplicates"],
            ["Same ISIN at 101.2 and at 1012", "Fix identifiers and fix units"]
          ]
        },
        example: {
          title: "Three honest ways to handle a missing price",
          given: "A bond shows \"not available\" for today's price.",
          steps: [
            "Option 1: drop the row and disclose that you dropped it.",
            "Option 2: carry the last observed price forward and label it.",
            "Option 3: estimate the price with a model and flag it as an estimate."
          ],
          result: "Each option is honest because the reader can see what you did. Option 3 is the topic of the next sections."
        },
        pitfalls: [
          "Zeros in place of blank prices make the portfolio value collapse on paper and teach the model false relationships.",
          "<b>Data cleaning is part of modelling.</b> Every cleaning decision teaches the model what the world looks like. Two analysts with the same file and the same algorithm can build different models.",
          "Do not delete every unusual row. Distressed bonds look unusual, and a credit model needs them most. Delete them and the model learns that trouble never happens.",
          "Professional teams document their cleaning rules and review them like the model itself."
        ]
      },
      {
        id: "w12-covenants",
        conceptIds: ["c.bond-covenant"],
        heading: "Covenants: bond data hidden in documents",
        body: {
          what: "A <b>bond covenant</b> is a promise from the borrower to the lender, written in the bond documents.",
          why: "A covenant breach gives the lender extra rights and can signal that distress is near. The documents run to hundreds of pages, and many were never read again after purchase.",
          how: [
            "Examples: keep debt below three times profits, do not sell the main factory, cap dividends at a set level.",
            "A language model extracts every covenant from thousands of offer documents into a table.",
            "Each quarter it compares each covenant with the latest financial statements. It can warn that a company is three months from a breach.",
            "It also spots rating-agency wording that changes from \"stable\" to \"under pressure\"."
          ]
        },
        pitfalls: ["Much bond information is unstructured text, not a table. Week 11 called this unstructured data."]
      },
      {
        id: "w12-matrix-pricing",
        conceptIds: ["c.matrix-pricing", "c.imputation"],
        heading: "Pricing a silent bond from comparable bonds",
        body: {
          what: [
            "<b>Matrix pricing</b> values a bond that did not trade from the yields of comparable bonds: similar maturity, credit rating and industry.",
            "<b>Imputation</b> estimates a missing value from patterns in the values that are available. Matrix pricing is imputation."
          ],
          why: "An experienced dealer already does this. A machine does the same thing for 240 bonds at once.",
          how: [
            "Dealer view: find bonds that look like the silent bond and use their traded yields.",
            "Machine view: the features (maturity, rating, industry, issue size, coupon) go in. The estimated yield comes out.",
            "Turn the estimated yield into a price with the Week 7 bond price formula."
          ]
        },
        example: {
          title: "A 5-year AA power company bond that did not trade",
          given: "Three comparable 5-year AA bonds traded at 7.85%, 7.90% and 7.95% (illustrative values inside the source's range of 7.85% to 7.95%). The silent bond pays an 8% annual coupon on Rs 100 (illustrative).",
          steps: [
            "Estimated yield = (7.85 + 7.90 + 7.95) / 3 = 7.90%.",
            "Price = 8/1.079 + 8/1.079^2 + 8/1.079^3 + 8/1.079^4 + 108/1.079^5.",
            "Price = Rs 100.40."
          ],
          result: "Estimated yield about 7.90%, price about Rs 100.40. Flag it as a modelled price."
        },
        pitfalls: [
          "Matrix pricing is the Week 8 comparable-bond idea: similar risk and maturity should give a similar yield, or arbitrage appears.",
          "The coupon is above the yield (8% against 7.90%), so the price is above face value. This matches the Week 7 rule."
        ],
        connectsNote: "Week 8 priced identical-risk bonds by no-arbitrage. Matrix pricing applies that logic to bonds with no trade today."
      },
      {
        id: "w12-curve-fitting",
        conceptIds: ["c.yield-curve-fitting", "c.bootstrapping", "c.nelson-siegel"],
        heading: "Fitting a yield curve to price silent bonds",
        body: {
          what: "A model fits a smooth curve through the yields of the bonds that traded, against maturity. Then it reads the yield of each silent bond off the curve at that bond's maturity.",
          why: "Bonds of similar credit quality sit along one yield curve (Week 8). A few real trades can thus price many bonds that did not trade.",
          how: [
            "Plot each traded bond: maturity on x (a few months to 30 years), yield on y.",
            "Fit a smooth curve through the points. This is regression with a curve, not a straight line, because real yield curves bend.",
            "Read the yield of each silent bond at its own maturity.",
            "<b>Bootstrapping</b> builds the curve step by step, from the shortest maturity outward.",
            "<b>Nelson-Siegel</b> is a curve formula with few parameters that still fits the usual shapes. Its parameters map to level, slope and curvature."
          ]
        },
        formula: [
          { label: "Nelson-Siegel (reference only)", latex: "y(\\tau) = \\beta_0 + \\beta_1 \\left[\\frac{1 - e^{-\\tau/\\lambda}}{\\tau/\\lambda}\\right] + \\beta_2 \\left[\\frac{1 - e^{-\\tau/\\lambda}}{\\tau/\\lambda} - e^{-\\tau/\\lambda}\\right]", where: ["\\(\\beta_0\\): level", "\\(\\beta_1\\): slope", "\\(\\beta_2\\): curvature", "\\(\\lambda\\): decay", "\\(\\tau\\): years to maturity"] }
        ],
        visual: {
          widget: "line",
          title: "Eight trades out to 10 years are enough to read a 15-year yield off the fitted curve",
          caption: "Illustrative numbers: a Nelson-Siegel curve fitted to 8 traded bonds. The silent 15-year bond reads 7.87% from the curve.",
          conceptIds: ["c.yield-curve-fitting", "c.nelson-siegel", "c.imputation"],
          alt: "Eight grey traded yields from 6.56% at 3 months to 7.78% at 10 years sit close to a blue fitted curve. The curve continues to 7.93% at 30 years. An orange point marks the silent 15-year bond at 7.87%, where no bond traded.",
          params: {
            x: [0.25, 0.5, 1, 2, 3, 5, 7, 10, 15, 20, 30],
            series: [
              { label: "Fitted curve", values: [6.53, 6.65, 6.85, 7.15, 7.35, 7.58, 7.70, 7.80, 7.87, 7.90, 7.93], role: "return" },
              { label: "Traded today", values: [6.56, 6.63, 6.87, 7.12, 7.37, 7.56, 7.73, 7.78, null, null, null], role: "context" },
              { label: "Silent 15-year bond", values: [null, null, null, null, null, null, null, null, 7.87, null, null], role: "risk" }
            ],
            xLabel: "Years to maturity",
            yLabel: "Yield (%)",
            yFormat: "pct",
            digits: 2,
            emphasis: 0
          }
        },
        example: {
          title: "A 15-year bond that did not trade all week",
          given: "8 bonds traded today, with maturities from 3 months to 10 years.",
          steps: [
            "Fit the curve through the 8 traded yields.",
            "Go to 15 years on the x axis.",
            "Read the curve: 7.87%."
          ],
          result: "Modelled yield 7.87%. No trade exists beyond 10 years, so the confidence band at 15 years is wider than at 5 years."
        },
        pitfalls: [
          "Students need the purpose of bootstrapping and Nelson-Siegel, not their mathematics.",
          "Week 11's linear regression drew a straight line through points. Curve fitting uses the same idea with a line that can bend."
        ]
      },
      {
        id: "w12-flag-band",
        conceptIds: ["c.confidence-band", "c.modelled-price-flag"],
        heading: "Two professional rules: flag every estimate, publish a confidence band",
        body: {
          what: [
            "<b>Flagging modelled prices:</b> a price from a model is not a price from a trade. The flag stays with the number through the whole valuation.",
            "<b>Confidence band:</b> a range around an estimate that shows how sure the model is."
          ],
          why: "A report that hides the difference between observed and modelled prices misleads. A wide band tells the risk committee which valuations to treat with caution.",
          how: [
            "Many recent comparable trades near the bond: narrow band.",
            "Few or no trades near the bond (long maturity, small issuer): wide band.",
            "The band is the estimate plus and minus a multiple of its standard error (Week 11)."
          ]
        },
        formula: [
          { label: "Confidence band", latex: "\\hat{y}(\\tau) \\pm z \\cdot SE(\\tau)", where: ["\\(\\hat{y}(\\tau)\\): modelled yield at maturity \\(\\tau\\)", "\\(SE(\\tau)\\): standard error of the estimate", "\\(z\\): multiplier for the confidence level"] }
        ],
        visual: {
          widget: "bar",
          title: "A thinly traded 15-year bond carries a band 30 times wider than a busy 5-year bond",
          caption: "The two bands from the video: 7.88% to 7.92% and 8.4% to 9.6%.",
          conceptIds: ["c.confidence-band"],
          alt: "Bar chart of band width. The 5-year top-rated bond has a band 0.04 percentage points wide. The 15-year bond of a small issuer has a band 1.20 percentage points wide.",
          params: {
            categories: ["5-year top-rated bond, many trades", "15-year bond, small rarely traded issuer"],
            values: [0.04, 1.2],
            role: "risk",
            highlight: "15-year bond, small rarely traded issuer",
            format: "num",
            digits: 2,
            xLabel: "Width of the confidence band (percentage points)"
          }
        },
        example: {
          title: "Narrow band against wide band",
          steps: [
            "5-year top-rated bond: 7.92% - 7.88% = 0.04 percentage points.",
            "15-year small-issuer bond: 9.6% - 8.4% = 1.2 percentage points.",
            "1.2 / 0.04 = 30."
          ],
          result: "The wide band is not a weakness to hide. It can be the most useful number in the report."
        },
        pitfalls: ["Do not publish one confident column of numbers. Mark each value as observed or modelled, and give its band."]
      },
      {
        id: "w12-pca",
        conceptIds: ["c.pca", "c.pca-uses-bond-risk"],
        heading: "Principal component analysis (PCA): a few drivers behind many yields",
        body: {
          what: "<b>Principal component analysis (PCA)</b> reduces many variables that move together to a few underlying drivers. It is unsupervised learning: nobody gives the machine the answers.",
          why: "Arvind tracks 15 maturities, from 3 months to 30 years. The 15 yields do not move independently, so a stress test that moves each one alone makes no sense.",
          how: [
            "Collect some years of daily changes in the yield curve.",
            "Ask the machine for the hidden structure. It finds three movements: level, slope and curvature.",
            "Clustering (Week 11) groups similar assets. PCA reduces related variables to common drivers.",
            "Risk report: describe the portfolio in three sentences, not 15 sensitivities.",
            "Stress test: move the curve in combinations of level, slope and curvature, as it moved in the past.",
            "Hedge: duration protects mainly against level moves. PCA shows the slope and curvature exposure that duration misses."
          ]
        },
        visual: {
          widget: "bar",
          title: "Level alone explains about 70% of yield curve moves, and three movements explain about 97%",
          caption: "Approximate shares of historical yield curve movement from the video. The remainder is what three movements leave out.",
          conceptIds: ["c.pca", "c.yield-curve-level", "c.yield-curve-slope", "c.yield-curve-curvature"],
          alt: "Horizontal bars: level 70%, slope 20%, curvature 7%, everything else about 3%. Level is the highlight.",
          params: {
            categories: ["Level", "Slope", "Curvature", "Everything else"],
            values: [70, 20, 7, 3],
            role: "return",
            highlight: "Level",
            format: "pct",
            digits: 0,
            xLabel: "Share of yield curve movement explained (%)"
          }
        },
        example: {
          title: "A PCA risk report for an investment committee",
          steps: [
            "If the level rises 1 percentage point, the portfolio loses Rs 40 crore.",
            "If the curve steepens, the portfolio gains Rs 12 crore.",
            "Curvature changes affect the portfolio only a little."
          ],
          result: "Three clear statements that a committee can discuss, in place of 15 separate sensitivities."
        },
        pitfalls: [
          "PCA does not name the components. People attach the labels level, slope and curvature afterwards. Other datasets can give components with no clear meaning.",
          "A duration-matched portfolio (Week 8 immunisation) can still lose money if the curve steepens or flattens.",
          "70% + 20% + 7% = 97%. Three movements explain almost every normal day, not every day."
        ]
      },
      {
        id: "w12-three-movements",
        conceptIds: ["c.yield-curve-level", "c.yield-curve-slope", "c.yield-curve-curvature", "c.ex-repo-cut-slope"],
        heading: "Three movements that explain a whole market",
        body: {
          what: [
            "<b>Level movement:</b> yields at all maturities rise or fall together. The shape stays about the same. This is the Week 8 <b>parallel shift</b>. About 70%.",
            "<b>Slope movement:</b> short and long yields move differently, so the curve gets steeper (steepening) or flatter (flattening). About 20%.",
            "<b>Curvature movement:</b> the middle of the curve bulges up or sags down against the two ends. About 7%."
          ],
          why: "Combined in the right amounts, the three movements reproduce almost any normal day in the bond market. A manager watches three drivers, not 15 rates.",
          how: [
            "Start from today's curve.",
            "Level: add the same change at every maturity.",
            "Slope: change the short end and the long end by different amounts.",
            "Curvature: change the middle maturities and keep the two ends about fixed."
          ]
        },
        visual: {
          widget: "line",
          title: "Level moves every maturity, slope tilts the curve, curvature bends only the middle",
          caption: "Illustrative change in yield at each maturity for one example of each movement. Zero is today's curve.",
          conceptIds: ["c.yield-curve-level", "c.yield-curve-slope", "c.yield-curve-curvature"],
          alt: "Three lines of yield change. Level is flat at +1.00 point everywhere. Slope runs from -0.50 at 3 months to +0.30 at 30 years. Curvature is 0 at the ends and peaks at +0.40 at 5 years.",
          params: {
            x: ["3M", "1Y", "2Y", "5Y", "10Y", "30Y"],
            series: [
              { label: "Level", values: [1, 1, 1, 1, 1, 1], role: "return" },
              { label: "Slope (steeper)", values: [-0.5, -0.4, -0.25, 0, 0.15, 0.3], role: "context" },
              { label: "Curvature (bulge)", values: [0, 0.15, 0.3, 0.4, 0.2, 0.05], role: "context" }
            ],
            xLabel: "Maturity",
            yLabel: "Change in yield (percentage points)",
            yFormat: "num",
            digits: 2,
            emphasis: 0
          }
        },
        example: {
          title: "RBI cuts the repo rate",
          given: "Short-term yields fall 0.5 percentage point. 30-year yields hardly move.",
          steps: [
            "The two ends move by different amounts, so the shape changes. It is not a level movement.",
            "The short end falls and the long end stays, so the curve gets steeper.",
            "The middle does not bulge against both ends, so it is not mainly curvature."
          ],
          result: "Mainly a slope movement (steepening). A duration-only hedge does not cover it, because short and long holdings react differently."
        },
        table: {
          headers: ["Maturity", "Change after the repo cut (illustrative)"],
          rows: [["3 months", "-0.50 point"], ["2 years", "-0.30 point"], ["10 years", "-0.05 point"], ["30 years", "about 0"]]
        },
        pitfalls: [
          "Do not call every rate change a parallel shift. A policy rate cut moves the short end most.",
          "Week 8 duration assumes a parallel shift. That is only the level movement, about 70% of the story."
        ],
        connectsNote: "This section resolves the Week 8 link to \"three movements of the yield curve\". PCA splits the Week 8 yield curve into level, slope and curvature."
      },
      {
        id: "w12-mle",
        conceptIds: ["c.maximum-likelihood", "c.ex-mle-coin-seven-heads"],
        heading: "How a model chooses its numbers: maximum likelihood",
        body: {
          what: "<b>Maximum likelihood estimation (MLE)</b> chooses the model settings that make the observed data most probable, that is, least surprising.",
          why: "Least squares (Week 11) assumes well-behaved, symmetric errors. MLE lets the model state its assumptions. Defaults are rare, thinly traded bonds have larger errors, and extreme moves are more frequent than a bell curve suggests.",
          how: [
            "Ask: if this model were true, how likely is today's data?",
            "Try different settings. Keep the one under which the data is most likely.",
            "Yield curve: choose the level, slope and curvature settings under which today's 8 traded yields are most likely.",
            "A sharp likelihood peak gives a narrow confidence band. A flat peak (nearby values fit almost as well) gives a wide band.",
            "The default model and the rate forecasting models this week also use MLE."
          ]
        },
        formula: [
          { label: "Maximum likelihood estimate", latex: "\\hat{\\theta} = \\arg\\max_{\\theta} \\, L(\\theta \\mid \\text{data})" },
          { label: "Likelihood of 7 heads in 10 flips", latex: "L(p) = \\binom{10}{7} p^7 (1-p)^3 = 120\\, p^7 (1-p)^3" }
        ],
        visual: {
          widget: "line",
          title: "Seven heads in ten flips is most likely when the chance of heads is 0.7",
          caption: "Likelihood of 7 heads in 10 flips for each candidate value of p. The peak is the maximum likelihood estimate.",
          conceptIds: ["c.maximum-likelihood", "c.ex-mle-coin-seven-heads"],
          alt: "A hump-shaped curve over p from 0 to 1. It is near zero at p = 0.2 and 0.117 at p = 0.5. It peaks at 0.267 at p = 0.7, where a label marks the maximum, and falls to 0.057 at p = 0.9.",
          params: {
            x: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
            series: [
              { label: "Likelihood", values: [0, 0.0000, 0.0008, 0.0090, 0.0425, 0.1172, 0.2150, 0.2668, 0.2013, 0.0574, 0], role: "return" },
              { label: "Maximum at p = 0.7", values: [null, null, null, null, null, null, null, 0.2668, null, null, null], role: "return" }
            ],
            xLabel: "Candidate probability of heads, p",
            yLabel: "Likelihood of 7 heads in 10 flips",
            yFormat: "num",
            digits: 3,
            zero: true
          }
        },
        example: {
          title: "A coin gives 7 heads in 10 flips",
          given: "10 flips, 7 heads. Candidate values of p: 0.2, 0.5, 0.7, 0.9.",
          steps: [
            "C(10, 7) = 10 × 9 × 8 / (3 × 2 × 1) = 120.",
            "p = 0.2: 120 × 0.2^7 × 0.8^3 = 0.0008. Extremely unusual.",
            "p = 0.5: 120 × 0.5^10 = 0.1172. Possible, but lucky.",
            "p = 0.7: 120 × 0.7^7 × 0.3^3 = 0.2668. Exactly what we expect.",
            "p = 0.9: 120 × 0.9^7 × 0.1^3 = 0.0574. We expect about 9 heads."
          ],
          result: "The maximum likelihood estimate is p = 0.7. The data is about 2.3 times more likely under 0.7 than under 0.5."
        },
        pitfalls: [
          "Likelihood is not the probability that p = 0.7 is true. It is the probability of the data if p were 0.7.",
          "The video tests the four values in words. The formula gives the same ranking and the same answer."
        ]
      },
      {
        id: "w12-rating-photograph",
        conceptIds: ["c.credit-rating-photograph", "c.credit-rating"],
        heading: "A credit rating is a photograph",
        body: {
          what: [
            "A <b>credit rating</b> is a grade, such as AAA, AA or BBB, that a rating agency gives a borrower. Crisil, ICRA and CARE Ratings are rating agencies.",
            "The agency's analysts study the business and meet management before they assign the rating. AAA is the highest grade.",
            "A downgrade raises the required risk premium. Thus the yield that investors want rises, and the bond price falls.",
            "<b>A credit rating is a photograph:</b> a careful judgement made on one day, then hung on the wall."
          ],
          why: "Ratings change in occasional steps after committee reviews. Companies weaken every day. Losses happen in the gap.",
          how: [
            "March: the largest customer cancels a contract. The AA rating does not change.",
            "June: the promoter pledges shares. The rating does not change.",
            "The company's own bonds trade at distressed yields. The rating still shows AA.",
            "A daily machine measure (the live video) adds to the analysts' rating. It does not replace it."
          ]
        },
        table: {
          headers: ["", "Credit rating", "Machine measure"],
          rows: [["Analogy", "Photograph", "Live video"], ["Updates", "Occasional steps after a committee meets", "Every day"], ["Strength", "Deep professional judgement", "Watches 2,000 or more borrowers"], ["Role", "The anchor", "Early warning between reviews"]]
        },
        visual: {
          widget: "line",
          title: "The rating stays at AA while a daily default measure climbs after March and June",
          caption: "Illustrative numbers. The contract loss in March and the share pledge in June come from the video. The AA line uses the 0.05% one-year default chance of the migration matrix below.",
          conceptIds: ["c.credit-rating-photograph", "c.credit-rating", "c.probability-of-default"],
          alt: "From January to August, the default chance that the AA rating implies stays flat at 0.05%. The daily machine estimate stays near 0.1% until February, jumps after March and June, and reaches 12% in August.",
          params: {
            x: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"],
            series: [
              { label: "Daily machine PD", values: [0.1, 0.1, 1.5, 2.5, 3.5, 7, 9.5, 12], role: "risk" },
              { label: "AA rating", values: [0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05], role: "context" }
            ],
            xLabel: "Month (illustrative year)",
            yLabel: "Probability of default in 12 months (%)",
            yFormat: "pct",
            digits: 2,
            tickDigits: 0,
            zero: true,
            emphasis: 0
          }
        },
        pitfalls: [
          "The point is not that rating analysts are wrong. A periodic judgement gains from a daily measurement.",
          "Week 8's IL&FS default (2018) is the warning: the company held the highest rating until it defaulted."
        ],
        connectsNote: "A credit rating is an agency's periodic grade of Week 7 default risk. A lower grade widens the Week 8 credit spread."
      },
      {
        id: "w12-logistic",
        conceptIds: ["c.classification", "c.logistic-regression", "c.interest-coverage-ratio", "c.default-model-features", "c.probability-of-default"],
        heading: "Predicting default: classification and logistic regression",
        body: {
          what: [
            "<b>Classification</b> predicts a category, not a number: default or no default in the next 12 months. It is supervised learning, and rating agency default records give the labels.",
            "<b>Logistic regression</b> uses an S-shaped curve, so a predicted default probability always stays between 0 and 1.",
            "<b>Probability of default</b> (PD) is the honest output: a probability, not a verdict."
          ],
          why: "A Week 11 straight line does not know where to stop. Extend it and it gives probabilities above 1 or below 0, which are impossible.",
          how: [
            "Compute the score \\(z\\) from the inputs and their weights.",
            "Put \\(z\\) into the logistic function. The output is the PD.",
            "Low interest coverage pushes the PD toward 1. High coverage pushes it toward 0. The curve is steepest near 50%.",
            "Inputs (features): interest coverage, debt to equity, cash against debt due next year, margin trend, yield spread, share price and its volatility, and news tone.",
            "A human analyst can follow about 15 borrowers in this detail. A machine can follow 2,000 or more."
          ]
        },
        formula: [
          { label: "Logistic regression", latex: "P(\\text{default}) = \\frac{1}{1 + e^{-z}}, \\quad z = b_0 + b_1 x_1 + \\cdots + b_k x_k" },
          { label: "Interest coverage ratio", latex: "\\text{ICR} = \\frac{\\text{Profit}}{\\text{Interest expense}}" }
        ],
        visual: {
          widget: "line",
          title: "The logistic curve keeps default probability between 0% and 100%, but a straight line does not",
          caption: "Illustrative model with z = 3 - 2 × ICR. The PD is 50% at an interest coverage ratio of 1.5.",
          conceptIds: ["c.logistic-regression", "c.probability-of-default", "c.interest-coverage-ratio"],
          alt: "The blue S-curve falls from 95.3% at an interest coverage ratio of 0 to 50% at 1.5 and 0.09% at 5. A grey straight line falls from 110% to -40%, outside the possible range.",
          params: {
            x: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5],
            series: [
              { label: "Logistic PD", values: [95.26, 88.08, 73.11, 50.00, 26.89, 11.92, 4.74, 1.80, 0.67, 0.25, 0.09], role: "risk" },
              { label: "Straight line", values: [110, 95, 80, 65, 50, 35, 20, 5, -10, -25, -40], role: "context" }
            ],
            xLabel: "Interest coverage ratio (profit / interest)",
            yLabel: "Probability of default in 12 months (%)",
            yFormat: "pct",
            digits: 1,
            emphasis: 0
          }
        },
        example: {
          title: "PD for two borrowers (illustrative weights)",
          given: "z = 3 - 2 × ICR. Borrower A has ICR 1.0. Borrower B has ICR 3.0.",
          steps: [
            "Borrower A: z = 3 - 2 × 1.0 = 1.",
            "PD = 1 / (1 + e^-1) = 1 / (1 + 0.3679) = 0.731.",
            "Borrower B: z = 3 - 2 × 3.0 = -3.",
            "PD = 1 / (1 + e^3) = 1 / (1 + 20.09) = 0.047."
          ],
          result: "Borrower A: PD 73.1%. Borrower B: PD 4.7%. Both are probabilities, not verdicts."
        },
        pitfalls: [
          "Say \"an 8% probability of default in the next 12 months\", not \"this borrower will default\".",
          "A borrower with an 8% PD is not automatically bad. Price and size its bond for 8% default risk.",
          "Logistic regression is fitted by maximum likelihood, not by least squares."
        ],
        connectsNote: "PD turns Week 7 default risk into a daily number. A higher PD calls for a wider Week 8 credit spread."
      },
      {
        id: "w12-confusion",
        conceptIds: ["c.confusion-matrix"],
        heading: "The confusion matrix: a report card for a classifier",
        body: {
          what: "The <b>confusion matrix</b> counts four outcomes: correct safe calls, caught defaults, false alarms, and missed defaults.",
          why: "One accuracy number hides which mistakes the model makes. The counts show them.",
          how: [
            "Rows: what happened (safe or defaulted).",
            "Columns: what the model said (safe or risky).",
            "Accuracy = correct calls / total bonds.",
            "Also count how many actual defaults the model caught."
          ]
        },
        formula: [
          { label: "Accuracy", latex: "\\text{Accuracy} = \\frac{\\text{correct safe} + \\text{caught defaults}}{\\text{total bonds}}" }
        ],
        visual: {
          widget: "table",
          title: "The model is right on 953 of 1,000 bonds, but it misses 5 of 18 defaults",
          caption: "The video's model on 1,000 bonds. Totals are added for reading.",
          conceptIds: ["c.confusion-matrix", "c.false-alarm-vs-missed-default"],
          alt: "Confusion matrix: 940 safe bonds called safe, 42 false alarms, 5 missed defaults, 13 caught defaults. 18 bonds defaulted in total.",
          headers: ["", "Model said safe", "Model said risky", "Total"],
          rows: [
            ["Safe in fact", "940 (correct)", "42 (false alarms)", "982"],
            ["Defaulted in fact", "5 (missed defaults)", "13 (caught)", "18"],
            ["Total", "945", "55", "1,000"]
          ]
        },
        example: {
          title: "Score the video's model",
          given: "940 correct safe, 13 caught, 42 false alarms, 5 missed. Total 1,000.",
          steps: [
            "Accuracy = (940 + 13) / 1,000 = 953 / 1,000 = 95.3%.",
            "Actual defaults = 13 + 5 = 18.",
            "Defaults caught = 13 / 18 = 72.2%."
          ],
          result: "95.3% accuracy sounds good, but 5 of the 18 defaulters got through."
        },
        pitfalls: ["Despite its name, the confusion matrix is one of the clearest report cards for a classifier."]
      },
      {
        id: "w12-accuracy-trap",
        conceptIds: ["c.accuracy-trap"],
        heading: "The accuracy trap for rare events",
        body: {
          what: "The <b>accuracy trap for rare events</b>: when an event is rare, overall accuracy can mislead.",
          why: "Defaults are rare. If 2% of bonds default, a lazy model that always says \"no default\" is right 98% of the time and catches no defaults.",
          how: [
            "Check the base rate first: what share of cases are defaults?",
            "Compare accuracy with the lazy model that always predicts the common class.",
            "Judge a default model on the defaults it misses, not on accuracy."
          ]
        },
        visual: {
          widget: "bar",
          title: "A lazy model scores 98.2% accuracy and catches zero defaults",
          caption: "Both models on the same 1,000 bonds with 18 defaults. The lazy model always says safe. Accuracy uses all 1,000 bonds. Defaults caught uses the 18 defaults.",
          conceptIds: ["c.accuracy-trap", "c.confusion-matrix"],
          alt: "Bars: video model accuracy 95.3% and defaults caught 72.2%. Lazy model accuracy 98.2% and defaults caught 0%.",
          params: {
            categories: ["Video model: accuracy", "Video model: defaults caught", "Lazy model: accuracy", "Lazy model: defaults caught"],
            values: [95.3, 72.2, 98.2, 0],
            role: "risk",
            highlight: "Lazy model: accuracy",
            format: "pct",
            digits: 1,
            xLabel: "Percent (%)"
          }
        },
        example: {
          title: "The lazy model on the video's 1,000 bonds",
          given: "1,000 bonds, 18 defaults. The lazy model calls every bond safe.",
          steps: [
            "Correct calls = 1,000 - 18 = 982.",
            "Accuracy = 982 / 1,000 = 98.2%.",
            "Defaults caught = 0 / 18 = 0%."
          ],
          result: "The useless model beats the real model on accuracy (98.2% against 95.3%)."
        },
        pitfalls: ["This is the Week 11 Bayes lesson from the crash alarm. With a rare base rate, look at the counts under the headline number."]
      },
      {
        id: "w12-threshold",
        conceptIds: ["c.classification-threshold", "c.false-alarm-vs-missed-default", "c.ex-default-threshold-exercise"],
        heading: "Choosing the threshold: false alarms versus missed defaults",
        body: {
          what: [
            "<b>Classification threshold:</b> the PD cut-off above which a bond counts as too risky.",
            "<b>False alarms versus missed defaults:</b> a false alarm calls a safe bond risky. A missed default calls a defaulter safe."
          ],
          why: "The two mistakes do not cost the same. A false alarm gives up some yield. A missed default can lose much of the principal.",
          how: [
            "Threshold too low: the fund avoids many bonds that would have done well (more false alarms).",
            "Threshold too high: the fund keeps bonds that later default (more missed defaults).",
            "Credit managers often accept more false alarms to miss fewer defaults.",
            "The choice is a professional judgement that comes from years in bond markets."
          ]
        },
        table: {
          headers: ["Action", "Bonds flagged risky", "False alarms", "Missed defaults"],
          rows: [["Loosen the threshold (lower cut-off)", "More", "More", "Fewer"], ["Tighten the threshold (higher cut-off)", "Fewer", "Fewer", "More"]]
        },
        visual: {
          widget: "line",
          title: "A higher threshold cuts false alarms but lets more defaults through",
          caption: "The lesson's interactive classifier on 1,000 bonds with a 1.8% base default rate. At a 10% threshold it gives the video's confusion matrix.",
          conceptIds: ["c.classification-threshold", "c.false-alarm-vs-missed-default"],
          alt: "As the threshold rises from 5% to 30%, false alarms fall from 69 to 3. Missed defaults rise from 3 to 13.",
          params: {
            x: [5, 10, 15, 20, 25, 30],
            series: [
              { label: "Missed defaults", values: [3, 5, 7, 11, 11, 13], role: "risk" },
              { label: "False alarms", values: [69, 42, 19, 11, 8, 3], role: "context" }
            ],
            xLabel: "Classification threshold (PD, %)",
            yLabel: "Number of bonds",
            yFormat: "num",
            digits: 0,
            zero: true,
            emphasis: 0
          }
        },
        example: {
          title: "Loosen or tighten?",
          given: "The model flags 60 bonds as risky, and 9 default. It calls 940 bonds safe, and 4 default. Total 1,000.",
          steps: [
            "False alarms = 60 - 9 = 51.",
            "Missed defaults = 4. Actual defaults = 9 + 4 = 13.",
            "Defaults caught = 9 / 13 = 69.2%.",
            "Loosen the threshold to flag more bonds. Some of the 4 missed defaults get caught, at the cost of more false alarms."
          ],
          result: "Many credit managers loosen the threshold, because a missed default costs far more than a false alarm."
        },
        pitfalls: [
          "The lesson's interactive classifier starts at a 20% threshold, a 1.8% base default rate, and a missed default that costs 20 times a false alarm.",
          "With that cost ratio, 51 false alarms and 4 missed defaults cost 51 + 4 × 20 = 131 false-alarm units. Each missed default weighs as much as 20 false alarms."
        ]
      },
      {
        id: "w12-explainability",
        conceptIds: ["c.model-explainability"],
        heading: "Model explainability",
        body: {
          what: "<b>Model explainability</b> means that a credit decision comes with reasons that a borrower, a regulator or a committee can check and challenge.",
          why: "Supervisors in many countries, and increasingly in India, want credit decisions to be explainable. Logistic regression stays popular because people can read its weights.",
          how: [
            "Good: \"PD 12%, mainly because interest coverage fell below 1.5 and debt rose for four quarters in a row.\"",
            "Check the explanation against a human credit analyst's judgement.",
            "Use explanations to catch errors: a model that calls a borrower risky because its ISIN starts with certain characters has learned a meaningless pattern."
          ]
        },
        pitfalls: ["A meaningless pattern that fits past data is the Week 11 overfitting problem. Explanations help expose it."]
      },
      {
        id: "w12-migration",
        conceptIds: ["c.rating-migration-matrix"],
        heading: "Rating migration matrix",
        body: {
          what: "A <b>rating migration matrix</b> gives the probability that a bond moves from its current rating to each other rating within one year.",
          why: "Credit quality is not only default or no default. Every downgrade raises the required risk premium and lowers the bond price.",
          how: [
            "Find the row of the current rating.",
            "Read across the row. Each cell is the chance of ending the year in that column.",
            "Expect the largest values on the diagonal: most ratings do not change.",
            "Weaker ratings show more chance of moving down or into default.",
            "A machine can estimate these probabilities for one borrower from current data, not only from an industry average table."
          ]
        },
        visual: {
          widget: "table",
          title: "Most bonds keep their rating, and weaker ratings drift toward default",
          caption: "Illustrative one-year matrix, grouped. Up and Down add the cells above and below the rating. Default comes first, and each row sums to 100%.",
          conceptIds: ["c.rating-migration-matrix", "c.probability-of-default"],
          alt: "AAA stays AAA with 90% and almost never defaults. BBB stays BBB with 80%, moves down with 12.9% and defaults with 2.8%. BB defaults with 6%.",
          headers: ["Rating", "Default", "Stays", "Up", "Down"],
          rows: [
            ["AAA", "<b>0.0%</b>", "90.0%", "0.0%", "10.0%"],
            ["AA", "<b>0.05%</b>", "89.5%", "1.0%", "9.45%"],
            ["A", "<b>0.1%</b>", "90.0%", "2.6%", "7.3%"],
            ["BBB", "<b>2.8%</b>", "80.0%", "4.3%", "12.9%"],
            ["BB", "<b>6.0%</b>", "75.0%", "6.6%", "12.4%"]
          ]
        },
        table: {
          headers: ["From", "AAA", "AA", "A", "BBB", "BB", "B or lower", "Default"],
          rows: [
            ["AAA", "<b>90.0%</b>", "8.5%", "1.0%", "0.4%", "0.1%", "0.0%", "0.0%"],
            ["AA", "1.0%", "<b>89.5%</b>", "8.0%", "1.0%", "0.3%", "0.15%", "0.05%"],
            ["A", "0.1%", "2.5%", "<b>90.0%</b>", "6.0%", "1.0%", "0.3%", "0.1%"],
            ["BBB", "0.0%", "0.3%", "4.0%", "<b>80.0%</b>", "9.0%", "3.9%", "2.8%"],
            ["BB", "0.0%", "0.1%", "0.5%", "6.0%", "<b>75.0%</b>", "12.4%", "6.0%"]
          ]
        },
        pitfalls: [
          "Read across a row, not down a column.",
          "The video gives AAA default as \"close to 0\". The table rounds it to 0.0%."
        ],
        connectsNote: "A downgrade widens the Week 8 credit spread, and the Week 7 inverse price-yield relationship then lowers the price."
      },
      {
        id: "w12-live-payoff-rules",
        conceptIds: ["c.option-payoff-diagram-rules", "c.payoff-diagram", "c.intrinsic-value"],
        heading: "From the live class: two rules for drawing option payoff diagrams",
        body: {
          what: "The <b>two rules for drawing option payoff diagrams</b>: stand on the expiry date, and put the kink at the strike price.",
          why: "On expiry no time value remains, so the option is worth exactly its intrinsic value. That makes every payoff line easy to draw.",
          how: [
            "Rule 1: assume you stand on expiry. A call is worth \\(\\max(S - K, 0)\\). A put is worth \\(\\max(K - S, 0)\\).",
            "Rule 2: the line changes direction (the kink) at the strike price.",
            "Put the spot price on expiry on the x axis and profit on the y axis.",
            "For a bought option, the premium paid at \\(t = 0\\) is the maximum loss.",
            "A short position is the mirror image of the long position, with the same break-even."
          ]
        },
        table: {
          headers: ["Position", "Value on expiry", "Maximum loss", "Maximum gain"],
          rows: [
            ["Long call", "\\(\\max(S - K, 0)\\)", "Premium", "Unlimited"],
            ["Short call", "Mirror of long call", "Unlimited", "Premium"],
            ["Long put", "\\(\\max(K - S, 0)\\)", "Premium", "K minus premium"],
            ["Short put", "Mirror of long put", "K minus premium", "Premium"]
          ]
        },
        pitfalls: [
          "Instructor stress: the two thumb rules are \"stand on expiry\" and \"the kink is at the strike price\".",
          "Instructor stress: never write a negative intrinsic value. The minimum is 0.",
          "In the class diagrams, a premium of Rs 10,000 puts the long call and long put floor at -10,000."
        ]
      },
      {
        id: "w12-live-lot",
        conceptIds: ["c.option-exercise-steps", "c.notional-value", "c.option-lot-size", "c.ex-abc-call-lot-profit", "c.lot-size", "c.exercise"],
        heading: "From the live class: exercise steps, notional value and lot size",
        body: {
          what: [
            "<b>Option lot size:</b> one option contract controls a fixed lot of shares, not one share. The exchange sets the lot size.",
            "<b>Notional value</b> of one contract is the rupee size that the exchange targets. Lot size = notional value / spot price."
          ],
          why: "Premiums and payoffs are quoted per share. Your bank account sees them times the lot size times the number of lots.",
          how: [
            "Step 1: on expiry, compare S with K. For a call, find \\(S - K\\).",
            "Step 2: if the intrinsic value is positive, exercise. Buy the shares at K.",
            "Step 3: sell the shares at once at S.",
            "Step 4: subtract the premium paid at \\(t = 0\\).",
            "Multiply every per-share amount by the lot size and the number of lots.",
            "You cannot trade half a lot. Lots go up in steps of one."
          ]
        },
        formula: [
          { label: "Lot size from notional value", latex: "\\text{Lot size} = \\frac{\\text{Notional value}}{\\text{Spot price}}" },
          { label: "Cash outflow at t = 0", latex: "\\text{Outflow} = \\text{Premium} \\times \\text{Lot size} \\times \\text{Lots}" },
          { label: "Cash inflow at expiry (call)", latex: "\\text{Inflow} = \\max(S - K, 0) \\times \\text{Lot size} \\times \\text{Lots}" }
        ],
        visual: {
          widget: "optionPayoff",
          title: "The ABC call loses the full Rs 10 premium at any expiry price up to Rs 150",
          caption: "Long 1 ABC Limited call, K = Rs 150, premium Rs 10, per share. Multiply by the lot of 2,000 for rupees. Move the premium to see the break-even shift.",
          conceptIds: ["c.ex-abc-call-lot-profit", "c.payoff-diagram", "c.break-even-point"],
          alt: "Long call payoff per share. The line is flat at -10 up to 150, kinks at the strike, crosses zero at 160, and reaches +15 at 175.",
          params: {
            legs: [{ type: "call", side: "long", K: 150, premium: 10, qty: 1 }],
            range: [110, 200],
            control: { leg: 0, field: "premium", label: "Premium per share", min: 2, max: 20, step: 1 }
          }
        },
        example: {
          title: "ABC Limited call with lot size",
          given: "Long 1 call on ABC Limited, K = Rs 150, expiry 31 December 2026, premium Rs 10. Spot today Rs 150. Notional value Rs 3 lakh.",
          steps: [
            "Lot size = 3,00,000 / 150 = 2,000 shares.",
            "Today S = K = 150, so intrinsic value = 0. The whole Rs 10 is time value.",
            "Outflow at t = 0 = 10 × 2,000 = Rs 20,000.",
            "Spot 175 on expiry: intrinsic value = 175 - 150 = 25. Inflow = 25 × 2,000 = Rs 50,000.",
            "Net profit = 50,000 - 20,000 = Rs 30,000 (Rs 15 a share).",
            "Spot 145 on expiry: intrinsic value = 0. Loss = Rs 20,000, that is -100%.",
            "10 lots put Rs 2 lakh at stake. 100 lots put Rs 20 lakh at stake."
          ],
          result: "Each Rs 1 rise in S above K adds Rs 2,000 per lot. Break-even is Rs 160."
        },
        pitfalls: [
          "Instructor stress: compute \\(S - K\\) (calls) or \\(K - S\\) (puts) first, not the premium. Mixing up the two formulas causes big exam mistakes.",
          "Instructor stress: the exam gives the lot size. Multiply the per-share premium and payoff by it.",
          "Instructor stress: option buying is risky. If the stock does not pass the strike by expiry, the buyer loses 100% of the premium. Retail traders usually lose money in futures and options.",
          "A student answer in class gives Rs 5 per share. The correct net profit is 25 - 10 = Rs 15 per share.",
          "The lecture once says \"cash inflow at t equal to 0\" and then corrects it. The inflow happens at expiry.",
          "The transcript shows some amounts with a dollar sign. All amounts in the class are in rupees.",
          "Nifty: the lot is about 65 and the notional value stays around Rs 15 lakh. In high volatility the exchange can raise it to Rs 17 lakh. Open positions keep their lot size."
        ]
      },
      {
        id: "w12-live-square-off",
        conceptIds: ["c.square-off", "c.exchange-as-counterparty", "c.closing-option-position", "c.exchange-guarantee"],
        heading: "From the live class: squaring off, and the exchange as counterparty",
        body: {
          what: [
            "<b>Squaring off an option position</b> closes it with the reverse trade in the same contract: sell what you bought, or buy back what you sold.",
            "<b>Exchange as counterparty:</b> options trade on the exchange through a broker and a demat account. You never know the other party, because the exchange is always your counterparty."
          ],
          why: "Exercise means buying 2,000 shares and selling them again, with transaction costs both times. Square off and you get the same gain without those costs.",
          how: [
            "Find the exact contract: underlying, expiry date and strike price must all match. A 155 strike is a different contract.",
            "Open the position in your demat account and click square off.",
            "Near expiry, little time value is left, so the option trades near its intrinsic value.",
            "You can square off at any time before expiry, even two hours after you buy.",
            "The exchange makes sure that every party honours the contract."
          ]
        },
        visual: {
          widget: "mermaid",
          title: "Squaring off earns the same Rs 15 a share as exercise, without share transaction costs",
          caption: "Two ways to collect the ABC call profit when the spot is Rs 175 near expiry.",
          conceptIds: ["c.square-off", "c.option-exercise-steps", "c.exchange-as-counterparty"],
          alt: "Exercise means buying 2,000 shares at 150 and selling at 175, with costs twice, for less than Rs 15 a share. Squaring off sells the call at about Rs 25 to the exchange, for Rs 15 a share.",
          code: "flowchart TD\n  L[\"Long ABC call, K 150, Rs 10\"] --> X{\"Near expiry, S = 175\"}\n  X -->|Exercise| E[\"Exercise: buy at 150, sell at 175\"]\n  X -->|Square off| Q[\"Square off: sell call at Rs 25\"]\n  E --> R1[\"Below Rs 15 after costs\"]\n  Q --> R2[\"Rs 15 a share\"]\n  class L,X ctx\n  class E,R1 risk\n  class Q,R2 deriv"
        },
        example: {
          title: "Square off the ABC call",
          given: "Long call bought at Rs 10. Near expiry, S = 175, so intrinsic value = 25.",
          steps: [
            "Sell the same call at about its intrinsic value, Rs 25.",
            "Net profit = 25 - 10 = Rs 15 a share.",
            "Per lot = 15 × 2,000 = Rs 30,000, with no share transaction costs."
          ],
          result: "Same profit as exercise, and you avoid the costs of buying and selling 2,000 shares."
        },
        pitfalls: [
          "Instructor stress: about 99% of option trades are squared off, not exercised.",
          "The lecture says the call is squared off \"around its intrinsic value, which is 15\" and later calls 15 \"your premium\". The intrinsic value is 25. Rs 15 is the net profit.",
          "The seller also prefers to square off. Assignment would force the seller to buy 2,000 shares at 175 and deliver them at 150."
        ]
      },
      {
        id: "w12-live-benchmark",
        conceptIds: ["c.benchmark-index"],
        heading: "From the live class: the Nifty 50 as a benchmark index",
        body: {
          what: "The Nifty 50 is a <b>benchmark index</b>: a basket of 50 large blue-chip stocks, such as HDFC Bank, SBI, Reliance Industries, TCS and Infosys. Its value moves as those stocks move.",
          why: "The index is the barometer of the whole stock market. An index fund lets an investor hold all 50 stocks without managing 50 stocks.",
          how: [
            "Not every stock or sector moves together. Banking can rise while IT and FMCG struggle, so sectors partly offset each other (Week 5 diversification).",
            "Diversification can extend across companies, sectors and countries.",
            "The instructor set up hedging a Nifty holding with options and moved the worked example to the next class."
          ]
        },
        pitfalls: ["The lecture says \"only 15 stocks\" once. The Nifty 50 has 50 stocks."]
      }
    ]
  },
  quick: {
    keyIdeas: [
      "<b>Bond market data scarcity:</b> only 28 of 268 bonds traded today. A model prices the 240 <b>silent bonds</b>.",
      "<b>Cross-sectional data</b>: many bonds, one date. <b>Time series data</b>: one bond, many dates. <b>Panel data</b>: both. The <b>six-step data cleaning checklist</b> includes <b>handling missing values</b>.",
      "<b>Matrix pricing</b> uses comparable bonds. A fitted <b>yield curve</b> prices each silent bond at its maturity. Flag every estimate and give its <b>confidence band</b>.",
      "<b>Principal component analysis</b> (PCA) finds three movements. They are <b>level</b> (about 70%, the <b>parallel shift</b>), <b>slope</b> (about 20%, <b>steepening</b> or flattening), and curvature (about 7%).",
      "<b>Maximum likelihood</b> picks the settings that make the data most probable. 7 heads in 10 flips gives p = 0.7.",
      "A <b>credit rating</b> is an agency's grade of default risk. A downgrade lowers the bond price. <b>A credit rating is a photograph</b>, and a daily model is the live video. <b>Classification</b> with <b>logistic regression</b> gives a <b>probability of default</b>, not a verdict.",
      "The <b>confusion matrix</b> counts mistakes. Beware the <b>accuracy trap for rare events</b>. The <b>classification threshold</b> sets <b>false alarms versus missed defaults</b>. <b>Model explainability</b> gives checkable reasons. A <b>rating migration matrix</b> gives one-year rating moves.",
      "Draw a <b>payoff diagram</b> on expiry, with the kink at the strike. <b>Option lot size</b> = notional value / spot. Traders <b>square off</b> and do not exercise."
    ],
    formulas: [
      { label: "Logistic regression", latex: "P(\\text{default}) = \\frac{1}{1 + e^{-z}}, \\quad z = b_0 + b_1 x_1 + \\cdots + b_k x_k" },
      { label: "Accuracy", latex: "\\text{Accuracy} = \\frac{\\text{correct safe} + \\text{caught defaults}}{\\text{total bonds}}" },
      { label: "Interest coverage ratio", latex: "\\text{ICR} = \\frac{\\text{Profit}}{\\text{Interest expense}}" },
      { label: "Confidence band", latex: "\\hat{y}(\\tau) \\pm z \\cdot SE(\\tau)" },
      { label: "Maximum likelihood", latex: "\\hat{\\theta} = \\arg\\max_{\\theta} L(\\theta \\mid \\text{data}), \\qquad L(p) = 120\\, p^7 (1-p)^3" },
      { label: "Lot size and option cash flows", latex: "\\text{Lot} = \\frac{\\text{Notional}}{S}, \\quad \\text{Inflow} = \\max(S - K, 0) \\times \\text{Lot} \\times \\text{Lots}" }
    ],
    traps: [
      "A missing price is not zero.",
      "High accuracy on rare defaults proves nothing. Count the missed defaults.",
      "Duration covers only level moves.",
      "Never write a negative intrinsic value. Multiply per-share amounts by the lot size.",
      "Near expiry, a call squares off at about its intrinsic value (Rs 25 for ABC). Rs 15 is the net profit."
    ],
    recall: [
      { q: "940 correct safe, 13 caught, 42 false alarms, 5 missed. Find the accuracy and the defaults caught.", a: "Accuracy = 953 / 1,000 = 95.3%. Caught 13 / 18 = 72.2%." },
      { q: "A repo cut lowers short yields 0.5 point. 30-year yields hardly move. Which movement is this?", a: "Mainly slope: the curve steepens. Duration alone does not hedge it." },
      { q: "With z = 3 - 2 × ICR, what is the PD at an ICR of 1.0?", a: "z = 1. PD = 1 / (1 + e^-1) = 73.1%." },
      { q: "Notional Rs 3 lakh, spot Rs 150, ABC call K 150 at Rs 10. Find the lot, the outflow and the profit at 175.", a: "Lot 2,000. Outflow Rs 20,000. Profit (25 - 10) × 2,000 = Rs 30,000." },
      { q: "What do bands of 7.88% to 7.92% (5-year) and 8.4% to 9.6% (15-year) tell the committee?", a: "Widths 0.04 and 1.2 points. Treat the 15-year valuation with caution." }
    ]
  },
  chains: [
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
