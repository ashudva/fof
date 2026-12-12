// Week 10 notes. Author: Group D note worker. Sources: week-10/transcripts.md, lecture.txt, l35-l36 lesson HTML, reading.html, reference.html.
window.FIN_NOTES = window.FIN_NOTES || { weeks: {} };
window.FIN_NOTES.weeks["week-10"] = {
  week: 10,
  title: "Derivatives Pricing, Strategies, and Risk Management (Part 2)",
  module: "Derivatives",
  overview: "What changes when a right becomes a promise? This week builds the futures contract from a farmer's forward, prices it with the risk-free rate, follows the daily margin account, and hedges a whole fund with index futures. It then combines calls, puts, and shares into strategies: protective put, covered call, straddle, and strangle.",
  bigIdea: "There is no free protection. A futures contract costs nothing upfront but locks out the upside with the downside. An option costs a premium but keeps the upside. Every hedge is a choice of which risk to keep.",
  detailed: {
    sections: [
      {
        id: "w10-futures-intro",
        conceptIds: ["c.futures", "c.ex-negative-oil-price", "c.ex-priya-flat-futures"],
        heading: "Futures contract: a promise, not a right",
        body: {
          what: "A <b>futures contract</b> is a standardised, exchange-traded agreement to buy or sell an underlying asset at one locked price on a future date. Both parties are bound, and no premium is paid upfront.",
          why: "A right must be bought with a premium. A promise traded for another promise costs nothing today. The price of that is a loss with no cap, because neither side can walk away.",
          how: [
            "A futures contract has an underlying asset and an expiry date, like an option.",
            "It has one locked futures price per expiry, not a range of strikes.",
            "It follows the same near-month, next-month, and far-month cycle as options.",
            "The payoff is symmetric: one side's gain is the other side's loss."
          ]
        },
        example: {
          title: "Priya's second flat: a binding promise",
          given: "Priya pays nothing today. In 6 months she must buy the flat at Rs 85 lakh, and the builder must sell it at that price.",
          steps: [
            "Market value rises to Rs 95 lakh: Priya buys at Rs 85 lakh and gains Rs 10 lakh. The builder loses Rs 10 lakh.",
            "Market value falls to Rs 70 lakh: Priya must still pay Rs 85 lakh and loses Rs 15 lakh. The builder gains Rs 15 lakh.",
            "Compare Week 9: with the Rs 2 lakh option, her worst case was the Rs 2 lakh premium."
          ],
          result: "No premium, but no floor. Her loss is not capped because she cannot walk away."
        },
        visual: {
          widget: "mermaid",
          title: "A binding promise to take delivery pushed oil futures below zero",
          caption: "20 April 2020: the May 2020 WTI crude oil futures contract. Orange boxes are the pressure. The magenta box is the obligation that options do not have.",
          conceptIds: ["c.ex-negative-oil-price", "c.futures"],
          alt: "Chain of causes. A global lockdown cut demand for oil. Storage at Cushing, Oklahoma was almost full. Holders of the May contract had to take delivery of 1000 barrels each, so they paid others to take the contract. It closed at minus 37.63 US dollars a barrel.",
          code: "flowchart TD\n  A[\"Global lockdown<br/>April 2020\"]:::ctx --> B[\"Weak demand<br/>for oil\"]:::ctx\n  B --> C[\"Storage at Cushing<br/>almost full\"]:::risk\n  C --> D[\"May futures holders<br/>must take 1000 barrels\"]:::deriv\n  D --> E[\"Holders pay others<br/>to take the contract\"]:::risk\n  E --> F[\"Close: -37.63 USD<br/>a barrel\"]:::risk"
        },
        pitfalls: [
          "Many holders of the oil contract were traders, not oil companies. They had no place to store 1000 barrels.",
          "Rahul's call in Week 9 capped his loss at Rs 12,000. The oil traders held a promise, not a right, so nothing capped theirs."
        ]
      },
      {
        id: "w10-forward",
        conceptIds: ["c.forward-contract", "c.ex-ramu-neha-wheat", "c.long-short-position"],
        heading: "Forward contract and long and short positions",
        body: {
          what: [
            "A <b>forward contract</b> is a private agreement to buy or sell an asset at a fixed price (the forward price) on a future date. It is arranged over the counter, with no exchange.",
            "<b>Long and short positions:</b> the long side promises to buy and gains when the price rises. The short side promises to sell and gains when the price falls."
          ],
          why: "A farmer fears a fall in price and a miller fears a rise. A forward lets both remove the risk that they fear. Both gain certainty, not profit.",
          how: [
            "Agree the quantity, the price, and the date today. No money changes hands.",
            "On the date, deliver at the agreed price, whatever the market price is.",
            "The <b>spot price</b> is the price for delivery now. The forward price is the price agreed today for delivery later."
          ]
        },
        example: {
          title: "Ramu and Neha's wheat forward",
          given: "Spot wheat near Karnal Rs 25 a kg. Ramu (farmer) fears a fall. Neha (flour miller) fears a rise. They agree Rs 25 a kg in 3 months.",
          steps: [
            "Neha promises to buy, so she is long. Ramu promises to sell, so he is short.",
            "Market at Rs 30: Ramu still sells at Rs 25 and gives up Rs 5 a kg. But he had the certainty he needed for his loan.",
            "Market at Rs 20: Neha still pays Rs 25, Rs 5 above the market. But her raw-material cost was fixed for her biscuit contracts."
          ],
          result: "The forward is a price lock. It removes the bad outcome and the good outcome. This is one of the oldest forms of hedging."
        },
        visual: {
          widget: "line",
          title: "The forward turns Ramu's uncertain wheat price into a flat Rs 25 a kg",
          caption: "Price that Ramu gets for his wheat at different market prices in 3 months, with and without the forward.",
          conceptIds: ["c.forward-contract", "c.hedging"],
          alt: "Two lines. Without the forward, Ramu's price follows the market from Rs 15 to Rs 35 a kg. With the forward, his price is flat at Rs 25 a kg at every market price.",
          params: {
            x: [15, 20, 25, 30, 35],
            series: [
              { label: "With forward", values: [25, 25, 25, 25, 25], role: "safe" },
              { label: "No forward", values: [15, 20, 25, 30, 35], role: "context" }
            ],
            xLabel: "Market price of wheat in 3 months (Rs per kg)",
            yLabel: "Price Ramu gets (Rs per kg)",
            yFormat: "num",
            digits: 0
          }
        },
        pitfalls: [
          "Do not read Ramu's Rs 5 as a loss. He did not want to speculate on wheat. He wanted a known price.",
          "Long and short are traditional market words. Long = promise to buy. Short = promise to sell."
        ]
      },
      {
        id: "w10-exchange",
        conceptIds: ["c.counterparty-risk", "c.forward-customisation", "c.exchange-guarantee"],
        heading: "Two limits of forwards, and how the exchange fixes them",
        body: {
          what: [
            "<b>Counterparty risk</b> is the chance that the other party breaks its promise.",
            "<b>Customisation limit:</b> a forward fixes a quantity, quality, place, and date that suit only the two parties, so it is hard to pass on.",
            "<b>Exchange standardisation and guarantee:</b> the exchange fixes the contract terms and stands between buyer and seller."
          ],
          why: "Trust and a perfect match keep forwards small and personal. An exchange lets strangers trade, because each side relies on the exchange and not on the other trader.",
          how: [
            "The exchange sets a fixed quantity, a standard quality, and fixed delivery dates, like the lot size and expiry of an option.",
            "Ramu promises to the exchange. The exchange promises to Neha.",
            "Standard terms let another trader take your place, so you can exit before expiry.",
            "A forward that is standardised and supported by an exchange is a futures contract."
          ]
        },
        example: {
          title: "Wheat falls to Rs 20",
          given: "Neha must buy at Rs 25 a kg under the forward.",
          steps: [
            "Her truck does not arrive. Her phone is off. She prefers to buy in the market at Rs 20.",
            "Ramu can only go to court or the local council. Both are slow and costly.",
            "If Neha no longer needs the wheat, she can fail to find a buyer who wants the same quantity, quality, and date."
          ],
          result: "With an exchange in the middle, Ramu's contract is with the exchange, and Neha cannot simply disappear."
        },
        visual: {
          widget: "mermaid",
          title: "The exchange replaces trust between strangers with one guarantee to both sides",
          caption: "A private forward depends on trust between the two sides. In a futures contract, each side deals only with the exchange.",
          conceptIds: ["c.exchange-guarantee", "c.counterparty-risk"],
          alt: "Two diagrams. In a forward, Ramu and Neha deal directly, and the link carries counterparty risk. In a futures contract, Ramu deals with the exchange and the exchange deals with Neha. The exchange guarantees both sides.",
          code: "flowchart TD\n  subgraph FWD[\"Forward: a private promise\"]\n    R1[\"Ramu, short\"]:::ctx <-->|\"counterparty risk\"| N1[\"Neha, long\"]:::ctx\n  end\n  subgraph FUT[\"Futures: exchange in the middle\"]\n    R2[\"Ramu, short\"]:::deriv --> X[\"Exchange<br/>guarantees both sides\"]:::mkt\n    X --> N2[\"Neha, long\"]:::deriv\n  end\n  N1 ~~~ R2"
        },
        pitfalls: [
          "In India the clearing corporation (Week 4) plays the role of the central counterparty.",
          "The exchange takes on the default risk. Margins, in a later section, are how it protects itself."
        ]
      },
      {
        id: "w10-futures-price",
        conceptIds: ["c.futures-price", "c.risk-free-rate", "c.basis", "c.basis-convergence"],
        heading: "Theoretical futures price and basis",
        body: {
          what: [
            "The <b>theoretical futures price</b> is the spot price grown at the risk-free rate until expiry. It is the expected value of the underlying asset on the expiry date (cost of carry).",
            "<b>Basis</b> is the gap between the spot price and the futures price. <b>Basis convergence</b>: the basis shrinks to zero at expiry."
          ],
          why: "Money has a time value (Week 7). Buying later at a fixed price must cost about what buying now and waiting would cost. The course says that the reason for the risk-free rate comes later.",
          how: [
            "Divide the annual risk-free rate by 12 for each month to expiry (simple interest, course example).",
            "Grow the spot price by that rate.",
            "Markets commonly use continuous compounding instead.",
            "Basis is usually negative because the futures price is above the spot price. Strong negative expectations can push the futures price below spot and make the basis positive."
          ]
        },
        formula: [
          { label: "Futures price, simple interest (course example)", latex: "F_0 = S_0 \\left(1 + r \\cdot \\frac{m}{12}\\right)", where: ["\\(S_0\\): spot price today", "\\(r\\): annual risk-free rate", "\\(m\\): months to expiry"] },
          { label: "Futures price, continuous compounding", latex: "F_0 = S_0\\, e^{rT}" },
          { label: "Basis (transcript convention) and convergence", latex: "b_t = S_t - F_t, \\qquad F_T = S_T" }
        ],
        example: {
          title: "One-month futures on a Rs 250 share",
          given: "Spot Rs 250. Risk-free rate 6% a year. Expiry in 1 month.",
          steps: [
            "Monthly rate = 6% / 12 = 0.5%.",
            "\\(F_0\\) = 250 × 1.005 = Rs 251.25.",
            "Basis = 250 - 251.25 = -Rs 1.25.",
            "Under the lesson-page convention (futures minus spot), the same basis is +Rs 1.25.",
            "At expiry, the futures price equals the spot price, and the basis is zero."
          ],
          result: "Theoretical futures price = Rs 251.25."
        },
        visual: {
          widget: "line",
          title: "With spot steady at Rs 250, the futures price slides down to meet it at expiry",
          caption: "Illustrative: spot held at Rs 250, risk-free rate 6%, a 30-day contract priced with simple interest. The gap between the lines is the basis.",
          conceptIds: ["c.basis-convergence", "c.basis", "c.futures-price"],
          alt: "Two lines over 30 days. The futures price starts at Rs 251.25 and falls steadily. The spot price stays at Rs 250. They meet on day 30, so the basis goes from -1.25 to zero.",
          params: {
            x: [0, 5, 10, 15, 20, 25, 30],
            series: [
              { label: "Futures", values: [251.25, 251.04, 250.83, 250.63, 250.42, 250.21, 250.00], role: "derivative" },
              { label: "Spot", values: [250, 250, 250, 250, 250, 250, 250], role: "context" }
            ],
            xLabel: "Days since the contract opened",
            yLabel: "Price (Rs)",
            yFormat: "num",
            digits: 2
          }
        },
        pitfalls: [
          "Source conflict: the transcript defines basis as spot minus futures (usually negative). The lesson page uses futures minus spot. These notes follow the transcript.",
          "The risk-free rate comes from government securities (Weeks 5 and 7). A higher rate gives a higher theoretical futures price."
        ]
      },
      {
        id: "w10-futures-payoff",
        conceptIds: ["c.long-futures", "c.short-futures"],
        heading: "The futures payoff diagram",
        body: {
          what: "A <b>long futures</b> position gains rupee for rupee as the price rises above the locked price and loses the same way as it falls. A <b>short futures</b> position is its mirror image.",
          why: "Neither side can abandon the promise, so nothing makes the line bend. The payoff is one straight line through the locked price.",
          how: [
            "Put the expiry price on x and profit on y, as for options.",
            "Plot three points: the locked price (zero), Rs 10 above, and Rs 10 below.",
            "Join them. There is no kink and no flat loss floor.",
            "Break-even = the locked futures price. There is no premium to add."
          ]
        },
        formula: [
          { label: "Long and short futures payoff at expiry", latex: "\\Pi_{\\text{long}} = S_T - F_0, \\qquad \\Pi_{\\text{short}} = F_0 - S_T", where: ["\\(F_0\\): locked futures price"] }
        ],
        example: {
          title: "Rahul's long Zomato futures",
          given: "Locked price Rs 262. Lot 1000 shares.",
          steps: [
            "Expiry Rs 272: +Rs 10 a share, +Rs 10,000.",
            "Expiry Rs 262: zero.",
            "Expiry Rs 252: -Rs 10 a share, -Rs 10,000.",
            "Expiry Rs 0: he must still pay Rs 262 a share. Loss = Rs 2,62,000."
          ],
          result: "The short trader gains every rupee that Rahul loses. Both break even at Rs 262. This is a zero-sum game."
        },
        visual: {
          widget: "optionPayoff",
          title: "A futures payoff is one straight line through the locked price, with no premium and no kink",
          caption: "Long Zomato futures. Move the locked price: the break-even point moves with it because no premium is paid.",
          conceptIds: ["c.long-futures", "c.short-futures"],
          alt: "A straight rising line that crosses zero at the locked price of Rs 262. Below Rs 262 the loss grows rupee for rupee, up to Rs 262 a share if Zomato falls to zero. Above it the profit keeps growing.",
          params: { legs: [{ type: "futures", side: "long", K: 262 }], range: [200, 320], control: { leg: 0, field: "K", label: "Locked futures price", min: 240, max: 290, step: 1 } }
        },
        pitfalls: [
          "Compare Week 9: the 270 call broke even at 270 + 12 = Rs 282. The futures contract breaks even at the locked price.",
          "Strictly, a long futures loss stops at Rs 2,62,000, when the share hits zero. A short futures loss has no limit, because a price can keep rising."
        ]
      },
      {
        id: "w10-index-futures",
        conceptIds: ["c.index-futures", "c.cash-settlement", "c.ex-nifty-short-futures"],
        heading: "Index futures and cash settlement",
        body: {
          what: [
            "<b>Index futures</b> are futures on the level of a stock market index, such as the Nifty 50 or Bank Nifty.",
            "<b>Cash settlement:</b> at expiry, the parties exchange only the cash difference between the locked level and the closing level. No shares change hands."
          ],
          why: "One trade gives a view on the whole market, or protects a whole portfolio. An index cannot be delivered, so these contracts settle in cash.",
          how: [
            "Profit = (closing level - locked level) × lot size for a long position.",
            "Reverse the sign for a short position.",
            "Investors who expect a rise go long. Investors who expect a fall go short. Fund managers short to protect a portfolio."
          ]
        },
        formula: [
          { label: "Index futures payoff (long)", latex: "\\Pi = (I_T - F_0) \\times \\text{lot size}" }
        ],
        example: {
          title: "Rahul's friend shorts Nifty 50 futures",
          given: "Short one contract at 24,500. Lot size 25 (illustrative).",
          steps: [
            "Nifty closes at 24,000: the index fell 500 points. Profit = 500 × 25 = Rs 12,500.",
            "Nifty closes at 24,500: zero.",
            "Nifty closes at 25,000: the index rose 500 points. Loss = 500 × 25 = Rs 12,500."
          ],
          result: "Break-even is exactly 24,500. There is no premium to add or subtract."
        },
        visual: {
          widget: "bar",
          title: "A short Nifty contract wins Rs 12,500 on a 500-point fall and loses the same on a rise",
          caption: "Profit on one short Nifty 50 futures contract at 24,500, lot size 25, at three closing levels.",
          conceptIds: ["c.ex-nifty-short-futures", "c.short-futures", "c.index-futures"],
          alt: "Bar chart. Close at 24,000 gives a profit of Rs 12,500. Close at 24,500 gives zero. Close at 25,000 gives a loss of Rs 12,500.",
          params: {
            categories: ["Nifty closes at 24,000", "Nifty closes at 24,500", "Nifty closes at 25,000"],
            values: [12500, 0, -12500],
            role: "derivative",
            format: "num",
            digits: 0,
            xLabel: "Profit on one short contract (Rs)"
          }
        },
        pitfalls: [
          "NSE and SEBI revise index lot sizes from time to time. The recent target is about Rs 15 lakh of notional value per Nifty 50 contract. Do not memorise a lot size.",
          "Index futures are among the most traded contracts in India."
        ]
      },
      {
        id: "w10-futures-vs-options",
        conceptIds: ["c.futures-vs-options"],
        heading: "Futures versus options",
        body: {
          what: "An option is a paid right with a capped loss and a bent payoff. A futures contract is a free, binding promise with a straight payoff, no loss floor, margin, and daily mark-to-market.",
          why: "Both express the same view, but they leave you with different risks. Insurance costs a premium and keeps the upside. A price lock costs nothing and removes both sides.",
          how: [
            "An option asks: how much protection will you pay for, while you keep the chance of a gain?",
            "A futures contract asks: will you give up extra gain for certainty about the price?",
            "Neither is better. They solve different problems."
          ]
        },
        table: {
          headers: ["Feature", "Option (buyer)", "Futures"],
          rows: [
            ["What you hold", "A right that you can drop", "A binding promise, both sides"],
            ["Upfront cost", "Premium, not refundable", "No premium, but a refundable margin"],
            ["Maximum loss", "The premium", "No premium floor. Long: up to the futures price. Short: no limit."],
            ["Payoff shape", "Hockey stick with a kink at the strike", "Straight line through the locked price"],
            ["Break-even", "K + premium (call), K - premium (put)", "The locked futures price"],
            ["Prices on offer", "Many strikes, each its own contract", "One futures price per expiry"],
            ["Daily cash flows", "None until you close or expiry", "Marked to market every day"]
          ]
        },
        visual: {
          widget: "line",
          title: "The call's flat floor is what the premium buys, and the futures line keeps falling",
          caption: "Same bullish view on Zomato: long futures at Rs 262 against a long 270 call at Rs 12. Profit per share at expiry.",
          conceptIds: ["c.futures-vs-options", "c.long-futures", "c.long-call"],
          alt: "Two lines. Long futures is a straight line from -42 at Rs 220 to +58 at Rs 320. The long call is flat at -12 up to Rs 270, then rises to +38 at Rs 320. Below Rs 250 the futures loss is larger than the call loss.",
          params: {
            x: [220, 240, 250, 262, 270, 282, 300, 320],
            series: [
              { label: "Long futures", values: [-42, -22, -12, 0, 8, 20, 38, 58], role: "derivative" },
              { label: "Long call", values: [-12, -12, -12, -12, -12, 0, 18, 38], role: "context" }
            ],
            xLabel: "Zomato price at expiry (Rs)",
            yLabel: "Profit at expiry (Rs per share)",
            yFormat: "num",
            digits: 0
          }
        },
        pitfalls: [
          "There is no free protection. The investor must choose which risk to keep.",
          "If you can explain why the option line bends and the futures line stays straight, you understand the central difference."
        ]
      },
      {
        id: "w10-margins",
        conceptIds: ["c.initial-margin", "c.mark-to-market", "c.maintenance-margin", "c.margin-call", "c.ex-rahul-margin-account"],
        heading: "Futures margins, mark-to-market, and the margin call",
        body: {
          what: [
            "<b>Initial margin</b> is a refundable security deposit that both the long and the short trader place before the position opens. It is not the price and not a fee.",
            "<b>Mark-to-market (daily settlement):</b> each evening the exchange revalues every position at the closing price. It credits the day's gain and debits the day's loss.",
            "The <b>maintenance margin</b> is the minimum balance. Below it, the broker makes a <b>margin call</b>: add money, or the position is closed."
          ],
          why: "The exchange guarantees both sides, so it carries the risk that a trader cannot pay. A deposit plus daily settlement stops losses from piling up until expiry.",
          how: [
            "Contract value = futures price × lot size.",
            "Initial margin = margin rate × contract value.",
            "Each day: change in futures price × lot size, + for long and - for short.",
            "If the balance falls below the maintenance margin, top up or lose the position."
          ]
        },
        formula: [
          { label: "Initial margin", latex: "\\text{Initial margin} = m \\times F_0 \\times \\text{lot size}" },
          { label: "Daily mark-to-market", latex: "\\text{MTM}_t = (F_t - F_{t-1}) \\times \\text{lot size} \\times (\\pm 1)", where: ["+1 for a long position, -1 for a short position"] }
        ],
        example: {
          title: "Rahul's margin account over four days",
          given: "Long 1 Zomato futures at Rs 262, lot 1000. Contract value Rs 2,62,000. Margin 15.27% = about Rs 40,000. Maintenance margin Rs 30,000.",
          steps: [
            "Day 1 close Rs 267: +5 × 1000 = +Rs 5,000. Balance Rs 45,000.",
            "Day 2 close Rs 255: -12 × 1000 = -Rs 12,000. Balance Rs 33,000.",
            "Day 3 close Rs 250: -Rs 5,000. Balance Rs 28,000, below Rs 30,000. Margin call.",
            "Day 4 close Rs 258: +Rs 8,000."
          ],
          result: "Day 4 ends at Rs 36,000, as in the video."
        },
        visual: {
          widget: "futuresMargin",
          title: "Zomato's fall from Rs 267 to Rs 250 pushes Rahul below the Rs 30,000 floor on day 3",
          caption: "Margin account of one Zomato futures contract after each evening's mark-to-market, with no deposit after the margin call. Switch to the short side to see the same moves credit the seller.",
          conceptIds: ["c.mark-to-market", "c.margin-call", "c.maintenance-margin", "c.initial-margin"],
          alt: "Bars of the margin balance. Day 1 Rs 45,000, day 2 Rs 33,000, day 3 Rs 28,000, below the Rs 30,000 maintenance line, which triggers a Rs 12,000 margin call. With no deposit, day 4 ends at Rs 36,000.",
          params: { prices: [262, 267, 255, 250, 258], contractSize: 1000, initialMargin: 40000, maintenanceMargin: 30000, side: "long", topUp: false }
        },
        pitfalls: [
          "If Rahul tops up to the initial margin on day 3 (Rs 12,000), day 4 ends at 40,000 + 8,000 = Rs 48,000. The video does not make this deposit.",
          "Margin is like the security deposit on a rented house. You get it back, less any losses.",
          "Both sides post margin, not only the buyer.",
          "A margin call is one of the most feared messages in financial markets. The broker can close the position at a bad moment.",
          "The lesson simulator adds a day 5 close at Rs 262."
        ]
      },
      {
        id: "w10-leverage",
        conceptIds: ["c.leverage"],
        heading: "Leverage: the double-edged sword",
        body: {
          what: "<b>Leverage</b> is the ratio of the contract value to the margin deposit. It magnifies the effect of a price move on the deposit.",
          why: "A small deposit controls a large position. That makes gains look large, and it makes losses large in the same way.",
          how: [
            "Leverage = contract value / initial margin.",
            "Multiply a price move in % by the leverage to get the move in the deposit in %.",
            "Large losses on a small deposit lead quickly to margin calls."
          ]
        },
        formula: [
          { label: "Leverage", latex: "\\text{Leverage} = \\frac{\\text{Contract value}}{\\text{Initial margin}}" }
        ],
        example: {
          title: "Rahul's leverage",
          given: "Contract value Rs 2,62,000. Margin Rs 40,000.",
          steps: [
            "Leverage = 2,62,000 / 40,000 = about 6.5 times. A 1% move in Zomato moves the deposit by about 6.5%.",
            "Price up about 5% (Rs 262 to about Rs 275): gain about 13 × 1000 = Rs 13,000, 32.5% of the margin.",
            "Price down about 5% (to about Rs 249): loss about Rs 13,000, nearly one-third of the margin."
          ],
          result: "A 5% move in the share becomes a swing of 32.5% in the deposit, in either direction."
        },
        visual: {
          widget: "bar",
          title: "A 5% move in Zomato either way becomes a 32.5% gain or loss on the margin deposit",
          caption: "A Rs 13 move from Rs 262 (about 5%) on one lot, against a Rs 40,000 margin.",
          conceptIds: ["c.leverage", "c.initial-margin"],
          alt: "Two bars. Zomato up about 5% gives a gain of 32.5% on the margin deposit. Zomato down about 5% gives a loss of 32.5%.",
          params: {
            categories: ["Zomato up 5%", "Zomato down 5%"],
            values: [32.5, -32.5],
            highlight: "Zomato down 5%",
            role: "risk",
            format: "pct",
            digits: 1,
            xLabel: "Change in margin deposit (%)"
          }
        },
        pitfalls: [
          "13,000 / 40,000 = 32.5%. The video rounds it to about 32%.",
          "Week 13 returns to leverage in derivatives and to machine forecasts of margin calls."
        ]
      },
      {
        id: "w10-hedging",
        conceptIds: ["c.hedging", "c.short-hedge-long-hedge", "c.ex-meera-fund-hedge"],
        heading: "Hedging with futures",
        body: {
          what: [
            "<b>Hedging</b> is the process of reducing or removing a financial risk, usually with a position that gains when your exposure loses. The aim is certainty, not profit.",
            "A <b>short hedge</b> sells futures to lock a future selling price. A <b>long hedge</b> buys futures to lock a future buying price."
          ],
          why: "Selling a whole portfolio before one risky week is slow, costly, and against a long-term view. A futures position can cancel the market move for that week instead.",
          how: [
            "Find an instrument whose profit moves against the price of what you hold.",
            "A producer who will sell later takes a short hedge (Ramu). A buyer who will purchase later takes a long hedge (Neha).",
            "Live-class examples: an airline fears a rise in jet fuel (ATF), an auto maker fears a rise in steel, and a farmer fears a fall in crop prices."
          ]
        },
        example: {
          title: "Meera hedges her fund before budget week",
          given: "Equity fund worth Rs 10 crore that moves with the market. Meera shorts Nifty futures with a notional value of about Rs 10 crore.",
          steps: [
            "Market falls 5%: the fund loses about Rs 50 lakh. The short futures gain about Rs 50 lakh.",
            "Market rises 5%: the fund gains about Rs 50 lakh. The short futures lose about Rs 50 lakh.",
            "Either way, the net is about zero for the hedge period."
          ],
          result: "Meera keeps her shares, pays no premium, and makes a temporary price lock. She also gives up the upside for that week."
        },
        visual: {
          widget: "line",
          title: "Short index futures cancel the fund's market move, so the hedged total stays flat",
          caption: "Meera's Rs 10 crore fund and a short Nifty futures position of the same notional value, for market moves from -10% to +10%.",
          conceptIds: ["c.hedging", "c.ex-meera-fund-hedge", "c.short-futures"],
          alt: "Three lines. The fund alone moves from -100 lakh to +100 lakh. The short futures move from +100 lakh to -100 lakh. The hedged total is flat at zero for every market move.",
          params: {
            x: [-10, -5, 0, 5, 10],
            series: [
              { label: "Fund alone", values: [-100, -50, 0, 50, 100], role: "context" },
              { label: "Short futures", values: [100, 50, 0, -50, -100], role: "derivative" },
              { label: "Hedged total", values: [0, 0, 0, 0, 0], role: "safe" }
            ],
            emphasis: 2,
            xLabel: "Market move during budget week (%)",
            yLabel: "Gain or loss (Rs lakh)",
            yFormat: "num",
            digits: 0
          }
        },
        pitfalls: [
          "Instructor stress: hedging needs an instrument whose profit is inversely related to the price of the asset that you hold. It feels odd at first, but it is simple.",
          "A protective put on the Nifty would cost a premium but keep the upside. A futures hedge is a free, symmetric price lock.",
          "Choose futures for a cheap, temporary, nearly complete hedge. Choose options to keep the chance of a gain."
        ]
      },
      {
        id: "w10-hedge-ratio",
        conceptIds: ["c.hedge-ratio", "c.beta"],
        heading: "Beta-adjusted hedge ratio",
        body: {
          what: "The <b>beta-adjusted hedge ratio</b> gives the number of index futures contracts to short: the portfolio value times its beta, divided by the value of one contract.",
          why: "A portfolio with beta 1.2 moves about 1.2 times as much as the market (Week 5). A hedge sized on the rupee value alone leaves part of that move uncovered.",
          how: [
            "Value of one contract = index level × lot size.",
            "Value to hedge = portfolio value × beta.",
            "Number of contracts = value to hedge / value of one contract."
          ]
        },
        formula: [
          { label: "Number of futures contracts", latex: "N = \\frac{\\beta_P \\times V_P}{\\text{Index level} \\times \\text{Lot size}}", where: ["\\(\\beta_P\\): portfolio beta", "\\(V_P\\): portfolio value"] }
        ],
        example: {
          title: "Meera's Rs 5 crore fund",
          given: "Portfolio Rs 5 crore, beta 1.2. Nifty at 24,000. Illustrative lot size 25.",
          steps: [
            "Value of one contract = 24,000 × 25 = Rs 6 lakh.",
            "Value to hedge = 5 crore × 1.2 = Rs 6 crore.",
            "N = 6 crore / 6 lakh = 100 contracts, short.",
            "Ignoring beta: 5 crore / 6 lakh = about 83 contracts."
          ],
          result: "Short 100 contracts. With 83, about 17 of the 100 needed contracts are missing."
        },
        visual: {
          widget: "bar",
          title: "Beta 1.2 means Meera needs 100 contracts, not 83",
          caption: "Short Nifty 50 futures contracts needed to hedge a Rs 5 crore fund, with and without the beta adjustment.",
          conceptIds: ["c.hedge-ratio", "c.beta"],
          alt: "Two bars. Ignoring beta gives about 83 contracts. The beta-adjusted hedge needs 100 contracts.",
          params: {
            categories: ["Ignore beta (Rs 5 crore)", "Beta-adjusted (Rs 6 crore)"],
            values: [83, 100],
            highlight: "Beta-adjusted (Rs 6 crore)",
            role: "market",
            format: "num",
            digits: 0,
            xLabel: "Short Nifty futures contracts needed"
          }
        },
        pitfalls: [
          "The video says that ignoring beta leaves about one-fifth of the exposure unprotected. The correct share is (100 - 83.3) / 100 = 16.7%, about one-sixth.",
          "Fund managers watch beta closely because it sets how much market risk to hedge. Week 13 refreshes the hedge ratio with machine learning."
        ]
      },
      {
        id: "w10-moneyness",
        conceptIds: ["c.moneyness", "c.ex-arjun-meera-budget", "c.option-strategies"],
        heading: "Moneyness and the move to option strategies",
        body: {
          what: [
            "<b>Moneyness</b> describes where the strike sits against the spot price, and so if exercise now gives a gain. An option is in the money (ITM), at the money (ATM), or out of the money (OTM).",
            "<b>Option strategies:</b> a call, a put, and a share are three building blocks. Combine them to fit a bullish view, a bearish view, or a large move."
          ],
          why: "The same trader with the same view gets different positions from different strikes. Moneyness sets the premium, the risk, and the chance of a profit.",
          how: [
            "Call: ITM if S > K (positive intrinsic value), ATM if S = K, OTM if S < K.",
            "Put: the reverse. ITM if S < K, OTM if S > K.",
            "ATM and OTM premiums are all time value. ATM options are highly sensitive to new information.",
            "Pick the strike by moneyness when you build a strategy."
          ]
        },
        formula: [
          { label: "Moneyness conditions", latex: "\\begin{aligned} \\text{Call ITM, put OTM: } & S > K \\\\ \\text{ATM: } & S = K \\\\ \\text{Put ITM, call OTM: } & S < K \\end{aligned}" }
        ],
        table: {
          headers: ["Spot against strike", "Call", "Put", "Premium"],
          rows: [
            ["\\(S > K\\)", "In the money", "Out of the money", "Call has intrinsic value"],
            ["\\(S = K\\)", "At the money", "At the money", "All time value"],
            ["\\(S < K\\)", "Out of the money", "In the money", "Put has intrinsic value"]
          ]
        },
        visual: {
          widget: "table",
          title: "On budget day, Arjun's three call strikes give three different bets on the same view",
          caption: "Nifty at 24,000. Arjun expects a rise and compares three call strikes.",
          conceptIds: ["c.moneyness", "c.ex-arjun-meera-budget"],
          alt: "Table of three call strikes with Nifty at 24,000. Strike 23,500 is in the money with intrinsic value 500 points and is expensive. Strike 24,000 is at the money. Strike 25,000 is out of the money, cheap, and needs a large rise.",
          headers: ["Call strike", "Moneyness", "What it means"],
          rows: [
            ["23,500", "In the money", "Expensive, 500 points of intrinsic value"],
            ["24,000", "At the money", "All time value, highly sensitive to news"],
            ["25,000", "Out of the money", "Cheap, needs a large rise"]
          ]
        },
        example: {
          title: "Meera on budget day",
          given: "Nifty at 24,000. Meera expects a large move but does not know its direction.",
          steps: [
            "She can buy a call and a put together.",
            "Or she can buy a cheaper call and partly fund it by selling another call at a different strike.",
            "If the budget is neutral and the market barely moves, her combined position can lose."
          ],
          result: "Meera has moved from trading single options to building option strategies. The straddle and strangle sections show her payoff."
        },
        pitfalls: [
          "For a put, the signs flip. A put with S < K is in the money.",
          "Moneyness splits the premium: it shows how much is intrinsic value and how much is time value."
        ]
      },
      {
        id: "w10-war-stock",
        conceptIds: ["c.ex-war-stock-put-protection"],
        heading: "From the live class: protecting a stock that rose from 75 to 2,700",
        body: {
          what: "An investor holds a stock bought at 75. It rose to 3,000, then fell 10% in two days to 2,700 on war news. The investor wants to keep it but protect against a further fall.",
          why: "Instructor stress: the spot price matters, not the purchase price, which is sunk. A fall from 2,700 to 2,000 feels like a 25% loss, whatever you paid.",
          how: [
            "If the problem is inside the company (governance, margins), exit.",
            "If the risk is external, such as war or energy prices, it is systematic risk. Hedge it.",
            "A student proposed a put option, and the instructor confirmed it.",
            "The counterparty asks more compensation as the pre-decided selling price rises. That compensation is the option price."
          ]
        },
        table: {
          headers: ["Pre-decided selling price", "Against spot 2,700", "Counterparty's demand"],
          rows: [
            ["1,500", "Far below spot", "None"],
            ["2,000", "Below spot", "Not significant"],
            ["2,500", "Below spot", "Somewhat"],
            ["2,700", "At spot", "Compensation"],
            ["3,000", "Above spot", "High"],
            ["3,500", "Above spot", "Higher"],
            ["4,000", "Far above spot", "Highest"]
          ]
        },
        pitfalls: [
          "This is the live-class version of the strike price and premium relationship from Week 9: a higher put strike costs more.",
          "Behavioural note from the class: people hate losses, so they compare with the recent high, not with the old purchase price."
        ]
      },
      {
        id: "w10-financial-engineering",
        conceptIds: ["c.financial-engineering", "c.ex-protective-put-payoff", "c.synthetic-position"],
        heading: "Financial engineering: the protective put payoff",
        body: {
          what: [
            "<b>Financial engineering</b> creates a desired cash flow pattern by combining financial instruments.",
            "A <b>synthetic position</b> copies another instrument's payoff. Shares + long put look like a long call."
          ],
          why: "No single instrument has the payoff that an investor wants. Combining a share with an option builds it.",
          how: [
            "Draw each leg at every expiry price: the shares gain or lose Rs 1 for each Rs 1 move.",
            "Add the long put: flat at minus the premium above the strike, rising below it.",
            "Below the strike, the put gain cancels each further share loss, so the total is flat.",
            "Above the strike, the shares rise and the put costs only its premium."
          ]
        },
        example: {
          title: "Shares bought at Rs 255, with a 250 put at Rs 10",
          given: "1000 Zomato shares bought at Rs 255. One 250 put at Rs 10 a share.",
          steps: [
            "Expiry Rs 210: shares -45, put 40 - 10 = +30. Total -15 a share (-Rs 15,000).",
            "Expiry Rs 230: -25 + 10 = -15. Expiry Rs 250: -5 - 10 = -15.",
            "Expiry Rs 270: +15 - 10 = +5 (+Rs 5,000). Expiry Rs 300: +45 - 10 = +35 (+Rs 35,000).",
            "Maximum loss = 255 - 250 + 10 = Rs 15. Break-even = 255 + 10 = Rs 265."
          ],
          result: "A floor at -Rs 15,000 and an open upside: the shape of a long call. This is portfolio insurance."
        },
        visual: {
          widget: "optionPayoff",
          title: "Shares plus a put give a floor at -Rs 15 and a long call shape",
          caption: "Protective put: shares bought at Rs 255 plus a 250 put at Rs 10. Dashed grey lines are the two legs. Move the put strike to raise or lower the floor.",
          conceptIds: ["c.ex-protective-put-payoff", "c.protective-put", "c.synthetic-position"],
          alt: "Combined payoff is flat at a loss of Rs 15 a share below Rs 250, then rises, crossing zero at Rs 265. The stock leg is a straight line and the put leg is a hockey stick.",
          params: { legs: [{ type: "stock", side: "long", K: 255 }, { type: "put", side: "long", K: 250, premium: 10 }], range: [200, 320], showLegs: true, control: { leg: 1, field: "K", label: "Put strike", min: 230, max: 260, step: 5 } }
        },
        pitfalls: [
          "The premium is fixed at Rs 10 when you move the strike. In the market, a higher put strike costs more.",
          "Like any insurance, you pay the premium and hope that you do not need the cover."
        ]
      },
      {
        id: "w10-covered-call",
        conceptIds: ["c.covered-call", "c.ex-covered-call-payoff"],
        heading: "Covered call: income for a capped upside",
        body: {
          what: "A <b>covered call</b> is owning shares and selling a call on them. The owned shares cover the delivery if the buyer exercises.",
          why: "A patient investor who expects a flat month can earn premium income while waiting, like a landlord who rents out a flat.",
          how: [
            "Own the shares. Sell a call with a strike above the current price.",
            "Below the strike, the call expires and you keep the premium. It is a small cushion against losses.",
            "Above the strike, you must sell at the strike. Every rupee above it goes to the call buyer.",
            "Shares + short call look like a short put: a synthetic short put.",
            "Maximum loss = \\(S_0 - c\\) = 255 - 8 = Rs 247 a share, only if the share falls to zero."
          ]
        },
        formula: [
          { label: "Covered call payoff at expiry", latex: "\\Pi_{\\text{covered call}} = (S_T - S_0) - \\max(S_T - K,\\ 0) + c" },
          { label: "Covered call maximum gain", latex: "\\Pi_{\\max} = K - S_0 + c" }
        ],
        example: {
          title: "Shares bought at Rs 255, with a 270 call sold at Rs 8",
          given: "1000 Zomato shares bought at Rs 255. Sell one 270 call for Rs 8 (Rs 8,000).",
          steps: [
            "Expiry Rs 230: shares -25, keep +8. Total -17 a share (-Rs 17,000).",
            "Expiry Rs 255: 0 + 8 = +8 (+Rs 8,000).",
            "Expiry Rs 270: +15 + 8 = +23 (+Rs 23,000).",
            "Expiry Rs 300: +45, short call -30 + 8 = -22. Total +23. Expiry Rs 350: +95 - 72 = +23."
          ],
          result: "Maximum gain = 270 - 255 + 8 = Rs 23 a share (Rs 23,000), at any price of Rs 270 or more. Break-even = 255 - 8 = Rs 247."
        },
        visual: {
          widget: "optionPayoff",
          title: "The covered call trades every rupee above Rs 270 for Rs 8 of income",
          caption: "Shares bought at Rs 255 plus a 270 call sold at Rs 8. The dashed grey lines are the shares alone and the short call. Profit per share at expiry.",
          conceptIds: ["c.covered-call", "c.ex-covered-call-payoff", "c.synthetic-position"],
          alt: "The covered call line sits Rs 8 above the shares-alone line up to Rs 270, crosses zero at Rs 247, then stays flat at +23. Dashed lines show the shares alone and the short call.",
          params: {
            legs: [{ type: "stock", side: "long", K: 255 }, { type: "call", side: "short", K: 270, premium: 8 }],
            range: [200, 350],
            showLegs: true
          }
        },
        pitfalls: [
          "The break-even of Rs 247 is derived here. The video does not state it.",
          "Protective put and covered call are two sides of one idea. The put pays a premium for a floor. The covered call collects a premium and accepts a ceiling.",
          "Even at Rs 400, the investor must sell at Rs 270."
        ]
      },
      {
        id: "w10-straddle",
        conceptIds: ["c.straddle", "c.volatility", "c.ex-straddle-zomato"],
        heading: "Long straddle: a bet on the size of a move",
        body: {
          what: [
            "A <b>long straddle</b> buys a call and a put at the same at-the-money strike and expiry. Its payoff is V-shaped.",
            "<b>Volatility</b> here is the size of the price move, whatever its direction. Straddles and strangles are bets on volatility."
          ],
          why: "Before results, an election, a rate decision, or a budget, you can be sure of a big move but not of its direction. Options let you bet on the size alone.",
          how: [
            "Buy one ATM call and one ATM put at the same strike.",
            "Maximum loss = both premiums, if the price ends exactly at the strike.",
            "Break-evens = strike ± total premium.",
            "For a whole-market move, use index options such as Nifty options."
          ]
        },
        formula: [
          { label: "Long straddle payoff at expiry", latex: "\\begin{aligned} \\Pi_{\\text{straddle}} = {} & \\max(S_T - K,\\ 0) \\: + \\\\ & \\max(K - S_T,\\ 0) - (c + p) \\end{aligned}" },
          { label: "Straddle break-evens", latex: "BE = K \\pm (c + p)" }
        ],
        example: {
          title: "Zomato straddle before results",
          given: "Zomato at Rs 260. Buy the 260 call at Rs 12 and the 260 put at Rs 11. Lot 1000.",
          steps: [
            "Total premium = 12 + 11 = Rs 23 a share (Rs 23,000). This is the maximum loss, at exactly Rs 260.",
            "Expiry Rs 210: put 50 - 23 = +27 (+Rs 27,000).",
            "Break-evens: 260 - 23 = Rs 237 and 260 + 23 = Rs 283.",
            "Expiry Rs 320: call 60 - 23 = +37 (+Rs 37,000)."
          ],
          result: "Profit if Zomato ends below Rs 237 or above Rs 283."
        },
        visual: {
          widget: "optionPayoff",
          title: "The straddle loses at most Rs 23 and wins on a big move either way",
          caption: "Long 260 call at Rs 12 plus long 260 put at Rs 11. Dashed grey lines are the two legs.",
          conceptIds: ["c.straddle", "c.ex-straddle-zomato", "c.volatility"],
          alt: "V-shaped payoff with its lowest point, a loss of Rs 23 a share, at the strike of Rs 260. It crosses zero at Rs 237 and Rs 283 and rises on both sides.",
          params: { legs: [{ type: "call", side: "long", K: 260, premium: 12 }, { type: "put", side: "long", K: 260, premium: 11 }], range: [190, 330], showLegs: true }
        },
        pitfalls: [
          "Practice question: a straddle with a total premium of 400 index points breaks even 400 points below and 400 points above the strike.",
          "A calm market is the straddle's enemy. If the news is already in the price, both options can expire with no value.",
          "Week 13 shows volatility crush: after the event, option premiums can collapse and hurt a straddle."
        ]
      },
      {
        id: "w10-strangle",
        conceptIds: ["c.strangle", "c.ex-strangle-zomato"],
        heading: "Long strangle: cheaper, but needs a bigger move",
        body: {
          what: "A <b>long strangle</b> buys an OTM call and an OTM put at different strikes. Its payoff has a flat bottom between the strikes.",
          why: "Two ATM options are expensive. OTM options are cheaper, so the strangle costs less, but the price must move further before it pays.",
          how: [
            "Buy a call above the spot price and a put below it.",
            "Maximum loss = both premiums, anywhere between the strikes.",
            "Lower break-even = put strike - total premium. Upper break-even = call strike + total premium."
          ]
        },
        formula: [
          { label: "Long strangle payoff at expiry", latex: "\\begin{aligned} \\Pi_{\\text{strangle}} = {} & \\max(S_T - K_c,\\ 0) \\: + \\\\ & \\max(K_p - S_T,\\ 0) - (c + p) \\end{aligned}" },
          { label: "Strangle lower break-even", latex: "BE_{\\text{low}} = K_p - (c + p)" },
          { label: "Strangle upper break-even", latex: "BE_{\\text{high}} = K_c + (c + p)" }
        ],
        example: {
          title: "Zomato strangle",
          given: "Zomato at Rs 260. Buy the 280 call at Rs 6 and the 240 put at Rs 5. Lot 1000.",
          steps: [
            "Total premium = 6 + 5 = Rs 11 a share (Rs 11,000), less than half the straddle's cost.",
            "Maximum loss = Rs 11,000, anywhere from Rs 240 to Rs 280.",
            "Lower break-even = 240 - 11 = Rs 229.",
            "Upper break-even = 280 + 11 = Rs 291."
          ],
          result: "Profit if Zomato ends below Rs 229 or above Rs 291."
        },
        table: {
          headers: ["", "Long straddle", "Long strangle"],
          rows: [
            ["Options", "Call and put, same ATM strike", "OTM call and OTM put, different strikes"],
            ["Cost (Zomato example)", "Rs 23 a share", "Rs 11 a share"],
            ["Payoff shape", "Sharp V", "Flat-bottom valley"],
            ["Break-evens", "Rs 237 and Rs 283", "Rs 229 and Rs 291"],
            ["Best for", "A quick response to a meaningful move", "A large move at a lower cost"]
          ]
        },
        visual: {
          widget: "optionPayoff",
          title: "The strangle costs Rs 11, but the price must pass Rs 229 or Rs 291 to profit",
          caption: "Long 280 call at Rs 6 plus long 240 put at Rs 5. Dashed grey lines are the two legs.",
          conceptIds: ["c.strangle", "c.ex-strangle-zomato"],
          alt: "Payoff with a flat bottom at a loss of Rs 11 a share between Rs 240 and Rs 280. It crosses zero at Rs 229 and Rs 291 and rises on both sides.",
          params: { legs: [{ type: "call", side: "long", K: 280, premium: 6 }, { type: "put", side: "long", K: 240, premium: 5 }], range: [190, 330], showLegs: true }
        },
        pitfalls: [
          "Moneyness explains the cost: ATM options (straddle) cost more than OTM options (strangle).",
          "Both strategies care how far the market moves, not which way."
        ]
      }
    ]
  },
  quick: {
    keyIdeas: [
      "A <b>futures contract</b> is a binding promise to buy or sell at one locked price on a future date, with no premium. A <b>forward contract</b> is the private, over-the-counter version.",
      "Forwards carry <b>counterparty risk</b> and are hard to pass on. The exchange standardises the contract and guarantees both sides.",
      "<b>Long and short positions</b>: long promises to buy and gains on a rise. <b>Long futures</b> and <b>short futures</b> payoffs are straight mirror lines through the locked price.",
      "<b>Theoretical futures price</b> = spot grown at the risk-free rate (cost of carry). <b>Basis</b> = spot - futures, usually negative. <b>Basis convergence</b>: the basis is zero at expiry.",
      "<b>Initial margin</b> is a refundable deposit. <b>Mark-to-market</b> settles each evening. Below the maintenance margin comes a <b>margin call</b>. <b>Leverage</b> = contract value / margin.",
      "<b>Hedging</b> uses a position that gains when your exposure loses. <b>Index futures</b> (cash settled) hedge a whole portfolio. <b>Beta-adjusted hedge ratio</b>: contracts = beta × portfolio value / contract value.",
      "<b>Futures versus options</b>: a free price lock against paid insurance that keeps the upside. <b>Moneyness</b>: in, at, or out of the money from spot against strike.",
      "<b>Financial engineering</b>: shares + options build new payoffs. A protective put looks like a long call. A <b>covered call</b> (shares + short call) caps the gain. A <b>long straddle</b> (same ATM strike) and a <b>long strangle</b> (two OTM strikes) bet on the size of a move."
    ],
    formulas: [
      { label: "Theoretical futures price", latex: "F_0 = S_0\\left(1 + r\\,\\frac{m}{12}\\right)" },
      { label: "Basis", latex: "b_t = S_t - F_t" },
      { label: "Futures payoff", latex: "\\Pi_{\\text{long}} = S_T - F_0, \\qquad \\Pi_{\\text{short}} = F_0 - S_T" },
      { label: "Leverage", latex: "\\text{Leverage} = \\frac{F_0 \\times \\text{lot size}}{\\text{Initial margin}}" },
      { label: "Beta-adjusted hedge ratio", latex: "N = \\frac{\\beta_P \\times V_P}{\\text{Index level} \\times \\text{Lot size}}" },
      { label: "Covered call maximum gain", latex: "\\Pi_{\\max} = K - S_0 + c" },
      { label: "Straddle break-evens", latex: "K \\pm (c + p)" },
      { label: "Strangle break-evens", latex: "K_p - (c+p),\\ K_c + (c+p)" }
    ],
    traps: [
      "Margin is a refundable deposit, not the price and not a fee. Both sides post it.",
      "Futures break-even is the locked price. Do not add a premium.",
      "A futures hedge removes the upside too. There is no free protection.",
      "Hedge beta × portfolio value. Ignoring a beta of 1.2 leaves about one-sixth unhedged.",
      "Basis here is spot minus futures. The lesson page uses futures minus spot."
    ],
    recall: [
      { q: "Long Zomato futures at Rs 262, lot 1000, initial margin Rs 40,000, maintenance Rs 30,000. Closes: 267, 255, 250. When is the margin call?", a: "Day 3: the balance falls from Rs 33,000 to Rs 28,000, below Rs 30,000." },
      { q: "Spot Rs 250, risk-free rate 6%, expiry in 1 month. Give the futures price and the basis.", a: "250 × 1.005 = Rs 251.25. Basis = -Rs 1.25." },
      { q: "Rs 5 crore portfolio, beta 1.2, Nifty 24,000, lot 25. How many contracts hedge it?", a: "6 crore / 6 lakh = 100 contracts, short." },
      { q: "A 260 call costs Rs 12 and a 260 put Rs 11. Give the straddle's break-evens and maximum loss.", a: "Rs 237 and Rs 283. Maximum loss Rs 23 a share, at Rs 260." },
      { q: "Why does an option payoff bend while a futures payoff stays straight?", a: "The option buyer can walk away. Futures traders are bound by the promise." }
    ]
  },
  chains: [
    {
      "id": "w10-rate-rises-futures-price",
      "title": "If the risk-free rate rises",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.risk-free-rate",
          "label": "Risk-free rate \\(r\\)",
          "dir": "up"
        },
        {
          "id": "c.futures-price",
          "label": "Theoretical futures price \\(F_0\\)",
          "dir": "up",
          "via": "F_0 = S_0 \\left(1 + r \\cdot \\frac{m}{12}\\right)",
          "why": "The spot price grows at a higher rate until expiry. The effect is larger for a far-month contract."
        },
        {
          "id": "c.basis",
          "label": "Basis \\(b\\)",
          "dir": "down",
          "via": "b_t = S_t - F_t",
          "why": "The futures price moves further above the spot price, so the basis becomes more negative."
        },
        {
          "id": "c.basis-convergence",
          "label": "Basis at expiry",
          "dir": "same",
          "via": "F_T = S_T",
          "why": "At expiry the futures price equals the spot price, whatever the rate."
        }
      ],
      "holds": "The spot price and the months to expiry stay the same.",
      "trap": "The lesson page defines basis as futures minus spot. Under that convention the basis rises. State the convention that you use.",
      "exam": {
        "kind": "numerical",
        "q": "A share trades at Rs 250. The risk-free rate rises from 6% to 8% a year. Find the theoretical futures price and the basis (spot minus futures) for expiry in 1 month and in 3 months.",
        "a": "1 month: 250 × 1.005 = Rs 251.25 rises to 250 × (1 + 0.08/12) = Rs 251.67. The basis moves from -Rs 1.25 to -Rs 1.67. 3 months: 250 × 1.015 = Rs 253.75 rises to 250 × 1.02 = Rs 255. The basis moves from -Rs 3.75 to -Rs 5."
      }
    },
    {
      "id": "w10-futures-falls-margin-call",
      "title": "If the futures price falls for a long position",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.long-futures",
          "label": "Daily futures close \\(F_t\\)",
          "dir": "down"
        },
        {
          "id": "c.mark-to-market",
          "label": "Daily settlement for the long",
          "dir": "down",
          "via": "\\text{MTM}_t = (F_t - F_{t-1}) \\times \\text{lot size}",
          "why": "Each evening the exchange debits the day's loss from the margin account."
        },
        {
          "id": "c.maintenance-margin",
          "label": "Margin balance",
          "dir": "down",
          "why": "The balance falls toward the maintenance margin."
        },
        {
          "id": "c.margin-call",
          "label": "Chance of a margin call",
          "dir": "up",
          "why": "Below the maintenance margin, the trader must add money or the broker closes the position."
        },
        {
          "id": "c.short-futures",
          "label": "Short trader's margin balance",
          "dir": "up",
          "via": "\\text{MTM}_{\\text{short},t} = (F_{t-1} - F_t) \\times \\text{lot size}",
          "why": "Each rupee debited from the long trader is credited to the short trader the same evening."
        }
      ],
      "holds": "The lot size, the initial margin, and the maintenance margin stay the same.",
      "trap": "Margin is a refundable deposit, not the price and not a fee. Both sides post it.",
      "exam": {
        "kind": "numerical",
        "q": "Rahul is long 1 Zomato futures at Rs 262, lot 1000. Initial margin Rs 40,000, maintenance margin Rs 30,000. Closes: day 1 Rs 267, day 2 Rs 255, day 3 Rs 250. Find the balance each day. Below what day-3 close does a margin call start?",
        "a": "Day 1: +5 × 1000, balance Rs 45,000. Day 2: -12 × 1000, balance Rs 33,000. A margin call starts if the day-3 loss is more than Rs 3,000, that is, a close below Rs 252. Day 3 closes at Rs 250: -Rs 5,000, balance Rs 28,000. This is below Rs 30,000, so Rahul gets a margin call."
      }
    },
    {
      "id": "w10-margin-falls-leverage",
      "title": "If the initial margin falls",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.initial-margin",
          "label": "Initial margin",
          "dir": "down"
        },
        {
          "id": "c.leverage",
          "label": "Leverage",
          "dir": "up",
          "via": "\\text{Leverage} = \\frac{\\text{Contract value}}{\\text{Initial margin}}",
          "why": "The same contract value sits on a smaller deposit."
        },
        {
          "id": "c.leverage",
          "label": "Move in the deposit for a 1% price move",
          "dir": "up",
          "via": "\\%\\Delta \\text{Deposit} = \\%\\Delta \\text{Price} \\times \\text{Leverage}",
          "why": "Gains and losses are both magnified."
        },
        {
          "id": "c.margin-call",
          "label": "Chance of a margin call",
          "dir": "up",
          "why": "A smaller price fall uses up the deposit."
        },
        {
          "id": "c.derivatives-leverage",
          "label": "Cost of a slow reaction",
          "dir": "up",
          "why": "Week 13: a desk that reacts one day late can lose the whole deposit."
        }
      ],
      "holds": "The futures price, the lot size, and the price move stay the same.",
      "trap": "The rupee gain or loss does not change. Only its size against the deposit changes.",
      "exam": {
        "kind": "numerical",
        "q": "Zomato futures at Rs 262, lot 1000. The margin falls from Rs 40,000 to Rs 26,200 (10%). Find the leverage before and after. The price falls by Rs 13. What share of the deposit does Rahul lose in each case?",
        "a": "Contract value = Rs 2,62,000. Leverage: 2,62,000 / 40,000 = 6.55 before, 2,62,000 / 26,200 = 10 after. Loss = 13 × 1000 = Rs 13,000 in both cases. It is 32.5% of Rs 40,000 but 49.6% of Rs 26,200."
      }
    },
    {
      "id": "w10-market-falls-hedged-fund",
      "title": "If the market falls while the fund is hedged with short index futures",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.index-futures",
          "label": "Nifty level \\(I_T\\)",
          "dir": "down"
        },
        {
          "id": "c.hedging",
          "label": "Fund value",
          "dir": "down",
          "via": "\\Delta V_P \\approx \\beta_P \\times \\%\\Delta I \\times V_P",
          "why": "Week 5: beta stays the same. A fund with beta 1.2 moves about 1.2 times as much as the market."
        },
        {
          "id": "c.short-futures",
          "label": "Gain on the short futures",
          "dir": "up",
          "via": "\\Pi = (F_0 - I_T) \\times \\text{lot size} \\times N",
          "why": "The hedge is short the same index, so this fall pays the futures account in cash."
        },
        {
          "id": "c.hedging",
          "label": "Net value of fund plus hedge",
          "dir": "same",
          "why": "The futures gain cancels the fund loss for the hedge period."
        }
      ],
      "holds": "The fund keeps its beta and the number of contracts matches the beta-adjusted hedge ratio.",
      "trap": "If the market rises, the futures loss cancels the fund gain. A futures hedge removes the upside too.",
      "exam": {
        "kind": "numerical",
        "q": "Meera's fund is worth Rs 5 crore with beta 1.2. She shorts 100 Nifty futures at 24,000, lot 25. The Nifty falls 5% by expiry. Find the fund loss, the futures gain, and the net result.",
        "a": "The Nifty falls 1,200 points to 22,800. Fund loss = 1.2 × 5% × 5 crore = Rs 30 lakh. Futures gain = 1,200 × 25 × 100 = Rs 30 lakh. Net result = about zero."
      }
    },
    {
      "id": "w10-beta-rises-hedge-ratio",
      "title": "If the portfolio beta rises",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.beta",
          "label": "Portfolio beta \\(\\beta_P\\)",
          "dir": "up"
        },
        {
          "id": "c.hedge-ratio",
          "label": "Value to hedge",
          "dir": "up",
          "via": "\\beta_P \\times V_P",
          "why": "A higher beta means that the portfolio moves more for each 1% move in the market."
        },
        {
          "id": "c.hedge-ratio",
          "label": "Number of contracts to short \\(N\\)",
          "dir": "up",
          "via": "N = \\frac{\\beta_P \\times V_P}{\\text{Index level} \\times \\text{Lot size}}"
        },
        {
          "id": "c.hedging",
          "label": "Unhedged loss if \\(N\\) stays the same",
          "dir": "up",
          "why": "The old number of contracts covers only part of the new exposure."
        },
        {
          "id": "c.dynamic-hedge-ratio",
          "label": "Need to update the hedge",
          "dir": "up",
          "why": "Week 13: beta drifts, so a machine re-estimates it and updates the number of contracts."
        }
      ],
      "holds": "The portfolio value, the index level, and the lot size stay the same.",
      "trap": "Do not hedge the rupee value alone. Hedge beta times the value.",
      "exam": {
        "kind": "numerical",
        "q": "A Rs 5 crore portfolio is hedged with 100 short Nifty futures at 24,000, lot 25 (beta 1.2). The beta rises to 1.5. How many contracts are now needed? If Meera keeps 100 contracts and the Nifty falls 4%, what is the net result?",
        "a": "N = 1.5 × 5 crore / (24,000 × 25) = 7.5 crore / 6 lakh = 125 contracts. With 100 contracts: fund loss = 1.5 × 4% × 5 crore = Rs 30 lakh. Futures gain = 960 × 25 × 100 = Rs 24 lakh. Net loss = Rs 6 lakh, because 25 of 125 contracts (20%) are missing."
      }
    },
    {
      "id": "w10-volatility-rises-straddle",
      "title": "If expected volatility rises before you buy a straddle",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.volatility",
          "label": "Expected size of the move",
          "dir": "up"
        },
        {
          "id": "c.premium-determinants",
          "label": "Call and put premiums",
          "dir": "up",
          "why": "Week 9: volatility adds to the time value of both options."
        },
        {
          "id": "c.straddle",
          "label": "Cost of the straddle \\(c + p\\)",
          "dir": "up",
          "why": "The buyer pays both premiums. This is also the maximum loss."
        },
        {
          "id": "c.straddle",
          "label": "Distance from the strike to each break-even",
          "dir": "up",
          "via": "BE = K \\pm (c + p)",
          "why": "The share must move further in either direction to earn back both premiums."
        },
        {
          "id": "c.volatility-crush",
          "label": "Premiums after the event",
          "dir": "down",
          "why": "Week 13: once the news is out, volatility can collapse and take the premiums with it."
        }
      ],
      "holds": "The spot price, the strike, and the time to expiry stay the same.",
      "trap": "A straddle buyer can be right about a large move and still lose, if the premiums already price that move.",
      "exam": {
        "kind": "numerical",
        "q": "Zomato is at Rs 260. The 260 call costs Rs 12 and the 260 put Rs 11. Before results, the premiums rise to Rs 15 and Rs 14. Find the new break-evens and maximum loss for one lot of 1000. What is the profit if Zomato ends at Rs 210?",
        "a": "Total premium = 15 + 14 = Rs 29 (Rs 29,000), up from Rs 23. Break-evens = 260 - 29 = Rs 231 and 260 + 29 = Rs 289, wider than Rs 237 and Rs 283. At Rs 210: (50 - 29) × 1000 = Rs 21,000, down from Rs 27,000."
      }
    },
    {
      "id": "w10-strikes-move-out-of-the-money",
      "title": "If the strikes of a long volatility position move further out of the money",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.moneyness",
          "label": "Distance of the strikes from the spot",
          "dir": "up"
        },
        {
          "id": "c.strike-premium-relationship",
          "label": "Total premium paid",
          "dir": "down",
          "why": "Week 9: OTM options have no intrinsic value and less time value than ATM options."
        },
        {
          "id": "c.strangle",
          "label": "Maximum loss",
          "dir": "down",
          "via": "\\text{Max loss} = c + p",
          "why": "The loss is the total premium, anywhere between the strikes."
        },
        {
          "id": "c.strangle",
          "label": "Move needed to break even",
          "dir": "up",
          "via": "BE_{\\text{low}} = K_p - (c + p), \\quad BE_{\\text{high}} = K_c + (c + p)",
          "why": "The share must first pass a strike that is further away."
        },
        {
          "id": "c.strangle",
          "label": "Profit for the same large move",
          "dir": "down",
          "why": "On these strikes the gap is 20 points and the premium saved is Rs 12, so the profit is Rs 8 lower."
        }
      ],
      "holds": "The spot price, the expiry date, and volatility stay the same.",
      "trap": "The strangle is cheaper, but it is not safer for a small move. It needs a larger move to pay.",
      "exam": {
        "kind": "numerical",
        "q": "Zomato is at Rs 260. A straddle uses the 260 call at Rs 12 and the 260 put at Rs 11. A strangle uses the 280 call at Rs 6 and the 240 put at Rs 5. Compare the cost, the break-evens, and the profit a share if Zomato ends at Rs 300.",
        "a": "Straddle: cost Rs 23. Break-evens Rs 237 and Rs 283. At Rs 300: 40 - 23 = +Rs 17. Strangle: cost Rs 11. Break-evens 240 - 11 = Rs 229 and 280 + 11 = Rs 291. At Rs 300: 20 - 11 = +Rs 9. The strangle costs less but earns less on the same move."
      }
    }
  ]
};
