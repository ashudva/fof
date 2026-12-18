// Week 4 notes, schema v2. Source: _work/v2-spec/week-04.mjs. Built by scripts/finance-v2-convert.mjs from _work/v1/week-04.js. Edit the spec, not this file.
window.FIN_NOTES = window.FIN_NOTES || { weeks: {} };
window.FIN_NOTES.weeks["week-04"] = {
  "week": 4,
  "title": "Functions and Workings of Secondary Markets",
  "module": "Markets and institutions",
  "overview": "What happens to a security after its issue? This week follows a share through the secondary market. It shows where the share trades, what liquidity costs, how prices take in information, and how a trade settles on T+1.",
  "bigIdeas": [
    {
      "text": "A secondary market is only as good as its liquidity. Narrow spreads and deep order books make it cheap to trade.",
      "sections": [
        "w04-liquidity",
        "w04-spreads",
        "w04-order-book",
        "w04-liquidity-measures",
        "w04-liquidity-premium"
      ]
    },
    {
      "text": "Information moves prices. The design of the market and the trading costs decide how much of that price you keep.",
      "sections": [
        "w04-price-discovery",
        "w04-emh",
        "w04-market-structure",
        "w04-trading-costs"
      ]
    },
    {
      "text": "A central counterparty and a short settlement cycle make a trade between strangers safe. Margin and short selling add leverage and risk.",
      "sections": [
        "w04-margin",
        "w04-short-selling",
        "w04-clearing",
        "w04-ccp",
        "w04-settlement-cycle"
      ]
    },
    {
      "text": "The market gives the price. Finance asks if the value of the future cash flows is at least that price.",
      "sections": [
        "w04-primary-secondary",
        "w04-price-vs-value"
      ]
    }
  ],
  "storyline": [
    {
      "section": "w04-financing",
      "text": "A company raises money in the primary market. Investors buy only if they can sell later, so the secondary market comes next."
    },
    {
      "section": "w04-stock-exchange",
      "text": "The stock exchange is the main secondary market. It gives one public price, and order types tell the broker how to trade. Bonds and swaps do not fit an exchange, so they trade over the counter (OTC)."
    },
    {
      "section": "w04-liquidity",
      "text": "On any venue, one quality decides how good the market is: liquidity. The spread, the order book, turnover, and Amihud illiquidity measure it, and illiquid assets pay a premium. Prices also need information, so the next section shows how information gets into price."
    },
    {
      "section": "w04-price-discovery",
      "text": "Information moves prices, and the efficient market hypothesis asks how much the price already knows. Market design then decides what you pay."
    },
    {
      "section": "w04-trading-costs",
      "text": "Costs include a hidden part, the spread and price impact. Some investors use borrowed money or borrowed shares to trade bigger views, so margin and short selling come next."
    },
    {
      "section": "w04-margin",
      "text": "Margin and short selling add leverage and risk. A trade between strangers works only if both sides pay, so clearing and settlement follow."
    },
    {
      "section": "w04-ccp",
      "text": "A central counterparty and the T+1 cycle make each trade safe. Laws and halts guard trust. The last question is what the price is worth."
    },
    {
      "section": "w04-price-vs-value",
      "text": "The market gives the price. Finance asks if the value of the future cash flows is at least that price. This question starts week 5."
    }
  ],
  "detailed": {
    "sections": [
      {
        "id": "w04-financing",
        "conceptIds": [
          "c.financing-vs-investment",
          "c.short-vs-long-term-financing"
        ],
        "heading": "Financing raises money, investment spends it",
        "takeaway": "Financing raises money. Investment spends it on an asset. Short needs use the money market and long needs use the capital market.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "<b>Financing</b> is raising money through a loan, shares, or bonds. <b>Investment</b> is what the money buys."
          },
          {
            "type": "compare",
            "label": "Who raises money and what it buys",
            "headers": [
              "Who needs financing",
              "Financing",
              "Investment"
            ],
            "rows": [
              [
                "A family",
                "Rs 50 lakh home loan",
                "A house"
              ],
              [
                "A company",
                "Rs 1,000 crore bank loan",
                "An expansion project"
              ],
              [
                "A government",
                "Bonds",
                "A Rs 50,000 crore welfare scheme"
              ]
            ]
          },
          {
            "type": "compare",
            "label": "Which market fits the need",
            "headers": [
              "Need",
              "Market",
              "How the company raises it"
            ],
            "rows": [
              [
                "Less than one year",
                "Money market",
                "A short-term loan from a bank (indirect finance)"
              ],
              [
                "More than one year",
                "Capital market",
                "Debentures (bonds that a company issues) or shares sold to investors (direct finance)"
              ]
            ]
          },
          {
            "type": "example",
            "title": "Two companies, two time horizons",
            "given": "ABC Limited needs money for 3 months. XYZ Limited needs money for 20 years to build a factory.",
            "steps": [
              "ABC needs working capital, for example to pay salaries. It goes to the money market for a short-term loan.",
              "XYZ needs long-term money. It goes to the capital market.",
              "XYZ can issue debentures (fixed maturity) or shares (no maturity). Either choice can be correct."
            ],
            "result": "They use different markets. The debt or equity choice for XYZ is not clear cut."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Debt versus equity is not clear cut for a long-term need. Debentures suit a finite need. Shares have no maturity.",
              "An IPO is expensive and rare. Perpetual bonds also have no maturity, like stocks."
            ]
          }
        ],
        "background": "From the live class: weeks 1 to 4 build the vocabulary of the financial system. The instructor said that core finance starts in week 5. Week 1 introduced the flow of funds and the money and capital markets. Week 3 explained why firms borrow long term."
      },
      {
        "id": "w04-primary-secondary",
        "conceptIds": [
          "c.primary-vs-secondary-comparison"
        ],
        "heading": "The company gets money only once, in the primary market",
        "takeaway": "The issuer gets money only in the primary market. Later trades between investors, in the secondary market, give the company nothing.",
        "blocks": [
          {
            "type": "compare",
            "headers": [
              "",
              "Primary market",
              "Secondary market"
            ],
            "rows": [
              [
                "Who trades",
                "Issuer and investors",
                "Investors with investors"
              ],
              [
                "Price set by",
                "Issuer or underwriter",
                "Market forces"
              ],
              [
                "Intermediary",
                "Investment banks, underwriters",
                "Brokers, dealers, exchanges"
              ],
              [
                "Regulation",
                "SEBI issue-pricing guidelines",
                "SEBI plus exchange trading rules"
              ],
              [
                "Example",
                "Reliance IPO, then listing on BSE",
                "TCS shares traded daily on NSE"
              ],
              [
                "Creates",
                "Capital",
                "Liquidity"
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "A new car from the showroom is the primary market. A used car is the secondary market. Primary markets create capital. Secondary markets create <b>liquidity</b>, the ease of selling. Nobody buys a 20-year share at an IPO without a place to sell it later."
          },
          {
            "type": "example",
            "title": "Does the company get money when you resell?",
            "given": "You buy a share in an IPO for Rs 100. One year later you sell it to a friend for Rs 150.",
            "steps": [
              "The company got Rs 100 at the IPO. That was the primary market.",
              "The sale to your friend is a secondary market trade. The Rs 150 goes to you.",
              "Your profit is Rs 150 - Rs 100 = Rs 50. The company gets nothing."
            ],
            "result": "A company gets money from investors only once, at the issue."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Later trading gives the company no money. But the share price is a barometer of the health and future prospects of the company."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The secondary market is not only for selling IPO shares. It lets anyone buy or sell any listed security, even decades after the IPO."
            ]
          }
        ],
        "background": "Week 1 defined the two markets. Week 2 showed how investment banks run an IPO."
      },
      {
        "id": "w04-stock-exchange",
        "conceptIds": [
          "c.stock-exchange",
          "c.designated-market-maker",
          "c.sebi"
        ],
        "heading": "A stock exchange is one central auction with watchdogs",
        "takeaway": "A stock exchange collects every order in one place. A trade happens where the highest buy price meets the lowest sell price.",
        "blocks": [
          {
            "type": "list",
            "label": "How an exchange works",
            "items": [
              "<b>Listing rules:</b> a company must meet minimum revenue, share capital, and governance rules.",
              "<b>Central auction:</b> orders match by price, then by time. The highest bid (what a buyer will pay) meets the lowest ask (what a seller will take).",
              "<b>Designated market maker (DMM):</b> a specialist. One per stock. It quotes both sides, trades from its own inventory, and keeps the limit order book (the waiting orders).",
              "<b>Watchdogs:</b> every trade is reported. SEBI polices India and the SEC polices the US."
            ]
          },
          {
            "type": "example",
            "title": "Same logic, 50 years apart",
            "steps": [
              "August 1971: an NYSE specialist quotes a bid and an ask by hand and absorbs every imbalance.",
              "Today: the National Stock Exchange (NSE) matches over Rs 40,000 crore of trades a day, electronically.",
              "In both, the price forms where the highest bid meets the lowest ask."
            ],
            "result": "Technology changed the speed. The auction logic stayed the same."
          },
          {
            "type": "mistakes",
            "items": [
              "The NYSE gives one DMM to each stock. NASDAQ uses many competing market makers for each stock.",
              "The Securities and Exchange Board of India (SEBI) sets issue-pricing rules for the primary market and trading rules for the secondary market."
            ]
          }
        ],
        "background": "The Securities and Exchange Commission (SEC) is the US regulator."
      },
      {
        "id": "w04-order-types",
        "conceptIds": [
          "c.order-types"
        ],
        "heading": "Four order types trade speed against price",
        "takeaway": "A market order gives speed. A limit order gives price control. Stop-loss and stop-buy orders act when a trigger price is hit.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "An order type tells the broker how to trade. Market and limit orders control how you trade. Stop-loss and stop-buy orders protect or open a position."
          },
          {
            "type": "compare",
            "headers": [
              "Order",
              "Fills when",
              "Use"
            ],
            "rows": [
              [
                "Market (speed)",
                "At once, at the best price",
                "Trade now"
              ],
              [
                "Limit (price)",
                "At your price or better",
                "Control the price"
              ],
              [
                "Stop-loss",
                "Price falls to the trigger",
                "Cap a loss"
              ],
              [
                "Stop-buy",
                "Price rises through the trigger",
                "Enter a breakout"
              ]
            ]
          },
          {
            "type": "example",
            "title": "A limit order on Infosys",
            "given": "Infosys trades at Rs 2,540. You place a limit order: buy at Rs 2,500 or lower.",
            "steps": [
              "While the ask stays above Rs 2,500, your order waits in the order book.",
              "If a seller offers at Rs 2,500 or lower, your order fills.",
              "If the price never falls to Rs 2,500, your order never fills."
            ],
            "result": "You get your price, but you give up the certainty of a fill."
          },
          {
            "type": "mistakes",
            "items": [
              "A limit order is not a guarantee of a trade. A market order is not a guarantee of a price.",
              "A stop-loss order protects a position that you already hold. A stop-buy order opens a new position."
            ]
          }
        ]
      },
      {
        "id": "w04-exchanges",
        "conceptIds": [
          "c.bse",
          "c.nse",
          "c.global-exchanges"
        ],
        "heading": "India has two main exchanges, the BSE and the NSE",
        "takeaway": "The BSE is the oldest exchange in Asia. The NSE is screen-based and the largest equity derivatives exchange in the world.",
        "blocks": [
          {
            "type": "compare",
            "label": "The four big exchanges",
            "headers": [
              "Exchange",
              "Founded",
              "What to remember"
            ],
            "rows": [
              [
                "Bombay Stock Exchange (BSE)",
                "1875",
                "Asia's oldest. Over 5,000 listings. Sensex index of 30 large-cap stocks. Electronic trading on BOLT since 1995."
              ],
              [
                "National Stock Exchange (NSE)",
                "1992",
                "Screen-based from day one. Over 2,000 listed companies. Nifty 50 index. Daily turnover over Rs 40,000 crore."
              ],
              [
                "NYSE",
                "1792",
                "Buttonwood Agreement. A physical floor with DMMs."
              ],
              [
                "NASDAQ",
                "1971",
                "The first fully electronic exchange. Many competing market makers."
              ]
            ]
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "Each Indian exchange is about one-sixth the size of the NYSE",
            "caption": "Approximate market capitalisation from the lesson, in US dollar trillions.",
            "conceptIds": [
              "c.global-exchanges",
              "c.bse",
              "c.nse"
            ],
            "alt": "Bar chart of market capitalisation. NYSE 25, NASDAQ 22, Shanghai 7.5, Tokyo 5.7, BSE and NSE about 4 each, London 3.8 trillion dollars.",
            "params": {
              "categories": [
                "NYSE, USA",
                "NASDAQ, USA",
                "Shanghai, China",
                "Tokyo, Japan",
                "BSE or NSE, India (each)",
                "London, UK"
              ],
              "values": [
                25,
                22,
                7.5,
                5.7,
                4,
                3.8
              ],
              "highlight": "BSE or NSE, India (each)",
              "role": "market",
              "format": "num",
              "digits": 1,
              "xLabel": "Market capitalisation (US$ trillion, approximate)"
            }
          },
          {
            "type": "compare",
            "label": "Index and listed examples",
            "headers": [
              "Exchange",
              "Index",
              "Listed examples"
            ],
            "rows": [
              [
                "BSE, India",
                "Sensex (30 stocks)",
                "Reliance, TCS, HDFC Bank"
              ],
              [
                "NSE, India",
                "Nifty 50",
                "Infosys, Wipro, Bajaj Finance"
              ],
              [
                "NYSE, USA",
                "Dow Jones",
                "JPMorgan, Coca-Cola, ExxonMobil"
              ],
              [
                "NASDAQ, USA",
                "NASDAQ Composite",
                "Microsoft, Amazon, Meta, Walmart"
              ],
              [
                "Tokyo, Japan",
                "Nikkei 225",
                "Toyota, Sony, SoftBank"
              ],
              [
                "Shanghai, China",
                "SSE Composite",
                "ICBC, PetroChina"
              ],
              [
                "London, UK",
                "FTSE 100",
                "Shell, BP, AstraZeneca"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Sensex has 30 stocks. Nifty 50 has 50 stocks. Do not swap the two.",
              "The lesson lists Apple under both NYSE and NASDAQ. Apple is listed on NASDAQ.",
              "The lecture lists Walmart on the NYSE. Walmart moved its listing to Nasdaq on 9 December 2025."
            ]
          }
        ],
        "background": "Every major economy keeps its own exchange as a gateway between savers and businesses. Capital is global, so investors compare these venues."
      },
      {
        "id": "w04-otc",
        "conceptIds": [
          "c.otc-market"
        ],
        "heading": "OTC markets are dealer networks, and they are bigger than exchanges",
        "takeaway": "An over-the-counter market has no exchange and no central order book. Dealers quote prices and negotiate each trade with the client.",
        "blocks": [
          {
            "type": "visual",
            "widget": "table",
            "title": "Exchanges broadcast everything, and OTC markets keep prices between two parties",
            "caption": "Seven dimensions from the lesson. Transparency and regulation are the sharpest contrasts.",
            "conceptIds": [
              "c.otc-market",
              "c.stock-exchange"
            ],
            "alt": "Comparison table. Exchanges are centralised, public, strictly regulated, and open to retail. OTC markets are decentralised, bilateral, lightly regulated, and mainly institutional.",
            "headers": [
              "Dimension",
              "Stock exchange",
              "OTC market"
            ],
            "rows": [
              [
                "Location",
                "Central",
                "Dealer networks"
              ],
              [
                "Price discovery",
                "Public auction",
                "Bilateral deals"
              ],
              [
                "Transparency",
                "High, all trades reported",
                "Low"
              ],
              [
                "Regulation",
                "Strict",
                "Lighter"
              ],
              [
                "Instruments",
                "Shares, ETFs, futures, options",
                "Bonds, currencies, swaps"
              ],
              [
                "Participants",
                "Retail and institutions",
                "Mainly institutions"
              ],
              [
                "Liquidity from",
                "DMMs and the order book",
                "Dealer quotes"
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Government bonds, currencies, unlisted shares, and most derivatives do not fit on an exchange. OTC markets give them size and customisation."
          },
          {
            "type": "list",
            "label": "How OTC trading works",
            "items": [
              "<b>Bid and ask:</b> each dealer quotes a price to buy and a price to sell.",
              "<b>Bilateral:</b> the dealer and the client negotiate each trade.",
              "<b>Competition:</b> many dealers compete on price, which keeps the market liquid.",
              "<b>Low visibility:</b> dealers do not broadcast prices before the trade.",
              "<b>High volume:</b> foreign exchange trades about $7.5 trillion a day, with no central exchange."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The OTC market is not the small cousin of the exchange. It is bigger and older. For government bonds, currencies, and swaps, it is the only market.",
              "OTC products are customised, not standardised. Week 1 notes a source slip on this point.",
              "Lower transparency means higher counterparty risk and higher fraud risk. Buyer beware applies more sharply."
            ]
          }
        ],
        "background": "Week 1 first compared exchanges and OTC markets. Investment banks from week 2 create many customised OTC trades."
      },
      {
        "id": "w04-indian-otc",
        "conceptIds": [
          "c.indian-otc-segments",
          "c.interest-rate-swap",
          "c.central-clearing-reform"
        ],
        "heading": "India has four OTC segments, and swaps moved to central clearing after 2008",
        "takeaway": "India has four OTC segments. After 2008, regulators moved standardised derivatives to one middleman that guarantees each trade.",
        "builds": {
          "id": "c.otc-market",
          "text": "The last section defined the OTC market. This section lists the segments of the OTC market in India."
        },
        "blocks": [
          {
            "type": "compare",
            "label": "The four segments",
            "headers": [
              "Segment",
              "How it works in India"
            ],
            "rows": [
              [
                "Government securities",
                "Banks and primary dealers trade on the RBI's NDS-OM. Settlement is through SGL accounts at the RBI. Daily turnover is over Rs 30,000 crore."
              ],
              [
                "Foreign exchange",
                "Dealer banks (SBI, HDFC, Citigroup, Deutsche Bank) quote rupee-dollar and other pairs, 24 hours a day."
              ],
              [
                "OTC equity",
                "Smaller firms trade on NSE Emerge and BSE SME. US tiers: OTCQX (premium), OTCQB (venture), Pink Sheets (open)."
              ],
              [
                "Interest rate swaps",
                "Banks and companies hedge rate and currency risk with swaps, forwards, and custom options."
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "An <b>interest rate swap</b> swaps fixed payments for floating payments on the same notional principal (the amount that sets the interest). Banks and companies use swaps to hedge rate risk."
          },
          {
            "type": "steps",
            "label": "The 2008 problem and the fix",
            "items": [
              "Bilateral derivatives made a web of hidden exposures. When Lehman fell, nobody knew who else was on the hook.",
              "SEC, CFTC, SEBI, RBI, and ESMA mandated central clearing of standardised swaps.",
              "A <b>central counterparty</b> nets and guarantees each trade. Bespoke contracts stay bilateral, with tighter margins."
            ]
          },
          {
            "type": "example",
            "title": "Swapping floating for fixed",
            "given": "A firm has floating-rate rupee debt. It fears that rates will rise.",
            "steps": [
              "The firm agrees a swap with a dealer on the same notional principal.",
              "The firm pays the dealer a fixed rate.",
              "The dealer pays the firm a floating rate. This covers the floating interest on the debt."
            ],
            "result": "The firm now pays a fixed rate in effect. A rise in rates no longer hurts it."
          },
          {
            "type": "mistakes",
            "items": [
              "Central clearing covers only standardised derivatives. Customised contracts stay bilateral.",
              "Central clearing turns a web of bilateral exposures into a hub. Opaque becomes auditable."
            ]
          }
        ],
        "background": "Most derivatives from weeks 3 and 9 live in the OTC space. Week 7 explains the interest rate risk that a swap hedges."
      },
      {
        "id": "w04-liquidity",
        "conceptIds": [
          "c.liquidity",
          "c.liquidity-dimensions"
        ],
        "heading": "Liquid means fast and at a fair price",
        "takeaway": "Liquidity needs speed and a fair price: you can trade quickly, in size, at low cost, with little price impact.",
        "blocks": [
          {
            "type": "example",
            "title": "From the live class: fast is not the same as liquid",
            "given": "You own a phone with a market price of Rs 50,000.",
            "steps": [
              "Offer it to a stranger for Rs 500. It sells in seconds.",
              "The sale was fast, but you lost Rs 49,500 of value.",
              "A house sells near its market price, but it takes weeks to find a buyer.",
              "Gold and Infosys shares sell fast and near the market price."
            ],
            "result": "Liquidity needs both speed and a fair price. Gold and Infosys are liquid. A house is not."
          },
          {
            "type": "list",
            "label": "Five dimensions: all five must be strong",
            "ordered": true,
            "hook": "Tight, deep, broad, immediate, resilient.",
            "items": [
              "<b>Tightness:</b> the cost of an immediate trade, shown by the bid-ask spread.",
              "<b>Depth:</b> shares waiting at the best prices.",
              "<b>Breadth:</b> shares waiting across many price levels.",
              "<b>Immediacy:</b> how fast an order fills.",
              "<b>Resiliency:</b> how fast prices recover after a short imbalance."
            ]
          },
          {
            "type": "compare",
            "label": "Is it liquid?",
            "headers": [
              "Asset",
              "Speed and price",
              "Liquid?"
            ],
            "rows": [
              [
                "1,000 Reliance shares",
                "Seconds, near the last price",
                "Yes"
              ],
              [
                "1,000 shares of an obscure stock",
                "Hours, sharp drop",
                "No"
              ],
              [
                "10,000 shares of a Rs 20 crore penny stock",
                "Maybe no buyer, large discount",
                "No"
              ],
              [
                "A house",
                "Weeks, near market value",
                "No"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Test by size: how many shares can you sell before the price falls?",
              "The week summary calls it the most important learning. The instructor said that it matters less for this course, but much for finance in general."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The week Introduction lists four dimensions. The liquidity lesson adds breadth as the fifth."
            ]
          }
        ]
      },
      {
        "id": "w04-spreads",
        "conceptIds": [
          "c.bid-ask-spread",
          "c.relative-spread",
          "c.effective-spread"
        ],
        "heading": "The spread is what it costs to trade right now",
        "takeaway": "The bid-ask spread is the gap between the highest buy price and the lowest sell price. It is the cost of immediate trading.",
        "builds": {
          "id": "c.bid-and-ask",
          "text": "Week 1 defined bid and ask. This section turns the gap between them into a cost."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "The <b>bid</b> is the highest price a buyer will pay. The <b>ask</b> is the lowest price a seller will accept. A narrow spread means low cost and high liquidity. A wide spread means few dealers."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Bid-ask spread",
                "latex": "\\text{Spread} = \\text{Ask} - \\text{Bid}"
              },
              {
                "label": "Midpoint",
                "latex": "M = \\frac{\\text{Ask} + \\text{Bid}}{2}"
              },
              {
                "label": "Relative spread",
                "latex": "\\text{Relative spread} = \\frac{\\text{Ask} - \\text{Bid}}{M}"
              },
              {
                "label": "Effective spread",
                "latex": "\\text{Effective spread} = 2 \\times \\lvert P_{\\text{trade}} - M \\rvert",
                "where": [
                  "\\(P_{\\text{trade}}\\): price of the actual fill",
                  "\\(M\\): midpoint at the time of the trade"
                ]
              }
            ]
          },
          {
            "type": "example",
            "title": "NSE quote: bid Rs 998, ask Rs 1,002",
            "given": "Bid Rs 998, ask Rs 1,002. Your market buy order fills at Rs 1,003 (illustrative fill).",
            "steps": [
              "Spread = 1,002 - 998 = Rs 4. A buyer who sells at once loses Rs 4 a share.",
              "Midpoint = (1,002 + 998) / 2 = Rs 1,000.",
              "Relative spread = 4 / 1,000 = 0.4%.",
              "Effective spread = 2 × |1,003 - 1,000| = Rs 6, or 0.6% of the midpoint."
            ],
            "result": "Quoted cost 0.4%. Actual cost 0.6%, because the fill drifted off the quote."
          },
          {
            "type": "list",
            "label": "Which spread to use",
            "items": [
              "<b>Relative spread:</b> compare a Rs 50 stock with a Rs 50,000 stock.",
              "<b>Effective spread:</b> audit the true cost of an actual fill."
            ]
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "The smallest rupee spread is the most expensive once you divide by price",
            "caption": "Three quotes. The middle one is the NSE example. The other two are illustrative stocks at Rs 50 and Rs 50,000.",
            "conceptIds": [
              "c.relative-spread",
              "c.bid-ask-spread"
            ],
            "alt": "Relative spreads: 2% for Rs 1 on Rs 50, 0.4% for Rs 4 on Rs 1,000, and 0.04% for Rs 20 on Rs 50,000. The Rs 50 stock costs the most to trade.",
            "params": {
              "categories": [
                "Rs 50 stock, Rs 1 spread",
                "Rs 1,000 stock, Rs 4 spread",
                "Rs 50,000 stock, Rs 20 spread"
              ],
              "values": [
                2,
                0.4,
                0.04
              ],
              "highlight": "Rs 50 stock, Rs 1 spread",
              "role": "risk",
              "format": "pct",
              "digits": 2,
              "xLabel": "Relative spread (% of midpoint)"
            }
          },
          {
            "type": "mistakes",
            "items": [
              "Divide by the midpoint, not by the bid or the ask.",
              "The effective spread can be larger than the quoted spread, mainly on large or stressed fills.",
              "A narrow spread in rupees can still be a wide spread in percent. Compare stocks with the relative spread."
            ]
          }
        ]
      },
      {
        "id": "w04-why-spreads",
        "conceptIds": [
          "c.spread-components",
          "c.glosten-milgrom"
        ],
        "heading": "The spread pays dealers for three costs",
        "takeaway": "A dealer widens the spread to cover the cost of processing orders, the risk of holding stock, and trades with better-informed people.",
        "builds": {
          "id": "c.adverse-selection",
          "text": "Adverse selection means that the other side knows more than you. Here it is the third cost of a dealer."
        },
        "blocks": [
          {
            "type": "compare",
            "label": "Three costs behind the spread",
            "headers": [
              "Source",
              "What the dealer fears",
              "Effect"
            ],
            "rows": [
              [
                "Order processing",
                "Fixed cost of each trade",
                "A floor under the spread"
              ],
              [
                "Inventory holding",
                "Price falls while it holds stock",
                "Wider spread in volatile stocks"
              ],
              [
                "Adverse selection",
                "Trading with an insider",
                "Wider spread when news is near"
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Dealers give immediacy, and immediacy has a cost. The spread is not a coincidence. It is the price of liquidity."
          },
          {
            "type": "text",
            "label": "Glosten-Milgrom logic",
            "text": "The dealer cannot tell informed traders from uninformed ones. Thus the dealer widens the spread to protect itself."
          },
          {
            "type": "mistakes",
            "items": [
              "In Glosten-Milgrom, more information asymmetry means a wider spread. The spread is also a signal of hidden information.",
              "Adverse selection here is the trading version of the week 1 idea: the other side knows more than you."
            ]
          }
        ]
      },
      {
        "id": "w04-order-book",
        "conceptIds": [
          "c.limit-order-book"
        ],
        "heading": "The order book shows how much a big order will cost",
        "takeaway": "The limit order book lists the waiting buy and sell orders at each price. A large order that uses many levels pays more.",
        "blocks": [
          {
            "type": "visual",
            "widget": "bar",
            "title": "A Rs 1 gap at the top and thousands of shares at each level make a deep book",
            "caption": "NSE order book snapshot from the lesson. Asks are above, bids below. Best bid Rs 1,001, best ask Rs 1,002: spread Rs 1.",
            "conceptIds": [
              "c.limit-order-book",
              "c.liquidity-dimensions"
            ],
            "alt": "Order book bars. Asks: 12,000 shares at Rs 1,003 and 9,000 at Rs 1,002. Bids: 8,000 at Rs 1,001 and 10,000 at Rs 1,000. Best bid Rs 1,001, best ask Rs 1,002, spread Rs 1.",
            "params": {
              "categories": [
                "Ask Rs 1,003",
                "Ask Rs 1,002 (best ask)",
                "Bid Rs 1,001 (best bid)",
                "Bid Rs 1,000"
              ],
              "values": [
                12000,
                9000,
                8000,
                10000
              ],
              "highlight": "Ask Rs 1,002 (best ask)",
              "role": "market",
              "format": "num",
              "digits": 0,
              "xLabel": "Resting quantity (shares)"
            }
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Electronic markets such as the NSE show the book to everyone. The best bid is the highest waiting buy price. The best ask is the lowest waiting sell price. A deep book fills large orders with little <b>slippage</b>, the extra cost above the best quote. Thin levels let a modest order jump the price."
          },
          {
            "type": "example",
            "title": "A market buy of 15,000 shares walks up the book",
            "given": "Asks: 9,000 at Rs 1,002 and 12,000 at Rs 1,003. Bids: 8,000 at Rs 1,001 and 10,000 at Rs 1,000.",
            "steps": [
              "Spread = 1,002 - 1,001 = Rs 1. Midpoint = Rs 1,001.50.",
              "Fill 9,000 shares at Rs 1,002 = Rs 90,18,000.",
              "Fill the other 6,000 shares at Rs 1,003 = Rs 60,18,000.",
              "Average price = 1,50,36,000 / 15,000 = Rs 1,002.40.",
              "Effective spread = 2 × |1,002.40 - 1,001.50| = Rs 1.80."
            ],
            "result": "Slippage is Rs 0.40 a share above the best ask. The effective spread is Rs 1.80, not the quoted Rs 1."
          },
          {
            "type": "mistakes",
            "items": [
              "Depth at the best quotes is only 8,000 (bid) and 9,000 (ask). Breadth counts the levels below and above.",
              "The 15,000-share example uses the lesson's book. The order size is illustrative."
            ]
          }
        ]
      },
      {
        "id": "w04-liquidity-measures",
        "conceptIds": [
          "c.turnover-ratio",
          "c.amihud-illiquidity"
        ],
        "heading": "Volume and price impact show what the spread misses",
        "takeaway": "The spread prices the smallest trade. The turnover ratio and the Amihud illiquidity measure look at volume and price impact for larger trades.",
        "builds": {
          "id": "c.bid-ask-spread",
          "text": "The spread measures the cost of the smallest trade. This section adds measures for volume and price impact."
        },
        "blocks": [
          {
            "type": "formula",
            "items": [
              {
                "label": "Turnover ratio",
                "latex": "\\text{Turnover} = \\frac{\\text{Trading volume}}{\\text{Shares outstanding}}"
              },
              {
                "label": "Amihud ILLIQ",
                "latex": "ILLIQ = \\frac{1}{T} \\sum_{t=1}^{T} \\frac{\\lvert R_{t} \\rvert}{\\text{Volume}_{t}}",
                "where": [
                  "\\(R_t\\): return on day t",
                  "\\(\\text{Volume}_t\\): rupee volume on day t",
                  "\\(T\\): number of days"
                ]
              }
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "The <b>turnover ratio</b> shows how much of a stock trades in a period. The <b>Amihud measure</b> (ILLIQ) averages the absolute return per rupee of volume over T days. No single number tells the whole story."
          },
          {
            "type": "example",
            "title": "Two stocks over three days (illustrative numbers)",
            "given": "Stock A: returns 1%, -2%, 1.5% on volumes Rs 100, 200, 150 crore. Stock B: returns 3%, -4%, 2% on volumes Rs 1, 2, 0.5 crore.",
            "steps": [
              "Stock A: 1/100 = 0.01, 2/200 = 0.01, 1.5/150 = 0.01.",
              "ILLIQ of A = (0.01 + 0.01 + 0.01) / 3 = 0.01% per Rs crore.",
              "Stock B: 3/1 = 3, 4/2 = 2, 2/0.5 = 4.",
              "ILLIQ of B = (3 + 2 + 4) / 3 = 3% per Rs crore.",
              "Turnover check: 50 lakh shares traded out of 10 crore outstanding = 5,000,000 / 100,000,000 = 5%."
            ],
            "result": "Each rupee of trading moves B 300 times as much as A. B is far less liquid."
          },
          {
            "type": "compare",
            "label": "Read the direction before you compare. Kyle's lambda comes later this week.",
            "headers": [
              "Measure",
              "Higher value means",
              "Best for"
            ],
            "rows": [
              [
                "Bid-ask spread",
                "Less liquid",
                "Quick check of a quote"
              ],
              [
                "Relative spread",
                "Less liquid",
                "Comparing assets"
              ],
              [
                "Effective spread",
                "Costlier fill",
                "Auditing real fills"
              ],
              [
                "Turnover ratio",
                "More liquid",
                "Participation"
              ],
              [
                "Amihud ILLIQ",
                "Less liquid",
                "Long-horizon studies"
              ],
              [
                "Kyle's lambda",
                "Less liquid",
                "Modelling price impact"
              ],
              [
                "Book depth",
                "More liquid",
                "Execution design"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Turnover and book depth rise with liquidity. Spreads, Amihud ILLIQ, and Kyle's lambda rise with illiquidity. Read the direction before you compare.",
              "Use absolute returns in Amihud. A -4% day counts as 4."
            ]
          }
        ],
        "background": "Amihud uses the daily return from week 5. Weeks 11 to 13 compute measures like these from market data."
      },
      {
        "id": "w04-liquidity-premium",
        "conceptIds": [
          "c.liquidity-premium",
          "c.flight-to-liquidity"
        ],
        "heading": "Illiquid assets must pay more, and a crisis sends capital to liquidity",
        "takeaway": "Investors want extra return for an asset that is hard to sell. In a crisis, capital runs to the most liquid assets.",
        "builds": {
          "id": "c.liquidity",
          "text": "A hard-to-sell asset has low liquidity. The premium is the price of that weakness."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "The <b>liquidity premium</b> is the extra return that an illiquid asset must pay for the difficulty of exit. <b>Flight to liquidity</b> is what risk-averse capital does in a crisis: it runs to Treasury securities. The rule: higher illiquidity, higher required return."
          },
          {
            "type": "list",
            "label": "Who pays the premium and what happens in a stress event",
            "items": [
              "Small-cap stocks, corporate bonds, emerging market securities, and private credit pay it. Patient capital earns it.",
              "In a stress event, spreads widen, depth evaporates, and dealers pull their quotes."
            ]
          },
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "In a crisis, liquidity vanishes and capital runs to Treasuries",
            "caption": "The chain of a flight to liquidity, as the lesson describes it.",
            "conceptIds": [
              "c.flight-to-liquidity",
              "c.liquidity"
            ],
            "alt": "A stress event widens spreads, then depth evaporates and dealers pull quotes, then capital rushes into Treasury securities and away from risky assets.",
            "code": "flowchart TD\n  A[\"Stress event\"] --> B[\"Spreads widen\"]\n  B --> C[\"Depth evaporates\"]\n  C --> D[\"Dealers pull quotes\"]\n  D --> E[\"Capital rushes to Treasuries\"]\n  class A,B,C,D ctx\n  class E safe"
          },
          {
            "type": "example",
            "title": "September 2008, the morning after Lehman",
            "steps": [
              "Bid-ask spreads on corporate bonds jumped from a few hundredths of a percent to several percentage points.",
              "Institutions with billions in assets were not able to sell at any price.",
              "The Federal Reserve injected $1.5 trillion to restore trading, not only to cut rates."
            ],
            "result": "It was a liquidity problem, not a price problem. Without liquidity, a price is only a number on a screen."
          },
          {
            "type": "mistakes",
            "items": [
              "Even high-quality assets can become untradable when liquidity vanishes. Diversification on paper is not enough.",
              "The liquidity premium is a reward for illiquidity, not for liquidity."
            ]
          }
        ],
        "background": "Week 8 adds the liquidity premium as one layer of a bond's yield. Week 5 explains the general risk-return trade-off behind it. In a crisis, the ability to exit can matter more than the position."
      },
      {
        "id": "w04-price-discovery",
        "conceptIds": [
          "c.information-to-price",
          "c.information-asymmetry-trading",
          "c.kyle-model"
        ],
        "heading": "Information moves prices, and unequal information widens spreads",
        "takeaway": "Price discovery turns information into prices. When some traders know more than others, spreads widen and depth falls.",
        "builds": {
          "id": "c.price-discovery",
          "text": "Week 1 named price discovery. This section shows the mechanism inside the market."
        },
        "blocks": [
          {
            "type": "compare",
            "label": "Four sources that drive prices towards fundamentals",
            "headers": [
              "Source",
              "Example"
            ],
            "rows": [
              [
                "Public announcements",
                "A company news release"
              ],
              [
                "Earnings reports",
                "Infosys results on the NSE"
              ],
              [
                "Macroeconomic data",
                "RBI rate decisions, inflation, GDP"
              ],
              [
                "Trading itself",
                "The order flow of buyers and sellers"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Four results of unequal information",
            "items": [
              "Adverse selection for dealers.",
              "Wider spreads.",
              "Lower depth.",
              "A disadvantage for retail investors."
            ]
          },
          {
            "type": "text",
            "label": "Kyle model (1985)",
            "text": "An informed trader hides among noise traders, who trade without special news. The market maker sees only the net order flow Q and moves the price in proportion. <b>Kyle's lambda</b> is the price impact coefficient. A large lambda means a less liquid market."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Kyle's lambda",
                "latex": "\\Delta P = \\lambda Q",
                "where": [
                  "\\(\\Delta P\\): price change",
                  "\\(\\lambda\\): price impact coefficient",
                  "\\(Q\\): signed net order flow (buys minus sells)"
                ]
              }
            ]
          },
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "In the Kyle model, the order flow itself carries the information",
            "caption": "The three participants of the Kyle model. The market maker cannot see who sent each order.",
            "conceptIds": [
              "c.kyle-model",
              "c.information-asymmetry-trading"
            ],
            "alt": "Orders from the informed trader and from noise traders combine into one net order flow. The market maker sees only that flow and changes the price by lambda times the flow.",
            "code": "flowchart TD\n  I[\"Informed trader\"] --> Q[\"Net order flow Q\"]\n  N[\"Noise traders\"] --> Q\n  Q --> M[\"Market maker\"]\n  M --> P[\"Price change: lambda times Q\"]\n  class I,N,M,P ctx\n  class Q mkt"
          },
          {
            "type": "example",
            "title": "Same order flow, two markets (illustrative numbers)",
            "given": "Net buying Q = +20,000 shares. Liquid stock: lambda = Rs 0.0001 a share. Illiquid stock: lambda = Rs 0.001 a share.",
            "steps": [
              "Liquid stock: \\(\\Delta P\\) = 0.0001 × 20,000 = Rs 2.",
              "Illiquid stock: \\(\\Delta P\\) = 0.001 × 20,000 = Rs 20."
            ],
            "result": "Ten times the lambda gives ten times the price impact for the same flow."
          },
          {
            "type": "mistakes",
            "items": [
              "The transcript dates the former CFO's guilty plea to 23 January 2006. Enron collapsed in 2001, and its former CFO pleaded guilty in January 2004.",
              "Noise traders are essential to the Kyle model. They give the informed trader cover."
            ]
          }
        ],
        "background": "Enron's price began to fall weeks before the public news. It later fell from $90 to less than $1. Options markets and short sellers priced the distress first."
      },
      {
        "id": "w04-emh",
        "conceptIds": [
          "c.efficient-market-hypothesis",
          "c.efficiency-vs-liquidity"
        ],
        "heading": "How much do prices already know? The efficient market hypothesis",
        "takeaway": "The efficient market hypothesis (EMH) has three forms. Each stronger form says that prices already hold more information.",
        "builds": {
          "id": "c.market-efficiency",
          "text": "Week 1 defined market efficiency. This section splits it into three forms."
        },
        "blocks": [
          {
            "type": "visual",
            "widget": "table",
            "title": "Each stronger form of efficiency rules out a deeper trading edge",
            "caption": "The three forms of the efficient market hypothesis from the lesson.",
            "conceptIds": [
              "c.efficient-market-hypothesis",
              "c.insider-trading"
            ],
            "alt": "Weak form: past prices are priced in, so technical analysis fails. Semi-strong form: all public information is priced in, so fundamental analysis has no consistent edge. Strong form: all information is priced in, which rarely holds.",
            "headers": [
              "Form",
              "Prices reflect",
              "Edge that fails"
            ],
            "rows": [
              [
                "Weak",
                "Past prices",
                "Technical analysis"
              ],
              [
                "Semi-strong",
                "All public information",
                "Fundamental analysis"
              ],
              [
                "Strong",
                "Public and private information",
                "Even inside information"
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Eugene Fama asks how fully prices reflect what is known. The weak form mostly holds. The semi-strong form is the most tested. The strong form rarely holds."
          },
          {
            "type": "list",
            "label": "Liquidity and efficiency",
            "items": [
              "Liquidity helps efficiency: it lowers frictions, raises participation, and speeds up pricing.",
              "It does not guarantee efficiency. Noise trading, fragmented venues, algorithmic distortions, and hidden orders in dark pools distort even deep markets.",
              "A liquid market that is also fair, transparent, and well regulated discovers prices best."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Liquid and efficient are not the same. Noise traders add liquidity without adding accuracy.",
              "The strong form is a benchmark, not reality. Insider trading laws exist because private information can beat the market.",
              "The forms nest: semi-strong includes weak, and strong includes both."
            ]
          }
        ],
        "background": "In week 5, the efficient-market idea supports passive investing in the market portfolio."
      },
      {
        "id": "w04-market-structure",
        "conceptIds": [
          "c.market-structure",
          "c.exchange-designs",
          "c.nasdaq",
          "c.ecn"
        ],
        "heading": "Market structure decides the price you pay",
        "takeaway": "The same share can trade on an exchange, through dealers, or in a private deal. Each route has its own price, speed, and cost.",
        "blocks": [
          {
            "type": "list",
            "label": "Four routes to a trade",
            "items": [
              "<b>Exchanges</b> (NSE, BSE, NYSE): only members trade. Each listed stock has a DMM on the NYSE.",
              "<b>OTC dealer networks:</b> competing dealers quote bids and asks, and the spread is their profit. <b>NASDAQ</b> is famous as an exchange, but it is technically an OTC dealer quotation network.",
              "<b>Direct trading:</b> large institutions trade blocks with each other, off the exchange.",
              "<b>Electronic communication network (ECN):</b> Instinet and Archipelago match investor orders directly and bypass dealers. ECNs trade around the clock, with spreads often near zero."
            ]
          },
          {
            "type": "compare",
            "label": "Three exchange designs",
            "headers": [
              "Exchange",
              "Design"
            ],
            "rows": [
              [
                "NYSE",
                "Hybrid: DMMs plus electronic matching. Moderate transparency. Specialist obligations drive the spread. Liquidity is strong in blue chips."
              ],
              [
                "NASDAQ",
                "Dealer-driven: many dealers compete. Lower transparency. Dealer competition drives the spread and the liquidity."
              ],
              [
                "NSE India",
                "Electronic and order-driven: an automatic order book. Highest transparency, because the full book is visible. Book depth drives the spread. Liquidity is high in large caps."
              ]
            ]
          },
          {
            "type": "list",
            "label": "NASDAQ reforms",
            "items": [
              "1987: the small order execution system (SOES) auto-filled small orders. ECNs came next.",
              "1997: a rule made NASDAQ display all customer limit orders. Spreads narrowed."
            ]
          },
          {
            "type": "example",
            "title": "6 May 2010: the flash crash",
            "steps": [
              "At 2:45 pm in New York, the Dow fell nearly 1,000 points in 14 minutes.",
              "Procter & Gamble briefly traded at 1 cent a share. Within minutes, prices bounced back.",
              "The cause was not a recession or a war. It was algorithms, order types, and fragmented venues interacting."
            ],
            "result": "Market structure can make the difference between order and chaos."
          },
          {
            "type": "mistakes",
            "items": [
              "ECNs have low transparency, because they can hold hidden orders. They also fragment the market.",
              "The transcript drops the hour. The steepest fall came at about 2:45 pm.",
              "Under the Kyle lens, every order on the NSE leaves a footprint, because the full book is visible."
            ]
          }
        ],
        "background": "The same Infosys share can trade on the NSE, through dealers, or in a private block deal, each at a slightly different price. Structure equals outcome."
      },
      {
        "id": "w04-trading-costs",
        "conceptIds": [
          "c.trading-costs",
          "c.market-competition-reforms"
        ],
        "heading": "Trading costs include a hidden part",
        "takeaway": "Trading costs have two parts. Explicit costs show on the broker bill. Implicit costs are hidden and often larger.",
        "blocks": [
          {
            "type": "compare",
            "headers": [
              "Cost",
              "Type",
              "Visible?"
            ],
            "rows": [
              [
                "Broker commission",
                "Explicit",
                "Yes, fully disclosed"
              ],
              [
                "Bid-ask spread",
                "Implicit",
                "No"
              ],
              [
                "Price impact",
                "Implicit",
                "No"
              ],
              [
                "Payment for order flow",
                "Implicit conflict",
                "No"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Where the hidden costs come from",
            "items": [
              "The bid-ask spread, which you cross on entry and on exit.",
              "Price impact: a large order moves the price against you before the fill ends.",
              "Payment for order flow: a broker gets a rebate for routing your order, which is a conflict of interest."
            ]
          },
          {
            "type": "list",
            "label": "Reforms that cut costs",
            "items": [
              "<b>Intermarket Trading System (ITS):</b> links exchanges and routes each order to the best price.",
              "<b>Decimalisation (2001):</b> 1-cent ticks replaced 1/8-dollar ticks. Spreads collapsed."
            ]
          },
          {
            "type": "example",
            "title": "What decimalisation did to the minimum tick",
            "steps": [
              "Old minimum tick = 1/8 dollar = 12.5 cents.",
              "New minimum tick = 1 cent.",
              "1 / 12.5 = 0.08. The smallest possible spread fell to 8% of its old size."
            ],
            "result": "Finer prices let competition squeeze spreads. Dealer revenues came under pressure."
          },
          {
            "type": "mistakes",
            "items": [
              "A zero-commission broker is not a zero-cost broker. The spread and price impact remain.",
              "Competition through linkage (ITS), electronification (ECNs), and finer pricing (decimalisation) lowered costs for small investors."
            ]
          }
        ],
        "background": "Full-service brokers charge more for advice and research. Discount brokers such as Zerodha and Groww give low-cost execution only. Competition between NYSE, NASDAQ, and ECNs drove costs down for every investor."
      },
      {
        "id": "w04-margin",
        "conceptIds": [
          "c.margin-trading"
        ],
        "heading": "Margin trading magnifies gains and losses",
        "takeaway": "Margin trading means buying shares partly with money that the broker lends. A fall in the share price hits your own money harder.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "You borrow part of the price from the broker. This is a broker's call loan. Your own money is the equity in the account. This <b>leverage</b> lets you hold more shares than your cash buys."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Percent margin",
                "latex": "\\text{Margin} = \\frac{\\text{Equity in account}}{\\text{Value of securities}}",
                "where": [
                  "Equity = value of securities - loan"
                ]
              }
            ]
          },
          {
            "type": "example",
            "title": "Rs 1,00,000 of shares with Rs 40,000 borrowed",
            "given": "Shares worth Rs 1,00,000. Loan from the broker Rs 40,000. The shares then fall to Rs 70,000.",
            "steps": [
              "Equity at the start = 1,00,000 - 40,000 = Rs 60,000.",
              "Margin at the start = 60,000 / 1,00,000 = 60%.",
              "After the fall, equity = 70,000 - 40,000 = Rs 30,000. The loan stays the same.",
              "Margin after the fall = 30,000 / 70,000 = 42.9%, about 43%.",
              "The shares fell 30%. Your equity fell (60,000 - 30,000) / 60,000 = 50%."
            ],
            "result": "A 30% fall in the shares cuts your own money in half."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "A 30% fall in the shares wipes out half of the investor's equity",
            "caption": "The margin example from the lesson, with the corrected starting value of Rs 1,00,000.",
            "conceptIds": [
              "c.margin-trading"
            ],
            "alt": "Two bars. The value of the shares falls 30%. The investor's equity falls 50%, because the Rs 40,000 loan does not fall.",
            "params": {
              "categories": [
                "Value of shares",
                "Investor equity"
              ],
              "values": [
                -30,
                -50
              ],
              "highlight": "Investor equity",
              "role": "risk",
              "format": "pct",
              "digits": 0,
              "xLabel": "Change after the fall (%)"
            }
          },
          {
            "type": "list",
            "label": "Margin rules",
            "items": [
              "In the US, the Federal Reserve Board sets the initial margin at 50%.",
              "If margin falls below the maintenance level, the broker makes a <b>margin call</b>. You must add money, or the broker sells your shares."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The transcript says Rs 1,000,000 of shares. The numbers work only for Rs 1,00,000 (one lakh): 60,000 / 1,00,000 = 60%.",
              "The loan does not shrink when the price falls. All of the loss comes out of your equity.",
              "A margin call forces a sale at the worst moment. Discipline beats leverage."
            ]
          }
        ],
        "background": "Week 10 uses the same ideas for futures: leverage, maintenance margin, and margin calls, settled daily through mark-to-market."
      },
      {
        "id": "w04-short-selling",
        "conceptIds": [
          "c.short-selling"
        ],
        "heading": "A short seller gains when the price falls and risks an unlimited loss",
        "takeaway": "A short seller borrows shares, sells them, and buys them back later. The gain stops at the sale price. The loss has no limit.",
        "blocks": [
          {
            "type": "steps",
            "label": "A short sale",
            "items": [
              "<b>Borrow</b> the shares from the broker's inventory or another lender.",
              "<b>Sell</b> the borrowed shares at the market price.",
              "Pay any dividend to the lender, and post margin.",
              "<b>Cover:</b> buy the shares back and return them."
            ]
          },
          {
            "type": "example",
            "title": "Short 100 shares at Rs 500 (illustrative numbers)",
            "given": "Borrow and sell 100 shares at Rs 500. Proceeds Rs 50,000.",
            "steps": [
              "Price falls to Rs 420. Cover cost = 100 × 420 = Rs 42,000.",
              "Gain = 50,000 - 42,000 = Rs 8,000, before dividends and fees.",
              "Price rises to Rs 650 instead. Cover cost = 100 × 650 = Rs 65,000.",
              "Loss = 65,000 - 50,000 = Rs 15,000. Each extra rupee of price adds Rs 100 of loss."
            ],
            "result": "The gain stops at Rs 50,000 (price at zero). The loss has no limit."
          },
          {
            "type": "visual",
            "widget": "line",
            "title": "A short gains Rs 500 a share at most, but its loss grows with every rupee of rise",
            "caption": "Profit or loss per share at the close of the position, for a short sale and a purchase, both at Rs 500.",
            "conceptIds": [
              "c.short-selling"
            ],
            "alt": "Two straight lines crossing at Rs 500. The short seller gains up to Rs 500 if the price falls to zero and loses Rs 500 at Rs 1,000, with no limit above. The buyer is the mirror image.",
            "params": {
              "x": [
                0,
                250,
                500,
                750,
                1000
              ],
              "series": [
                {
                  "label": "Short seller",
                  "values": [
                    500,
                    250,
                    0,
                    -250,
                    -500
                  ],
                  "role": "risk"
                },
                {
                  "label": "Buyer",
                  "values": [
                    -500,
                    -250,
                    0,
                    250,
                    500
                  ],
                  "role": "context"
                }
              ],
              "xLabel": "Share price when the position closes (Rs)",
              "yLabel": "Profit or loss per share (Rs)",
              "yFormat": "rs",
              "emphasis": 0
            }
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Without short sellers, only optimists trade. Short selling lets bearish views into prices. The <b>uptick rule</b> allows a short sale only after a price rise. It stops waves of shorts from pushing a falling stock down faster."
          },
          {
            "type": "mistakes",
            "items": [
              "A buyer can lose at most the money invested. A short seller's loss is theoretically unlimited.",
              "Borrowing limits, margin rules, and exchange controls bound the short position."
            ]
          }
        ]
      },
      {
        "id": "w04-clearing",
        "conceptIds": [
          "c.clearing-settlement-process"
        ],
        "heading": "A trade is final only after five steps",
        "takeaway": "Clearing works out who owes what. Settlement moves the cash and the shares. A trade is complete only after both.",
        "blocks": [
          {
            "type": "steps",
            "label": "The five steps",
            "items": [
              "<b>Execution:</b> the buyer, seller, price, and quantity are locked in on a timestamped record.",
              "<b>Matching:</b> both brokers match the security, the price, and the counterparty. Any mismatch is a break.",
              "<b>Clearing and netting:</b> the clearing house offsets all buy and sell obligations in each stock.",
              "<b>Settlement:</b> the buyer delivers cash and the seller delivers shares. India does this on T+1, the next working day.",
              "<b>Finality:</b> the depository records the transfer. Ownership is now irrevocable."
            ]
          },
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "A trade becomes final only after clearing, netting, and settlement on T+1",
            "caption": "The life of an equity trade in India, from order to finality.",
            "conceptIds": [
              "c.clearing-settlement-process",
              "c.clearing-corporation",
              "c.settlement-cycle"
            ],
            "alt": "An order executes on the exchange, is matched, and is cleared and netted by the central counterparty. It settles on T+1, and the depository records it as final.",
            "code": "flowchart TD\n  A[\"Order: investor to broker\"] --> B[\"Execution on the exchange\"]\n  B --> C[\"Matching: security, price, party\"]\n  C --> D[\"Clearing and netting by the CCP\"]\n  D --> E[\"Settlement on T+1: cash for shares\"]\n  E --> F[\"Finality: depository records the transfer\"]\n  class A,B,C,E,F ctx\n  class D safe"
          },
          {
            "type": "example",
            "title": "Netting at Zerodha",
            "given": "On one day, Zerodha clients buy 1,00,000 Infosys shares and sell 95,000 Infosys shares.",
            "steps": [
              "Gross movement = 1,00,000 + 95,000 = 1,95,000 shares (1.95 lakh).",
              "Net movement = 1,00,000 - 95,000 = 5,000 shares.",
              "Saving = 1,90,000 / 1,95,000 = 97.4% fewer shares move."
            ],
            "result": "Only 5,000 net shares change hands."
          },
          {
            "type": "mistakes",
            "items": [
              "The transcript dates Black Monday to November 1987. Black Monday was 19 October 1987. The Dow lost about 22% in one day, and settlement nearly failed.",
              "Matching needs three items to agree: security, price, and counterparty."
            ]
          }
        ],
        "background": "In the US, the consolidated tape is the timestamped record of execution. Week 3 introduced the clearing house for futures. Week 10 adds daily mark-to-market through the same clearing house."
      },
      {
        "id": "w04-ccp",
        "conceptIds": [
          "c.clearing-corporation",
          "c.depository"
        ],
        "heading": "A central counterparty stands between every buyer and seller",
        "takeaway": "A central counterparty (CCP) becomes the buyer to every seller and the seller to every buyer. It honours the trade if one side defaults.",
        "builds": {
          "id": "c.clearing-settlement-process",
          "text": "The CCP does the clearing and netting step. The depository does the finality step."
        },
        "blocks": [
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "The buyer and the seller never face each other, only the central counterparty",
            "caption": "The CCP stands in the middle of every trade and guarantees both sides. The depository records the transfer.",
            "conceptIds": [
              "c.clearing-corporation",
              "c.depository"
            ],
            "alt": "The buyer sends cash to the central counterparty NSCCL and gets shares from it. The seller sends shares to the CCP and gets cash from it. The depository updates the demat accounts.",
            "code": "flowchart TD\n  B[\"Buyer\"] <-->|\"cash for shares\"| C[\"CCP: NSCCL\"]\n  S[\"Seller\"] <-->|\"shares for cash\"| C\n  C --> D[\"Depository: NSDL or CDSL\"]\n  class B,S,D ctx\n  class C safe"
          },
          {
            "type": "compare",
            "label": "Roles in India and the US",
            "headers": [
              "Role",
              "India",
              "US"
            ],
            "rows": [
              [
                "Central counterparty (CCP)",
                "NSCCL, for NSE trades",
                "NSCC"
              ],
              [
                "Depository (holds shares in demat accounts)",
                "NSDL and CDSL",
                "DTCC"
              ]
            ]
          },
          {
            "type": "list",
            "label": "What the CCP and the depository do",
            "items": [
              "The CCP steps in between buyer and seller. Each side faces only the CCP.",
              "The CCP nets obligations, so far less cash and fewer shares move.",
              "At settlement, the depository moves the shares between demat accounts and records the new owner."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The CCP removes counterparty risk for the investor. It does not remove market risk: prices can still fall.",
              "Post-2008 reform applied the same CCP idea to standardised OTC derivatives."
            ]
          }
        ],
        "background": "Without a CCP, you would worry if a stranger can deliver. With a CCP, counterparty risk is no longer a worry for the investor."
      },
      {
        "id": "w04-settlement-cycle",
        "conceptIds": [
          "c.settlement-cycle"
        ],
        "heading": "India settles equity trades on T+1",
        "takeaway": "T+1 means settlement on the next working day after the trade. A shorter cycle gives each side less time to fail.",
        "builds": {
          "id": "c.clearing-settlement-process",
          "text": "Settlement is step 4 of the five steps. This section times that step."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "The <b>settlement cycle</b> is the time from the trade date (T) to settlement. Count working days. Weekends and exchange holidays do not count. India moved to T+1 in January 2023. Until settlement, each side is exposed to the other."
          },
          {
            "type": "example",
            "title": "When does a Friday trade settle?",
            "given": "You buy shares on the NSE on Friday, 4 December 2026. Monday, 7 December, is a working day.",
            "steps": [
              "Trade date T = Friday, 4 December.",
              "Saturday and Sunday are not working days.",
              "T+1 = the next working day = Monday, 7 December.",
              "Under the old T+2 cycle, settlement would be Tuesday, 8 December."
            ],
            "result": "The shares reach your demat account on Monday, 7 December."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "Settlement shrank from five days to one, and India reached T+1 before the US",
            "caption": "Settlement cycles from the lesson. India moved to T+1 in January 2023, the US in 2024.",
            "conceptIds": [
              "c.settlement-cycle"
            ],
            "alt": "Bars of settlement days: US before 1995 five days, 1995 to 2017 three days, 2017 to 2024 two days, from 2024 one day. India from January 2023 one day.",
            "params": {
              "categories": [
                "US before 1995",
                "US 1995 to 2017",
                "US 2017 to 2024",
                "US from 2024",
                "India from January 2023"
              ],
              "values": [
                5,
                3,
                2,
                1,
                1
              ],
              "highlight": "India from January 2023",
              "role": "market",
              "format": "num",
              "digits": 0,
              "xLabel": "Working days from trade to settlement (T+n)"
            }
          },
          {
            "type": "mistakes",
            "items": [
              "The week Introduction and Summary mention same-day and T+2 settlement. The clearing lesson says that India settles on T+1 since January 2023. Use T+1.",
              "T+1 counts working days, not calendar days."
            ]
          }
        ],
        "background": "US history: T+5 before 1995, then T+3, then T+2 in 2017, then T+1 in 2024."
      },
      {
        "id": "w04-guardrails",
        "conceptIds": [
          "c.securities-acts",
          "c.insider-trading",
          "c.circuit-breaker"
        ],
        "heading": "Laws and halts protect trust in the market",
        "takeaway": "Securities laws police unequal information. Circuit breakers pause trading to slow panic. Both protect trust in the market.",
        "blocks": [
          {
            "type": "compare",
            "headers": [
              "Rule",
              "Market",
              "Main idea"
            ],
            "rows": [
              [
                "Securities Act 1933",
                "Primary",
                "Give investors the facts and let them decide"
              ],
              [
                "Securities Exchange Act 1934",
                "Secondary",
                "Create the SEC, register brokers and dealers"
              ],
              [
                "Insider trading law",
                "Secondary",
                "Ban trades on material non-public information"
              ],
              [
                "Circuit breaker",
                "Secondary",
                "Halt trading after a large index fall"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Three guardrails",
            "items": [
              "<b>Securities laws:</b> the 1933 Act needs full disclosure and a prospectus for a new issue. The 1934 Act created the SEC and made every broker and dealer register.",
              "<b>Insider trading:</b> trading on material non-public information held by officers, directors, or major shareholders. It is a crime, with fines, loss of gains, and prison.",
              "<b>Circuit breaker:</b> if the index falls past preset limits, the exchange halts trading for a time. The pause stops panic cascades."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The insider definition is fuzzy. Suppliers, analysts, and consultants can also get material information through their work.",
              "Insider trading laws exist because strong-form efficiency rarely holds.",
              "In India, SEBI plays the role of the SEC. Exchange listing rules make companies disclose information on time."
            ]
          }
        ]
      },
      {
        "id": "w04-price-vs-value",
        "conceptIds": [
          "c.price-vs-value",
          "c.stock-value-from-dividends"
        ],
        "heading": "Price is what you pay, value is what you get",
        "takeaway": "Price is what you pay. Value is the benefit that you expect from an asset. Buy if the value is at least the price.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A buyer and a seller negotiate the price in the market. A share pays dividends while you hold it. Thus its value comes from its expected stream of future dividends. A bond's value comes from its interest and the return of the principal."
          },
          {
            "type": "example",
            "title": "A Rs 100 share and its dividends",
            "given": "You pay Rs 100 for a share. You expect dividends of Rs 5 next year, Rs 6 the year after, then Rs 6.5, and so on.",
            "steps": [
              "The Rs 100 is the price, agreed with the seller.",
              "The stream Rs 5, Rs 6, Rs 6.5, and onwards is the value that you expect to get.",
              "From week 5 onwards, the course uses the time value of money to compare the two."
            ],
            "result": "Buy if the value of the future dividends is at least the price."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Valuation is the gateway into core finance. The first principle of valuation is the time value of money.",
              "Valuation does not start from a future selling price, because each investor has a different horizon."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "A machine bought for Rs 10,000 has a price of Rs 10,000. Its value is the future benefit that it adds to the business."
            ]
          }
        ],
        "background": "Week 6 values an asset as the present value of its future cash flows. Week 7 owns the time value of money."
      }
    ]
  },
  "quick": {
    "keyIdeas": [
      "<b>Primary versus secondary market</b>: the company gets money only at the issue. Later trades create liquidity, not capital. Short needs use the money market and long needs use the capital market.",
      "A <b>stock exchange</b> is a central auction. The price forms where the highest bid meets the lowest ask. India has the BSE (Sensex, 30 stocks) and the NSE (Nifty 50). <b>SEBI</b> regulates both. The over-the-counter (OTC) market is a dealer network with bilateral prices and low transparency.",
      "Four <b>order types</b>: market (speed), limit (price), stop-loss (cap a loss), stop-buy (catch a breakout).",
      "<b>Market liquidity</b> needs speed and a fair price. The <b>dimensions of liquidity</b>: tightness, depth, breadth, immediacy, resiliency. Illiquid assets pay a liquidity premium.",
      "Measures: <b>bid-ask spread</b>, <b>relative spread</b> (divide by the midpoint), turnover ratio, Amihud illiquidity measure, Kyle's lambda. Higher spread, ILLIQ, or lambda means less liquid.",
      "<b>EMH</b>: weak form (past prices), semi-strong form (public information), strong form (all information, rarely holds). Live class: <b>price versus value</b>, and stock value from future dividends.",
      "<b>Trading costs</b> are explicit and implicit. <b>Margin trading</b> and short selling amplify risk. A short seller's loss is unlimited.",
      "The <b>clearing and settlement process</b> runs through a <b>central counterparty</b> on T+1. A trade is final only when the depository records it."
    ],
    "formulas": [
      {
        "label": "Bid-ask spread",
        "latex": "\\text{Spread} = \\text{Ask} - \\text{Bid}"
      },
      {
        "label": "Relative spread",
        "latex": "\\frac{\\text{Ask} - \\text{Bid}}{M}, \\qquad M = \\frac{\\text{Ask} + \\text{Bid}}{2}"
      },
      {
        "label": "Amihud ILLIQ",
        "latex": "\\frac{1}{T} \\sum_{t=1}^{T} \\frac{\\lvert R_{t} \\rvert}{\\text{Volume}_{t}}"
      },
      {
        "label": "Kyle's lambda",
        "latex": "\\Delta P = \\lambda Q"
      },
      {
        "label": "Percent margin",
        "latex": "\\text{Margin} = \\frac{\\text{Equity in account}}{\\text{Value of securities}}"
      }
    ],
    "traps": [
      "Fast is not liquid. A Rs 50,000 phone sold for Rs 500 sells fast but loses value.",
      "Divide the spread by the midpoint. Compare stocks with the relative spread, not the rupee spread.",
      "Higher Amihud ILLIQ or lambda means less liquid. Higher turnover means more liquid.",
      "The margin example is Rs 1,00,000, not Rs 1,000,000. The loan does not fall, so a 30% price fall cuts equity by 50%.",
      "A short seller's loss is unlimited. A buyer's loss stops at the money invested.",
      "India settles on T+1 working days, not T+2."
    ],
    "recall": [
      {
        "q": "Bid Rs 998, ask Rs 1,002. Find the spread and the relative spread.",
        "a": "Spread = Rs 4. Midpoint = Rs 1,000. Relative spread = 4 / 1,000 = 0.4%."
      },
      {
        "q": "You buy Rs 1,00,000 of shares with Rs 40,000 borrowed. The shares fall to Rs 70,000. What is your margin?",
        "a": "Equity = 70,000 - 40,000 = Rs 30,000. Margin = 30,000 / 70,000 = 42.9%, down from 60%."
      },
      {
        "q": "You buy an IPO share at Rs 100 and sell it to a friend for Rs 150. What does the company get?",
        "a": "Nothing. It got Rs 100 at the IPO. The resale is a secondary market trade."
      },
      {
        "q": "Clients buy 1,00,000 and sell 95,000 Infosys shares on one day. How many shares move after netting?",
        "a": "5,000 net shares, not 1.95 lakh."
      },
      {
        "q": "Which form of the EMH makes fundamental analysis useless, and which form rarely holds?",
        "a": "Semi-strong: all public information is in the price. Strong rarely holds, thus insider trading laws exist."
      }
    ]
  },
  "chains": [
    {
      "id": "w04-asymmetry-widens-spread",
      "title": "If more traders hold private information",
      "topic": "Markets and trading",
      "steps": [
        {
          "id": "c.information-asymmetry-trading",
          "label": "Information asymmetry",
          "dir": "up"
        },
        {
          "id": "c.glosten-milgrom",
          "label": "Adverse selection cost of the dealer",
          "dir": "up",
          "why": "The dealer cannot tell informed traders from uninformed ones. More of its trades lose money to insiders."
        },
        {
          "id": "c.bid-ask-spread",
          "label": "Bid-ask spread",
          "dir": "up",
          "via": "\\text{Spread} = \\text{Ask} - \\text{Bid}",
          "why": "The dealer lowers the bid and raises the ask to protect itself."
        },
        {
          "id": "c.relative-spread",
          "label": "Relative spread",
          "dir": "up",
          "via": "\\text{Relative spread} = \\frac{\\text{Ask} - \\text{Bid}}{M}",
          "why": "The midpoint stays about the same, so the cost in percent rises."
        },
        {
          "id": "c.kyle-model",
          "label": "Price impact \\(\\lambda\\)",
          "dir": "up",
          "via": "\\Delta P = \\lambda Q",
          "why": "The market maker reads more information into each order, so the same flow moves the price more."
        }
      ],
      "holds": "The fair value of the stock and the size of the order flow stay the same.",
      "trap": "A wider spread is not a fee that the exchange charges. It is the price that the dealer asks for the risk of an informed counterparty.",
      "exam": {
        "kind": "numerical",
        "q": "A dealer quotes the lecture book: bid Rs 998 and ask Rs 1,002. An illustrative wider quote is Rs 995 and Rs 1,005. Find the relative spread before and after. Illustrative lambda rises from Rs 0.0001 to Rs 0.001 a share. What is the price impact of a net buy of 20,000 shares before and after?",
        "a": "Before: spread = Rs 4, midpoint = Rs 1,000, relative spread = 4 / 1,000 = 0.4%. After: spread = Rs 10, midpoint = Rs 1,000, relative spread = 10 / 1,000 = 1.0%. Price impact before = 0.0001 × 20,000 = Rs 2. After = 0.001 × 20,000 = Rs 20. Trading now costs more, and the market is less liquid."
      }
    },
    {
      "id": "w04-order-size-walks-book",
      "title": "If the size of a market order rises",
      "topic": "Markets and trading",
      "steps": [
        {
          "id": "c.limit-order-book",
          "label": "Size of a market buy order",
          "dir": "up"
        },
        {
          "id": "c.liquidity-dimensions",
          "label": "Price levels that the order uses",
          "dir": "up",
          "why": "The depth at the best ask is limited. The rest of the order fills at the next, higher ask."
        },
        {
          "id": "c.effective-spread",
          "label": "Average fill price and effective spread",
          "dir": "up",
          "via": "\\text{Effective spread} = 2 \\times \\lvert P_{\\text{trade}} - M \\rvert",
          "why": "The average fill moves away from the midpoint."
        },
        {
          "id": "c.trading-costs",
          "label": "Implicit trading cost",
          "dir": "up",
          "why": "Price impact is an implicit cost. It does not show on the broker bill."
        },
        {
          "id": "c.market-impact",
          "label": "Market impact of the trade",
          "dir": "up",
          "why": "Week 13: a large order moves the price against the trader. Traders split large orders to control this cost."
        }
      ],
      "holds": "The order book, the quoted spread, and the midpoint stay the same.",
      "trap": "The quoted spread of Rs 1 is the cost of the smallest trade only. A large order pays the effective spread.",
      "exam": {
        "kind": "numerical",
        "q": "The NSE book has asks of 9,000 shares at Rs 1,002 and 12,000 shares at Rs 1,003. The best bid is Rs 1,001. Find the average price and the effective spread for a market buy of 9,000 shares and of 21,000 shares.",
        "a": "Midpoint = (1,002 + 1,001) / 2 = Rs 1,001.50. 9,000 shares: all fill at Rs 1,002. Effective spread = 2 × 0.50 = Rs 1.00. 21,000 shares: 9,000 × 1,002 + 12,000 × 1,003 = Rs 2,10,54,000. Average = 2,10,54,000 / 21,000 = Rs 1,002.57. Effective spread = 2 × |1,002.57 - 1,001.50| = Rs 2.14. The cost a share more than doubles."
      }
    },
    {
      "id": "w04-liquidity-falls-premium",
      "title": "If an asset becomes less liquid",
      "topic": "Markets and trading",
      "steps": [
        {
          "id": "c.liquidity",
          "label": "Liquidity of the asset",
          "dir": "down"
        },
        {
          "id": "c.amihud-illiquidity",
          "label": "Amihud ILLIQ",
          "dir": "up",
          "via": "ILLIQ = \\frac{1}{T} \\sum_{t=1}^{T} \\frac{\\lvert R_{t} \\rvert}{\\text{Volume}_{t}}",
          "why": "Each rupee of volume moves the price more."
        },
        {
          "id": "c.liquidity-premium",
          "label": "Liquidity premium",
          "dir": "up",
          "why": "Investors want extra return for the difficulty of exit."
        },
        {
          "id": "c.yield-building-blocks",
          "label": "Required yield of a bond",
          "dir": "up",
          "via": "YTM = R_f + \\text{credit spread} + \\text{term premium} + \\text{liquidity premium}",
          "why": "Week 8: the liquidity premium is one layer of the yield."
        },
        {
          "id": "c.price-yield-relationship",
          "label": "Price of the bond",
          "dir": "down",
          "via": "P_0 = \\sum_{t=1}^{T} \\frac{C_t}{(1+r)^t}",
          "why": "Week 7: a higher discount rate gives a lower price."
        }
      ],
      "holds": "The cash flows, the risk-free rate, and the credit risk of the issuer stay the same.",
      "trap": "The liquidity premium is a reward for illiquidity, not for liquidity. The illiquid asset pays the higher return.",
      "exam": {
        "kind": "numerical",
        "q": "Illustrative bonds: two bonds of the same issuer each pay Rs 1,080 in one year. The liquid bond yields 8%. The other trades rarely, so investors ask for a liquidity premium of 2%. Find the price of each bond.",
        "a": "Liquid bond: 1,080 / 1.08 = Rs 1,000. Illiquid bond: 1,080 / 1.10 = Rs 981.82. The illiquid bond is Rs 18.18 cheaper. The buyer gets the extra 2% for the difficulty of exit."
      }
    },
    {
      "id": "w04-tick-size-falls",
      "title": "If the minimum tick size falls",
      "topic": "Markets and trading",
      "steps": [
        {
          "id": "c.market-competition-reforms",
          "label": "Minimum tick size",
          "dir": "down"
        },
        {
          "id": "c.bid-ask-spread",
          "label": "Smallest possible spread",
          "dir": "down",
          "why": "A spread cannot be smaller than one tick. Competing dealers can now quote closer prices."
        },
        {
          "id": "c.trading-costs",
          "label": "Implicit trading cost",
          "dir": "down",
          "why": "Investors cross the spread on entry and on exit, so each round trip costs less."
        },
        {
          "id": "c.designated-market-maker",
          "label": "Dealer revenue from the spread",
          "dir": "down",
          "why": "Dealers earn the spread. The lesson says that dealer revenues came under pressure after decimalisation."
        }
      ],
      "holds": "The share price and the number of competing dealers stay the same.",
      "trap": "Decimalisation cut the minimum spread, not the broker commission. The commission is an explicit cost.",
      "exam": {
        "kind": "numerical",
        "q": "In 2001, the US minimum tick fell from 1/8 dollar to 1 cent. A stock trades near an illustrative $20. Find the smallest possible relative spread before and after.",
        "a": "Before: 1/8 dollar = $0.125. Relative spread = 0.125 / 20 = 0.625%. After: 0.01 / 20 = 0.05%. The smallest spread fell to 0.01 / 0.125 = 8% of its old size."
      }
    },
    {
      "id": "w04-margin-price-falls",
      "title": "If the price of shares bought on margin falls",
      "topic": "Markets and trading",
      "steps": [
        {
          "id": "c.margin-trading",
          "label": "Value of the shares",
          "dir": "down"
        },
        {
          "id": "c.margin-trading",
          "label": "Equity in the account",
          "dir": "down",
          "via": "\\text{Equity} = \\text{Value of securities} - \\text{Loan}",
          "why": "The loan does not fall. All of the loss comes out of the equity, so the equity falls faster than the shares."
        },
        {
          "id": "c.margin-trading",
          "label": "Percent margin",
          "dir": "down",
          "via": "\\text{Margin} = \\frac{\\text{Equity in account}}{\\text{Value of securities}}"
        },
        {
          "id": "c.margin-call",
          "label": "Chance of a margin call",
          "dir": "up",
          "why": "Week 10: below the maintenance level, the broker asks for more money or sells the shares. Futures margin works the same way."
        }
      ],
      "holds": "The loan from the broker and the number of shares stay the same.",
      "trap": "Equity falls by more than the shares in percent. A 30% fall in the shares is a 50% fall in the equity here.",
      "exam": {
        "kind": "numerical",
        "q": "You buy shares worth Rs 1,00,000 with Rs 40,000 borrowed. The shares fall to Rs 70,000. Find the new margin. Assume an illustrative maintenance margin of 30%. At what value of the shares do you get a margin call?",
        "a": "At Rs 70,000: equity = 70,000 - 40,000 = Rs 30,000. Margin = 30,000 / 70,000 = 42.9%, down from 60%. Margin call when (V - 40,000) / V = 0.30, so V = 40,000 / 0.70 = Rs 57,142.86. The shares can fall 42.9% before the call."
      }
    },
    {
      "id": "w04-swap-rates-rise",
      "title": "If rates rise for a firm that swapped its floating-rate debt",
      "topic": "Rates, money, and banks",
      "steps": [
        {
          "id": "c.interest-rate-swap",
          "label": "Floating rate",
          "dir": "up"
        },
        {
          "id": "c.floating-rate-bond",
          "label": "Interest on the floating-rate debt",
          "dir": "up",
          "why": "Week 7: a floating rate resets with the benchmark."
        },
        {
          "id": "c.interest-rate-swap",
          "label": "Floating payment from the dealer",
          "dir": "up",
          "why": "The dealer pays the floating rate on the same notional principal."
        },
        {
          "id": "c.interest-rate-risk",
          "label": "Net interest cost of the firm",
          "dir": "same",
          "via": "\\text{Net rate} = r_{\\text{float}} - r_{\\text{float}} + r_{\\text{fixed}} = r_{\\text{fixed}}",
          "why": "Week 7: the swap hedges interest rate risk. The two floating amounts cancel, and the firm pays the fixed rate."
        }
      ],
      "holds": "The notional principal and the fixed rate of the swap stay the same.",
      "trap": "The hedge works both ways. If rates fall, the firm still pays the fixed rate and does not gain.",
      "exam": {
        "kind": "numerical",
        "q": "Illustrative terms: a firm has Rs 100 crore of floating-rate debt. It swaps to pay a fixed 8% and to receive the floating rate. The floating rate rises from 7% to 9%. Find the yearly interest cost with and without the swap.",
        "a": "Without the swap: Rs 7 crore rises to Rs 9 crore. With the swap at 9%, the firm pays Rs 9 crore on the debt and receives Rs 9 crore from the dealer. It pays Rs 8 crore fixed, so the net cost stays Rs 8 crore."
      }
    },
    {
      "id": "w04-settlement-shorter",
      "title": "If the settlement cycle gets shorter",
      "topic": "Markets and trading",
      "steps": [
        {
          "id": "c.settlement-cycle",
          "label": "Working days from trade to settlement",
          "dir": "down"
        },
        {
          "id": "c.clearing-settlement-process",
          "label": "Days of open obligations",
          "dir": "down",
          "why": "Each side waits fewer days for the other to deliver cash or shares."
        },
        {
          "id": "c.counterparty-risk",
          "label": "Counterparty risk in the system",
          "dir": "down",
          "why": "Week 10: counterparty risk is the risk that the other side fails to honour the promise. Each day removed from the cycle removes a day of this risk."
        }
      ],
      "holds": "Market risk stays the same. Prices can still fall after you buy.",
      "trap": "T+1 counts working days, not calendar days. A Friday trade settles on Monday.",
      "exam": {
        "kind": "theory",
        "q": "India moved from T+2 to T+1 in January 2023. You buy shares on Friday, 4 December 2026. When do they settle under each cycle, and why is T+1 safer for the system?",
        "a": "T+1: Monday, 7 December. T+2: Tuesday, 8 December. Weekends do not count. Until settlement, each side is exposed to a default by the other. One fewer day of open obligations means less counterparty risk for the whole system."
      }
    }
  ]
};
