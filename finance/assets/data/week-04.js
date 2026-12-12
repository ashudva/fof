// Week 4 notes. Author: group A worker. Sources: week-04/transcripts.md, lecture.txt, l11-l13 lesson HTML.
window.FIN_NOTES = window.FIN_NOTES || { weeks: {} };
window.FIN_NOTES.weeks["week-04"] = {
  week: 4,
  title: "Functions and Workings of Secondary Markets",
  module: "Markets and institutions",
  overview: "What happens to a security after its issue? This week follows a share through the secondary market. It shows where the share trades, what liquidity costs, how prices take in information, and how a trade settles on T+1.",
  bigIdea: "A secondary market is only as good as its liquidity and its plumbing. Narrow spreads, deep order books, fast prices, and a central counterparty let a stranger buy from a stranger with trust.",
  detailed: {
    sections: [
      {
        id: "w04-financing",
        conceptIds: ["c.financing-vs-investment", "c.short-vs-long-term-financing"],
        heading: "From the live class: financing, investment, and which market to use",
        body: {
          what: [
            "<b>Financing</b> is raising money: a loan, shares, or bonds. <b>Investment</b> is what the money buys.",
            "Households, companies, and governments all need financing to make investments."
          ],
          why: "The instructor uses the word financing often. The first time a company raises financing is the primary market. Later trades of the same securities are the secondary market.",
          how: [
            "Match the market to the time of the need. Less than one year is the <a href=\"#c.money-market\">money market</a>. More than one year is the <a href=\"#c.capital-market\">capital market</a>.",
            "A company can borrow from a bank (indirect finance) or sell shares to investors (direct finance).",
            "For a long-term need, a company can issue shares or debentures. A debenture is a bond that a company issues."
          ]
        },
        example: {
          title: "Two companies, two time horizons",
          given: "ABC Limited needs money for 3 months. XYZ Limited needs money for 20 years to build a factory.",
          steps: [
            "ABC needs working capital, for example to pay salaries. It goes to the money market for a short-term loan.",
            "XYZ needs long-term money. It goes to the capital market.",
            "XYZ can issue debentures (fixed maturity) or shares (no maturity). Either choice can be correct."
          ],
          result: "They use different markets. The debt or equity choice for XYZ is not clear cut."
        },
        table: {
          headers: ["Who needs financing", "Financing", "Investment"],
          rows: [
            ["A family", "Rs 50 lakh home loan", "A house"],
            ["A company", "Rs 1,000 crore bank loan", "An expansion project"],
            ["A government", "Bonds", "A Rs 50,000 crore welfare scheme"]
          ]
        },
        pitfalls: [
          "Instructor stress: use the word financing correctly. Raising money is financing. Spending it on an asset is investment.",
          "Instructor stress: debt versus equity is not clear cut for a long-term need. Debentures suit a finite need. Shares have no maturity. An IPO is expensive and rare.",
          "Perpetual bonds have no maturity, like stocks.",
          "From the live class: weeks 1 to 4 build the vocabulary of the financial system. The instructor said that core finance starts in week 5."
        ],
        connectsNote: "Week 1 introduced the flow of funds and the money and capital markets. Week 3 explained why firms borrow long term."
      },
      {
        id: "w04-primary-secondary",
        conceptIds: ["c.primary-vs-secondary-comparison"],
        heading: "Primary versus secondary market",
        body: {
          what: "In the <b>primary market</b>, new securities are born and the issuer gets the money. In the <b>secondary market</b>, investors trade existing securities with each other.",
          why: "Primary markets create capital. Secondary markets create liquidity. Nobody buys a 20-year share at an IPO without a place to sell it later.",
          how: [
            "Primary market: the issuer or underwriter sets the price. Investment banks run the issue. SEBI sets the issue-pricing rules.",
            "Secondary market: market forces set the price. Brokers, dealers, and exchanges run the trade. SEBI and exchange rules apply.",
            "The secondary market also lets a new investor buy into an old company, decades after its IPO."
          ]
        },
        table: {
          headers: ["", "Primary market", "Secondary market"],
          rows: [
            ["Who trades", "Issuer and investors", "Investors with investors"],
            ["Price set by", "Issuer or underwriter", "Market forces"],
            ["Intermediary", "Investment banks, underwriters", "Brokers, dealers, exchanges"],
            ["Regulation", "SEBI issue-pricing guidelines", "SEBI plus exchange trading rules"],
            ["Example", "Reliance IPO, then listing on BSE", "TCS shares traded daily on NSE"],
            ["Creates", "Capital", "Liquidity"]
          ]
        },
        example: {
          title: "Does the company get money when you resell?",
          given: "You buy a share in an IPO for Rs 100. One year later you sell it to a friend for Rs 150.",
          steps: [
            "The company got Rs 100 at the IPO. That was the primary market.",
            "The sale to your friend is a secondary market trade. The Rs 150 goes to you.",
            "Your profit is Rs 150 - Rs 100 = Rs 50. The company gets nothing."
          ],
          result: "A company gets money from investors only once, at the issue."
        },
        pitfalls: [
          "Instructor stress: later trading gives the company no money. But the share price is a barometer of the company's health and future prospects.",
          "The secondary market is not only for selling IPO shares. It lets anyone buy or sell any listed security.",
          "Instructor analogy: a car from the showroom is the primary market. A used car is the secondary market."
        ],
        connectsNote: "Week 1 defined the two markets. Week 2 showed how investment banks run an IPO."
      },
      {
        id: "w04-stock-exchange",
        conceptIds: ["c.stock-exchange", "c.designated-market-maker", "c.sebi"],
        heading: "Inside an organised stock exchange",
        body: {
          what: "A <b>stock exchange</b> is a regulated, centralised secondary market. It collects every order in one place and matches buyers with sellers.",
          why: "One central auction gives one public price for each stock. Listing rules and public trade reports give investors the confidence to trade with strangers.",
          how: [
            "<b>Listing rules:</b> a company must meet minimum levels of revenue, share capital, and governance.",
            "<b>Central auction:</b> orders go to one place and match continuously by price, then by time.",
            "<b>Price:</b> a trade happens where the highest bid meets the lowest ask.",
            "<b>Designated market maker (DMM):</b> also called a specialist. One DMM per stock quotes both sides, trades from its own inventory to absorb imbalances, and keeps the limit order book.",
            "<b>Watchdogs:</b> every trade is reported. The Securities and Exchange Board of India (SEBI) polices India. The Securities and Exchange Commission (SEC) polices the US."
          ]
        },
        example: {
          title: "Same logic, 50 years apart",
          steps: [
            "August 1971: an NYSE specialist quotes a bid and an ask by hand and absorbs every imbalance.",
            "Today: the National Stock Exchange (NSE) matches over Rs 40,000 crore of trades a day, electronically.",
            "In both, the price forms where the highest bid meets the lowest ask."
          ],
          result: "Technology changed the speed. The auction logic stayed the same."
        },
        pitfalls: [
          "The NYSE gives one DMM to each stock. NASDAQ uses many competing market makers for each stock.",
          "SEBI sets issue-pricing rules for the primary market and trading rules for the secondary market."
        ]
      },
      {
        id: "w04-order-types",
        conceptIds: ["c.order-types"],
        heading: "The four order types",
        body: {
          what: "An order type tells the broker how to trade: now at any price, or only at your price, or only when a trigger is hit.",
          why: "Every order trades off speed, price, and risk. Two types control execution. Two types protect a position.",
          how: [
            "<b>Market order:</b> speed over price. It fills now at the best available price.",
            "<b>Limit order:</b> price over speed. It fills only at your price or better, and it can never fill.",
            "<b>Stop-loss order:</b> sells automatically when the price falls to a trigger. It caps the loss on a stock you hold.",
            "<b>Stop-buy order:</b> buys automatically when the price rises through a trigger. Traders use it to catch a breakout."
          ]
        },
        table: {
          headers: ["Order", "Fills when", "Use"],
          rows: [
            ["Market (speed)", "At once, at the best price", "Trade now"],
            ["Limit (price)", "At your price or better", "Control the price"],
            ["Stop-loss", "Price falls to the trigger", "Cap a loss"],
            ["Stop-buy", "Price rises through the trigger", "Enter a breakout"]
          ]
        },
        example: {
          title: "A limit order on Infosys",
          given: "Infosys trades at Rs 2,540. You place a limit order: buy at Rs 2,500 or lower.",
          steps: [
            "While the ask stays above Rs 2,500, your order waits in the order book.",
            "If a seller offers at Rs 2,500 or lower, your order fills.",
            "If the price never falls to Rs 2,500, your order never fills."
          ],
          result: "You get your price, but you give up the certainty of a fill."
        },
        pitfalls: [
          "A limit order is not a guarantee of a trade. A market order is not a guarantee of a price.",
          "A stop-loss order protects a position that you already hold. A stop-buy order opens a new position."
        ]
      },
      {
        id: "w04-exchanges",
        conceptIds: ["c.bse", "c.nse", "c.global-exchanges"],
        heading: "India's twin exchanges and the global landscape",
        body: {
          what: [
            "<b>Bombay Stock Exchange (BSE):</b> founded 1875, Asia's oldest exchange. It has over 5,000 listings and the Sensex index of 30 large-cap stocks.",
            "<b>National Stock Exchange (NSE):</b> founded 1992, screen-based from day one. It has over 2,000 listed companies and the Nifty 50 index."
          ],
          why: "Every major economy keeps its own exchange as a gateway between savers and businesses. Capital is global, so investors compare these venues.",
          how: [
            "BSE moved to electronic trading on BOLT in 1995.",
            "NSE has an average daily turnover of over Rs 40,000 crore. It is the largest equity derivatives exchange in the world.",
            "NYSE: founded 1792 under the Buttonwood Agreement. It still has a physical floor with DMMs.",
            "NASDAQ: founded 1971, the first fully electronic exchange. It uses many competing market makers."
          ]
        },
        visual: {
          widget: "bar",
          title: "Each Indian exchange is about one-sixth the size of the NYSE",
          caption: "Approximate market capitalisation from the lesson, in US dollar trillions.",
          conceptIds: ["c.global-exchanges", "c.bse", "c.nse"],
          alt: "Bar chart of market capitalisation. NYSE 25, NASDAQ 22, Shanghai 7.5, Tokyo 5.7, BSE and NSE about 4 each, London 3.8 trillion dollars.",
          params: {
            categories: ["NYSE, USA", "NASDAQ, USA", "Shanghai, China", "Tokyo, Japan", "BSE or NSE, India (each)", "London, UK"],
            values: [25, 22, 7.5, 5.7, 4, 3.8],
            highlight: "BSE or NSE, India (each)",
            role: "market",
            format: "num",
            digits: 1,
            xLabel: "Market capitalisation (US$ trillion, approximate)"
          }
        },
        table: {
          headers: ["Exchange", "Index", "Listed examples"],
          rows: [
            ["BSE, India", "Sensex (30 stocks)", "Reliance, TCS, HDFC Bank"],
            ["NSE, India", "Nifty 50", "Infosys, Wipro, Bajaj Finance"],
            ["NYSE, USA", "Dow Jones", "JPMorgan, Coca-Cola, ExxonMobil"],
            ["NASDAQ, USA", "NASDAQ Composite", "Microsoft, Amazon, Meta, Walmart"],
            ["Tokyo, Japan", "Nikkei 225", "Toyota, Sony, SoftBank"],
            ["Shanghai, China", "SSE Composite", "ICBC, PetroChina"],
            ["London, UK", "FTSE 100", "Shell, BP, AstraZeneca"]
          ]
        },
        pitfalls: [
          "Sensex has 30 stocks. Nifty 50 has 50 stocks. Do not swap the two.",
          "The lesson lists Apple under both NYSE and NASDAQ. Apple is listed on NASDAQ.",
          "The lecture lists Walmart on the NYSE. Walmart moved its listing to Nasdaq on 9 December 2025."
        ]
      },
      {
        id: "w04-otc",
        conceptIds: ["c.otc-market"],
        heading: "Over-the-counter (OTC) markets",
        body: {
          what: "An over-the-counter (OTC) market is a decentralised network of dealers. It has no exchange and no central order book. Two parties negotiate each price directly.",
          why: "Many instruments do not fit on an exchange: government bonds, currencies, unlisted shares, and most derivatives. OTC markets give size, customisation, and access to these instruments.",
          how: [
            "<b>Bid and ask:</b> each dealer quotes a price to buy and a price to sell.",
            "<b>Bilateral:</b> the dealer and the client negotiate each trade.",
            "<b>Competition:</b> many dealers compete on price. This competition is the source of OTC liquidity.",
            "<b>Low visibility:</b> pre-trade prices are not broadcast to the public.",
            "<b>High volume:</b> global foreign exchange trades about $7.5 trillion a day, with no central exchange."
          ]
        },
        visual: {
          widget: "table",
          title: "Exchanges broadcast everything, and OTC markets keep prices between two parties",
          caption: "Seven dimensions from the lesson. Transparency and regulation are the sharpest contrasts.",
          conceptIds: ["c.otc-market", "c.stock-exchange"],
          alt: "Comparison table. Exchanges are centralised, public, strictly regulated, and open to retail. OTC markets are decentralised, bilateral, lightly regulated, and mainly institutional.",
          headers: ["Dimension", "Stock exchange", "OTC market"],
          rows: [
            ["Location", "Central", "Dealer networks"],
            ["Price discovery", "Public auction", "Bilateral deals"],
            ["Transparency", "High, all trades reported", "Low"],
            ["Regulation", "Strict", "Lighter"],
            ["Instruments", "Shares, ETFs, futures, options", "Bonds, currencies, swaps"],
            ["Participants", "Retail and institutions", "Mainly institutions"],
            ["Liquidity from", "DMMs and the order book", "Dealer quotes"]
          ]
        },
        pitfalls: [
          "The OTC market is not the small cousin of the exchange. It is bigger and older. For government bonds, currencies, and swaps, it is the only market.",
          "OTC products are customised, not standardised. Week 1 notes a source slip on this point.",
          "Lower transparency means higher counterparty risk and higher fraud risk. Buyer beware applies more sharply."
        ],
        connectsNote: "Week 1 first compared exchanges and OTC markets. Investment banks from week 2 create many customised OTC trades."
      },
      {
        id: "w04-indian-otc",
        conceptIds: ["c.indian-otc-segments", "c.interest-rate-swap", "c.central-clearing-reform"],
        heading: "India's four OTC segments and the post-2008 reform",
        body: {
          what: "India has four OTC segments: government securities, foreign exchange, OTC equity, and interest rate swaps with other derivatives. None of them trades on a stock exchange.",
          why: "Government debt and currencies are the largest pools of liquidity in finance. Both live OTC. After 2008, regulators forced the riskiest part, standardised derivatives, through a central counterparty.",
          how: [
            "<b>Interest rate swap:</b> two parties exchange fixed and floating cash flows on a notional principal. Banks and companies use swaps to hedge rate risk.",
            "<b>The 2008 problem:</b> bilateral derivatives made a web of hidden exposures. When Lehman fell, nobody knew who else was on the hook.",
            "<b>The fix:</b> SEC, CFTC, SEBI, RBI, and ESMA mandated central clearing of standardised swaps. A central counterparty nets and guarantees each trade.",
            "Bespoke contracts stay bilateral, but with tighter margins."
          ]
        },
        table: {
          headers: ["Segment", "How it works in India"],
          rows: [
            ["Government securities", "Banks and primary dealers trade on the RBI's NDS-OM. Settlement is through SGL accounts at the RBI. Daily turnover is over Rs 30,000 crore."],
            ["Foreign exchange", "Dealer banks (SBI, HDFC, Citigroup, Deutsche Bank) quote rupee-dollar and other pairs, 24 hours a day."],
            ["OTC equity", "Smaller firms trade on NSE Emerge and BSE SME. US tiers: OTCQX (premium), OTCQB (venture), Pink Sheets (open)."],
            ["Interest rate swaps", "Banks and companies hedge rate and currency risk with swaps, forwards, and custom options."]
          ]
        },
        example: {
          title: "Swapping floating for fixed",
          given: "A firm has floating-rate rupee debt. It fears that rates will rise.",
          steps: [
            "The firm agrees a swap with a dealer on the same notional principal.",
            "The firm pays the dealer a fixed rate.",
            "The dealer pays the firm a floating rate. This covers the floating interest on the debt."
          ],
          result: "The firm now pays a fixed rate in effect. A rise in rates no longer hurts it."
        },
        pitfalls: [
          "Central clearing covers only standardised derivatives. Customised contracts stay bilateral.",
          "Central clearing turns a web of bilateral exposures into a hub. Opaque becomes auditable."
        ],
        connectsNote: "Most derivatives from weeks 3 and 9 live in the OTC space. Week 7 explains the interest rate risk that a swap hedges."
      },
      {
        id: "w04-liquidity",
        conceptIds: ["c.liquidity", "c.liquidity-dimensions"],
        heading: "Market liquidity and its five dimensions",
        body: {
          what: "<b>Market liquidity</b> is the ability to buy or sell quickly, in size, at low cost, and with little price impact. The transcript Summary calls it the most important learning of the week. The live-class instructor said that it is not very important for this course, but important for finance in general.",
          why: "Your realised return depends on what you pay to get in and out, not only on the expected return. Liquidity turns a paper return into a realised return.",
          how: [
            "<b>Tightness:</b> the cost of immediate execution, shown by the bid-ask spread.",
            "<b>Depth:</b> the volume available at the best bid and ask.",
            "<b>Breadth:</b> the volume spread across many price levels.",
            "<b>Immediacy:</b> how fast an order fills.",
            "<b>Resiliency:</b> how fast prices recover after a temporary imbalance.",
            "A market is truly liquid only when all five dimensions are strong."
          ]
        },
        example: {
          title: "From the live class: fast is not the same as liquid",
          given: "You own a phone with a market price of Rs 50,000.",
          steps: [
            "Offer it to a stranger for Rs 500. It sells in seconds.",
            "The sale was fast, but you lost Rs 49,500 of value.",
            "A house sells near its market price, but it takes weeks to find a buyer.",
            "Gold and Infosys shares sell fast and near the market price."
          ],
          result: "Liquidity needs both speed and a fair price. Gold and Infosys are liquid. A house is not."
        },
        table: {
          headers: ["Asset", "Speed and price", "Liquid?"],
          rows: [
            ["1,000 Reliance shares", "Seconds, near the last price", "Yes"],
            ["1,000 shares of an obscure stock", "Hours, sharp drop", "No"],
            ["10,000 shares of a Rs 20 crore penny stock", "Maybe no buyer, large discount", "No"],
            ["A house", "Weeks, near market value", "No"]
          ]
        },
        pitfalls: [
          "Instructor stress: liquidity has a time dimension and a price dimension. Selling a Rs 50,000 phone for Rs 500 is fast, but not liquid.",
          "Instructor stress: not every listed stock is liquid. A penny stock with Rs 20 crore market capitalisation can have no buyers for 10,000 shares.",
          "Test liquidity by size: how many shares can you sell before the price starts to fall?",
          "The week Introduction lists four dimensions. The liquidity lesson adds breadth as the fifth."
        ]
      },
      {
        id: "w04-spreads",
        conceptIds: ["c.bid-ask-spread", "c.relative-spread", "c.effective-spread"],
        heading: "Bid-ask, relative, and effective spreads",
        body: {
          what: [
            "The <b>bid</b> is the highest price a buyer will pay. The <b>ask</b> is the lowest price a seller will accept.",
            "The <b>bid-ask spread</b> is the gap between them. It is the cost of immediacy."
          ],
          why: "The spread is the round-trip cost of the smallest trade. A narrow spread means low cost and high liquidity. A wide spread means few dealers and thin liquidity.",
          how: [
            "<b>Bid-ask spread</b> = ask - bid, in rupees.",
            "<b>Relative spread</b> divides the spread by the midpoint. Use it to compare a Rs 50 stock with a Rs 50,000 stock.",
            "<b>Effective spread</b> uses the price of an actual fill. It audits the true cost of a trade."
          ]
        },
        formula: [
          { label: "Bid-ask spread", latex: "\\text{Spread} = \\text{Ask} - \\text{Bid}" },
          { label: "Midpoint", latex: "M = \\frac{\\text{Ask} + \\text{Bid}}{2}" },
          { label: "Relative spread", latex: "\\text{Relative spread} = \\frac{\\text{Ask} - \\text{Bid}}{M}" },
          { label: "Effective spread", latex: "\\text{Effective spread} = 2 \\times \\lvert P_{\\text{trade}} - M \\rvert", where: ["\\(P_{\\text{trade}}\\): price of the actual fill", "\\(M\\): midpoint at the time of the trade"] }
        ],
        example: {
          title: "NSE quote: bid Rs 998, ask Rs 1,002",
          given: "Bid Rs 998, ask Rs 1,002. Your market buy order fills at Rs 1,003 (illustrative fill).",
          steps: [
            "Spread = 1,002 - 998 = Rs 4. A buyer who sells at once loses Rs 4 a share.",
            "Midpoint = (1,002 + 998) / 2 = Rs 1,000.",
            "Relative spread = 4 / 1,000 = 0.4%.",
            "Effective spread = 2 × |1,003 - 1,000| = Rs 6, or 0.6% of the midpoint."
          ],
          result: "Quoted cost 0.4%. Actual cost 0.6%, because the fill drifted off the quote."
        },
        visual: {
          widget: "bar",
          title: "The smallest rupee spread is the most expensive once you divide by price",
          caption: "Three quotes. The middle one is the NSE example. The other two are illustrative stocks at Rs 50 and Rs 50,000.",
          conceptIds: ["c.relative-spread", "c.bid-ask-spread"],
          alt: "Relative spreads: 2% for Rs 1 on Rs 50, 0.4% for Rs 4 on Rs 1,000, and 0.04% for Rs 20 on Rs 50,000. The Rs 50 stock costs the most to trade.",
          params: {
            categories: ["Rs 50 stock, Rs 1 spread", "Rs 1,000 stock, Rs 4 spread", "Rs 50,000 stock, Rs 20 spread"],
            values: [2, 0.4, 0.04],
            highlight: "Rs 50 stock, Rs 1 spread",
            role: "risk",
            format: "pct",
            digits: 2,
            xLabel: "Relative spread (% of midpoint)"
          }
        },
        pitfalls: [
          "Divide by the midpoint, not by the bid or the ask.",
          "The effective spread can be larger than the quoted spread, mainly on large or stressed fills.",
          "A narrow spread in rupees can still be a wide spread in percent. Compare stocks with the relative spread."
        ]
      },
      {
        id: "w04-why-spreads",
        conceptIds: ["c.spread-components", "c.glosten-milgrom"],
        heading: "Why bid-ask spreads exist",
        body: {
          what: "Market microstructure theory gives three costs that the spread pays for: order processing, inventory holding, and adverse selection.",
          why: "Dealers give immediacy, and immediacy has a cost. The spread is not a coincidence. It is the price of liquidity.",
          how: [
            "<b>Order processing:</b> the cost to match, clear, and settle each trade.",
            "<b>Inventory holding:</b> a dealer holds stock to sell on demand and carries the price risk of that stock.",
            "<b>Adverse selection:</b> the counterparty can know news that the dealer does not know.",
            "<b>Glosten-Milgrom logic:</b> the dealer cannot tell informed traders from uninformed ones. Thus the dealer widens the spread to protect itself."
          ]
        },
        table: {
          headers: ["Source", "What the dealer fears", "Effect"],
          rows: [
            ["Order processing", "Fixed cost of each trade", "A floor under the spread"],
            ["Inventory holding", "Price falls while it holds stock", "Wider spread in volatile stocks"],
            ["Adverse selection", "Trading with an insider", "Wider spread when news is near"]
          ]
        },
        pitfalls: [
          "In Glosten-Milgrom, more information asymmetry means a wider spread. The spread is also a signal of hidden information.",
          "Adverse selection here is the trading version of the week 1 idea: the other side knows more than you."
        ]
      },
      {
        id: "w04-order-book",
        conceptIds: ["c.limit-order-book"],
        heading: "Reading the limit order book",
        body: {
          what: "The <b>limit order book</b> is the public record of resting buy and sell limit orders at each price. Electronic markets such as the NSE show it to everyone.",
          why: "The book makes liquidity visible. Its depth and stacking decide the slippage that a large order pays.",
          how: [
            "The best bid is the highest resting buy price. The best ask is the lowest resting sell price.",
            "A deep, stacked book fills large orders with little slippage.",
            "Thin levels let a modest order jump the price."
          ]
        },
        visual: {
          widget: "bar",
          title: "A Rs 1 gap at the top and thousands of shares at each level make a deep book",
          caption: "NSE order book snapshot from the lesson. Asks are above, bids below. Best bid Rs 1,001, best ask Rs 1,002: spread Rs 1.",
          conceptIds: ["c.limit-order-book", "c.liquidity-dimensions"],
          alt: "Order book bars. Asks: 12,000 shares at Rs 1,003 and 9,000 at Rs 1,002. Bids: 8,000 at Rs 1,001 and 10,000 at Rs 1,000. Best bid Rs 1,001, best ask Rs 1,002, spread Rs 1.",
          params: {
            categories: ["Ask Rs 1,003", "Ask Rs 1,002 (best ask)", "Bid Rs 1,001 (best bid)", "Bid Rs 1,000"],
            values: [12000, 9000, 8000, 10000],
            highlight: "Ask Rs 1,002 (best ask)",
            role: "market",
            format: "num",
            digits: 0,
            xLabel: "Resting quantity (shares)"
          }
        },
        example: {
          title: "A market buy of 15,000 shares walks up the book",
          given: "Asks: 9,000 at Rs 1,002 and 12,000 at Rs 1,003. Bids: 8,000 at Rs 1,001 and 10,000 at Rs 1,000.",
          steps: [
            "Spread = 1,002 - 1,001 = Rs 1. Midpoint = Rs 1,001.50.",
            "Fill 9,000 shares at Rs 1,002 = Rs 90,18,000.",
            "Fill the other 6,000 shares at Rs 1,003 = Rs 60,18,000.",
            "Average price = 1,50,36,000 / 15,000 = Rs 1,002.40.",
            "Effective spread = 2 × |1,002.40 - 1,001.50| = Rs 1.80."
          ],
          result: "Slippage is Rs 0.40 a share above the best ask. The effective spread is Rs 1.80, not the quoted Rs 1."
        },
        pitfalls: [
          "Depth at the best quotes is only 8,000 (bid) and 9,000 (ask). Breadth counts the levels below and above.",
          "The 15,000-share example uses the lesson's book. The order size is illustrative."
        ]
      },
      {
        id: "w04-liquidity-measures",
        conceptIds: ["c.turnover-ratio", "c.amihud-illiquidity"],
        heading: "Beyond the spread: turnover ratio and Amihud illiquidity",
        body: {
          what: [
            "The <b>turnover ratio</b> is trading volume divided by shares outstanding. It shows how much of a stock trades in a period.",
            "The <b>Amihud illiquidity measure</b> (ILLIQ) averages the absolute return per rupee of volume over T days."
          ],
          why: "The spread measures the cost of the smallest trade. Volume and price impact measure what happens to larger trades. No single number tells the whole story.",
          how: [
            "Higher turnover means more participation and easier execution.",
            "Higher Amihud ILLIQ means the price moves more for each rupee traded. The stock is less liquid.",
            "Combine spread, volume, and impact measures to triangulate liquidity."
          ]
        },
        formula: [
          { label: "Turnover ratio", latex: "\\text{Turnover} = \\frac{\\text{Trading volume}}{\\text{Shares outstanding}}" },
          { label: "Amihud ILLIQ", latex: "ILLIQ = \\frac{1}{T} \\sum_{t=1}^{T} \\frac{\\lvert R_{t} \\rvert}{\\text{Volume}_{t}}", where: ["\\(R_t\\): return on day t", "\\(\\text{Volume}_t\\): rupee volume on day t", "\\(T\\): number of days"] }
        ],
        example: {
          title: "Two stocks over three days (illustrative numbers)",
          given: "Stock A: returns 1%, -2%, 1.5% on volumes Rs 100, 200, 150 crore. Stock B: returns 3%, -4%, 2% on volumes Rs 1, 2, 0.5 crore.",
          steps: [
            "Stock A: 1/100 = 0.01, 2/200 = 0.01, 1.5/150 = 0.01.",
            "ILLIQ of A = (0.01 + 0.01 + 0.01) / 3 = 0.01% per Rs crore.",
            "Stock B: 3/1 = 3, 4/2 = 2, 2/0.5 = 4.",
            "ILLIQ of B = (3 + 2 + 4) / 3 = 3% per Rs crore.",
            "Turnover check: 50 lakh shares traded out of 10 crore outstanding = 5,000,000 / 100,000,000 = 5%."
          ],
          result: "Each rupee of trading moves B 300 times as much as A. B is far less liquid."
        },
        table: {
          headers: ["Measure", "Higher value means", "Best for"],
          rows: [
            ["Bid-ask spread", "Less liquid", "Quick check of a quote"],
            ["Relative spread", "Less liquid", "Comparing assets"],
            ["Effective spread", "Costlier fill", "Auditing real fills"],
            ["Turnover ratio", "More liquid", "Participation"],
            ["Amihud ILLIQ", "Less liquid", "Long-horizon studies"],
            ["Kyle's lambda", "Less liquid", "Modelling price impact"],
            ["Book depth", "More liquid", "Execution design"]
          ]
        },
        pitfalls: [
          "Turnover and book depth rise with liquidity. Spreads, Amihud ILLIQ, and Kyle's lambda rise with illiquidity. Read the direction before you compare.",
          "Use absolute returns in Amihud. A -4% day counts as 4."
        ],
        connectsNote: "Amihud uses the daily return from week 5. Weeks 11 to 13 compute measures like these from market data."
      },
      {
        id: "w04-liquidity-premium",
        conceptIds: ["c.liquidity-premium", "c.flight-to-liquidity"],
        heading: "Liquidity premium and flight to liquidity",
        body: {
          what: [
            "The <b>liquidity premium</b> is the extra return that an illiquid asset must pay for the difficulty of exit.",
            "<b>Flight to liquidity</b> is what risk-averse capital does in a crisis: it runs to Treasury securities."
          ],
          why: "Investors want compensation for risks beyond the risk of the instrument itself. Exit risk is one of them. In a crisis, the ability to exit can matter more than the position.",
          how: [
            "Rule: higher illiquidity, higher required return.",
            "Who pays it: small-cap stocks, corporate bonds, emerging market securities, private credit.",
            "Patient capital that can hold through illiquid periods earns this premium.",
            "In a stress event, spreads widen, depth evaporates, and dealers pull their quotes."
          ]
        },
        visual: {
          widget: "mermaid",
          title: "In a crisis, liquidity vanishes and capital runs to Treasuries",
          caption: "The chain of a flight to liquidity, as the lesson describes it.",
          conceptIds: ["c.flight-to-liquidity", "c.liquidity"],
          alt: "A stress event widens spreads, then depth evaporates and dealers pull quotes, then capital rushes into Treasury securities and away from risky assets.",
          code: "flowchart TD\n  A[\"Stress event\"] --> B[\"Spreads widen\"]\n  B --> C[\"Depth evaporates\"]\n  C --> D[\"Dealers pull quotes\"]\n  D --> E[\"Capital rushes to Treasuries\"]\n  class A,B,C,D ctx\n  class E safe"
        },
        example: {
          title: "September 2008, the morning after Lehman",
          steps: [
            "Bid-ask spreads on corporate bonds jumped from a few hundredths of a percent to several percentage points.",
            "Institutions with billions in assets were not able to sell at any price.",
            "The Federal Reserve injected $1.5 trillion to restore trading, not only to cut rates."
          ],
          result: "It was a liquidity problem, not a price problem. Without liquidity, a price is only a number on a screen."
        },
        pitfalls: [
          "Even high-quality assets can become untradable when liquidity vanishes. Diversification on paper is not enough.",
          "The liquidity premium is a reward for illiquidity, not for liquidity."
        ],
        connectsNote: "Week 8 adds the liquidity premium as one layer of a bond's yield. Week 5 explains the general risk-return trade-off behind it."
      },
      {
        id: "w04-price-discovery",
        conceptIds: ["c.information-to-price", "c.information-asymmetry-trading", "c.kyle-model"],
        heading: "How information becomes price",
        body: {
          what: "Price discovery turns information into the prices that you see. Four sources drive prices towards fundamentals.",
          why: "Accurate prices send capital to the firms that deserve it. But information is not shared equally, and that changes spreads, depth, and who wins.",
          how: [
            "<b>Four sources:</b> public announcements, earnings reports (Infosys results on the NSE), macroeconomic data (RBI rate decisions, inflation, GDP), and trading itself.",
            "<b>Information asymmetry has four results:</b> adverse selection for dealers, wider spreads, lower depth, and a disadvantage for retail investors.",
            "<b>Kyle model (1985):</b> an informed trader hides among noise traders. The market maker sees only the net order flow and moves the price in proportion to it.",
            "<b>Kyle's lambda</b> is the price impact coefficient. A large lambda means a modest flow moves the price strongly, so the market is less liquid."
          ]
        },
        formula: [
          { label: "Kyle's lambda", latex: "\\Delta P = \\lambda Q", where: ["\\(\\Delta P\\): price change", "\\(\\lambda\\): price impact coefficient", "\\(Q\\): signed net order flow (buys minus sells)"] }
        ],
        visual: {
          widget: "mermaid",
          title: "In the Kyle model, the order flow itself carries the information",
          caption: "The three participants of the Kyle model. The market maker cannot see who sent each order.",
          conceptIds: ["c.kyle-model", "c.information-asymmetry-trading"],
          alt: "Orders from the informed trader and from noise traders combine into one net order flow. The market maker sees only that flow and changes the price by lambda times the flow.",
          code: "flowchart TD\n  I[\"Informed trader\"] --> Q[\"Net order flow Q\"]\n  N[\"Noise traders\"] --> Q\n  Q --> M[\"Market maker\"]\n  M --> P[\"Price change: lambda times Q\"]\n  class I,N,M,P ctx\n  class Q mkt"
        },
        example: {
          title: "Same order flow, two markets (illustrative numbers)",
          given: "Net buying Q = +20,000 shares. Liquid stock: lambda = Rs 0.0001 a share. Illiquid stock: lambda = Rs 0.001 a share.",
          steps: [
            "Liquid stock: \\(\\Delta P\\) = 0.0001 × 20,000 = Rs 2.",
            "Illiquid stock: \\(\\Delta P\\) = 0.001 × 20,000 = Rs 20."
          ],
          result: "Ten times the lambda gives ten times the price impact for the same flow."
        },
        pitfalls: [
          "Enron's price began to fall weeks before the public news. It later fell from $90 to less than $1. Options markets and short sellers priced the distress first.",
          "The transcript dates the former CFO's guilty plea to 23 January 2006. Enron collapsed in 2001, and its former CFO pleaded guilty in January 2004.",
          "Noise traders are essential to the Kyle model. They give the informed trader cover."
        ],
        connectsNote: "Week 1 introduced price discovery and asymmetric information. This week shows the mechanism inside the market."
      },
      {
        id: "w04-emh",
        conceptIds: ["c.efficient-market-hypothesis", "c.efficiency-vs-liquidity"],
        heading: "The efficient market hypothesis (EMH) and its link to liquidity",
        body: {
          what: "Eugene Fama's efficient market hypothesis (EMH) asks how fully prices reflect what is known. It has three forms: weak, semi-strong, and strong.",
          why: "Each stronger form rules out a deeper class of trading edge. This explains why beating the market is hard.",
          how: [
            "Liquidity helps efficiency through three channels: it lowers frictions, raises participation, and speeds up pricing.",
            "Liquidity does not guarantee efficiency. Noise trading, fragmented venues, algorithmic distortions, and hidden orders in dark pools distort even deep markets.",
            "A liquid market that is also fair, transparent, and well regulated discovers prices best."
          ]
        },
        visual: {
          widget: "table",
          title: "Each stronger form of efficiency rules out a deeper trading edge",
          caption: "The three forms of the efficient market hypothesis from the lesson.",
          conceptIds: ["c.efficient-market-hypothesis", "c.insider-trading"],
          alt: "Weak form: past prices are priced in, so technical analysis fails. Semi-strong form: all public information is priced in, so fundamental analysis has no consistent edge. Strong form: all information is priced in, which rarely holds.",
          headers: ["Form", "Prices reflect", "Edge that fails"],
          rows: [
            ["Weak", "Past prices", "Technical analysis"],
            ["Semi-strong", "All public information", "Fundamental analysis"],
            ["Strong", "Public and private information", "Even inside information"]
          ]
        },
        pitfalls: [
          "Weak form mostly holds. Semi-strong form is the most tested. Strong form rarely holds.",
          "Liquid and efficient are not the same. Noise traders add liquidity without adding accuracy.",
          "The strong form is a benchmark, not reality. Insider trading laws exist because private information can beat the market.",
          "The forms nest: semi-strong includes weak, and strong includes both."
        ],
        connectsNote: "Week 1 defined market efficiency. In week 5, the efficient-market idea supports passive investing in the market portfolio."
      },
      {
        id: "w04-market-structure",
        conceptIds: ["c.market-structure", "c.exchange-designs", "c.nasdaq", "c.ecn"],
        heading: "Market structure: exchanges, dealers, ECNs, and direct trades",
        body: {
          what: "<b>Market structure</b> is the set of rules, participants, and mechanisms of a trading venue. It decides how prices form, the price you pay, the speed, and the cost.",
          why: "The same Infosys share can trade on the NSE, through dealers, or in a private block deal, each at a slightly different price. Structure equals outcome.",
          how: [
            "<b>Exchanges</b> (NSE, BSE, NYSE): only members trade. Each listed stock has a DMM on the NYSE.",
            "<b>OTC dealer networks:</b> competing dealers quote bids and asks, and the spread is their profit. <b>NASDAQ</b> is famous as an exchange, but it is technically an OTC dealer quotation network.",
            "<b>Direct trading:</b> large institutions trade blocks with each other, off the exchange.",
            "<b>Electronic communication network (ECN):</b> Instinet and Archipelago match investor orders directly and bypass dealers. ECNs trade around the clock, with spreads often near zero.",
            "NASDAQ reforms: the small order execution system (SOES, 1987) auto-filled small orders. ECNs came next. A 1997 rule made NASDAQ display all customer limit orders. Spreads narrowed."
          ]
        },
        table: {
          headers: ["Exchange", "Design"],
          rows: [
            ["NYSE", "Hybrid: DMMs plus electronic matching. Moderate transparency. Specialist obligations drive the spread. Liquidity is strong in blue chips."],
            ["NASDAQ", "Dealer-driven: many dealers compete. Lower transparency. Dealer competition drives the spread and the liquidity."],
            ["NSE India", "Electronic and order-driven: an automatic order book. Highest transparency, because the full book is visible. Book depth drives the spread. Liquidity is high in large caps."]
          ]
        },
        example: {
          title: "6 May 2010: the flash crash",
          steps: [
            "At 2:45 pm in New York, the Dow fell nearly 1,000 points in 14 minutes.",
            "Procter & Gamble briefly traded at 1 cent a share. Within minutes, prices bounced back.",
            "The cause was not a recession or a war. It was algorithms, order types, and fragmented venues interacting."
          ],
          result: "Market structure can make the difference between order and chaos."
        },
        pitfalls: [
          "ECNs have low transparency, because they can hold hidden orders. They also fragment the market.",
          "The transcript drops the hour. The steepest fall came at about 2:45 pm.",
          "Under the Kyle lens, every order on the NSE leaves a footprint, because the full book is visible."
        ]
      },
      {
        id: "w04-trading-costs",
        conceptIds: ["c.trading-costs", "c.market-competition-reforms"],
        heading: "Trading costs and the reforms that cut them",
        body: {
          what: "<b>Trading costs</b> have two parts. Explicit costs are the disclosed broker commissions. Implicit costs are hidden and often larger.",
          why: "Costs come straight out of your return. Competition between NYSE, NASDAQ, and ECNs drove costs down for every investor.",
          how: [
            "<b>Explicit:</b> full-service brokers charge more for advice and research. Discount brokers such as Zerodha and Groww give low-cost execution only.",
            "<b>Implicit:</b> the bid-ask spread, which you cross on entry and on exit.",
            "<b>Implicit:</b> price impact, when a large order moves the price against you before the fill completes.",
            "<b>Implicit:</b> payment for order flow. A broker gets a rebate for routing your order, which is a conflict of interest.",
            "<b>Intermarket Trading System (ITS):</b> links exchanges and routes each order to the best price.",
            "<b>Decimalisation (2001):</b> 1-cent ticks replaced 1/8-dollar ticks. Spreads collapsed and trading costs fell."
          ]
        },
        table: {
          headers: ["Cost", "Type", "Visible?"],
          rows: [
            ["Broker commission", "Explicit", "Yes, fully disclosed"],
            ["Bid-ask spread", "Implicit", "No"],
            ["Price impact", "Implicit", "No"],
            ["Payment for order flow", "Implicit conflict", "No"]
          ]
        },
        example: {
          title: "What decimalisation did to the minimum tick",
          steps: [
            "Old minimum tick = 1/8 dollar = 12.5 cents.",
            "New minimum tick = 1 cent.",
            "1 / 12.5 = 0.08. The smallest possible spread fell to 8% of its old size."
          ],
          result: "Finer prices let competition squeeze spreads. Dealer revenues came under pressure."
        },
        pitfalls: [
          "A zero-commission broker is not a zero-cost broker. The spread and price impact remain.",
          "Competition through linkage (ITS), electronification (ECNs), and finer pricing (decimalisation) lowered costs for small investors."
        ]
      },
      {
        id: "w04-margin",
        conceptIds: ["c.margin-trading"],
        heading: "Margin trading: buying with borrowed money",
        body: {
          what: "In <b>margin trading</b>, an investor borrows part of the purchase price from the broker through broker's call loans. The investor's own money is the equity in the account.",
          why: "Leverage lets you hold more shares than your cash buys. It amplifies gains and losses alike.",
          how: [
            "Percent margin = equity in the account / value of the securities.",
            "In the US, the Federal Reserve Board sets the initial margin at 50%.",
            "If the margin falls below the maintenance level, the broker issues a <b>margin call</b>. You must add money, or the broker sells your shares."
          ]
        },
        formula: [
          { label: "Percent margin", latex: "\\text{Margin} = \\frac{\\text{Equity in account}}{\\text{Value of securities}}", where: ["Equity = value of securities - loan"] }
        ],
        example: {
          title: "Rs 1,00,000 of shares with Rs 40,000 borrowed",
          given: "Shares worth Rs 1,00,000. Loan from the broker Rs 40,000. The shares then fall to Rs 70,000.",
          steps: [
            "Equity at the start = 1,00,000 - 40,000 = Rs 60,000.",
            "Margin at the start = 60,000 / 1,00,000 = 60%.",
            "After the fall, equity = 70,000 - 40,000 = Rs 30,000. The loan stays the same.",
            "Margin after the fall = 30,000 / 70,000 = 42.9%, about 43%.",
            "The shares fell 30%. Your equity fell (60,000 - 30,000) / 60,000 = 50%."
          ],
          result: "A 30% fall in the shares cuts your own money in half."
        },
        visual: {
          widget: "bar",
          title: "A 30% fall in the shares wipes out half of the investor's equity",
          caption: "The margin example from the lesson, with the corrected starting value of Rs 1,00,000.",
          conceptIds: ["c.margin-trading"],
          alt: "Two bars. The value of the shares falls 30%. The investor's equity falls 50%, because the Rs 40,000 loan does not fall.",
          params: {
            categories: ["Value of shares", "Investor equity"],
            values: [-30, -50],
            highlight: "Investor equity",
            role: "risk",
            format: "pct",
            digits: 0,
            xLabel: "Change after the fall (%)"
          }
        },
        pitfalls: [
          "The transcript says Rs 1,000,000 of shares. The numbers work only for Rs 1,00,000 (one lakh): 60,000 / 1,00,000 = 60%.",
          "The loan does not shrink when the price falls. All of the loss comes out of your equity.",
          "A margin call forces a sale at the worst moment. Discipline beats leverage."
        ],
        connectsNote: "Week 10 uses the same ideas for futures: leverage, maintenance margin, and margin calls, settled daily through mark-to-market."
      },
      {
        id: "w04-short-selling",
        conceptIds: ["c.short-selling"],
        heading: "Short selling and the uptick rule",
        body: {
          what: "A <b>short seller</b> borrows shares, sells them at once, and buys them back later to return them. The short seller gains if the price falls.",
          why: "Without short sellers, only optimists trade. Short selling lets bearish views into prices and improves price discovery.",
          how: [
            "<b>Borrow:</b> take the shares from the broker's inventory or another lender.",
            "<b>Sell:</b> sell the borrowed shares at the market price.",
            "<b>Pay dividends:</b> pay any dividend to the lender during the borrow. Post margin as well.",
            "<b>Cover:</b> buy the shares back and return them.",
            "<b>Uptick rule:</b> a short sale can happen only after a price rise. The rule stops waves of shorts from pushing a falling stock down faster."
          ]
        },
        example: {
          title: "Short 100 shares at Rs 500 (illustrative numbers)",
          given: "Borrow and sell 100 shares at Rs 500. Proceeds Rs 50,000.",
          steps: [
            "Price falls to Rs 420. Cover cost = 100 × 420 = Rs 42,000.",
            "Gain = 50,000 - 42,000 = Rs 8,000, before dividends and fees.",
            "Price rises to Rs 650 instead. Cover cost = 100 × 650 = Rs 65,000.",
            "Loss = 65,000 - 50,000 = Rs 15,000. Each extra rupee of price adds Rs 100 of loss."
          ],
          result: "The gain stops at Rs 50,000 (price at zero). The loss has no limit."
        },
        visual: {
          widget: "line",
          title: "A short gains Rs 500 a share at most, but its loss grows with every rupee of rise",
          caption: "Profit or loss per share at the close of the position, for a short sale and a purchase, both at Rs 500.",
          conceptIds: ["c.short-selling"],
          alt: "Two straight lines crossing at Rs 500. The short seller gains up to Rs 500 if the price falls to zero and loses Rs 500 at Rs 1,000, with no limit above. The buyer is the mirror image.",
          params: {
            x: [0, 250, 500, 750, 1000],
            series: [
              { label: "Short seller", values: [500, 250, 0, -250, -500], role: "risk" },
              { label: "Buyer", values: [-500, -250, 0, 250, 500], role: "context" }
            ],
            xLabel: "Share price when the position closes (Rs)",
            yLabel: "Profit or loss per share (Rs)",
            yFormat: "rs",
            emphasis: 0
          }
        },
        pitfalls: [
          "A buyer can lose at most the money invested. A short seller's loss is theoretically unlimited.",
          "Borrowing limits, margin rules, and exchange controls bound the short position."
        ]
      },
      {
        id: "w04-clearing",
        conceptIds: ["c.clearing-settlement-process"],
        heading: "From trade to finality: the five steps",
        body: {
          what: "The <b>clearing and settlement process</b> turns an executed trade into a legal transfer of ownership. It runs in five steps.",
          why: "A trade is not complete when it executes. Clearing works out who owes what. Settlement moves the cash and the shares.",
          how: [
            "<b>1. Execution:</b> buyer, seller, price, and quantity are locked in on a timestamped record. In the US this is the consolidated tape.",
            "<b>2. Matching:</b> both brokers match the security, the price, and the counterparty. Any mismatch creates a break, and the trade waits.",
            "<b>3. Clearing and netting:</b> the clearing house offsets all buy and sell obligations in each stock. The central counterparty steps in.",
            "<b>4. Settlement:</b> the buyer delivers cash and the seller delivers shares. India does this on T+1.",
            "<b>5. Finality:</b> the depository records the transfer. Ownership is now irrevocable."
          ]
        },
        visual: {
          widget: "mermaid",
          title: "A trade becomes final only after clearing, netting, and settlement on T+1",
          caption: "The life of an equity trade in India, from order to finality.",
          conceptIds: ["c.clearing-settlement-process", "c.clearing-corporation", "c.settlement-cycle"],
          alt: "An order executes on the exchange, is matched, and is cleared and netted by the central counterparty. It settles on T+1, and the depository records it as final.",
          code: "flowchart TD\n  A[\"Order: investor to broker\"] --> B[\"Execution on the exchange\"]\n  B --> C[\"Matching: security, price, party\"]\n  C --> D[\"Clearing and netting by the CCP\"]\n  D --> E[\"Settlement on T+1: cash for shares\"]\n  E --> F[\"Finality: depository records the transfer\"]\n  class A,B,C,E,F ctx\n  class D safe"
        },
        example: {
          title: "Netting at Zerodha",
          given: "On one day, Zerodha clients buy 1,00,000 Infosys shares and sell 95,000 Infosys shares.",
          steps: [
            "Gross movement = 1,00,000 + 95,000 = 1,95,000 shares (1.95 lakh).",
            "Net movement = 1,00,000 - 95,000 = 5,000 shares.",
            "Saving = 1,90,000 / 1,95,000 = 97.4% fewer shares move."
          ],
          result: "Only 5,000 net shares change hands."
        },
        pitfalls: [
          "The transcript dates Black Monday to November 1987. Black Monday was 19 October 1987. The Dow lost about 22% in one day, and settlement nearly failed.",
          "Matching needs three items to agree: security, price, and counterparty."
        ],
        connectsNote: "Week 3 introduced the clearing house for futures. Week 10 adds daily mark-to-market through the same clearing house."
      },
      {
        id: "w04-ccp",
        conceptIds: ["c.clearing-corporation", "c.depository"],
        heading: "The central counterparty and the depositories",
        body: {
          what: [
            "A <b>central counterparty (CCP)</b> becomes the buyer to every seller and the seller to every buyer. In India, NSCCL does this for NSE trades. In the US, NSCC does it.",
            "A <b>depository</b> holds shares electronically in demat accounts. India has NSDL and CDSL. The US has DTCC."
          ],
          why: "Without a CCP, you would worry if a stranger can deliver. The CCP honours the trade if one party defaults. Counterparty risk becomes a non-issue for the investor.",
          how: [
            "The CCP inserts itself legally between the buyer and the seller. Each side faces only the CCP.",
            "The CCP nets obligations, so far less cash and fewer shares move.",
            "At settlement, the depository moves the shares between demat accounts and records the new owner."
          ]
        },
        visual: {
          widget: "mermaid",
          title: "The buyer and the seller never face each other, only the central counterparty",
          caption: "The CCP stands in the middle of every trade and guarantees both sides. The depository records the transfer.",
          conceptIds: ["c.clearing-corporation", "c.depository"],
          alt: "The buyer sends cash to the central counterparty NSCCL and gets shares from it. The seller sends shares to the CCP and gets cash from it. The depository updates the demat accounts.",
          code: "flowchart TD\n  B[\"Buyer\"] <-->|\"cash for shares\"| C[\"CCP: NSCCL\"]\n  S[\"Seller\"] <-->|\"shares for cash\"| C\n  C --> D[\"Depository: NSDL or CDSL\"]\n  class B,S,D ctx\n  class C safe"
        },
        pitfalls: [
          "The CCP removes counterparty risk for the investor. It does not remove market risk: prices can still fall.",
          "Post-2008 reform applied the same CCP idea to standardised OTC derivatives."
        ]
      },
      {
        id: "w04-settlement-cycle",
        conceptIds: ["c.settlement-cycle"],
        heading: "The settlement cycle: T+1",
        body: {
          what: "The <b>settlement cycle</b> is the time from trade date (T) to settlement. India moved to T+1 in January 2023, one of the fastest cycles in the world.",
          why: "Until settlement, each side is exposed to the other. Each day removed from the cycle removes a day of counterparty risk from the whole system.",
          how: [
            "Count working days after the trade date. Weekends and exchange holidays do not count.",
            "US history: T+5 before 1995, then T+3, then T+2 in 2017, then T+1 in 2024."
          ]
        },
        example: {
          title: "When does a Friday trade settle?",
          given: "You buy shares on the NSE on Friday, 4 December 2026. Monday, 7 December, is a working day.",
          steps: [
            "Trade date T = Friday, 4 December.",
            "Saturday and Sunday are not working days.",
            "T+1 = the next working day = Monday, 7 December.",
            "Under the old T+2 cycle, settlement would be Tuesday, 8 December."
          ],
          result: "The shares reach your demat account on Monday, 7 December."
        },
        visual: {
          widget: "bar",
          title: "Settlement shrank from five days to one, and India reached T+1 before the US",
          caption: "Settlement cycles from the lesson. India moved to T+1 in January 2023, the US in 2024.",
          conceptIds: ["c.settlement-cycle"],
          alt: "Bars of settlement days: US before 1995 five days, 1995 to 2017 three days, 2017 to 2024 two days, from 2024 one day. India from January 2023 one day.",
          params: {
            categories: ["US before 1995", "US 1995 to 2017", "US 2017 to 2024", "US from 2024", "India from January 2023"],
            values: [5, 3, 2, 1, 1],
            highlight: "India from January 2023",
            role: "market",
            format: "num",
            digits: 0,
            xLabel: "Working days from trade to settlement (T+n)"
          }
        },
        pitfalls: [
          "The week Introduction and Summary mention same-day and T+2 settlement. The clearing lesson says that India settles on T+1 since January 2023. Use T+1.",
          "T+1 counts working days, not calendar days."
        ]
      },
      {
        id: "w04-guardrails",
        conceptIds: ["c.securities-acts", "c.insider-trading", "c.circuit-breaker"],
        heading: "The guardrails: securities laws, insider trading, and circuit breakers",
        body: {
          what: [
            "The <b>Securities Act of 1933</b> requires full disclosure and a prospectus filed with the SEC for a new public issue.",
            "The <b>Securities Exchange Act of 1934</b> created the SEC and governs secondary trading."
          ],
          why: "Information asymmetry is policed by law. Panic is slowed by preset halts. Both protect trust in the market.",
          how: [
            "1934 Act: every broker and dealer must register. It underpins action against fraud and market manipulation.",
            "<b>Insider trading:</b> trading on material non-public information held by officers, directors, or major shareholders. It is a crime, with fines, disgorgement of gains, and prison.",
            "<b>Circuit breaker:</b> when the index falls past preset thresholds, the exchange halts trading for a time. The pause stops panic cascades."
          ]
        },
        table: {
          headers: ["Rule", "Market", "Main idea"],
          rows: [
            ["Securities Act 1933", "Primary", "Give investors the facts and let them decide"],
            ["Securities Exchange Act 1934", "Secondary", "Create the SEC, register brokers and dealers"],
            ["Insider trading law", "Secondary", "Ban trades on material non-public information"],
            ["Circuit breaker", "Secondary", "Halt trading after a large index fall"]
          ]
        },
        pitfalls: [
          "The insider definition is fuzzy. Suppliers, analysts, and consultants can also get material information through their work.",
          "Insider trading laws exist because strong-form efficiency rarely holds.",
          "In India, SEBI plays the role of the SEC. Exchange listing rules make companies disclose information on time."
        ]
      },
      {
        id: "w04-price-vs-value",
        conceptIds: ["c.price-vs-value", "c.stock-value-from-dividends"],
        heading: "From the live class: price versus value",
        body: {
          what: [
            "<b>Price</b> is what you pay. A buyer and a seller negotiate it in the market.",
            "<b>Value</b> is what you get: the benefit that you expect from the asset in the future."
          ],
          why: "The instructor called valuation the gateway into core finance. The secondary market gives the price. Finance asks if the price is worth paying.",
          how: [
            "While you hold a share, it pays dividends. Thus the value of a stock comes from its expected stream of future dividends.",
            "A bond's value comes from its interest payments and the return of the principal.",
            "The first principle of valuation is the time value of money."
          ]
        },
        example: {
          title: "A Rs 100 share and its dividends",
          given: "You pay Rs 100 for a share. You expect dividends of Rs 5 next year, Rs 6 the year after, then Rs 6.5, and so on.",
          steps: [
            "The Rs 100 is the price, agreed with the seller.",
            "The stream Rs 5, Rs 6, Rs 6.5, and onwards is the value that you expect to get.",
            "From week 5 onwards, the course uses the time value of money to compare the two."
          ],
          result: "Buy if the value of the future dividends is at least the price."
        },
        pitfalls: [
          "Instructor stress: valuation does not start from a future selling price. Each investor has a different horizon, so no common selling date exists.",
          "A machine bought for Rs 10,000 has a price of Rs 10,000. Its value is the future benefit that it adds to the business."
        ],
        connectsNote: "Week 6 values an asset as the present value of its future cash flows. Week 7 owns the time value of money."
      }
    ]
  },
  quick: {
    keyIdeas: [
      "<b>Primary versus secondary market</b>: the company gets money only at the issue. Later trades create liquidity, not capital.",
      "A <b>stock exchange</b> is a central auction. The price forms where the highest bid meets the lowest ask. India has the <b>BSE</b> (Sensex) and the <b>NSE</b> (Nifty 50). <b>SEBI</b> regulates both.",
      "Four <b>order types</b>: market (speed), limit (price), stop-loss (cap a loss), stop-buy (catch a breakout).",
      "The <b>over-the-counter (OTC) market</b> is a dealer network with bilateral prices and low transparency. Bonds, currencies, and most derivatives trade there.",
      "<b>Market liquidity</b> needs speed and a fair price. The <b>dimensions of liquidity</b>: tightness, depth, breadth, immediacy, resiliency. Illiquid assets pay a <b>liquidity premium</b>.",
      "Measures: <b>bid-ask spread</b>, <b>relative spread</b>, turnover ratio, <b>Amihud illiquidity measure</b>, Kyle's lambda.",
      "<b>EMH</b>: weak form (past prices), semi-strong form (public information), strong form (all information, rarely holds). Liquidity helps efficiency but does not guarantee it.",
      "<b>Trading costs</b> are explicit and implicit. <b>Margin trading</b> and <b>short selling</b> amplify risk. The <b>clearing and settlement process</b> runs through a <b>central counterparty</b> on <b>T+1</b>. Live class: <b>price versus value</b>, and <b>stock value from future dividends</b>."
    ],
    formulas: [
      { label: "Bid-ask spread", latex: "\\text{Spread} = \\text{Ask} - \\text{Bid}" },
      { label: "Relative spread", latex: "\\frac{\\text{Ask} - \\text{Bid}}{M}, \\qquad M = \\frac{\\text{Ask} + \\text{Bid}}{2}" },
      { label: "Amihud ILLIQ", latex: "\\frac{1}{T} \\sum_{t=1}^{T} \\frac{\\lvert R_{t} \\rvert}{\\text{Volume}_{t}}" },
      { label: "Kyle's lambda", latex: "\\Delta P = \\lambda Q" },
      { label: "Percent margin", latex: "\\text{Margin} = \\frac{\\text{Equity in account}}{\\text{Value of securities}}" }
    ],
    traps: [
      "Fast is not liquid. A Rs 50,000 phone sold for Rs 500 sells fast but loses value.",
      "Divide the spread by the midpoint. Compare stocks with the relative spread, not the rupee spread.",
      "Higher Amihud ILLIQ or lambda means less liquid. Higher turnover means more liquid.",
      "The margin example is Rs 1,00,000, not Rs 1,000,000. The loan does not fall, so a 30% price fall cuts equity by 50%.",
      "A short seller's loss is unlimited. A buyer's loss stops at the money invested.",
      "India settles on T+1 working days, not T+2."
    ],
    recall: [
      { q: "Bid Rs 998, ask Rs 1,002. Find the spread and the relative spread.", a: "Spread = Rs 4. Midpoint = Rs 1,000. Relative spread = 4 / 1,000 = 0.4%." },
      { q: "You buy Rs 1,00,000 of shares with Rs 40,000 borrowed. The shares fall to Rs 70,000. What is your margin?", a: "Equity = 70,000 - 40,000 = Rs 30,000. Margin = 30,000 / 70,000 = 42.9%, down from 60%." },
      { q: "You buy an IPO share at Rs 100 and sell it to a friend for Rs 150. What does the company get?", a: "Nothing. It got Rs 100 at the IPO. The resale is a secondary market trade." },
      { q: "Clients buy 1,00,000 and sell 95,000 Infosys shares on one day. How many shares move after netting?", a: "5,000 net shares, not 1.95 lakh." },
      { q: "Which form of the EMH makes fundamental analysis useless, and which form rarely holds?", a: "Semi-strong: all public information is in the price. Strong rarely holds, thus insider trading laws exist." }
    ]
  },
  chains: [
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
