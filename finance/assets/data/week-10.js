// Week 10 notes, schema v2. Source: _work/v2-spec/week-10.mjs. Built by scripts/finance-v2-convert.mjs from _work/v1/week-10.js. Edit the spec, not this file.
window.FIN_NOTES = window.FIN_NOTES || { weeks: {} };
window.FIN_NOTES.weeks["week-10"] = {
  "week": 10,
  "title": "Derivatives Pricing, Strategies, and Risk Management (Part 2)",
  "module": "Derivatives",
  "overview": "What changes when a right becomes a promise? This week builds the futures contract from a farmer's forward, prices it with the risk-free rate, follows the daily margin account, and hedges a whole fund with index futures. It then combines calls, puts, and shares into strategies: protective put, covered call, straddle, and strangle.",
  "bigIdeas": [
    {
      "text": "A futures contract is a binding promise to trade at a locked price. The fair locked price is the spot price grown at the risk-free rate, and the payoff is one straight line.",
      "sections": [
        "w10-futures-intro",
        "w10-futures-price",
        "w10-futures-payoff"
      ]
    },
    {
      "text": "The exchange makes the promise safe. It stands between the two sides and uses margin and daily settlement. Leverage magnifies gains and losses on the margin.",
      "sections": [
        "w10-exchange",
        "w10-margins",
        "w10-leverage"
      ]
    },
    {
      "text": "A hedge cuts one risk with a position that gains when you lose. A futures hedge is a free lock that removes the upside. An option hedge costs a premium and keeps the upside.",
      "sections": [
        "w10-hedging",
        "w10-hedge-ratio",
        "w10-futures-vs-options",
        "w10-war-stock"
      ]
    },
    {
      "text": "Shares, calls, and puts combine into strategies, and moneyness helps pick each strike. A protective put is insurance, a covered call trades upside for income, and a straddle or strangle bets on the size of a move.",
      "sections": [
        "w10-moneyness",
        "w10-financial-engineering",
        "w10-covered-call",
        "w10-straddle",
        "w10-strangle"
      ]
    }
  ],
  "storyline": [
    {
      "section": "w10-futures-intro",
      "text": "A futures contract is a binding promise at a locked price, with no premium and no loss floor. To see where it comes from, we start with its private ancestor, the forward."
    },
    {
      "section": "w10-forward",
      "text": "A forward lets a farmer and a miller lock a price. A private promise can break, so the next section asks who guards it."
    },
    {
      "section": "w10-exchange",
      "text": "An exchange standardises the promise and guarantees both sides. The futures price that it lists follows from the spot price and the risk-free rate."
    },
    {
      "section": "w10-futures-price",
      "text": "Spot grown at the risk-free rate gives the futures price, and the basis shrinks to zero at expiry. Next we draw what the locked price pays at expiry."
    },
    {
      "section": "w10-futures-payoff",
      "text": "The payoff is one straight line with no floor, unlike the bent line of an option. Thus a futures contract is a free lock and an option is paid insurance. A loss with no floor is why the exchange asks for margin."
    },
    {
      "section": "w10-margins",
      "text": "Daily settlement and a margin call keep losses small, and leverage shows the risk of a small deposit. The same contract also protects a portfolio."
    },
    {
      "section": "w10-hedging",
      "text": "A short futures position cancels a market move, and beta sets the number of contracts. This hedge also removes the upside. An option keeps the upside, and options combine with shares to build other payoffs."
    },
    {
      "section": "w10-financial-engineering",
      "text": "Shares plus a put copy a long call. A covered call, a straddle, and a strangle follow the same method: add the legs and read the shape."
    }
  ],
  "detailed": {
    "sections": [
      {
        "id": "w10-futures-intro",
        "conceptIds": [
          "c.futures",
          "c.ex-negative-oil-price",
          "c.ex-priya-flat-futures"
        ],
        "heading": "A futures contract is a promise, not a right",
        "takeaway": "A futures contract is a binding promise to trade at a locked price on a future date. It has no premium and no loss floor.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A right must be bought with a premium. A promise traded for another promise costs nothing today. The catch is that neither side can walk away, so nothing caps a loss. A <b>futures contract</b> is exchange-traded and standardised."
          },
          {
            "type": "list",
            "label": "Like an option, but different",
            "items": [
              "It has an underlying asset, an expiry date, and the near-month, next-month, and far-month cycle.",
              "It has one locked futures price for each expiry, not a range of strikes.",
              "The payoff is symmetric: one side's gain is the other's loss."
            ]
          },
          {
            "type": "example",
            "title": "Priya's second flat: a binding promise",
            "given": "Priya pays nothing today. In 6 months she must buy the flat at Rs 85 lakh, and the builder must sell it at that price.",
            "steps": [
              "Market value rises to Rs 95 lakh: Priya buys at Rs 85 lakh and gains Rs 10 lakh. The builder loses Rs 10 lakh.",
              "Market value falls to Rs 70 lakh: Priya must still pay Rs 85 lakh and loses Rs 15 lakh. The builder gains Rs 15 lakh.",
              "Compare Week 9: with the Rs 2 lakh option, her worst case was the Rs 2 lakh premium."
            ],
            "result": "No premium, but no floor. Her loss is not capped because she cannot walk away."
          },
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "A binding promise to take delivery pushed oil futures below zero",
            "caption": "20 April 2020: the May 2020 WTI crude oil futures contract. Orange boxes are the pressure. The magenta box is the obligation that options do not have.",
            "conceptIds": [
              "c.ex-negative-oil-price",
              "c.futures"
            ],
            "alt": "Chain of causes. A global lockdown cut demand for oil. Storage at Cushing, Oklahoma was almost full. Holders of the May contract had to take delivery of 1000 barrels each, so they paid others to take the contract. It closed at minus 37.63 US dollars a barrel.",
            "code": "flowchart TD\n  A[\"Global lockdown<br/>April 2020\"]:::ctx --> B[\"Weak demand<br/>for oil\"]:::ctx\n  B --> C[\"Storage at Cushing<br/>almost full\"]:::risk\n  C --> D[\"May futures holders<br/>must take 1000 barrels\"]:::deriv\n  D --> E[\"Holders pay others<br/>to take the contract\"]:::risk\n  E --> F[\"Close: -37.63 USD<br/>a barrel\"]:::risk"
          },
          {
            "type": "mistakes",
            "items": [
              "Many holders of the oil contract were traders, not oil companies. They had no place to store 1000 barrels.",
              "Rahul's call in week 9 capped his loss at Rs 12,000. The oil traders held a promise, not a right, so nothing capped theirs."
            ]
          }
        ]
      },
      {
        "id": "w10-forward",
        "conceptIds": [
          "c.forward-contract",
          "c.ex-ramu-neha-wheat",
          "c.long-short-position"
        ],
        "heading": "A forward is a private price lock",
        "takeaway": "A forward is a private agreement to trade at a price fixed today. It removes price risk for both sides.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A farmer fears a fall in price and a miller fears a rise. A forward removes the risk that each fears. Both gain certainty, not profit."
          },
          {
            "type": "steps",
            "label": "How a forward works",
            "items": [
              "Arrange it over the counter, with no exchange. Agree the quantity, price, and date. No money changes hands.",
              "On the date, deliver at the agreed price, whatever the market price is.",
              "The <b>spot price</b> is the price for delivery now. The forward price is the price agreed today for delivery later."
            ]
          },
          {
            "type": "compare",
            "label": "Long and short positions",
            "headers": [
              "Position",
              "Promise",
              "Gains when"
            ],
            "rows": [
              [
                "Long (Neha, the miller)",
                "To buy",
                "The price rises"
              ],
              [
                "Short (Ramu, the farmer)",
                "To sell",
                "The price falls"
              ]
            ]
          },
          {
            "type": "example",
            "title": "Ramu and Neha's wheat forward",
            "given": "Spot wheat near Karnal Rs 25 a kg. Ramu (farmer) fears a fall. Neha (flour miller) fears a rise. They agree Rs 25 a kg in 3 months.",
            "steps": [
              "Neha promises to buy, so she is long. Ramu promises to sell, so he is short.",
              "Market at Rs 30: Ramu still sells at Rs 25 and gives up Rs 5 a kg. But he had the certainty he needed for his loan.",
              "Market at Rs 20: Neha still pays Rs 25, Rs 5 above the market. But her raw-material cost was fixed for her biscuit contracts."
            ],
            "result": "The forward is a price lock. It removes the bad outcome and the good outcome. This is one of the oldest forms of hedging."
          },
          {
            "type": "visual",
            "widget": "line",
            "title": "The forward turns Ramu's uncertain wheat price into a flat Rs 25 a kg",
            "caption": "Price that Ramu gets for his wheat at different market prices in 3 months, with and without the forward.",
            "conceptIds": [
              "c.forward-contract",
              "c.hedging"
            ],
            "alt": "Two lines. Without the forward, Ramu's price follows the market from Rs 15 to Rs 35 a kg. With the forward, his price is flat at Rs 25 a kg at every market price.",
            "params": {
              "x": [
                15,
                20,
                25,
                30,
                35
              ],
              "series": [
                {
                  "label": "With forward",
                  "values": [
                    25,
                    25,
                    25,
                    25,
                    25
                  ],
                  "role": "safe"
                },
                {
                  "label": "No forward",
                  "values": [
                    15,
                    20,
                    25,
                    30,
                    35
                  ],
                  "role": "context"
                }
              ],
              "xLabel": "Market price of wheat in 3 months (Rs per kg)",
              "yLabel": "Price Ramu gets (Rs per kg)",
              "yFormat": "num",
              "digits": 0
            }
          },
          {
            "type": "mistakes",
            "items": [
              "Do not read Ramu's Rs 5 as a loss. He did not want to speculate on wheat. He wanted a known price."
            ]
          }
        ],
        "background": "Long and short are traditional market words. A forward is one of the oldest forms of hedging."
      },
      {
        "id": "w10-exchange",
        "conceptIds": [
          "c.counterparty-risk",
          "c.forward-customisation",
          "c.exchange-guarantee"
        ],
        "heading": "An exchange fixes the two limits of forwards",
        "takeaway": "A forward carries counterparty risk and is hard to pass on. An exchange standardises the contract and guarantees both sides.",
        "blocks": [
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "The exchange replaces trust between strangers with one guarantee to both sides",
            "caption": "A private forward depends on trust between the two sides. In a futures contract, each side deals only with the exchange.",
            "conceptIds": [
              "c.exchange-guarantee",
              "c.counterparty-risk"
            ],
            "alt": "Two diagrams. In a forward, Ramu and Neha deal directly, and the link carries counterparty risk. In a futures contract, Ramu deals with the exchange and the exchange deals with Neha. The exchange guarantees both sides.",
            "code": "flowchart TD\n  subgraph FWD[\"Forward: a private promise\"]\n    R1[\"Ramu, short\"]:::ctx <-->|\"counterparty risk\"| N1[\"Neha, long\"]:::ctx\n  end\n  subgraph FUT[\"Futures: exchange in the middle\"]\n    R2[\"Ramu, short\"]:::deriv --> X[\"Exchange<br/>guarantees both sides\"]:::mkt\n    X --> N2[\"Neha, long\"]:::deriv\n  end\n  N1 ~~~ R2"
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Trust and a perfect match keep forwards small and personal. An exchange lets strangers trade, because each side relies on the exchange and not on the other trader. A forward that is standardised and backed by an exchange is a futures contract."
          },
          {
            "type": "compare",
            "label": "Two limits of a forward",
            "headers": [
              "Limit",
              "What it means",
              "How the exchange fixes it"
            ],
            "rows": [
              [
                "Counterparty risk",
                "The other party can break its promise.",
                "Ramu promises to the exchange. The exchange promises to Neha."
              ],
              [
                "Customisation limit",
                "Quantity, quality, place, and date suit only the two parties, so the forward is hard to pass on.",
                "The exchange fixes quantity, quality, and delivery dates, like the lot size and expiry of an option. Another trader can take your place."
              ]
            ]
          },
          {
            "type": "example",
            "title": "Wheat falls to Rs 20",
            "given": "Neha must buy at Rs 25 a kg under the forward.",
            "steps": [
              "Her truck does not arrive. Her phone is off. She prefers to buy in the market at Rs 20.",
              "Ramu can only go to court or the local council. Both are slow and costly.",
              "If Neha no longer needs the wheat, she can fail to find a buyer who wants the same quantity, quality, and date."
            ],
            "result": "With an exchange in the middle, Ramu's contract is with the exchange, and Neha cannot simply disappear."
          },
          {
            "type": "mistakes",
            "items": [
              "In India the clearing corporation (week 4) plays the role of the central counterparty.",
              "The exchange takes on the default risk. Margins, in a later section, are how it protects itself."
            ]
          }
        ]
      },
      {
        "id": "w10-futures-price",
        "conceptIds": [
          "c.futures-price",
          "c.risk-free-rate",
          "c.basis",
          "c.basis-convergence"
        ],
        "heading": "The futures price is the spot price grown at the risk-free rate",
        "takeaway": "The theoretical futures price is the spot price grown at the risk-free rate until expiry. The basis shrinks to zero at expiry.",
        "builds": {
          "id": "c.time-value-of-money",
          "text": "Money earns interest over time, so a price that you fix for later must include that interest."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Buying later at a fixed price must cost about what buying now and waiting would cost. So the <b>theoretical futures price</b> is the spot price grown at the <b>risk-free rate</b>, the return on a safe asset. This is the cost of carry."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Futures price, simple interest (course example)",
                "latex": "F_0 = S_0 \\left(1 + r \\cdot \\frac{m}{12}\\right)",
                "where": [
                  "\\(S_0\\): spot price today",
                  "\\(r\\): annual risk-free rate",
                  "\\(m\\): months to expiry"
                ]
              },
              {
                "label": "Futures price, continuous compounding",
                "latex": "F_0 = S_0\\, e^{rT}"
              },
              {
                "label": "Basis (transcript convention) and convergence",
                "latex": "b_t = S_t - F_t, \\qquad F_T = S_T"
              }
            ]
          },
          {
            "type": "steps",
            "label": "To price a futures contract",
            "items": [
              "Rate for the period = annual rate × months to expiry / 12 (simple interest, course example).",
              "Grow the spot price by that rate.",
              "Markets commonly use continuous compounding instead."
            ]
          },
          {
            "type": "list",
            "label": "Basis",
            "items": [
              "<b>Basis</b> is the gap between the spot price and the futures price. It is usually negative, because the futures price is above spot.",
              "<b>Basis convergence:</b> the basis shrinks to zero at expiry.",
              "Strong negative expectations can push the futures price below spot. Then the basis is positive."
            ]
          },
          {
            "type": "example",
            "title": "One-month futures on a Rs 250 share",
            "given": "Spot Rs 250. Risk-free rate 6% a year. Expiry in 1 month.",
            "steps": [
              "Monthly rate = 6% / 12 = 0.5%.",
              "\\(F_0\\) = 250 × 1.005 = Rs 251.25.",
              "Basis = 250 - 251.25 = -Rs 1.25.",
              "Under the lesson-page convention (futures minus spot), the same basis is +Rs 1.25.",
              "At expiry, the futures price equals the spot price, and the basis is zero."
            ],
            "result": "Theoretical futures price = Rs 251.25."
          },
          {
            "type": "visual",
            "widget": "line",
            "title": "With spot steady at Rs 250, the futures price slides down to meet it at expiry",
            "caption": "Illustrative: spot held at Rs 250, risk-free rate 6%, a 30-day contract priced with simple interest. The gap between the lines is the basis.",
            "conceptIds": [
              "c.basis-convergence",
              "c.basis",
              "c.futures-price"
            ],
            "alt": "Two lines over 30 days. The futures price starts at Rs 251.25 and falls steadily. The spot price stays at Rs 250. They meet on day 30, so the basis goes from -1.25 to zero.",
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
                  "label": "Futures",
                  "values": [
                    251.25,
                    251.04,
                    250.83,
                    250.63,
                    250.42,
                    250.21,
                    250
                  ],
                  "role": "derivative"
                },
                {
                  "label": "Spot",
                  "values": [
                    250,
                    250,
                    250,
                    250,
                    250,
                    250,
                    250
                  ],
                  "role": "context"
                }
              ],
              "xLabel": "Days since the contract opened",
              "yLabel": "Price (Rs)",
              "yFormat": "num",
              "digits": 2
            }
          },
          {
            "type": "mistakes",
            "items": [
              "Source conflict: the transcript defines basis as spot minus futures (usually negative). The lesson page uses futures minus spot. These notes follow the transcript.",
              "A higher risk-free rate gives a higher theoretical futures price. The rate comes from government securities (weeks 5 and 7)."
            ]
          }
        ],
        "background": "The course says that the reason for the risk-free rate comes later."
      },
      {
        "id": "w10-futures-payoff",
        "conceptIds": [
          "c.long-futures",
          "c.short-futures"
        ],
        "heading": "A futures payoff is one straight line",
        "takeaway": "A futures payoff is one straight line through the locked price. There is no kink and no premium to add.",
        "blocks": [
          {
            "type": "visual",
            "widget": "optionPayoff",
            "title": "A futures payoff is one straight line through the locked price, with no premium and no kink",
            "caption": "Long Zomato futures. Move the locked price: the break-even point moves with it because no premium is paid.",
            "conceptIds": [
              "c.long-futures",
              "c.short-futures"
            ],
            "alt": "A straight rising line that crosses zero at the locked price of Rs 262. Below Rs 262 the loss grows rupee for rupee, up to Rs 262 a share if Zomato falls to zero. Above it the profit keeps growing.",
            "params": {
              "legs": [
                {
                  "type": "futures",
                  "side": "long",
                  "K": 262
                }
              ],
              "range": [
                200,
                320
              ],
              "control": {
                "leg": 0,
                "field": "K",
                "label": "Locked futures price",
                "min": 240,
                "max": 290,
                "step": 1
              }
            }
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "A <b>long futures</b> position gains rupee for rupee as the price rises above the locked price. It loses the same way as the price falls. A <b>short futures</b> position is its mirror image. Neither side can walk away, so nothing bends the line."
          },
          {
            "type": "steps",
            "label": "Draw it",
            "items": [
              "Put the expiry price on x and profit on y.",
              "Plot three points: the locked price (zero), Rs 10 above, and Rs 10 below. Join them.",
              "Break-even = the locked price. There is no premium to add."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Long and short futures payoff at expiry",
                "latex": "\\Pi_{\\text{long}} = S_T - F_0, \\qquad \\Pi_{\\text{short}} = F_0 - S_T",
                "where": [
                  "\\(F_0\\): locked futures price"
                ]
              }
            ]
          },
          {
            "type": "example",
            "title": "Rahul's long Zomato futures",
            "given": "Locked price Rs 262. Lot 1000 shares.",
            "steps": [
              "Expiry Rs 272: +Rs 10 a share, +Rs 10,000.",
              "Expiry Rs 262: zero.",
              "Expiry Rs 252: -Rs 10 a share, -Rs 10,000.",
              "Expiry Rs 0: he must still pay Rs 262 a share. Loss = Rs 2,62,000."
            ],
            "result": "The short trader gains every rupee that Rahul loses. Both break even at Rs 262. This is a zero-sum game."
          },
          {
            "type": "mistakes",
            "items": [
              "Compare week 9: the 270 call broke even at 270 + 12 = Rs 282. The futures contract breaks even at the locked price.",
              "A long futures loss stops at Rs 2,62,000, when the share hits zero. A short futures loss has no limit, because a price can keep rising."
            ]
          }
        ]
      },
      {
        "id": "w10-index-futures",
        "conceptIds": [
          "c.index-futures",
          "c.cash-settlement",
          "c.ex-nifty-short-futures"
        ],
        "heading": "Index futures settle in cash",
        "takeaway": "Index futures are futures on a market index. At expiry the parties swap only the cash difference, and no shares change hands.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "<b>Index futures</b> are futures on the level of an index such as the Nifty 50 or Bank Nifty. One trade gives a view on the whole market. An index cannot be delivered, so the contract uses <b>cash settlement</b>."
          },
          {
            "type": "list",
            "label": "Who goes long or short",
            "items": [
              "Investors who expect a rise go long.",
              "Investors who expect a fall go short.",
              "Fund managers short to protect a portfolio.",
              "The formula is for a long position. Reverse the sign for a short position."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Index futures payoff (long)",
                "latex": "\\Pi = (I_T - F_0) \\times \\text{lot size}"
              }
            ]
          },
          {
            "type": "example",
            "title": "Rahul's friend shorts Nifty 50 futures",
            "given": "Short one contract at 24,500. Lot size 25 (illustrative).",
            "steps": [
              "Nifty closes at 24,000: the index fell 500 points. Profit = 500 × 25 = Rs 12,500.",
              "Nifty closes at 24,500: zero.",
              "Nifty closes at 25,000: the index rose 500 points. Loss = 500 × 25 = Rs 12,500."
            ],
            "result": "Break-even is exactly 24,500. There is no premium to add or subtract."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "A short Nifty contract wins Rs 12,500 on a 500-point fall and loses the same on a rise",
            "caption": "Profit on one short Nifty 50 futures contract at 24,500, lot size 25, at three closing levels.",
            "conceptIds": [
              "c.ex-nifty-short-futures",
              "c.short-futures",
              "c.index-futures"
            ],
            "alt": "Bar chart. Close at 24,000 gives a profit of Rs 12,500. Close at 24,500 gives zero. Close at 25,000 gives a loss of Rs 12,500.",
            "params": {
              "categories": [
                "Nifty closes at 24,000",
                "Nifty closes at 24,500",
                "Nifty closes at 25,000"
              ],
              "values": [
                12500,
                0,
                -12500
              ],
              "role": "derivative",
              "format": "num",
              "digits": 0,
              "xLabel": "Profit on one short contract (Rs)"
            }
          },
          {
            "type": "mistakes",
            "items": [
              "NSE and SEBI revise index lot sizes from time to time. The recent target is about Rs 15 lakh of notional value per Nifty 50 contract. Do not memorise a lot size."
            ]
          }
        ],
        "background": "Index futures are among the most traded contracts in India."
      },
      {
        "id": "w10-futures-vs-options",
        "conceptIds": [
          "c.futures-vs-options"
        ],
        "heading": "A futures contract is a free lock and an option is paid insurance",
        "takeaway": "A futures contract locks the price at no cost and removes the upside. An option costs a premium and keeps the upside.",
        "blocks": [
          {
            "type": "compare",
            "label": "Option buyer and futures",
            "headers": [
              "Feature",
              "Option (buyer)",
              "Futures"
            ],
            "rows": [
              [
                "What you hold",
                "A right that you can drop",
                "A binding promise, both sides"
              ],
              [
                "Upfront cost",
                "Premium, not refundable",
                "No premium, but a refundable margin"
              ],
              [
                "Maximum loss",
                "The premium",
                "No premium floor. Long: up to the futures price. Short: no limit."
              ],
              [
                "Payoff shape",
                "Hockey stick with a kink at the strike",
                "Straight line through the locked price"
              ],
              [
                "Break-even",
                "K + premium (call), K - premium (put)",
                "The locked futures price"
              ],
              [
                "Prices on offer",
                "Many strikes, each its own contract",
                "One futures price per expiry"
              ],
              [
                "Daily cash flows",
                "None until you close or expiry",
                "Marked to market every day"
              ]
            ]
          },
          {
            "type": "visual",
            "widget": "line",
            "title": "The call's flat floor is what the premium buys, and the futures line keeps falling",
            "caption": "Same bullish view on Zomato: long futures at Rs 262 against a long 270 call at Rs 12. Profit per share at expiry.",
            "conceptIds": [
              "c.futures-vs-options",
              "c.long-futures",
              "c.long-call"
            ],
            "alt": "Two lines. Long futures is a straight line from -42 at Rs 220 to +58 at Rs 320. The long call is flat at -12 up to Rs 270, then rises to +38 at Rs 320. Below Rs 250 the futures loss is larger than the call loss.",
            "params": {
              "x": [
                220,
                240,
                250,
                262,
                270,
                282,
                300,
                320
              ],
              "series": [
                {
                  "label": "Long futures",
                  "values": [
                    -42,
                    -22,
                    -12,
                    0,
                    8,
                    20,
                    38,
                    58
                  ],
                  "role": "derivative"
                },
                {
                  "label": "Long call",
                  "values": [
                    -12,
                    -12,
                    -12,
                    -12,
                    -12,
                    0,
                    18,
                    38
                  ],
                  "role": "context"
                }
              ],
              "xLabel": "Zomato price at expiry (Rs)",
              "yLabel": "Profit at expiry (Rs per share)",
              "yFormat": "num",
              "digits": 0
            }
          },
          {
            "type": "list",
            "label": "How to choose",
            "items": [
              "Option: how much protection will you pay for, while you keep the chance of a gain?",
              "Futures: will you give up extra gain for certainty about the price?",
              "Neither is better. There is no free protection, so you choose which risk to keep."
            ]
          }
        ],
        "background": "Self-test: if you can explain why the option line bends and the futures line stays straight, you understand the central difference."
      },
      {
        "id": "w10-margins",
        "conceptIds": [
          "c.initial-margin",
          "c.mark-to-market",
          "c.maintenance-margin",
          "c.margin-call",
          "c.ex-rahul-margin-account"
        ],
        "heading": "Margin and daily settlement keep the exchange safe",
        "takeaway": "Both sides post a refundable margin. Each evening the exchange credits gains and debits losses, and a low balance triggers a margin call.",
        "blocks": [
          {
            "type": "steps",
            "label": "The margin cycle",
            "items": [
              "Before the position opens, both the long and the short trader post the <b>initial margin</b>. It is a refundable deposit, not the price and not a fee.",
              "Each evening the exchange values every position at the closing price (<b>mark-to-market</b>). It credits the day's gain and debits the day's loss.",
              "If the balance falls below the <b>maintenance margin</b>, the minimum balance, the broker makes a <b>margin call</b>. Add money, or the position is closed."
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "The exchange guarantees both sides, so it carries the risk that a trader cannot pay. A deposit plus daily settlement stops losses from piling up until expiry. Think of the deposit on a rented house: you get it back, less any losses."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Initial margin",
                "latex": "\\text{Initial margin} = m \\times F_0 \\times \\text{lot size}"
              },
              {
                "label": "Daily mark-to-market",
                "latex": "\\text{MTM}_t = (F_t - F_{t-1}) \\times \\text{lot size} \\times (\\pm 1)",
                "where": [
                  "+1 for a long position, -1 for a short position"
                ]
              }
            ]
          },
          {
            "type": "example",
            "title": "Rahul's margin account over four days",
            "given": "Long 1 Zomato futures at Rs 262, lot 1000. Contract value Rs 2,62,000. Margin 15.27% = about Rs 40,000. Maintenance margin Rs 30,000.",
            "steps": [
              "Day 1 close Rs 267: +5 × 1000 = +Rs 5,000. Balance Rs 45,000.",
              "Day 2 close Rs 255: -12 × 1000 = -Rs 12,000. Balance Rs 33,000.",
              "Day 3 close Rs 250: -Rs 5,000. Balance Rs 28,000, below Rs 30,000. Margin call.",
              "Day 4 close Rs 258: +Rs 8,000."
            ],
            "result": "Day 4 ends at Rs 36,000, as in the video."
          },
          {
            "type": "visual",
            "widget": "futuresMargin",
            "title": "Zomato's fall from Rs 267 to Rs 250 pushes Rahul below the Rs 30,000 floor on day 3",
            "caption": "Margin account of one Zomato futures contract after each evening's mark-to-market, with no deposit after the margin call. Switch to the short side to see the same moves credit the seller.",
            "conceptIds": [
              "c.mark-to-market",
              "c.margin-call",
              "c.maintenance-margin",
              "c.initial-margin"
            ],
            "alt": "Bars of the margin balance. Day 1 Rs 45,000, day 2 Rs 33,000, day 3 Rs 28,000, below the Rs 30,000 maintenance line, which triggers a Rs 12,000 margin call. With no deposit, day 4 ends at Rs 36,000.",
            "params": {
              "prices": [
                262,
                267,
                255,
                250,
                258
              ],
              "contractSize": 1000,
              "initialMargin": 40000,
              "maintenanceMargin": 30000,
              "side": "long",
              "topUp": false
            }
          },
          {
            "type": "mistakes",
            "items": [
              "Both sides post margin, not only the buyer.",
              "If Rahul tops up to the initial margin on day 3 (Rs 12,000), day 4 ends at 40,000 + 8,000 = Rs 48,000. The video does not make this deposit."
            ]
          }
        ],
        "background": "A margin call is one of the most feared messages in financial markets, because the broker can close the position at a bad moment. The lesson simulator adds a day 5 close at Rs 262."
      },
      {
        "id": "w10-leverage",
        "conceptIds": [
          "c.leverage"
        ],
        "heading": "Leverage magnifies both gains and losses",
        "takeaway": "Leverage is the contract value divided by the margin. In the example, a 5% price move becomes a 32.5% swing in the deposit.",
        "blocks": [
          {
            "type": "formula",
            "items": [
              {
                "label": "Leverage",
                "latex": "\\text{Leverage} = \\frac{\\text{Contract value}}{\\text{Initial margin}}"
              }
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "A small deposit controls a large position. Gains look large, and losses are large in the same way. Multiply a price move in % by the leverage to get the move in the deposit in %. Large losses on a small deposit lead quickly to margin calls."
          },
          {
            "type": "example",
            "title": "Rahul's leverage",
            "given": "Contract value Rs 2,62,000. Margin Rs 40,000.",
            "steps": [
              "Leverage = 2,62,000 / 40,000 = about 6.5 times. A 1% move in Zomato moves the deposit by about 6.5%.",
              "Price up about 5% (Rs 262 to about Rs 275): gain about 13 × 1000 = Rs 13,000, 32.5% of the margin.",
              "Price down about 5% (to about Rs 249): loss about Rs 13,000, nearly one-third of the margin."
            ],
            "result": "A 5% move in the share becomes a swing of 32.5% in the deposit, in either direction."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "A 5% move in Zomato either way becomes a 32.5% gain or loss on the margin deposit",
            "caption": "A Rs 13 move from Rs 262 (about 5%) on one lot, against a Rs 40,000 margin.",
            "conceptIds": [
              "c.leverage",
              "c.initial-margin"
            ],
            "alt": "Two bars. Zomato up about 5% gives a gain of 32.5% on the margin deposit. Zomato down about 5% gives a loss of 32.5%.",
            "params": {
              "categories": [
                "Zomato up 5%",
                "Zomato down 5%"
              ],
              "values": [
                32.5,
                -32.5
              ],
              "highlight": "Zomato down 5%",
              "role": "risk",
              "format": "pct",
              "digits": 1,
              "xLabel": "Change in margin deposit (%)"
            }
          },
          {
            "type": "mistakes",
            "items": [
              "13,000 / 40,000 = 32.5%. The video rounds it to about 32%."
            ]
          }
        ],
        "background": "Week 13 returns to leverage in derivatives and to machine forecasts of margin calls."
      },
      {
        "id": "w10-hedging",
        "conceptIds": [
          "c.hedging",
          "c.short-hedge-long-hedge",
          "c.ex-meera-fund-hedge"
        ],
        "heading": "A hedge is a position that gains when you lose",
        "takeaway": "Hedging cuts a risk with a position that gains when your exposure loses. The aim is certainty, not profit.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Selling a whole portfolio before one risky week is slow, costly, and against a long-term view. A futures position can cancel the market move for that week instead."
          },
          {
            "type": "compare",
            "label": "Short hedge and long hedge",
            "headers": [
              "Hedge",
              "Action",
              "Who uses it"
            ],
            "rows": [
              [
                "Short hedge",
                "Sell futures to lock a future selling price",
                "A producer who will sell later: Ramu, or a farmer who fears a fall in crop prices"
              ],
              [
                "Long hedge",
                "Buy futures to lock a future buying price",
                "A buyer who will purchase later: Neha, an airline that fears a rise in jet fuel (ATF), or an auto maker that fears a rise in steel"
              ]
            ]
          },
          {
            "type": "example",
            "title": "Meera hedges her fund before budget week",
            "given": "Equity fund worth Rs 10 crore that moves with the market. Meera shorts Nifty futures with a notional value of about Rs 10 crore.",
            "steps": [
              "Market falls 5%: the fund loses about Rs 50 lakh. The short futures gain about Rs 50 lakh.",
              "Market rises 5%: the fund gains about Rs 50 lakh. The short futures lose about Rs 50 lakh.",
              "Either way, the net is about zero for the hedge period."
            ],
            "result": "Meera keeps her shares, pays no premium, and makes a temporary price lock. She also gives up the upside for that week."
          },
          {
            "type": "visual",
            "widget": "line",
            "title": "Short index futures cancel the fund's market move, so the hedged total stays flat",
            "caption": "Meera's Rs 10 crore fund and a short Nifty futures position of the same notional value, for market moves from -10% to +10%.",
            "conceptIds": [
              "c.hedging",
              "c.ex-meera-fund-hedge",
              "c.short-futures"
            ],
            "alt": "Three lines. The fund alone moves from -100 lakh to +100 lakh. The short futures move from +100 lakh to -100 lakh. The hedged total is flat at zero for every market move.",
            "params": {
              "x": [
                -10,
                -5,
                0,
                5,
                10
              ],
              "series": [
                {
                  "label": "Fund alone",
                  "values": [
                    -100,
                    -50,
                    0,
                    50,
                    100
                  ],
                  "role": "context"
                },
                {
                  "label": "Short futures",
                  "values": [
                    100,
                    50,
                    0,
                    -50,
                    -100
                  ],
                  "role": "derivative"
                },
                {
                  "label": "Hedged total",
                  "values": [
                    0,
                    0,
                    0,
                    0,
                    0
                  ],
                  "role": "safe"
                }
              ],
              "emphasis": 2,
              "xLabel": "Market move during budget week (%)",
              "yLabel": "Gain or loss (Rs lakh)",
              "yFormat": "num",
              "digits": 0
            }
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Hedging needs an instrument whose profit is inversely related to the price of the asset that you hold. It feels odd at first, but it is simple."
            ]
          },
          {
            "type": "list",
            "label": "Which hedge?",
            "items": [
              "Use futures for a cheap, temporary, nearly complete hedge. Use options to keep the chance of a gain."
            ]
          }
        ],
        "background": "A protective put on the Nifty would cost a premium but keep the upside. A futures hedge is a free, symmetric price lock."
      },
      {
        "id": "w10-hedge-ratio",
        "conceptIds": [
          "c.hedge-ratio",
          "c.beta"
        ],
        "heading": "Beta sets how many futures contracts you need",
        "takeaway": "Hedge with beta times portfolio value, divided by the value of one index contract. Ignoring beta leaves part of the move uncovered.",
        "builds": {
          "id": "c.beta",
          "text": "A beta of 1.2 means that the portfolio moves about 1.2 times as much as the market."
        },
        "blocks": [
          {
            "type": "formula",
            "items": [
              {
                "label": "Number of futures contracts",
                "latex": "N = \\frac{\\beta_P \\times V_P}{\\text{Index level} \\times \\text{Lot size}}",
                "where": [
                  "\\(\\beta_P\\): portfolio beta",
                  "\\(V_P\\): portfolio value"
                ]
              }
            ]
          },
          {
            "type": "steps",
            "label": "Count the contracts",
            "items": [
              "Value of one contract = index level × lot size.",
              "Value to hedge = portfolio value × beta.",
              "Number of contracts = value to hedge / value of one contract."
            ]
          },
          {
            "type": "example",
            "title": "Meera's Rs 5 crore fund",
            "given": "Portfolio Rs 5 crore, beta 1.2. Nifty at 24,000. Illustrative lot size 25.",
            "steps": [
              "Value of one contract = 24,000 × 25 = Rs 6 lakh.",
              "Value to hedge = 5 crore × 1.2 = Rs 6 crore.",
              "N = 6 crore / 6 lakh = 100 contracts, short.",
              "Ignoring beta: 5 crore / 6 lakh = about 83 contracts."
            ],
            "result": "Short 100 contracts. With 83, about 17 of the 100 needed contracts are missing."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "Beta 1.2 means Meera needs 100 contracts, not 83",
            "caption": "Short Nifty 50 futures contracts needed to hedge a Rs 5 crore fund, with and without the beta adjustment.",
            "conceptIds": [
              "c.hedge-ratio",
              "c.beta"
            ],
            "alt": "Two bars. Ignoring beta gives about 83 contracts. The beta-adjusted hedge needs 100 contracts.",
            "params": {
              "categories": [
                "Ignore beta (Rs 5 crore)",
                "Beta-adjusted (Rs 6 crore)"
              ],
              "values": [
                83,
                100
              ],
              "highlight": "Beta-adjusted (Rs 6 crore)",
              "role": "market",
              "format": "num",
              "digits": 0,
              "xLabel": "Short Nifty futures contracts needed"
            }
          },
          {
            "type": "mistakes",
            "items": [
              "The video says that ignoring beta leaves about one-fifth of the exposure unprotected. The correct share is (100 - 83.3) / 100 = 16.7%, about one-sixth."
            ]
          }
        ],
        "background": "Fund managers watch beta closely because it sets how much market risk to hedge. Week 13 refreshes the hedge ratio with machine learning."
      },
      {
        "id": "w10-moneyness",
        "conceptIds": [
          "c.moneyness",
          "c.ex-arjun-meera-budget",
          "c.option-strategies"
        ],
        "heading": "Moneyness tells you if exercise now would pay",
        "takeaway": "Moneyness compares spot with strike. In the money means exercise now gains. Out of the money means it does not.",
        "blocks": [
          {
            "type": "compare",
            "label": "Spot against strike",
            "headers": [
              "Spot against strike",
              "Call",
              "Put",
              "Premium"
            ],
            "rows": [
              [
                "\\(S > K\\)",
                "In the money",
                "Out of the money",
                "Call has intrinsic value"
              ],
              [
                "\\(S = K\\)",
                "At the money",
                "At the money",
                "All time value"
              ],
              [
                "\\(S < K\\)",
                "Out of the money",
                "In the money",
                "Put has intrinsic value"
              ]
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Moneyness conditions",
                "latex": "\\begin{aligned} \\text{Call ITM, put OTM: } & S > K \\\\ \\text{ATM: } & S = K \\\\ \\text{Put ITM, call OTM: } & S < K \\end{aligned}"
              }
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "The short forms are ITM, ATM, and OTM. A call is ITM if S > K, and a put is the reverse. ATM and OTM premiums are all time value. Moneyness sets the premium, the risk, and the chance of a profit."
          },
          {
            "type": "visual",
            "widget": "table",
            "title": "On budget day, Arjun's three call strikes give three different bets on the same view",
            "caption": "Nifty at 24,000. Arjun expects a rise and compares three call strikes.",
            "conceptIds": [
              "c.moneyness",
              "c.ex-arjun-meera-budget"
            ],
            "alt": "Table of three call strikes with Nifty at 24,000. Strike 23,500 is in the money with intrinsic value 500 points and is expensive. Strike 24,000 is at the money. Strike 25,000 is out of the money, cheap, and needs a large rise.",
            "headers": [
              "Call strike",
              "Moneyness",
              "What it means"
            ],
            "rows": [
              [
                "23,500",
                "In the money",
                "Expensive, 500 points of intrinsic value"
              ],
              [
                "24,000",
                "At the money",
                "All time value, highly sensitive to news"
              ],
              [
                "25,000",
                "Out of the money",
                "Cheap, needs a large rise"
              ]
            ]
          },
          {
            "type": "text",
            "label": "Option strategies",
            "text": "A call, a put, and a share are three building blocks. Combine them to fit a bullish view, a bearish view, or a large move. Pick the strike by moneyness."
          },
          {
            "type": "example",
            "title": "Meera on budget day",
            "given": "Nifty at 24,000. Meera expects a large move but does not know its direction.",
            "steps": [
              "She can buy a call and a put together.",
              "Or she can buy a cheaper call and partly fund it by selling another call at a different strike.",
              "If the budget is neutral and the market barely moves, her combined position can lose."
            ],
            "result": "Meera has moved from trading single options to building option strategies. The straddle and strangle sections show her payoff."
          },
          {
            "type": "mistakes",
            "items": [
              "For a put, the signs flip. A put with S < K is in the money."
            ]
          }
        ],
        "background": "ATM options are highly sensitive to new information."
      },
      {
        "id": "w10-war-stock",
        "conceptIds": [
          "c.ex-war-stock-put-protection"
        ],
        "heading": "Live class: protect a stock that you want to keep",
        "takeaway": "Use today's spot price, not the purchase price. Exit if the problem is inside the company. Hedge with a put if it is external.",
        "blocks": [
          {
            "type": "text",
            "label": "The case",
            "text": "A stock bought at 75 rose to 3,000. Then it fell 10% in two days to 2,700 on war news. The investor wants to keep it but fears a further fall."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "The spot price matters, not the purchase price. A fall from 2,700 to 2,000 is a loss of about 26%, whatever you paid.",
              "If the problem is inside the company, exit.",
              "A risk outside the company, such as war, is systematic risk. Hedge it with a put."
            ]
          },
          {
            "type": "compare",
            "label": "The seller of the put (the counterparty) asks for more as the pre-decided selling price rises",
            "headers": [
              "Pre-decided selling price",
              "Against spot 2,700",
              "Counterparty's demand"
            ],
            "rows": [
              [
                "1,500",
                "Far below spot",
                "None"
              ],
              [
                "2,000",
                "Below spot",
                "Not significant"
              ],
              [
                "2,500",
                "Below spot",
                "Somewhat"
              ],
              [
                "2,700",
                "At spot",
                "Compensation"
              ],
              [
                "3,000",
                "Above spot",
                "High"
              ],
              [
                "3,500",
                "Above spot",
                "Higher"
              ],
              [
                "4,000",
                "Far above spot",
                "Highest"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The instructor calls the fall from 2,700 to 2,000 a loss of 25%. The exact fall is 700 / 2,700 = 25.9%."
            ]
          }
        ],
        "background": "A student proposed a put option, and the instructor confirmed it. This is the live-class version of the strike price and premium relationship from week 9: a higher put strike costs more. Behavioural note: people hate losses, so they compare with the recent high, not with the old purchase price."
      },
      {
        "id": "w10-financial-engineering",
        "conceptIds": [
          "c.financial-engineering",
          "c.ex-protective-put-payoff",
          "c.synthetic-position"
        ],
        "heading": "Shares plus a put build a payoff that looks like a long call",
        "takeaway": "Combining instruments builds a payoff that no single one gives. Shares plus a long put copy a long call.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "<b>Financial engineering</b> builds a wanted cash flow from instruments. A <b>synthetic position</b> copies another instrument's payoff."
          },
          {
            "type": "steps",
            "label": "Build the payoff",
            "items": [
              "Draw each leg at every expiry price. Shares gain or lose Rs 1 for each Rs 1 move.",
              "Add the long put: flat at minus the premium above the strike, rising below it.",
              "Below the strike, the put gain cancels each further share loss, so the total is flat.",
              "Above the strike, the shares rise and the put costs only its premium."
            ]
          },
          {
            "type": "example",
            "title": "Shares bought at Rs 255, with a 250 put at Rs 10",
            "given": "1000 Zomato shares bought at Rs 255. One 250 put at Rs 10 a share.",
            "steps": [
              "Expiry Rs 210: shares -45, put 40 - 10 = +30. Total -15 a share (-Rs 15,000).",
              "Expiry Rs 230: -25 + 10 = -15. Expiry Rs 250: -5 - 10 = -15.",
              "Expiry Rs 270: +15 - 10 = +5 (+Rs 5,000). Expiry Rs 300: +45 - 10 = +35 (+Rs 35,000).",
              "Maximum loss = 255 - 250 + 10 = Rs 15. Break-even = 255 + 10 = Rs 265."
            ],
            "result": "A floor at -Rs 15,000 and an open upside: the shape of a long call. This is portfolio insurance."
          },
          {
            "type": "visual",
            "widget": "optionPayoff",
            "title": "Shares plus a put give a floor at -Rs 15 and a long call shape",
            "caption": "Protective put: shares bought at Rs 255 plus a 250 put at Rs 10. Dashed grey lines are the two legs. Move the put strike to raise or lower the floor.",
            "conceptIds": [
              "c.ex-protective-put-payoff",
              "c.protective-put",
              "c.synthetic-position"
            ],
            "alt": "Combined payoff is flat at a loss of Rs 15 a share below Rs 250, then rises, crossing zero at Rs 265. The stock leg is a straight line and the put leg is a hockey stick.",
            "params": {
              "legs": [
                {
                  "type": "stock",
                  "side": "long",
                  "K": 255
                },
                {
                  "type": "put",
                  "side": "long",
                  "K": 250,
                  "premium": 10
                }
              ],
              "range": [
                200,
                320
              ],
              "showLegs": true,
              "control": {
                "leg": 1,
                "field": "K",
                "label": "Put strike",
                "min": 230,
                "max": 260,
                "step": 5
              }
            }
          },
          {
            "type": "mistakes",
            "items": [
              "The premium is fixed at Rs 10 when you move the strike in the chart. In the market, a higher put strike costs more."
            ]
          }
        ],
        "background": "Like any insurance, you pay the premium and hope that you do not need the cover."
      },
      {
        "id": "w10-covered-call",
        "conceptIds": [
          "c.covered-call",
          "c.ex-covered-call-payoff"
        ],
        "heading": "A covered call trades the upside for income",
        "takeaway": "A covered call is owned shares plus a short call. You earn the premium, but you give up every rupee above the strike.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A patient investor who expects a flat month earns premium income while waiting, like a landlord who rents out a flat."
          },
          {
            "type": "list",
            "label": "How it works",
            "items": [
              "Own the shares. Sell a call with a strike above the current price. The shares cover the delivery.",
              "Below the strike, the call expires and you keep the premium, a small cushion.",
              "Above the strike, you must sell at the strike. The call buyer gets every rupee above it.",
              "Shares plus a short call look like a short put."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Covered call payoff at expiry",
                "latex": "\\Pi_{\\text{covered call}} = (S_T - S_0) - \\max(S_T - K,\\ 0) + c"
              },
              {
                "label": "Covered call maximum gain",
                "latex": "\\Pi_{\\max} = K - S_0 + c"
              }
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Covered call maximum loss (share at zero)",
                "latex": "\\text{Max loss} = S_0 - c",
                "where": [
                  "\\(S_0\\): price paid for the shares",
                  "\\(c\\): call premium received"
                ]
              }
            ]
          },
          {
            "type": "example",
            "title": "Shares bought at Rs 255, with a 270 call sold at Rs 8",
            "given": "1000 Zomato shares bought at Rs 255. Sell one 270 call for Rs 8 (Rs 8,000).",
            "steps": [
              "Expiry Rs 230: shares -25, keep +8. Total -17 a share (-Rs 17,000).",
              "Expiry Rs 255: 0 + 8 = +8 (+Rs 8,000).",
              "Expiry Rs 270: +15 + 8 = +23 (+Rs 23,000).",
              "Expiry Rs 300: +45, short call -30 + 8 = -22. Total +23. Expiry Rs 350: +95 - 72 = +23."
            ],
            "result": "Maximum gain = 270 - 255 + 8 = Rs 23 a share (Rs 23,000), at any price of Rs 270 or more. Break-even = 255 - 8 = Rs 247."
          },
          {
            "type": "visual",
            "widget": "optionPayoff",
            "title": "The covered call trades every rupee above Rs 270 for Rs 8 of income",
            "caption": "Shares bought at Rs 255 plus a 270 call sold at Rs 8. The dashed grey lines are the shares alone and the short call. Profit per share at expiry.",
            "conceptIds": [
              "c.covered-call",
              "c.ex-covered-call-payoff",
              "c.synthetic-position"
            ],
            "alt": "The covered call line sits Rs 8 above the shares-alone line up to Rs 270, crosses zero at Rs 247, then stays flat at +23. Dashed lines show the shares alone and the short call.",
            "params": {
              "legs": [
                {
                  "type": "stock",
                  "side": "long",
                  "K": 255
                },
                {
                  "type": "call",
                  "side": "short",
                  "K": 270,
                  "premium": 8
                }
              ],
              "range": [
                200,
                350
              ],
              "showLegs": true
            }
          },
          {
            "type": "mistakes",
            "items": [
              "The break-even price of Rs 247 is derived here. The video does not state it. The maximum loss is also Rs 247 a share (255 - 8), only if the share falls to zero.",
              "Protective put and covered call are two sides of one idea. The put pays a premium for a floor. The covered call collects a premium and accepts a ceiling.",
              "Even at Rs 400, the investor must sell at Rs 270."
            ]
          }
        ]
      },
      {
        "id": "w10-straddle",
        "conceptIds": [
          "c.straddle",
          "c.volatility",
          "c.ex-straddle-zomato"
        ],
        "heading": "A long straddle bets on the size of a move",
        "takeaway": "A long straddle buys a call and a put at one strike. A big move either way wins. The most it loses is both premiums.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Before results or a budget, you can be sure of a big move but not of its direction. <b>Volatility</b> here is the size of the price move, whatever its direction. A <b>long straddle</b> buys an ATM call and an ATM put at one strike and expiry."
          },
          {
            "type": "list",
            "label": "Key numbers",
            "items": [
              "Maximum loss: both premiums, if the price ends exactly at the strike.",
              "Break-evens: the strike ± the total premium.",
              "For a whole-market move, use index options such as Nifty options."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Long straddle payoff at expiry",
                "latex": "\\begin{aligned} \\Pi_{\\text{straddle}} = {} & \\max(S_T - K,\\ 0) \\: + \\\\ & \\max(K - S_T,\\ 0) - (c + p) \\end{aligned}"
              },
              {
                "label": "Straddle break-evens",
                "latex": "BE = K \\pm (c + p)"
              }
            ]
          },
          {
            "type": "example",
            "title": "Zomato straddle before results",
            "given": "Zomato at Rs 260. Buy the 260 call at Rs 12 and the 260 put at Rs 11. Lot 1000.",
            "steps": [
              "Total premium = 12 + 11 = Rs 23 a share (Rs 23,000). This is the maximum loss, at exactly Rs 260.",
              "Expiry Rs 210: put 50 - 23 = +27 (+Rs 27,000).",
              "Break-evens: 260 - 23 = Rs 237 and 260 + 23 = Rs 283.",
              "Expiry Rs 320: call 60 - 23 = +37 (+Rs 37,000)."
            ],
            "result": "Profit if Zomato ends below Rs 237 or above Rs 283."
          },
          {
            "type": "visual",
            "widget": "optionPayoff",
            "title": "The straddle loses at most Rs 23 and wins on a big move either way",
            "caption": "Long 260 call at Rs 12 plus long 260 put at Rs 11. Dashed grey lines are the two legs.",
            "conceptIds": [
              "c.straddle",
              "c.ex-straddle-zomato",
              "c.volatility"
            ],
            "alt": "V-shaped payoff with its lowest point, a loss of Rs 23 a share, at the strike of Rs 260. It crosses zero at Rs 237 and Rs 283 and rises on both sides.",
            "params": {
              "legs": [
                {
                  "type": "call",
                  "side": "long",
                  "K": 260,
                  "premium": 12
                },
                {
                  "type": "put",
                  "side": "long",
                  "K": 260,
                  "premium": 11
                }
              ],
              "range": [
                190,
                330
              ],
              "showLegs": true
            }
          },
          {
            "type": "mistakes",
            "items": [
              "A calm market is the straddle's enemy. If the news is already in the price, both options can expire with no value."
            ]
          }
        ],
        "background": "Practice question: a straddle with a total premium of 400 index points breaks even 400 points below and 400 points above the strike. Week 13 shows volatility crush: after the event, option premiums can collapse and hurt a straddle."
      },
      {
        "id": "w10-strangle",
        "conceptIds": [
          "c.strangle",
          "c.ex-strangle-zomato"
        ],
        "heading": "A long strangle costs less but needs a bigger move",
        "takeaway": "A long strangle buys an out-of-the-money call and put at different strikes. It costs less than a straddle, but the price must move further.",
        "blocks": [
          {
            "type": "compare",
            "label": "Straddle and strangle",
            "headers": [
              "",
              "Long straddle",
              "Long strangle"
            ],
            "rows": [
              [
                "Options",
                "Call and put, same ATM strike",
                "OTM call and OTM put, different strikes"
              ],
              [
                "Cost (Zomato example)",
                "Rs 23 a share",
                "Rs 11 a share"
              ],
              [
                "Payoff shape",
                "Sharp V",
                "Flat-bottom valley"
              ],
              [
                "Break-evens",
                "Rs 237 and Rs 283",
                "Rs 229 and Rs 291"
              ],
              [
                "Best for",
                "A quick response to a meaningful move",
                "A large move at a lower cost"
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Two ATM options are expensive. OTM options cost less, but the price must move further before the strangle pays. Buy a call above the spot price and a put below it."
          },
          {
            "type": "list",
            "label": "Key numbers",
            "items": [
              "Maximum loss: both premiums, anywhere between the strikes.",
              "Lower break-even = put strike - total premium. Upper break-even = call strike + total premium."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Long strangle payoff at expiry",
                "latex": "\\begin{aligned} \\Pi_{\\text{strangle}} = {} & \\max(S_T - K_c,\\ 0) \\: + \\\\ & \\max(K_p - S_T,\\ 0) - (c + p) \\end{aligned}"
              },
              {
                "label": "Strangle lower break-even",
                "latex": "BE_{\\text{low}} = K_p - (c + p)"
              },
              {
                "label": "Strangle upper break-even",
                "latex": "BE_{\\text{high}} = K_c + (c + p)"
              }
            ]
          },
          {
            "type": "example",
            "title": "Zomato strangle",
            "given": "Zomato at Rs 260. Buy the 280 call at Rs 6 and the 240 put at Rs 5. Lot 1000.",
            "steps": [
              "Total premium = 6 + 5 = Rs 11 a share (Rs 11,000), less than half the straddle's cost.",
              "Maximum loss = Rs 11,000, anywhere from Rs 240 to Rs 280.",
              "Lower break-even = 240 - 11 = Rs 229.",
              "Upper break-even = 280 + 11 = Rs 291."
            ],
            "result": "Profit if Zomato ends below Rs 229 or above Rs 291."
          },
          {
            "type": "visual",
            "widget": "optionPayoff",
            "title": "The strangle costs Rs 11, but the price must pass Rs 229 or Rs 291 to profit",
            "caption": "Long 280 call at Rs 6 plus long 240 put at Rs 5. Dashed grey lines are the two legs.",
            "conceptIds": [
              "c.strangle",
              "c.ex-strangle-zomato"
            ],
            "alt": "Payoff with a flat bottom at a loss of Rs 11 a share between Rs 240 and Rs 280. It crosses zero at Rs 229 and Rs 291 and rises on both sides.",
            "params": {
              "legs": [
                {
                  "type": "call",
                  "side": "long",
                  "K": 280,
                  "premium": 6
                },
                {
                  "type": "put",
                  "side": "long",
                  "K": 240,
                  "premium": 5
                }
              ],
              "range": [
                190,
                330
              ],
              "showLegs": true
            }
          },
          {
            "type": "mistakes",
            "items": [
              "Both strategies care how far the market moves, not which way."
            ]
          }
        ]
      }
    ]
  },
  "quick": {
    "keyIdeas": [
      "A <b>futures contract</b> is a binding promise to buy or sell at one locked price on a future date, with no premium. A <b>forward contract</b> is the private, over-the-counter version.",
      "Forwards carry <b>counterparty risk</b> and are hard to pass on. The exchange standardises the contract and guarantees both sides.",
      "<b>Long and short positions</b>: long promises to buy and gains on a rise. The payoffs of <b>long futures</b> and short futures are straight mirror lines through the locked price.",
      "<b>Theoretical futures price</b> = spot grown at the risk-free rate (cost of carry). <b>Basis</b> = spot - futures, usually negative. Basis convergence: the basis is zero at expiry.",
      "<b>Initial margin</b> is a refundable deposit. <b>Mark-to-market</b> settles each evening. Below the maintenance margin comes a margin call. Leverage = contract value / margin.",
      "<b>Hedging</b> uses a position that gains when your exposure loses. <b>Index futures</b> (cash settled) hedge a whole portfolio. Beta-adjusted hedge ratio: contracts = beta × portfolio value / contract value.",
      "<b>Futures versus options</b>: a free price lock against paid insurance that keeps the upside. <b>Moneyness</b>: in, at, or out of the money from spot against strike.",
      "<b>Financial engineering</b>: shares + options build new payoffs. A protective put looks like a long call. A <b>covered call</b> (shares + short call) caps the gain. A long straddle (same ATM strike) and a long strangle (two OTM strikes) bet on the size of a move."
    ],
    "formulas": [
      {
        "label": "Theoretical futures price",
        "latex": "F_0 = S_0\\left(1 + r\\,\\frac{m}{12}\\right)"
      },
      {
        "label": "Basis",
        "latex": "b_t = S_t - F_t"
      },
      {
        "label": "Futures payoff",
        "latex": "\\Pi_{\\text{long}} = S_T - F_0, \\qquad \\Pi_{\\text{short}} = F_0 - S_T"
      },
      {
        "label": "Leverage",
        "latex": "\\text{Leverage} = \\frac{F_0 \\times \\text{lot size}}{\\text{Initial margin}}"
      },
      {
        "label": "Beta-adjusted hedge ratio",
        "latex": "N = \\frac{\\beta_P \\times V_P}{\\text{Index level} \\times \\text{Lot size}}"
      },
      {
        "label": "Covered call maximum gain",
        "latex": "\\Pi_{\\max} = K - S_0 + c"
      },
      {
        "label": "Straddle break-evens",
        "latex": "K \\pm (c + p)"
      },
      {
        "label": "Strangle break-evens",
        "latex": "K_p - (c+p),\\ K_c + (c+p)"
      }
    ],
    "traps": [
      "Margin is a refundable deposit, not the price and not a fee. Both sides post it.",
      "Futures break-even is the locked price. Do not add a premium.",
      "A futures hedge removes the upside too. There is no free protection.",
      "Hedge beta × portfolio value. Ignoring a beta of 1.2 leaves about one-sixth unhedged.",
      "Basis here is spot minus futures. The lesson page uses futures minus spot."
    ],
    "recall": [
      {
        "q": "Long Zomato futures at Rs 262, lot 1000, initial margin Rs 40,000, maintenance Rs 30,000. Closes: 267, 255, 250. When is the margin call?",
        "a": "Day 3: the balance falls from Rs 33,000 to Rs 28,000, below Rs 30,000."
      },
      {
        "q": "Spot Rs 250, risk-free rate 6%, expiry in 1 month. Give the futures price and the basis.",
        "a": "250 × 1.005 = Rs 251.25. Basis = -Rs 1.25."
      },
      {
        "q": "Rs 5 crore portfolio, beta 1.2, Nifty 24,000, lot 25. How many contracts hedge it?",
        "a": "6 crore / 6 lakh = 100 contracts, short."
      },
      {
        "q": "A 260 call costs Rs 12 and a 260 put Rs 11. Give the straddle's break-evens and maximum loss.",
        "a": "Rs 237 and Rs 283. Maximum loss Rs 23 a share, at Rs 260."
      },
      {
        "q": "Why does an option payoff bend while a futures payoff stays straight?",
        "a": "The option buyer can walk away. Futures traders are bound by the promise."
      }
    ]
  },
  "chains": [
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
