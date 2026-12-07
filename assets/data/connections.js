/*
  Course-wide what-if chains. Each chain crosses at least three weeks.
  Same shape as a week chain (see _work/schema.md). The numbers reuse the checked examples of the week chains.
*/
window.FIN_CONNECTIONS = {
  chains: [
    {
      id: "course-repo-hike-to-immunisation",
      title: "If the RBI raises the repo rate: from policy to your bond portfolio",
      topic: "Bonds",
      steps: [
        { id: "c.repo-rate", label: "Repo rate", dir: "up" },
        { id: "c.risk-free-rate", label: "G-Sec yields (the risk-free rate)", dir: "up", why: "Week 2 and Week 8: banks borrow at a higher cost, and short and long G-Sec yields follow the policy rate up." },
        { id: "c.price-yield-relationship", label: "Bond prices", dir: "down", via: "P_0 = \\sum_{t=1}^{n} \\frac{C}{(1+y)^t} + \\frac{M}{(1+y)^n}", why: "Week 7: the same cash flows are discounted at a higher yield." },
        { id: "c.modified-duration", label: "Loss on long bonds compared with short bonds", dir: "up", via: "\\%\\Delta P \\approx -D_{Mod} \\times \\Delta y", why: "Week 8: the loss grows with duration." },
        { id: "c.immunisation", label: "Realised return when the holding period equals the duration", dir: "same", via: "H = D_{Mac}", why: "Week 8: the price loss and the higher reinvestment income offset." }
      ],
      holds: "The cash flows of the bonds stay the same. The rate moves once, just after the purchase.",
      trap: "A rate rise hurts the price but helps reinvestment. Which effect wins depends on how long you hold the bond.",
      exam: {
        kind: "numerical",
        q: "Yields rise by 1.30 points from 8%. (a) Estimate the loss on Rs 100 crore of a 15-year zero coupon bond and on Rs 100 crore of a 2-year 8% G-Sec (modified duration 1.78). (b) Rahul holds the ABC 5-year 8% bond (Macaulay duration 4.31 years) and the rate moves to 10%. Find his realised return for a 3-year and a 4.31-year holding period.",
        a: "(a) Zero: \\(D_{Mod}\\) = 15 / 1.08 = 13.89. Loss ≈ 13.89 × 0.013 × 100 = Rs 18.06 crore. 2-year: 1.78 × 0.013 × 100 = Rs 2.31 crore. (b) 3 years: 7.15%, below the 8% YTM, because the price effect wins. 4.31 years: 8.01%, because the two effects offset."
      }
    },
    {
      id: "course-inflation-to-values",
      title: "If inflation rises: from real returns to the value of stocks",
      topic: "Rates, money, and banks",
      steps: [
        { id: "c.inflation", label: "Inflation \\(\\pi\\)", dir: "up" },
        { id: "c.real-return", label: "Real return on a fixed deposit", dir: "down", via: "r_{\\text{real}} \\approx r\\,(1 - \\tau) - \\pi", why: "Week 1: the deposit rate is fixed, so purchasing power falls." },
        { id: "c.contractionary-monetary-policy", label: "Policy rates", dir: "up", why: "Week 2: the central bank tightens to bring inflation down." },
        { id: "c.security-market-line", label: "Security market line", dir: "shift", via: "E(R_i) = R_f + \\beta_i\\,(E(R_m) - R_f)", why: "Week 5 and Week 6: a higher \\(R_f\\) moves the whole line up if the market premium stays the same." },
        { id: "c.valuation-principle", label: "Value of a stock", dir: "down", via: "PV = \\frac{CF_n}{(1+r)^n}", why: "Week 6: a higher required return is a higher discount rate." }
      ],
      holds: "The market risk premium (9%), the beta, and the cash flows stay the same.",
      trap: "Inflation hurts savers with fixed rates first. It reaches stock values through the discount rate, not through the cash flows in this chain.",
      exam: {
        kind: "numerical",
        q: "Inflation rises from 5% to 6%. An FD pays 7%, and tax on interest is 30%. The RBI responds, and \\(R_f\\) rises from 6% to 7%. The market risk premium stays at 9%. A stock has beta 1.2 and pays Rs 1,000 in one year. Find the real FD return, the required return, and the value of the stock, before and after.",
        a: "FD: after-tax return = 4.9%. Real return ≈ 4.9% - 5% = -0.1% before and 4.9% - 6% = -1.1% after. Required return: 6% + 1.2 × 9% = 16.8% before, 7% + 1.2 × 9% = 17.8% after. Value: 1,000 / 1.168 = Rs 856.16 before, 1,000 / 1.178 = Rs 848.90 after."
      }
    },
    {
      id: "course-beta-to-hedge",
      title: "If the beta of a portfolio rises: from required return to the futures hedge",
      topic: "Portfolio risk and return",
      steps: [
        { id: "c.beta", label: "Beta \\(\\beta\\)", dir: "up" },
        { id: "c.capm", label: "Required return", dir: "up", via: "E(R_i) = R_f + \\beta_i\\,(E(R_m) - R_f)", why: "Week 5: CAPM pays only for systematic risk." },
        { id: "c.valuation-principle", label: "Value of a future cash flow", dir: "down", via: "PV = \\frac{CF_n}{(1+r)^n}", why: "Week 6: the required return is the discount rate." },
        { id: "c.hedge-ratio", label: "Index futures to short for a full hedge", dir: "up", via: "N = \\frac{\\beta_P \\times V_P}{\\text{Index level} \\times \\text{Lot size}}", why: "Week 10: a higher beta means a larger move for the same market move." },
        { id: "c.dynamic-hedge-ratio", label: "Loss if the hedge keeps the old beta", dir: "up", why: "Week 13: a static hedge leaves part of the market risk open, so the hedge must be updated." }
      ],
      holds: "\\(R_f\\) = 6%, \\(E(R_m)\\) = 15%, the portfolio value, and the index level stay the same.",
      trap: "Beta measures systematic risk only. A hedge with index futures removes market risk, not company-specific risk.",
      exam: {
        kind: "numerical",
        q: "Beta rises from 1.2 to 1.5. (a) With \\(R_f\\) = 6% and \\(E(R_m)\\) = 15%, find the required return and the value of Rs 1,000 due in one year, before and after. (b) Meera's Rs 5 crore fund is hedged with Nifty futures at 24,000, lot 25. How many contracts does she need before and after? If she keeps the old number and the Nifty falls 4%, what is the net result?",
        a: "(a) 16.8% and Rs 856.16 before. 19.5% and Rs 836.82 after. (b) Before: 1.2 × 5 crore / (24,000 × 25) = 100 contracts. After: 1.5 × 5 crore / 6 lakh = 125 contracts. With 100 contracts, the fund loses 1.5 × 4% × 5 crore = Rs 30 lakh and the futures gain Rs 24 lakh, a net loss of Rs 6 lakh."
      }
    },
    {
      id: "course-volatility-to-margin",
      title: "If expected volatility rises: from option premiums to the margin you must hold",
      topic: "Derivatives",
      steps: [
        { id: "c.volatility", label: "Expected volatility", dir: "up" },
        { id: "c.option-premium", label: "Call and put premiums", dir: "up", via: "\\text{Premium} = \\text{IV} + \\text{TV}", why: "Week 9: only the time value rises. The intrinsic value depends on spot and strike." },
        { id: "c.straddle", label: "Distance to the straddle break-evens", dir: "up", via: "BE = K \\pm (c + p)", why: "Week 10: the buyer pays more, so the stock must move further to make a profit." },
        { id: "c.margin-call-forecasting", label: "Margin to arrange on a futures book", dir: "up", via: "\\text{Exposure} \\times \\sigma_{\\text{daily}} \\times \\sqrt{\\text{days}}", why: "Week 13: larger daily moves need more cash in reserve." },
        { id: "c.volatility-crush", label: "Premiums after the event", dir: "down", why: "Week 13: when the uncertainty is gone, implied volatility falls and so does the time value." }
      ],
      holds: "The spot price, the strike, and the time to expiry stay the same.",
      trap: "A straddle buyer can be right about a large move and still lose, if implied volatility falls after the event.",
      exam: {
        kind: "numerical",
        q: "Zomato is at Rs 260. The 260 call costs Rs 12 and the 260 put Rs 11. Before results, the premiums rise to Rs 15 and Rs 14 (illustrative). (a) Find the straddle break-evens before and after. (b) A desk holds Rs 26.2 crore of Zomato futures. Find the margin to arrange for 3 days at a daily volatility of 1.5% and of 3.0%.",
        a: "(a) Before: 260 ± 23 = Rs 237 and Rs 283. After: 260 ± 29 = Rs 231 and Rs 289. (b) 26.2 crore × 0.015 × \\(\\sqrt{3}\\) = Rs 68.07 lakh. At 3.0% the margin doubles to Rs 1.36 crore."
      }
    },
    {
      id: "course-credit-to-bond-price",
      title: "If a borrower's interest cover falls: from a default model to the bond price",
      topic: "Bonds",
      steps: [
        { id: "c.interest-coverage-ratio", label: "Interest coverage ratio", dir: "down", via: "\\text{ICR} = \\frac{\\text{Profit}}{\\text{Interest expense}}" },
        { id: "c.probability-of-default", label: "Probability of default", dir: "up", via: "PD = \\frac{1}{1 + e^{-z}}", why: "Week 12: the logistic model turns weaker ratios into a higher PD." },
        { id: "c.credit-rating", label: "Credit rating", dir: "down", why: "Week 12: a higher PD moves the bond to a lower rating class." },
        { id: "c.credit-spread", label: "Credit spread over the G-Sec", dir: "up", via: "\\text{Spread} = YTM_{\\text{corporate}} - YTM_{\\text{G-Sec}}", why: "Week 7 and Week 8: investors ask a larger premium for default risk." },
        { id: "c.bond-price", label: "Bond price", dir: "down", via: "P_0 = \\sum_{t=1}^{n} \\frac{C}{(1+r)^t} + \\frac{M}{(1+r)^n}", why: "Week 7: the same cash flows at a higher yield." }
      ],
      holds: "The risk-free rate and the cash flows promised by the bond stay the same.",
      trap: "A bond can lose value with no change in interest rates. Only its own default risk changed.",
      exam: {
        kind: "numerical",
        q: "A default model has \\(z = 3 - 2 \\times \\text{ICR}\\). A borrower's ICR falls from 3.0 to 1.0. (a) Find the PD before and after. (b) The bond is a 5-year 8% annual coupon bond on Rs 100. After the downgrade, comparable yields go from 7.90% to 8.40%. Find the price before and after.",
        a: "(a) ICR 3.0: \\(z\\) = -3, PD = 1 / (1 + \\(e^{3}\\)) = 4.7%. ICR 1.0: \\(z\\) = 1, PD = 1 / (1 + \\(e^{-1}\\)) = 73.1%. (b) At 7.90% the price is Rs 100.40. At 8.40% it is Rs 98.42, a fall of Rs 1.98."
      }
    }
  ]
};
