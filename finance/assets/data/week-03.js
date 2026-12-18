// Week 3 notes, schema v2. Source: _work/v2-spec/week-03.mjs. Built by scripts/finance-v2-convert.mjs from _work/v1/week-03.js. Edit the spec, not this file.
window.FIN_NOTES = window.FIN_NOTES || { weeks: {} };
window.FIN_NOTES.weeks["week-03"] = {
  "week": 3,
  "title": "Types of Financial Securities",
  "module": "Markets and institutions",
  "overview": "Which instruments carry money from savers to firms, and which instruments move risk between people? This week meets stocks and bonds, the derivatives that transfer price risk, and the pooled vehicles: mutual funds, exchange-traded funds, insurance, and pensions.",
  "bigIdeas": [
    {
      "text": "Every instrument is a deal on two questions: who carries the risk, and who is paid first. Lenders hold a fixed claim and get paid first. Owners hold the leftover and get paid last.",
      "sections": [
        "w03-financing-choice",
        "w03-stock",
        "w03-equity-risk",
        "w03-bond",
        "w03-bond-issuers"
      ]
    },
    {
      "text": "A share earns through capital gains and dividends. Its price follows firm value, and paying a dividend only moves value from the price into your hand.",
      "sections": [
        "w03-share-price",
        "w03-equity-returns",
        "w03-dividend-policy"
      ]
    },
    {
      "text": "Derivatives move price risk to whoever wants it. A futures contract binds both sides, and an option gives only the buyer a choice, for a premium.",
      "sections": [
        "w03-derivatives",
        "w03-futures",
        "w03-futures-profit",
        "w03-hedging",
        "w03-options",
        "w03-option-payoffs",
        "w03-six-positions"
      ]
    },
    {
      "text": "Pools share risk across many people. Mutual funds and ETFs share market risk, insurance shares the risk of loss, and pensions decide who carries the risk of retirement income.",
      "sections": [
        "w03-mutual-fund",
        "w03-nav-fund-types",
        "w03-etf-hedge-fund",
        "w03-insurance",
        "w03-pensions"
      ]
    }
  ],
  "storyline": [
    {
      "section": "w03-financing-choice",
      "text": "A firm raises money as equity or debt, for the short or long term. Each choice gives the saver a different claim."
    },
    {
      "section": "w03-stock",
      "text": "A stock is the ownership claim. Next we see what a share is worth and how it pays."
    },
    {
      "section": "w03-equity-risk",
      "text": "Owners are paid last, so stocks carry more risk than the lender's claim, the bond."
    },
    {
      "section": "w03-bond",
      "text": "A bond is a fixed promise. Issuers and taxes decide which bond pays more in your hand. But bond prices still move."
    },
    {
      "section": "w03-derivatives",
      "text": "Price moves can hurt holders. Derivatives let people move that price risk to someone else."
    },
    {
      "section": "w03-futures",
      "text": "A futures contract binds both sides, so profit and loss can be large. Options give the buyer a choice, for a premium."
    },
    {
      "section": "w03-six-positions",
      "text": "Six positions sum up the derivatives. Small investors then pool money to reach stocks and bonds, and to share risk."
    },
    {
      "section": "w03-pensions",
      "text": "Mutual funds, insurance, and pensions pool money. The key question is who carries the investment risk."
    }
  ],
  "detailed": {
    "sections": [
      {
        "id": "w03-financing-choice",
        "conceptIds": [
          "c.financing-choice",
          "c.market-comparison",
          "c.why-borrow-long"
        ],
        "heading": "A firm picks its funding by time (short or long) and by type (debt or equity)",
        "takeaway": "A firm funds itself with owned money (equity) or borrowed money (debt), for the short term or the long term.",
        "builds": {
          "id": "c.money-market",
          "text": "Week 1 drew the money market and the capital market. This week puts a price and a risk on each."
        },
        "blocks": [
          {
            "type": "list",
            "label": "Equity or debt",
            "items": [
              "<b>Owned funds</b> (equity) come from founders and investors, plus profits that the firm keeps.",
              "<b>Borrowed funds</b> (debt) are bonds and bank loans that the firm must repay with interest.",
              "Interest is fixed and due even with no profit. Dividends flow only when there is a surplus to share.",
              "Time horizon, flexibility, and cost drive the choice. Match the funding to the asset: a long-lived asset needs long-term funds."
            ]
          },
          {
            "type": "compare",
            "label": "Three markets",
            "headers": [
              "Market",
              "Maturity",
              "Return and risk"
            ],
            "rows": [
              [
                "Money",
                "One year or less",
                "Interest. Low risk, paid first."
              ],
              [
                "Bond",
                "1 to 30 years",
                "Coupons. Moderate risk, paid second."
              ],
              [
                "Stock",
                "None",
                "Dividends and gains. High risk, paid last."
              ]
            ]
          },
          {
            "type": "compare",
            "label": "Who trades what",
            "headers": [
              "Market",
              "Instruments",
              "Typical holders"
            ],
            "rows": [
              [
                "Money market",
                "T-bills, certificates of deposit (CDs), commercial paper (CP), and repos",
                "Banks and corporate treasuries"
              ],
              [
                "Bond market",
                "Government and corporate bonds",
                "Insurers and pension funds"
              ],
              [
                "Stock market",
                "Common and preferred stock",
                "Retail investors and institutions"
              ]
            ]
          },
          {
            "type": "example",
            "title": "Why Reliance funds a refinery with a long-term bond",
            "given": "A refinery takes six years to build. Commercial paper (CP) is cheaper but matures in a few months.",
            "steps": [
              "Rolling CP means a new loan every few months, at whatever rate the market sets then.",
              "Each rate rise makes the project cost more.",
              "A long-term bond fixes the rate for the full life of the project."
            ],
            "result": "The bond costs more, but it buys planning certainty for capital spending and dividends."
          },
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "Stocks and bonds raise money, pools gather it, and derivatives move its risk",
            "caption": "The five instrument families of Week 3. Savers can also buy stocks and bonds directly, without a pool. Dotted lines show derivatives moving price risk.",
            "conceptIds": [
              "c.financing-choice",
              "c.stock",
              "c.bond",
              "c.derivative",
              "c.mutual-fund",
              "c.insurance"
            ],
            "alt": "Savers fund firms through stocks and bonds, directly or through mutual funds, insurance, and pensions. Derivatives sit beside stocks and bonds and transfer their price risk.",
            "code": "flowchart TD\n  S[\"Savers\"] --> P[\"Funds, insurers,<br>pensions\"]\n  P --> E[\"Equity:<br>stocks\"]\n  P --> D[\"Debt:<br>bonds\"]\n  E --> F[\"Firms and governments\"]\n  D --> F\n  V[\"Derivatives\"] -.-> E\n  V -.-> D\n  class V deriv\n  class S,P,E,D,F ctx"
          },
          {
            "type": "mistakes",
            "items": [
              "The Stocks lesson lists four money market workhorses (T-bills, CDs, CP, repos). The Bonds lesson adds bankers' acceptances and Eurodollars and calls them five. Both lists are correct.",
              "Long-term debt is not \"bad\" because it costs more. The extra cost pays for certainty about the rate."
            ]
          }
        ],
        "background": "Savers have surplus money, and firms need it for plants, projects, and research. The live class calls these the two pillars of finance: the savers and the users of money. Instruments connect the two."
      },
      {
        "id": "w03-stock",
        "conceptIds": [
          "c.stock",
          "c.shareholder-rights"
        ],
        "heading": "A stock is a slice of ownership with a vote and no promised payment",
        "takeaway": "A stock is partial ownership of a company. It gives a vote and a claim on what is left, but no promised payment.",
        "builds": {
          "id": "c.ipo",
          "text": "Week 2 showed how an investment bank brings new shares to market in an initial public offering (IPO)."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A <b>stock</b> (share, equity) is partial ownership of a company. Shareholders are owners, not lenders, so they share both profits and losses."
          },
          {
            "type": "list",
            "label": "Three shareholder rights",
            "ordered": true,
            "items": [
              "Vote to elect the board of directors, who oversee how the firm is run.",
              "Vote on big decisions: mergers, major acquisitions, and changes to the corporate charter.",
              "<b>Residual claim:</b> after creditors, employees, and tax authorities get paid, what remains belongs to shareholders."
            ]
          },
          {
            "type": "example",
            "title": "Zomato listing day, July 2021",
            "given": "IPO price Rs 76. Opening price on the NSE Rs 116.",
            "steps": [
              "Gain = 116 - 76 = Rs 40 per share.",
              "Gain in % = 40 / 76 = 52.6%."
            ],
            "result": "About a 53% jump in one session. The buyers owned a fraction of the company, not a delivery bike."
          },
          {
            "type": "mistakes",
            "items": [
              "Equity offers ownership and an upside with no cap. The price is less certainty and the last place in the queue.",
              "A shareholder owns a fraction of the whole firm, not any one asset of the firm."
            ]
          }
        ],
        "background": "A firm issues equity to raise capital without the fixed interest that debt demands. Shares change hands on regulated exchanges: the National Stock Exchange (NSE) and the BSE in India, the New York Stock Exchange (NYSE) in the US. Week 4 shows how the shares then trade on the exchange."
      },
      {
        "id": "w03-share-price",
        "conceptIds": [
          "c.share-price-per-share",
          "c.share-as-claim"
        ],
        "heading": "Price per share is firm value divided by the number of shares",
        "takeaway": "Price per share is firm value divided by the number of shares. If firm value doubles and the share count stays, the price doubles.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A cake cut into 10 or 500 slices is still the same cake. A share is a claim on its assets, earnings, and cash flows, in proportion to the shares held."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Price per share",
                "latex": "P = \\frac{\\text{Firm value}}{\\text{Number of shares}}",
                "where": [
                  "Value goes in the numerator, the number of slices in the denominator"
                ]
              }
            ]
          },
          {
            "type": "example",
            "title": "A company worth Rs 1,000",
            "given": "Firm value Rs 1,000, cut into 10 shares. You buy 2 shares. Later the firm value doubles to Rs 2,000.",
            "steps": [
              "Price per share = 1,000 / 10 = Rs 100. Two shares cost Rs 200.",
              "New price per share = 2,000 / 10 = Rs 200.",
              "Your 2 shares are now worth Rs 400.",
              "Claim on profit: two holders of 5 shares each split a profit of Rs 120 as Rs 60 each."
            ],
            "result": "Firm value rose 100%, so your investment rose 100%. The number of shares that you hold does not change the rate."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Value goes in the numerator. The number of slices goes in the denominator.",
              "Students often confuse who owns the profit. It belongs to the shareholders, not to managers, employees, or the government.",
              "Weeks 1 to 4 carry less exam weight. Learn the share, its two returns, and dividends well."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Graded quiz 1 follows Week 3: 20 multiple-choice questions at 0.5 marks each. The TA calls it a \"20 marks quiz\", but 20 × 0.5 = 10 marks, the 10% quiz."
            ]
          }
        ],
        "background": "The instructor builds the rest of the course on this picture, and every share is equal, like every vote in an election. Only the size of the cake drives the value of a slice. When you buy a share in the market, another investor sells it, so the number of shares does not change."
      },
      {
        "id": "w03-equity-returns",
        "conceptIds": [
          "c.equity-returns"
        ],
        "heading": "A share pays back through capital gains and dividends only",
        "takeaway": "An equity investor earns in two ways only: a capital gain when the price rises, and a dividend paid from profits.",
        "blocks": [
          {
            "type": "list",
            "label": "The two returns",
            "items": [
              "<b>Capital gain</b> = sell price - buy price. It is real only when you sell.",
              "<b>Dividend:</b> cash from profits, if the board decides to pay.",
              "Both scale with the number of shares held."
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "A house near a new mall rises in value, but you get cash only when you sell. Dividends are like rent."
          },
          {
            "type": "example",
            "title": "Capital gain on Infosys",
            "given": "Buy Infosys at Rs 1,400. Sell at Rs 1,700.",
            "steps": [
              "Gain per share = 1,700 - 1,400 = Rs 300.",
              "Gain in % = 300 / 1,400 = 21.4%.",
              "With 10 shares, the gain is Rs 3,000."
            ],
            "result": "Capital gain = Rs 300 per share."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Wanting both large dividends and fast price growth from one stock is greed. A firm that pays out its profit cannot also reinvest it."
            ]
          }
        ],
        "background": "Dividends usually arrive each quarter or half year."
      },
      {
        "id": "w03-dividend-policy",
        "conceptIds": [
          "c.dividend-vs-reinvestment"
        ],
        "heading": "Paying a dividend or reinvesting does not change shareholder wealth",
        "takeaway": "In theory, a dividend only moves value from the share price into your hand. Your wealth stays the same.",
        "blocks": [
          {
            "type": "compare",
            "label": "Pay or reinvest",
            "headers": [
              "",
              "Pay a dividend",
              "Reinvest"
            ],
            "rows": [
              [
                "Share price",
                "Falls by the dividend",
                "Stays higher"
              ],
              [
                "Cash in hand",
                "Yes",
                "No"
              ],
              [
                "Wealth",
                "Same",
                "Same"
              ],
              [
                "Right when",
                "Firm earns less than investors",
                "Firm earns more than investors"
              ],
              [
                "Typical firm",
                "Mature",
                "Young, fast growing"
              ]
            ]
          },
          {
            "type": "example",
            "title": "ABC pays Rs 5, XYZ pays nothing",
            "given": "Both firms earn the same profit. Illustration: each share is worth Rs 105 before the decision.",
            "steps": [
              "ABC pays Rs 5 a share. The share falls to Rs 100. Wealth = 100 + 5 cash = Rs 105.",
              "XYZ keeps the Rs 5. The share stays at Rs 105. Wealth = Rs 105.",
              "Investor can earn 15% elsewhere. A firm project at 50% justifies no dividend.",
              "A firm project at 10% does not. The investor wants the cash."
            ],
            "result": "Wealth is the same. The choice only moves value between today (cash) and tomorrow (share price)."
          },
          {
            "type": "list",
            "label": "How to choose",
            "items": [
              "Reinvest only if the firm's projects earn more than shareholders can earn elsewhere. Otherwise pay the profit out.",
              "Young investors tend to prefer reinvestment. Investors near retirement tend to prefer regular income."
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Remember for life that it makes no difference if a firm pays dividends or reinvests.",
              "Many investors think a dividend payer is a good firm. A firm is good if it invests well."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Do not judge a firm good or bad by its dividend policy. Microsoft paid no dividends for more than 20 years. That alone did not make it a bad firm."
            ]
          }
        ],
        "background": "Week 4 values a stock from its dividends, and week 6 uses dividends in valuation and portfolio work."
      },
      {
        "id": "w03-equity-risk",
        "conceptIds": [
          "c.equity-risk",
          "c.common-vs-preferred"
        ],
        "heading": "Stocks are riskier than bonds because owners are paid last",
        "takeaway": "Shareholders stand last in line and get no promise. Stocks are riskier than bonds of the same firm and must offer a higher expected return.",
        "blocks": [
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "Common shareholders get paid last, so they carry the most risk",
            "caption": "Payout order when a company is wound up. Each level gets paid only after the level above it is paid in full.",
            "conceptIds": [
              "c.equity-risk",
              "c.common-vs-preferred",
              "c.shareholder-rights"
            ],
            "alt": "Assets from a liquidation flow first to senior creditors, employees, and tax authorities, then to subordinated creditors, then to preferred stockholders. Common stockholders get only what is left.",
            "code": "flowchart TD\n  A[\"Company wound up: assets sold\"] --> B[\"Senior creditors, employees, tax authorities\"]\n  B --> C[\"Subordinated creditors\"]\n  C --> D[\"Preferred stockholders\"]\n  D --> E[\"Common stockholders: whatever is left\"]\n  class E risk\n  class A,B,C,D ctx"
          },
          {
            "type": "list",
            "label": "Four reasons for the extra risk",
            "ordered": true,
            "items": [
              "<b>Lower priority:</b> in a default, bondholders (lenders) get paid first.",
              "<b>No guarantee:</b> a firm can cut or suspend dividends at any time.",
              "<b>Residual claim:</b> in liquidation, there is often nothing left for owners.",
              "<b>No maturity:</b> no date when the capital comes back."
            ]
          },
          {
            "type": "text",
            "label": "Offset and hybrid",
            "text": "<b>Limited liability</b> stops the loss at the amount invested. Upside has no cap, downside does. <b>Preferred stock</b> is a hybrid: equity with debt-like features. Common stock is what most retail investors buy on the NSE."
          },
          {
            "type": "compare",
            "label": "Common stock and preferred stock",
            "headers": [
              "Feature",
              "Common stock",
              "Preferred stock"
            ],
            "rows": [
              [
                "Vote",
                "Yes",
                "No"
              ],
              [
                "Dividend",
                "Set by the board",
                "Fixed, like a coupon"
              ],
              [
                "Capital gains",
                "Full share",
                "Limited"
              ],
              [
                "Dividend rank",
                "After preferred",
                "Before common"
              ],
              [
                "Liquidation rank",
                "Last",
                "Before common, after creditors"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The Summary video calls the preferred dividend \"guaranteed or preferred\". The lesson calls it fixed and paid first. Read it as priority over common dividends.",
              "Limited liability caps the loss, not the risk. You can still lose 100% of the stake."
            ]
          }
        ],
        "background": "Week 5 puts this ranking on the risk ladder: a firm's stock is riskier than its own bond."
      },
      {
        "id": "w03-bond",
        "conceptIds": [
          "c.bond",
          "c.treasury-note-bond",
          "c.bond-equivalent-yield"
        ],
        "heading": "A bond is a loan with a fixed promise",
        "takeaway": "A bond is a loan. The investor gets fixed coupons plus the face value at maturity and is paid before shareholders.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A <b>bond</b> is a debt instrument. The investor lends money to an issuer, so bondholders are creditors, not owners. A <b>coupon</b> is the fixed interest payment. Face value is the amount repaid at maturity."
          },
          {
            "type": "list",
            "label": "US government debt (Treasuries)",
            "items": [
              "<b>Treasury notes</b> mature in up to 10 years. <b>Treasury bonds</b> mature in 10 to 30 years.",
              "Both pay semi-annual coupons and are the safest debt.",
              "<b>Bond equivalent yield (BEY):</b> double the semi-annual yield to get an annual figure."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "32nds quote",
                "latex": "101\\text{-}16 = 101 + \\frac{16}{32} = 101.5\\% \\text{ of par}"
              },
              {
                "label": "Bond equivalent yield",
                "latex": "BEY = 2 \\times y_{\\text{semi-annual}}"
              }
            ]
          },
          {
            "type": "example",
            "title": "Reading a Treasury quote and its yield",
            "given": "Par value $1,000. Quote 101-16. Semi-annual yield 3.6% (illustration).",
            "steps": [
              "16 / 32 = 0.5, so the quote is 101.5% of par.",
              "Price = 1.015 × 1,000 = $1,015.",
              "BEY = 2 × 3.6% = 7.2%."
            ],
            "result": "Price $1,015. Bond equivalent yield 7.2%."
          },
          {
            "type": "mistakes",
            "items": [
              "Treasuries are quoted in 32nds of par. In 101-16, the 16 means 16/32, not 0.16. The price is 101.5% of par, not 101.16%."
            ]
          }
        ],
        "background": "Indian example: in 2008 the government raised Rs 50,000 crore through government securities (G-Secs) with a coupon every six months and the principal back in 10 years. Banks, insurers, and pension funds bought them. Governments and firms get long-term money, and investors get a predictable return with priority over shareholders. Week 7 owns the bond and prices it with the time value of money. Yield to maturity and the price-yield relationship come there."
      },
      {
        "id": "w03-bond-issuers",
        "conceptIds": [
          "c.federal-agency-debt",
          "c.international-bonds",
          "c.municipal-bond",
          "c.corporate-bond"
        ],
        "heading": "Bond issuers differ in credit risk and tax status",
        "takeaway": "Four issuer groups follow Treasuries: agencies, foreign issuers, local governments, and firms. Credit risk and tax status set each yield.",
        "blocks": [
          {
            "type": "compare",
            "label": "Issuers and bond features",
            "headers": [
              "Type",
              "Key feature",
              "Example"
            ],
            "rows": [
              [
                "Ginnie Mae",
                "Guarantees pooled MBS",
                "US agency"
              ],
              [
                "Fannie Mae",
                "Secondary mortgage market",
                "US agency"
              ],
              [
                "Freddie Mac",
                "Cash for small lenders",
                "US agency"
              ],
              [
                "Eurobond",
                "Currency differs from the issue country",
                "Dollar bond in London"
              ],
              [
                "Yankee bond",
                "Dollar bond of a foreign firm",
                "Issued in New York"
              ],
              [
                "Samurai bond",
                "Yen bond of a foreign issuer",
                "Issued in Tokyo"
              ],
              [
                "General obligation muni",
                "Backed by full taxing power",
                "State government"
              ],
              [
                "Revenue muni",
                "Backed by one project",
                "Toll road, port"
              ],
              [
                "Secured corporate",
                "Backed by plant or equipment",
                "Reliance, Tata"
              ],
              [
                "Debenture",
                "Unsecured",
                "Infosys"
              ],
              [
                "Subordinated",
                "Paid after senior creditors",
                "Any firm"
              ],
              [
                "Callable",
                "Issuer can repay early",
                "Most munis"
              ],
              [
                "Convertible",
                "Holder can convert to shares",
                "Growth firms"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Four issuer groups",
            "items": [
              "<b>Federal agency debt</b> is quasi-sovereign (almost as safe as the government) and yields a little more than Treasuries. India analogues: NABARD and HUDCO.",
              "<b>International bonds</b> let an issuer tap the cheapest investor base at the time.",
              "<b>Municipal bonds</b> (munis) pay interest free of federal tax. They are usually callable.",
              "<b>Corporate bonds</b> pay a default premium over Treasuries for credit risk."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Source slip: the transcript swaps the short names. Ginnie Mae is the Government National Mortgage Association. Fannie Mae is the Federal National Mortgage Association.",
              "Source slip: the transcript says Samurai bonds are issued \"outside Japan\". They are yen bonds issued in Japan by foreign issuers.",
              "Callable helps the issuer. Convertible helps the holder. Do not mix the two."
            ]
          }
        ],
        "background": "US agencies include Ginnie Mae, Fannie Mae, and Freddie Mac (Federal Home Loan Mortgage Corporation). Week 7 prices callable and convertible bonds, and week 8 measures the default premium as a credit spread."
      },
      {
        "id": "w03-after-tax-yield",
        "conceptIds": [
          "c.after-tax-yield",
          "c.municipal-bond"
        ],
        "heading": "Compare bonds by the yield you keep after tax",
        "takeaway": "Compare the after-tax yield of a taxable bond with the tax-free yield of a municipal bond. A higher tax bracket helps the muni.",
        "blocks": [
          {
            "type": "steps",
            "label": "How to compare",
            "items": [
              "Multiply the taxable yield by (1 - tax rate).",
              "Compare the result with the muni yield.",
              "The higher the tax bracket, the larger the muni's edge."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "After-tax yield",
                "latex": "r_{\\text{after tax}} = r_{\\text{taxable}} \\times (1 - t)",
                "where": [
                  "\\(t\\): marginal tax rate"
                ]
              },
              {
                "label": "Break-even tax rate",
                "latex": "t^{*} = 1 - \\frac{r_{\\text{muni}}}{r_{\\text{taxable}}}"
              }
            ]
          },
          {
            "type": "example",
            "title": "Corporate bond at 7.0% against a muni at 5.50%",
            "given": "Corporate bond 7.0%, fully taxable. Marginal tax rate 30%. Muni 5.50%, free of federal tax.",
            "steps": [
              "After-tax corporate yield = 7.0% × (1 - 0.30) = 4.90%.",
              "Muni yield in hand = 5.50%.",
              "Gap = 5.50% - 4.90% = 0.60% = 60 basis points.",
              "Break-even tax rate = 1 - 5.50 / 7.0 = 21.4%."
            ],
            "result": "The muni wins by 60 basis points. Any investor in a bracket above 21.4% prefers the muni."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "After 30% tax, the 7% corporate bond pays less than the 5.5% muni",
            "caption": "Yield in the investor's hand for the lesson example, at a 30% marginal tax rate.",
            "conceptIds": [
              "c.after-tax-yield",
              "c.municipal-bond",
              "c.corporate-bond"
            ],
            "alt": "Bar chart. Corporate bond before tax 7.00%, corporate bond after 30% tax 4.90%, municipal bond tax-free 5.50%. The muni bar is the highlight.",
            "params": {
              "categories": [
                "Corporate, before tax",
                "Corporate, after 30% tax",
                "Muni, tax-free"
              ],
              "values": [
                7,
                4.9,
                5.5
              ],
              "highlight": "Muni, tax-free",
              "role": "return",
              "format": "pct",
              "digits": 2,
              "xLabel": "Yield in hand (%)"
            }
          },
          {
            "type": "mistakes",
            "items": [
              "Do not compare 7.0% with 5.50% directly. Compare the after-tax 4.90% with 5.50%."
            ]
          }
        ],
        "background": "A headline yield is not the yield in your hand. Tax takes a share of every taxable coupon."
      },
      {
        "id": "w03-mortgage-mbs",
        "conceptIds": [
          "c.mortgage",
          "c.mortgage-backed-security",
          "c.prepayment-risk"
        ],
        "heading": "Pooled home loans become a security with prepayment risk",
        "takeaway": "A mortgage-backed security pools home loans so that investors can trade them. When rates fall, homeowners repay early and investors lose.",
        "blocks": [
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "Falling rates push MBS principal back early, when yields are low",
            "caption": "How a home loan becomes a pass-through security, and where prepayment risk enters.",
            "conceptIds": [
              "c.mortgage-backed-security",
              "c.prepayment-risk",
              "c.mortgage"
            ],
            "alt": "Homeowners pay a lender, the lender pools thousands of loans into an MBS, and the MBS passes monthly cash to investors. When rates fall, homeowners refinance and principal returns early.",
            "code": "flowchart TD\n  H[\"Homeowners pay monthly\"] --> L[\"Mortgage lender\"]\n  L --> P[\"Pool of loans\"]\n  P --> M[\"MBS: pass-through\"]\n  M --> I[\"MBS investors\"]\n  R[\"Rates fall\"] -.->|\"early principal\"| M\n  class R risk\n  class H,L,P,M,I ctx"
          },
          {
            "type": "list",
            "label": "How it works",
            "items": [
              "A <b>mortgage</b> is a home loan of 15 to 30 years. An adjustable rate mortgage (ARM) resets to a benchmark.",
              "A <b>mortgage-backed security (MBS)</b> pools thousands of home loans into one tradable pass-through security.",
              "Each month, homeowners pay principal plus interest, and the payment passes through to MBS investors.",
              "<b>Prepayment risk:</b> when rates fall, homeowners refinance. Principal comes back early, and investors must reinvest it at lower yields."
            ]
          },
          {
            "type": "compare",
            "label": "Fixed rate and ARM",
            "headers": [
              "Borrower choice",
              "Fixed rate",
              "ARM"
            ],
            "rows": [
              [
                "Payment",
                "Never moves",
                "Resets with a benchmark"
              ],
              [
                "Starting rate",
                "Higher",
                "Lower"
              ],
              [
                "Certainty",
                "Full",
                "Less"
              ],
              [
                "India example",
                "Fixed-rate home loan",
                "Most HDFC and SBI loans"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Prepayment risk hits the investor when rates fall, not when they rise. Refinancing arrives at the time when reinvestment chances are worst."
            ]
          }
        ],
        "background": "One home loan is illiquid. Pooled, the loans become a security that investors can buy and sell, and lenders get cash to lend again. The cash flow pays down month by month. There is no lump-sum bullet at maturity, unlike a Treasury. A fixed-rate mortgage keeps the payment constant. Week 7 calls the same problem reinvestment risk."
      },
      {
        "id": "w03-derivatives",
        "conceptIds": [
          "c.derivative",
          "c.purposes-of-derivatives",
          "c.hedger-vs-speculator"
        ],
        "heading": "A derivative moves price risk from one party to another",
        "takeaway": "A derivative gets its value from an underlying asset. People use it to move price risk to someone else.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A <b>derivative</b> is a contingent claim: its value comes entirely from an underlying asset such as a share, bond, commodity, index, interest rate, or currency. The four main types are futures, options, forwards, and swaps."
          },
          {
            "type": "example",
            "title": "The share that you want to protect",
            "given": "You own a share at Rs 1,000. You fear a fall but cannot predict the future.",
            "steps": [
              "Agree today with another party on a preset price for the share.",
              "If the price falls, the contract protects you."
            ],
            "result": "That contract is a derivative. Its value depends on the share price."
          },
          {
            "type": "list",
            "label": "Three purposes",
            "ordered": true,
            "hook": "Hedge, speculate, discover.",
            "items": [
              "<b>Hedging:</b> lock in a price. You give up upside for certainty.",
              "<b>Speculation:</b> profit from a view. Speculators carry risk and give hedgers liquidity.",
              "<b>Price discovery:</b> derivative markets pull new information into prices faster than spot markets, at lower cost."
            ]
          },
          {
            "type": "compare",
            "label": "Hedger and speculator",
            "headers": [
              "",
              "Hedger",
              "Speculator"
            ],
            "rows": [
              [
                "Motive",
                "Risk reduction",
                "Profit from a view"
              ],
              [
                "Underlying",
                "Owns or uses the asset",
                "No physical exposure"
              ],
              [
                "Risk appetite",
                "Risk averse",
                "Risk seeking"
              ],
              [
                "Position",
                "Locks a price",
                "Takes open risk"
              ],
              [
                "Examples",
                "Farmer, airline",
                "Trader, fund"
              ],
              [
                "Liquidity",
                "Demands it",
                "Gives it"
              ],
              [
                "Success",
                "Certain cost or revenue",
                "Capital gains"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The Summary video says futures serve hedgers and options serve speculators. The Options lesson calls options tools for both hedging and speculation. Both instruments serve both purposes.",
              "Hedgers and speculators are mirror images. Neither market works without the other.",
              "Derivatives can raise systemic risk and cause large losses if nobody manages them."
            ]
          }
        ],
        "background": "Week 9 owns derivatives and options. Week 10 owns futures and hedging. This week is the first look."
      },
      {
        "id": "w03-futures",
        "conceptIds": [
          "c.futures",
          "c.futures-margin",
          "c.mark-to-market",
          "c.clearing-house"
        ],
        "heading": "A futures contract binds both sides, and three layers of protection back it",
        "takeaway": "A futures contract is an obligation for both sides. Margin, daily settlement, and a clearing house guard against default.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A <b>futures contract</b> is a standardised, exchange-traded <b>obligation</b> to buy or sell an asset at a fixed price on a set future date. Both parties are bound."
          },
          {
            "type": "list",
            "label": "How it works",
            "items": [
              "<b>Standardised:</b> the exchange fixes quantity, quality, and expiry. Contracts cover commodities, stock indices, currencies, and interest rates.",
              "<b>Exit:</b> make a reversing trade before expiry. Sell what you bought, or buy back what you sold.",
              "<b>Futures margin:</b> a good-faith deposit of about 3% to 6% of contract value. You never pay the full notional value.",
              "<b>Mark-to-market:</b> at each day's close, profits and losses are settled. Money moves that night, so losses cannot pile up.",
              "<b>Clearing house:</b> the counterparty to every buyer and every seller. If one side defaults, it still pays."
            ]
          },
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "The clearing house stands between every buyer and seller",
            "caption": "Both sides post margin with the clearing house and settle gains and losses every day.",
            "conceptIds": [
              "c.clearing-house",
              "c.mark-to-market",
              "c.futures-margin"
            ],
            "alt": "The buyer and the seller each trade with the clearing house, not with each other. Margin and daily settlement flow between each side and the clearing house, so one default does not hurt the other side.",
            "code": "flowchart TD\n  B[\"Buyer: long\"] <-->|\"daily margin\"| C[\"Clearing house\"]\n  S[\"Seller: short\"] <-->|\"daily margin\"| C\n  class C safe\n  class B,S ctx"
          },
          {
            "type": "example",
            "title": "Margin on one S&P 500 contract (illustration)",
            "given": "Futures price 1,000. Contract size $250 per index point. Margin 5%, inside the 3% to 6% range.",
            "steps": [
              "Notional value = 1,000 × 250 = $250,000.",
              "Margin = 5% × 250,000 = $12,500.",
              "A 5% index move = 50 points × 250 = $12,500. That move doubles the margin or wipes it out."
            ],
            "result": "You control $250,000 with $12,500. This is why futures carry leverage."
          },
          {
            "type": "mistakes",
            "items": [
              "Futures are an obligation, not a right. This one word separates futures from options.",
              "Margin is not the price of the contract. It is collateral, and mark-to-market can ask for more."
            ]
          }
        ],
        "background": "Week 4 shows the clearing corporation in Indian markets. Week 10 builds the daily margin account, margin calls, and leverage."
      },
      {
        "id": "w03-futures-profit",
        "conceptIds": [
          "c.futures-profit",
          "c.long-vs-short-futures"
        ],
        "heading": "A long futures position gains when the price rises, a short when it falls",
        "takeaway": "Futures profit is the price move times the contract size. A long gains when the price rises and a short gains when it falls.",
        "blocks": [
          {
            "type": "formula",
            "items": [
              {
                "label": "Long futures profit",
                "latex": "\\text{Profit}_{\\text{long}} = (F_T - F_0) \\times \\text{contract size}",
                "where": [
                  "\\(F_0\\): futures price at entry",
                  "\\(F_T\\): final price at settlement"
                ]
              },
              {
                "label": "Short futures profit",
                "latex": "\\text{Profit}_{\\text{short}} = (F_0 - F_T) \\times \\text{contract size}"
              }
            ]
          },
          {
            "type": "compare",
            "headers": [
              "",
              "Long",
              "Short"
            ],
            "rows": [
              [
                "Obligation",
                "To buy (bullish)",
                "To sell (bearish)"
              ],
              [
                "Maximum gain",
                "No limit",
                "The futures price"
              ],
              [
                "Maximum loss",
                "The futures price",
                "No limit"
              ]
            ]
          },
          {
            "type": "example",
            "title": "Long S&P 500 futures",
            "given": "Long one contract at 1,000. Contract size $250 per point. Index closes at 1,050 on expiry.",
            "steps": [
              "Price move = 1,050 - 1,000 = 50 points.",
              "Profit = 50 × 250 = $12,500.",
              "A short at 1,000 loses the same $12,500."
            ],
            "result": "Long profit $12,500. The short's loss is the mirror image."
          },
          {
            "type": "visual",
            "widget": "optionPayoff",
            "title": "A short futures gain stops at the futures price, but its loss has no limit",
            "caption": "Short futures at a futures price of Rs 100, at expiry. Maximum gain Rs 100, loss unlimited, break-even Rs 100. Move the futures price to shift all three. The long position is the mirror image.",
            "conceptIds": [
              "c.long-vs-short-futures",
              "c.futures-profit"
            ],
            "alt": "The profit line falls one rupee for each rupee of price and crosses zero at the futures price of Rs 100. The gain is at most Rs 100, at a price of zero. The loss has no limit. The long position is the mirror image.",
            "params": {
              "legs": [
                {
                  "type": "futures",
                  "side": "short",
                  "K": 100
                }
              ],
              "range": [
                0,
                200
              ],
              "control": {
                "leg": 0,
                "field": "K",
                "label": "Futures price",
                "min": 50,
                "max": 150,
                "step": 5
              }
            }
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "The exchange fixes the contract size. The size multiplies every point of price move, so small moves become large amounts of money. This is leverage."
          },
          {
            "type": "mistakes",
            "items": [
              "Source slip: the six-positions table in the Options lesson gives the futures short an unlimited maximum gain. The gain stops at the futures price, because the price cannot fall below zero.",
              "The same table gives the futures long an unlimited maximum loss. The Futures lesson caps it at the entry price. Use the Futures lesson."
            ]
          }
        ],
        "background": "You control only the entry price and your view."
      },
      {
        "id": "w03-hedging",
        "conceptIds": [
          "c.hedging"
        ],
        "heading": "A hedge swaps an unknown price for a known one",
        "takeaway": "A hedger takes a futures position that gains when the price moves against its business. The hedge locks in a price.",
        "blocks": [
          {
            "type": "steps",
            "label": "How to hedge",
            "items": [
              "Find the exposure: do you lose when the price falls, or when it rises?",
              "Take the futures position that gains in that case.",
              "Accept the trade-off: you also give up the gain if the price moves in your favour."
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "A <b>short hedge</b> protects revenue from a fall. A <b>long hedge</b> protects a cost from a rise."
          },
          {
            "type": "example",
            "title": "Hedge a share with a short futures contract",
            "given": "You own a share at Rs 1,000. You sell futures on it at Rs 1,000.",
            "steps": [
              "Price falls to Rs 800: share loses Rs 200, futures gain Rs 200. Net Rs 0.",
              "Price rises to Rs 1,200: share gains Rs 200, futures lose Rs 200. Net Rs 0.",
              "In every case, the position is worth Rs 1,000 at expiry."
            ],
            "result": "The hedge locks in Rs 1,000. It removes the loss and the gain."
          },
          {
            "type": "visual",
            "widget": "optionPayoff",
            "title": "Own the share and sell futures: the hedged profit stays flat at zero",
            "caption": "A long share bought at Rs 1,000 plus a short futures at Rs 1,000. Dashed lines show each leg. Move the futures price to see a locked-in gain or loss. The line is flat, so the maximum gain is the locked-in result. A negative maximum loss means a locked-in gain.",
            "conceptIds": [
              "c.hedging",
              "c.futures",
              "c.stock"
            ],
            "alt": "The share line rises and the short futures line falls with the same slope. Their sum is a flat line, so the price at expiry no longer changes the result.",
            "params": {
              "legs": [
                {
                  "type": "stock",
                  "side": "long",
                  "K": 1000
                },
                {
                  "type": "futures",
                  "side": "short",
                  "K": 1000
                }
              ],
              "range": [
                700,
                1300
              ],
              "control": {
                "leg": 1,
                "field": "K",
                "label": "Futures price",
                "min": 900,
                "max": 1100,
                "step": 10
              },
              "showLegs": true
            }
          },
          {
            "type": "compare",
            "label": "Short hedge and long hedge",
            "headers": [
              "",
              "Short hedge",
              "Long hedge"
            ],
            "rows": [
              [
                "Hedger",
                "Punjab wheat farmer",
                "IndiGo airline"
              ],
              [
                "Fear",
                "Wheat price falls",
                "Jet fuel price rises"
              ],
              [
                "Action",
                "Sells wheat futures",
                "Buys jet fuel futures"
              ],
              [
                "Outcome",
                "Revenue locked in",
                "Fuel cost locked in"
              ],
              [
                "Trade-off",
                "Misses a wheat rally",
                "Misses a fuel price fall"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "In March 2022, crude oil crossed $130 a barrel and jet fuel was nearly 40% of airline costs. That is why IndiGo went long.",
              "A hedge does not aim at profit. A hedged position that misses a rally did its job."
            ]
          }
        ],
        "background": "A business with sold tickets or a growing crop cannot gamble on prices. Week 10 owns hedging and sizes it with the hedge ratio."
      },
      {
        "id": "w03-options",
        "conceptIds": [
          "c.option",
          "c.call-option",
          "c.put-option",
          "c.moneyness",
          "c.option-premium"
        ],
        "heading": "An option gives a right, and you pay a premium for it",
        "takeaway": "An option gives the buyer a right, not an obligation. A call is the right to buy. A put is the right to sell.",
        "blocks": [
          {
            "type": "list",
            "label": "The basics",
            "items": [
              "An <b>option</b> gives the buyer the right, not the obligation, to buy or sell an underlying at a set price (the strike) on or before expiry.",
              "A <b>call option</b> is the right to buy. A <b>put option</b> is the right to sell. The seller (writer) carries the obligation.",
              "Five fields define every option: underlying, strike (X), expiry, premium, and type.",
              "With futures, a wrong view can cost a lot. With an option you pay a small fee, the premium, and walk away."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Call intrinsic value",
                "latex": "IV_{\\text{call}} = \\max(0,\\, S - X)"
              },
              {
                "label": "Put intrinsic value",
                "latex": "IV_{\\text{put}} = \\max(0,\\, X - S)",
                "where": [
                  "\\(S\\): spot price",
                  "\\(X\\): strike price"
                ]
              }
            ]
          },
          {
            "type": "compare",
            "label": "Moneyness: ITM is in the money, ATM is at the money, OTM is out of the money",
            "headers": [
              "Moneyness",
              "Call",
              "Put"
            ],
            "rows": [
              [
                "In the money",
                "S > X",
                "S < X"
              ],
              [
                "At the money",
                "S = X",
                "S = X"
              ],
              [
                "Out of the money",
                "S < X",
                "S > X"
              ]
            ]
          },
          {
            "type": "example",
            "title": "One spot price, two options",
            "given": "Strike X = Rs 100. Spot S = Rs 105. Call premium Rs 8 (illustration).",
            "steps": [
              "Call intrinsic value = max(0, 105 - 100) = Rs 5. The call is in the money.",
              "Put intrinsic value = max(0, 100 - 105) = Rs 0. The put is out of the money.",
              "Call time value = premium - intrinsic value = 8 - 5 = Rs 3."
            ],
            "result": "Call ITM with Rs 5 intrinsic value. Put OTM with none."
          },
          {
            "type": "list",
            "label": "Option premium and its drivers",
            "items": [
              "More time to expiry and higher volatility (bigger price swings) both raise the premium. Both raise the chance of a profitable finish.",
              "Time value falls toward zero as expiry nears (time decay). Implied volatility is the biggest driver."
            ]
          },
          {
            "type": "visual",
            "widget": "optionPayoff",
            "title": "A long call loses at most the premium and gains one for one above the strike",
            "caption": "Long call with strike Rs 100 and premium Rs 5, at expiry. Move the strike to see the break-even shift.",
            "conceptIds": [
              "c.call-option",
              "c.option-payoffs",
              "c.option-premium"
            ],
            "alt": "The profit line is flat at minus Rs 5 below the strike of Rs 100, then rises one rupee for each rupee of price. It crosses zero at the break-even of Rs 105.",
            "params": {
              "legs": [
                {
                  "type": "call",
                  "side": "long",
                  "K": 100,
                  "premium": 5
                }
              ],
              "range": [
                60,
                140
              ],
              "control": {
                "leg": 0,
                "field": "K",
                "label": "Strike price X",
                "min": 80,
                "max": 120,
                "step": 1
              }
            }
          },
          {
            "type": "mistakes",
            "items": [
              "Intrinsic value never goes below zero. The buyer does not exercise an OTM option.",
              "Time and volatility raise both call and put premiums. They do not depend on direction."
            ]
          }
        ],
        "background": "NSE is the largest derivatives exchange in the world by volume, with more than 10 crore options contracts on a typical day. Week 9 owns options and the premium. Week 10 returns to moneyness."
      },
      {
        "id": "w03-option-payoffs",
        "conceptIds": [
          "c.option-payoffs"
        ],
        "heading": "Four option positions have four different payoff shapes",
        "takeaway": "A payoff diagram plots profit at expiry against the underlying price. An option buyer's gain is always the writer's loss.",
        "blocks": [
          {
            "type": "compare",
            "headers": [
              "Position",
              "Best case",
              "Worst case"
            ],
            "rows": [
              [
                "Long call",
                "Profit rises one for one above the strike. Upside has no limit.",
                "Loss stops at the premium."
              ],
              [
                "Long put",
                "Profit rises as the price falls. Maximum gain comes at a price of zero.",
                "Loss stops at the premium."
              ],
              [
                "Short call",
                "Keep the premium if the price stays at or below the strike.",
                "Loss has no limit if the price rises."
              ],
              [
                "Short put",
                "Keep the premium if the price stays at or above the strike.",
                "The worst case comes at a price of zero."
              ]
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Long call break-even",
                "latex": "BE_{\\text{call}} = X + \\text{premium}"
              },
              {
                "label": "Long put break-even",
                "latex": "BE_{\\text{put}} = X - \\text{premium}"
              }
            ]
          },
          {
            "type": "example",
            "title": "Long call and long put at expiry",
            "given": "Call: X = Rs 100, premium Rs 5. Put: X = Rs 100, premium Rs 4.",
            "steps": [
              "Call break-even = 100 + 5 = Rs 105.",
              "Call at S = 120: profit = (120 - 100) - 5 = Rs 15. At S = 90: loss = premium = Rs 5.",
              "Put break-even = 100 - 4 = Rs 96.",
              "Put at S = 80: profit = (100 - 80) - 4 = Rs 16. At S = 0: profit = 100 - 4 = Rs 96."
            ],
            "result": "Call buyer: loss up to Rs 5, gain has no limit. Put buyer: loss up to Rs 4, gain up to Rs 96."
          },
          {
            "type": "visual",
            "widget": "optionPayoff",
            "title": "A long put earns most when the price falls to zero and loses only the premium",
            "caption": "Long put with strike Rs 100 and premium Rs 4, at expiry. Maximum loss Rs 4, maximum gain Rs 96, break-even Rs 96. Move the premium slider: the loss equals the premium, and the break-even is the strike minus the premium.",
            "conceptIds": [
              "c.put-option",
              "c.option-payoffs"
            ],
            "alt": "The profit line starts at Rs 96 when the price is zero and falls to zero at the break-even of Rs 96. From the strike of Rs 100 upward, it stays flat at minus Rs 4. A higher premium moves the whole line down.",
            "params": {
              "legs": [
                {
                  "type": "put",
                  "side": "long",
                  "K": 100,
                  "premium": 4
                }
              ],
              "range": [
                0,
                140
              ],
              "control": {
                "leg": 0,
                "field": "premium",
                "label": "Premium",
                "min": 1,
                "max": 10,
                "step": 1
              }
            }
          },
          {
            "type": "mistakes",
            "items": [
              "Short positions keep the premium but carry the large loss. A short call has no limit on its loss."
            ]
          }
        ],
        "background": "One picture shows the maximum loss, the maximum gain, and the break-even. Week 9 draws each payoff diagram with tables and break-even points."
      },
      {
        "id": "w03-six-positions",
        "conceptIds": [
          "c.six-derivative-positions",
          "c.options-vs-futures"
        ],
        "heading": "With options you buy a choice, with futures you accept a commitment",
        "takeaway": "An option buyer has a choice and pays a premium. Both sides of a futures contract are bound and post margin.",
        "blocks": [
          {
            "type": "compare",
            "label": "Options versus futures",
            "headers": [
              "",
              "Option buyer",
              "Futures party"
            ],
            "rows": [
              [
                "Right or obligation",
                "A one-sided right",
                "Both parties are bound"
              ],
              [
                "Upfront cost",
                "A small premium",
                "Margin. Mark-to-market can raise it."
              ],
              [
                "Loss",
                "Stops at the premium",
                "Can far exceed the margin"
              ]
            ]
          },
          {
            "type": "compare",
            "label": "Six positions",
            "headers": [
              "Position",
              "Maximum gain",
              "Maximum loss"
            ],
            "rows": [
              [
                "Call buyer: right to buy",
                "No limit",
                "Premium"
              ],
              [
                "Call writer: must sell",
                "Premium",
                "No limit"
              ],
              [
                "Put buyer: right to sell",
                "Strike minus premium",
                "Premium"
              ],
              [
                "Put writer: must buy",
                "Premium",
                "Strike minus premium"
              ],
              [
                "Futures long: must buy",
                "No limit",
                "Futures price"
              ],
              [
                "Futures short: must sell",
                "Futures price",
                "No limit"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Who profits when",
            "items": [
              "Call buyers and futures longs profit when the price rises. Put buyers and futures shorts profit when it falls.",
              "A call writer profits if the price stays flat or falls. A put writer profits if it stays flat or rises."
            ]
          },
          {
            "type": "visual",
            "widget": "optionPayoff",
            "title": "A call writer keeps at most the premium, but the loss has no limit",
            "caption": "Short call with strike Rs 100 and premium Rs 5, at expiry. Maximum gain Rs 5, loss unlimited, break-even Rs 105. The call buyer is the mirror image.",
            "conceptIds": [
              "c.six-derivative-positions",
              "c.call-option",
              "c.option-payoffs"
            ],
            "alt": "The profit line is flat at plus Rs 5 up to the strike of Rs 100. Above the strike, it falls one rupee for each rupee of price. It crosses zero at Rs 105, and the loss has no limit.",
            "params": {
              "legs": [
                {
                  "type": "call",
                  "side": "short",
                  "K": 100,
                  "premium": 5
                }
              ],
              "range": [
                0,
                200
              ]
            }
          },
          {
            "type": "mistakes",
            "items": [
              "Corrected from the source table: the futures rows use the caps from the Futures lesson, not \"unlimited\" on both sides.",
              "The Summary video first says \"unlimited gains for the call writers\", then corrects itself to call buyers. Call writers gain at most the premium."
            ]
          }
        ],
        "background": "The three option pairs mirror each other. Futures carry large risk on both sides. Week 10 compares futures and options again, with margins and payoffs side by side."
      },
      {
        "id": "w03-mutual-fund",
        "conceptIds": [
          "c.mutual-fund",
          "c.mutual-fund-benefits",
          "c.mutual-fund-history",
          "c.sip",
          "c.sebi"
        ],
        "heading": "A mutual fund pools many small wallets into one managed portfolio",
        "takeaway": "A mutual fund pools money from many investors, and a professional manager invests it. Small savers get diversification and expertise.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A <b>mutual fund</b> pools money from many small investors into one corpus. A manager invests it in stocks, bonds, and money market instruments. Each investor gets units in proportion to the money put in. The Securities and Exchange Board of India (SEBI) regulates mutual funds."
          },
          {
            "type": "list",
            "label": "Five benefits of mutual funds",
            "ordered": true,
            "items": [
              "Liquidity.",
              "Small ticket size (from Rs 500 a month).",
              "Diversification.",
              "Low cost through scale.",
              "Professional expertise."
            ]
          },
          {
            "type": "list",
            "label": "Systematic investment plan",
            "items": [
              "A <b>systematic investment plan (SIP)</b> debits a fixed amount each month into a chosen scheme.",
              "<b>Rupee cost averaging:</b> the same amount buys more units when prices fall and fewer when they rise."
            ]
          },
          {
            "type": "example",
            "title": "Priya's SIP over three months (illustration)",
            "given": "Rs 5,000 a month. Net asset value (NAV) per unit: Rs 50, then Rs 40, then Rs 50.",
            "steps": [
              "Month 1: 5,000 / 50 = 100 units. Month 2: 5,000 / 40 = 125 units. Month 3: 100 units.",
              "Total: 325 units for Rs 15,000.",
              "Average cost = 15,000 / 325 = Rs 46.15 a unit.",
              "Average NAV = (50 + 40 + 50) / 3 = Rs 46.67."
            ],
            "result": "The SIP buys below the average NAV, because the fall bought extra units."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "Indian mutual fund assets grew 7.4 times from 2014 to 2024",
            "caption": "Industry assets under management (AUM) at each milestone in the lesson.",
            "conceptIds": [
              "c.mutual-fund-history",
              "c.mutual-fund"
            ],
            "alt": "Bar chart of industry AUM: Rs 10 lakh crore in May 2014, 20 in August 2017, 30 in November 2020, and 73.73 in 2024.",
            "params": {
              "categories": [
                "May 2014",
                "Aug 2017",
                "Nov 2020",
                "2024"
              ],
              "values": [
                10,
                20,
                30,
                73.73
              ],
              "highlight": "2024",
              "role": "return",
              "format": "num",
              "digits": 2,
              "xLabel": "Industry AUM (Rs lakh crore)"
            }
          },
          {
            "type": "mistakes",
            "items": [
              "The video says Rs 73.73 trillion and the slide says Rs 73.73 lakh crore. They are equal: 1 lakh crore = 1 trillion.",
              "The lesson says the industry grew about six times. Rs 10 lakh crore (2014) to Rs 73.73 lakh crore (2024) is 7.4 times."
            ]
          }
        ],
        "background": "A small saver lacks the time, the expertise, and the capital to build a diversified portfolio alone, so mutual funds democratise investment. History: UTI starts in 1963 under the RBI (first scheme US64) and moves to IDBI in 1978. Public sector banks and insurers enter from 1987, private and foreign firms in 1993. AMFI and the SEBI regulations follow in 1995 to 1996. Folios rose from 9.79 crore (2020) to 27.4 crore (2026), about 2.8 times. 9.17 crore Indians had active SIP accounts, investing more than Rs 19,000 crore a month. Week 1 called mutual funds financial intermediaries. Week 5 explains why diversification cuts risk."
      },
      {
        "id": "w03-nav-fund-types",
        "conceptIds": [
          "c.nav",
          "c.open-vs-closed-end",
          "c.mutual-fund-categories"
        ],
        "heading": "NAV is the price of one fund unit, and fund structure sets how you trade",
        "takeaway": "Net asset value (NAV) is net assets divided by units. Open-end funds trade at NAV each day. Closed-end shares trade at a market price.",
        "blocks": [
          {
            "type": "formula",
            "items": [
              {
                "label": "Net asset value (NAV)",
                "latex": "NAV = \\frac{\\text{Total assets} - \\text{Total liabilities}}{\\text{Units outstanding}}"
              }
            ]
          },
          {
            "type": "example",
            "title": "NAV of a fund, and a closed-end discount (illustration)",
            "given": "Total assets Rs 105 crore. Liabilities Rs 5 crore. Units outstanding 5 crore. A closed-end fund with the same NAV trades at Rs 18.",
            "steps": [
              "Net assets = 105 - 5 = Rs 100 crore.",
              "NAV = 100 crore / 5 crore units = Rs 20 a unit.",
              "Closed-end discount = (20 - 18) / 20 = 10%."
            ],
            "result": "NAV Rs 20. The closed-end shares sell at a 10% discount to NAV."
          },
          {
            "type": "compare",
            "headers": [
              "",
              "Open-end fund",
              "Closed-end fund"
            ],
            "rows": [
              [
                "Units",
                "Unlimited. Issued and redeemed every day.",
                "A fixed number of shares, issued once"
              ],
              [
                "Where you trade",
                "With the fund",
                "On an exchange"
              ],
              [
                "Price",
                "End-of-day NAV",
                "Market price, at a premium or discount to NAV"
              ]
            ]
          },
          {
            "type": "compare",
            "label": "Fund categories",
            "headers": [
              "Category: holds",
              "Goal",
              "Risk"
            ],
            "rows": [
              [
                "Equity: stocks",
                "Long-term growth",
                "High"
              ],
              [
                "Bond: government and corporate bonds",
                "Regular income",
                "Moderate"
              ],
              [
                "Hybrid: stocks and bonds",
                "Growth and income",
                "Moderate"
              ],
              [
                "Money market: short-term instruments",
                "Liquidity and safety",
                "Low"
              ],
              [
                "Index: the stocks of an index",
                "Match the index at low cost",
                "Moderate"
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Open-end funds hold about 98% of all mutual fund assets. Pick a category by horizon, income need, and tolerance for volatility."
          },
          {
            "type": "mistakes",
            "items": [
              "Subtract the liabilities before you divide. NAV uses net assets, not total assets."
            ]
          }
        ],
        "background": "NAV is the value of one unit of a fund, computed every business day. It is the fair price of a unit."
      },
      {
        "id": "w03-etf-hedge-fund",
        "conceptIds": [
          "c.etf",
          "c.hedge-fund"
        ],
        "heading": "ETFs track an index at low cost, hedge funds take big risks for big fees",
        "takeaway": "An ETF trades all day like a share at low cost. A hedge fund serves wealthy and institutional investors and charges high fees.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "An <b>exchange-traded fund (ETF)</b> holds a basket of assets, mostly an index. A <b>hedge fund</b> takes money only from high net worth and institutional investors and runs aggressive strategies."
          },
          {
            "type": "compare",
            "label": "ETF and hedge fund",
            "headers": [
              "",
              "ETF",
              "Hedge fund"
            ],
            "rows": [
              [
                "Trading",
                "All day on the exchange",
                "Lock-ins, few exit windows"
              ],
              [
                "Management",
                "Passive, tracks an index",
                "Aggressive, any strategy"
              ],
              [
                "Cost",
                "Low expense ratio",
                "2 and 20"
              ],
              [
                "Investors",
                "Retail and institutions",
                "High net worth, institutions"
              ],
              [
                "Regulation",
                "Full SEBI rules",
                "Lighter disclosure"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Fees and comparison",
            "items": [
              "<b>2 and 20:</b> a 2% management fee plus 20% of profits above a hurdle rate (the minimum return for a performance fee).",
              "An open-end mutual fund trades once a day at NAV with the asset management company (AMC). It is mostly active and has a higher expense ratio than an ETF."
            ]
          },
          {
            "type": "example",
            "title": "Fees under 2 and 20 (illustration)",
            "given": "Fund of Rs 100 crore. Return 15% before fees. Hurdle rate 8%.",
            "steps": [
              "Management fee = 2% × 100 = Rs 2 crore.",
              "Profit above the hurdle = 15 - 8 = Rs 7 crore.",
              "Performance fee = 20% × 7 = Rs 1.4 crore.",
              "Total fees = 2 + 1.4 = Rs 3.4 crore."
            ],
            "result": "The manager takes Rs 3.4 crore of the Rs 15 crore profit."
          },
          {
            "type": "mistakes",
            "items": [
              "A hedge fund is not a retail product. It can use leverage, short selling, derivatives, and unlisted assets, so risk is concentrated and transparency is limited. Minimum tickets run into crores."
            ]
          }
        ],
        "background": "Most Indian ETFs track the Nifty 50, the Sensex, or a sector index. Examples: Nippon India Nifty BeES and SBI Nifty 50 ETF, both on the NSE. Week 4 shows the exchange where ETFs trade. Week 5 explains passive investing in the market portfolio."
      },
      {
        "id": "w03-insurance",
        "conceptIds": [
          "c.insurance",
          "c.insurance-principles",
          "c.life-vs-pc-insurance"
        ],
        "heading": "Insurance pools many risks into one predictable outcome",
        "takeaway": "Insurance moves risk from you to an insurer for a premium. The insurer pools many policyholders, so the average loss is predictable.",
        "builds": {
          "id": "c.risk-aversion",
          "text": "Week 1 introduced risk aversion. Insurance is the business built on it."
        },
        "blocks": [
          {
            "type": "example",
            "title": "Why pooling makes a premium possible (illustration)",
            "given": "10 lakh policyholders. Each has a 1 in 1,000 chance of a Rs 8 lakh hospital bill this year.",
            "steps": [
              "Expected claims = 10,00,000 × 0.001 = 1,000 claims.",
              "Total payout = 1,000 × Rs 8 lakh = Rs 80 crore.",
              "Cost per policyholder = 80 crore / 10 lakh = Rs 800."
            ],
            "result": "A premium a little above Rs 800 covers claims, expenses, and profit. Nobody can price one person's risk, but the pool is predictable."
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "A premium is the price of cover. The insurer profits when premiums exceed claims and expenses."
          },
          {
            "type": "list",
            "label": "Six principles of insurance",
            "ordered": true,
            "items": [
              "<b>Insurable interest:</b> a real financial link to the insured.",
              "<b>Utmost good faith:</b> full disclosure. A hidden material fact can void the policy.",
              "<b>Indemnity:</b> the payout restores the loss. It does not enrich.",
              "<b>Subrogation:</b> the insurer recovers the loss from a third party who caused it.",
              "<b>Risk pooling:</b> spread the risk across many policyholders.",
              "<b>Calculability:</b> the loss is measurable and its chance is predictable."
            ]
          },
          {
            "type": "compare",
            "label": "Life and property and casualty",
            "headers": [
              "",
              "Life",
              "Property and casualty"
            ],
            "rows": [
              [
                "Covers",
                "Loss from a death",
                "Damage to property"
              ],
              [
                "Savings part",
                "Often (endowment, ULIPs)",
                "None"
              ],
              [
                "Length",
                "Years to decades",
                "One year, renewed"
              ],
              [
                "Premium basis",
                "Age, health, lifestyle",
                "Chance of a loss"
              ],
              [
                "Key risk",
                "Mortality, longevity",
                "Frequency, severity"
              ],
              [
                "Indian example",
                "LIC term plans",
                "Motor, home, health"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Insurance and mutual funds both pool money. Insurance aims to reduce a loss, and a mutual fund aims to grow wealth.",
              "Indemnity means no profit from a claim. A Rs 3 lakh loss pays at most Rs 3 lakh."
            ]
          }
        ],
        "background": "Most people prefer a small certain payment to a large uncertain loss. A hospital bill of Rs 8 lakh or flood damage of Rs 15 lakh can wipe out a family's savings. Insurable interest means your own life, not a stranger's. Principles like these separate insurance from gambling."
      },
      {
        "id": "w03-pensions",
        "conceptIds": [
          "c.pension-fund",
          "c.db-vs-dc",
          "c.india-insurance-pension-ecosystem"
        ],
        "heading": "Pension plans differ in who carries the investment risk",
        "takeaway": "In a defined benefit plan the employer carries the investment risk. In a defined contribution plan the employee carries it.",
        "blocks": [
          {
            "type": "compare",
            "label": "Defined benefit and defined contribution",
            "headers": [
              "",
              "Defined benefit",
              "Defined contribution"
            ],
            "rows": [
              [
                "Benefit",
                "Fixed or guaranteed",
                "Depends on returns"
              ],
              [
                "Contribution",
                "Employer adjusts",
                "Fixed in advance"
              ],
              [
                "Investment risk",
                "Employer",
                "Employee"
              ],
              [
                "Benefit basis",
                "Salary, years of service",
                "Account balance"
              ],
              [
                "Employer liability",
                "Higher",
                "Lower"
              ],
              [
                "Main risk",
                "Underfunding",
                "Poor investments"
              ],
              [
                "Trend",
                "Falling worldwide",
                "Rising (NPS)"
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "A pension fund is a pool of savings built at work and paid out in retirement. A <b>defined benefit (DB)</b> plan promises the benefit. A <b>defined contribution (DC)</b> plan fixes only the contributions."
          },
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "Premiums and pension savings flow back into India's capital markets",
            "caption": "The insurance and pension flywheel: household money becomes long-term capital for firms and government.",
            "conceptIds": [
              "c.india-insurance-pension-ecosystem",
              "c.pension-fund",
              "c.insurance"
            ],
            "alt": "Households pay premiums to LIC and other insurers and contributions to NPS and EPFO. IRDAI supervises the insurers. These pools invest in bonds, infrastructure, and equities, which fund firms and government.",
            "code": "flowchart TD\n  H[\"Households\"] -->|\"premiums\"| L[\"LIC and insurers<br>under IRDAI\"]\n  H -->|\"contributions\"| N[\"NPS and<br>EPFO\"]\n  L --> K[\"Capital markets\"]\n  N --> K\n  K --> G[\"Firms and government\"]\n  class K mkt\n  class H,L,N,G ctx"
          },
          {
            "type": "compare",
            "label": "India's five pillars",
            "headers": [
              "Pillar",
              "Role"
            ],
            "rows": [
              [
                "Life Insurance Corporation of India (LIC)",
                "The main life insurer, with more than 29 crore policyholders."
              ],
              [
                "Insurance Regulatory and Development Authority of India (IRDAI)",
                "Licenses insurers."
              ],
              [
                "National Pension System (NPS)",
                "A DC scheme. It is market-linked and portable across jobs."
              ],
              [
                "Employees' Provident Fund Organisation (EPFO)",
                "The mandatory provident fund."
              ],
              [
                "Capital markets",
                "Where insurers and pension funds invest."
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The big shift: investment risk moved from the employer to the employee. That is why DC is the rising model.",
              "EPFO is mandatory for the formal sector and employer-matched. NPS is open to all citizens."
            ]
          }
        ],
        "background": "Four forces grow pension demand: urbanisation, longer lives, earlier retirement, and the shift away from family support. Retirement security must now be built by each person. DB: the benefit depends on salary and years of service. DC: the benefit depends on the account balance at retirement. DC plans are rising worldwide. Week 2 met the banks that hold savings. Pension funds and insurers are the long-term buyers of the bonds in weeks 7 and 8."
      }
    ]
  },
  "quick": {
    "keyIdeas": [
      "A <b>stock</b> is ownership. <b>Shareholder rights</b>: two votes and a residual claim. A share as a claim on assets, earnings, and cash flows has a price per share of firm value divided by shares.",
      "<b>Equity returns</b> come only from capital gains and dividends. <b>Dividend versus reinvestment</b> does not change wealth.",
      "<b>Why stocks are riskier than bonds</b>: lower priority, no promised dividend, no maturity. Limited liability caps the loss. A <b>bond</b> is a loan with fixed coupons plus face value, paid before shareholders.",
      "A <b>derivative</b> takes its value from an underlying. <b>Purposes of derivatives</b>: hedging, speculation, price discovery.",
      "A <b>futures contract</b> binds both sides. Margin, <b>mark-to-market</b>, and the clearing house remove default risk. Hedging with futures: short hedge for revenue, long hedge for cost.",
      "An <b>option</b> is a right. A call option pays above the strike and a put option below it. Moneyness shows if exercise pays. Time and volatility raise the option premium. In option payoff diagrams, the buyer loses at most the premium. Options versus futures: right and premium against obligation and margin.",
      "A <b>mutual fund</b> pools savings. Benefits of mutual funds: liquidity, small ticket, diversification, low cost, expertise. Open-end versus closed-end fund: daily NAV against an exchange price. An <b>ETF</b> trades all day.",
      "<b>Insurance</b> pools risk under the six principles of insurance. Defined benefit versus defined contribution: who bears the investment risk."
    ],
    "formulas": [
      {
        "label": "Price per share",
        "latex": "P = \\frac{\\text{Firm value}}{\\text{Number of shares}}"
      },
      {
        "label": "After-tax yield",
        "latex": "r_{\\text{after tax}} = r_{\\text{taxable}} \\times (1 - t)"
      },
      {
        "label": "Futures profit and loss (long)",
        "latex": "\\text{Profit} = (F_T - F_0) \\times \\text{contract size}"
      },
      {
        "label": "Intrinsic value",
        "latex": "\\begin{aligned} IV_{\\text{call}} &= \\max(0, S - X) \\\\ IV_{\\text{put}} &= \\max(0, X - S) \\end{aligned}"
      },
      {
        "label": "Break-even",
        "latex": "\\begin{aligned} BE_{\\text{call}} &= X + \\text{premium} \\\\ BE_{\\text{put}} &= X - \\text{premium} \\end{aligned}"
      },
      {
        "label": "Net asset value (NAV)",
        "latex": "NAV = \\frac{\\text{Total assets} - \\text{Total liabilities}}{\\text{Units outstanding}}"
      }
    ],
    "traps": [
      "A short futures gain stops at the futures price, because prices cannot fall below zero. The Options table says \"unlimited\". That is wrong.",
      "Futures bind both sides. Only an option buyer can walk away.",
      "A dividend does not make you richer. The share price falls by the dividend.",
      "Compare a tax-free muni with the after-tax yield: 7.0% × (1 - 0.30) = 4.90%, below 5.50%.",
      "<b>Time decay</b>: option time value falls toward zero as expiry nears."
    ],
    "recall": [
      {
        "q": "A firm worth Rs 1,000 has 10 shares. You buy 2. Firm value doubles. What are your shares worth?",
        "a": "Rs 100 a share becomes Rs 200. Your Rs 200 becomes Rs 400, a 100% return."
      },
      {
        "q": "Long one S&P 500 futures at 1,000, $250 a point. The index closes at 1,050. Profit?",
        "a": "50 × 250 = $12,500. A short loses $12,500."
      },
      {
        "q": "Call: strike Rs 100, premium Rs 5, spot at expiry Rs 120. Profit and break-even?",
        "a": "Intrinsic value Rs 20, profit Rs 15, break-even Rs 105."
      },
      {
        "q": "Assets Rs 105 crore, liabilities Rs 5 crore, 5 crore units. NAV?",
        "a": "(105 - 5) / 5 = Rs 20 a unit."
      },
      {
        "q": "Who bears the investment risk in a defined contribution plan?",
        "a": "The employee. In defined benefit, the employer bears it."
      }
    ]
  },
  "chains": [
    {
      "id": "w03-firm-value-rises",
      "title": "If the value of the firm rises",
      "topic": "Markets and trading",
      "steps": [
        {
          "id": "c.share-price-per-share",
          "label": "Firm value",
          "dir": "up"
        },
        {
          "id": "c.share-price-per-share",
          "label": "Price per share \\(P\\)",
          "dir": "up",
          "via": "P = \\frac{\\text{Firm value}}{\\text{Number of shares}}",
          "why": "The number of shares does not change, so the price moves at the same rate as firm value."
        },
        {
          "id": "c.equity-returns",
          "label": "Capital gain",
          "dir": "up",
          "via": "\\text{Capital gain} = \\text{sell price} - \\text{buy price}",
          "why": "The gain is real only when you sell."
        },
        {
          "id": "c.secondary-primary-pricing-link",
          "label": "Capital the firm can raise for each new share",
          "dir": "up",
          "why": "Week 1: secondary market prices guide the price of a new issue."
        }
      ],
      "holds": "The number of shares stays the same. Trades between investors do not change it.",
      "trap": "The number of shares that you hold does not change your rate of return. Only the change in firm value does.",
      "exam": {
        "kind": "numerical",
        "q": "A firm worth Rs 1,000 has 10 shares. You buy 2 shares. Find the value of your holding and your return if firm value rises to Rs 1,500, and if it falls to Rs 800.",
        "a": "Buy: 1,000 / 10 = Rs 100 a share, so 2 shares cost Rs 200. At Rs 1,500: Rs 150 a share, holding Rs 300, return +50%. At Rs 800: Rs 80 a share, holding Rs 160, return -20%. Your return equals the change in firm value."
      }
    },
    {
      "id": "w03-dividend-paid",
      "title": "If a firm pays out its profit instead of reinvesting it",
      "topic": "Markets and trading",
      "steps": [
        {
          "id": "c.dividend-vs-reinvestment",
          "label": "Dividend per share \\(D\\)",
          "dir": "up"
        },
        {
          "id": "c.dividend-vs-reinvestment",
          "label": "Share price",
          "dir": "down",
          "via": "P_{\\text{after}} = P_{\\text{before}} - D",
          "why": "The cash leaves the firm, so each share is worth less by the dividend."
        },
        {
          "id": "c.equity-returns",
          "label": "Cash in hand",
          "dir": "up",
          "why": "The dividend is one of the two channels of equity return."
        },
        {
          "id": "c.dividend-vs-reinvestment",
          "label": "Shareholder wealth",
          "dir": "same",
          "via": "W = P_{\\text{after}} + D = P_{\\text{before}}",
          "why": "Value only moves from the share price to cash."
        }
      ],
      "holds": "The profit, the number of shares, and the projects of the firm stay the same.",
      "trap": "A dividend does not make you richer. Judge a firm by how well it invests, not by its dividend.",
      "exam": {
        "kind": "numerical",
        "q": "Illustrative price: a share is worth Rs 105 before the dividend decision. Firm A pays a dividend of Rs 5. Firm B reinvests the Rs 5. Compare the wealth of a holder of one share. When is B right to reinvest?",
        "a": "A: the price falls to Rs 100. Wealth = 100 + 5 = Rs 105. B: the price stays at Rs 105. Wealth = Rs 105. Wealth is the same. B is right to reinvest only if its projects earn more than shareholders can earn elsewhere. In the lecture, a 50% project beats a 15% outside return, and a 10% project does not."
      }
    },
    {
      "id": "w03-tax-rate-rises",
      "title": "If the investor's tax rate rises",
      "topic": "Bonds",
      "steps": [
        {
          "id": "c.after-tax-yield",
          "label": "Marginal tax rate \\(t\\)",
          "dir": "up"
        },
        {
          "id": "c.after-tax-yield",
          "label": "After-tax yield of the taxable bond",
          "dir": "down",
          "via": "r_{\\text{after tax}} = r_{\\text{taxable}} \\times (1 - t)"
        },
        {
          "id": "c.municipal-bond",
          "label": "Muni yield in hand",
          "dir": "same",
          "why": "Muni interest is free of federal tax."
        },
        {
          "id": "c.after-tax-yield",
          "label": "Edge of the muni",
          "dir": "up",
          "via": "t^{*} = 1 - \\frac{r_{\\text{muni}}}{r_{\\text{taxable}}}",
          "why": "Above the break-even tax rate, the muni pays more in hand."
        },
        {
          "id": "c.real-return",
          "label": "Real return on the taxable bond",
          "dir": "down",
          "why": "Week 1: the real return starts from the after-tax return."
        }
      ],
      "holds": "Both yields before tax stay the same: 7.0% and 5.50%.",
      "trap": "Do not compare 7.0% with 5.50% directly. Compare the after-tax yield with the muni yield.",
      "exam": {
        "kind": "numerical",
        "q": "A corporate bond pays 7.0% and is taxable. A muni pays 5.50% free of tax. Which is better at a 20% tax rate, and at a 30% tax rate?",
        "a": "At 20%: 7.0% × 0.80 = 5.60%, above 5.50%, so the corporate bond wins by 10 basis points. At 30%: 7.0% × 0.70 = 4.90%, below 5.50%, so the muni wins by 60 basis points. Break-even tax rate = 1 - 5.50 / 7.0 = 21.4%."
      }
    },
    {
      "id": "w03-rates-fall-mbs",
      "title": "If mortgage rates fall",
      "topic": "Rates, money, and banks",
      "steps": [
        {
          "id": "c.prepayment-risk",
          "label": "Market mortgage rates",
          "dir": "down"
        },
        {
          "id": "c.mortgage",
          "label": "Refinancing by homeowners",
          "dir": "up",
          "why": "Homeowners repay their old, dearer loans with new, cheaper loans."
        },
        {
          "id": "c.mortgage-backed-security",
          "label": "Principal returned early to MBS investors",
          "dir": "up",
          "why": "The pass-through sends each prepayment to the investors."
        },
        {
          "id": "c.prepayment-risk",
          "label": "Yield on the reinvested principal",
          "dir": "down",
          "why": "The cash comes back when rates are low."
        },
        {
          "id": "c.reinvestment-risk",
          "label": "Return that the investor realises",
          "dir": "down",
          "why": "Week 7: the same problem for bond coupons is reinvestment risk."
        }
      ],
      "holds": "Homeowners keep paying and do not default.",
      "trap": "Prepayment risk hits the investor when rates fall, not when they rise.",
      "exam": {
        "kind": "theory",
        "q": "Illustrative rates: mortgage rates fall from 9% to 6%. You hold an MBS. Why is this not fully good news for you?",
        "a": "Homeowners refinance at 6% and repay their 9% loans early. The principal comes back to you early. You must reinvest it at about 6%, not 9%. The 9% cash flow that you expected stops early, so your realised return falls. This is prepayment risk, the MBS form of reinvestment risk."
      }
    },
    {
      "id": "w03-spot-rises",
      "title": "If the price of the underlying rises",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.option",
          "label": "Spot price \\(S\\)",
          "dir": "up"
        },
        {
          "id": "c.call-option",
          "label": "Call intrinsic value",
          "dir": "mixed",
          "via": "IV_{\\text{call}} = \\max(0,\\, S - X)",
          "why": "It stays at zero while \\(S\\) is below \\(X\\). After that it rises one for one."
        },
        {
          "id": "c.moneyness",
          "label": "Moneyness of the call",
          "dir": "up",
          "why": "The call moves from out of the money, through at the money, to in the money."
        },
        {
          "id": "c.put-option",
          "label": "Put intrinsic value",
          "dir": "mixed",
          "via": "IV_{\\text{put}} = \\max(0,\\, X - S)",
          "why": "It falls one for one while \\(S\\) is below \\(X\\). After that it stays at zero."
        },
        {
          "id": "c.option-payoffs",
          "label": "Profit of the call buyer at expiry",
          "dir": "mixed",
          "via": "\\text{Profit} = \\max(0,\\, S - X) - \\text{premium}",
          "why": "The loss stays equal to the premium until \\(S\\) passes \\(X\\) plus the premium. After that the profit rises."
        }
      ],
      "holds": "The strike \\(X\\) and the premiums paid stay the same.",
      "trap": "Intrinsic value never goes below zero. The buyer does not exercise an out-of-the-money option.",
      "exam": {
        "kind": "numerical",
        "q": "Strike Rs 100. Call premium Rs 5. Put premium Rs 4. At expiry the spot is Rs 95 in one case and Rs 120 in the other. Find the profit of the call buyer and of the put buyer in each case.",
        "a": "S = 95: call intrinsic value 0, so the call buyer loses the Rs 5 premium. Put intrinsic value 5, profit 5 - 4 = Rs 1. S = 120: call intrinsic value 20, profit 20 - 5 = Rs 15. Put intrinsic value 0, so the put buyer loses the Rs 4 premium. A rise in S helps the call buyer and hurts the put buyer."
      }
    },
    {
      "id": "w03-expiry-nears",
      "title": "If the time to expiry falls",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.option-premium",
          "label": "Time to expiry",
          "dir": "down"
        },
        {
          "id": "c.option-time-value",
          "label": "Time value",
          "dir": "down",
          "why": "Week 9: less time means less chance of a profitable finish. Time value falls toward zero as expiry nears (time decay)."
        },
        {
          "id": "c.call-option",
          "label": "Intrinsic value",
          "dir": "same",
          "why": "Intrinsic value depends only on \\(S\\) and \\(X\\)."
        },
        {
          "id": "c.option-premium",
          "label": "Premium",
          "dir": "down",
          "via": "\\text{Premium} = \\text{intrinsic value} + \\text{time value}"
        }
      ],
      "holds": "The spot price and the volatility stay the same.",
      "trap": "Time decay hits calls and puts alike. More time and more volatility raise both premiums, whatever the direction of the price.",
      "exam": {
        "kind": "numerical",
        "q": "Strike Rs 100, spot Rs 105, call premium Rs 8. Split the premium into intrinsic value and time value. What is the premium at expiry if the spot stays at Rs 105?",
        "a": "Intrinsic value = max(0, 105 - 100) = Rs 5. Time value = 8 - 5 = Rs 3. At expiry the time value is zero, so the premium equals the intrinsic value, Rs 5. The buyer loses the Rs 3 of time value."
      }
    },
    {
      "id": "w03-futures-price-falls",
      "title": "If the futures price falls",
      "topic": "Derivatives",
      "steps": [
        {
          "id": "c.futures-profit",
          "label": "Final price \\(F_T\\)",
          "dir": "down"
        },
        {
          "id": "c.long-vs-short-futures",
          "label": "Profit of the long position",
          "dir": "down",
          "via": "\\text{Profit}_{\\text{long}} = (F_T - F_0) \\times \\text{contract size}"
        },
        {
          "id": "c.long-vs-short-futures",
          "label": "Profit of the short position",
          "dir": "up",
          "via": "\\text{Profit}_{\\text{short}} = (F_0 - F_T) \\times \\text{contract size}"
        },
        {
          "id": "c.mark-to-market",
          "label": "Margin balance of the long",
          "dir": "down",
          "why": "At each day's close, the loss moves out of the long's margin account."
        },
        {
          "id": "c.margin-call",
          "label": "Chance of a margin call",
          "dir": "up",
          "why": "Week 10: when the balance falls too low, the broker asks for more money."
        }
      ],
      "holds": "The entry price \\(F_0\\) and the contract size stay the same.",
      "trap": "Margin is collateral, not the price of the contract. A short hedger who owns the asset gains on the futures what the asset loses.",
      "exam": {
        "kind": "numerical",
        "q": "You are long one S&P 500 futures contract at 1,000. The contract size is $250 a point. The margin is an illustrative 5%, inside the lecture range of 3% to 6%. The index falls to 980, then to 950. Find the loss at each level as a share of the margin.",
        "a": "Notional value = 1,000 × 250 = $250,000. Margin = 5% × 250,000 = $12,500. At 980: loss = 20 × 250 = $5,000, which is 40% of the margin. At 950: loss = 50 × 250 = $12,500, the whole margin. A short gains the same amounts. This is the leverage of futures."
      }
    },
    {
      "id": "w03-nav-falls-sip",
      "title": "If the NAV falls during a SIP",
      "topic": "Markets and trading",
      "steps": [
        {
          "id": "c.nav",
          "label": "NAV per unit",
          "dir": "down"
        },
        {
          "id": "c.sip",
          "label": "Units bought with the fixed amount",
          "dir": "up",
          "via": "\\text{Units} = \\frac{\\text{SIP amount}}{NAV}"
        },
        {
          "id": "c.sip",
          "label": "Average cost per unit",
          "dir": "down",
          "via": "\\text{Average cost} = \\frac{\\text{Total invested}}{\\text{Total units}}",
          "why": "The cheap month adds extra units at a low price. This is rupee cost averaging."
        },
        {
          "id": "c.sip",
          "label": "Gain when the NAV recovers",
          "dir": "up",
          "why": "The extra units bought cheap gain the most."
        }
      ],
      "holds": "The monthly amount (Rs 5,000) stays the same.",
      "trap": "A fall in NAV still cuts the value of the units that you already hold. The benefit comes only from the extra units bought cheap.",
      "exam": {
        "kind": "numerical",
        "q": "You invest Rs 5,000 a month, the lecture amount. The NAV path is illustrative: Rs 50, then Rs 40, then Rs 50. In a second case, the middle NAV is Rs 25. Find the units and the average cost in each case, and the value at a final NAV of Rs 50.",
        "a": "Case 1: 100 + 125 + 100 = 325 units. Average cost = 15,000 / 325 = Rs 46.15. Value = 325 × 50 = Rs 16,250. Case 2: 100 + 200 + 100 = 400 units. Average cost = 15,000 / 400 = Rs 37.50. Value = 400 × 50 = Rs 20,000. The deeper fall bought more units."
      }
    }
  ]
};
