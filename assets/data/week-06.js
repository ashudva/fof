// Week 6 notes. Author: Group B note worker. Sources: week-06/transcripts.md, lecture-makeup.txt, l20-l23 lesson HTML.
window.FIN_NOTES = window.FIN_NOTES || { weeks: {} };
window.FIN_NOTES.weeks["week-06"] = {
  week: 6,
  title: "Equity Portfolio Management (Part 2)",
  module: "Equity portfolio management",
  overview: "Where does beta come from, and what do we do with it? This week estimates beta by regression and draws CAPM as the security market line. It uses the CAPM return as the discount rate, grades funds on risk, measures a four-stock portfolio with matrices, and splits wealth across asset classes.",
  bigIdea: "Week 5 built the tools: return, sigma, correlation, beta, and CAPM. Week 6 puts them to work. Beta prices a stock, and the CAPM return values it. The ratios grade a fund, the covariance matrix measures a portfolio, and asset allocation decides the mix.",
  detailed: {
    sections: [
      {
        id: "w06-returns-not-prices",
        conceptIds: ["c.returns-not-prices", "c.annualization"],
        heading: "From the live class: analyse returns, not prices",
        body: {
          what: "Finance compares assets through their returns, not through their price levels. A share price alone says nothing about the quality of the company.",
          why: "Prices of different companies are on different scales. A stock split halves the price, but the value of your holding does not change.",
          how: [
            "Convert every price series to returns first: \\(R_t = (P_t - P_{t-1}) / P_{t-1}\\).",
            "Do all later work on the returns: average, sigma, correlation, and beta.",
            "Mean daily returns are close to zero. To put a daily mean on an annual scale, multiply it by about 250 to 252 trading days."
          ]
        },
        formula: [
          { label: "Annualised mean return (not in the exam)", latex: "\\bar{R}_{\\text{annual}} \\approx 252 \\times \\bar{R}_{\\text{daily}}" }
        ],
        example: {
          title: "A stock split",
          given: "You hold one share at Rs 100. The company splits each share into two.",
          steps: ["After the split, you hold two shares.", "Each share trades at Rs 50.", "Your holding is 2 × Rs 50 = Rs 100."],
          result: "The price halves, but the value stays at Rs 100. The company is not worse because its price is Rs 50."
        },
        table: {
          headers: ["Wrong comparison", "Correct comparison"],
          rows: [
            ["FMCG stock at Rs 5,000 is better than a pharma stock at Rs 2,500", "Compare the average returns and the sigmas of the two stocks"],
            ["The price fell from Rs 100 to Rs 50 after a split, so the firm is weaker", "The return over the split is zero for the holder"]
          ]
        },
        pitfalls: [
          "Instructor stress: much of the analysis in finance happens on returns, not on companies or prices. Beta also tracks returns.",
          "Instructor stress: you must compute a percent return from consecutive prices in the exam. Annualisation is useful, but the exam does not ask it."
        ]
      },
      {
        id: "w06-regression-beta",
        conceptIds: ["c.regression-beta", "c.linear-regression", "c.ex-abc-beta"],
        heading: "Regression beta: the thermometer for market risk",
        body: {
          what: "You estimate the beta of a stock by regressing its returns on the market returns. The slope of the fitted line, the <b>security characteristic line</b>, is beta.",
          why: "Week 5 defined beta and used it in CAPM, but did not say where the number comes from. A doctor measures a fever with a thermometer. An investor measures market risk with beta.",
          how: [
            "Convert the stock prices and the Nifty 50 index levels to returns. Use the same method for both.",
            "Plot one dot for each day: the market return on x, the stock return on y.",
            "<b>Linear regression</b> fits the one straight line that best fits the cloud. The slope is beta. The intercept is alpha, the return that the market does not explain.",
            "In Excel: =SLOPE(ABC returns, Nifty 50 returns). Y first, X second."
          ]
        },
        formula: [
          { label: "Security characteristic line", latex: "R_i = \\alpha + \\beta\\,R_m", where: ["\\(R_i\\): return of the stock (y)", "\\(R_m\\): return of the market (x)", "\\(\\beta\\): slope, the sensitivity to the market", "\\(\\alpha\\): intercept, the return not explained by the market"] },
          { label: "Beta in Excel", latex: "\\beta = \\text{SLOPE}(R_{\\text{ABC}},\\, R_{\\text{Nifty}})" }
        ],
        example: {
          title: "ABC Ltd against the Nifty 50",
          given: "Daily returns of ABC Ltd (y) and of the Nifty 50 (x).",
          steps: [
            "Type =SLOPE(ABC returns, Nifty 50 returns).",
            "Excel gives beta = 1.4.",
            "Market up 10%: ABC rises about 1.4 × 10% = 14%.",
            "Market down 10%: ABC falls about 14%."
          ],
          result: "Beta 1.4 is above 1. ABC amplifies the market both ways. It is an aggressive stock."
        },
        visual: {
          widget: "scatter",
          title: "The slope of the line through the daily dots is beta",
          caption: "Illustrative data: 14 trading days with the Nifty 50 on x and ABC Ltd on y. Most dots sit in the market-up, stock-up and market-down, stock-down quadrants.",
          conceptIds: ["c.regression-beta", "c.linear-regression", "c.ex-abc-beta"],
          alt: "Scatter of 14 daily returns. The fitted line has slope 1.40 and passes through the origin, so alpha is about zero.",
          params: {
            points: [{ x: -1.8, y: -2.22 }, { x: -1.3, y: -2.22 }, { x: -0.9, y: -1.06 }, { x: -0.6, y: -1.14 }, { x: -0.3, y: -0.32 }, { x: -0.2, y: 0.22 }, { x: 0.1, y: -0.06 }, { x: 0.3, y: -0.18 }, { x: 0.4, y: 0.86 }, { x: 0.7, y: 0.78 }, { x: 1, y: 1.8 }, { x: 1.2, y: 1.38 }, { x: 1.5, y: 2.3 }, { x: -0.1, y: -0.14 }],
            xLabel: "Nifty 50 daily return (%)",
            yLabel: "ABC Ltd daily return (%)",
            format: "pct",
            digits: 1,
            fitLabel: "Beta",
            readout: "Slope = beta = 1.40. Intercept = alpha = 0.00, so the line passes through the origin."
          }
        },
        table: {
          headers: ["Quadrant", "Market", "Stock", "How often for a positive-beta stock"],
          rows: [["1", "Up", "Up", "Most days"], ["3", "Down", "Down", "Most days"], ["2 and 4", "One up, one down", "Opposite move", "Rare"]]
        },
        pitfalls: [
          "Swap the SLOPE arguments and Excel gives a wrong beta. Stock first (y), market second (x). The video calls this the one rule that trips everyone up.",
          "Beta does not say if a stock is good. It says how strongly the stock rides the market moves.",
          "Sigma measures the total spread. Beta isolates the part of that spread that the market drives.",
          "Week 11 owns linear regression. This week needs only the intuition: one variable moves, the other responds on average, like rainfall and umbrella sales."
        ],
        connectsNote: "The beta from this line is the x-axis of the security market line in the next section."
      },
      {
        id: "w06-sml",
        conceptIds: ["c.security-market-line", "c.ex-sml-mispricing"],
        heading: "Security market line (SML): fair, cheap, or expensive",
        body: {
          what: "The security market line plots the CAPM equation. Beta is on the x-axis and the required return is on the y-axis. A stock on the line is fairly priced.",
          why: "The SML gives every stock a benchmark return for its beta. Compare the return that a stock offers with the line, and you see if its price is too low or too high.",
          how: [
            "Intercept = \\(R_f\\), where \\(\\beta = 0\\). Slope = market risk premium, \\(E(R_m) - R_f\\).",
            "\\(R_f\\) and \\(E(R_m)\\) are the same for every stock. Only beta changes along the line.",
            "Above the line: the stock offers more than CAPM asks. It is <b>underpriced</b> (undervalued). Buyers push its price up until it sits on the line.",
            "Below the line: the stock offers less than CAPM asks. It is <b>overpriced</b> (overvalued). Sellers push its price down."
          ]
        },
        formula: [
          { label: "SML (CAPM)", latex: "E(R_i) = R_f + \\beta_i\\,\\big(E(R_m) - R_f\\big)", where: ["Intercept: \\(R_f\\)", "Slope: \\(E(R_m) - R_f\\)"] }
        ],
        example: {
          title: "Stock A versus stock B, both with beta 2",
          given: "\\(R_f\\) = 6%, \\(E(R_m)\\) = 15%, \\(\\beta\\) = 2 for both stocks. Stock B offers 28%. Stock A offers less than the line.",
          steps: [
            "Required return on the SML = 6% + 2 × (15% - 6%) = 6% + 18% = 24%.",
            "Stock B offers 28% > 24%. It sits above the SML: undervalued, so its price will rise.",
            "Stock A offers less than 24%. It sits below the SML: overvalued, so its price will fall."
          ],
          result: "Stock B is attractive. Both prices move until each stock offers 24%, the return on the line."
        },
        visual: {
          widget: "sml",
          title: "Stock B pays more than the line asks for beta 2, so its price must rise",
          caption: "SML with Rf = 6% and E(Rm) = 15%. Stock B (28%, above the line) is undervalued and stock A (below the line) is overvalued. Stock B is from the live class. The 20% for stock A is illustrative, because the class says only \"below 24%\".",
          conceptIds: ["c.security-market-line", "c.ex-sml-mispricing"],
          alt: "The security market line rises from 6% at beta 0 to 24% at beta 2. At beta 2, stock B at 28% is above the line and stock A at 20% is below it.",
          params: { rf: 6, rm: 15, beta: 2, betaMin: 0, betaMax: 2.6, regions: false, assets: [{ label: "Stock B: 28%", beta: 2, ret: 28, role: "return" }, { label: "Stock A: 20%", beta: 2, ret: 20, role: "risk" }] }
        },
        pitfalls: [
          "Instructor stress: compare a stock with the SML return at the same beta, not with another stock.",
          "Instructor stress: undervalued means the price will rise. Overvalued means the price will fall.",
          "The live class once says \"required return on the market is 24%\". The instructor means the required return on the stock with beta 2. The market return is 15%.",
          "Week 5 solved for this beta: \\(\\beta\\) = (24% - 6%) / (15% - 6%) = 2."
        ]
      },
      {
        id: "w06-valuation",
        conceptIds: ["c.valuation-principle", "c.cash-generating-ability", "c.common-valuation-model"],
        heading: "Valuation: value is the present value of future cash flows",
        body: {
          what: "The value of any asset is the present value of all the future cash flows that it is expected to generate. Price is what we observe. Valuation is our estimate that explains the price.",
          why: [
            "We buy land, gold, a machine, or a share because we expect it to create economic value later. This <b>cash generating ability</b> is the second defining trait of an asset, after liquidity.",
            "Two skilled analysts never get the same value for one company. A <b>common valuation model</b> does not force one answer, but it makes the results consistent and comparable."
          ],
          how: [
            "Draw a timeline from \\(t = 0\\). Put each expected cash flow at its date.",
            "Discount each cash flow by how far away it is: once for year 1, twice for year 2, and so on.",
            "Add the present values. The sum is the value today.",
            "Every model needs two inputs: the cash flow and the discount rate r. In this course, the cash flow is given. CAPM gives r."
          ]
        },
        formula: [
          { label: "Single period", latex: "V_0 = \\frac{CF_1}{1+r}" },
          { label: "Two periods", latex: "V_0 = \\frac{CF_1}{1+r} + \\frac{CF_2}{(1+r)^2}" },
          { label: "Value equation, T periods", latex: "V_0 = \\sum_{t=1}^{T} \\frac{CF_t}{(1+r)^t}" }
        ],
        table: {
          headers: ["Asset", "Where its value lives"],
          rows: [
            ["Education", "Costs money now, pays back as higher lifetime earnings"],
            ["A laptop", "A tool that helps to earn future income"],
            ["An Infosys share", "A claim on the future cash flows of the company"],
            ["A city flat", "Rent or resale value in the future"]
          ]
        },
        visual: {
          widget: "mermaid",
          title: "Week 5 tools feed the one input that valuation still needs",
          caption: "The chain from regression beta to value. The cash flow is given in this course, so CAPM supplies the only missing input.",
          conceptIds: ["c.valuation-principle", "c.discount-rate", "c.regression-beta"],
          alt: "The risk-free rate goes into CAPM with beta. CAPM gives the discount rate. That rate values the cash flows, and that value is the bond price.",
          code: "flowchart TD\n  RF[\"Risk-free rate\"] --> C[\"CAPM with beta\"]\n  C --> R[\"Discount rate r\"]\n  R --> V[\"Value of cash flows\"]\n  V --> BP[\"Bond price later\"]\n  class RF safe\n  class C,BP ctx\n  class R,V ret"
        },
        pitfalls: [
          "Instructor stress: this course does not do stock valuation. It comes in the next trimester. Weeks 7 and 8 use the same discounting idea for bonds.",
          "In valuation, \"value\" and \"present value\" mean the same thing: today's worth of tomorrow's money.",
          "Painting analogy: artists with the same scene and the same tools still paint different canvases. Aim for a shared method, not for one perfect number."
        ],
        connectsNote: "Week 7 owns present value and discounting. This section only applies them."
      },
      {
        id: "w06-discount-rate",
        conceptIds: ["c.discount-rate", "c.ex-discount-rate-sensitivity"],
        heading: "Discount rate: risk sets r, and r sets value",
        body: {
          what: "The discount rate r converts a future cash flow into its present value. For a stock, CAPM gives r: the risk-free rate plus beta times the market risk premium.",
          why: "A risky future cash flow is worth less today than a safe one of the same size. A higher r puts that risk into the value.",
          how: [
            "Riskier asset, higher beta, higher r.",
            "Higher r, lower present value. Lower r, higher present value. This is the inverse relationship.",
            "The more distant the cash flow, the stronger the effect of r."
          ]
        },
        formula: [
          { label: "Discount rate from CAPM", latex: "r = R_f + \\beta\\,\\big(E(R_m) - R_f\\big)" },
          { label: "Present value of one cash flow", latex: "PV = \\frac{CF}{(1+r)^n}" }
        ],
        example: {
          title: "Rs 1,000 due in one year at 0% and at 30%",
          given: "CF = Rs 1,000, n = 1.",
          steps: [
            "At r = 0%: PV = 1,000 / 1.00 = Rs 1,000. This is the highest value that the cash flow can have.",
            "At r = 30%: PV = 1,000 / 1.30 = Rs 769.23.",
            "At r = 30% for 7 years: PV = 1,000 / 1.30⁷ = Rs 159.37."
          ],
          result: "One year at 30% cuts the value by 23%. A fall of more than 80% needs a cash flow about 7 years away."
        },
        visual: {
          widget: "line",
          title: "Value falls as the discount rate rises, and falls faster for distant cash flows",
          caption: "Present value of Rs 1,000 due in 1 year and in 7 years, at discount rates from 0% to 30%.",
          conceptIds: ["c.discount-rate", "c.ex-discount-rate-sensitivity"],
          alt: "Two falling curves start at Rs 1,000 at 0%. At 30%, the one-year cash flow is worth Rs 769 and the seven-year cash flow is worth Rs 159.",
          params: {
            x: [0, 5, 10, 15, 20, 25, 30],
            series: [
              { label: "Due in 1 year", values: [1000, 952.38, 909.09, 869.57, 833.33, 800, 769.23] },
              { label: "Due in 7 years", values: [1000, 710.68, 513.16, 375.94, 279.08, 209.72, 159.37] }
            ],
            xLabel: "Discount rate, r (%)",
            yLabel: "Present value (Rs)",
            yFormat: "num",
            digits: 0,
            zero: true,
            emphasis: 0
          }
        },
        pitfalls: [
          "The video says that Rs 1,000 at 30% falls to Rs 167, \"a fall of more than 80%\". For one year, the correct value is 1,000 / 1.30 = Rs 769.",
          "Instructor stress: the riskier the asset, the higher the discount rate. Small changes in r swing today's value a lot.",
          "This discount rate is the required return in valuation. It is not the central bank lending rate of Week 2."
        ],
        connectsNote: "Week 7 uses the same r, called the required return, to price bonds."
      },
      {
        id: "w06-risk-adjusted",
        conceptIds: ["c.risk-adjusted-performance"],
        heading: "Risk-adjusted performance: return alone tells you nothing",
        body: {
          what: "Risk-adjusted performance judges a return against the risk taken to earn it. Portfolio evaluation uses three measures: Jensen's alpha, the Sharpe ratio, and the Treynor ratio.",
          why: "Two fund managers can both report 18%. One earned it through skill. The other took large risks and got lucky. The return number alone cannot tell them apart.",
          how: [
            "Pick a measure of risk: total risk (sigma) or systematic risk (beta).",
            "Compare the return with that risk, not with zero or with another fund's raw return.",
            "Think of the three measures as the term exams for a portfolio."
          ]
        },
        example: {
          title: "Two runners, one race",
          given: "Arjun runs 10 km in 48 minutes on a flat road. Rohan runs 10 km in 52 minutes uphill with a 20 kg backpack.",
          steps: ["On raw time, Arjun wins.", "Adjust for the difficulty: Rohan carried far more load."],
          result: "Rohan gave the better performance. In investing, the backpack is the risk."
        },
        table: {
          headers: ["Measure", "Risk used", "Question that it answers"],
          rows: [
            ["Jensen's alpha", "Beta, through CAPM", "Did the fund beat the return that CAPM predicts for its beta?"],
            ["Sharpe ratio", "Sigma (total risk)", "How much excess return for each unit of total risk?"],
            ["Treynor ratio", "Beta (systematic risk)", "How much excess return for each unit of systematic risk?"]
          ]
        },
        pitfalls: ["A higher return is not automatically better. Two students with 90% can have different skill."]
      },
      {
        id: "w06-diversification-benefit",
        conceptIds: ["c.diversification-benefit", "c.weight-simulation"],
        heading: "Return adds up, risk does not: the diversification benefit",
        body: {
          what: "Portfolio return is a weighted average of the asset returns. Portfolio risk is not, because correlation lets some moves cancel. The gap between the straight line and the curve is the <b>diversification benefit</b>.",
          why: "If risk added up like return, the risk-return graph would be a straight line. The curve of the efficient frontier is the visible fingerprint of diversification.",
          how: [
            "Keep the same assets. Their returns, sigmas, and correlation are historical and fixed.",
            "Change only the weights, with the weights always summing to 1. Each weight set is one portfolio.",
            "For each portfolio, compute the return and the risk, then plot the point. A computer can make one lakh scenarios.",
            "The points trace the Markowitz curve. Week 5 owns the frontier itself."
          ]
        },
        formula: [
          { label: "Return: linear in the weights", latex: "E(R_p) = w_1 R_1 + w_2 R_2 + \\dots + w_n R_n" },
          { label: "Risk with correlation +1 (no benefit)", latex: "\\sigma_p = w_A\\sigma_A + w_B\\sigma_B" }
        ],
        example: {
          title: "The 50/50 ABC-XYZ portfolio from Week 5",
          given: "\\(\\sigma_{ABC}\\) = 1.66%, \\(\\sigma_{XYZ}\\) = 2.07%, \\(\\rho\\) = 0.33, 50% in each stock.",
          steps: [
            "Straight-line risk (\\(\\rho = +1\\)) = 0.5 × 1.66% + 0.5 × 2.07% = 1.865%.",
            "ABC term = 0.25 × 2.7556 = 0.6889. XYZ term = 0.25 × 4.2849 = 1.0712.",
            "Cross term = 2 × 0.33 × 0.25 × 1.66 × 2.07 = 0.5670.",
            "Actual risk = \\(\\sqrt{0.6889 + 1.0712 + 0.5670} = \\sqrt{2.3271}\\) = 1.525%.",
            "Diversification benefit = 1.865% - 1.525% = 0.34%."
          ],
          result: "At 50/50 you keep the average return, but you carry about 0.34% less daily risk."
        },
        visual: {
          widget: "line",
          title: "Correlation below +1 bends risk below the straight line",
          caption: "ABC and XYZ from Week 5. The grey line is the risk with no diversification benefit, \\(\\rho = +1\\). The blue curve is the actual risk. The gap between them is the risk you save. At 100% ABC both lines meet again at 1.66%.",
          conceptIds: ["c.diversification-benefit", "c.weight-simulation"],
          alt: "Two lines of daily risk against the weight in ABC from 0% to 100%. The straight line falls from 2.07% to 1.66%. The curve dips to 1.49% near 60% to 70% ABC, then meets the straight line at 1.66%.",
          params: {
            x: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
            series: [
              { label: "ρ = 0.33", values: [2.07, 1.924, 1.793, 1.68, 1.59, 1.525, 1.491, 1.487, 1.516, 1.574, 1.66] },
              { label: "ρ = +1", values: [2.07, 2.029, 1.988, 1.947, 1.906, 1.865, 1.824, 1.783, 1.742, 1.701, 1.66] }
            ],
            xLabel: "Weight in ABC (%)",
            yLabel: "Daily risk, σ (%)",
            yFormat: "pct",
            digits: 2,
            emphasis: 0
          }
        },
        pitfalls: [
          "Instructor stress: return is a linear function of the weights, but risk is non-linear. Thus the risk-return graph is not a straight line.",
          "Instructor stress: what do we simulate? The weights. Returns, sigmas, and correlations are historical and do not change.",
          "The weights are the only lever of a fund manager. The skill is in the choice of weights."
        ]
      },
      {
        id: "w06-portfolio-beta",
        conceptIds: ["c.portfolio-beta", "c.ex-portfolio-beta"],
        heading: "Portfolio beta: the risk measure that adds up",
        body: {
          what: "Portfolio beta is the weighted average of the betas of the securities in the portfolio.",
          why: "CAPM assumes that investors hold diversified portfolios. Unsystematic risk then goes to almost zero, so beta, not sigma, is the risk that matters. Beta has no correlation term, so it adds up cleanly.",
          how: ["Multiply the weight of each security by its beta.", "Add the products.", "Read the result: above 1, the portfolio swings more than the market. Below 1, it swings less."]
        },
        formula: [{ label: "Portfolio beta", latex: "\\beta_p = \\sum_{i=1}^{n} w_i\\,\\beta_i", where: ["\\(w_i\\): weight of security i", "\\(\\beta_i\\): beta of security i"] }],
        example: {
          title: "Three securities",
          given: "Security 1: w = 0.50, \\(\\beta\\) = 1.20. Security 2: w = 0.30, \\(\\beta\\) = 0.80. Security 3: w = 0.20, \\(\\beta\\) = 1.50.",
          steps: ["0.50 × 1.20 = 0.60.", "0.30 × 0.80 = 0.24.", "0.20 × 1.50 = 0.30.", "\\(\\beta_p\\) = 0.60 + 0.24 + 0.30."],
          result: "\\(\\beta_p\\) = 1.14. The portfolio is a little more volatile than the market."
        },
        visual: {
          widget: "bar",
          title: "Three weighted betas add up to a portfolio beta of 1.14",
          caption: "Each bar is weight × beta for one security. Weights 0.50, 0.30, 0.20. Betas 1.20, 0.80, 1.50.",
          conceptIds: ["c.portfolio-beta", "c.ex-portfolio-beta"],
          alt: "Horizontal bars: security 1 contributes 0.60, security 2 contributes 0.24, security 3 contributes 0.30. The portfolio bar is 1.14.",
          params: { categories: ["Security 1", "Security 2", "Security 3", "Portfolio beta"], values: [0.6, 0.24, 0.3, 1.14], role: "market", highlight: "Portfolio beta", format: "num", digits: 2, xLabel: "Contribution to portfolio beta" }
        },
        table: {
          headers: ["", "Portfolio sigma", "Portfolio beta"],
          rows: [
            ["Measures", "Total risk", "Systematic (market) risk only"],
            ["Weighted average?", "No", "Yes"],
            ["Why", "Correlation interferes", "No correlation term, company risk is diversified away"],
            ["Drives", "The curved Markowitz frontier", "The required return under CAPM"]
          ]
        },
        pitfalls: ["Do not average the sigmas. Do average the betas.", "The 1.14 is the input for alpha and Treynor in a portfolio context."]
      },
      {
        id: "w06-jensens-alpha",
        conceptIds: ["c.jensens-alpha"],
        heading: "Jensen's alpha: did the manager beat CAPM?",
        body: {
          what: "Jensen's alpha is the actual portfolio return minus the return that CAPM predicts for the portfolio beta.",
          why: "A fund in a rising market can beat the index only because it carries more beta. Alpha gives each portfolio its own benchmark, set by its systematic risk, and asks if the manager beat it.",
          how: [
            "Compute the CAPM benchmark: \\(R_f + \\beta_p (R_m - R_f)\\). Only beta differs from one portfolio to the next.",
            "Subtract the benchmark from the actual return.",
            "Read the sign: \\(\\alpha > 0\\) is skill, \\(\\alpha = 0\\) is no value added, \\(\\alpha < 0\\) is value destroyed."
          ]
        },
        formula: [{ label: "Jensen's alpha", latex: "\\alpha_p = R_p - \\big[R_f + \\beta_p\\,(R_m - R_f)\\big]", where: ["\\(R_p\\): actual return of the portfolio", "\\(R_m\\): return of the market (Nifty 50)"] }],
        example: {
          title: "ABC growth fund",
          given: "\\(R_f\\) = 6%, \\(\\beta_p\\) = 1.2, \\(R_m\\) = 13%, \\(R_p\\) = 18%.",
          steps: ["CAPM benchmark = 6% + 1.2 × (13% - 6%) = 6% + 8.4% = 14.4%.", "\\(\\alpha\\) = 18% - 14.4%."],
          result: "\\(\\alpha\\) = +3.6%. The manager added value after the adjustment for risk."
        },
        visual: {
          widget: "bar",
          title: "ABC beats its CAPM benchmark by 3.6%, not the market by 5%",
          caption: "ABC growth fund with Rf = 6%, Rm = 13%, and beta 1.2. Alpha is the gap from the benchmark bar to the fund bar.",
          conceptIds: ["c.jensens-alpha", "c.capm"],
          alt: "Bars of annual return: risk-free rate 6%, market 13%, CAPM benchmark for beta 1.2 14.4%, ABC growth fund 18%. The gap of 3.6% is alpha.",
          params: { categories: ["Risk-free rate", "Market (Nifty 50)", "CAPM benchmark, β 1.2", "ABC growth fund"], values: [6, 13, 14.4, 18], role: "return", highlight: "ABC growth fund", format: "pct", digits: 1, xLabel: "Annual return (%)" }
        },
        pitfalls: [
          "The raw gap from the market is 18% - 13% = 5%. The risk-adjusted excess is only 3.6%. Alpha tells the honest story.",
          "A negative alpha is a red flag that a high headline return can hide."
        ]
      },
      {
        id: "w06-sharpe-treynor",
        conceptIds: ["c.sharpe-ratio", "c.treynor-ratio", "c.sharpe-vs-treynor", "c.ex-fund-comparison"],
        heading: "Sharpe ratio and Treynor ratio: excess return per unit of risk",
        body: {
          what: [
            "The <b>Sharpe ratio</b> is the excess return over the risk-free rate, divided by the portfolio sigma. It is the reward for each unit of total risk.",
            "The <b>Treynor ratio</b> is the same excess return, divided by the portfolio beta. It is the reward for each unit of systematic risk."
          ],
          why: "A fund that earns more is not better if it took much more risk. The ratios put funds with different risk on one scale. Higher is better for both.",
          how: [
            "Subtract \\(R_f\\) from the portfolio return.",
            "For Sharpe, divide by \\(\\sigma_p\\). For Treynor, divide by \\(\\beta_p\\).",
            "Use Sharpe when the portfolio is the investor's entire wealth. Total risk lands on the investor, with nothing else to cushion it.",
            "Use Treynor when the portfolio is one part of a larger diversified holding. Company risk is diversified away elsewhere, so only beta matters."
          ]
        },
        formula: [
          { label: "Sharpe ratio", latex: "S_p = \\frac{R_p - R_f}{\\sigma_p}" },
          { label: "Treynor ratio", latex: "T_p = \\frac{R_p - R_f}{\\beta_p}" }
        ],
        example: {
          title: "ABC growth fund versus XYZ balanced fund",
          given: "\\(R_f\\) = 6%. ABC: return 18%, \\(\\sigma\\) = 20%, \\(\\beta\\) = 1.2. XYZ: return 16%, \\(\\sigma\\) = 12%.",
          steps: [
            "Sharpe of ABC = (18% - 6%) / 20% = 0.60.",
            "Sharpe of XYZ = (16% - 6%) / 12% = 0.83.",
            "Treynor of ABC = (18% - 6%) / 1.2 = 10.0."
          ],
          result: "0.83 > 0.60. XYZ wins on Sharpe, although its headline return is lower. A rational investor prefers the fund that earned less."
        },
        visual: {
          widget: "bar",
          title: "The fund that earns 16% gives more reward for each unit of risk than the fund that earns 18%",
          caption: "Sharpe ratios with Rf = 6%. ABC: 18% return, 20% sigma. XYZ: 16% return, 12% sigma.",
          conceptIds: ["c.sharpe-ratio", "c.ex-fund-comparison"],
          alt: "Two bars. The ABC growth fund has a Sharpe ratio of 0.60. The XYZ balanced fund has a Sharpe ratio of 0.83 and is the highlight.",
          params: { categories: ["ABC growth fund", "XYZ balanced fund"], values: [0.6, 0.83], role: "return", highlight: "XYZ balanced fund", format: "num", digits: 2, xLabel: "Sharpe ratio (excess return per 1% of sigma)" }
        },
        table: {
          headers: ["Measure for ABC growth fund", "Result", "Reading"],
          rows: [
            ["Jensen's alpha", "+3.6%", "Earned 3.6% above the CAPM benchmark"],
            ["Sharpe ratio", "0.60", "0.60% of excess return for each 1% of total risk"],
            ["Treynor ratio", "10.0", "10 units of excess return for each unit of beta"],
            ["Use Sharpe when", "Entire wealth", "Total risk matters"],
            ["Use Treynor when", "One slice of a diversified holding", "Only systematic risk matters"]
          ]
        },
        pitfalls: [
          "The only difference between Sharpe and Treynor is the denominator: sigma for Sharpe, beta for Treynor.",
          "The source gives no beta for XYZ, so its Treynor ratio and alpha are not computable here.",
          "A ranking can change with the measure, because each measure defines risk in a different way. Read all three for the full picture.",
          "Instructor stress: in the live class, a student asked how the three ratios link and which one to use when. The answer depends on what the portfolio is."
        ]
      },
      {
        id: "w06-correlation-matrix",
        conceptIds: ["c.correlation-matrix", "c.unique-pairs", "c.ex-four-stock-correlation", "c.correlation-vs-causation"],
        heading: "Correlation matrix: every pair in one grid",
        body: {
          what: "A correlation matrix is a square table of the correlation between every pair of assets. Each row is a stock and each column is a stock.",
          why: "Two stocks have one correlation. Four stocks have six. Fifty stocks have 1,225. Only a grid keeps every pair in view, and the pairs decide the diversification benefit.",
          how: [
            "Put the daily returns of each stock in its own column: dates in A, then ABC, XYZ, PQR, LMN.",
            "Make a 4 × 4 grid with the stock names on the rows and the columns.",
            "Type 1.00 in the four diagonal cells. A stock is perfectly correlated with itself.",
            "Use CORREL for each unique pair, for example =CORREL(B2:B15, C2:C15) for ABC and XYZ.",
            "Copy each value to its mirror cell. The grid is symmetric."
          ]
        },
        formula: [{ label: "Unique pairs", latex: "\\text{pairs} = \\frac{n(n-1)}{2}" }],
        example: {
          title: "Read the four-stock matrix",
          given: "The matrix below, from the lesson.",
          steps: [
            "ABC and XYZ: 0.33, moderate positive. This is the Week 5 pair.",
            "ABC and PQR: 0.65, high positive. They rise together strongly.",
            "XYZ and LMN: 0.71, strongly linked.",
            "LMN and ABC: -0.12, negative. LMN tends to rise when ABC falls."
          ],
          result: "LMN is the best single diversifier, because of its negative link with ABC."
        },
        table: {
          headers: ["", "ABC", "XYZ", "PQR", "LMN"],
          rows: [
            ["ABC", "1.00", "0.33", "0.65", "-0.12"],
            ["XYZ", "0.33", "1.00", "—", "0.71"],
            ["PQR", "0.65", "—", "1.00", "—"],
            ["LMN", "-0.12", "0.71", "—", "1.00"]
          ]
        },
        visual: {
          widget: "line",
          title: "Pairs grow far faster than stocks: 6 pairs for 4 stocks, 1,225 for 50",
          caption: "Unique correlation pairs, n(n - 1) / 2, against the number of stocks.",
          conceptIds: ["c.unique-pairs", "c.correlation-matrix"],
          alt: "Two lines against the number of stocks from 2 to 50. The number of stocks rises to 50. The number of unique pairs curves up to 1,225.",
          params: {
            x: [2, 4, 10, 20, 30, 40, 50],
            series: [
              { label: "Unique pairs", values: [1, 6, 45, 190, 435, 780, 1225] },
              { label: "Stocks", values: [2, 4, 10, 20, 30, 40, 50] }
            ],
            xLabel: "Number of stocks, n",
            yLabel: "Count",
            yFormat: "num",
            digits: 0,
            zero: true,
            emphasis: 0
          }
        },
        pitfalls: [
          "Three rules: the diagonal is always 1.00, the grid is symmetric, and a lower value means a better diversifier.",
          "A 4 × 4 grid has 16 cells but needs only 6 CORREL formulas: 4 diagonal cells, 6 computed pairs, 6 mirror copies.",
          "The lesson colours cells green for high positive, purple for low or moderate positive, and red for negative. The transcript does not read out XYZ-PQR and PQR-LMN, so the table shows a dash.",
          "Instructor stress: the off-diagonal cells matter. In the live class, PFMC (FMCG) had negative or near-zero correlation with the other four stocks. Such a pair is \"priceless\" for a portfolio.",
          "Correlation is not causation. It shows that two series move together or apart. It does not show that one causes the other.",
          "Negative correlation is rare. In India, gold often moves opposite to equities."
        ],
        connectsNote: "Week 5 owns correlation. This section scales it from one pair to every pair."
      },
      {
        id: "w06-matrix-variance",
        conceptIds: ["c.matrix-portfolio-variance", "c.covariance", "c.covariance-matrix", "c.ex-four-stock-portfolio"],
        heading: "Multi-asset portfolio variance: the matrix method",
        body: {
          what: [
            "<b>Covariance</b> measures how two assets move together, in units of return squared. It equals the correlation times the two sigmas.",
            "The <b>variance-covariance matrix</b> holds each variance on the diagonal and each covariance off the diagonal.",
            "<b>Multi-asset portfolio variance</b> is the weights vector times the covariance matrix times the weights vector."
          ],
          why: "The two-asset formula of Week 5 has three terms. With four or fifty stocks, the terms multiply. The matrix method does every pair in two Excel steps.",
          how: [
            "Build the covariance matrix: each cell = \\(\\rho_{ij}\\sigma_i\\sigma_j\\). The diagonal = \\(\\sigma_i^2\\).",
            "Put the weights in one column, B2:B5.",
            "Type =MMULT(TRANSPOSE(B2:B5), covariance matrix) to get a 1 × 4 row. Press Ctrl+Shift+Enter.",
            "Type =MMULT(that row, B2:B5) to get one number, the portfolio variance.",
            "Type =SQRT(variance) to get the portfolio sigma."
          ]
        },
        formula: [
          { label: "Covariance", latex: "\\text{Cov}(i,j) = \\rho_{ij}\\,\\sigma_i\\,\\sigma_j, \\qquad \\text{Cov}(i,i) = \\sigma_i^2" },
          { label: "Matrix form", latex: "\\sigma_p^2 = \\mathbf{w}^{\\top}\\,\\Sigma\\,\\mathbf{w}" },
          { label: "Same thing as a sum", latex: "\\sigma_p^2 = \\sum_{i}\\sum_{j} w_i w_j\\,\\rho_{ij}\\,\\sigma_i\\sigma_j, \\qquad \\sigma_p = \\sqrt{\\sigma_p^2}" },
          { label: "Portfolio return", latex: "E(R_p) = \\text{SUMPRODUCT}(\\mathbf{w}, \\mathbf{R})" }
        ],
        example: {
          title: "Four-stock portfolio in Excel",
          given: "Weights 0.30, 0.25, 0.25, 0.20. Returns 14%, 11%, 16%, 9%. Sigmas 18%, 14%, 22%, 10% (ABC, XYZ, PQR, LMN).",
          steps: [
            "Return: =SUMPRODUCT(B2:B5, C2:C5) = 0.30 × 14% + 0.25 × 11% + 0.25 × 16% + 0.20 × 9% = 12.75%.",
            "Tempting but wrong: weighted average of the sigmas = 5.4% + 3.5% + 5.5% + 2.0% = 16.4%.",
            "Covariance of ABC and PQR = 0.65 × 0.18 × 0.22 = 0.02574. Covariance of ABC and LMN = -0.12 × 0.18 × 0.10 = -0.00216.",
            "MMULT twice with the full covariance matrix: portfolio variance = 0.0146.",
            "SQRT(0.0146) = 0.1208."
          ],
          result: "Return 12.75%, risk 12.08%. The risk is below the 16.4% average and below the 15% to 18% sigma of the Nifty 50."
        },
        table: {
          headers: ["Covariance", "ABC", "XYZ", "PQR", "LMN"],
          rows: [
            ["ABC", "0.0324", "0.0083", "0.0257", "-0.0022"],
            ["XYZ", "0.0083", "0.0196", "—", "0.0099"],
            ["PQR", "0.0257", "—", "0.0484", "—"],
            ["LMN", "-0.0022", "0.0099", "—", "0.0100"]
          ]
        },
        visual: {
          widget: "bar",
          title: "The four-stock portfolio is less risky than any average of its parts",
          caption: "Annual sigma of each stock, the weighted average of the sigmas, the Nifty 50, and the portfolio from the matrix method.",
          conceptIds: ["c.matrix-portfolio-variance", "c.ex-four-stock-portfolio"],
          alt: "Horizontal bars of annual risk: LMN 10%, XYZ 14%, ABC 18%, PQR 22%, weighted average 16.4%, Nifty 50 low end 15%, portfolio 12.08%. The portfolio bar is the highlight.",
          params: {
            categories: ["LMN alone", "XYZ alone", "ABC alone", "PQR alone", "Weighted average of σ", "Nifty 50, low end", "Four-stock portfolio"],
            values: [10, 14, 18, 22, 16.4, 15, 12.08],
            role: "risk",
            highlight: "Four-stock portfolio",
            format: "pct",
            digits: 2,
            xLabel: "Annual risk, σ (%)"
          }
        },
        pitfalls: [
          "Instructor stress: the summary calls portfolio variance with the matrix method the major emphasis of the week. Matrix algebra is not a prerequisite. Follow the steps.",
          "The portfolio variance (0.0146) is an intermediate number. Interpret the sigma (12.08%), not the variance.",
          "The transcript does not read out two correlations (XYZ-PQR and PQR-LMN). The four given pairs and the diagonal give 0.01341. The two other pairs add the rest, about 0.0012.",
          "ABC and LMN have a negative covariance because their correlation is negative.",
          "In the live class the instructor says \"standard deviation is the square of the variance\". It is the square root."
        ],
        connectsNote: "The two-asset formula of Week 5 is the 2 × 2 case of this matrix."
      },
      {
        id: "w06-asset-allocation",
        conceptIds: ["c.asset-allocation"],
        heading: "Asset allocation: the most important investment decision",
        body: {
          what: "Asset allocation is the split of money across asset classes to match the goals, horizon, and risk tolerance of an investor.",
          why: "Brinson, Hood, and Beebower (1986) found that asset allocation explains more than 90% of the variation in long-term portfolio returns. Stock picking, market timing, and trading explain less than 10%.",
          how: [
            "Decide the mix across classes first. Pick stocks inside each class later.",
            "Use every tool of the module: return and risk, correlation, the frontier, and CAPM with beta.",
            "Allocation is the choice of your point on the efficient frontier."
          ]
        },
        example: {
          title: "Packing a bag",
          given: "A bag has four compartments.",
          steps: ["For mountains in December, pack mostly warm clothes.", "For a beach in summer, pack the opposite."],
          result: "The destination decides the packing. Your goals decide the mix of the four asset classes."
        },
        visual: {
          widget: "mermaid",
          title: "Every tool of Weeks 5 and 6 points to one decision: the mix",
          caption: "From the asset allocation lesson: allocation chooses your point on the frontier, and more equity gives a higher portfolio beta.",
          conceptIds: ["c.asset-allocation", "c.efficient-frontier", "c.portfolio-beta"],
          alt: "Risk and correlation set the efficient frontier. The frontier feeds asset allocation, and the mix sets beta.",
          code: "flowchart TD\n  RC[\"Risk and correlation\"] --> EF[\"Efficient frontier\"]\n  EF --> AA[\"Asset allocation\"]\n  AA --> B[\"The mix sets beta\"]\n  class RC,B ctx\n  class EF,AA ret"
        },
        pitfalls: [
          "The hours spent to find the next Infosys matter far less than the calm decision on the split across classes.",
          "The heavier your equity, the higher your portfolio beta."
        ]
      },
      {
        id: "w06-asset-classes",
        conceptIds: ["c.asset-classes", "c.allocation-golden-rule"],
        heading: "Four major asset classes, and no class wins every season",
        body: {
          what: "The four major asset classes are equity, debt, gold, and real estate. Each has its own return and risk profile.",
          why: "No class is perfect. The highest return carries the highest risk, and gold often rises when equity falls. Thus investors combine the classes.",
          how: [
            "Equity for growth. Debt for stability. Gold as a diversifier. Real estate for income.",
            "<b>Golden rule:</b> no asset class wins in every market season. You cannot predict the season, so hold a mix that works in all of them."
          ]
        },
        table: {
          headers: ["Class", "Return", "Risk", "Source of return", "Key trait"],
          rows: [
            ["Equity (stocks)", "12% to 18%", "High", "Price rise and dividends", "Strongest long-run wealth creator"],
            ["Debt (bonds, FDs)", "6% to 10%", "Low", "Fixed interest", "Stable, limited upside"],
            ["Gold", "8% to 12%", "Medium", "Store of value", "Often rises when equity falls"],
            ["Real estate (property, REITs)", "8% to 15%", "Medium to high", "Rent and capital rise", "Relatively illiquid"]
          ]
        },
        visual: {
          widget: "table",
          title: "Each market season has a different leader",
          caption: "The golden rule of allocation, from the lesson.",
          conceptIds: ["c.allocation-golden-rule", "c.asset-classes"],
          alt: "Table of four seasons. Equity leads in a bull market, debt and gold in a recession, gold and real estate in high inflation, and gilt bonds in a crisis.",
          headers: ["Season", "Leader", "Why"],
          rows: [
            ["Bull market", "Equity", "Optimism drives stock gains"],
            ["Recession", "Debt and gold", "Caution favours defensive assets"],
            ["High inflation", "Gold and real estate", "Real assets hold their value"],
            ["Crisis", "Gilt bonds", "The safe haven when fear dominates"]
          ]
        },
        pitfalls: [
          "Equity and gold have low correlation, which makes them good partners.",
          "The return ranges are typical long-run figures from the lesson, not promises."
        ],
        connectsNote: "Week 5 ranks asset classes on the risk ladder. Week 7 opens the debt class with bonds."
      },
      {
        id: "w06-allocation-framework",
        conceptIds: ["c.allocation-framework", "c.ex-life-stage-allocation", "c.age-rule"],
        heading: "Your mix: four questions, three life stages, one rule of thumb",
        body: {
          what: [
            "The <b>allocation decision framework</b> asks four personal questions before you allocate: goal, horizon, risk tolerance, and constraints.",
            "The <b>age rule of thumb</b> sets the equity share at 100 minus your age."
          ],
          why: "Different answers give different portfolios. The older you are, the less time you have to recover from a downturn, so you reduce equity.",
          how: [
            "Goal: the return that you need, which sets the risk that you must take. Example: Rs 5 crore in 25 years.",
            "Horizon: a long horizon can hold through downturns. A short one needs stability.",
            "Risk tolerance: can you live through a 30% crash? Example: moderate.",
            "Constraints: liquidity, tax, legal, and ethical limits. Example: keep Rs 2 lakh liquid for emergencies.",
            "Start from 100 minus age. With longer lives and higher inflation, planners also use 110 or 120 minus age."
          ]
        },
        formula: [{ label: "Age rule of thumb", latex: "\\text{Equity share (\\%)} = 100 - \\text{age}" }],
        example: {
          title: "Age rule at three ages",
          given: "Equity share = 100 - age.",
          steps: ["Age 25: 100 - 25 = 75% equity.", "Age 45: 100 - 45 = 55% equity.", "Age 60: 100 - 60 = 40% equity."],
          result: "Equity falls by 10% for each 10 years of age."
        },
        table: {
          headers: ["Investor", "Risk and horizon", "Equity", "Debt", "Gold", "Real estate"],
          rows: [
            ["Age 25, young professional", "High risk, long horizon", "70%", "15%", "10%", "Not given"],
            ["Age 45, middle-aged", "Moderate risk, medium horizon", "50%", "25%", "15%", "10%"],
            ["Age 65, retired", "Low risk, short horizon", "20%", "55%", "15%", "10%"]
          ]
        },
        visual: {
          widget: "line",
          title: "Every version of the rule cuts equity as you age",
          caption: "Equity share under 100, 110, and 120 minus age, with the three example investors of the lesson.",
          conceptIds: ["c.age-rule", "c.ex-life-stage-allocation"],
          alt: "Three parallel falling lines for 100, 110, and 120 minus age, from 75%, 85%, and 95% at age 25. The example investors fall from 70% at 25 to 50% at 45 and 20% at 65.",
          params: {
            x: [25, 35, 45, 55, 65],
            series: [
              { label: "100 minus age", values: [75, 65, 55, 45, 35] },
              { label: "110 minus age", values: [85, 75, 65, 55, 45] },
              { label: "120 minus age", values: [95, 85, 75, 65, 55] },
              { label: "Examples", values: [70, null, 50, null, 20], role: "context" }
            ],
            xLabel: "Age (years)",
            yLabel: "Equity share (%)",
            yFormat: "pct",
            digits: 0,
            zero: true,
            emphasis: 0
          }
        },
        pitfalls: [
          "Instructor stress: treat the age rule as a rough guide, not a precise formula.",
          "The age-25 mix (70% + 15% + 10%) adds up to 95%. The lesson gives no fourth figure. A 5% real estate share completes it.",
          "The retiree still holds 20% equity, to protect against inflation."
        ]
      }
    ]
  },
  quick: {
    keyIdeas: [
      "<b>Analyse returns, not prices.</b> <b>Regression beta</b> is the slope of stock returns (y) on Nifty 50 returns (x): =SLOPE(stock, market). ABC has beta 1.4.",
      "The <b>security market line</b> plots CAPM: intercept \\(R_f\\), slope \\(E(R_m) - R_f\\). Above the line, a stock is undervalued and its price rises. Below, it is overvalued.",
      "<b>Value as present value of future cash flows</b>: the cash flow is given, and CAPM gives the <b>discount rate</b>. Higher r, lower value.",
      "<b>Risk-adjusted performance</b>: judge a return against its risk. Return is a weighted average, but risk is not.",
      "<b>Portfolio beta</b> is the weighted average of betas. <b>Jensen's alpha</b> = actual return - CAPM return. The <b>Sharpe ratio</b> and the <b>Treynor ratio</b> divide excess return by sigma and by beta.",
      "<b>Sharpe versus Treynor</b>: use Sharpe for your entire wealth, Treynor for one slice of a diversified holding.",
      "The <b>correlation matrix</b> holds every pair: diagonal 1.00, symmetric, n(n - 1)/2 pairs. <b>Covariance</b> = \\(\\rho\\sigma_i\\sigma_j\\). <b>Multi-asset portfolio variance</b> uses MMULT and TRANSPOSE, then SQRT.",
      "<b>Asset allocation</b> explains more than 90% of long-term outcomes. The <b>four major asset classes</b> are equity, debt, gold, and real estate. <b>Age rule of thumb</b>: equity = 100 - age."
    ],
    formulas: [
      { label: "Security characteristic line", latex: "R_i = \\alpha + \\beta\\,R_m" },
      { label: "Value equation", latex: "V_0 = \\sum_{t=1}^{T} \\frac{CF_t}{(1+r)^t}, \\qquad r = R_f + \\beta\\,(E(R_m) - R_f)" },
      { label: "Portfolio beta", latex: "\\beta_p = \\sum_i w_i\\,\\beta_i" },
      { label: "Jensen's alpha", latex: "\\alpha_p = R_p - [R_f + \\beta_p\\,(R_m - R_f)]" },
      { label: "Sharpe and Treynor", latex: "S_p = \\frac{R_p - R_f}{\\sigma_p}, \\qquad T_p = \\frac{R_p - R_f}{\\beta_p}" },
      { label: "Covariance and portfolio variance", latex: "\\text{Cov}(i,j) = \\rho_{ij}\\sigma_i\\sigma_j, \\qquad \\sigma_p^2 = \\mathbf{w}^{\\top}\\Sigma\\,\\mathbf{w}" },
      { label: "Unique pairs", latex: "\\text{pairs} = \\frac{n(n-1)}{2}" }
    ],
    traps: [
      "In SLOPE, the stock goes first (y) and the market second (x). Swap them and beta is wrong.",
      "Compare a stock with the SML return at its own beta, not with another stock.",
      "Sharpe divides by sigma. Treynor divides by beta. Nothing else differs.",
      "Alpha is the gap from the CAPM benchmark (14.4%), not from the market (13%).",
      "Do not average the sigmas (16.4%). The matrix method gives 12.08%. Do average the betas.",
      "Rs 1,000 at 30% for one year is Rs 769, not Rs 167."
    ],
    recall: [
      { q: "Rf = 6%, beta = 1.2, Rm = 13%, Rp = 18%. Find Jensen's alpha.", a: "CAPM benchmark = 6% + 1.2 × 7% = 14.4%. Alpha = 18% - 14.4% = +3.6%, so the manager added value." },
      { q: "ABC: 18% return, sigma 20%. XYZ: 16% return, sigma 12%. Rf = 6%. Which fund wins on Sharpe?", a: "ABC = 12 / 20 = 0.60. XYZ = 10 / 12 = 0.83. XYZ wins, although it earns less." },
      { q: "Weights 0.50, 0.30, 0.20 and betas 1.20, 0.80, 1.50. Find the portfolio beta.", a: "0.60 + 0.24 + 0.30 = 1.14." },
      { q: "A stock with beta 2 offers 28%. Rf = 6%, E(Rm) = 15%. Is it fairly priced?", a: "The SML asks 6% + 2 × 9% = 24%. The stock is above the line: undervalued, so its price will rise." },
      { q: "How many unique correlation pairs do 10 stocks have?", a: "10 × 9 / 2 = 45. Portfolio risk depends on every pair, thus the matrix method." }
    ]
  },
  chains: [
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
