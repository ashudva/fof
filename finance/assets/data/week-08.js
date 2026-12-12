// Week 8 notes. Author: Group C note worker. Sources: week-08/transcripts.md, lecture.txt, l28-l31 lesson HTML, reading.html, reference.html.
window.FIN_NOTES = window.FIN_NOTES || { weeks: {} };
window.FIN_NOTES.weeks["week-08"] = {
  week: 8,
  title: "Bond Portfolio Management (Part 2)",
  module: "Bond portfolio management",
  overview: "How much does a bond's price move when rates change, and can a manager protect a future payment from that move? This week solves for the yield to maturity, measures price sensitivity with duration, balances price risk against reinvestment risk through immunisation, and shows that every yield is built in layers on the risk-free rate.",
  bigIdea: "Duration is the balance point of a bond's cash flows. It tells you how far the price moves when yields change, and if you match it to your horizon, price risk and reinvestment risk cancel out.",
  detailed: {
    sections: [
      {
        id: "w08-ytm",
        conceptIds: ["c.ytm", "c.ex-ytm-three-prices", "c.excel-rate-function"],
        heading: "Yield to maturity: the return that the price gives you",
        body: {
          what: "<b>Yield to maturity (YTM)</b> is the internal rate of return that a bond offers at its current market price, if you hold it to maturity and reinvest every coupon at the same rate. Week 7 owns the definition.",
          why: "We do not choose a bond's price. The market sets it every moment, so the price is something that we observe. The coupon, face value, and maturity are fixed, so the YTM is the one unknown.",
          how: [
            "Last week: discount rate in, price out. This week: price in, YTM out.",
            "The coupon rate is the bond's promise. The YTM is the bond's reality.",
            "Below face value, the capital gain pushes YTM above the coupon rate. Above face value, the capital loss pulls YTM below it.",
            "Use <b>YIELD</b> when you know the settlement and maturity dates. Use <b>RATE</b> when you know only the number of periods."
          ]
        },
        formula: [
          { label: "Bond pricing equation, solved for YTM", latex: "P_0 = \\sum_{t=1}^{N} \\frac{C}{(1+YTM)^t} + \\frac{F}{(1+YTM)^N}" },
          { label: "RATE syntax", latex: "\\text{RATE}(n,\\ \\text{pmt},\\ -P,\\ F)", where: ["\\(n\\): number of periods", "\\(\\text{pmt}\\): coupon each period (Rs)", "\\(-P\\): price paid, entered as a negative outflow", "\\(F\\): face value at maturity"] }
        ],
        example: {
          title: "One ABC Limited bond bought at three prices",
          given: "Face value Rs 100, coupon 8% annual, 3 years. Cash flows Rs 8, Rs 8, Rs 108.",
          steps: [
            "Investor A pays Rs 100 (par). No capital gain. YTM = 8.00%.",
            "Investor B pays Rs 95 (discount). Capital gain Rs 5. =RATE(3, 8, -95, 100) gives 10.01%.",
            "Investor C pays Rs 105 (premium). Capital loss Rs 5. =RATE(3, 8, -105, 100) gives 6.13%."
          ],
          result: "Same bond, same coupons, three different returns. Only the price paid changed."
        },
        visual: {
          widget: "bar",
          title: "Same bond, same coupons: the less you pay, the higher your YTM",
          caption: "The 3-year 8% ABC Limited bond bought at a discount, at par, and at a premium.",
          conceptIds: ["c.ex-ytm-three-prices", "c.ytm"],
          alt: "Bar chart. Bought at Rs 95, the YTM is 10.01%. At Rs 100, it is 8.00%. At Rs 105, it is 6.13%.",
          params: { categories: ["Bought at Rs 95 (discount)", "Bought at Rs 100 (par)", "Bought at Rs 105 (premium)"], values: [10.01, 8.0, 6.13], role: "return", format: "pct", digits: 2, xLabel: "Yield to maturity (%)" }
        },
        table: {
          headers: ["Price paid", "Coupon rate", "Capital gain or loss", "YTM"],
          rows: [["Rs 100 (par)", "8%", "Rs 0", "8.00%"], ["Rs 95 (discount)", "8%", "+Rs 5", "10.01%"], ["Rs 105 (premium)", "8%", "-Rs 5", "6.13%"]]
        },
        pitfalls: [
          "Enter the price as a negative number in RATE. It is a cash outflow.",
          "Instructor stress: compare bonds of similar risk by YTM, not by coupon or by price. Among similar bonds at 8%, 9%, and 10% YTM, choose the 10% bond.",
          "Practice: =RATE(5, 10, -92, 100) = 12.23%. =RATE(4, 6, -110, 100) = 3.29%.",
          "Three friends buy one used car for Rs 4.5, 5, and 5.5 lakh and all sell it for Rs 5 lakh. The price paid sets the return, as it does for a bond."
        ]
      },
      {
        id: "w08-zero-coupon",
        conceptIds: ["c.zero-coupon-bond", "c.treasury-strips"],
        heading: "A special bond: the zero coupon bond",
        body: {
          what: "A <b>zero coupon bond</b> pays no coupons. You buy it at a deep discount and get the full face value at maturity. All of the return is the gap between the two.",
          why: "It is the purest bond. There is no coupon to confuse the picture, so the YTM is the capital gain, annualised.",
          how: [
            "All middle terms of the pricing equation vanish. Only one cash flow is left, so you can solve the YTM directly, with no trial and error.",
            "No coupons means no reinvestment risk. If you hold it to maturity, your realised return equals the YTM.",
            "All the value sits in one distant payment, so it is the most rate-sensitive bond. Its duration equals its maturity.",
            "In India the RBI issues zero coupon bonds. In the United States, <b>Treasury STRIPS</b> strip the coupons off a government bond and sell each cash flow as its own zero."
          ]
        },
        formula: [
          { label: "Zero coupon price", latex: "P = \\frac{F}{(1+YTM)^T}" },
          { label: "Zero coupon YTM", latex: "YTM = \\left(\\frac{F}{P}\\right)^{1/T} - 1" }
        ],
        example: {
          title: "Pay Rs 70 today, get Rs 100 in 5 years",
          given: "\\(P\\) = Rs 70, \\(F\\) = Rs 100, \\(T\\) = 5.",
          steps: ["\\(F/P\\) = 100 / 70 = 1.4286.", "Take the fifth root: \\(1.4286^{1/5}\\) = 1.0739.", "Subtract 1: YTM = 7.39%.", "Excel: =RATE(5, 0, -70, 100) gives the same answer."],
          result: "Coupon rate 0%, YTM 7.39%. The coupon rate alone would suggest no return at all."
        },
        visual: {
          widget: "line",
          title: "With no coupons, the price climbs from Rs 70 to Rs 100 at 7.39% a year",
          caption: "The Week 7 zero coupon example, if its yield stays at 7.39%. The rise in price is the whole return.",
          conceptIds: ["c.zero-coupon-bond"],
          alt: "A line rises from Rs 70 at purchase through Rs 75.18, Rs 80.73, Rs 86.70, and Rs 93.11 to Rs 100 at year 5.",
          params: { x: [0, 1, 2, 3, 4, 5], series: [{ label: "Price", values: [70, 75.18, 80.73, 86.7, 93.11, 100] }], xLabel: "Years after purchase", yLabel: "Price (Rs)", yFormat: "num", digits: 0 }
        },
        pitfalls: [
          "To compute YTM you need: for a coupon bond, the number of payments, the coupon, the price, and the maturity value. For a zero, only the number of payments, the price, and the maturity value.",
          "No reinvestment risk does not mean no risk. The zero carries the highest interest rate risk of the family."
        ]
      },
      {
        id: "w08-mark-to-market",
        conceptIds: ["c.mark-to-market", "c.bond-price-volatility"],
        heading: "Mark-to-market and bond price volatility",
        body: {
          what: [
            "<b>Mark-to-market:</b> update the value of a bond to its current market price, not the price that you paid. Week 10 owns the term for futures.",
            "<b>Bond price volatility:</b> the size of the price change when yields change."
          ],
          why: "A bond fund worth Rs 10,000 crore at 9 am is worth Rs 9,700 crore at 3.30 pm. Nobody defaulted and no coupon was missed. Only the market rate changed.",
          how: [
            "Banks, mutual funds, insurers, pension funds, and foreign investors trade millions of bonds a day. Each trade sets a new price.",
            "So a bond has a market value today even if you never plan to sell it. Mutual funds use the same principle for their daily net asset value (NAV).",
            "Prices fall by a smaller amount at each 1-point rise in yield. The curve is not a straight line.",
            "A 2-point move, which can happen in a year, changes a 5-year bond's value by about 7% to 8%."
          ]
        },
        example: {
          title: "Rahul's ABC bond after an RBI rate hike",
          given: "ABC Limited, face value Rs 100, coupon 8%, 5 years, bought at Rs 100 (YTM 8%). New bonds now pay 9%.",
          steps: ["Discount the same cash flows at 9%.", "With 5 full years left, the price is Rs 96.11. Rahul bought one month ago, so the clean price is about Rs 96.14.", "ABC paid every coupon. The demat account still shows a loss."],
          result: "The market repriced the bond downward because comparable bonds now pay more."
        },
        table: {
          headers: ["YTM", "6%", "7%", "8%", "9%", "10%"],
          rows: [["ABC 5-year 8% bond price (Rs)", "108.42", "104.10", "100.00", "96.11", "92.42"], ["Zone", "Premium", "Premium", "Par", "Discount", "Discount"]]
        },
        pitfalls: [
          "The video shows Rs 96.37. With 5 full years left at 9%, the price is Rs 96.11. One month later the clean price is about Rs 96.14. Rs 96.37 matches neither.",
          "Gains and losses are not equal: from 8%, a 2-point fall gives +Rs 8.42 and a 2-point rise gives -Rs 7.58.",
          "Week 12 returns to this fund story: Arvind loses Rs 300 crore in one day and must value bonds that did not trade."
        ]
      },
      {
        id: "w08-yield-forces",
        conceptIds: ["c.bond-yield-forces", "c.monetary-policy", "c.inflation", "c.ilfs-crisis", "c.contagion", "c.global-spillover", "c.bond-supply-demand"],
        heading: "Five forces that move bond yields",
        body: {
          what: "The yield that the market demands is not fixed. Five forces move it: monetary policy, inflation, credit events, global spillover, and supply and demand.",
          why: "Priya asks what makes the YTM change. The answer links the bond market to the central bank, prices, other markets, and the government's budget.",
          how: [
            "<b>Monetary policy</b> (Week 2): an RBI repo rate hike raises short-term borrowing costs, and yields across maturities tend to rise. From April 2022 to February 2023 the RBI raised the repo rate by 250 basis points, and the 10-year G-Sec yield moved by more than 130 basis points.",
            "<b>Inflation</b> (Week 1): CPI inflation of 7.4% against an expected 6.8% can lift yields within minutes. Investors protect their real return.",
            "<b>Credit events:</b> in September 2018 IL&amp;FS defaulted despite the highest credit rating. Corporate yields rose, G-Sec yields stayed lower, and credit spreads widened sharply. The spread of this stress to sound firms is <b>contagion</b>.",
            "<b>Global spillover:</b> when the US Federal Reserve raises rates, foreign portfolio investors can sell Indian bonds for US Treasuries. The rupee, crude oil, and geopolitics also matter.",
            "<b>Supply and demand:</b> large government borrowing adds supply, so yields must rise. RBI open market purchases add demand, so prices rise and yields fall."
          ]
        },
        visual: {
          widget: "mermaid",
          title: "Five forces push one yield, and the price moves the other way",
          caption: "The forces can reinforce or offset each other. A repo cut can be offset by higher inflation expectations.",
          conceptIds: ["c.bond-yield-forces", "c.monetary-policy", "c.inflation", "c.ilfs-crisis", "c.global-spillover", "c.bond-supply-demand"],
          alt: "The five forces move the market yield. A higher yield cuts bond prices and fund values.",
          code: "flowchart TD\n  A[\"Five forces on yields\"] --> Y[\"Market yield\"]\n  Y --> P[\"Prices and NAVs fall\"]\n  class A ctx\n  class Y ret\n  class P risk"
        },
        pitfalls: [
          "The forces interact. A move to safer investments can lower G-Sec yields and raise corporate yields at the same time.",
          "In a market-wide credit shock, the risk-free rate can fall as investors flee to government bonds. G-Sec prices rise while corporate bond prices fall.",
          "Bond traders watch the weekly government bond auction calendar as closely as major economic data."
        ]
      },
      {
        id: "w08-meera",
        conceptIds: ["c.ex-meera-portfolio"],
        heading: "Meera's portfolio: same shock, different reactions",
        body: {
          what: "On 12 September 2001, money flees to government bonds and yields fall across the market. Every bond in Meera's Rs 2,000 crore portfolio rises, but each by a different amount.",
          why: "Knowing the direction is not enough for risk management. A manager must estimate the size of the move before it happens.",
          how: [
            "Meera holds 2-year G-Secs, 5-year 8% ABC bonds, 20-year 7% G-Secs, and 15-year zero coupon bonds.",
            "The short bond barely moves. The zero coupon bond moves most, more than the 20-year coupon bond.",
            "Rahul thinks that duration is another word for maturity. Meera corrects him: maturity tells when a bond's life ends, duration tells how strongly its price reacts."
          ]
        },
        visual: {
          widget: "bar",
          title: "When yields fall 1 point, the 15-year zero gains about 8 times as much as the 2-year bond",
          caption: "Illustrative numbers: every yield falls from 8% to 7%. The 2-year G-Sec is taken as an 8% coupon bond.",
          conceptIds: ["c.ex-meera-portfolio", "c.duration"],
          alt: "Bar chart of price gains for a fall in yield from 8% to 7%. 2-year 8% G-Sec 1.81%, 5-year 8% ABC bond 4.10%, 20-year 7% G-Sec 10.89%, 15-year zero coupon bond 14.97%.",
          params: { categories: ["2-year 8% G-Sec", "5-year 8% ABC bond", "20-year 7% G-Sec", "15-year zero coupon"], values: [1.81, 4.1, 10.89, 14.97], role: "return", highlight: "15-year zero coupon", format: "pct", digits: 2, xLabel: "Price gain when the yield falls from 8% to 7% (%)" }
        },
        pitfalls: [
          "A shorter-maturity zero (15 years) can beat a longer coupon bond (20 years). Its duration is 15 years, against about 10.9 years for the 20-year 7% bond.",
          "On a volatile day, the difference between maturity and duration can be worth several crore rupees."
        ]
      },
      {
        id: "w08-volatility-properties",
        conceptIds: ["c.bond-volatility-properties"],
        heading: "Four properties of bond price volatility",
        body: {
          what: "Four rules describe how bond prices react to yields. The first gives the direction. The other three give the size.",
          why: "Together they explain Meera's screen, and they lead to one number that captures them all: duration.",
          how: [
            "<b>1. Opposite directions:</b> yields up, prices down. This comes straight from discounting.",
            "<b>2. Asymmetry:</b> a fall in yield raises the price more than an equal rise lowers it.",
            "<b>3. Maturity:</b> longer bonds are more sensitive. Distant cash flows are discounted over more years, so a small rate change compounds.",
            "<b>4. Coupon:</b> at the same maturity, lower coupons are more sensitive. A high coupon pays cash early, and early cash anchors the price."
          ]
        },
        visual: {
          widget: "bar",
          title: "The 30-year bond swings more than 4 times as much as the 3-year bond",
          caption: "8% coupon bonds at par. The swing is the price at a 7% yield minus the price at a 9% yield.",
          conceptIds: ["c.bond-volatility-properties", "c.bond-price-volatility"],
          alt: "Bar chart of price swings for a yield move from 7% to 9%. 3-year Rs 5.16, 10-year Rs 13.44, 20-year Rs 19.72, 30-year Rs 22.68.",
          params: { categories: ["3-year", "10-year", "20-year", "30-year"], values: [5.16, 13.44, 19.72, 22.68], role: "risk", highlight: "30-year", format: "num", digits: 2, xLabel: "Price swing, yield 7% to 9% (Rs per Rs 100)" }
        },
        table: {
          headers: ["Property", "Numbers (computed)"],
          rows: [
            ["Asymmetry: 10-year 8% bond at par, yield ±2 points", "6%: Rs 114.72 (+14.72%). 10%: Rs 87.71 (-12.29%)."],
            ["Maturity: 8% bonds, yield 7% vs 9%", "3-year Rs 5.16, 10-year Rs 13.44, 20-year Rs 19.72, 30-year Rs 22.68"],
            ["Coupon: 10-year bonds at 8%, yield falls 1 point", "12% coupon +6.53%, 4% coupon +7.89%, zero coupon +9.75%"]
          ]
        },
        pitfalls: ["Lower coupon means more sensitive, so the zero coupon bond is the extreme case of property 4."]
      },
      {
        id: "w08-convexity",
        conceptIds: ["c.convexity"],
        heading: "Convexity: the curve in the price-yield line",
        body: {
          what: "<b>Convexity</b> is the curved shape of the price-yield relationship. It causes the asymmetry: gains beat losses for equal yield moves.",
          why: "As yields fall, distant cash flows gain value at an increasing rate. As yields rise, values fall, but a price can never go below zero.",
          how: [
            "A duration estimate is a straight line, the tangent to the curve.",
            "The actual price rise is slightly larger than the duration estimate. The actual price fall is slightly smaller.",
            "For small yield moves, the tangent is close. For large moves, convexity matters."
          ]
        },
        visual: {
          widget: "bar",
          title: "A 2-point fall in yield gains more than a 2-point rise loses",
          caption: "10-year 8% bond at par. Duration predicts ±13.42% for both moves. Convexity makes the gain bigger and the loss smaller.",
          conceptIds: ["c.convexity", "c.bond-volatility-properties"],
          alt: "Two bars. When the yield falls to 6%, the price rises 14.72%. When the yield rises to 10%, the price falls 12.29%.",
          params: { categories: ["Yield falls to 6%", "Yield rises to 10%"], values: [14.72, -12.29], role: "return", format: "pct", digits: 2, xLabel: "Price change from Rs 100 (%)" }
        },
        pitfalls: ["Convexity works in the holder's favour: good for gains, kind to losses."]
      },
      {
        id: "w08-duration",
        conceptIds: ["c.duration", "c.macaulay-duration"],
        heading: "Duration: the balance point of the cash flows",
        body: {
          what: [
            "<b>Duration</b> is the weighted average time at which you receive a bond's present-value-weighted cash flows. It is measured in years.",
            "<b>Macaulay duration</b> is the formula: weight each payment time by that payment's share of the price, then add."
          ],
          why: "Maturity says only when the last payment arrives. Duration counts every payment, so it measures price sensitivity, which maturity does not.",
          how: [
            "Picture a plank. Each coupon is a small weight at years 1, 2, 3. The principal is a large weight at maturity. Duration is the point where the plank balances.",
            "Large, frequent coupons pull the balance point towards today, so duration is shorter than maturity.",
            "A zero coupon bond has one weight at maturity, so its duration equals its maturity.",
            "Steps: find the PV of each cash flow at the YTM. Divide by the price to get the weights. Multiply each weight by its time. Add. Excel: DURATION."
          ]
        },
        formula: [
          { label: "Macaulay duration", latex: "D_{Mac} = \\sum_{t=1}^{N} t \\cdot \\frac{PV(CF_t)}{P}", where: ["\\(PV(CF_t)\\): present value of the cash flow at time \\(t\\), at the YTM", "\\(P\\): price (the sum of all PVs)"] }
        ],
        example: {
          title: "Duration of the ABC 5-year 8% bond",
          given: "Face value and price Rs 100, coupon 8%, YTM 8%, 5 years.",
          steps: [
            "PVs: 8/1.08 = 7.41, 8/1.08² = 6.86, 8/1.08³ = 6.35, 8/1.08⁴ = 5.88, 108/1.08⁵ = 73.50. Total Rs 100.",
            "Weights: 0.0741, 0.0686, 0.0635, 0.0588, 0.7350.",
            "Time × weight: 0.0741 + 0.1372 + 0.1905 + 0.2352 + 3.6750 = 4.312.",
            "Macaulay duration = 4.31 years."
          ],
          result: "The bond matures in 5 years, but in present-value terms you recover it in 4.31 years."
        },
        visual: {
          widget: "bar",
          title: "Rs 73.50 of the price arrives in year 5, yet the coupons pull duration to 4.31 years",
          caption: "Present value of each cash flow of the ABC 5-year 8% bond at an 8% YTM. These are the weights on the plank.",
          conceptIds: ["c.macaulay-duration", "c.duration"],
          alt: "Column chart of present values: year 1 Rs 7.41, year 2 Rs 6.86, year 3 Rs 6.35, year 4 Rs 5.88, year 5 Rs 73.50. The weighted average time is 4.31 years.",
          params: { categories: ["Year 1", "Year 2", "Year 3", "Year 4", "Year 5"], values: [7.41, 6.86, 6.35, 5.88, 73.5], role: "return", horizontal: false, format: "num", digits: 2, yLabel: "Present value (Rs)" }
        },
        pitfalls: [
          "Duration is not maturity. Only for a zero coupon bond are they equal.",
          "Instructor stress: the live class listed duration, volatility, and reinvestment as the important bond ideas to carry forward."
        ]
      },
      {
        id: "w08-modified-duration",
        conceptIds: ["c.modified-duration", "c.dollar-duration"],
        heading: "Modified duration: from years to a price change",
        body: {
          what: [
            "<b>Modified duration</b> is Macaulay duration divided by 1 + YTM. It estimates the percentage price change for a change in yield.",
            "<b>Dollar duration</b> (rupee duration) turns that percentage into money."
          ],
          why: "Macaulay duration is in years, which describes timing. A risk manager needs to know how much money a yield move costs.",
          how: [
            "Step 1: compute Macaulay duration (Excel: DURATION).",
            "Step 2: divide by \\(1 + y\\) to get modified duration (Excel: MDURATION).",
            "Step 3: multiply by the yield change in decimals, with a minus sign. 1 percentage point is 0.01.",
            "The estimate is a straight line. Because of convexity, actual rises are a little larger and actual falls a little smaller."
          ]
        },
        formula: [
          { label: "Modified duration", latex: "D_{Mod} = \\frac{D_{Mac}}{1 + y}" },
          { label: "Price change estimate", latex: "\\%\\Delta P \\approx -D_{Mod} \\times \\Delta y" },
          { label: "Dollar duration", latex: "\\Delta P \\approx -D_{Mod} \\times P \\times \\Delta y" }
        ],
        example: {
          title: "ABC bond and a 1-point yield move",
          given: "Macaulay duration 4.31 years, YTM 8%, price Rs 100.",
          steps: [
            "Modified duration = 4.31 / 1.08 = 3.99.",
            "Yield rises 1 point: -3.99 × 0.01 = -3.99%. The actual price is Rs 96.11, a fall of 3.89%.",
            "Yield falls 1 point: +3.99%. The actual price is Rs 104.10, a rise of 4.10%.",
            "Rupee impact on a Rs 1,000 crore holding for +25 basis points: -3.99 × 1,000 × 0.0025 = about -Rs 9.98 crore."
          ],
          result: "Modified duration 3.99: each 1-point move in yield moves the price by about 4%."
        },
        visual: {
          widget: "bondPriceYield",
          title: "Duration is the tangent to the price curve, and the curve stays above it",
          caption: "The ABC 5-year 8% bond. The dashed tangent is the duration estimate. Move the yield and compare the estimate with the actual change in the readout.",
          conceptIds: ["c.modified-duration", "c.duration", "c.convexity"],
          alt: "A curved price-yield line for the ABC 5-year 8% bond with a dashed tangent at 8%. Price Rs 100, Macaulay duration 4.31 years, modified duration 3.99. For a 1-point rise, the estimate is -3.99% and the actual change is -3.89%.",
          params: { face: 100, couponRate: 8, years: 5, ytm: 8, freq: 1, minY: 2, maxY: 16 }
        },
        pitfalls: [
          "Write the yield change in decimals: 1 point = 0.01, 25 basis points = 0.0025.",
          "Do not drop the minus sign. Yields up, price down.",
          "Simple rule of thumb from the lesson: modified duration 8 and a 1-point rise in rates give a fall of about 8%.",
          "The video shows a loss of about Rs 9 crore for a 25 basis point move, with inputs that appear only on screen. The Rs 1,000 crore case above is a worked substitute."
        ]
      },
      {
        id: "w08-duration-properties",
        conceptIds: ["c.duration-properties"],
        heading: "Four properties of duration",
        body: {
          what: "Duration follows four rules. They mirror the properties of bond price volatility.",
          why: "With these rules you can rank bonds by interest rate risk without a spreadsheet.",
          how: [
            "<b>Zero coupon:</b> duration = maturity. A 10-year zero has a duration of exactly 10 years.",
            "<b>Maturity:</b> duration rises with maturity, but at a decreasing rate. A 30-year bond's duration is not twice a 15-year bond's.",
            "<b>Coupon:</b> duration falls as the coupon rate rises, because more cash arrives early.",
            "<b>Yield:</b> duration falls as the YTM rises, because a high yield shrinks distant cash flows the most."
          ]
        },
        visual: {
          widget: "line",
          title: "Coupon bonds' duration rises with maturity but flattens far below it",
          caption: "Macaulay duration at an 8% yield. The zero coupon line is the diagonal where duration equals maturity.",
          conceptIds: ["c.duration-properties", "c.duration"],
          alt: "Three lines of duration against maturity. The zero coupon line rises to 30 years at a 30-year maturity. The 4% coupon line flattens at 13.8 years and the 12% coupon line at 11.6 years.",
          params: {
            x: [1, 2, 3, 5, 7, 10, 15, 20, 25, 30],
            series: [
              { label: "Zero coupon", values: [1, 2, 3, 5, 7, 10, 15, 20, 25, 30] },
              { label: "4% coupon", values: [1, 1.96, 2.88, 4.59, 6.13, 8.12, 10.62, 12.26, 13.25, 13.77], role: "risk" },
              { label: "12% coupon", values: [1, 1.9, 2.71, 4.11, 5.29, 6.74, 8.57, 9.88, 10.84, 11.55] }
            ],
            emphasis: 1,
            xLabel: "Maturity (years)",
            yLabel: "Macaulay duration (years)",
            yFormat: "num",
            digits: 1
          }
        },
        table: {
          headers: ["Property", "Check (computed at 8% unless stated)"],
          rows: [
            ["Coupon up, duration down", "10-year bonds: 12% coupon 6.74 years, 4% coupon 8.12 years"],
            ["Maturity up at a decreasing rate", "8% coupon: 15-year 9.24 years, 30-year 12.16 years (not double)"],
            ["Yield up, duration down", "10-year 8% bond: 7.64 years at 4%, 7.25 at 8%, 6.84 at 12%"]
          ]
        },
        pitfalls: ["Zero coupon bonds are the most rate-sensitive bonds of a given maturity, because all their weight sits at the end."]
      },
      {
        id: "w08-svb",
        conceptIds: ["c.svb-collapse"],
        heading: "Silicon Valley Bank: duration at the scale of a bank",
        body: {
          what: "Silicon Valley Bank (SVB) held about USD 91 billion of held-to-maturity securities, mostly long mortgage-backed securities and US Treasuries, with a duration of about 6 to 7 years.",
          why: "In 2022 and 2023 the US Federal Reserve raised rates by 525 basis points. Duration shows how large the hit to a bank's balance sheet can be.",
          how: [
            "The unrealised loss reached about USD 17 billion, more than the bank's total equity.",
            "The actual loss was below the duration estimate because of coupon income and the gradual repayment of mortgage principal.",
            "The estimate still gave the correct order of magnitude, before any loss appeared."
          ]
        },
        example: {
          title: "Duration estimate of SVB's loss",
          given: "Modified duration 6.5, yield change 5.25 points (0.0525), portfolio USD 91 billion.",
          steps: ["-6.5 × 0.0525 = -0.341, a fall of about 34%.", "-0.341 × 91 = about -31."],
          result: "Estimated loss about USD 31 billion. Actual unrealised loss about USD 17 billion."
        },
        formula: [{ label: "SVB duration estimate (USD billion)", latex: "\\Delta P \\approx -6.5 \\times 0.0525 \\times 91 \\approx -31" }],
        visual: {
          widget: "bar",
          title: "Duration flagged a USD 31 billion hit, and even the USD 17 billion actual loss beat the bank's equity",
          caption: "SVB's held-to-maturity securities after the 525 basis point rise in US rates.",
          conceptIds: ["c.svb-collapse", "c.modified-duration"],
          alt: "Two bars. The duration estimate is a loss of about USD 31 billion. The actual unrealised loss was about USD 17 billion.",
          params: { categories: ["Duration estimate", "Actual unrealised loss"], values: [-31, -17], role: "risk", format: "num", digits: 0, xLabel: "Loss on held-to-maturity securities (USD billion)" }
        },
        pitfalls: ["Held to maturity does not remove the risk. A forced sale turns paper losses into real ones, as Week 7 showed."]
      },
      {
        id: "w08-risk-offset",
        conceptIds: ["c.price-reinvestment-offset", "c.ex-rahul-holding-period", "c.interest-rate-risk", "c.reinvestment-risk"],
        heading: "Price risk vs reinvestment risk: the offset",
        body: {
          what: [
            "A rate change moves two effects in opposite directions. The <b>price effect</b> is interest rate risk. The <b>reinvestment effect</b> is reinvestment risk.",
            "They are not equal in general. When the holding period equals the bond's duration, they offset each other for small rate changes."
          ],
          why: "A provident fund must pay Rs 100 crore in 5 years. If rates fall, coupons earn less. If rates rise, the bonds are worth less. The manager needs a way to balance the two.",
          how: [
            "Rates rise: the selling price falls (bad), but coupons are reinvested at more (good).",
            "Rates fall: the selling price rises (good), but coupons are reinvested at less (bad).",
            "If you hold for less than the duration, the price effect wins. If you hold for longer, the reinvestment effect wins."
          ]
        },
        example: {
          title: "Rahul sells a 5-year 8% bond after 3 years",
          given: "ABC bond, face value Rs 100, coupon 8%, bought at Rs 100 (YTM 8%). Rates move once, just after purchase, and stay. He sells with 2 years left.",
          steps: [
            "Rates stay at 8%: coupons grow to Rs 25.97 and the bond sells at Rs 100. No surprise.",
            "Rates rise to 10%: sale price = 8/1.10 + 108/1.10² = Rs 96.53, a loss of Rs 3.47.",
            "Coupons at 10%: 8 × 1.10² + 8 × 1.10 + 8 = Rs 26.48, a gain of Rs 0.51 against Rs 25.97.",
            "Rates fall to 6%: sale price = 8/1.06 + 108/1.06² = Rs 103.67, a gain of Rs 3.67.",
            "Coupons at 6%: 8 × 1.06² + 8 × 1.06 + 8 = Rs 25.47, a loss of about Rs 0.50."
          ],
          result: "The effects move in opposite directions but do not cancel. Rahul's 3 years are shorter than the 4.31-year duration, so the price effect wins."
        },
        visual: {
          widget: "bar",
          title: "Over 3 years the price effect swamps the reinvestment effect",
          caption: "Rahul's gains and losses per Rs 100 bond against the no-change case, if rates move to 10% or to 6%.",
          conceptIds: ["c.price-reinvestment-offset", "c.ex-rahul-holding-period"],
          alt: "Bar chart. Rates at 10%: price effect -3.47, reinvestment effect +0.51. Rates at 6%: price effect +3.67, reinvestment effect -0.50.",
          params: { categories: ["Rates 10%: price effect", "Rates 10%: reinvestment effect", "Rates 6%: price effect", "Rates 6%: reinvestment effect"], values: [-3.47, 0.51, 3.67, -0.5], role: "return", format: "num", digits: 2, xLabel: "Gain or loss after 3 years (Rs per Rs 100 bond)" }
        },
        table: {
          headers: ["", "Rates rise", "Rates fall"],
          rows: [["Price effect (interest rate risk)", "Unfavourable", "Favourable"], ["Reinvestment effect (reinvestment risk)", "Favourable", "Unfavourable"]]
        },
        pitfalls: [
          "Knowledge check: rates fall from 8% to 6%. The selling price rises, but coupon reinvestment income falls.",
          "Every coupon bond carries both risks. The goal is often to balance them, not to remove all risk."
        ]
      },
      {
        id: "w08-immunisation",
        conceptIds: ["c.immunisation", "c.portfolio-duration", "c.ex-immunisation-two-bonds"],
        heading: "Bond portfolio immunisation",
        body: {
          what: [
            "<b>Portfolio duration</b> is the weighted average of the durations of the bonds, with weights by value.",
            "<b>Bond portfolio immunisation</b> sets the portfolio's Macaulay duration equal to the investment horizon or the time to a future liability."
          ],
          why: "Then, for small parallel yield changes, the price effect and the reinvestment effect offset each other. The value at the horizon stays close to the target.",
          how: [
            "Think of two clocks: one for the timing of the portfolio's cash flows, one for when you need the money. Immunisation keeps them in step.",
            "Find the present value of the liability. That is the amount to invest today.",
            "Mix a short bond and a long bond so that the weighted duration hits the target.",
            "Duration drifts as time passes and rates move, so rebalance the portfolio from time to time."
          ]
        },
        formula: [
          { label: "Portfolio duration", latex: "D_P = \\sum_{i=1}^{n} w_i D_i" },
          { label: "Weight in the short bond", latex: "w \\times D_X + (1 - w) \\times D_Y = H" }
        ],
        example: {
          title: "Immunise a Rs 100 crore payment due in 5 years",
          given: "Market YTM 8%. Bond X: 3 years, 8% coupon, duration 2.78. Bond Y: 8 years, 8% coupon, duration 6.07 (lesson value).",
          steps: [
            "Invest today: 100 / 1.08⁵ = Rs 68.06 crore.",
            "Neither bond alone has a 5-year duration. Solve \\(2.78w + 6.07(1 - w) = 5\\).",
            "\\(-3.29w = -1.07\\), so \\(w\\) = 0.3252.",
            "Bond X: 32.52% = Rs 22.13 crore. Bond Y: 67.48% = Rs 45.93 crore."
          ],
          result: "The portfolio's Macaulay duration is 5 years. For a small parallel shift in yields, its value at year 5 stays close to Rs 100 crore."
        },
        visual: {
          widget: "line",
          title: "Hold for the duration and your return stays at 8% whatever rates do",
          caption: "Rahul's ABC 5-year 8% bond. The rate moves once, just after purchase. The 3-year holder is exposed. The 4.31-year holder is immunised.",
          conceptIds: ["c.immunisation", "c.price-reinvestment-offset"],
          alt: "Two lines of realised annual return against the new market rate. Held for 3 years, the return falls from 8.90% at a 6% rate to 7.15% at 10%. Held for 4.31 years, the duration, it stays at about 8.00% across all rates.",
          params: {
            x: [6, 7, 8, 9, 10],
            series: [
              { label: "3 years", values: [8.9, 8.44, 8.0, 7.57, 7.15] },
              { label: "4.31 years", values: [8.01, 8.0, 8.0, 8.0, 8.01], role: "safe" }
            ],
            emphasis: 1,
            xLabel: "New market rate after purchase (%)",
            yLabel: "Realised annual return (%)",
            yFormat: "pct",
            digits: 2,
          }
        },
        table: {
          headers: ["Portfolio duration example", "Value"],
          rows: [["Bond A: duration 4 years, 40% of value", "0.40 × 4 = 1.6 years"], ["Bond B: duration 10 years, 60% of value", "0.60 × 10 = 6.0 years"], ["Portfolio duration", "7.6 years"]]
        },
        pitfalls: [
          "The lesson gives Bond Y a duration of 6.07. An 8-year 8% bond at 8% has a Macaulay duration of 6.21. With 6.21: \\(w\\) = 1.21 / 3.43 = 35.28%, about Rs 24.01 crore in X and Rs 44.05 crore in Y.",
          "Immunisation protects against small, parallel shifts. Week 12 shows slope and curvature moves that duration matching does not cover.",
          "Other horizons from the lesson: a child's education in 7 years, pensions in 12 years, an insurance claim in 5 years."
        ]
      },
      {
        id: "w08-comparable-bonds",
        conceptIds: ["c.no-arbitrage-pricing", "c.ex-comparable-bonds-pricing", "c.coupon-reinvestment"],
        heading: "From the live class: comparable bonds and the meaning of the discount rate",
        body: {
          what: [
            "<b>No-arbitrage pricing of comparable bonds:</b> bonds of the same risk must give the same rate of return. If coupons differ, prices adjust until investors do not care which one they hold.",
            "<b>Coupon reinvestment and compound interest:</b> the investor reinvests each coupon at once, so bond pricing is a compound interest problem."
          ],
          why: "Three identical companies cannot offer 8%, 9%, and 10% at the same price. Everyone would buy the 10% bond, and the others would never be sold.",
          how: [
            "The market sets one discount rate for a given risk. Every investor applies it.",
            "A lower coupon must sell at a lower price. The capital gain at maturity makes up the difference.",
            "The discount rate is your actual rate of return at that price, under the two YTM assumptions.",
            "Money is never left idle: a fund manager reinvests each coupon at once, at the YTM."
          ]
        },
        formula: [
          { label: "7% coupon bond at 10%", latex: "P_0 = \\frac{7}{1.10} + \\frac{7}{1.10^2} + \\frac{107}{1.10^3} = 92.54" },
          { label: "Price compounded at YTM for 3 years", latex: "92.54 \\times 1.10^3 = 123.17" },
          { label: "Coupons reinvested at YTM, plus the final payment", latex: "7(1.10^2) + 7(1.10) + 107 = 123.17" }
        ],
        example: {
          title: "Three identical-risk 3-year bonds at a 10% market rate",
          given: "Face value Rs 100. Coupons 7%, 10%, and 12%. Market rate 10%.",
          steps: [
            "10% coupon: price Rs 100.",
            "7% coupon: 7/1.10 + 7/1.10² + 107/1.10³ = Rs 92.54.",
            "12% coupon: 12/1.10 + 12/1.10² + 112/1.10³ = Rs 104.97.",
            "Current yields differ: 7 / 92.54 = 7.56% and 12 / 104.97 = 11.43%. With the gain or loss at maturity, each bond still returns 10%.",
            "Reverse check: a 10% coupon bond at Rs 105.15 solves to \\(r\\) = 8%."
          ],
          result: "Every bond is fairly priced at the market discount rate. A cheaper bond is not a better opportunity."
        },
        visual: {
          widget: "bar",
          title: "Three coupons, three prices, one 10% return",
          caption: "Fair prices of identical-risk 3-year bonds when the market rate is 10% (live lecture).",
          conceptIds: ["c.ex-comparable-bonds-pricing", "c.no-arbitrage-pricing"],
          alt: "Bar chart of fair prices at a 10% market rate. 7% coupon Rs 92.54, 10% coupon Rs 100, 12% coupon Rs 104.97.",
          params: { categories: ["7% coupon", "10% coupon", "12% coupon"], values: [92.54, 100, 104.97], role: "return", format: "num", digits: 2, xLabel: "Fair price at a 10% market rate (Rs)" }
        },
        pitfalls: [
          "Instructor stress: a cheaper bond is not a better deal. The lower coupon later offsets the lower price.",
          "Instructor stress: in the exam the discount rate is given. You do not compute it, but you must understand what it means.",
          "The coupon is paid on the Rs 100 face value. 7% of Rs 92.54 would be Rs 6.48. The lecture says 6.447.",
          "Instructor stress: assuming reinvestment at YTM is a weakness of YTM. You cannot know the rate in a year."
        ]
      },
      {
        id: "w08-one-rate",
        conceptIds: ["c.one-rate-many-names", "c.no-single-market-rate", "c.relative-value"],
        heading: "One rate, many names",
        body: {
          what: [
            "For one bond, at one price, on one day, the discount rate, YTM, IRR, required rate of return, opportunity cost of capital, and market interest rate are the same number.",
            "But there is no single market rate. Every bond has its own market rate, set by its maturity, credit risk, and liquidity."
          ],
          why: "Different chapters and professors use different names. Once you see that they are one number, bond pricing becomes much easier.",
          how: [
            "The name depends on the question that you ask, not on the number.",
            "A blood pressure of 130 over 85 means different things for a 25-year-old athlete and a 65-year-old diabetic. A yield also needs the correct benchmark.",
            "<b>Relative value:</b> never judge a yield alone. Compare it with bonds of similar rating, maturity, and liquidity. A yield above its peers signals a hidden risk or an opportunity."
          ]
        },
        table: {
          headers: ["Name", "Who uses it", "Question it answers"],
          rows: [
            ["Discount rate", "Analyst", "Which rate gives the present value of the cash flows?"],
            ["Yield to maturity", "Investor", "What annual return does the bond offer at today's price?"],
            ["Internal rate of return", "Professor", "Which rate makes the net present value zero?"],
            ["Opportunity cost of capital", "Investor", "What return do I give up by not buying a comparable bond?"],
            ["Required rate of return", "Investor", "What minimum return justifies this risk?"],
            ["Market interest rate", "Trader", "What do comparable bonds yield today?"]
          ]
        },
        example: {
          title: "Knowledge check: AA bond against a G-Sec",
          given: "5-year AA bond yields 8.40%. 5-year G-Sec yields 7.10%.",
          steps: ["Credit spread = 8.40% - 7.10% = 1.30%.", "8.40% is the market rate and the discount rate for this AA bond."],
          result: "One number, many names. The spread is the price of the AA bond's extra risk."
        },
        pitfalls: [
          "Instructor stress: the discount rate is the opportunity cost of comparable-risk investments, and it equals the actual return that you earn.",
          "A newspaper headline \"rates are up\" uses a broad sense. Thousands of rates operate at the same time.",
          "The new PQR Industries bond yields more than similar bonds. Check for a hidden risk before you call it a bargain."
        ]
      },
      {
        id: "w08-yield-layers",
        conceptIds: ["c.yield-building-blocks", "c.credit-spread", "c.term-premium", "c.liquidity-premium", "c.risk-free-rate", "c.yield-curve", "c.parallel-shift"],
        heading: "Building blocks of a bond's yield",
        body: {
          what: [
            "A bond's YTM is built in layers: the <b>risk-free rate</b>, the <b>credit spread</b>, the <b>term premium</b>, and the <b>liquidity premium</b>.",
            "The <b>yield curve</b> (term structure of interest rates) is the pattern of yields across maturities for one issuer and credit quality."
          ],
          why: "A price change means that one or more layers moved. The layers tell you which event moves which bonds.",
          how: [
            "<b>Risk-free rate:</b> the yield on a comparable G-Sec, the basic time value of money. Every yield sits on top of it.",
            "<b>Credit spread:</b> corporate YTM minus G-Sec YTM at the same maturity. Rating agencies assess it. The weaker the issuer, the larger the spread.",
            "<b>Term premium:</b> extra yield for lending longer, for inflation, policy, and reinvestment uncertainty. It makes 10-year G-Secs yield more than 2-year G-Secs.",
            "<b>Liquidity premium</b> (Week 4): extra yield when a bond is hard to sell quickly. It matters in the Indian corporate bond market.",
            "<b>Parallel shift:</b> when the RBI raises the repo rate, the risk-free layer moves, so all yields move: G-Secs, AAA, and BBB."
          ]
        },
        formula: [
          { label: "Yield layers", latex: "YTM = R_f + CS + TP + LP", where: ["\\(R_f\\): risk-free G-Sec yield of the same maturity", "\\(CS\\): credit spread for default risk", "\\(TP\\): term premium for a longer maturity", "\\(LP\\): liquidity premium for a bond that is hard to sell"] },
          { label: "Credit spread", latex: "\\text{Spread} = YTM_{\\text{corporate}} - YTM_{\\text{G-Sec}}" }
        ],
        example: {
          title: "XYZ Infrastructure 5-year bond (illustrative)",
          given: "Total YTM 10.20%. Comparable 5-year G-Sec 7.10%.",
          steps: ["Risk-free layer: 7.10%.", "Credit spread for default risk: 2.30%.", "Liquidity premium for thin trading: 0.50%.", "Other market factors: 0.30%.", "Check: 7.10 + 2.30 + 0.50 + 0.30 = 10.20%."],
          result: "The yield is the combined price of several risks, not one decision."
        },
        visual: {
          widget: "bar",
          title: "Above the 7.10% risk-free rate, credit risk is the largest layer of XYZ's yield",
          caption: "The illustrative layers of the 10.20% yield on the XYZ Infrastructure 5-year bond.",
          conceptIds: ["c.yield-building-blocks", "c.credit-spread", "c.risk-free-rate", "c.liquidity-premium"],
          alt: "Bar chart of yield layers: risk-free rate 7.10%, credit spread 2.30%, liquidity premium 0.50%, other factors 0.30%. Together they make 10.20%.",
          params: { categories: ["Risk-free rate (5-year G-Sec)", "Credit spread", "Liquidity premium", "Other factors"], values: [7.1, 2.3, 0.5, 0.3], role: "risk", highlight: "Credit spread", format: "pct", digits: 2, xLabel: "Layer of the yield (%)" }
        },
        table: {
          headers: ["Event", "Layer that moves", "Who is hit"],
          rows: [
            ["RBI raises the repo rate", "Risk-free rate", "Every bond: a parallel shift"],
            ["ABC downgraded from AA to A", "ABC's credit spread", "ABC only. G-Sec and HDFC yields do not change."],
            ["Market-wide credit shock (IL&amp;FS)", "All corporate spreads widen, the risk-free rate can fall", "Corporate prices fall, G-Sec prices rise"]
          ]
        },
        pitfalls: [
          "Do not mix the yield curve (one issuer, many maturities) with credit spreads (one maturity, many issuers).",
          "5-year yields rise from G-Sec to HDFC to ABC to the BBB-rated XYZ bond. The ranking follows credit risk.",
          "Week 12 breaks yield curve moves into level, slope, and curvature. A parallel shift is a level move."
        ]
      },
      {
        id: "w08-role-of-bonds",
        conceptIds: ["c.role-of-bonds-for-investors"],
        heading: "From the live class: bonds in a portfolio and in the economy",
        body: {
          what: "Long-term bonds build wealth. They are slower but steadier than equities. They are not an emergency fund.",
          why: "Equities can give -20% in a year. Japan's market took about 30 years to pass its 1990s high. Bonds give a cushion.",
          how: [
            "Keep emergency money in cash or flexi fixed deposits, not in 3-year, 5-year, or 10-year bonds.",
            "Retail investors usually reach the bond market through mutual funds.",
            "Spread money across gold, insurance, stocks, mutual funds, and bonds. This is asset allocation (Week 6).",
            "The bond market is the lifeline of the economy, and it is far larger than the stock market."
          ]
        },
        visual: {
          widget: "mermaid",
          title: "One RBI decision travels through every bond price in the economy",
          caption: "How Weeks 7 and 8 connect bonds to central banks, institutions, hedging, and modelling.",
          conceptIds: ["c.role-of-bonds-for-investors", "c.monetary-policy", "c.risk-free-rate", "c.yield-building-blocks"],
          alt: "The RBI repo rate sets the risk-free G-Sec yield. That yield sits under every bond yield, and yields set bond prices. Prices hit banks and funds, which hedge, and yields also feed the yield curve.",
          code: "flowchart TD\n  RBI[\"RBI repo rate\"] --> RF[\"Risk-free G-Sec yield\"]\n  RF --> Y[\"Every bond yield\"]\n  Y --> P[\"Bond prices\"]\n  P --> B[\"Banks, funds, hedges\"]\n  Y --> M[\"Yield curve\"]\n  class RBI,B,M ctx\n  class RF safe\n  class Y,P ret"
        },
        pitfalls: ["Instructor stress: the bond market is the lifeline of the economy, especially its short-term end, the money market."]
      }
    ]
  },
  quick: {
    keyIdeas: [
      "<b>Yield to maturity</b> matches the price. Below par, the YTM exceeds the coupon. A <b>zero coupon bond</b> has duration equal to maturity.",
      "<b>Mark-to-market</b> uses today's price. <b>Bond price volatility</b> follows the <b>five forces that move bond yields</b>: policy, inflation, credit events, global shocks, and supply and demand.",
      "<b>Properties of bond price volatility</b>: prices and yields move apart. Longer maturity and a lower coupon add sensitivity. <b>Convexity</b> makes the gain larger than the equal loss.",
      "<b>Duration</b> is the balance point of the cash flows. <b>Macaulay duration</b> is in years. <b>Modified duration</b> divides it by 1 + y and estimates the price change.",
      "<b>Properties of duration</b>: duration rises with maturity at a decreasing rate, and falls when the coupon or the yield rises.",
      "The <b>price effect vs reinvestment effect</b> offsets when the hold equals duration.",
      "<b>Portfolio duration</b> is the value-weighted average. <b>Bond portfolio immunisation</b> sets it equal to the liability horizon.",
      "<b>One rate, many names</b>. <b>No-arbitrage pricing of comparable bonds</b> means same risk, same return. The <b>building blocks of a bond's yield</b> are the risk-free rate, the <b>credit spread</b>, the term premium, and the liquidity premium."
    ],
    formulas: [
      { label: "Zero coupon YTM", latex: "YTM = \\left(\\frac{F}{P}\\right)^{1/T} - 1" },
      { label: "Macaulay duration", latex: "D_{Mac} = \\sum_{t=1}^{N} t \\cdot \\frac{PV(CF_t)}{P}" },
      { label: "Modified duration and price change", latex: "D_{Mod} = \\frac{D_{Mac}}{1+y}, \\qquad \\%\\Delta P \\approx -D_{Mod} \\times \\Delta y" },
      { label: "Portfolio duration and immunisation", latex: "D_P = \\sum_i w_i D_i = H" },
      { label: "Yield layers: risk-free rate, credit spread, term premium, and liquidity premium", latex: "YTM = R_f + CS + TP + LP" }
    ],
    traps: [
      "Duration equals maturity only for a zero coupon bond.",
      "Write the yield change as a decimal (1 point = 0.01) and keep the minus sign.",
      "The duration estimate is a tangent. Convexity makes rises larger and falls smaller.",
      "A zero coupon bond has no reinvestment risk and the highest interest rate risk.",
      "A cheaper bond of the same risk is not a better deal.",
      "Hold for less than duration and the price effect wins. Rahul lost Rs 3.47 on the price and gained Rs 0.51 on coupons."
    ],
    recall: [
      { q: "An ABC 3-year 8% bond costs Rs 95. Give the YTM.", a: "=RATE(3, 8, -95, 100) = 10.01%. The Rs 5 gain at maturity lifts it above the 8% coupon." },
      { q: "PVs of a 5-year 8% par bond are 7.41, 6.86, 6.35, 5.88, and 73.50. Find Macaulay duration and modified duration.", a: "Sum of t × PV / 100 = 4.31 years. Modified duration = 4.31 / 1.08 = 3.99." },
      { q: "Modified duration is 8 and the yield rises 1 point. Estimate the price change.", a: "-8 × 0.01 = -8%. The actual fall is a little smaller because of convexity." },
      { q: "A Rs 100 crore payment is due in 5 years. Bond X has duration 2.78 and Bond Y 6.07. How much goes in X at an 8% yield?", a: "Invest 100 / 1.08⁵ = Rs 68.06 crore. w = (6.07 - 5) / (6.07 - 2.78) = 32.52%, so Rs 22.13 crore in X. The lesson duration 6.07 is low. The true duration of Y is 6.21." },
      { q: "A 5-year AA bond yields 8.40% and the G-Sec yields 7.10%. Give the credit spread if only ABC is downgraded.", a: "1.30%. Only ABC's credit spread widens." }
    ]
  },
  chains: [
    {
      "id": "w08-yield-rises-rupee-loss",
      "title": "If the yield on a bond holding rises",
      "topic": "Bonds",
      "steps": [
        {
          "id": "c.ytm",
          "label": "Yield \\(y\\)",
          "dir": "up"
        },
        {
          "id": "c.modified-duration",
          "label": "Estimated % price change",
          "dir": "down",
          "via": "\\%\\Delta P \\approx -D_{Mod} \\times \\Delta y",
          "why": "Modified duration turns a yield change into a percentage price change."
        },
        {
          "id": "c.dollar-duration",
          "label": "Rupee value of the holding",
          "dir": "down",
          "via": "\\Delta P \\approx -D_{Mod} \\times P \\times \\Delta y",
          "why": "A larger holding loses more rupees for the same yield move."
        },
        {
          "id": "c.convexity",
          "label": "Actual fall against the estimate",
          "dir": "down",
          "why": "The price curve stays above the duration tangent, so the actual fall is a little smaller than the estimate."
        }
      ],
      "holds": "The cash flows of the bond stay the same. The issuer pays every coupon.",
      "trap": "Write the yield change in decimals. 50 basis points is 0.005, not 0.5 or 50.",
      "exam": {
        "kind": "numerical",
        "q": "A fund holds Rs 500 crore of the ABC 5-year 8% bond at par (YTM 8%, Macaulay duration 4.31 years). The yield rises by 50 basis points. Estimate the loss with duration. The actual price at 8.5% is Rs 98.03 per Rs 100. Compare the two.",
        "a": "\\(D_{Mod}\\) = 4.31 / 1.08 = 3.99. Estimate: -3.99 × 0.005 × 500 = -Rs 9.98 crore. Actual: (98.03 - 100) / 100 × 500 = -Rs 9.85 crore. The estimate is a little too large, because of convexity."
      }
    },
    {
      "id": "w08-bigger-yield-move",
      "title": "If the yield change becomes larger",
      "topic": "Bonds",
      "steps": [
        {
          "id": "c.bond-price-volatility",
          "label": "Size of the yield move \\(\\Delta y\\)",
          "dir": "up"
        },
        {
          "id": "c.modified-duration",
          "label": "Duration estimate of the price change",
          "dir": "up",
          "via": "\\%\\Delta P \\approx -D_{Mod} \\times \\Delta y",
          "why": "The estimate is a straight line. It grows in step with the move."
        },
        {
          "id": "c.convexity",
          "label": "Gap between the actual change and the estimate",
          "dir": "up",
          "why": "The price curve bends away from the tangent. The bend grows faster than the move."
        },
        {
          "id": "c.bond-volatility-properties",
          "label": "Gain on a fall minus loss on an equal rise",
          "dir": "up",
          "why": "The actual gain is above the estimate and the actual loss is below it. Gains beat losses."
        }
      ],
      "holds": "The bond, its coupon, and its maturity stay the same. Only the size of the yield move changes.",
      "trap": "Duration gives the same size for a rise and a fall. The actual changes are not equal.",
      "exam": {
        "kind": "numerical",
        "q": "A 10-year 8% bond trades at par (YTM 8%). Its modified duration is 6.71. Estimate the price change for yield moves of 1 point and 2 points, up and down. The actual prices are Rs 107.02 at 7%, Rs 93.58 at 9%, Rs 114.72 at 6%, and Rs 87.71 at 10%.",
        "a": "1 point: the estimate is +6.71% or -6.71%. The actual changes are +7.02% and -6.42%. The gaps are 0.31 and 0.29 points. 2 points: the estimate is +13.42% or -13.42%. The actual changes are +14.72% and -12.29%. The gaps are 1.30 and 1.13 points. When the move doubles, the gap grows about four times. Duration is enough for small moves, but not for large moves."
      }
    },
    {
      "id": "w08-lower-coupon",
      "title": "If you choose a bond with a lower coupon rate",
      "topic": "Bonds",
      "steps": [
        {
          "id": "c.bond-volatility-properties",
          "label": "Coupon rate at the same maturity",
          "dir": "down"
        },
        {
          "id": "c.macaulay-duration",
          "label": "Macaulay duration",
          "dir": "up",
          "via": "D_{Mac} = \\sum_{t=1}^{N} t \\cdot \\frac{PV(CF_t)}{P}",
          "why": "Less cash arrives early, so more of the weight sits at maturity."
        },
        {
          "id": "c.modified-duration",
          "label": "Price change for a 1-point move",
          "dir": "up",
          "via": "\\%\\Delta P \\approx -\\frac{D_{Mac}}{1+y} \\times \\Delta y"
        },
        {
          "id": "c.zero-coupon-bond",
          "label": "Duration at a coupon of zero",
          "dir": "up",
          "why": "A zero has one cash flow, at maturity. Its duration equals its maturity, the largest possible."
        },
        {
          "id": "c.reinvestment-risk",
          "label": "Reinvestment risk",
          "dir": "down",
          "why": "Week 7: smaller coupons leave less money to reinvest. A zero has no reinvestment risk."
        }
      ],
      "holds": "The maturity and the yield stay the same.",
      "trap": "A zero coupon bond has no reinvestment risk, but it has the highest interest rate risk for its maturity.",
      "exam": {
        "kind": "numerical",
        "q": "Three 10-year bonds yield 8%. Their coupons are 12%, 4%, and 0%. Their Macaulay durations are 6.74, 8.12, and 10 years. The yield falls to 7%. Estimate each price gain with modified duration, and rank the bonds.",
        "a": "Modified durations: 6.74 / 1.08 = 6.24, 8.12 / 1.08 = 7.52, and 10 / 1.08 = 9.26. Estimates: +6.24%, +7.52%, and +9.26%. The actual gains are +6.53%, +7.89%, and +9.75%. The lower the coupon, the larger the gain. Each actual gain is above its estimate because of convexity."
      }
    },
    {
      "id": "w08-higher-yield-duration",
      "title": "If the starting yield of the bond is higher",
      "topic": "Bonds",
      "steps": [
        {
          "id": "c.ytm",
          "label": "Starting yield \\(y\\)",
          "dir": "up"
        },
        {
          "id": "c.macaulay-duration",
          "label": "Weight of distant cash flows",
          "dir": "down",
          "via": "\\frac{PV(CF_t)}{P} = \\frac{CF_t / (1+y)^t}{P}",
          "why": "A high yield shrinks distant cash flows the most."
        },
        {
          "id": "c.duration-properties",
          "label": "Macaulay duration",
          "dir": "down",
          "why": "The balance point of the cash flows moves toward today."
        },
        {
          "id": "c.modified-duration",
          "label": "Modified duration",
          "dir": "down",
          "via": "D_{Mod} = \\frac{D_{Mac}}{1 + y}",
          "why": "A smaller \\(D_{Mac}\\) is divided by a larger \\(1 + y\\)."
        },
        {
          "id": "c.bond-price-volatility",
          "label": "% price change for a 1-point move",
          "dir": "down",
          "via": "\\%\\Delta P \\approx -D_{Mod} \\times \\Delta y"
        }
      ],
      "holds": "The coupon and the maturity stay the same.",
      "trap": "The duration of a bond is not fixed. It changes when the yield changes, so a manager must recompute it.",
      "exam": {
        "kind": "numerical",
        "q": "A 10-year 8% bond has a Macaulay duration of 7.64 years at a 4% yield and 6.84 years at a 12% yield. Estimate the % price change for a 1-point rise in yield in each case.",
        "a": "At 4%: \\(D_{Mod}\\) = 7.64 / 1.04 = 7.35, so the price falls about 7.35%. At 12%: \\(D_{Mod}\\) = 6.84 / 1.12 = 6.11, so the price falls about 6.11%. The same bond is less sensitive when yields are high."
      }
    },
    {
      "id": "w08-rates-rise-short-horizon",
      "title": "If rates rise just after you buy and you sell before the duration",
      "topic": "Bonds",
      "steps": [
        {
          "id": "c.interest-rate-risk",
          "label": "Market rate after purchase",
          "dir": "up"
        },
        {
          "id": "c.interest-rate-risk",
          "label": "Sale price after 3 years",
          "dir": "down",
          "via": "\\frac{8}{1.10} + \\frac{108}{1.10^2} = 96.53",
          "why": "Rahul sells with 2 years left, at the new 10% rate."
        },
        {
          "id": "c.reinvestment-risk",
          "label": "Value of the reinvested coupons",
          "dir": "up",
          "via": "8(1.10^2) + 8(1.10) + 8 = 26.48",
          "why": "Each coupon earns 10%, not 8%."
        },
        {
          "id": "c.price-reinvestment-offset",
          "label": "Total wealth after 3 years",
          "dir": "down",
          "why": "The 3-year horizon is shorter than the 4.31-year duration, so the price effect wins."
        },
        {
          "id": "c.ex-rahul-holding-period",
          "label": "Realised return",
          "dir": "down",
          "via": "\\left(\\frac{123.01}{100}\\right)^{1/3} - 1 = 7.15\\%"
        }
      ],
      "holds": "The rate moves once, just after purchase, and then stays. ABC pays every coupon.",
      "trap": "The two effects move in opposite directions, but they do not cancel unless the horizon equals the duration.",
      "exam": {
        "kind": "numerical",
        "q": "Rahul buys the ABC 5-year 8% bond at Rs 100 (YTM 8%). Rates jump to 10% and stay there. He sells after 3 years. Find the price effect, the reinvestment effect, and his realised return.",
        "a": "Sale price: 8/1.10 + 108/1.10² = Rs 96.53, a loss of Rs 3.47 against Rs 100. Coupons: 8 × 1.10² + 8 × 1.10 + 8 = Rs 26.48, a gain of Rs 0.51 against Rs 25.97 at 8%. Net effect: -Rs 2.96. Wealth is Rs 123.01, so the realised return is \\((123.01/100)^{1/3} - 1\\) = 7.15% a year, below the 8% YTM."
      }
    },
    {
      "id": "w08-horizon-to-duration",
      "title": "If the holding period is extended to the duration of the bond",
      "topic": "Bonds",
      "steps": [
        {
          "id": "c.price-reinvestment-offset",
          "label": "Holding period \\(H\\)",
          "dir": "up"
        },
        {
          "id": "c.interest-rate-risk",
          "label": "Size of the price effect at the sale",
          "dir": "down",
          "why": "Fewer cash flows are left to reprice when you sell."
        },
        {
          "id": "c.reinvestment-risk",
          "label": "Size of the reinvestment effect",
          "dir": "up",
          "why": "More coupons are reinvested, for a longer time."
        },
        {
          "id": "c.immunisation",
          "label": "Realised return after a rate move",
          "dir": "same",
          "via": "H = D_{Mac} = 4.31 \\text{ years}",
          "why": "At this horizon the two effects offset for a small move."
        }
      ],
      "holds": "The rate change is small and parallel, and it happens once, just after purchase.",
      "trap": "Immunisation covers one small parallel shift. Rates move again and duration drifts, so the manager must rebalance from time to time.",
      "exam": {
        "kind": "numerical",
        "q": "Rahul's ABC 5-year 8% bond has a duration of 4.31 years. Just after he buys it, the rate moves once, to 6% or to 10%. Compare his realised return for horizons of 3 years, 4.31 years, and 5 years.",
        "a": "3 years: 8.90% at 6% and 7.15% at 10%. The price effect wins. 4.31 years: 8.01% in both cases, almost the 8% YTM. The effects offset. 5 years: 7.73% at 6% and 8.28% at 10%. The reinvestment effect wins."
      }
    },
    {
      "id": "w08-liability-sooner",
      "title": "If the liability falls due sooner",
      "topic": "Bonds",
      "steps": [
        {
          "id": "c.immunisation",
          "label": "Horizon \\(H\\)",
          "dir": "down"
        },
        {
          "id": "c.present-value",
          "label": "Amount to invest today",
          "dir": "up",
          "via": "PV = \\frac{100}{1.08^H}",
          "why": "Week 7: a nearer payment is discounted for fewer years."
        },
        {
          "id": "c.portfolio-duration",
          "label": "Target portfolio duration",
          "dir": "down",
          "via": "D_P = \\sum_{i} w_i D_i = H"
        },
        {
          "id": "c.ex-immunisation-two-bonds",
          "label": "Weight in the short bond X",
          "dir": "up",
          "via": "w = \\frac{D_Y - H}{D_Y - D_X}"
        },
        {
          "id": "c.ex-immunisation-two-bonds",
          "label": "Weight in the long bond Y",
          "dir": "down",
          "via": "1 - w"
        }
      ],
      "holds": "The liability amount, the 8% yield, and the two bonds stay the same.",
      "trap": "Match duration to the horizon, not the bond maturities. The lesson duration 6.07 is low. The true Macaulay duration of Bond Y is 6.21.",
      "exam": {
        "kind": "numerical",
        "q": "A fund must pay Rs 100 crore. The yield is 8%. Bond X has a duration of 2.78 years and Bond Y a duration of 6.07 years. The payment date moves from 5 years to 4 years. How does the plan change?",
        "a": "5 years: invest 100 / 1.08⁵ = Rs 68.06 crore. \\(w\\) = (6.07 - 5) / 3.29 = 32.52%, so Rs 22.13 crore in X and Rs 45.93 crore in Y. 4 years: invest 100 / 1.08⁴ = Rs 73.50 crore. \\(w\\) = (6.07 - 4) / 3.29 = 62.92%, so Rs 46.25 crore in X and Rs 27.26 crore in Y. A nearer payment needs more money today and more of the short bond."
      }
    },
    {
      "id": "w08-repo-hike",
      "title": "If the RBI raises the repo rate",
      "topic": "Rates, money, and banks",
      "steps": [
        {
          "id": "c.monetary-policy",
          "label": "Repo rate",
          "dir": "up"
        },
        {
          "id": "c.contractionary-monetary-policy",
          "label": "Cost of short-term borrowing",
          "dir": "up",
          "why": "Week 2: a higher policy rate makes borrowing more expensive."
        },
        {
          "id": "c.risk-free-rate",
          "label": "G-Sec yields",
          "dir": "up",
          "why": "Yields across maturities tend to rise."
        },
        {
          "id": "c.parallel-shift",
          "label": "Yields of all bonds",
          "dir": "up",
          "via": "YTM = R_f + CS + TP + LP",
          "why": "The risk-free layer sits under every yield, so G-Secs, AAA bonds, and BBB bonds all move."
        },
        {
          "id": "c.modified-duration",
          "label": "Price of each bond",
          "dir": "down",
          "via": "\\%\\Delta P \\approx -D_{Mod} \\times \\Delta y",
          "why": "The bond with the higher duration falls the most."
        }
      ],
      "holds": "The credit spreads and the cash flows of the bonds stay the same.",
      "trap": "A repo hike does not hurt only corporate bonds. G-Secs are safe from default, but their prices fall too.",
      "exam": {
        "kind": "numerical",
        "q": "From April 2022 to February 2023 the 10-year G-Sec yield rose by more than 130 basis points. A fund holds Rs 100 crore of a 2-year 8% G-Sec (modified duration 1.78) and Rs 100 crore of a 15-year zero coupon bond, both at 8%. Yields rise by 1.30 points. Estimate the loss on each.",
        "a": "Zero: \\(D_{Mod}\\) = 15 / 1.08 = 13.89. Loss ≈ 13.89 × 0.013 × 100 = Rs 18.06 crore. 2-year: 1.78 × 0.013 × 100 = Rs 2.31 crore. The same rise costs the zero about 8 times as much. The actual losses are a little smaller (Rs 16.43 crore and Rs 2.28 crore) because of convexity."
      }
    }
  ]
};
