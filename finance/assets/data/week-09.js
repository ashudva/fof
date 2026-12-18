// Week 9 notes, schema v2. Source: _work/v2-spec/week-09.mjs. Built by scripts/finance-v2-convert.mjs from _work/v1/week-09.js. Edit the spec, not this file.
window.FIN_NOTES = window.FIN_NOTES || { weeks: {} };
window.FIN_NOTES.weeks["week-09"] = {
  "week": 9,
  "title": "Derivatives Pricing, Strategies and Risk Management (Part 1)",
  "module": "Derivatives",
  "overview": "How can you protect a share, or bet on it, without buying or selling it today? This week builds the option from the ground up: the right to buy (call) or sell (put). It shows what the premium pays for, how to split it into intrinsic value and time value, and how to read a payoff diagram.",
  "bigIdeas": [
    {
      "text": "An option is a right that you can walk away from, so the buyer's loss stops at the premium. The seller carries the obligation.",
      "sections": [
        "w09-option",
        "w09-long-call",
        "w09-short-call",
        "w09-put",
        "w09-short-put"
      ]
    },
    {
      "text": "An option premium has two parts: intrinsic value, what exercise gives now, and time value, the price of uncertainty. Time value falls to zero at expiry.",
      "sections": [
        "w09-premium",
        "w09-intrinsic-time"
      ]
    },
    {
      "text": "A payoff diagram is flat at the premium loss, bends at the strike, and crosses zero at the break-even point. The seller's line is the buyer's line flipped.",
      "sections": [
        "w09-payoff",
        "w09-long-call",
        "w09-short-put"
      ]
    },
    {
      "text": "A protective put is insurance for shares that you own: it sets a floor under losses and keeps the upside.",
      "sections": [
        "w09-protective-put",
        "w09-put"
      ]
    }
  ],
  "storyline": [
    {
      "section": "w09-derivative",
      "text": "A derivative gets its value from an underlying asset and gives protection or a position without cash. The simplest derivative is the option."
    },
    {
      "section": "w09-option",
      "text": "An option is a right, not a duty, so the buyer's loss stops at the premium. The first option to study is the call, and its contract fixes the strike, the expiry date, and the lot size."
    },
    {
      "section": "w09-long-call",
      "text": "The call buyer gains above the strike and loses only the premium. A buyer needs a seller, and the seller asks for a price."
    },
    {
      "section": "w09-premium",
      "text": "The premium is that price. It falls as the call strike rises. To see what the premium pays for, we split it in two."
    },
    {
      "section": "w09-intrinsic-time",
      "text": "Premium is intrinsic value plus time value. At expiry only intrinsic value is left, so a payoff diagram can ignore time value."
    },
    {
      "section": "w09-payoff",
      "text": "The payoff diagram shows the loss floor, the kink, and the break-even point. The same method draws the put."
    },
    {
      "section": "w09-put",
      "text": "The put pays when the price falls. An owner of shares can use it as cover."
    },
    {
      "section": "w09-protective-put",
      "text": "Shares plus a put give a floor under losses with the upside kept. This is the main use of options for an investor."
    }
  ],
  "detailed": {
    "sections": [
      {
        "id": "w09-derivative",
        "conceptIds": [
          "c.derivative",
          "c.underlying-asset",
          "c.ex-priya-house-option",
          "c.ex-zomato-bullish-no-cash"
        ],
        "heading": "A derivative gets its value from another asset",
        "takeaway": "A derivative is a contract whose value comes from an underlying asset. It has no value of its own.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A <b>derivative</b> works like insurance. Car insurance cannot exist without a car. The car is the <b>underlying asset</b>. Here it is a share or an index such as the Nifty 50 or the Sensex. A share or a bond pays cash flows that you can discount (weeks 6 and 7). A derivative pays none."
          },
          {
            "type": "list",
            "label": "Two uses",
            "items": [
              "Protect yourself from a bad future price.",
              "Take a position before you have the cash. In April 2025 Zomato trades near Rs 210. You expect a rise of 35% to 40% and want 1000 shares, but you lack the cash.",
              "This course studies two derivatives: options (this week) and futures (week 10)."
            ]
          },
          {
            "type": "example",
            "title": "Priya's house option",
            "given": "House price Rs 85 lakh. Priya pays a broker Rs 2 lakh for the right to buy the house at Rs 85 lakh in 6 months.",
            "steps": [
              "Market at Rs 1 crore: she exercises, buys at Rs 85 lakh, and gains Rs 15 lakh. Net of the premium, she gains Rs 13 lakh.",
              "Market at Rs 65 lakh: she walks away and loses the Rs 2 lakh premium.",
              "She then buys the same house in the open market at Rs 65 lakh."
            ],
            "result": "The Rs 2 lakh bought flexibility. In derivatives language, it is the premium. A Rs 5 crore house would need a much higher premium."
          },
          {
            "type": "compare",
            "label": "Fire insurance and a Zomato option",
            "headers": [
              "Term",
              "Fire insurance check",
              "Stock market"
            ],
            "rows": [
              [
                "Underlying asset",
                "Furniture warehouse",
                "Zomato share"
              ],
              [
                "Derivative contract",
                "Fire insurance policy for 5 years",
                "Option on Zomato shares"
              ],
              [
                "Premium",
                "Rs 50 lakh",
                "Price of the option"
              ]
            ]
          },
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "Every derivative hangs from an underlying asset, and options split into calls and puts",
            "caption": "The option branch of the family tree. Futures, the other derivative in this course, is the Week 10 branch.",
            "conceptIds": [
              "c.derivative",
              "c.underlying-asset",
              "c.option",
              "c.call-option",
              "c.put-option"
            ],
            "alt": "Diagram. The underlying asset gives value to a derivative. One type of derivative is an option, which is a right bought for a premium. An option is either a call, the right to buy, or a put, the right to sell.",
            "code": "flowchart TD\n  U[\"Underlying asset<br/>share or index\"]:::ctx --> D[\"Derivative\"]:::deriv\n  D --> O[\"Option<br/>a right, for a premium\"]:::deriv\n  O --> C[\"Call<br/>right to buy\"]:::deriv\n  O --> P[\"Put<br/>right to sell\"]:::deriv"
          },
          {
            "type": "mistakes",
            "items": [
              "The video says that Priya buys at about a 25% discount. The fall from Rs 85 lakh to Rs 65 lakh is 20 / 85 = 23.5%.",
              "Zomato is now called Eternal Limited. The course uses both names for the same share."
            ]
          }
        ]
      },
      {
        "id": "w09-option",
        "conceptIds": [
          "c.option",
          "c.option-functions"
        ],
        "heading": "An option is a right that you can walk away from",
        "takeaway": "An option gives the buyer a right, not a duty, to buy or sell at a fixed price. The buyer's loss stops at the premium.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "The buyer has the right. The seller has the obligation and gets the <b>premium</b>, the price of the right. A right that you can drop caps your loss at what you paid. Thus an option works like insurance."
          },
          {
            "type": "list",
            "label": "Two functions of options",
            "items": [
              "<b>Protection:</b> caps the cost of a bad price move.",
              "<b>Speculation:</b> a bet on direction for a small, known cost."
            ]
          },
          {
            "type": "compare",
            "label": "Who uses each function in the course",
            "headers": [
              "Function",
              "Who in the course",
              "What the option does"
            ],
            "rows": [
              [
                "Protection",
                "Priya (house), Arman (house), Anjali's mother (shares)",
                "Caps the cost of a bad outcome"
              ],
              [
                "Speculation",
                "Rahul (expects a rise), Anjali (expects a fall)",
                "Gives a view on direction for a small, known cost"
              ]
            ]
          },
          {
            "type": "list",
            "label": "What the exchange fixes",
            "items": [
              "The strike price, the lot size, and the expiry date. Only the premium changes during the day."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The buyer has the right. The seller has the obligation. Never mix the two.",
              "The option premium is not the premium bond of weeks 7 and 8. The word is the same, the idea is not."
            ]
          }
        ]
      },
      {
        "id": "w09-call-contract",
        "conceptIds": [
          "c.call-option",
          "c.strike-price",
          "c.expiry-date",
          "c.lot-size",
          "c.contract-cycle"
        ],
        "heading": "A call contract fixes the strike, the expiry date, and the lot size",
        "takeaway": "A call option is the right to buy at the strike price. Each contract fixes the strike, the expiry date, and the lot size.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A <b>call option</b> gives the buyer the right to buy the underlying asset at a fixed price, on or before expiry. Hook: you call the shares towards you."
          },
          {
            "type": "list",
            "label": "What one contract states",
            "items": [
              "<b>Strike price:</b> the fixed price at which the buyer can buy (call) or sell (put). The live-class instructor calls it the pre-decided price.",
              "<b>Expiry date:</b> the date on which the right ends. Monthly stock options expire on the last Tuesday of the month, or on the business day before if that Tuesday is a holiday.",
              "<b>Lot size:</b> the fixed number of shares in one contract. One Zomato lot is 1000 shares. You trade whole lots only.",
              "<b>Contract cycle:</b> three monthly contracts trade at any time: near-month, next-month, and far-month."
            ]
          },
          {
            "type": "example",
            "title": "Rahul's Zomato call",
            "given": "Zomato spot Rs 260. Call strike Rs 270. Lot 1000 shares. Premium Rs 12 a share. Expiry: last Tuesday of the month.",
            "steps": [
              "Total premium = 12 × 1000 = Rs 12,000.",
              "This is his whole cash outflow today.",
              "It is also the most that he can lose."
            ],
            "result": "Rs 12,000 buys the upside of 1000 shares that cost Rs 2,60,000 to buy outright."
          },
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "Three monthly contracts trade at once, and a new far month starts at each expiry",
            "caption": "The contract cycle before and after the January expiry. The near-month contract has the most trading.",
            "conceptIds": [
              "c.contract-cycle",
              "c.expiry-date"
            ],
            "alt": "In January, contracts expiring in January (near), February (next) and March (far) trade. After the January expiry, February becomes near, March becomes next, and a new April contract starts as far.",
            "code": "flowchart TD\n  A[\"Trading in January<br/>Near: Jan<br/>Next: Feb<br/>Far: Mar\"]:::ctx -->|\"January contract expires\"| B[\"Trading in February<br/>Near: Feb<br/>Next: Mar<br/>Far: Apr, new\"]:::deriv"
          },
          {
            "type": "mistakes",
            "items": [
              "Movie-ticket test: a ticket for one Saturday is worthless on Sunday. An option is worthless after its expiry date.",
              "One contract states one strike. The exchange lists many strikes, and each strike is a separate contract with its own premium.",
              "Lot sizes change over time. Learn the idea, not the number."
            ]
          }
        ],
        "background": "Rahul expects Zomato to rise after its results, but he does not have Rs 2,60,000 for 1000 shares. A call gives him the upside for a small, known cost."
      },
      {
        "id": "w09-long-call",
        "conceptIds": [
          "c.long-call",
          "c.exercise",
          "c.ex-rahul-long-call"
        ],
        "heading": "A long call gains above the strike and loses only the premium",
        "takeaway": "A long call buyer exercises only if the share ends above the strike. The most that the buyer can lose is the premium.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A <b>long call</b> is the purchase of a call option. To <b>exercise</b> is to use the right: you buy at the strike price."
          },
          {
            "type": "steps",
            "label": "At expiry",
            "items": [
              "If the share price is above the strike, exercise.",
              "If it is at or below the strike, let the option expire with no value.",
              "Profit per share = gain from exercise - premium."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Long call payoff at expiry",
                "latex": "\\Pi_{\\text{long call}} = \\max(S_T - K,\\ 0) - c",
                "where": [
                  "\\(S_T\\): share price at expiry",
                  "\\(K\\): strike price",
                  "\\(c\\): call premium paid"
                ]
              }
            ]
          },
          {
            "type": "example",
            "title": "Rahul at expiry",
            "given": "Strike Rs 270, premium Rs 12 a share, lot 1000.",
            "steps": [
              "Results are strong. Zomato ends at Rs 320. Gain from exercise = 320 - 270 = Rs 50 a share.",
              "Net = 50 - 12 = Rs 38 a share. Total = 38 × 1000 = Rs 38,000.",
              "Results disappoint. Zomato ends at Rs 230. Buying at Rs 270 makes no sense, so he lets the option expire.",
              "Loss = the premium = Rs 12,000."
            ],
            "result": "Rs 38,000 profit on Rs 12,000 at risk if Zomato rises. A loss of Rs 12,000, not Rs 30,000, if it falls."
          },
          {
            "type": "compare",
            "label": "Long call against 1000 shares",
            "headers": [
              "Outcome",
              "Long call (Rs)",
              "1000 shares bought at Rs 260 (Rs)"
            ],
            "rows": [
              [
                "Cash needed today",
                "12,000",
                "2,60,000"
              ],
              [
                "Zomato ends at Rs 320",
                "+38,000",
                "+60,000"
              ],
              [
                "Zomato ends at Rs 230",
                "-12,000",
                "-30,000"
              ],
              [
                "Zomato ends at Rs 500",
                "+2,18,000",
                "+2,40,000"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "A share price above the strike is not yet a profit. The buyer must first earn back the premium.",
              "The premium changes every day with the share price. If Zomato rises during the month, the call premium rises too."
            ]
          }
        ],
        "background": "Exercise is like your right to vote: you can use it, but nobody forces you."
      },
      {
        "id": "w09-short-call",
        "conceptIds": [
          "c.short-call"
        ],
        "heading": "The call seller keeps the premium but can lose without limit",
        "takeaway": "A short call seller gets the premium and must sell at the strike if the buyer exercises. The loss has no cap.",
        "blocks": [
          {
            "type": "compare",
            "label": "Long call and short call",
            "headers": [
              "",
              "Long call (buyer)",
              "Short call (seller)"
            ],
            "rows": [
              [
                "Premium",
                "Pays it",
                "Gets it"
              ],
              [
                "Expects the price to",
                "Rise",
                "Fall, or stay at or below the strike"
              ],
              [
                "Maximum gain",
                "No cap",
                "The premium"
              ],
              [
                "Maximum loss",
                "The premium",
                "No cap"
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Someone must take the other side of Rahul's right. The premium pays the seller for carrying that obligation. A <b>short call</b> is the sale of a call option. Once the price passes strike plus premium, the seller's loss grows as the price rises."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Short call payoff at expiry",
                "latex": "\\Pi_{\\text{short call}} = c - \\max(S_T - K,\\ 0)"
              }
            ]
          },
          {
            "type": "visual",
            "widget": "optionPayoff",
            "title": "The call seller keeps at most Rs 12 a share but can lose without limit",
            "caption": "Short call, strike Rs 270, premium Rs 12. The seller's line is the long call line in the payoff section, flipped across zero.",
            "conceptIds": [
              "c.short-call",
              "c.zero-sum-game"
            ],
            "alt": "Payoff of a short call. Flat at a profit of Rs 12 a share up to the strike of Rs 270, then falling. It crosses zero at Rs 282 and keeps falling as the price rises.",
            "params": {
              "legs": [
                {
                  "type": "call",
                  "side": "short",
                  "K": 270,
                  "premium": 12
                }
              ],
              "range": [
                220,
                340
              ]
            }
          },
          {
            "type": "mistakes",
            "items": [
              "The seller's break-even point is the same as the buyer's. Break-even is the expiry price where net profit is zero: 270 + 12 = Rs 282.",
              "The seller carries the larger risk. The buyer's worst case is known on day one."
            ]
          }
        ]
      },
      {
        "id": "w09-premium",
        "conceptIds": [
          "c.option-premium",
          "c.spot-price",
          "c.option-chain",
          "c.strike-premium-relationship",
          "c.premium-determinants"
        ],
        "heading": "The premium is the seller's price, and a higher strike makes a call cheaper",
        "takeaway": "The option premium is the price that the buyer pays the seller for the right. A call with a higher strike costs less.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "No one takes the seller's obligation for free. The premium is the pay that the seller asks. Demand and supply set it, like a share price."
          },
          {
            "type": "list",
            "label": "Terms",
            "items": [
              "<b>Spot price:</b> the current market price of the underlying asset. It changes all day.",
              "<b>Option chain:</b> the exchange list of every contract on one underlying asset, with each strike and its last traded price (LTP).",
              "<b>Drivers of the premium:</b> the spot price, the strike price, and market volatility, that is, how widely the price swings.",
              "A put works the other way. Its premium rises as the strike rises."
            ]
          },
          {
            "type": "example",
            "title": "Why a low strike means a high call premium",
            "given": "Spot Rs 255. You are the seller. The buyer asks you to sell 1000 shares in a month at Rs 200, 230, 260, 290, or 320.",
            "steps": [
              "At Rs 200 you give away Rs 55 a share on day one. You demand a large premium.",
              "At Rs 230 you give away Rs 25 a share. Still risky.",
              "At Rs 260, 290, and 320 you give away nothing today. But Rs 260 needs a rise of only Rs 5 to be exercised.",
              "The chance of exercise falls as the strike rises, so the premium falls."
            ],
            "result": "Call: low strike, high premium. Put: the reverse, because a high put strike gives the buyer more."
          },
          {
            "type": "visual",
            "widget": "line",
            "title": "Call premiums fall and put premiums rise as the strike moves up",
            "caption": "Zomato July option chain at 10 am on 14 July 2026, spot Rs 255. Last traded price for each of the 11 strikes.",
            "conceptIds": [
              "c.option-chain",
              "c.strike-premium-relationship",
              "c.option-premium"
            ],
            "alt": "Two lines across strikes from Rs 230 to Rs 280. The call premium falls from Rs 27.10 to Rs 1.25. The put premium rises from Rs 1.10 to Rs 27.00. They cross near the spot price of Rs 255.",
            "params": {
              "x": [
                230,
                235,
                240,
                245,
                250,
                255,
                260,
                265,
                270,
                275,
                280
              ],
              "series": [
                {
                  "label": "Call",
                  "values": [
                    27.1,
                    22.85,
                    18.7,
                    14.95,
                    11.4,
                    8.35,
                    5.95,
                    4.1,
                    2.75,
                    1.85,
                    1.25
                  ],
                  "role": "derivative"
                },
                {
                  "label": "Put",
                  "values": [
                    1.1,
                    1.6,
                    2.3,
                    3.6,
                    5.4,
                    8.1,
                    11.2,
                    14.6,
                    18.4,
                    22.6,
                    27
                  ],
                  "role": "context"
                }
              ],
              "xLabel": "Strike price (Rs)",
              "yLabel": "Last traded price (Rs per share)",
              "yFormat": "num",
              "digits": 2,
              "zero": true
            }
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "The current spot price matters, not the price at which you bought the share. The purchase price is sunk."
            ]
          }
        ],
        "background": "Week 13 shows the Black-Scholes model, which gives a fair value from a formula. In the market, demand and supply set the premium."
      },
      {
        "id": "w09-intrinsic-time",
        "conceptIds": [
          "c.intrinsic-value",
          "c.option-time-value",
          "c.ex-call-premium-decomposition",
          "c.ex-put-premium-decomposition"
        ],
        "heading": "Premium = intrinsic value + time value",
        "takeaway": "Premium is intrinsic value, what exercise gives now, plus time value, the price of uncertainty. Time value falls to zero at expiry.",
        "blocks": [
          {
            "type": "formula",
            "items": [
              {
                "label": "Premium decomposition",
                "latex": "\\text{Premium} = \\text{Intrinsic value} + \\text{Time value}"
              },
              {
                "label": "Intrinsic value: call",
                "latex": "\\text{IV}_{\\text{call}} = \\max(S - K,\\ 0)"
              },
              {
                "label": "Intrinsic value: put",
                "latex": "\\text{IV}_{\\text{put}} = \\max(K - S,\\ 0)"
              },
              {
                "label": "Time value",
                "latex": "\\text{TV} = \\text{Premium} - \\text{IV}"
              }
            ]
          },
          {
            "type": "list",
            "label": "How to split a premium",
            "items": [
              "<b>Intrinsic value</b> is what the buyer would get by exercising now. It is never negative.",
              "<b>Time value of an option</b> is the rest of the premium. It pays the seller for the uncertainty until expiry.",
              "An option with zero intrinsic value still has a price, because the share can move past the strike before expiry.",
              "More time gives more chance of a move. Compare 80 days with 5 days left: the seller worries more with 80, so the premium is higher."
            ]
          },
          {
            "type": "example",
            "title": "Split two call premiums and two put premiums",
            "given": "Spot Rs 255. From the chain: 270 call Rs 2.75, 240 call Rs 18.70, 240 put Rs 2.30, 270 put Rs 18.40.",
            "steps": [
              "270 call: IV = max(255 - 270, 0) = 0. TV = Rs 2.75.",
              "240 call: IV = 255 - 240 = Rs 15. TV = 18.70 - 15 = Rs 3.70.",
              "240 put: IV = max(240 - 255, 0) = 0. TV = Rs 2.30.",
              "270 put: IV = 270 - 255 = Rs 15. TV = 18.40 - 15 = Rs 3.40."
            ],
            "result": "At strike 255 and above, the whole call premium is time value. At strike 255 and below, the whole put premium is time value."
          },
          {
            "type": "compare",
            "label": "Time value of all 11 contracts, spot Rs 255",
            "headers": [
              "Strike (Rs)",
              "Call LTP",
              "Call IV",
              "Call TV",
              "Put LTP",
              "Put IV",
              "Put TV"
            ],
            "rows": [
              [
                "230",
                "27.10",
                "25",
                "2.10",
                "1.10",
                "0",
                "1.10"
              ],
              [
                "235",
                "22.85",
                "20",
                "2.85",
                "1.60",
                "0",
                "1.60"
              ],
              [
                "240",
                "18.70",
                "15",
                "3.70",
                "2.30",
                "0",
                "2.30"
              ],
              [
                "245",
                "14.95",
                "10",
                "4.95",
                "3.60",
                "0",
                "3.60"
              ],
              [
                "250",
                "11.40",
                "5",
                "6.40",
                "5.40",
                "0",
                "5.40"
              ],
              [
                "255",
                "8.35",
                "0",
                "8.35",
                "8.10",
                "0",
                "8.10"
              ],
              [
                "260",
                "5.95",
                "0",
                "5.95",
                "11.20",
                "5",
                "6.20"
              ],
              [
                "265",
                "4.10",
                "0",
                "4.10",
                "14.60",
                "10",
                "4.60"
              ],
              [
                "270",
                "2.75",
                "0",
                "2.75",
                "18.40",
                "15",
                "3.40"
              ],
              [
                "275",
                "1.85",
                "0",
                "1.85",
                "22.60",
                "20",
                "2.60"
              ],
              [
                "280",
                "1.25",
                "0",
                "1.25",
                "27.00",
                "25",
                "2.00"
              ]
            ]
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "Time value peaks at the strike nearest the spot price",
            "caption": "Time value of each Zomato call (premium minus intrinsic value), spot Rs 255. The put time values in the table peak at the same strike.",
            "conceptIds": [
              "c.option-time-value",
              "c.intrinsic-value",
              "c.ex-call-premium-decomposition"
            ],
            "alt": "Bar chart of call time value by strike. It rises from Rs 2.10 at strike 230 to a peak of Rs 8.35 at strike 255, then falls to Rs 1.25 at strike 280.",
            "params": {
              "categories": [
                "230",
                "235",
                "240",
                "245",
                "250",
                "255",
                "260",
                "265",
                "270",
                "275",
                "280"
              ],
              "values": [
                2.1,
                2.85,
                3.7,
                4.95,
                6.4,
                8.35,
                5.95,
                4.1,
                2.75,
                1.85,
                1.25
              ],
              "highlight": "255",
              "role": "derivative",
              "format": "num",
              "digits": 2,
              "horizontal": false,
              "xLabel": "Strike price (Rs)",
              "yLabel": "Call time value (Rs per share)"
            }
          },
          {
            "type": "list",
            "label": "Exam tip (week 11 live class)",
            "items": [
              "Exam questions give the time value as data."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The transcript reads the 240 put premium as \"Rs 2 and Rs 30\". It means Rs 2.30.",
              "Time value of an option is not the time value of money from week 7. It is the price of uncertainty until expiry."
            ]
          }
        ],
        "background": "The table answers the video's exercise: the time value of all 11 put contracts. Week 10 names the strike nearest the spot price at the money. Its premium is all time value."
      },
      {
        "id": "w09-closing",
        "conceptIds": [
          "c.closing-option-position"
        ],
        "heading": "You can close an option by selling it before expiry",
        "takeaway": "Sell the option before expiry to close the position. The gain is the sell premium minus the buy premium, times the lot size.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Priya could not easily sell her house agreement. The exchange standardises each option, so Rahul can sell his at any time. Many option trades in India close this way, with no shares delivered."
          },
          {
            "type": "steps",
            "label": "To close",
            "items": [
              "Buy the option at a low premium.",
              "Sell it later at a higher premium."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Gain from closing",
                "latex": "\\text{Gain} = (\\text{sell premium} - \\text{buy premium}) \\times \\text{lot size}"
              }
            ]
          },
          {
            "type": "example",
            "title": "Rahul and Anjali sell before expiry",
            "given": "Zomato spot Rs 255. Lot 1000 shares.",
            "steps": [
              "Rahul buys the 270 call at Rs 2.75 (Rs 2,750 a lot). In a week Zomato rises to Rs 300, and the premium rises to about Rs 35.",
              "Rahul's gain = (35 - 2.75) × 1000 = Rs 32,250.",
              "Anjali buys the 240 put at Rs 2.30 (Rs 2,300 a lot). In a week Zomato falls to Rs 220, and the premium rises to about Rs 24.",
              "Anjali's gain = (24 - 2.30) × 1000 = Rs 21,700."
            ],
            "result": "Both gain without buying or selling one share. This is speculation with options."
          },
          {
            "type": "mistakes",
            "items": [
              "Rahul's gain is more than 11 times his Rs 2,750 outlay. A move the other way can take a small premium to zero just as fast."
            ]
          }
        ],
        "background": "At Rs 300 the 270 call has intrinsic value Rs 30. A premium of Rs 35 thus holds Rs 5 of time value. The 240 put at Rs 220 has intrinsic value Rs 20 and time value about Rs 4."
      },
      {
        "id": "w09-payoff",
        "conceptIds": [
          "c.payoff-diagram",
          "c.break-even-point",
          "c.ex-long-call-payoff-table"
        ],
        "heading": "A payoff diagram shows the worst loss, the kink, and the break-even point",
        "takeaway": "A payoff diagram plots profit at expiry against the share price. A long call breaks even at the strike plus the premium.",
        "blocks": [
          {
            "type": "visual",
            "widget": "optionPayoff",
            "title": "Rahul's loss stops at Rs 12 a share, and profit starts only above Rs 282",
            "caption": "Long call, strike Rs 270. Move the premium to see the break-even point move with it: break-even = strike + premium.",
            "conceptIds": [
              "c.payoff-diagram",
              "c.long-call",
              "c.break-even-point"
            ],
            "alt": "Long call payoff. Flat at a loss of Rs 12 a share up to the strike of Rs 270, then rising. It crosses zero at the break-even of Rs 282 and keeps rising.",
            "params": {
              "legs": [
                {
                  "type": "call",
                  "side": "long",
                  "K": 270,
                  "premium": 12
                }
              ],
              "range": [
                220,
                340
              ],
              "control": {
                "leg": 0,
                "field": "premium",
                "label": "Premium paid",
                "min": 2,
                "max": 30,
                "step": 1
              }
            }
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "The <b>option payoff diagram</b> plots profit or loss at expiry (y) against the price at expiry (x). The <b>option break-even point</b> is the expiry price where net profit is zero."
          },
          {
            "type": "steps",
            "label": "Draw a long call",
            "items": [
              "Assume that today is the expiry date. Only intrinsic value and the premium count.",
              "Draw a flat line at minus the premium, up to the strike.",
              "At the strike the line bends upward. This bend is the kink.",
              "The line crosses zero at the break-even point and keeps rising."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Call break-even",
                "latex": "BE_{\\text{call}} = K + c"
              },
              {
                "label": "Put break-even",
                "latex": "BE_{\\text{put}} = K - p"
              }
            ]
          },
          {
            "type": "example",
            "title": "Rahul's break-even point",
            "given": "Strike Rs 270, premium Rs 12.",
            "steps": [
              "BE = 270 + 12 = Rs 282.",
              "At Rs 275, exercise gives Rs 5 a share, but the premium was Rs 12. Net loss = Rs 7.",
              "At Rs 290, exercise gives Rs 20. Net profit = Rs 8."
            ],
            "result": "Profit starts only above Rs 282, not above the Rs 270 strike."
          },
          {
            "type": "compare",
            "label": "Rahul's profit at each expiry price",
            "headers": [
              "Zomato at expiry (Rs)",
              "Intrinsic value",
              "Net per share",
              "Net per lot of 1000"
            ],
            "rows": [
              [
                "260",
                "0",
                "-12",
                "-12,000"
              ],
              [
                "270",
                "0",
                "-12",
                "-12,000"
              ],
              [
                "275",
                "5",
                "-7",
                "-7,000"
              ],
              [
                "280",
                "10",
                "-2",
                "-2,000"
              ],
              [
                "282",
                "12",
                "0",
                "0"
              ],
              [
                "290",
                "20",
                "+8",
                "+8,000"
              ],
              [
                "300",
                "30",
                "+18",
                "+18,000"
              ],
              [
                "310",
                "40",
                "+28",
                "+28,000"
              ],
              [
                "320",
                "50",
                "+38",
                "+38,000"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Read a call diagram from left to right. A put diagram reads the other way, as the next section shows."
            ]
          }
        ],
        "background": "Practice from the video: pick another strike from the chain and draw the long call and the short call. Check that they are mirror images."
      },
      {
        "id": "w09-put",
        "conceptIds": [
          "c.put-option",
          "c.long-put",
          "c.ex-arman-house-put",
          "c.ex-anjali-long-put",
          "c.ex-long-put-payoff-table"
        ],
        "heading": "A put pays when the price falls",
        "takeaway": "A put option is the right to sell at the strike price. A long put gains when the price falls and loses only the premium.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A <b>put option</b> is the right, not the duty, to sell at the strike price. A <b>long put</b> is the purchase of a put. Hook: you call things towards you and put things away. An owner can use it as cover (Arman's house). A trader can use it to gain from a fall without owning the shares (Anjali)."
          },
          {
            "type": "list",
            "label": "Long put at a glance",
            "items": [
              "Exercise only if the share price is below the strike at expiry.",
              "Maximum loss = the premium.",
              "Maximum gain = strike - premium, if the share falls to zero.",
              "Break-even = strike - premium."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Long put payoff at expiry",
                "latex": "\\Pi_{\\text{long put}} = \\max(K - S_T,\\ 0) - p",
                "where": [
                  "\\(p\\): put premium paid"
                ]
              },
              {
                "label": "Long put maximum gain (share at zero)",
                "latex": "\\Pi_{\\max} = K - p"
              }
            ]
          },
          {
            "type": "example",
            "title": "Anjali's long put on Zomato",
            "given": "Zomato spot Rs 260. Put strike Rs 250. Premium Rs 10 a share. Lot 1000. Total premium Rs 10,000.",
            "steps": [
              "Results disappoint. Zomato ends at Rs 210. Gain from exercise = 250 - 210 = Rs 40 a share.",
              "Net = 40 - 10 = Rs 30 a share, Rs 30,000 a lot.",
              "Results beat hopes. Zomato ends at Rs 290. Selling at Rs 250 makes no sense, so the put expires. Loss = Rs 10,000, not Rs 40,000.",
              "At Rs 245: exercise gives Rs 5, net loss Rs 5. At Rs 240: net zero (break-even).",
              "Zomato at zero: Anjali gains 250 - 10 = Rs 240 a share, Rs 2,40,000 a lot."
            ],
            "result": "Loss capped at Rs 10,000. Gain grows as Zomato falls, up to Rs 2,40,000."
          },
          {
            "type": "compare",
            "label": "Arman's house",
            "headers": [
              "Arman's house in 6 months",
              "Arman's choice",
              "Result"
            ],
            "rows": [
              [
                "Falls to Rs 65 lakh",
                "Exercise: sell at Rs 85 lakh",
                "Rs 2 lakh saved him a Rs 20 lakh loss"
              ],
              [
                "Rises to Rs 1.05 crore",
                "Walk away: sell in the open market",
                "Loses only the Rs 2 lakh premium"
              ]
            ]
          },
          {
            "type": "visual",
            "widget": "optionPayoff",
            "title": "Anjali's put gains as Zomato falls below Rs 240, and her loss stops at Rs 10",
            "caption": "Long put, strike Rs 250, premium Rs 10. Profit per share at expiry. Read the line from right to left.",
            "conceptIds": [
              "c.long-put",
              "c.payoff-diagram",
              "c.break-even-point"
            ],
            "alt": "Long put payoff. Flat at a loss of Rs 10 a share at Rs 250 and above. Below the strike it rises, crosses zero at Rs 240, and reaches Rs 60 at Rs 180.",
            "params": {
              "legs": [
                {
                  "type": "put",
                  "side": "long",
                  "K": 250,
                  "premium": 10
                }
              ],
              "range": [
                180,
                300
              ]
            }
          },
          {
            "type": "mistakes",
            "items": [
              "A price below the strike is not yet a profit. At Rs 245 Anjali still loses Rs 5 a share.",
              "A share price cannot fall below zero. Thus the put buyer's gain is large but limited, unlike the call buyer's gain.",
              "Read a put diagram from right to left."
            ]
          }
        ]
      },
      {
        "id": "w09-short-put",
        "conceptIds": [
          "c.short-put",
          "c.zero-sum-game",
          "c.cash-secured-put"
        ],
        "heading": "A put seller and a put buyer play a zero-sum game",
        "takeaway": "A short put seller gets the premium and must buy at the strike if the buyer exercises. Buyer and seller lines are mirror images.",
        "builds": {
          "id": "c.long-put",
          "text": "The short put takes the other side of the long put, so its line is the long put line flipped."
        },
        "blocks": [
          {
            "type": "compare",
            "label": "Long put and short put",
            "headers": [
              "Strike Rs 250, premium Rs 10",
              "Long put (buyer)",
              "Short put (seller)"
            ],
            "rows": [
              [
                "Premium",
                "Pays Rs 10",
                "Gets Rs 10"
              ],
              [
                "Maximum gain",
                "Rs 240 a share (share at zero)",
                "Rs 10 a share (at or above Rs 250)"
              ],
              [
                "Maximum loss",
                "Rs 10 a share",
                "Rs 240 a share (share at zero)"
              ],
              [
                "Break-even",
                "Rs 240",
                "Rs 240"
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "A <b>short put</b> is the sale of a put. The seller carries the larger risk in a falling market, and the premium pays for it. In a <b>zero-sum contract</b>, the buyer's profit equals the seller's loss at every price."
          },
          {
            "type": "list",
            "label": "Two kinds of seller",
            "items": [
              "A trader who expects a stable or rising price keeps the premium if the put expires.",
              "A <b>cash-secured put</b>: a long-term investor who wants the shares at a lower price sells a put at that strike."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Short put payoff at expiry",
                "latex": "\\Pi_{\\text{short put}} = p - \\max(K - S_T,\\ 0)"
              },
              {
                "label": "Short put maximum loss (share at zero)",
                "latex": "\\Pi_{\\min} = -(K - p)"
              },
              {
                "label": "Cash-secured put: effective purchase cost",
                "latex": "\\text{Effective cost} = K - p"
              }
            ]
          },
          {
            "type": "example",
            "title": "A cash-secured put on Zomato",
            "given": "Zomato at Rs 260. The investor would happily buy at Rs 250. She sells the 250 put for Rs 10 (Rs 10,000 a lot).",
            "steps": [
              "Zomato stays above Rs 250: the put expires. She keeps Rs 10,000 as income for waiting.",
              "Zomato falls and the put is exercised: she buys 1000 shares at Rs 250.",
              "Effective cost = 250 - 10 = Rs 240 a share."
            ],
            "result": "Either outcome suits her."
          },
          {
            "type": "visual",
            "widget": "line",
            "title": "The put seller's line is the buyer's line flipped, so the two always sum to zero",
            "caption": "Strike Rs 250, premium Rs 10, profit per share at expiry from a share price of zero to Rs 300.",
            "conceptIds": [
              "c.zero-sum-game",
              "c.short-put",
              "c.long-put"
            ],
            "alt": "Two mirror-image lines. The long put runs from +240 at a price of zero down to -10 at Rs 250 and above. The short put runs from -240 at zero up to +10 at Rs 250 and above. Both cross zero at Rs 240. Their sum is a flat line at zero.",
            "params": {
              "x": [
                0,
                100,
                200,
                240,
                250,
                300
              ],
              "series": [
                {
                  "label": "Short put",
                  "values": [
                    -240,
                    -140,
                    -40,
                    0,
                    10,
                    10
                  ],
                  "role": "derivative"
                },
                {
                  "label": "Long put",
                  "values": [
                    240,
                    140,
                    40,
                    0,
                    -10,
                    -10
                  ],
                  "role": "context"
                },
                {
                  "label": "Sum",
                  "values": [
                    0,
                    0,
                    0,
                    0,
                    0,
                    0
                  ],
                  "role": "annotation"
                }
              ],
              "xLabel": "Zomato price at expiry (Rs)",
              "yLabel": "Profit at expiry (Rs per share)",
              "yFormat": "num",
              "digits": 0
            }
          },
          {
            "type": "mistakes",
            "items": [
              "The seller's maximum loss (Rs 2,40,000 a lot) is huge but limited, because a share cannot fall below zero.",
              "Zero-sum holds for calls too: every rupee of Rahul's profit is a rupee of his seller's loss."
            ]
          }
        ]
      },
      {
        "id": "w09-protective-put",
        "conceptIds": [
          "c.protective-put"
        ],
        "heading": "A protective put insures shares that you own",
        "takeaway": "A protective put sets a floor under losses and keeps the upside. The price of the cover is the premium.",
        "builds": {
          "id": "c.long-put",
          "text": "The cover is a long put, bought against shares that you already own."
        },
        "blocks": [
          {
            "type": "steps",
            "label": "How it works",
            "items": [
              "Own the shares. Buy a put with a strike near today's price.",
              "If the price falls below the strike, the put pays the difference. Your effective selling price is the strike.",
              "If the price rises, the put expires. You keep the gain, less the premium."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Protective put payoff at expiry",
                "latex": "\\begin{aligned} \\Pi_{\\text{protective put}} = {} & (S_T - S_0) \\\\ & + \\max(K - S_T,\\ 0) - p \\end{aligned}"
              },
              {
                "label": "Protective put maximum loss",
                "latex": "\\text{Max loss} = S_0 - K + p"
              }
            ]
          },
          {
            "type": "example",
            "title": "Anjali's mother insures her Zomato shares",
            "given": "1000 Zomato shares bought long ago at Rs 180, now Rs 260. She buys a 250 put at Rs 10 (Rs 10,000).",
            "steps": [
              "Zomato falls to Rs 210. The put pays 250 - 210 = Rs 40 a share. Her effective selling price is Rs 250.",
              "Net of the premium, each share is worth at least 250 - 10 = Rs 240.",
              "Against today's Rs 260, the most she can lose is 260 - 250 + 10 = Rs 20 a share.",
              "Zomato rises to Rs 290. The put expires. She keeps the rise, less the premium: 290 - 10 = Rs 280 a share."
            ],
            "result": "Like car insurance in a year with no accident: the premium bought certainty for a month, not a loss."
          },
          {
            "type": "visual",
            "widget": "line",
            "title": "The put sets a Rs 240 floor under each share and keeps the upside",
            "caption": "Value per share at expiry, net of the Rs 10 premium, with and without the 250 put. Shares are worth Rs 260 today.",
            "conceptIds": [
              "c.protective-put",
              "c.hedging"
            ],
            "alt": "Two lines. Shares alone rise in a straight line from Rs 200 to Rs 300. With the protective put, the value stays flat at Rs 240 at or below Rs 250, then rises to Rs 290.",
            "params": {
              "x": [
                200,
                225,
                250,
                275,
                300
              ],
              "series": [
                {
                  "label": "With protective put",
                  "values": [
                    240,
                    240,
                    240,
                    265,
                    290
                  ],
                  "role": "safe"
                },
                {
                  "label": "Shares alone",
                  "values": [
                    200,
                    225,
                    250,
                    275,
                    300
                  ],
                  "role": "context"
                }
              ],
              "xLabel": "Zomato price at expiry (Rs)",
              "yLabel": "Value per share, net of premium (Rs)",
              "yFormat": "num",
              "digits": 0
            }
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "The spot price matters, not your purchase price. It is sunk.",
              "Exit if the problem is inside the company. Hedge with a put if the risk is external, that is, market-wide."
            ]
          }
        ],
        "background": "An investor can believe in a company and still fear one event, such as its results. Selling gives up the long-term view. A put insures the shares for one month instead. In the live class, a stock rose from 75 to 3,000, then fell to 2,700 on war news. A student proposed a put to protect it, and the instructor confirmed it. Week 10 has the full example and draws the full payoff, which looks like a long call."
      },
      {
        "id": "w09-live-bonds",
        "conceptIds": [
          "c.bond-price",
          "c.ytm",
          "c.comparable-bonds",
          "c.premium-par-discount-bonds",
          "c.price-yield-relationship",
          "c.duration",
          "c.modified-duration"
        ],
        "heading": "Bond review from the live class: price by hand, compare by yield",
        "takeaway": "Compare comparable bonds by yield to maturity, not by price or coupon. Price and yield move in opposite directions.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A bond price is the present value of its coupons and face value, discounted at the yield to maturity (YTM). Weeks 7 and 8 own these ideas. The instructor stressed the exam points below."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Bond price",
                "latex": "P_0 = \\sum_{t=1}^{n} \\frac{C}{(1+r)^t} + \\frac{M}{(1+r)^n}",
                "where": [
                  "\\(C\\): coupon",
                  "\\(M\\): face value",
                  "\\(r\\): YTM"
                ]
              },
              {
                "label": "Modified duration and price change",
                "latex": "MD = \\frac{D}{1 + y}, \\qquad \\%\\Delta P \\approx -MD \\times \\Delta y"
              }
            ]
          },
          {
            "type": "compare",
            "label": "Par, premium, and discount bonds",
            "headers": [
              "Coupon against YTM",
              "Price",
              "Name"
            ],
            "rows": [
              [
                "Coupon = YTM",
                "100 on face 100. State it with no calculation.",
                "Par bond"
              ],
              [
                "Coupon above YTM",
                "Above 100",
                "Premium bond"
              ],
              [
                "Coupon below YTM",
                "Below 100",
                "Discount bond"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Compute the bond price by hand with a calculator. The exam is not Excel based.",
              "<b>Comparable bonds</b> have the same maturity and credit quality. Compare only these, and by YTM.",
              "Price and YTM move in opposite directions on a convex curve.",
              "<b>Duration</b> is the PV-weighted average time to the cash flows. <b>Modified duration</b> is D / (1 + y)."
            ]
          },
          {
            "type": "example",
            "title": "Two exam-style checks",
            "given": "Two 3-year bonds, face Rs 100, market rate 10%. Bond A pays 8%, bond B pays 12%. A 5-year 8% bond at YTM 8% has D = 4.31.",
            "steps": [
              "Bond B: coupon 12% > YTM 10%, so it sells at a premium. Price = 12/1.1 + 12/1.1² + 112/1.1³ = Rs 104.97.",
              "Bond A: coupon 8% < YTM 10%, so it sells at a discount. Price = 8/1.1 + 8/1.1² + 108/1.1³ = Rs 95.03.",
              "5-year bond: MD = 4.31 / 1.08 = 3.99.",
              "YTM rises from 8% to 8.5%: price change ≈ -3.99 × 0.5% = -2.0%."
            ],
            "result": "Bond B sells above 100 with no calculator needed. The 5-year bond loses about 2% for a 0.5% rise in YTM."
          },
          {
            "type": "visual",
            "widget": "bondPriceYield",
            "title": "Price falls as yield rises, and duration estimates the fall",
            "caption": "5-year bond, 8% annual coupon, face Rs 100. Move the yield to see the price and the duration change.",
            "conceptIds": [
              "c.price-yield-relationship",
              "c.duration",
              "c.modified-duration"
            ],
            "alt": "Convex curve of bond price against yield. At a yield of 8%, the price is Rs 100, Macaulay duration is 4.31 years, and modified duration is 3.99.",
            "params": {
              "face": 100,
              "couponRate": 8,
              "years": 5,
              "ytm": 8,
              "freq": 1,
              "minY": 2,
              "maxY": 14
            }
          },
          {
            "type": "mistakes",
            "items": [
              "A discount bond is not \"cheap\". Do not rank bonds by price.",
              "Do not miss the minus sign: as YTM rises, price falls.",
              "The lecture mixes a 4-year example (D = 3.58) with the 5-year example (D = 4.31). For the 4-year bond, MD = 3.58 / 1.08 = 3.31."
            ]
          }
        ],
        "background": "Week 7 owns bond pricing and YTM. Week 8 owns duration."
      }
    ]
  },
  "quick": {
    "keyIdeas": [
      "A <b>derivative</b> gets its value from an <b>underlying asset</b> (a share or an index). An option is a right, not an obligation, bought for a premium. Two functions of options: protection and speculation.",
      "<b>Call option</b> = right to buy. <b>Put option</b> = right to sell. Each contract fixes the strike price, the lot size, and the expiry date.",
      "<b>Option premium</b> = <b>intrinsic value</b> + time value of an option. Intrinsic value compares the spot price with the strike and is never negative. Time value falls to zero at expiry.",
      "<b>Factors that drive the option premium</b>: spot price, strike price, and volatility. <b>Strike price and premium relationship</b>: low strike, high call premium. Put premiums rise with the strike.",
      "<b>Long call</b> and <b>long put</b>: maximum loss = premium. Short call and short put: maximum gain = premium. Buyer and seller lines are mirror images.",
      "<b>Option payoff diagram</b>: assume today is expiry. A flat premium loss, a kink at the strike, and the <b>option break-even point</b> where the line crosses zero.",
      "<b>Protective put</b> = shares + long put: a floor under losses, with the upside kept. Many option trades close by selling the option before expiry.",
      "Live class bond review: price bonds by hand, and compare comparable bonds by <b>yield to maturity</b>. Coupon against YTM sorts <b>par, premium and discount bonds</b>. Modified duration estimates the price change."
    ],
    "formulas": [
      {
        "label": "Long call payoff",
        "latex": "\\Pi_{\\text{call}} = \\max(S_T - K, 0) - c"
      },
      {
        "label": "Long put payoff",
        "latex": "\\Pi_{\\text{put}} = \\max(K - S_T, 0) - p"
      },
      {
        "label": "Premium decomposition",
        "latex": "\\text{Premium} = \\text{IV} + \\text{TV}"
      },
      {
        "label": "Break-even points",
        "latex": "BE_{\\text{call}} = K + c, \\qquad BE_{\\text{put}} = K - p"
      },
      {
        "label": "Protective put maximum loss",
        "latex": "\\text{Max loss} = S_0 - K + p"
      },
      {
        "label": "Modified duration",
        "latex": "\\%\\Delta P \\approx -\\frac{D}{1+y} \\times \\Delta y"
      }
    ],
    "traps": [
      "A price above the strike is not a profit. The call buyer needs a price above strike + premium.",
      "Call break-even = K + c. Put break-even = K - p. Do not swap the signs.",
      "Intrinsic value is never negative. An option with zero intrinsic value still has time value.",
      "An option premium is not a bond premium. Option time value is not time value of money.",
      "Measure protection from today's spot price. The purchase price is sunk."
    ],
    "recall": [
      {
        "q": "Rahul buys a 270 call at Rs 12, lot 1000. Zomato ends at Rs 320, or at Rs 230. What is his result?",
        "a": "Rs 320: (320 - 270 - 12) × 1000 = +Rs 38,000. Rs 230: loss = premium = Rs 12,000."
      },
      {
        "q": "Spot Rs 255. The 240 call trades at Rs 18.70. Split the premium.",
        "a": "Intrinsic value = Rs 15. Time value = Rs 3.70."
      },
      {
        "q": "Anjali buys a 250 put at Rs 10. Give her break-even point and maximum gain.",
        "a": "Break-even = Rs 240. Maximum gain = Rs 240 a share, if Zomato falls to zero."
      },
      {
        "q": "Why does a call premium fall as the strike price rises?",
        "a": "Exercise becomes less likely, so the seller asks for less."
      },
      {
        "q": "Shares are at Rs 260. The owner buys a 250 put at Rs 10. Give the floor and the maximum loss.",
        "a": "Floor = Rs 240. Maximum loss = 260 - 250 + 10 = Rs 20 a share."
      }
    ]
  },
  "chains": [
    {
      "id": "w09-spot-rises-call",
      "title": "If the spot price rises before expiry",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.spot-price",
          "label": "Spot price \\(S\\)",
          "dir": "up"
        },
        {
          "id": "c.intrinsic-value",
          "label": "Call intrinsic value",
          "dir": "mixed",
          "via": "\\text{IV}_{\\text{call}} = \\max(S - K,\\ 0)",
          "why": "It rises only once the spot is above the strike. It stays at zero while the call is out of the money."
        },
        {
          "id": "c.option-premium",
          "label": "Call premium",
          "dir": "up",
          "via": "\\text{Premium} = \\text{IV} + \\text{TV}",
          "why": "Above the strike, intrinsic value grows rupee for rupee. Below the strike, the premium still rises, because exercise becomes more likely."
        },
        {
          "id": "c.closing-option-position",
          "label": "Gain from selling the call before expiry",
          "dir": "up",
          "via": "\\text{Gain} = (\\text{sell premium} - \\text{buy premium}) \\times \\text{lot size}",
          "why": "The holder sells the call at the new, higher premium."
        }
      ],
      "holds": "The strike, the lot size, the time to expiry, and market volatility stay the same.",
      "trap": "Measure the move from today's spot price, not from the price at which an investor once bought the share. The same rise lowers the put premium. It does not lift both premiums.",
      "exam": {
        "kind": "numerical",
        "q": "Zomato is at Rs 255. Rahul buys the 270 call at Rs 2.75, lot 1000. In a week Zomato rises to Rs 300 and the call premium rises to Rs 35. Split the new premium and find his gain if he sells the call.",
        "a": "Intrinsic value = 300 - 270 = Rs 30. Time value = 35 - 30 = Rs 5. Gain = (35 - 2.75) × 1000 = Rs 32,250. This is about 11.7 times his outlay of Rs 2,750."
      }
    },
    {
      "id": "w09-spot-rises-put",
      "title": "If the spot price rises, a put loses value",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.spot-price",
          "label": "Spot price \\(S\\)",
          "dir": "up"
        },
        {
          "id": "c.intrinsic-value",
          "label": "Put intrinsic value",
          "dir": "mixed",
          "via": "\\text{IV}_{\\text{put}} = \\max(K - S,\\ 0)",
          "why": "It falls while the put is in the money. It stays at zero once the spot is above the strike."
        },
        {
          "id": "c.option-premium",
          "label": "Put premium",
          "dir": "down",
          "via": "\\text{Premium} = \\text{IV} + \\text{TV}",
          "why": "A put pays when the price falls. A higher spot makes exercise less likely, so the premium falls even when the intrinsic value is already zero."
        },
        {
          "id": "c.long-put",
          "label": "Value of a long put",
          "dir": "down",
          "why": "The holder who sells the put before expiry receives the new, lower premium."
        }
      ],
      "holds": "The strike, the time to expiry, and market volatility stay the same.",
      "trap": "Volatility is not a direction. A rise in volatility can lift the put even while the spot rises. Hold volatility fixed before you read the sign.",
      "exam": {
        "kind": "numerical",
        "q": "Zomato is at Rs 255. The 260 put trades at Rs 11.20. The spot rises to Rs 270. Time and volatility stay the same. Find the intrinsic value before and after. What happens to the premium?",
        "a": "Before: intrinsic value = 260 - 255 = Rs 5. After: intrinsic value = max(260 - 270, 0) = 0. The premium falls from Rs 11.20. A holder who sells the put receives less than Rs 11.20 a share."
      }
    },
    {
      "id": "w09-strike-rises-call",
      "title": "If you choose a call with a higher strike",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.strike-price",
          "label": "Strike price \\(K\\)",
          "dir": "up"
        },
        {
          "id": "c.intrinsic-value",
          "label": "Call intrinsic value",
          "dir": "mixed",
          "via": "\\text{IV}_{\\text{call}} = \\max(S - K,\\ 0)",
          "why": "It falls while the strike is still below the spot. It stays at zero once the strike is above the spot."
        },
        {
          "id": "c.strike-premium-relationship",
          "label": "Call premium \\(c\\)",
          "dir": "down",
          "why": "Exercise becomes less likely, so the seller asks for less."
        },
        {
          "id": "c.break-even-point",
          "label": "Call break-even point",
          "dir": "up",
          "via": "BE_{\\text{call}} = K + c",
          "why": "The premium falls by less than the strike rises, so the break-even point still rises."
        }
      ],
      "holds": "The spot price, the expiry date, and market volatility stay the same.",
      "trap": "A cheaper call is not a better deal. The share must rise further before the cheap call makes a profit. At that higher strike, the put premium rises.",
      "exam": {
        "kind": "numerical",
        "q": "Zomato is at Rs 255. The 240 call trades at Rs 18.70 and the 270 call at Rs 2.75. For each call, find the intrinsic value, the cost of one lot of 1000, and the break-even point.",
        "a": "240 call: IV = 255 - 240 = Rs 15. Cost = Rs 18,700. BE = 240 + 18.70 = Rs 258.70. 270 call: IV = 0. Cost = Rs 2,750. BE = 270 + 2.75 = Rs 272.75. The higher strike costs less but needs a rise of Rs 17.75, not Rs 3.70, to break even."
      }
    },
    {
      "id": "w09-time-to-expiry-falls",
      "title": "If the time to expiry gets shorter",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.expiry-date",
          "label": "Days left to expiry",
          "dir": "down"
        },
        {
          "id": "c.option-time-value",
          "label": "Time value",
          "dir": "down",
          "why": "The share has less time to move past the strike. The seller faces less uncertainty."
        },
        {
          "id": "c.intrinsic-value",
          "label": "Intrinsic value",
          "dir": "same",
          "via": "\\text{IV}_{\\text{call}} = \\max(S - K,\\ 0)",
          "why": "Intrinsic value depends only on the spot and the strike."
        },
        {
          "id": "c.option-premium",
          "label": "Option premium",
          "dir": "down",
          "via": "\\text{Premium} = \\text{IV} + \\text{TV}",
          "why": "At expiry the time value is zero, and the premium equals the intrinsic value."
        },
        {
          "id": "c.theta",
          "label": "Option value as each day passes",
          "dir": "down",
          "why": "Week 13 names this loss theta. The option is worth less after each day, because time value has fallen."
        }
      ],
      "holds": "The spot price, the strike, and market volatility stay the same.",
      "trap": "Time value of an option is not the time value of money from Week 7. It is the price of uncertainty until expiry.",
      "exam": {
        "kind": "numerical",
        "q": "Zomato is at Rs 255. The 240 call trades at Rs 18.70 and the 270 call at Rs 2.75. Zomato is still at Rs 255 on the expiry date. Find each premium at expiry and the loss on one lot of 1000 for a buyer who paid today's price.",
        "a": "240 call: IV = 15, TV = 3.70. At expiry the premium is Rs 15. Loss = 3.70 × 1000 = Rs 3,700. 270 call: IV = 0, TV = 2.75. At expiry the premium is 0. Loss = Rs 2,750. Both losses are the time value, although the share did not move."
      }
    },
    {
      "id": "w09-volatility-rises",
      "title": "If market volatility rises",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.premium-determinants",
          "label": "Market volatility",
          "dir": "up"
        },
        {
          "id": "c.option-time-value",
          "label": "Time value",
          "dir": "up",
          "why": "A larger possible move before expiry means more uncertainty for the seller."
        },
        {
          "id": "c.option-premium",
          "label": "Call and put premiums",
          "dir": "up",
          "via": "\\text{Premium} = \\text{IV} + \\text{TV}",
          "why": "The seller asks for more compensation for the same obligation."
        },
        {
          "id": "c.vega",
          "label": "Change in option value",
          "dir": "up",
          "why": "Week 13: vega is the change in an option's value when market volatility changes."
        }
      ],
      "holds": "The spot price, the strike, and the time to expiry stay the same. The intrinsic value does not change.",
      "trap": "Volatility is not a direction. It raises call and put premiums together.",
      "exam": {
        "kind": "theory",
        "q": "Zomato is at Rs 255 the day before its results. The spot price does not change, but the market expects a large move. What happens to the 240 call premium (Rs 18.70) and to the 240 put premium (Rs 2.30)? Which part of each premium changes?",
        "a": "Both premiums rise. The intrinsic values stay at Rs 15 (call) and 0 (put), because the spot and the strike do not change. Only the time value rises. A larger possible move gives the seller more uncertainty, so the seller asks for a higher premium."
      }
    },
    {
      "id": "w09-premium-rises-break-even",
      "title": "If the premium that you pay for a call rises",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.option-premium",
          "label": "Call premium paid \\(c\\)",
          "dir": "up"
        },
        {
          "id": "c.long-call",
          "label": "Maximum loss",
          "dir": "up",
          "via": "\\Pi_{\\text{long call}} = \\max(S_T - K,\\ 0) - c",
          "why": "If the option expires, the buyer loses the whole premium."
        },
        {
          "id": "c.break-even-point",
          "label": "Break-even point",
          "dir": "up",
          "via": "BE_{\\text{call}} = K + c",
          "why": "The share must rise further to earn back the premium."
        },
        {
          "id": "c.payoff-diagram",
          "label": "Payoff line",
          "dir": "shift",
          "why": "The whole line moves down by the extra premium. The kink stays at the strike."
        },
        {
          "id": "c.short-call",
          "label": "Seller's maximum gain",
          "dir": "up",
          "via": "\\Pi_{\\text{short call}} = c - \\max(S_T - K,\\ 0)",
          "why": "The contract is zero-sum, so the seller keeps the larger premium."
        }
      ],
      "holds": "The strike and the lot size stay the same.",
      "trap": "For a put, a higher premium moves the break-even point down: \\(BE_{\\text{put}} = K - p\\).",
      "exam": {
        "kind": "numerical",
        "q": "Rahul buys the Zomato 270 call, lot 1000. The premium is Rs 15 instead of Rs 12. Find the new break-even point, the maximum loss, and the profit if Zomato ends at Rs 320.",
        "a": "BE = 270 + 15 = Rs 285, up from Rs 282. Maximum loss = 15 × 1000 = Rs 15,000, up from Rs 12,000. At Rs 320: (320 - 270 - 15) × 1000 = Rs 35,000, down from Rs 38,000."
      }
    },
    {
      "id": "w09-share-falls-protective-put",
      "title": "If the share price falls below the put strike",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.spot-price",
          "label": "Share price at expiry \\(S_T\\)",
          "dir": "down"
        },
        {
          "id": "c.long-put",
          "label": "Long put payoff",
          "dir": "up",
          "via": "\\Pi_{\\text{long put}} = \\max(K - S_T,\\ 0) - p",
          "why": "Below the strike, the put gains Rs 1 for each Rs 1 fall."
        },
        {
          "id": "c.protective-put",
          "label": "Value of shares plus put",
          "dir": "same",
          "via": "\\text{Max loss} = S_0 - K + p",
          "why": "The put gain cancels each further share loss. The value stays at the floor of \\(K - p\\)."
        },
        {
          "id": "c.short-put",
          "label": "Put seller's loss",
          "dir": "up",
          "via": "\\Pi_{\\text{short put}} = p - \\max(K - S_T,\\ 0)",
          "why": "The contract is zero-sum. Each rupee that the put buyer gains, the seller loses."
        }
      ],
      "holds": "The investor holds the shares and the put to expiry. The strike and the premium stay the same.",
      "trap": "Measure the loss from today's spot price. The old purchase price is sunk.",
      "exam": {
        "kind": "numerical",
        "q": "Anjali's mother holds 1000 Zomato shares, now at Rs 260. She buys the 250 put at Rs 10. Find her result per share if Zomato ends at Rs 230 and at Rs 210. What does the put seller lose at Rs 210?",
        "a": "At Rs 230: shares -30, put 20 - 10 = +10. Net -20. At Rs 210: shares -50, put 40 - 10 = +30. Net -20. The loss stays at 260 - 250 + 10 = Rs 20 a share (Rs 20,000). The floor is Rs 240 a share. At Rs 210 the seller loses 40 - 10 = Rs 30 a share, Rs 30,000 a lot."
      }
    },
    {
      "id": "w09-put-strike-rises-protection",
      "title": "If you choose a higher strike for a protective put",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.strike-price",
          "label": "Put strike \\(K\\)",
          "dir": "up"
        },
        {
          "id": "c.strike-premium-relationship",
          "label": "Put premium \\(p\\)",
          "dir": "up",
          "why": "A higher strike gives the put buyer more, so the seller asks for more."
        },
        {
          "id": "c.protective-put",
          "label": "Maximum loss",
          "dir": "down",
          "via": "\\text{Max loss} = S_0 - K + p",
          "why": "The strike rises by more than the premium."
        },
        {
          "id": "c.protective-put",
          "label": "Value if the share rises",
          "dir": "down",
          "why": "The put expires. The investor keeps the gain less a larger premium."
        }
      ],
      "holds": "The spot price, the expiry date, and the number of shares stay the same.",
      "trap": "More protection is not free. The higher premium is lost in full if the share rises.",
      "exam": {
        "kind": "numerical",
        "q": "Zomato is at Rs 255. An owner of 1000 shares compares the 250 put at Rs 5.40 with the 260 put at Rs 11.20. Find the cost, the floor, and the maximum loss for each.",
        "a": "250 put: cost Rs 5,400. Floor = 250 - 5.40 = Rs 244.60. Maximum loss = 255 - 250 + 5.40 = Rs 10.40 a share (Rs 10,400). 260 put: cost Rs 11,200. Floor = 260 - 11.20 = Rs 248.80. Maximum loss = 255 - 260 + 11.20 = Rs 6.20 a share (Rs 6,200)."
      }
    }
  ]
};
