// Week 7 notes. Author: Group C note worker. Sources: week-07/transcripts.md, lecture-makeup.txt, l24-l27 lesson HTML.
window.FIN_NOTES = window.FIN_NOTES || { weeks: {} };
window.FIN_NOTES.weeks["week-07"] = {
  week: 7,
  title: "Bond Portfolio Management (Part 1)",
  module: "Bond portfolio management",
  overview: "What is a promise of future cash worth today? This week starts from the time value of money, turns a bond into a bundle of dated cash flows, prices it by discounting, and explains why bond prices and interest rates sit on a seesaw.",
  bigIdea: "A bond is worth the present value of its coupons and principal. The coupon is fixed, but the discount rate moves with the market every day, so the price moves against it.",
  detailed: {
    sections: [
      {
        id: "w07-time-value",
        conceptIds: ["c.time-value-of-money", "c.inflation", "c.opportunity-cost", "c.default-risk"],
        heading: "Money has time value",
        body: {
          what: "<b>Time value of money (TVM):</b> a rupee today is worth more than a rupee in the future. Same amount, same cheque, different date, different value.",
          why: "Every asset, and a bond most of all, is a set of future payments. To compare payments on different dates, you must first know what time does to money.",
          how: [
            "<b>Inflation:</b> prices rise, so each rupee buys less. Waiting erodes the real worth of money.",
            "<b>Opportunity cost:</b> money in hand can earn a return now, in a fixed deposit or through Zerodha or Groww. Money promised next year earns nothing in the meantime.",
            "<b>Default risk (uncertainty):</b> a promise is only as good as the promise keeper. A bird in the hand is worth two in the bush.",
            "Add the three forces and you get the time value of money."
          ]
        },
        example: {
          title: "Rs 5,000 today or Rs 5,400 in one year (live lecture)",
          given: "You can earn 9% a year on money that you hold today.",
          steps: ["Invest Rs 5,000 today at 9%: 5,000 × 1.09 = Rs 5,450 after one year.", "Rs 5,450 is more than the Rs 5,400 on offer."],
          result: "Take the Rs 5,000 today. Money in hand can work for you."
        },
        visual: {
          widget: "mermaid",
          title: "Three forces add up to one rule that values every asset",
          caption: "Inflation, opportunity cost, and default risk together make a rupee today worth more than a rupee tomorrow.",
          conceptIds: ["c.time-value-of-money", "c.inflation", "c.opportunity-cost", "c.default-risk"],
          alt: "Inflation, opportunity cost, and default risk set the time value of money. Time value of money then sets the value of every asset.",
          code: "flowchart TD\n  I[\"Inflation, opportunity, default\"] --> T[\"Time value of money\"]\n  T --> V[\"Value of every asset\"]\n  class I,V ctx\n  class T ret"
        },
        pitfalls: [
          "Instructor stress: bond concepts build on each other, and they start here. If you miss TVM, the later ideas become hard to follow.",
          "Priya's grandfather found a Rs 100 note from 1985, perfectly intact. The note survived, but its purchasing power did not. Money left idle loses ground.",
          "The video says that a biscuit packet rose from Rs 10,000 to Rs 15,000. The intended figures are probably Rs 10 and Rs 15. The point is the rise, not the amount."
        ]
      },
      {
        id: "w07-compounding",
        conceptIds: ["c.compounding", "c.compound-interest", "c.simple-interest", "c.future-value"],
        heading: "Compounding: moving money forward",
        body: {
          what: [
            "<b>Compounding</b> moves money forward in time. The result is the <b>future value (FV)</b>.",
            "<b>Compound interest</b> earns interest on the principal and on earlier interest. <b>Simple interest</b> earns on the principal only."
          ],
          why: "Money that you receive is reinvested at once, so interest earns interest. That is why finance uses compound interest, and why the growth is not a straight line.",
          how: [
            "Multiply today's cash flow by \\((1 + r)\\) once for each period.",
            "The course calls \\(CF_T = CF_0(1+R)^T\\) the \"magic formula\". It eases all the year-by-year work.",
            "The future value is always larger than the start when \\(r > 0\\)."
          ]
        },
        formula: [
          { label: "Compounding (future value)", latex: "FV = CF_T = CF_0\\,(1+r)^T", where: ["\\(CF_0\\): cash flow today", "\\(r\\): rate for each period", "\\(T\\): number of periods"] },
          { label: "Simple interest (for comparison)", latex: "FV = CF_0\\,(1 + rT)" }
        ],
        example: {
          title: "Rs 100 at 10% for 3 years",
          given: "\\(CF_0\\) = Rs 100, \\(r\\) = 10%, \\(T\\) = 3.",
          steps: [
            "Year 1: 100 × 1.10 = Rs 110.",
            "Year 2: 110 × 1.10 = Rs 121. Interest of Rs 11 includes Re 1 of interest on interest.",
            "Year 3: 121 × 1.10 = Rs 133.10.",
            "Simple interest: 100 × (1 + 0.10 × 3) = Rs 130."
          ],
          result: "Compound interest gives Rs 133.10, not Rs 130. The extra Rs 3.10 is interest on interest."
        },
        visual: {
          widget: "growth",
          title: "After 3 years the gap is Rs 3.10, after 10 years it is about Rs 59",
          caption: "Rs 100 invested at 10% for 10 years. The dashed line is simple interest. Move the rate to see the gap widen.",
          conceptIds: ["c.compounding", "c.compound-interest", "c.simple-interest", "c.future-value"],
          alt: "Two lines from Rs 100. At 10% for 10 years, compound growth reaches Rs 259 and simple growth reaches Rs 200.",
          params: { pv: 100, rate: 10, years: 10, showSimple: true }
        },
        pitfalls: [
          "Use \\(T\\) periods in the power, not \\(T\\) times \\(r\\). Multiplying \\(r\\) by \\(T\\) gives simple interest.",
          "Week 5 met this idea in its live class. Week 7 owns it and uses it to price bonds."
        ]
      },
      {
        id: "w07-discounting",
        conceptIds: ["c.discounting", "c.present-value", "c.cash-flow-equivalence", "c.asset-value-principle", "c.ex-abc-bond-cash-flows"],
        heading: "Discounting: bringing money back to today",
        body: {
          what: [
            "<b>Discounting</b> moves a future cash flow back to today. The result is the <b>present value (PV)</b>.",
            "<b>Cash flow equivalence:</b> cash flows on different dates cannot be added. Bring each one to a common date, usually time zero, first.",
            "<b>Asset value as present value of future cash flows:</b> an asset is worth the sum of the present values of what it pays."
          ],
          why: "An investment is one outflow today and a stream of inflows later. You can compare the two sides only after every inflow is in today's rupees.",
          how: [
            "Discounting needs no new formula. It is the compounding formula run in reverse: divide by \\((1 + r)^T\\).",
            "The farther away a cash flow is, the longer its journey back, and the smaller it looks today.",
            "Discount each cash flow on its own date, then add the present values. The sum is the value of the asset.",
            "The same principle values bonds, shares, projects, and whole companies."
          ]
        },
        formula: [
          { label: "Discounting (present value)", latex: "PV = \\frac{CF_T}{(1+r)^T}" },
          { label: "Asset value", latex: "V_0 = \\sum_{t=1}^{T} \\frac{CF_t}{(1+r)^t}" }
        ],
        example: {
          title: "ABC Limited 3-year bond as a bundle of cash flows",
          given: "Face value Rs 1,000, coupon 8%, 3 years. Cash flows: Rs 80, Rs 80, Rs 1,080. Illustrative discount rate 10%.",
          steps: [
            "Year 1: 80 / 1.10 = Rs 72.73.",
            "Year 2: 80 / 1.10² = Rs 66.12.",
            "Year 3: 1,080 / 1.10³ = Rs 811.42. The last coupon and the face value arrive together.",
            "Add the present values: 72.73 + 66.12 + 811.42 = Rs 950.26."
          ],
          result: "At 10%, the bond is worth Rs 950.26 today. The transcript gives the cash flows only. The 10% rate is for practice."
        },
        visual: {
          widget: "bar",
          title: "A Rs 100 payment 30 years away is worth less than Rs 6 today",
          caption: "Present value of Rs 100 at a 10% discount rate, by the year in which it arrives.",
          conceptIds: ["c.discounting", "c.present-value"],
          alt: "Bar chart. Rs 100 at 10% is worth Rs 90.91 if it arrives in 1 year, Rs 62.09 in 5 years, Rs 38.55 in 10 years, Rs 14.86 in 20 years, and Rs 5.73 in 30 years.",
          params: { categories: ["In 1 year", "In 5 years", "In 10 years", "In 20 years", "In 30 years"], values: [90.91, 62.09, 38.55, 14.86, 5.73], role: "return", highlight: "In 30 years", format: "num", digits: 2, xLabel: "Present value today (Rs)" }
        },
        pitfalls: [
          "Instructor stress: for bonds, discounting matters more than compounding. Take each future cash flow and divide by \\((1 + r)^t\\).",
          "Do not add Rs 80 + Rs 80 + Rs 1,080 = Rs 1,240. Those rupees sit on different dates.",
          "Distant cash flows shrink the most. This fact returns in Week 8 as duration."
        ]
      },
      {
        id: "w07-bond",
        conceptIds: ["c.bond", "c.debenture", "c.fixed-income-security", "c.rbi-retail-direct"],
        heading: "What a bond is",
        body: {
          what: [
            "A <b>bond</b> is a contract. The issuer borrows from many investors and promises regular coupon interest and the return of principal on a fixed date.",
            "A bond issued by a company is a <b>debenture</b>. A corporate bond and a debenture are the same thing.",
            "The simplest form is the plain vanilla bond. Its steady, predetermined income gives it the name <b>fixed income security</b>."
          ],
          why: "ABC Manufacturing needs Rs 500 crore for a factory. Its own cash is not enough, and one large bank loan is heavy and expensive. A bond turns a crowd of small lenders into one large loan.",
          how: [
            "Retail investors, mutual funds, insurers, banks, and pension funds each lend a small amount.",
            "The issuer pays coupons through the life of the bond, then repays the principal with the last coupon.",
            "Bonds also build nations: highways, railways (Indian Railway Finance Corporation), power (Rural Electrification Corporation), and war bonds in a crisis.",
            "Through the Reserve Bank of India (RBI) <b>Retail Direct</b> platform, an individual can buy government securities and lend directly to the Government of India."
          ]
        },
        example: {
          title: "Rs 1 lakh in a 10% 5-year bond (live lecture)",
          given: "Face value Rs 1,000 per bond, coupon 10%, 5 years.",
          steps: ["Rs 1,00,000 / Rs 1,000 = 100 bonds.", "Each year: 100 bonds × Rs 100 = Rs 10,000 of coupon.", "End of year 5: the last Rs 10,000 coupon and Rs 1,00,000 of principal."],
          result: "Analyse the bond per bond, as you analyse a share per share. The total amount does not change the answer."
        },
        visual: {
          widget: "mermaid",
          title: "A plain vanilla bond: lend once, collect coupons, get the principal back at the end",
          caption: "ABC Limited issues a 10% bond for 5 years and raises Rs 100 crore.",
          conceptIds: ["c.bond", "c.fixed-income-security"],
          alt: "Timeline. Year 0: investors lend Rs 100 crore. Years 1 to 4: Rs 10 crore coupon each year. Year 5: the last Rs 10 crore coupon and the Rs 100 crore principal arrive together.",
          code: "flowchart TD\n  A[\"Year 0: lend Rs 100 crore\"] --> B[\"Years 1 to 4: coupon Rs 10 crore\"]\n  B --> C[\"Year 5: coupon plus principal\"]\n  class A ctx\n  class B,C ret"
        },
        pitfalls: [
          "Instructor stress: work per bond. The price of one bond matters, not the total that an investor puts in.",
          "Three names, one idea: bond, debenture, fixed income security."
        ]
      },
      {
        id: "w07-bond-features",
        conceptIds: ["c.bond-features", "c.face-value", "c.coupon"],
        heading: "Seven features that define any bond",
        body: {
          what: [
            "<b>Face value</b> (par value): the amount that the issuer repays per bond at maturity.",
            "<b>Coupon and coupon rate:</b> the coupon rate is the interest rate promised on the face value. The coupon is the rupee payment."
          ],
          why: "If you can read the seven features, you can read almost any bond. The first four price it. The last three describe its safety and its place in the payment queue.",
          how: [
            "Coupon = coupon rate × face value. The coupon rate is fixed at issue, so the rupee coupon never changes.",
            "Coupon frequency can be quarterly, half-yearly, or annual. This course uses annual coupons.",
            "Historically a bond was a small booklet. The holder tore out one coupon page and presented it to get the interest. Today payment is electronic."
          ]
        },
        formula: [{ label: "Coupon payment", latex: "C = c \\times F", where: ["\\(c\\): coupon rate", "\\(F\\): face value"] }],
        table: {
          headers: ["Feature", "Meaning", "Role"],
          rows: [
            ["Face value", "Par amount returned at maturity", "Prices the bond"],
            ["Coupon rate", "Interest rate on the face value", "Prices the bond"],
            ["Coupon frequency", "Quarterly, half-yearly, or annual", "Prices the bond"],
            ["Maturity date", "The day the principal is repaid", "Prices the bond"],
            ["Security", "Backed by collateral (secured) or not (unsecured)", "Safety"],
            ["Seniority", "Your place in the payment queue on liquidation", "Safety"],
            ["Terms and conditions", "Call or put options, convertibility, tax, covenants", "Safety and special rights"]
          ]
        },
        example: {
          title: "Face value Rs 100, coupon 8% (live lecture)",
          steps: ["Coupon = 8% × Rs 100 = Rs 8 each year.", "Final year: Rs 8 coupon + Rs 100 face value = Rs 108."],
          result: "Cash flows: Rs 8, Rs 8, ..., Rs 108."
        },
        pitfalls: [
          "Instructor stress: face value is critical because the coupon is a percentage of face value. The course assumes Rs 100 per bond. Rs 100 and Rs 1,000 are common in India.",
          "The coupon is paid on the face value, never on the price that you paid."
        ]
      },
      {
        id: "w07-bond-vs-share",
        conceptIds: ["c.bond-vs-share"],
        heading: "Bond vs share: lending vs owning",
        body: {
          what: "A bondholder is a lender (creditor). A shareholder is an owner. Buying a bond is lending, not owning.",
          why: "The difference sets who carries the risk. A shareholder owns and shares the risk. A bondholder lends and is promised a return that is paid first.",
          how: ["Bondholders get fixed coupons and principal, but no stake in the company.", "Shareholders get variable dividends and capital gains, and a residual claim on what is left."]
        },
        table: {
          headers: ["", "Bond (debenture)", "Share (equity)"],
          rows: [
            ["You are", "A lender or creditor", "An owner"],
            ["You get", "Coupon interest plus principal", "Dividends plus capital gains"],
            ["Ownership", "None", "A slice of the company"],
            ["Income", "Fixed, predetermined", "Variable, not guaranteed"],
            ["On liquidation", "Paid before shareholders", "Paid last: a residual claim"]
          ]
        },
        pitfalls: ["Week 5 used this difference to explain why a company's stock is riskier than its own bond."]
      },
      {
        id: "w07-bond-pricing",
        conceptIds: ["c.bond-price", "c.annuity-bond-formula", "c.perpetual-bond", "c.zero-coupon-bond", "c.ex-bond-price-95"],
        heading: "Bond pricing (bond valuation)",
        body: {
          what: "A bond's price today is the present value of all its future cash flows, discounted at the required rate of return \\(r\\).",
          why: "You get only a sheet of paper with a promise. Pay too much and you lose. Pay too little and someone else buys it first. Discounting gives the fair price.",
          how: [
            "List the cash flows: a coupon each year, and coupon plus face value in the final year.",
            "Discount each cash flow by \\((1 + r)^t\\) and add the present values.",
            "<b>Single annuity approach:</b> equal coupons form an annuity. Value them in one step, then add the present value of the face value as a lump sum.",
            "<b>Zero coupon bond</b> (Week 8 owns it): \\(C = 0\\), so the annuity part vanishes and \\(P_0 = M/(1+r)^T\\).",
            "<b>Perpetual bond:</b> coupons forever, \\(T \\to \\infty\\), so the price collapses to \\(C/r\\)."
          ]
        },
        formula: [
          { label: "General bond pricing formula", latex: "P_0 = \\sum_{t=1}^{T} \\frac{C_t}{(1+r)^t}" },
          { label: "Debenture pricing formula", latex: "P_0 = \\frac{C}{(1+r)^1} + \\frac{C}{(1+r)^2} + \\cdots + \\frac{F + C}{(1+r)^T}" },
          { label: "Single annuity approach", latex: "P_0 = C \\cdot \\frac{1 - (1+r)^{-T}}{r} + \\frac{M}{(1+r)^T}", where: ["\\(C\\): annual coupon (Rs)", "\\(M\\): maturity (face) value", "\\(r\\): required return a year", "\\(T\\): years to maturity"] },
          { label: "Perpetual bond", latex: "P_0 = \\frac{C}{r}" }
        ],
        example: {
          title: "A 3-year 8% bond when the market wants 10% (live lecture)",
          given: "Face value Rs 100, coupon 8% (Rs 8), 3 years, discount rate 10%.",
          steps: [
            "Year 1: 8 / 1.10 = Rs 7.27.",
            "Year 2: 8 / 1.10² = Rs 6.61.",
            "Year 3: 108 / 1.10³ = Rs 81.14.",
            "Price = 7.27 + 6.61 + 81.14 = Rs 95.03 (unrounded terms give 95.026)."
          ],
          result: "The bond pays 8% but the market wants 10%, so the price falls below face value, to Rs 95.03."
        },
        visual: {
          widget: "mermaid",
          title: "Each cash flow shrinks on its way back to today, and the sum is the price",
          caption: "The live-lecture bond: face value Rs 100, coupon 8%, 3 years, discounted at 10%.",
          conceptIds: ["c.bond-price", "c.ex-bond-price-95", "c.discounting"],
          alt: "Three cash flows point to today's price. Rs 8 in year 1 becomes Rs 7.27, Rs 8 in year 2 becomes Rs 6.61, and Rs 108 in year 3 becomes Rs 81.14. They add to a price of Rs 95.03.",
          code: "flowchart TD\n  C1[\"Year 1: Rs 8 is Rs 7.27\"] --> C2[\"Year 2: Rs 8 is Rs 6.61\"]\n  C2 --> C3[\"Year 3: Rs 108 is Rs 81.14\"]\n  C3 --> P[\"Sum: Rs 95.03\"]\n  class P ret\n  class C1,C2,C3 ctx"
        },
        table: {
          headers: ["Check: 5-year 10% bond at 8%", "Value"],
          rows: [
            ["Coupons as one annuity: \\(100 \\times \\frac{1 - 1.08^{-5}}{0.08}\\)", "Rs 399.27"],
            ["Face value as a lump sum: \\(1000 / 1.08^5\\)", "Rs 680.58"],
            ["Price", "Rs 1,079.85 (a premium, because 8% is below the 10% coupon)"]
          ]
        },
        pitfalls: [
          "Instructor stress: do not forget to add the principal at maturity. The final term is \\(F + C\\), not \\(C\\).",
          "Instructor stress: the mechanics are easy and you will not lose marks there. The exam is pen and paper, so expect 4-year or 5-year bonds, not 20-year or 30-year bonds.",
          "The video prices the 5-year 10% Rs 1,000 bond at 8% as Rs 1,073.53. The correct price is Rs 1,079.85.",
          "Rounded terms add to Rs 95.02. Keep more decimals and the price is Rs 95.03."
        ]
      },
      {
        id: "w07-discount-rate",
        conceptIds: ["c.bond-discount-rate", "c.coupon-rate-vs-discount-rate", "c.risk-premium", "c.risk-free-rate"],
        heading: "The discount rate: the most important idea in bond analysis",
        body: {
          what: [
            "The <b>discount rate</b> for a bond is the rate used to bring its cash flows to today. Other names: required return, market rate, yield, opportunity cost.",
            "Discount rate = <b>risk-free rate</b> + <b>risk premium</b>. Week 5 owns both terms."
          ],
          why: "The coupon, face value, and maturity are fixed. The discount rate is the only input that changes, so it alone moves the price.",
          how: [
            "Start from the minimum: the risk-free rate on a government security. Everyone can get it.",
            "Add a risk premium for this issuer. A savings account pays 6%, so a risky debenture at 6% attracts nobody. The issuer must offer 7%, 8%, 9%.",
            "Safer bond, thinner premium. Riskier borrower, fatter premium.",
            "Think of a free market of 100 comparable companies. Leave the RBI, the repo rate, and the government aside."
          ]
        },
        formula: [{ label: "Discount rate for a bond", latex: "r = R_f + \\text{risk premium}" }],
        table: {
          headers: ["", "Coupon rate", "Discount rate"],
          rows: [
            ["Job", "Sets the cash flows that you receive", "Discounts those cash flows to today"],
            ["Also called", "Nominal or contractual rate", "Market rate, yield, required return, opportunity cost"],
            ["Changes?", "Fixed at issue, never changes", "Moves with the market every day"],
            ["Example", "10% on Rs 100 gives Rs 10 a year", "8% today, perhaps 12% tomorrow"],
            ["Decides", "What you are owed", "What that is worth today"]
          ]
        },
        visual: {
          widget: "mermaid",
          title: "A bond's discount rate is the safe rate plus a premium for the issuer's risk",
          caption: "The discount rate is the only moving input in the bond price.",
          conceptIds: ["c.bond-discount-rate", "c.risk-free-rate", "c.risk-premium"],
          alt: "The G-Sec yield plus the risk premium is the discount rate. A higher discount rate gives a lower bond price.",
          code: "flowchart TD\n  RF[\"G-Sec yield plus premium\"] --> R[\"Discount rate r\"]\n  R --> P[\"Higher r, lower price\"]\n  class RF ctx\n  class R ret\n  class P ctx"
        },
        pitfalls: [
          "Instructor stress: the discount rate is the most important concept in the entire bond analysis. Once you understand it, the rest is smooth.",
          "Instructor stress: do not use the Capital Asset Pricing Model (CAPM) or beta for bonds. Bonds have a risk premium, but not a CAPM one.",
          "Both rates are percentages. They are two different concepts. Do not confuse them."
        ]
      },
      {
        id: "w07-price-yield",
        conceptIds: ["c.price-yield-relationship", "c.premium-par-discount-bonds", "c.bond-price-drivers"],
        heading: "The price-yield seesaw: premium, par, and discount bonds",
        body: {
          what: [
            "<b>Inverse price-yield relationship:</b> bond prices and market rates always move in opposite directions, like two ends of a seesaw.",
            "<b>Premium, par and discount bonds:</b> the price sits above, at, or below face value, depending on where the yield is against the coupon rate."
          ],
          why: "Old bonds compete with new bonds. If new bonds pay more, nobody pays full price for an old low-coupon bond, so its price must fall until it pays the market rate.",
          how: [
            "The discount rate sits in the denominator under every cash flow. Raise it and every present value falls.",
            "Price is a function of four drivers: \\(P = f(C, M, T, r)\\). A higher coupon or face value raises the price. A higher \\(r\\) lowers it.",
            "Hold \\(C\\), \\(M\\), and \\(T\\) fixed and change only \\(r\\). The result is the downward-sloping price-yield curve."
          ]
        },
        formula: [{ label: "Bond price drivers", latex: "P = f(C,\\ M,\\ T,\\ r)" }],
        table: {
          headers: ["Bond type", "Yield vs coupon", "Price vs face value"],
          rows: [["Premium bond", "Yield below coupon", "Above face value"], ["Par bond", "Yield = coupon", "Equal to face value"], ["Discount bond", "Yield above coupon", "Below face value"]]
        },
        visual: {
          widget: "bondPriceYield",
          title: "Price falls as the yield rises, and crosses par where the yield equals the 10% coupon",
          caption: "The 5-year 10% Rs 1,000 bond from the lesson. At 8% it prices at Rs 1,079.85. Move the yield across 10% to see premium turn into discount. The dashed tangent is duration, which Week 8 explains.",
          conceptIds: ["c.price-yield-relationship", "c.premium-par-discount-bonds"],
          alt: "A downward-sloping curve of bond price against yield to maturity. At 8% the price is Rs 1,079.85, a premium. At 10% the price equals the Rs 1,000 face value. Above 10% the bond trades at a discount.",
          params: { face: 1000, couponRate: 10, years: 5, ytm: 8, freq: 1, minY: 2, maxY: 16 }
        },
        example: {
          title: "Priya's 8% bond and the RBI",
          steps: ["The RBI raises rates to 10%. New bonds pay 10%, so Priya's 8% bond looks stingy. Its price falls.", "The RBI cuts rates to 6%. Her 8% bond looks generous. Buyers compete and its price rises."],
          result: "Nothing about the bond changed. Only the rates around it changed."
        },
        pitfalls: [
          "A discount bond is not a better deal. Rs 120 and Rs 64 can both be fair prices. Each is the value of the same cash flows at a different discount rate.",
          "The video says that a longer maturity gives a higher price, all else equal. That holds only for a premium bond (\\(r\\) below the coupon). For a discount bond, a longer maturity gives a lower price.",
          "The video reads about Rs 120 at 2%, Rs 88.70 at 12%, and Rs 64 at 20% from one curve. The bond is not stated. A 10-year 10% Rs 100 bond gives Rs 88.70 at 12%, but Rs 171.86 at 2% and Rs 58.08 at 20%.",
          "Silicon Valley Bank, March 2023: rates rose through 2022, its long low-coupon bonds lost value, and a forced sale made the paper losses real. The seesaw can topple a bank."
        ]
      },
      {
        id: "w07-ytm",
        conceptIds: ["c.ytm", "c.ytm-assumptions", "c.excel-yield-price-functions"],
        heading: "Yield to maturity (YTM)",
        body: {
          what: "<b>Yield to maturity</b> is the single discount rate that makes the present value of a bond's cash flows equal to its market price. It is the bond's internal rate of return.",
          why: "The price keeps moving, so the coupon rate does not tell you what you earn. YTM folds three things into one number: coupon income, the capital gain or loss at maturity, and time value.",
          how: [
            "A lower purchase price means a higher YTM. Both buyers still get the same face value back.",
            "At par, YTM = coupon rate. At a discount, YTM is above the coupon rate. At a premium, YTM is below it.",
            "You can price a bond by hand, but you cannot solve YTM by hand. Use a spreadsheet: <b>YIELD</b> turns a price into a yield, <b>PRICE</b> turns a yield into a price.",
            "<b>Assumptions of YTM:</b> you hold the bond to maturity, and you reinvest every coupon at the same YTM."
          ]
        },
        formula: [
          { label: "Bond pricing equation with YTM", latex: "P_0 = C \\cdot \\frac{1 - \\frac{1}{(1+YTM)^N}}{YTM} + \\frac{M}{(1+YTM)^N}", where: ["\\(P_0\\): current market price (known)", "\\(C\\): annual coupon, fixed for life", "\\(M\\): face value", "\\(N\\): number of periods", "\\(YTM\\): the unknown"] }
        ],
        example: {
          title: "YTM of a 3-year 10% bond bought at Rs 95",
          given: "Settlement 1 January 2024, maturity 1 January 2027, coupon 10%, price 95, face value 100, annual coupons.",
          steps: [
            "=YIELD(DATE(2024,1,1), DATE(2027,1,1), 10%, 95, 100, 1) gives 12.08%.",
            "Check the other way: =PRICE(DATE(2024,1,1), DATE(2027,1,1), 10%, 12.08%, 100, 1) gives 95.01.",
            "The same bond bought at Rs 102 has a YTM of about 9.21%."
          ],
          result: "YTM = 12.08%, above the 10% coupon, because the bond trades at a discount."
        },
        pitfalls: [
          "Weak point: if rates fall, you cannot reinvest coupons at the old YTM, so your realised return drifts below the promised figure. Treat YTM as a headline number with an asterisk.",
          "Week 5 solved \\(r\\) from PV and FV. YTM is the same idea with many cash flows, so it needs a spreadsheet.",
          "Week 8 shows that the discount rate, YTM, IRR, and the market rate are one number with many names."
        ]
      },
      {
        id: "w07-two-risks",
        conceptIds: ["c.interest-rate-risk", "c.reinvestment-risk"],
        heading: "Interest rate risk and reinvestment risk",
        body: {
          what: [
            "<b>Interest rate risk</b> (price risk): a change in market rates moves the bond's price, even though the issuer does not fail.",
            "<b>Reinvestment risk:</b> uncertainty about the rate at which you can reinvest coupons."
          ],
          why: "Both risks come from one source, a change in market rates. They strike different places, so whichever way rates move, one risk is at work.",
          how: [
            "Rates rise: new bonds pay more, demand for the old bond falls, and its price drops.",
            "Rates fall: coupons earn less when reinvested, so the realised return drops below the promised YTM. The course calls this coupon drag.",
            "Maturity multiplies interest rate risk. Distant cash flows are hit hardest, so a 30-year bond reacts far more than a 2-year bond. Week 8 measures this with duration."
          ]
        },
        visual: {
          widget: "line",
          title: "The same rate move shakes a 30-year bond far more than a 2-year bond",
          caption: "Price of a 10% Rs 100 bond at different market rates. All three are at par at 10%.",
          conceptIds: ["c.interest-rate-risk", "c.price-yield-relationship"],
          alt: "Three downward lines cross at Rs 100 at a 10% market rate. At 14%, the 2-year bond is Rs 93.41, the 10-year Rs 79.14, and the 30-year Rs 71.99. At 6%, they are Rs 107.33, Rs 129.44, and Rs 155.06.",
          params: {
            x: [6, 8, 10, 12, 14],
            series: [
              { label: "2-year", values: [107.33, 103.57, 100, 96.62, 93.41] },
              { label: "10-year", values: [129.44, 113.42, 100, 88.7, 79.14] },
              { label: "30-year", values: [155.06, 122.52, 100, 83.89, 71.99], role: "risk" }
            ],
            emphasis: 2,
            xLabel: "Market rate (%)",
            yLabel: "Price of a Rs 100 bond (Rs)",
            yFormat: "num",
            digits: 0
          }
        },
        table: {
          headers: ["", "Interest rate risk", "Reinvestment risk"],
          rows: [
            ["What it hits", "The bond's market value", "The return earned on coupons"],
            ["Triggered when", "Market rates rise", "Market rates fall"],
            ["Mechanism", "The old bond looks less attractive, so its price drops", "Coupons are reinvested at a lower rate"],
            ["Felt by", "Anyone who sells before maturity", "Anyone who reinvests coupons"],
            ["Linked idea", "Duration (maturity sensitivity)", "The YTM reinvestment assumption"]
          ]
        },
        example: {
          title: "Priya's 10-year 10% bond",
          steps: [
            "Rates rise from 10% to 14%: the price falls to about Rs 79.14.",
            "Rates fall to 6%: the price rises to about Rs 129.44.",
            "If rates fall from 10% to 5%, her coupons earn only 5%, and her realised return drops below 10%."
          ],
          result: "Interest rate risk bites when rates rise. Reinvestment risk bites when rates fall. They are mirror images."
        },
        pitfalls: [
          "Concept check: rates rise from 8% to 12%. New bonds pay 12%, demand for the old bond weakens, and its price falls.",
          "Week 8 shows that the two risks can offset each other. That is the idea behind immunisation."
        ]
      },
      {
        id: "w07-callable",
        conceptIds: ["c.callable-bond", "c.ex-callable-refinancing", "c.embedded-option"],
        heading: "Callable bonds",
        body: {
          what: [
            "A <b>callable bond</b> gives the issuer, and only the issuer, the right to repay before the stated maturity.",
            "That right is an <b>embedded option</b>: an option built into the bond."
          ],
          why: "Rahul repays a 12% home loan and borrows again at 8% when rates fall. Companies refinance bonds the same way.",
          how: [
            "Issuers call when rates fall. They retire expensive debt and reissue cheaper debt.",
            "The call comes at the investor's worst moment: the high coupon is most valuable exactly when rates have fallen.",
            "The investor gets the principal back and must reinvest in a lower-paying market.",
            "To compensate, a callable bond offers a higher yield than an identical non-callable bond: a higher coupon, a lower issue price, or both."
          ]
        },
        example: {
          title: "ABC Limited calls a 12% bond and reissues at 8%",
          steps: ["Market rates fall to 8%.", "ABC calls its 12% bond and repays the principal.", "ABC issues new 8% bonds and saves 4% a year on the same borrowing.", "The investor loses the 12% coupon and must reinvest at about 8%."],
          result: "The call option works for the issuer and against the investor."
        },
        visual: {
          widget: "mermaid",
          title: "When rates fall, the issuer calls the bond just as it becomes most valuable to the investor",
          caption: "The ABC Limited call: the option belongs to the issuer, and the reinvestment problem lands on the investor.",
          conceptIds: ["c.callable-bond", "c.embedded-option", "c.reinvestment-risk"],
          alt: "Rates fall from 12% to 8%. The old bond is worth more. The issuer calls it. The investor must reinvest at 8%.",
          code: "flowchart TD\n  A[\"Rates fall, 12% to 8%\"] --> B[\"Old bond is worth more\"]\n  B --> C[\"Issuer calls and repays\"]\n  C --> E[\"Investor reinvests at 8%\"]\n  class A ctx\n  class B ret\n  class C deriv\n  class E risk"
        },
        table: {
          headers: ["Tenant and landlord", "Callable bond"],
          rows: [["The tenant wants the right to end the lease early", "The issuer wants the right to repay early"], ["The landlord charges a higher rent", "The issuer pays a higher coupon or accepts a lower issue price"], ["Extra rent is the price of flexibility", "Extra yield is the price of the call option"]]
        },
        pitfalls: [
          "The investor cannot force early repayment and cannot prevent it either.",
          "Callable bond: the option belongs to the issuer. Convertible bond: the option belongs to the holder. Week 9 explains options in full."
        ]
      },
      {
        id: "w07-fixed-income-family",
        conceptIds: ["c.government-security", "c.convertible-bond", "c.floating-rate-bond", "c.rate-sensitivity-ranking", "c.bond-investor-checklist", "c.zero-coupon-bond", "c.debenture"],
        heading: "The fixed income family",
        body: {
          what: [
            "<b>Government securities (G-Secs):</b> T-Bills, dated G-Secs, and State Development Loans. They fund public spending and are among the safest investments, because the sovereign stands behind them.",
            "<b>Convertible bond:</b> a coupon bond that the holder can convert into the issuer's shares.",
            "<b>Floating rate bond:</b> the coupon resets against a benchmark, for example the repo rate + 2%."
          ],
          why: "Every member is a loan, but each is built for a different need, like hatchbacks, sedans, and SUVs in one showroom.",
          how: [
            "Corporate bonds carry real credit risk, so they must pay more than G-Secs.",
            "A zero coupon bond pays nothing on the way: pay Rs 70 today, get Rs 100 in 5 years. The Rs 30 gap is the return.",
            "A convertible gives downside protection from coupons and upside if the share price climbs.",
            "A floating rate bond's coupon keeps pace with rates, so its price barely moves.",
            "Duration drives the reaction to rates. The rate-sensitivity ranking runs from floating rate (steadiest) to zero coupon (most violent)."
          ]
        },
        table: {
          headers: ["Security", "Issuer", "Coupon", "Credit risk", "Special feature", "Rate sensitivity"],
          rows: [
            ["Government", "Government", "Fixed", "Very low", "None", "High"],
            ["Corporate (debenture)", "Company", "Fixed", "Moderate to high", "None", "High"],
            ["Zero coupon", "Government or company", "None", "Depends", "None", "Very high"],
            ["Callable", "Company", "Fixed", "Moderate", "Issuer can repay early", "High"],
            ["Convertible", "Company", "Fixed", "Moderate", "Holder can convert to shares", "Moderate"],
            ["Floating rate", "Government or company", "Variable", "Depends", "Coupon resets", "Lower"]
          ]
        },
        visual: {
          widget: "mermaid",
          title: "From floating rate to zero coupon, rate sensitivity climbs",
          caption: "The six securities ranked from least to most rate-sensitive, as in the lesson.",
          conceptIds: ["c.rate-sensitivity-ranking", "c.floating-rate-bond", "c.zero-coupon-bond"],
          alt: "A ranked list from least to most sensitive to interest rates: floating rate bond, convertible bond, government security, corporate bond, callable bond, and zero coupon bond.",
          code: "flowchart TD\n  F[\"1. Floating rate: least sensitive\"] --> CV[\"2. Convertible bond\"]\n  CV --> G[\"3. Government security\"]\n  G --> CO[\"4. Corporate bond\"]\n  CO --> CA[\"5. Callable bond\"]\n  CA --> Z[\"6. Zero coupon: most sensitive\"]\n  class F,CV,G,CO,CA ctx\n  class Z risk"
        },
        example: {
          title: "Five questions before you buy any bond",
          steps: [
            "Who issues it: a government or a company?",
            "How risky is it: will this borrower repay in full and on time?",
            "What cash flows arrive, and exactly when?",
            "Is it callable: can the issuer take away my high coupon?",
            "What yield do I earn for the risk that I take?"
          ],
          result: "Run the same checklist on every fixed income security."
        },
        pitfalls: [
          "G-Secs have very low credit risk but high rate sensitivity. Safe from default is not safe from price moves.",
          "Week 8 owns the zero coupon bond and shows why its duration equals its maturity.",
          "The Introduction to Bonds lesson adds more checks: Is the bond secured? Can I sell it easily? What are the tax effects?"
        ]
      }
    ]
  },
  quick: {
    keyIdeas: [
      "<b>Time value of money</b>: a rupee today beats a rupee tomorrow because of inflation, opportunity cost, and default risk.",
      "<b>Compounding</b> (<b>compound interest</b>) moves money forward to a <b>future value</b>. <b>Discounting</b> reverses it to a <b>present value</b>. <b>Cash flow equivalence</b> means you add cash flows only on one date.",
      "The <b>valuation principle</b> prices any asset as the present value of its cash flows. A <b>bond</b> is coupons plus the face value. A corporate bond is a <b>debenture</b>.",
      "The <b>key features of a bond</b> are <b>face value</b>, <b>coupon rate</b>, frequency, maturity, security, seniority, and terms. <b>Bond vs share</b> means lending, not owning.",
      "<b>Bond pricing</b> uses the <b>discount rate for bonds</b>: the risk-free rate plus the <b>risk premium</b>. <b>Coupon rate vs discount rate</b>: the coupon is what you are owed.",
      "The <b>seesaw</b> says higher rates mean lower prices. <b>Premium, par and discount bonds</b> compare the yield with the coupon. <b>YTM</b> matches cash flows to the price. The <b>assumptions of YTM</b>: hold to maturity, and reinvest at the YTM.",
      "<b>Interest rate risk</b> cuts the price when rates rise. <b>Reinvestment risk</b> cuts coupon income when rates fall.",
      "A <b>callable bond</b> lets the issuer repay early, so it pays extra yield. <b>Government securities</b> have the least default risk. A <b>zero coupon bond</b> moves the most when rates change."
    ],
    formulas: [
      { label: "Compounding and discounting", latex: "FV = PV(1+r)^T, \\qquad PV = \\frac{FV}{(1+r)^T}" },
      { label: "Bond price", latex: "P_0 = \\frac{C}{(1+r)} + \\frac{C}{(1+r)^2} + \\cdots + \\frac{F + C}{(1+r)^T}" },
      { label: "Single annuity approach", latex: "P_0 = C \\cdot \\frac{1 - (1+r)^{-T}}{r} + \\frac{M}{(1+r)^T}" },
      { label: "Discount rate", latex: "r = R_f + \\text{risk premium}" },
      { label: "Coupon, zero coupon, perpetual", latex: "C = c \\times F, \\qquad P_0 = \\frac{M}{(1+r)^T}, \\qquad P_0 = \\frac{C}{r}" }
    ],
    traps: [
      "Add the principal to the final coupon: the last cash flow is \\(F + C\\).",
      "The coupon is paid on the face value, not on the price that you paid.",
      "Do not use CAPM or beta to find a bond's discount rate.",
      "A discount bond is not cheaper. The formula price is fair for its rate.",
      "Interest rate risk bites when rates rise. Reinvestment risk bites when rates fall.",
      "A longer maturity raises a premium bond's price and lowers a discount bond's price."
    ],
    recall: [
      { q: "Price a 3-year 8% bond with face value Rs 100 when the market wants 10%.", a: "8/1.10 + 8/1.10² + 108/1.10³ = Rs 95.03, a discount bond." },
      { q: "Rs 100 grows at 10% for 3 years. Give the future value under compound interest and under simple interest.", a: "Future value: 100 × 1.10³ = Rs 133.10. Simple interest gives Rs 130." },
      { q: "A 10% coupon bond trades at Rs 95. Is its YTM above or below 10%, and why?", a: "Above 10%. The capital gain adds to the coupon. For 3 years, YIELD gives 12.08%." },
      { q: "The RBI raises rates. What happens to an existing 5-year bond, and which risk is this?", a: "The price falls. That is interest rate risk. If rates fall, reinvestment risk appears." },
      { q: "Why does a callable bond pay a higher yield than an identical non-callable bond?", a: "The issuer can call when rates fall, so investors demand extra yield." }
    ]
  },
  chains: [
    {
      "id": "w07-required-return-rises",
      "title": "If the required return on a bond rises",
      "topic": "Bonds",
      "steps": [
        {
          "id": "c.bond-discount-rate",
          "label": "Required return \\(r\\)",
          "dir": "up"
        },
        {
          "id": "c.present-value",
          "label": "Present value of each cash flow",
          "dir": "down",
          "via": "PV_t = \\frac{C_t}{(1+r)^t}",
          "why": "The rate sits in the denominator under every cash flow."
        },
        {
          "id": "c.bond-price",
          "label": "Bond price \\(P_0\\)",
          "dir": "down",
          "via": "P_0 = \\frac{C}{(1+r)^1} + \\frac{C}{(1+r)^2} + \\cdots + \\frac{F + C}{(1+r)^T}",
          "why": "The coupon, the face value, and the maturity are fixed. Only \\(r\\) moves."
        },
        {
          "id": "c.premium-par-discount-bonds",
          "label": "Price against face value",
          "dir": "shift",
          "why": "When \\(r\\) moves above the coupon rate, a par bond becomes a discount bond."
        },
        {
          "id": "c.mark-to-market",
          "label": "Value in the holder's account",
          "dir": "down",
          "why": "Week 8: the holder marks the bond to the new market price, although the issuer pays every coupon."
        }
      ],
      "holds": "The coupon, the face value, and the years to maturity stay the same. The issuer does not default.",
      "trap": "The coupon does not change. It is a percentage of the face value, fixed at issue.",
      "exam": {
        "kind": "numerical",
        "q": "A 3-year 8% bond has a face value of Rs 100. The market rate is 8%. Find the price. The rate rises to 10%. Find the new price. Then find the price if the rate falls to 6% instead.",
        "a": "At 8% the price is Rs 100 (par). At 10%: 8/1.10 + 8/1.10² + 108/1.10³ = 7.27 + 6.61 + 81.14 = Rs 95.03, a discount bond. At 6%: 8/1.06 + 8/1.06² + 108/1.06³ = 7.55 + 7.12 + 90.68 = Rs 105.35, a premium bond. The 2-point fall gains Rs 5.35. The 2-point rise loses only Rs 4.97."
      }
    },
    {
      "id": "w07-risk-premium-rises",
      "title": "If the default risk of the issuer rises",
      "topic": "Bonds",
      "steps": [
        {
          "id": "c.default-risk",
          "label": "Default risk of the issuer",
          "dir": "up"
        },
        {
          "id": "c.risk-premium",
          "label": "Risk premium",
          "dir": "up",
          "why": "A riskier borrower must offer a larger premium to attract lenders."
        },
        {
          "id": "c.bond-discount-rate",
          "label": "Discount rate \\(r\\) for this bond",
          "dir": "up",
          "via": "r = R_f + \\text{risk premium}"
        },
        {
          "id": "c.bond-price",
          "label": "Price of this bond",
          "dir": "down",
          "via": "P_0 = C \\cdot \\frac{1 - (1+r)^{-T}}{r} + \\frac{M}{(1+r)^T}"
        },
        {
          "id": "c.credit-spread",
          "label": "Credit spread over the G-Sec",
          "dir": "up",
          "via": "\\text{Spread} = YTM_{\\text{corporate}} - YTM_{\\text{G-Sec}}",
          "why": "Week 8: the G-Sec yield does not move, so only this issuer's spread widens."
        }
      ],
      "holds": "The risk-free rate and the cash flows of the bond stay the same. Bonds of other issuers do not move.",
      "trap": "Do not use CAPM or beta to find the risk premium of a bond. The instructor said so.",
      "exam": {
        "kind": "numerical",
        "q": "A 5-year 10% bond has a face value of Rs 1,000. The risk-free rate is 6% and the issuer's risk premium is 2%. Find the price. The premium then rises to 4%. Find the new price.",
        "a": "Old \\(r\\) = 6% + 2% = 8%. Coupons: \\(100 \\times \\frac{1 - 1.08^{-5}}{0.08}\\) = Rs 399.27. Face value: 1,000 / 1.08⁵ = Rs 680.58. Price = Rs 1,079.85. New \\(r\\) = 6% + 4% = 10%. This equals the coupon rate, so the price is Rs 1,000 (par). The bond loses Rs 79.85, or 7.4%, and the risk-free rate did not move."
      }
    },
    {
      "id": "w07-risk-free-rises",
      "title": "If the risk-free rate rises",
      "topic": "Rates, money, and banks",
      "steps": [
        {
          "id": "c.risk-free-rate",
          "label": "Risk-free rate \\(R_f\\)",
          "dir": "up"
        },
        {
          "id": "c.parallel-shift",
          "label": "Discount rate of every bond",
          "dir": "up",
          "via": "r = R_f + \\text{risk premium}",
          "why": "Week 8: the risk-free rate sits under every yield, so all yields rise together."
        },
        {
          "id": "c.government-security",
          "label": "Price of a fixed-coupon G-Sec",
          "dir": "down",
          "why": "A G-Sec has almost no default risk. Its coupons are fixed, so its price falls like the price of any fixed-coupon bond."
        },
        {
          "id": "c.floating-rate-bond",
          "label": "Price of a floating rate bond",
          "dir": "same",
          "why": "Its coupon resets against the benchmark and keeps pace with the new rate. Its price barely moves."
        }
      ],
      "holds": "The risk premium of each issuer stays the same.",
      "trap": "Safe from default is not safe from price moves. G-Secs have very low credit risk but high rate sensitivity.",
      "exam": {
        "kind": "numerical",
        "q": "An investor holds a 10-year 10% G-Sec (face value Rs 100) at par. She also holds a floating rate bond with a coupon of repo rate + 2%. The risk-free rate rises by 2 points, and the G-Sec yield goes to 12%. What happens to each price?",
        "a": "G-Sec: \\(10 \\times \\frac{1 - 1.12^{-10}}{0.12} + \\frac{100}{1.12^{10}}\\) = 56.50 + 32.20 = Rs 88.70. The price falls by 11.3%. Floating rate bond: its coupon resets upward, so it pays the new market rate. Its price stays close to Rs 100."
      }
    },
    {
      "id": "w07-coupon-higher",
      "title": "If you choose a bond with a higher coupon rate",
      "topic": "Bonds",
      "steps": [
        {
          "id": "c.coupon",
          "label": "Coupon rate \\(c\\)",
          "dir": "up"
        },
        {
          "id": "c.coupon",
          "label": "Rupee coupon each year",
          "dir": "up",
          "via": "C = c \\times F"
        },
        {
          "id": "c.bond-price",
          "label": "Price at the same market rate",
          "dir": "up",
          "via": "P = f(C,\\ M,\\ T,\\ r)",
          "why": "A higher coupon raises every cash flow, and the discount rate does not change."
        },
        {
          "id": "c.premium-par-discount-bonds",
          "label": "Price against face value",
          "dir": "shift",
          "why": "When the coupon rate moves above the market rate, the bond moves from discount to premium."
        },
        {
          "id": "c.no-arbitrage-pricing",
          "label": "Return to the buyer",
          "dir": "same",
          "why": "Week 8: bonds of the same risk give the same return. The higher price absorbs the extra coupon."
        }
      ],
      "holds": "The market rate, the face value, and the maturity stay the same.",
      "trap": "A cheaper low-coupon bond is not a better deal. Each price is fair at the market rate.",
      "exam": {
        "kind": "numerical",
        "q": "Two 3-year bonds of the same risk have a face value of Rs 100. The market rate is 10%. One pays an 8% coupon and the other a 12% coupon. Find each price. Which bond gives the higher return?",
        "a": "8% coupon: 8/1.10 + 8/1.10² + 108/1.10³ = Rs 95.03. 12% coupon: 12/1.10 + 12/1.10² + 112/1.10³ = Rs 104.97. Both give 10%. The 8% bond adds a gain of Rs 4.97 at maturity. The 12% bond has a loss of Rs 4.97 at maturity."
      }
    },
    {
      "id": "w07-longer-maturity",
      "title": "If the bond has a longer maturity",
      "topic": "Bonds",
      "steps": [
        {
          "id": "c.bond-price-drivers",
          "label": "Years to maturity \\(T\\)",
          "dir": "up"
        },
        {
          "id": "c.present-value",
          "label": "Present value of the face value",
          "dir": "down",
          "via": "\\frac{M}{(1+r)^T}",
          "why": "The face value travels more years back to today."
        },
        {
          "id": "c.bond-price",
          "label": "Price level",
          "dir": "mixed",
          "why": "For a premium bond (\\(r\\) below the coupon rate), the price rises. For a discount bond, the price falls."
        },
        {
          "id": "c.interest-rate-risk",
          "label": "Price change for the same rate move",
          "dir": "up",
          "why": "A change in \\(r\\) compounds over more years, so distant cash flows are hit hardest."
        },
        {
          "id": "c.duration",
          "label": "Duration",
          "dir": "up",
          "why": "Week 8: duration rises with maturity, but at a decreasing rate."
        }
      ],
      "holds": "The coupon rate, the face value, and the market rate stay the same.",
      "trap": "A longer maturity does not always give a higher price. That holds only for a premium bond.",
      "exam": {
        "kind": "numerical",
        "q": "An 8% bond has a face value of Rs 100. Compare a 3-year bond and a 10-year bond at a market rate of 6%, then at 10%.",
        "a": "At 6%: 3-year Rs 105.35, 10-year Rs 114.72. Both are premium bonds, and the longer one has the higher price. At 10%: 3-year Rs 95.03, 10-year Rs 87.71. Both are discount bonds, and the longer one has the lower price. The 4-point rise cuts the 3-year price by 9.8% and the 10-year price by 23.5%."
      }
    },
    {
      "id": "w07-price-falls-ytm",
      "title": "If the market price of a bond falls",
      "topic": "Bonds",
      "steps": [
        {
          "id": "c.bond-price",
          "label": "Market price \\(P_0\\)",
          "dir": "down"
        },
        {
          "id": "c.face-value",
          "label": "Face value \\(F\\)",
          "dir": "same",
          "why": "The issuer still pays \\(F\\). The gain \\(F - P_0\\) rises only because the price fell."
        },
        {
          "id": "c.ytm",
          "label": "Yield to maturity",
          "dir": "up",
          "via": "P_0 = C \\cdot \\frac{1 - \\frac{1}{(1+YTM)^N}}{YTM} + \\frac{M}{(1+YTM)^N}",
          "why": "The cash flows are fixed. Only a higher YTM makes their present value equal the lower price."
        },
        {
          "id": "c.premium-par-discount-bonds",
          "label": "YTM against the coupon rate",
          "dir": "shift",
          "why": "When the price goes below face value, YTM moves from below the coupon rate to above it."
        }
      ],
      "holds": "The coupon, the face value, and the maturity stay the same.",
      "trap": "The coupon rate does not tell you what you earn. The price that you pay sets the return.",
      "exam": {
        "kind": "numerical",
        "q": "A 3-year 10% bond (face value Rs 100, annual coupons) trades at Rs 102. The price then falls to Rs 95. What happens to the YTM?",
        "a": "At Rs 102 the YTM is about 9.21%, below the 10% coupon, because the bond is at a premium. At Rs 95, =YIELD(DATE(2024,1,1), DATE(2027,1,1), 10%, 95, 100, 1) gives 12.08%, above the coupon. Check: =PRICE at 12.08% gives 95.01. The Rs 5 gain at maturity adds to the coupons, so the YTM rises."
      }
    },
    {
      "id": "w07-callable-rates-fall",
      "title": "If market rates fall below the coupon of a callable bond",
      "topic": "Bonds",
      "steps": [
        {
          "id": "c.bond-discount-rate",
          "label": "Market rate",
          "dir": "down"
        },
        {
          "id": "c.price-yield-relationship",
          "label": "Value of the high-coupon bond",
          "dir": "up",
          "why": "The fixed 12% coupon is now far above the coupons on new bonds."
        },
        {
          "id": "c.callable-bond",
          "label": "Chance that the issuer calls",
          "dir": "up",
          "why": "The issuer can repay early and borrow again at the lower rate."
        },
        {
          "id": "c.ex-callable-refinancing",
          "label": "Interest cost of the issuer",
          "dir": "down",
          "via": "12\\% - 8\\% = 4\\% \\text{ a year}",
          "why": "ABC calls its 12% bond and issues new 8% bonds."
        },
        {
          "id": "c.reinvestment-risk",
          "label": "Income of the investor",
          "dir": "down",
          "why": "The investor gets the principal back and must reinvest at about 8%."
        }
      ],
      "holds": "The issuer, not the investor, decides whether to call.",
      "trap": "The investor cannot force the call and cannot stop it. That is why a callable bond must offer a higher yield than an identical non-callable bond.",
      "exam": {
        "kind": "numerical",
        "q": "You hold Rs 1,00,000 face value of ABC Limited 12% callable bonds. ABC has Rs 100 crore of these bonds. Market rates fall to 8%. ABC calls the bonds and repays the principal. Find the change in your yearly income and in ABC's yearly interest cost.",
        "a": "Your coupons fall from 12% × Rs 1,00,000 = Rs 12,000 to 8% × Rs 1,00,000 = Rs 8,000 a year. You lose Rs 4,000 a year. ABC's interest cost falls from Rs 12 crore to Rs 8 crore a year. ABC saves Rs 4 crore a year. The call moves the benefit of lower rates from the investor to the issuer."
      }
    }
  ]
};
