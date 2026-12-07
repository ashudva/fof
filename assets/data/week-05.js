// Week 5 notes (pilot). Author: master agent. Sources: week-05/transcripts.md, lecture.txt, l14-l19 lesson HTML.
window.FIN_NOTES = window.FIN_NOTES || { weeks: {} };
window.FIN_NOTES.weeks["week-05"] = {
  week: 5,
  title: "Equity Portfolio Management (Part 1)",
  module: "Equity portfolio management",
  overview: "Why do investors hold portfolios and not one stock? This week turns a column of prices into return and risk, shows how correlation cuts portfolio risk, finds the efficient frontier, and prices risk with the Capital Asset Pricing Model (CAPM).",
  bigIdea: "Wealth comes from combining imperfect stocks with skill, not from finding one perfect stock. Diversification removes company-specific risk, and the market pays only for the systematic risk that remains.",
  detailed: {
    sections: [
      {
        id: "w05-portfolio",
        conceptIds: ["c.portfolio", "c.portfolio-theory"],
        heading: "Portfolio and portfolio theory",
        body: {
          what: "A portfolio is a selected collection of financial assets, put together for one objective. A portfolio of stocks only is an <b>equity portfolio</b>.",
          why: "If you have Rs 10 lakh, one stock with a bright future still carries the risk of that one company. Portfolio theory asks why rational investors spread their money, and how much risk the spread removes.",
          how: [
            "Judge each asset by what it adds to the risk of the whole portfolio, not by its risk alone.",
            "Combine assets that do not move perfectly together. Risk falls, and the expected return does not fall with it."
          ]
        },
        example: {
          title: "Three portfolios with one idea",
          steps: [
            "A photographer puts her finest images in one folder.",
            "An architect collects his best designs to win clients.",
            "An investor assembles stocks into one equity portfolio."
          ],
          result: "Each is a selected collection for an objective. In finance, the items are financial assets."
        },
        pitfalls: [
          "A portfolio is not \"many stocks\". It is a set chosen for an objective, with weights that you decide."
        ]
      },
      {
        id: "w05-return-and-risk",
        conceptIds: ["c.risk", "c.investment-horizon", "c.dominance", "c.risk-return-tradeoff"],
        heading: "Two questions for every investment: return and risk",
        body: {
          what: [
            "<b>Return</b> is the reward: how much you expect to gain.",
            "<b>Risk</b> is the uncertainty: the chance that the reward does not arrive, or that you lose.",
            "The <b>investment horizon</b> runs from time 0 (you decide and commit money) to time 1 (you see the realised return)."
          ],
          why: "Reward never travels alone. A sensible investor weighs the expected reward and the uncertainty around it, never the reward alone.",
          how: [
            "Picture risk as the spread of possible returns at time 1. A wide, flat bell curve is high risk. A tall, narrow one is low risk.",
            "<b>Dominance:</b> at equal expected return, the rational investor always picks the asset with the lower \\(\\sigma\\).",
            "<b>Risk-return trade-off:</b> higher risk must offer a higher expected return, or nobody holds it."
          ]
        },
        example: {
          title: "Same reward, different risk",
          given: "Option A: 12% expected return, high risk. Option B: 12% expected return, low risk.",
          steps: ["The rewards are equal.", "Option B gives the same reward for less uncertainty."],
          result: "Choose Option B. Option A is dominated."
        },
        visual: {
          widget: "bellCurve",
          title: "Same 12% average, but the wide curve can land almost anywhere",
          caption: "Two assets with the same expected return. The shaded band is one standard deviation each side of the mean. Move the slider to widen the high-risk curve.",
          conceptIds: ["c.risk", "c.standard-deviation", "c.dominance"],
          alt: "Two bell curves centred on 12%. The low-risk curve is tall and narrow. The high-risk curve is low and wide, so its outcomes spread much further.",
          params: {
            series: [
              { label: "Low risk", mean: 12, sd: 5, role: "return" },
              { label: "High risk", mean: 12, sd: 30, role: "risk" }
            ],
            xLabel: "Return at time 1 (%)",
            domain: [-90, 110],
            control: { series: 1, label: "σ of the high-risk asset", min: 8, max: 40, step: 1 }
          }
        },
        table: {
          headers: ["", "High-risk asset", "Low-risk asset"],
          rows: [
            ["Range of returns", "-90% to +200%", "-10% to +10%"],
            ["Bell curve", "Wide and flat", "Tall and narrow"],
            ["Sigma", "Large, uncertain", "Small, predictable"],
            ["Investor appeal", "Only if the reward is higher", "Preferred at equal reward"]
          ]
        },
        pitfalls: [
          "Risk is not \"losing money\". Risk is the spread of outcomes, up and down.",
          "The horizon can be minutes for a trader or decades for a retirement saver. The logic from time 0 to time 1 stays the same."
        ]
      },
      {
        id: "w05-market-data",
        conceptIds: ["c.market-data", "c.stylised-facts"],
        heading: "Why analysts watch the price",
        body: {
          what: "Market data is the share price and how it moves. Corporate data is statements, annual reports, and board minutes.",
          why: "Corporate data is slow, looks backward, and can be faked (Satyam). The price is live, measurable, and already holds the judgement of every investor.",
          how: [
            "Everybody gets the same price feed: exchanges (NSE, BSE), aggregators (Yahoo, Google, Screener), and brokers (Zerodha, Groww).",
            "Thus the edge is analysis, not access.",
            "Financial time series have four <b>stylised facts</b>: sequential (ordered in time), evenly spaced (one price per day), clustered (calm, then storm), and noisy (no clean pattern)."
          ]
        },
        table: {
          headers: ["Corporate data", "Market data"],
          rows: [["Statements, annual report, board minutes", "One number: the share price"], ["Slow and backward-looking", "Live"], ["Can be faked", "Prices in everything"], ["Hard to compare", "Measurable"]]
        },
        pitfalls: ["The course data for ABC Ltd ignores weekends and holidays. Real price series skip those days."]
      },
      {
        id: "w05-single-return",
        conceptIds: ["c.return", "c.roi", "c.expected-return"],
        heading: "From prices to return",
        body: {
          what: "A return is the percentage change in price over one period. The average return of many periods is the reward of the stock.",
          why: "Prices of different stocks are not comparable. Returns are. Return on investment (ROI) uses the same idea: what you gained, divided by what you put in.",
          how: [
            "Subtract the old price from the new price. Divide by the old price.",
            "15 prices give 14 returns, because the first day has no earlier price.",
            "Add the 14 returns and divide by 14 to get the arithmetic mean (Excel: AVERAGE)."
          ]
        },
        formula: [
          { label: "Single-period return", latex: "R_t = \\frac{P_t - P_{t-1}}{P_{t-1}}", where: ["\\(P_t\\): price today", "\\(P_{t-1}\\): price yesterday"] },
          { label: "ROI (live lecture)", latex: "ROI = \\frac{FV - PV}{PV} = \\frac{P_1 - P_0}{P_0}" },
          { label: "Average return", latex: "\\bar{R} = \\frac{1}{n}\\sum_{i=1}^{n} R_i" }
        ],
        example: {
          title: "ABC Ltd, 1 to 15 May",
          given: "1 May price Rs 100. 2 May price Rs 98.30. 15 daily prices in all.",
          steps: [
            "Return on 2 May = (98.30 - 100) / 100 = -1.70%.",
            "Do the same for each day: 14 returns.",
            "Average of the 14 returns = -1.23%."
          ],
          result: "Reward: on a typical day the stock lost about 1.23%."
        },
        pitfalls: [
          "The video shows -1.73% for 2 May. The formula gives (98.30 - 100) / 100 = -1.70%.",
          "Instructor stress: ROI is the gain over the investment. Rs 100 that becomes Rs 107 earns 7 / 100 = 7%, not 107 / 100.",
          "The lesson summary defines expected return as a probability-weighted average. The videos use the arithmetic mean of past returns as the estimate."
        ]
      },
      {
        id: "w05-sigma",
        conceptIds: ["c.standard-deviation", "c.variance", "c.ex-abc-return-risk"],
        heading: "Standard deviation (sigma): the number for risk",
        body: {
          what: "Standard deviation, \\(\\sigma\\), measures how widely returns spread around their average. Variance is \\(\\sigma^2\\).",
          why: "A picture of a wide bell is not enough. Finance needs one number to compare risk.",
          how: [
            "Subtract the mean from each return and square the result.",
            "Add the squares and divide by \\(n - 1\\) (sample data). This is the variance.",
            "Take the square root. Excel does all steps with STDEV on the returns."
          ]
        },
        formula: [
          { label: "Standard deviation (sample)", latex: "\\sigma = \\sqrt{\\frac{\\sum_{i=1}^{n}(R_i - \\bar{R})^2}{n-1}}" },
          { label: "Variance", latex: "\\sigma^2 = \\frac{\\sum_{i=1}^{n}(R_i - \\bar{R})^2}{n-1}" }
        ],
        example: {
          title: "Risk of ABC Ltd",
          given: "14 daily returns, mean -1.23%.",
          steps: ["In Excel, select the 14 returns and use =STDEV(range).", "Result: \\(\\sigma\\) = 1.66%."],
          result: "Reward -1.23% a day, risk 1.66% a day. Both are daily figures in the same unit."
        },
        pitfalls: [
          "Sigma has the same unit as the returns. A daily sigma is not an annual sigma.",
          "Divide by \\(n - 1\\), not \\(n\\), for a sample. With 14 returns, divide by 13.",
          "Standard deviation is the square root of variance, not its square."
        ]
      },
      {
        id: "w05-diversification",
        conceptIds: ["c.diversification", "c.unsystematic-risk", "c.systematic-risk", "c.total-risk", "c.diversification-graph"],
        heading: "Diversification: which risk goes away, and which stays",
        body: {
          what: [
            "<b>Unsystematic risk</b> (also: diversifiable, company-specific, unique, idiosyncratic) hits one firm at a time.",
            "<b>Systematic risk</b> (also: market, non-diversifiable) hits every stock at once.",
            "<b>Total risk</b> = systematic risk + unsystematic risk."
          ],
          why: "Company shocks are independent, so across many firms they cancel out. Market-wide forces push all stocks together, so nothing cancels them.",
          how: [
            "Add stocks: portfolio risk falls steeply at first, then flattens.",
            "Going from 1 to 10 stocks removes a large part of unsystematic risk. Going from 20 to 30 removes only a sliver.",
            "The curve settles on the systematic-risk floor and never goes below it."
          ]
        },
        visual: {
          widget: "diversification",
          title: "Risk falls fast for the first 10 stocks, then flattens on a floor",
          caption: "Illustrative numbers: one stock has 40% risk and the market floor is 15%. Move the slider to add stocks.",
          conceptIds: ["c.diversification-graph", "c.unsystematic-risk", "c.systematic-risk"],
          alt: "Portfolio risk falls from 40% with one stock to about 17% with 30 stocks. It approaches but never crosses the 15% systematic-risk floor.",
          params: { sigmaSystematic: 15, sigmaSingle: 40, maxN: 40, n: 10 }
        },
        table: {
          headers: ["", "Unsystematic risk", "Systematic risk"],
          rows: [
            ["Source", "One company", "The market as a whole"],
            ["Examples", "Scandal (Satyam, Enron), factory fire, failed launch, lawsuit", "RBI rate hike, budget, recession, crude oil move"],
            ["Scope", "One firm at a time", "Every stock at once"],
            ["On the graph", "The falling shaded band", "The flat floor"],
            ["Diversifiable?", "Yes", "No: the irreducible minimum"]
          ]
        },
        example: {
          title: "Concept check: 500 stocks, zero risk?",
          given: "An investor holds 500 NSE stocks and says her risk is zero.",
          steps: ["500 stocks remove almost all unsystematic risk.", "Interest rates, recessions, and oil prices still move all 500 stocks."],
          result: "She is wrong. Her risk falls to the systematic floor, never below it."
        },
        pitfalls: [
          "The fall is non-linear. Each new stock helps less than the one before it.",
          "The insight that diversification removes unique risk earned a Nobel Prize (Markowitz)."
        ]
      },
      {
        id: "w05-correlation",
        conceptIds: ["c.correlation"],
        heading: "Correlation: the engine of diversification",
        body: {
          what: "Correlation, \\(\\rho\\), measures how two return series move together. It runs from -1 (perfect opposite) through 0 (no relation) to +1 (perfect together).",
          why: "When two stocks do not move in step, a day that pulls one down can push the other up. Their swings partly cancel, so the combined path is smoother.",
          how: [
            "In Excel, use =CORREL(returns of A, returns of B).",
            "Always use returns, never prices.",
            "Correlation, each stock's return, and each stock's risk are set by the market. You do not control them."
          ]
        },
        table: {
          headers: ["Correlation", "Movement", "Diversification benefit"],
          rows: [["\\(\\rho = +1\\)", "Move perfectly together", "None"], ["\\(\\rho = 0\\)", "Unrelated", "Moderate"], ["\\(\\rho = -1\\)", "Move in opposite directions", "Maximum"]]
        },
        example: {
          title: "Two friends walking",
          steps: ["If one friend slows when the other speeds up, their combined pace is steadier.", "Infosys and Reliance: when tech sentiment sours, energy can hold firm."],
          result: "ABC and XYZ returns have \\(\\rho\\) = 0.33: they move together only weakly."
        },
        pitfalls: ["CORREL on prices gives a wrong, inflated number. Convert prices to returns first."]
      },
      {
        id: "w05-weights-return",
        conceptIds: ["c.portfolio-weights", "c.portfolio-expected-return"],
        heading: "Weights and portfolio return",
        body: {
          what: "A weight is the share of your money in one asset. Portfolio expected return is the weighted average of the assets' expected returns.",
          why: "Weights are the one lever that you control. This choice is <b>asset allocation</b>.",
          how: ["Divide the money in each asset by the total.", "Weights sum to 1 and are not negative (no short selling in this course).", "Multiply each expected return by its weight and add."]
        },
        formula: [
          { label: "Weights", latex: "w_i = \\frac{\\text{amount in asset } i}{\\text{total amount}}, \\qquad \\sum_i w_i = 1,\\ w_i \\ge 0" },
          { label: "Portfolio expected return", latex: "E(R_p) = w_A\\,E(R_A) + w_B\\,E(R_B)" }
        ],
        example: {
          title: "Rs 10,000 split across ABC and XYZ",
          given: "Rs 3,000 in ABC (mean -1.23%), Rs 7,000 in XYZ (mean -0.42%).",
          steps: ["\\(w_{ABC}\\) = 3,000 / 10,000 = 0.3 and \\(w_{XYZ}\\) = 0.7.", "\\(E(R_p)\\) = 0.3 × (-1.23%) + 0.7 × (-0.42%) = -0.369% - 0.294%."],
          result: "\\(E(R_p)\\) = -0.66%."
        }
      },
      {
        id: "w05-two-asset-risk",
        conceptIds: ["c.two-asset-portfolio-variance", "c.ex-abc-xyz-portfolio"],
        heading: "Two-asset portfolio risk",
        body: {
          what: "Portfolio risk depends on the weights, each asset's risk, and the correlation between the assets. It is not a weighted average of the risks.",
          why: "The correlation term lets the two stocks' shocks partly cancel. That is where the \"missing\" risk goes.",
          how: ["Square each weight times each sigma.", "Add the cross term \\(2\\rho w_A w_B \\sigma_A \\sigma_B\\).", "Take the square root."]
        },
        formula: [
          { label: "Two-asset portfolio risk", latex: "\\sigma_p = \\sqrt{w_A^2\\sigma_A^2 + w_B^2\\sigma_B^2 + 2\\rho_{AB}\\,w_A w_B\\,\\sigma_A\\sigma_B}" },
          { label: "Special case: no diversification", latex: "\\rho_{AB} = 1 \\;\\Rightarrow\\; \\sigma_p = w_A\\sigma_A + w_B\\sigma_B" }
        ],
        example: {
          title: "Risk of the 30/70 ABC-XYZ portfolio",
          given: "\\(w_A\\) = 0.3, \\(\\sigma_A\\) = 1.66%. \\(w_B\\) = 0.7, \\(\\sigma_B\\) = 2.07%. \\(\\rho\\) = 0.33.",
          steps: [
            "\\(w_A^2\\sigma_A^2\\) = 0.09 × 2.7556 = 0.2480.",
            "\\(w_B^2\\sigma_B^2\\) = 0.49 × 4.2849 = 2.0996.",
            "Cross term = 2 × 0.33 × 0.3 × 0.7 × 1.66 × 2.07 = 0.4762.",
            "\\(\\sigma_p = \\sqrt{0.2480 + 2.0996 + 0.4762} = \\sqrt{2.8238}\\)."
          ],
          result: "\\(\\sigma_p\\) = 1.68%, below both averages of the two risks."
        },
        visual: {
          widget: "bar",
          title: "The portfolio is less risky than either average of its parts",
          caption: "Daily risk of ABC, XYZ, and the 30/70 portfolio, against the two averages that intuition expects.",
          conceptIds: ["c.two-asset-portfolio-variance", "c.correlation"],
          alt: "Bar chart. ABC 1.66%, XYZ 2.07%, simple average 1.87%, weighted average 1.95%, portfolio 1.68%. The portfolio bar is the highlight.",
          params: {
            categories: ["ABC alone", "XYZ alone", "Simple average", "Weighted average (30/70)", "Portfolio (30/70)"],
            values: [1.66, 2.07, 1.865, 1.947, 1.68],
            highlight: "Portfolio (30/70)",
            role: "return",
            format: "pct",
            digits: 2,
            xLabel: "Daily risk, σ (%)"
          }
        },
        pitfalls: [
          "Return is a weighted average. Risk is not. Do not average the sigmas.",
          "The video says common sense expects \"roughly 1.66%\". The simple average of 1.66% and 2.07% is 1.865%, about 1.86% to 1.87%. The weighted average is 1.95%.",
          "70% of the money sits in the riskier stock, yet the portfolio risk (1.68%) is almost the same as ABC alone (1.66%)."
        ]
      },
      {
        id: "w05-efficient-frontier",
        conceptIds: ["c.efficient-frontier", "c.minimum-variance-portfolio", "c.ex-eleven-portfolios", "c.harry-markowitz"],
        heading: "Markowitz efficient frontier",
        body: {
          what: "The efficient frontier is the set of portfolios with the highest expected return for each level of risk. The minimum variance portfolio is its leftmost point.",
          why: "The same two stocks give hundreds of portfolios. Most are bad deals. The frontier shows where a rational investor stands, and where they never go.",
          how: [
            "Fix the returns, risks, and correlation. Change only the weights.",
            "Compute \\(E(R_p)\\) and \\(\\sigma_p\\) for each mix and plot risk (x) against return (y).",
            "The points trace a sideways bullet. The upper half is efficient. The lower half is dominated."
          ]
        },
        visual: {
          widget: "riskReturn",
          title: "Mixing ABC and XYZ cuts risk until about 66% ABC, then raises it again",
          caption: "The 11 sample portfolios A to K, from 100% XYZ to 100% ABC. Move the weight to trace the bullet. Move the correlation to see the curve bend.",
          conceptIds: ["c.efficient-frontier", "c.minimum-variance-portfolio", "c.correlation"],
          alt: "A bullet-shaped curve of risk against return for ABC and XYZ. The leftmost point, the minimum variance portfolio, is at about 66% ABC with 1.48% risk. The upper half, towards XYZ, is efficient.",
          params: {
            assets: [{ name: "ABC", ret: -1.23, sd: 1.66 }, { name: "XYZ", ret: -0.42, sd: 2.07 }],
            rho: 0.33,
            weight: 30,
            highlight: "D",
            controls: ["weight", "rho"],
            period: "daily"
          }
        },
        table: {
          headers: ["Portfolio", "ABC weight", "XYZ weight", "Return \\(E(R_p)\\)", "Risk \\(\\sigma_p\\)"],
          rows: [
            ["A", "0%", "100%", "-0.42%", "2.07%"], ["B", "10%", "90%", "-0.50%", "1.92%"], ["C", "20%", "80%", "-0.58%", "1.79%"],
            ["D", "30%", "70%", "-0.66%", "1.68%"], ["E", "40%", "60%", "-0.74%", "1.59%"], ["F", "50%", "50%", "-0.83%", "1.53%"],
            ["G", "60%", "40%", "-0.91%", "1.49%"], ["H", "70%", "30%", "-0.99%", "1.49%"], ["I", "80%", "20%", "-1.07%", "1.52%"],
            ["J", "90%", "10%", "-1.15%", "1.57%"], ["K", "100%", "0%", "-1.23%", "1.66%"]
          ]
        },
        example: {
          title: "Why nobody picks portfolio J",
          given: "E (40% ABC): risk 1.59%, return -0.74%. J (90% ABC): risk 1.57%, return -1.15%.",
          steps: ["E and J have about the same risk.", "E gives a higher return."],
          result: "J is dominated. It sits below E on the lower half of the bullet."
        },
        pitfalls: [
          "The whole curve sits below zero only because ABC and XYZ had negative average returns in this window. With positive returns the same bullet floats above the axis.",
          "The minimum variance point is between G and H (at about 66% ABC). It splits efficient from dominated.",
          "Harry Markowitz (1927 to 2023) published \"Portfolio Selection\" in 1952, a 14-page paper. He got the Nobel Prize in Economics in 1990."
        ]
      },
      {
        id: "w05-market-portfolio",
        conceptIds: ["c.market-portfolio", "c.passive-investing"],
        heading: "The market portfolio and passive investing",
        body: {
          what: "The market portfolio holds all risky assets, each weighted by its market capitalisation.",
          why: "It is the end point of diversification. Unsystematic risk goes to zero and only systematic risk remains. In theory, every rational investor wants to hold it.",
          how: ["Real-world proxy: an index fund on the Nifty 50 or Sensex (India) or the S&P 500 (US).", "Holding the index is <b>passive investing</b>: you hold everything, you do not pick stocks."]
        },
        pitfalls: ["The market portfolio still has risk: all of it systematic."]
      },
      {
        id: "w05-risk-free-asset",
        conceptIds: ["c.risk-free-asset", "c.risk-return-hierarchy", "c.stocks-vs-bonds-risk"],
        heading: "From the live class: the risk ladder and the risk-free asset",
        body: {
          what: [
            "Asset classes form a ladder: higher risk, higher required return.",
            "At the bottom is the <b>risk-free asset</b>: a government bond with guaranteed interest and principal. Its \\(\\sigma = 0\\)."
          ],
          why: "The government does not default because it can print currency. Thus its bond pays the minimum return in the economy, \\(R_f\\), which roughly compensates for inflation.",
          how: [
            "Plot risk (\\(\\sigma\\)) on x and return on y. The relationship has a positive slope.",
            "The line starts at the intercept \\(R_f\\), where \\(\\sigma = 0\\).",
            "A company's stock is riskier than its own bond. Bondholders get fixed, known cash flows. Shareholders are residual owners: they get what is left after all expenses and interest."
          ]
        },
        visual: {
          widget: "bar",
          title: "Each step down the risk ladder asks for a lower return",
          caption: "The class example, with illustrative numbers from the live lecture. The risk-free asset is the floor of the ladder.",
          conceptIds: ["c.risk-return-hierarchy", "c.risk-free-asset"],
          alt: "Horizontal bars of required return: very high risk 35%, high 30%, moderate 25%, low 10%, very low 8%, risk-free 6%.",
          params: { categories: ["Very high risk", "High risk", "Moderate risk", "Low risk", "Very low risk", "Risk-free (G-Sec)"], values: [35, 30, 25, 10, 8, 6], role: "safe", highlight: "Risk-free (G-Sec)", format: "pct", digits: 0, xLabel: "Required return (%)" }
        },
        pitfalls: [
          "Instructor stress: risk-free assets are defined by \\(\\sigma = 0\\). On the risk-return graph, \\(R_f\\) is the intercept.",
          "Instructor stress: the ranking of returns must match the ranking of risk. A low-risk class that pays more than a high-risk class breaks the theory.",
          "Revise intercept and slope from school maths. Weeks 5 and 6 use them all the time."
        ]
      },
      {
        id: "w05-beta",
        conceptIds: ["c.beta", "c.beta-vs-standard-deviation"],
        heading: "Beta: the risk that the market pays for",
        body: {
          what: "Beta, \\(\\beta\\), measures how much a stock moves when the market moves. It is systematic risk relative to the market.",
          why: "Sigma is total risk, including the wobble that diversification cancels. A diversified investor carries only systematic risk, so beta is the right risk measure.",
          how: [
            "Regress stock returns (y) on market returns (x). Beta is the slope of this <b>security characteristic line</b>.",
            "In Excel: =SLOPE(stock returns, market returns). Stock returns go first.",
            "A steep line reacts strongly to the market. A shallow line barely moves."
          ]
        },
        formula: [{ label: "Beta in Excel", latex: "\\beta = \\text{SLOPE}(R_{\\text{stock}},\\ R_{\\text{market}})" }],
        table: {
          headers: ["Beta", "Behaviour", "Examples from the lesson"],
          rows: [
            ["\\(\\beta > 1\\)", "Aggressive: amplifies market moves both ways", "Small caps, metals, real estate"],
            ["\\(\\beta = 1\\)", "Moves with the market", "Diversified large cap, index fund"],
            ["\\(0 < \\beta < 1\\)", "Defensive: mutes the swings", "FMCG, pharma, utilities"],
            ["\\(\\beta < 0\\)", "Insurance: moves against the market", "Gold ETF"]
          ]
        },
        pitfalls: [
          "Swap the SLOPE arguments and beta is wrong. Stock first (y), market second (x).",
          "Standard deviation = total risk of one stock alone. Beta = systematic risk. CAPM pays only for beta."
        ]
      },
      {
        id: "w05-capm",
        conceptIds: ["c.capm", "c.risk-free-rate", "c.market-risk-premium", "c.risk-premium", "c.ex-capm-required-return", "c.ex-solve-for-beta"],
        heading: "Capital Asset Pricing Model (CAPM)",
        body: {
          what: "CAPM gives the required (expected) return of an asset from three inputs: the risk-free rate, the market return, and the asset's beta.",
          why: "It answers the oldest question in finance: how much extra return must a stock pay for its risk? A 7% fixed deposit pays for time. An 18% stock pays for the risk that you agree to carry.",
          how: [
            "Golden rule: expected return = risk-free rate (reward for waiting) + risk premium (reward for risk).",
            "Market risk premium = \\(E(R_m) - R_f\\). The stock's risk premium = \\(\\beta\\) × market risk premium.",
            "Indian inputs: \\(R_f\\) from the 91-day T-bill or 10-year G-Sec yield (RBI). \\(E(R_m)\\) from Nifty 50 history (about 12% to 15%).",
            "The argument comes from Markowitz (1952), and Sharpe, Lintner, and Mossin finished it in the 1960s."
          ]
        },
        formula: [
          { label: "CAPM", latex: "E(R_i) = R_f + \\beta_i\\,\\big(E(R_m) - R_f\\big)", where: ["\\(R_f\\): risk-free rate", "\\(E(R_m)\\): expected market return", "\\(\\beta_i\\): beta of the asset", "\\(E(R_i)\\): required return (the output)"] },
          { label: "Solve for beta", latex: "\\beta_i = \\frac{E(R_i) - R_f}{E(R_m) - R_f}" }
        ],
        example: {
          title: "Required return for a stock with beta 1.2",
          given: "\\(R_f\\) = 6%, \\(E(R_m)\\) = 15%, \\(\\beta\\) = 1.2.",
          steps: ["Market risk premium = 15% - 6% = 9%.", "Stock risk premium = 1.2 × 9% = 10.8%.", "\\(E(R_i)\\) = 6% + 10.8%."],
          result: "Required return = 16.8%. Beta 1.2 means 20% more systematic risk than the market."
        },
        visual: {
          widget: "sml",
          title: "Required return rises in a straight line with beta",
          caption: "CAPM with Rf = 6% and E(Rm) = 15%. Move beta to read the required return. The second worked example (beta 2.0, 24%) is marked.",
          conceptIds: ["c.capm", "c.beta", "c.risk-free-rate"],
          alt: "A straight line from 6% at beta 0 through the market at beta 1 and 15%. At beta 1.2 the required return is 16.8%. At beta 2.0 it is 24%.",
          params: { rf: 6, rm: 15, beta: 1.2, betaMin: -0.5, betaMax: 2.2, points: [{ label: "Check 2: β = 2.0, 24%", beta: 2 }] }
        },
        pitfalls: [
          "Check 2: \\(R_f\\) = 6%, \\(E(R_m)\\) = 15%, \\(E(R_i)\\) = 24%. Then \\(\\beta\\) = (24 - 6) / (15 - 6) = 18 / 9 = 2.0.",
          "Do not add the market return to the premium. The premium is \\(\\beta\\) times the <i>excess</i> market return, \\(E(R_m) - R_f\\).",
          "The lesson takes a 9% market risk premium. History in India gives about 5% to 8%.",
          "Check 1: two portfolios with 1.09% return, one at 0.10 risk and one at 2.49 risk. The higher-risk one is dominated."
        ],
        connectsNote: "Next week, the line on this chart becomes the security market line, and CAPM gives the discount rate for valuation."
      },
      {
        id: "w05-time-value",
        conceptIds: ["c.time-value-of-money", "c.present-value", "c.future-value", "c.compounding", "c.discounting", "c.simple-interest", "c.compound-interest", "c.reinvestment-assumption", "c.solving-for-r", "c.ex-compounding-10000"],
        heading: "From the live class: time value of money",
        body: {
          what: [
            "<b>Time value of money:</b> Rs 100 today is worth more than Rs 100 in the future.",
            "<b>Present value (PV)</b> is the value at \\(t = 0\\). <b>Future value (FV)</b> is the value at \\(t = n\\)."
          ],
          why: "Money received earlier can be invested at once to earn a return. The instructor calls this the first principle of finance and the gateway to everything that follows.",
          how: [
            "<b>Compounding</b> moves money forward: multiply by \\((1 + r)^n\\).",
            "<b>Discounting</b> moves money back: divide by \\((1 + r)^n\\).",
            "<b>Simple interest</b> earns on the principal only. <b>Compound interest</b> earns interest on interest.",
            "<b>Reinvestment assumption:</b> every interim cash flow is reinvested at the same rate until maturity. All valuers use this assumption.",
            "Every TVM problem gives 3 of the 4 values (PV, FV, r, n). Solve for the fourth."
          ]
        },
        formula: [
          { label: "Compounding", latex: "FV_n = PV\\,(1+r)^n" },
          { label: "Discounting", latex: "PV = \\frac{FV_n}{(1+r)^n}" },
          { label: "Simple interest", latex: "FV_n = PV\\,(1 + n\\,r)" },
          { label: "Solve for the annual rate", latex: "r = \\left(\\frac{FV_n}{PV}\\right)^{1/n} - 1" }
        ],
        example: {
          title: "Rs 10,000 at 7% a year",
          given: "PV = Rs 10,000, r = 7%.",
          steps: [
            "Year 1: 10,000 × 1.07 = Rs 10,700. Year 2: Rs 11,449. Year 3: Rs 12,250.43.",
            "Discounting: Rs 1,00,000 needed at \\(t = 3\\) is worth 1,00,000 / 1.07³ = Rs 81,630 today.",
            "Solving for r: (12,250.43 / 10,000)^(1/3) - 1 = 7% a year."
          ],
          result: "The 7% is an annual rate, not a rate for the full 3 years."
        },
        visual: {
          widget: "growth",
          title: "Interest on interest pulls compound growth away from simple growth",
          caption: "Rs 10,000 invested for 10 years. Move the rate to see the gap widen.",
          conceptIds: ["c.compounding", "c.compound-interest", "c.simple-interest"],
          alt: "Two lines from Rs 10,000. At 7% for 10 years, compound growth reaches Rs 19,672 and simple growth reaches Rs 17,000.",
          params: { pv: 10000, rate: 7, years: 10, showSimple: true }
        },
        pitfalls: [
          "Instructor stress: when you solve for r, the answer is the annual rate. It is not spread over the n years.",
          "Instructor stress: understand why today is better before you move on. Most later errors come from this step.",
          "The lecture says Rs \"10,007\" for year 1. The correct value is Rs 10,700. The lecture says Rs 81,629. Rounded, the value is Rs 81,630.",
          "The course uses annual periods only. EMI calculations are not part of this course."
        ],
        connectsNote: "Week 7 owns these ideas and uses them to price bonds."
      }
    ]
  },
  quick: {
    keyIdeas: [
      "Every investment has a <b>return</b> (reward) and a <b>risk</b> (uncertainty). <b>Dominance and efficient choice</b>: at equal return, choose the lower \\(\\sigma\\).",
      "<b>Return</b> = (P1 - P0) / P0. The <b>expected return</b> is the average of the returns. <b>Standard deviation</b> (\\(\\sigma\\)) measures risk.",
      "<b>Diversification</b> removes <b>unsystematic risk</b>. <b>Systematic risk</b> is the floor that no number of stocks removes.",
      "<b>Correlation</b> below +1 makes portfolio risk lower than the average of the assets' risks. <b>Portfolio weights</b> are the only lever you control.",
      "The <b>efficient frontier</b> is the upper half of the risk-return bullet. Its leftmost point is the <b>minimum variance portfolio</b>.",
      "The <b>market portfolio</b> (index fund) has only systematic risk. <b>Beta</b> measures that risk.",
      "<b>CAPM:</b> required return = <b>risk-free rate</b> + beta × <b>market risk premium</b>. The <b>risk premium</b> pays for risk, \\(R_f\\) pays for time.",
      "Live class: <b>time value of money</b>. <b>Compounding</b> (<b>compound interest</b>) and <b>discounting</b> link <b>present value</b> and <b>future value</b>, under the <b>reinvestment assumption</b>. <b>Solving for the rate of return</b> gives an annual rate. The <b>risk-free asset</b> has \\(\\sigma = 0\\). <b>Risk-return trade-off</b>: more risk, more required return."
    ],
    formulas: [
      { label: "Return", latex: "R_t = \\frac{P_t - P_{t-1}}{P_{t-1}}" },
      { label: "Standard deviation", latex: "\\sigma = \\sqrt{\\frac{\\sum (R_i - \\bar{R})^2}{n-1}}" },
      { label: "Portfolio return", latex: "E(R_p) = w_A E(R_A) + w_B E(R_B)" },
      { label: "Two-asset portfolio risk", latex: "\\sigma_p = \\sqrt{w_A^2\\sigma_A^2 + w_B^2\\sigma_B^2 + 2\\rho_{AB} w_A w_B \\sigma_A\\sigma_B}" },
      { label: "CAPM", latex: "E(R_i) = R_f + \\beta_i\\,(E(R_m) - R_f)" },
      { label: "Compounding and discounting", latex: "FV_n = PV(1+r)^n, \\qquad PV = \\frac{FV_n}{(1+r)^n}" }
    ],
    traps: [
      "Do not average the sigmas. Portfolio risk includes the correlation term and is lower.",
      "Use returns, not prices, in CORREL and SLOPE. In SLOPE, the stock goes first.",
      "500 stocks do not give zero risk. Systematic risk stays.",
      "Sigma is total risk. CAPM pays only for beta (systematic risk).",
      "The CAPM premium is beta × (E(Rm) - Rf), not beta × E(Rm).",
      "Return on investment (ROI) is the gain over the investment: Rs 100 to Rs 107 is 7%, not 107%."
    ],
    recall: [
      { q: "ABC has mean -1.23% and \\(\\sigma\\) 1.66%. XYZ has -0.42% and 2.07%. \\(\\rho\\) = 0.33. Give the return and risk of a 30/70 portfolio.", a: "Return = 0.3 × (-1.23%) + 0.7 × (-0.42%) = -0.66%. Risk = \\(\\sqrt{0.248 + 2.100 + 0.476}\\) = 1.68%, below both averages of the two risks." },
      { q: "An investor holds 500 stocks and says that her risk is zero. Is she correct?", a: "No. She removed almost all unsystematic risk. Systematic risk (rates, recession, oil) stays as a floor." },
      { q: "Rf = 6%, E(Rm) = 15%, beta = 1.2. What is the required return?", a: "6% + 1.2 × (15% - 6%) = 6% + 10.8% = 16.8%." },
      { q: "Why is beta, not standard deviation, the right risk measure for a diversified investor?", a: "Standard deviation is total risk. Diversification removes the unsystematic part, so only systematic risk, measured by beta, remains and is paid for." },
      { q: "What separates the efficient half of the frontier from the dominated half?", a: "The minimum variance portfolio. Above it, each portfolio has the highest return for its risk. Below it, another portfolio gives more return at the same risk." }
    ]
  },
  chains: [
    {
      id: "w05-correlation-falls",
      title: "If the correlation between the two stocks falls",
      topic: "Portfolio risk and return",
      steps: [
        { id: "c.correlation", label: "Correlation \\(\\rho_{AB}\\)", dir: "down" },
        { id: "c.two-asset-portfolio-variance", label: "Cross term", dir: "down", via: "2\\rho_{AB}\\,w_A w_B\\,\\sigma_A\\sigma_B", why: "The cross term is the only part of the formula that holds \\(\\rho\\)." },
        { id: "c.two-asset-portfolio-variance", label: "Portfolio risk \\(\\sigma_p\\)", dir: "down", via: "\\sigma_p = \\sqrt{w_A^2\\sigma_A^2 + w_B^2\\sigma_B^2 + 2\\rho_{AB}\\,w_A w_B\\,\\sigma_A\\sigma_B}", why: "The other two terms do not change." },
        { id: "c.efficient-frontier", label: "Frontier bullet", dir: "shift", why: "Every mix moves to the left, so the bullet bends further left." }
      ],
      holds: "The weights, the two sigmas, and the two expected returns stay the same.",
      trap: "The expected return \\(E(R_p)\\) does not change. Correlation changes risk only.",
      exam: {
        kind: "numerical",
        q: "The 30/70 ABC-XYZ portfolio has \\(\\sigma_p\\) = 1.68% at \\(\\rho\\) = 0.33 (\\(\\sigma_A\\) = 1.66%, \\(\\sigma_B\\) = 2.07%). Find \\(\\sigma_p\\) at \\(\\rho\\) = 0 and at \\(\\rho\\) = 1.",
        a: "At \\(\\rho\\) = 0 the cross term is 0: \\(\\sigma_p = \\sqrt{0.2480 + 2.0996} = \\sqrt{2.3476}\\) = 1.53%. At \\(\\rho\\) = 1: \\(\\sigma_p\\) = 0.3 × 1.66% + 0.7 × 2.07% = 1.95%, the weighted average. The return stays at -0.66% in both cases."
      }
    },
    {
      id: "w05-weight-shifts",
      title: "If you move money from XYZ to ABC",
      topic: "Portfolio risk and return",
      steps: [
        { id: "c.portfolio-weights", label: "Weight in ABC \\(w_A\\)", dir: "up" },
        { id: "c.portfolio-expected-return", label: "Expected return \\(E(R_p)\\)", dir: "down", via: "E(R_p) = w_A E(R_A) + w_B E(R_B)", why: "ABC has the lower mean (-1.23% against -0.42%). The return moves in a straight line." },
        { id: "c.minimum-variance-portfolio", label: "Portfolio risk \\(\\sigma_p\\)", dir: "mixed", why: "Risk falls until about 66% ABC, the minimum variance point. After that, risk rises toward 1.66%." },
        { id: "c.efficient-frontier", label: "Position on the frontier", dir: "shift", why: "Past 66% ABC, the mix is on the dominated lower half." }
      ],
      holds: "The returns, sigmas, and correlation of the two stocks stay the same.",
      trap: "Return is linear in the weights. Risk is not.",
      exam: {
        kind: "numerical",
        q: "The weight in ABC goes from 30% to 90%. Find the new expected return. Is the move sensible?",
        a: "\\(E(R_p)\\) = 0.9 × (-1.23%) + 0.1 × (-0.42%) = -1.15% (portfolio J). J has a risk of 1.57%. Portfolio E (40% ABC) has about the same risk (1.59%) and a higher return (-0.74%). J is dominated, so the move is not sensible."
      }
    },
    {
      id: "w05-more-stocks",
      title: "If you add more stocks to the portfolio",
      topic: "Portfolio risk and return",
      steps: [
        { id: "c.diversification", label: "Number of stocks", dir: "up" },
        { id: "c.unsystematic-risk", label: "Unsystematic risk", dir: "down", why: "Company-specific shocks cancel each other." },
        { id: "c.total-risk", label: "Total risk", dir: "down", via: "\\text{Total risk} = \\text{systematic} + \\text{unsystematic}", why: "Total risk falls toward a floor." },
        { id: "c.systematic-risk", label: "Systematic risk (the floor)", dir: "same", why: "Rates, recession, and oil hit all stocks together." },
        { id: "c.beta", label: "Risk that earns a premium", dir: "same", why: "The market pays only for the risk that stays. Beta measures it." }
      ],
      holds: "The stocks are not perfectly correlated.",
      trap: "Diversification never takes risk to zero.",
      exam: {
        kind: "theory",
        q: "Stock P has \\(\\sigma\\) = 40%. Stock Q has \\(\\sigma\\) = 25%. An analyst says that P must have the higher required return. Is this true for a diversified investor?",
        a: "Not always. A diversified investor removes the unsystematic part of sigma. CAPM uses beta only. If Q has the higher beta, Q has the higher required return."
      }
    },
    {
      id: "w05-beta-rises",
      title: "If the beta of a stock rises",
      topic: "Portfolio risk and return",
      steps: [
        { id: "c.beta", label: "Beta \\(\\beta_i\\)", dir: "up" },
        { id: "c.risk-premium", label: "Risk premium", dir: "up", via: "\\beta_i\\,(E(R_m) - R_f)" },
        { id: "c.capm", label: "Required return \\(E(R_i)\\)", dir: "up", via: "E(R_i) = R_f + \\beta_i\\,(E(R_m) - R_f)" },
        { id: "c.discount-rate", label: "Discount rate", dir: "up", why: "Week 6 uses the CAPM return as the discount rate." },
        { id: "c.valuation-principle", label: "Value of the stock", dir: "down", via: "PV = \\frac{CF_n}{(1+r)^n}", why: "A higher rate shrinks the present value of every cash flow." }
      ],
      holds: "\\(R_f\\), \\(E(R_m)\\), and the cash flows stay the same.",
      trap: "The premium is \\(\\beta \\times (E(R_m) - R_f)\\), not \\(\\beta \\times E(R_m)\\).",
      exam: {
        kind: "numerical",
        q: "\\(R_f\\) = 6%, \\(E(R_m)\\) = 15%. Beta rises from 1.2 to 1.5. Find the new required return. A cash flow of Rs 1,000 is due in one year. By how much does its value fall?",
        a: "Old: 6% + 1.2 × 9% = 16.8%. New: 6% + 1.5 × 9% = 19.5%. Value: 1,000 / 1.168 = Rs 856.16, and 1,000 / 1.195 = Rs 836.82. The value falls by Rs 19.34."
      }
    },
    {
      id: "w05-risk-free-rises",
      title: "If the risk-free rate rises and the market return stays the same",
      topic: "Portfolio risk and return",
      steps: [
        { id: "c.risk-free-rate", label: "Risk-free rate \\(R_f\\)", dir: "up" },
        { id: "c.market-risk-premium", label: "Market risk premium", dir: "down", via: "E(R_m) - R_f" },
        { id: "c.capm", label: "Required return \\(E(R_i)\\)", dir: "mixed", via: "E(R_i) = R_f\\,(1 - \\beta_i) + \\beta_i\\,E(R_m)", why: "It rises if beta is below 1. It falls if beta is above 1." },
        { id: "c.security-market-line", label: "Security market line", dir: "shift", why: "Week 6: the intercept rises and the slope falls." }
      ],
      holds: "\\(E(R_m)\\) stays the same.",
      trap: "If the question holds the market premium fixed instead, every required return rises by the full change in \\(R_f\\).",
      exam: {
        kind: "numerical",
        q: "\\(R_f\\) rises from 6% to 7%. \\(E(R_m)\\) stays at 15%. What happens to the required return of a stock with beta 1.2, and of a stock with beta 0.5?",
        a: "Beta 1.2: 7% + 1.2 × 8% = 16.6%, down from 16.8%. Beta 0.5: 7% + 0.5 × 8% = 11%, up from 6% + 0.5 × 9% = 10.5%."
      }
    },
    {
      id: "w05-rate-rises",
      title: "If the interest rate rises",
      topic: "Rates, money, and banks",
      steps: [
        { id: "c.discounting", label: "Rate \\(r\\)", dir: "up" },
        { id: "c.present-value", label: "Present value of a future amount", dir: "down", via: "PV = \\frac{FV_n}{(1+r)^n}" },
        { id: "c.price-yield-relationship", label: "Bond price", dir: "down", why: "Week 7: a bond price is the present value of its coupons and face value." },
        { id: "c.duration", label: "Size of the fall for a long bond", dir: "up", why: "Week 8: the same rate change has a larger effect on far cash flows. Duration measures this." }
      ],
      holds: "The future amount and the time to wait stay the same.",
      trap: "The future value of money invested today rises. Only values brought back to today fall.",
      exam: {
        kind: "numerical",
        q: "You need Rs 1,00,000 in 3 years. The rate rises from 7% to 10%. How much must you set aside today? Do the same for 10 years.",
        a: "3 years: 1,00,000 / 1.07³ = Rs 81,630 falls to 1,00,000 / 1.10³ = Rs 75,131, a fall of 8.0%. 10 years: Rs 50,835 falls to Rs 38,554, a fall of 24.2%. The longer the wait, the larger the effect of the same rate change."
      }
    },
    {
      id: "w05-rates-fall-reinvestment",
      title: "If rates fall after you buy a bond",
      topic: "Rates, money, and banks",
      steps: [
        { id: "c.reinvestment-assumption", label: "Rate on reinvested coupons", dir: "down" },
        { id: "c.reinvestment-risk", label: "Realised return compared with YTM", dir: "down", why: "Week 7: YTM assumes that each coupon is reinvested at the YTM." },
        { id: "c.price-reinvestment-offset", label: "Bond price before maturity", dir: "up", why: "Week 8: the price gain offsets the lower reinvestment income." }
      ],
      holds: "You hold the bond and the coupons are paid on time.",
      trap: "YTM is a promised return only if every coupon is reinvested at the same rate.",
      exam: {
        kind: "theory",
        q: "You buy a 5-year bond at a YTM of 8% and hold it to maturity. Rates fall to 6% the next day and stay there. Is your realised return 8%?",
        a: "No. YTM assumes that every coupon is reinvested at 8%. The coupons now earn 6%, so the realised return is below 8%. The bond price rises, but an investor who holds to maturity does not collect that gain."
      }
    }
  ]
};
