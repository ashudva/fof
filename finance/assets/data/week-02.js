// Week 2 notes, schema v2. Source: _work/v2-spec/week-02.mjs. Built by scripts/finance-v2-convert.mjs from _work/v1/week-02.js. Edit the spec, not this file.
window.FIN_NOTES = window.FIN_NOTES || { weeks: {} };
window.FIN_NOTES.weeks["week-02"] = {
  "week": 2,
  "title": "Central Bank, Commercial Banks, and Investment Banks",
  "module": "Markets and institutions",
  "overview": "Who controls money, and how does money reach the firms that need it? This week starts with money and the central bank. It follows the policy rate and reserves through commercial banks that create credit. It ends with investment banks, which raise long-term capital through IPOs and run mergers and acquisitions.",
  "bigIdeas": [
    {
      "text": "The central bank sets the price and the amount of money. It has three tools, and each one acts on the monetary base or on the money multiplier.",
      "sections": [
        "w02-central-bank",
        "w02-policy-tools",
        "w02-base-multiplier",
        "w02-policy-direction"
      ]
    },
    {
      "text": "Commercial banks multiply money when they lend. Rs 100 of deposits can become Rs 1,000, and the reserve ratio sets the limit.",
      "sections": [
        "w02-commercial-bank",
        "w02-spread",
        "w02-credit-creation",
        "w02-reserve-scenarios"
      ]
    },
    {
      "text": "Investment banks turn savings into long-term capital. They earn fees for deals, not interest on loans, and they carry pricing risk.",
      "sections": [
        "w02-investment-bank",
        "w02-underwriting",
        "w02-flotation",
        "w02-ma"
      ]
    },
    {
      "text": "A change at the top travels down the system. A repo rate cut reaches loan rates, spending, prices, and bond values.",
      "sections": [
        "w02-policy-direction",
        "w02-base-multiplier",
        "w02-credit-creation"
      ]
    }
  ],
  "storyline": [
    {
      "section": "w02-money",
      "text": "Money solves the barter problem, so someone must issue it and protect its value."
    },
    {
      "section": "w02-central-bank",
      "text": "The central bank issues money and steers it. To steer money, it must first count money."
    },
    {
      "section": "w02-money-supply",
      "text": "Once money is counted, the central bank changes it with tools."
    },
    {
      "section": "w02-policy-tools",
      "text": "The tools push money up or down. Each tool works through the monetary base or the multiplier."
    },
    {
      "section": "w02-base-multiplier",
      "text": "The multiplier works through banks, so we look at what a commercial bank does."
    },
    {
      "section": "w02-commercial-bank",
      "text": "A bank turns deposits into loans, and lending is how it multiplies money."
    },
    {
      "section": "w02-credit-creation",
      "text": "Commercial banks serve savers and small borrowers. Large firms need long-term capital from investment banks."
    },
    {
      "section": "w02-underwriting",
      "text": "The investment bank buys and prices the issue, and the same bank advises on mergers. These institutions move other people's money. The live class then turns to your own money."
    }
  ],
  "detailed": {
    "sections": [
      {
        "id": "w02-money",
        "conceptIds": [
          "c.functions-of-money",
          "c.benefits-of-money",
          "c.evolution-of-money"
        ],
        "heading": "Money solves the problem of barter",
        "takeaway": "Money does three jobs: it is a way to pay, a way to measure value, and a way to save value.",
        "blocks": [
          {
            "type": "list",
            "label": "Three functions of money",
            "ordered": true,
            "hook": "Pay, measure, save.",
            "items": [
              "<b>Medium of exchange:</b> you pay with it, so you do not barter.",
              "<b>Unit of account:</b> one common measure of value.",
              "<b>Store of value:</b> it keeps buying power for later."
            ]
          },
          {
            "type": "example",
            "title": "A Tuesday in 1850s rural Punjab",
            "given": "A farmer has 50 kg of wheat and needs shoes. The cobbler needs cloth. The cloth merchant needs wheat, but only 20 kg.",
            "steps": [
              "The cobbler does not want wheat, so the farmer cannot pay him.",
              "The merchant wants only 20 kg, so the full trade fails too.",
              "Nobody trades, and everyone goes home empty-handed.",
              "Add coins: the farmer sells wheat to anyone, then pays the cobbler in coins."
            ],
            "result": "Money as a medium of exchange removes the matching problem."
          },
          {
            "type": "list",
            "label": "Five benefits of money",
            "items": [
              "Lower transaction costs.",
              "No <b>double coincidence of wants</b>: in barter, each side must want what the other has.",
              "More division of labour.",
              "The most liquid asset.",
              "Smoother markets."
            ]
          },
          {
            "type": "compare",
            "label": "How money evolved",
            "headers": [
              "Stage (example)",
              "Strength",
              "Weakness"
            ],
            "rows": [
              [
                "Commodity money (gold)",
                "Intrinsic value",
                "Hard to carry"
              ],
              [
                "Fiat money (rupee notes)",
                "Light, convenient",
                "Needs trust in the issuer"
              ],
              [
                "Banking innovations (cheques)",
                "Less cash, safer",
                "Needs a bank"
              ],
              [
                "Digital payments (UPI)",
                "Fast, everyday use",
                "Needs the network"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Fiat money has no intrinsic value. Its value rests on trust in the issuer, which is why the central bank matters.",
              "Liquidity is the ease of turning an asset into spending power without loss. Money is the most liquid asset."
            ]
          }
        ]
      },
      {
        "id": "w02-central-bank",
        "conceptIds": [
          "c.central-bank",
          "c.rbi",
          "c.central-bank-objectives"
        ],
        "heading": "The central bank issues money and keeps the system safe",
        "takeaway": "One institution issues the currency, sets the price of money, and stops panics. In India, it is the Reserve Bank of India (RBI).",
        "builds": {
          "id": "c.functions-of-money",
          "text": "Money works only if people trust it. The central bank protects that trust."
        },
        "blocks": [
          {
            "type": "list",
            "label": "What the central bank does",
            "items": [
              "Issues currency.",
              "Acts as banker to the government and to commercial banks.",
              "Sets monetary policy through money supply and policy rates.",
              "Regulates and supervises banks, and lends in a crisis."
            ]
          },
          {
            "type": "compare",
            "label": "Three objectives. They pull against each other.",
            "headers": [
              "Objective",
              "Aim",
              "Why it matters"
            ],
            "rows": [
              [
                "Economic growth",
                "Firms invest, GDP rises",
                "Growth without inflation"
              ],
              [
                "Price stability",
                "Inflation in check",
                "Keeps purchasing power"
              ],
              [
                "Full employment",
                "Work for most who want it",
                "Uses human capital"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The three objectives conflict. More growth can raise inflation, and lower inflation can slow growth. Managing this tension is the main task of monetary policy.",
              "The RBI regulates banks. The Securities and Exchange Board of India (SEBI) regulates securities markets and investment banks (week 4)."
            ]
          }
        ],
        "background": "The Reserve Bank of India (RBI) is the central bank of India. Week 1 put the central bank at the top of the financial system. This week shows the tools that it uses."
      },
      {
        "id": "w02-money-market",
        "conceptIds": [
          "c.money-market-securities",
          "c.treasury-bill",
          "c.commercial-paper",
          "c.certificate-of-deposit",
          "c.bankers-acceptance",
          "c.repurchase-agreement",
          "c.federal-funds"
        ],
        "heading": "Money market securities are safe loans of one year or less",
        "takeaway": "Money market securities are safe, liquid debt that matures in one year or less. Six instruments form the core.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Governments, firms, and banks need cash for days or months. Investors park spare cash here for the same short time. Compare each instrument on four points: issuer, maturity, holder, and secondary market."
          },
          {
            "type": "compare",
            "headers": [
              "Instrument",
              "Issuer",
              "Maturity"
            ],
            "rows": [
              [
                "Treasury bill (T-bill)",
                "Government",
                "91 days to 1 year"
              ],
              [
                "Commercial paper",
                "Large firms, unsecured",
                "1 day to 9 months"
              ],
              [
                "Negotiable certificate of deposit (CD)",
                "Banks",
                "Up to 1 year"
              ],
              [
                "Bankers' acceptance",
                "Trade draft that a bank guarantees",
                "Up to 6 months"
              ],
              [
                "Repurchase agreement (repo)",
                "Seller who agrees to buy back",
                "Up to 1 year"
              ],
              [
                "Federal funds",
                "Banks lend to each other",
                "1 day to 1 week"
              ]
            ]
          },
          {
            "type": "visual",
            "widget": "table",
            "title": "T-bills and bankers' acceptances trade actively, federal funds do not trade",
            "caption": "Who holds each money market security, and how active its secondary market is.",
            "conceptIds": [
              "c.money-market-securities",
              "c.treasury-bill",
              "c.bankers-acceptance",
              "c.federal-funds"
            ],
            "alt": "T-bills and bankers' acceptances have highly active secondary markets. Commercial paper is moderate and CDs are low. Repos generally have none, and federal funds have none.",
            "headers": [
              "Instrument",
              "Main holders",
              "Secondary market"
            ],
            "rows": [
              [
                "T-bill",
                "Individuals, firms, institutions",
                "Highly active"
              ],
              [
                "Commercial paper",
                "Firms, institutions",
                "Moderate"
              ],
              [
                "Negotiable CD",
                "Business firms",
                "Low"
              ],
              [
                "Bankers' acceptance",
                "Business firms",
                "Highly active"
              ],
              [
                "Repo",
                "Firms, institutions",
                "Generally none"
              ],
              [
                "Federal funds",
                "Banks",
                "None"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The video describes US T-bills. In India, the RBI issues T-bills for the Government of India. Week 5 uses the 91-day T-bill yield as a risk-free rate.",
              "Do not mix up the repo instrument and the repo rate. The repo rate is the RBI policy rate at which banks borrow reserves.",
              "Commercial paper is unsecured. Large firms and financial institutions issue it on the strength of their name."
            ]
          }
        ]
      },
      {
        "id": "w02-money-supply",
        "conceptIds": [
          "c.money-supply-measures",
          "c.quantity-theory-of-money",
          "c.monetarist-vs-keynesian"
        ],
        "heading": "Economists count money in layers and disagree on how it moves GDP",
        "takeaway": "Economists count money in layers, from narrow M1 to wide M3. Money times how fast it is spent equals total spending, called nominal GDP.",
        "builds": {
          "id": "c.monetary-policy",
          "text": "The central bank must measure money before it can steer money. The RBI uses these measures to make policy."
        },
        "blocks": [
          {
            "type": "formula",
            "items": [
              {
                "label": "M1",
                "latex": "M1 = \\text{currency in circulation} + \\text{demand deposits}"
              },
              {
                "label": "M2",
                "latex": "M2 = M1 + \\text{savings deposits} + \\text{small time deposits}"
              },
              {
                "label": "M3",
                "latex": "M3 = M2 + \\text{large deposits} + \\text{institutional funds}",
                "where": [
                  "Institutional funds: institutional money market funds"
                ]
              },
              {
                "label": "Quantity theory of money",
                "latex": "MS \\times VM = GDP = RO \\times PL",
                "where": [
                  "\\(MS\\): money supply",
                  "\\(VM\\): velocity of money, how fast money circulates",
                  "\\(RO\\): real output",
                  "\\(PL\\): price level"
                ]
              }
            ]
          },
          {
            "type": "list",
            "label": "Two views of how more money reaches GDP",
            "items": [
              "<b>Monetarists:</b> more money raises nominal GDP directly. Near full capacity, the price level rises.",
              "<b>Keynesians:</b> more money first lowers interest rates. Cheaper credit lifts investment and spending, and then GDP."
            ]
          },
          {
            "type": "example",
            "title": "More money near full capacity (illustrative numbers)",
            "given": "MS = Rs 200, VM = 5, real output RO = 100 units. Output cannot grow.",
            "steps": [
              "Spending = 200 × 5 = Rs 1,000 = GDP.",
              "Price level PL = 1,000 / 100 = Rs 10 a unit.",
              "Money supply rises 10% to Rs 220. VM and RO stay the same.",
              "New GDP = 220 × 5 = Rs 1,100. New PL = 1,100 / 100 = Rs 11."
            ],
            "result": "With output fixed, 10% more money gives a 10% higher price level. This is the monetarist view near capacity."
          },
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "Both schools end at GDP, but Keynesians route money through interest rates",
            "caption": "Two views of how a rise in the money supply reaches the economy.",
            "conceptIds": [
              "c.monetarist-vs-keynesian",
              "c.quantity-theory-of-money"
            ],
            "alt": "A rise in money supply goes straight to nominal GDP in the monetarist view. In the Keynesian view it first lowers interest rates, which raise investment and consumption and then GDP. Near capacity, higher GDP means a higher price level.",
            "code": "flowchart TD\n  M[\"Money supply rises\"] -->|\"Monetarist: direct\"| G[\"Nominal GDP rises\"]\n  M -->|\"Keynesian\"| R[\"Interest rates fall\"]\n  R --> I[\"Investment, consumption rise\"]\n  I --> G\n  G -->|\"Output near capacity\"| P[\"Price level rises\"]\n  class M ret\n  class R,I,G,P ctx"
          },
          {
            "type": "mistakes",
            "items": [
              "M1 is the narrowest measure and M3 the broadest. Each step adds a less liquid part.",
              "Velocity is how many times one rupee is spent in a period. It is not a growth rate."
            ]
          }
        ]
      },
      {
        "id": "w02-policy-tools",
        "conceptIds": [
          "c.monetary-policy",
          "c.open-market-operations",
          "c.bank-discount-rate",
          "c.repo-rate"
        ],
        "heading": "The central bank has three tools to steer money",
        "takeaway": "Open market operations, the discount rate, and the reserve requirement all aim at one goal: control of the money supply.",
        "builds": {
          "id": "c.money-supply-measures",
          "text": "The tools change the amount of money that M1, M2, and M3 count."
        },
        "blocks": [
          {
            "type": "list",
            "label": "The tools",
            "items": [
              "<b>Open market operations (OMO):</b> the central bank buys or sells government securities. A purchase adds money and a sale removes it.",
              "<b>Discount rate:</b> the rate at which banks borrow from the central bank. A higher rate means less borrowing.",
              "<b>Repo rate:</b> India's policy rate, the rate at which banks borrow reserves from the RBI. A lower repo rate makes credit cheaper.",
              "<b>Reserve requirement:</b> the minimum share of deposits that banks must hold. See credit creation below."
            ]
          },
          {
            "type": "compare",
            "label": "Which route each tool takes",
            "headers": [
              "Tool",
              "Works through",
              "Note"
            ],
            "rows": [
              [
                "Open market operations",
                "Monetary base",
                "Most used, fast, reversible"
              ],
              [
                "Discount rate",
                "Monetary base, plus a signal",
                "In this course, India's repo rate plays this role"
              ],
              [
                "Reserve requirement",
                "Money multiplier",
                "Hits all banks at once"
              ]
            ]
          },
          {
            "type": "example",
            "title": "The RBI repo cuts in COVID-19",
            "given": "Repo rate before COVID-19: 5.15%. Repo rate after two cuts in 2020: 4%.",
            "steps": [
              "Cut 1, 27 March 2020: 5.15% to 4.40% (75 basis points).",
              "Cut 2, 22 May 2020: 4.40% to 4.00% (40 basis points).",
              "Total = 5.15% - 4.00% = 1.15 percentage points (115 basis points).",
              "Cheaper reserves let banks lend at lower rates, which injects liquidity."
            ],
            "result": "Two rate decisions lowered the cost of money for every bank at once."
          },
          {
            "type": "mistakes",
            "items": [
              "This week's discount rate is the central bank lending rate. Week 6 uses \"discount rate\" for the valuation rate in present value. They are different ideas.",
              "The tools differ in mechanism, not in goal. All three aim at control of the money supply.",
              "The video gives the total, 5.15% to 4%. The RBI made the cut in two steps. Week 1 shows the first step."
            ]
          }
        ],
        "background": "OMO is the most frequently used tool. The discount rate also signals the policy direction and moves the whole rate structure."
      },
      {
        "id": "w02-policy-direction",
        "conceptIds": [
          "c.expansionary-monetary-policy",
          "c.contractionary-monetary-policy"
        ],
        "heading": "Expansionary policy is the accelerator, contractionary policy is the brake",
        "takeaway": "Expansionary policy adds money and cuts rates to lift growth. Contractionary policy removes money and raises rates to cool inflation.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A slowdown needs more spending to support growth and jobs. An overheating economy needs less spending to slow inflation. Both use the same three tools. Only the direction changes."
          },
          {
            "type": "compare",
            "headers": [
              "",
              "Expansionary",
              "Contractionary"
            ],
            "rows": [
              [
                "Money supply",
                "Increases",
                "Decreases"
              ],
              [
                "Rates",
                "Fall",
                "Rise"
              ],
              [
                "Aim",
                "Growth and jobs",
                "Cool inflation"
              ],
              [
                "Tools",
                "Lower ratio and rate, buy bonds",
                "Raise ratio and rate, sell bonds"
              ],
              [
                "Case",
                "RBI repo 5.15% to 4% in two cuts, 2020",
                "US Fed hikes against high inflation, 2022 to 2023"
              ]
            ]
          },
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "One repo rate cut reaches loans, spending, prices, and bond values",
            "caption": "The transmission chain of an RBI repo rate cut. A hike runs the same chain in reverse.",
            "conceptIds": [
              "c.repo-rate",
              "c.expansionary-monetary-policy",
              "c.monetary-policy"
            ],
            "alt": "An RBI repo cut makes reserves cheaper and loan rates fall. Firms and households borrow and spend more, so growth rises and later inflation pressure builds. On a second branch, bond yields fall and bond prices rise.",
            "code": "flowchart TD\n  A[\"RBI cuts repo rate\"] --> B[\"Cheaper<br>reserves\"]\n  B --> C[\"Loan rates<br>fall\"]\n  C --> D[\"More<br>spending\"]\n  D --> E[\"Growth, later<br>inflation\"]\n  A --> F[\"Yields<br>fall\"]\n  F --> G[\"Bond prices<br>rise\"]\n  class A ret\n  class B,C,D,E,F,G ctx"
          },
          {
            "type": "mistakes",
            "items": [
              "Bondholders feel policy too. A rate cut lowers yields and raises the price of existing bonds. A hike does the opposite. Week 7 explains the inverse price-yield relationship.",
              "Expansionary is not always good. Too much stimulus fuels inflation, which the central bank must then fight with the brake."
            ]
          }
        ],
        "background": "This chain is the thread to later weeks. The policy rate moves the risk-free rate (week 5), bond yields and prices (week 7), and bond interest rate risk (week 8)."
      },
      {
        "id": "w02-base-multiplier",
        "conceptIds": [
          "c.monetary-base",
          "c.money-multiplier",
          "c.six-central-bank-actions"
        ],
        "heading": "Tools act on the monetary base or on the money multiplier",
        "takeaway": "OMO and the discount rate change what there is to multiply. The reserve requirement changes how much it multiplies.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "The <b>monetary base</b> is currency in circulation plus bank reserves at the central bank. Only the central bank can change it. The <b>money multiplier</b> shows how far the banks expand the base through lending."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Monetary base",
                "latex": "MB = \\text{currency in circulation} + \\text{reserves}",
                "where": [
                  "\\(MB\\): monetary base",
                  "Reserves: the reserves that banks hold"
                ]
              },
              {
                "label": "Money multiplier",
                "latex": "MM = \\frac{1}{\\text{reserve ratio}}"
              }
            ]
          },
          {
            "type": "visual",
            "widget": "table",
            "title": "Three actions expand the money supply and three contract it",
            "caption": "The six central bank actions traced through the base or the multiplier to the money supply.",
            "conceptIds": [
              "c.six-central-bank-actions",
              "c.monetary-base",
              "c.money-multiplier"
            ],
            "alt": "A lower discount rate, a lower reserve requirement, and open market purchases expand the money supply. A higher discount rate, a higher reserve requirement, and open market sales contract it.",
            "headers": [
              "Action",
              "Works through",
              "Money supply"
            ],
            "rows": [
              [
                "Discount rate up",
                "Base shrinks",
                "Decreases (contractionary)"
              ],
              [
                "Discount rate down",
                "Base expands",
                "Increases (expansionary)"
              ],
              [
                "Reserve requirement up",
                "Multiplier falls",
                "Decreases (contractionary)"
              ],
              [
                "Reserve requirement down",
                "Multiplier rises",
                "Increases (expansionary)"
              ],
              [
                "Open market purchase",
                "Base increases",
                "Increases (expansionary)"
              ],
              [
                "Open market sale",
                "Base decreases",
                "Decreases (contractionary)"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The reserve requirement does not change the monetary base. It works only through the multiplier.",
              "<b>Leakage</b>, such as extra reserves that banks choose to hold, makes the real multiplier smaller than 1 / reserve ratio."
            ]
          }
        ]
      },
      {
        "id": "w02-inflation-targeting",
        "conceptIds": [
          "c.inflation-targeting"
        ],
        "heading": "A public inflation target keeps expectations low",
        "takeaway": "The RBI states a 4% target inside a 2% to 6% band. It must explain and fix any sustained miss.",
        "blocks": [
          {
            "type": "list",
            "label": "Why a public target works",
            "items": [
              "<b>Public commitment:</b> every market participant knows the policy intention.",
              "<b>Accountability:</b> a sustained miss needs a public explanation and a fix.",
              "<b>Anchored expectations:</b> households and firms use the target in wage talks, prices, and long contracts.",
              "<b>Self-fulfilling stability:</b> people act in ways that keep inflation low."
            ]
          },
          {
            "type": "example",
            "title": "Reading the RBI target",
            "given": "Target 4%, band 2% to 6%.",
            "steps": [
              "Inflation of 5.5% is above target but inside the band.",
              "Inflation of 6.5% is outside the band for a sustained period.",
              "The RBI must then explain the miss and act, for example with contractionary policy."
            ],
            "result": "The band gives flexibility. The 4% target gives clarity."
          },
          {
            "type": "mistakes",
            "items": [
              "The target is 4%, not \"2% to 6%\". The band is the tolerance around the target.",
              "The framework works through credibility. If markets stop believing the RBI, the anchor fails."
            ]
          }
        ]
      },
      {
        "id": "w02-financial-stability",
        "conceptIds": [
          "c.financial-stability",
          "c.lender-of-last-resort"
        ],
        "heading": "In a crisis the central bank lends to the illiquid, not the insolvent",
        "takeaway": "Financial stability is a co-mandate with inflation. The lender of last resort gives emergency loans to banks that are short of cash but sound.",
        "blocks": [
          {
            "type": "compare",
            "label": "Illiquid or insolvent",
            "headers": [
              "",
              "Illiquid bank",
              "Insolvent bank"
            ],
            "rows": [
              [
                "Problem",
                "Short of cash today",
                "Owes more than it owns"
              ],
              [
                "Response",
                "Emergency loan: a bridge",
                "No rescue: not a bailout"
              ],
              [
                "Goal",
                "Stop a run from spreading",
                "Do not reward reckless risk"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Four duties",
            "items": [
              "Monitor <b>systemic risk</b>, the links across the system that show fragility.",
              "Act as lender of last resort: a bridge, not a bailout.",
              "Act as market stabiliser: stop panic and fire sales.",
              "Supervise banks for enough capital and prudent risk management."
            ]
          },
          {
            "type": "example",
            "title": "October 2008: the US Federal Reserve",
            "given": "Banks stopped lending to each other. Credit froze. Companies could not make payroll.",
            "steps": [
              "The Fed cut interest rates.",
              "It extended emergency credit to banks.",
              "It bought toxic assets from balance sheets.",
              "It injected liquidity on an unprecedented scale."
            ],
            "result": "These actions are widely credited with preventing a second Great Depression."
          },
          {
            "type": "mistakes",
            "items": [
              "Support must be conditional. Unconditional rescues cause <b>moral hazard</b>: banks take reckless risks because they expect a rescue.",
              "Illiquid is not insolvent. The lender of last resort lends against a temporary cash shortage only."
            ]
          }
        ],
        "background": "Crises spread beyond banks: credit freezes, funds stop reaching their best uses, asset prices collapse, and the damage lasts for years. Rate cuts alone cannot fix a collapsed system."
      },
      {
        "id": "w02-commercial-bank",
        "conceptIds": [
          "c.commercial-bank",
          "c.bank-balance-sheet"
        ],
        "heading": "A bank turns deposits into loans, and its books always balance",
        "takeaway": "A commercial bank takes deposits and makes loans. Total assets always equal total liabilities plus capital.",
        "blocks": [
          {
            "type": "list",
            "label": "Five core functions",
            "items": [
              "Channel funds from savers to borrowers.",
              "Finance economic activity.",
              "Give other services: payments, remittances, advice.",
              "Generate profit.",
              "Intermediate: change the risk, maturity, and size of the money that passes through."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Bank balance sheet equation",
                "latex": "\\text{Total assets} = \\text{Total liabilities} + \\text{Capital}"
              }
            ]
          },
          {
            "type": "example",
            "title": "A small bank balance sheet (illustrative)",
            "given": "Deposits Rs 90 crore, owners' capital Rs 10 crore. The bank keeps Rs 10 crore as reserves, lends Rs 70 crore, and invests Rs 20 crore.",
            "steps": [
              "Liabilities + capital = 90 + 10 = Rs 100 crore.",
              "Assets = reserves 10 + loans 70 + investments 20 = Rs 100 crore."
            ],
            "result": "Both sides equal Rs 100 crore. Every rupee that the bank holds came from depositors or owners."
          },
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "Every deposit becomes a loan that funds growth",
            "caption": "The intermediation chain of a commercial bank, from savers to GDP.",
            "conceptIds": [
              "c.commercial-bank",
              "c.financial-intermediary"
            ],
            "alt": "Savers deposit funds, the bank's liabilities rise, the bank turns them into loans and investments for firms, students, and consumers, and output and GDP grow.",
            "code": "flowchart TD\n  A[\"Savers deposit\"] --> B[\"Bank: liabilities rise\"]\n  B --> C[\"Loans and investments\"]\n  C --> D[\"Firms, students, consumers\"]\n  D --> E[\"Output and GDP grow\"]\n  class B ret\n  class A,C,D,E ctx"
          },
          {
            "type": "mistakes",
            "items": [
              "A deposit is a liability of the bank, not an asset. The bank owes the money to you.",
              "Your Rs 10,000 salary deposit at SBI does not sit in the vault. Part funds a crop loan, part funds a startup, and only a fraction stays as reserves."
            ]
          }
        ],
        "background": "Savers want safety and access. Borrowers want large, long loans. The bank bridges both sides."
      },
      {
        "id": "w02-spread",
        "conceptIds": [
          "c.interest-spread",
          "c.maturity-mismatch"
        ],
        "heading": "Borrowing short and lending long earns the spread and creates liquidity risk",
        "takeaway": "The spread, loan rate minus deposit rate, is where the bank's profit comes from. Borrowing short to lend long also creates liquidity risk.",
        "builds": {
          "id": "c.bank-balance-sheet",
          "text": "Deposits are liabilities and loans are assets. The spread is the gap between what each earns or costs."
        },
        "blocks": [
          {
            "type": "list",
            "label": "How the gap arises",
            "items": [
              "Borrow short: deposits repayable on demand or within weeks.",
              "Lend long: home, infrastructure, and project loans for 5, 15, or 30 years.",
              "<b>Liquidity risk:</b> depositors can withdraw before the loans come back.",
              "The central bank fixes <b>required reserves</b>. The rest, the <b>excess reserves</b>, funds lending."
            ]
          },
          {
            "type": "example",
            "title": "Net interest income of a bank (illustrative)",
            "given": "Deposits Rs 100 crore at 6%. Reserves Rs 10 crore earn nothing. Loans Rs 90 crore at 10%.",
            "steps": [
              "Interest earned = 90 × 10% = Rs 9 crore.",
              "Interest paid = 100 × 6% = Rs 6 crore.",
              "Net interest income = 9 - 6 = Rs 3 crore.",
              "The rate spread is 10% - 6% = 4 percentage points."
            ],
            "result": "Net interest income is Rs 3 crore. Reserves earn nothing, so profit is below 4% of deposits."
          },
          {
            "type": "mistakes",
            "items": [
              "The spread is 10% - 6% = 4 points. The net interest margin is net interest income over earning assets: 3 / 90 = 3.33%.",
              "Rate rises also hurt a bank that holds long assets. Week 8 shows this with the Silicon Valley Bank collapse."
            ]
          }
        ],
        "background": "The interest spread (net interest margin) is the core of bank profit and the reason to intermediate. Maturity mismatch creates liquidity risk: depositors can withdraw before loans come back."
      },
      {
        "id": "w02-lending-management",
        "conceptIds": [
          "c.five-cs-of-credit",
          "c.bank-management"
        ],
        "heading": "Banks screen borrowers with five Cs and manage five dimensions",
        "takeaway": "Judge each loan on the five Cs. Manage the bank on five dimensions: liquidity, assets, liabilities, capital adequacy, and risk.",
        "blocks": [
          {
            "type": "compare",
            "label": "The five Cs of credit",
            "headers": [
              "Five Cs",
              "Question the bank asks"
            ],
            "rows": [
              [
                "Character",
                "Does the track record show willingness to repay past debts?"
              ],
              [
                "Capacity",
                "Is income and cash flow enough to service the loan?"
              ],
              [
                "Collateral",
                "Which assets can the bank seize and sell if the borrower defaults?"
              ],
              [
                "Conditions",
                "How do the economy, the industry cycle, and the loan purpose affect risk?"
              ],
              [
                "Capital",
                "How much of the borrower's own money is at stake?"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Five dimensions of bank management",
            "ordered": true,
            "items": [
              "<b>Liquidity:</b> hold cash and high-quality liquid assets (HQLA) for withdrawals. Regulators set a minimum.",
              "<b>Assets:</b> choose low-risk borrowers and diversify.",
              "<b>Liabilities:</b> raise deposits and borrowings at the lowest cost.",
              "<b>Capital adequacy:</b> keep equity above the Basel III minimum capital adequacy ratio (CAR).",
              "<b>Risk:</b> manage credit risk (covenants, provisions) and interest rate risk (hedges that protect the margin)."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Judge all five Cs together. A weakness in any one can make an attractive loan unviable.",
              "Collateral does not replace capacity. A bank wants repayment from cash flow, not a forced sale of assets.",
              "A higher borrower stake (capital) signals commitment and reduces moral hazard."
            ]
          }
        ],
        "background": "A bank lends other people's money. A bad loan hurts depositors, so the bank screens each borrower and manages the whole balance sheet as one."
      },
      {
        "id": "w02-off-balance-sheet",
        "conceptIds": [
          "c.off-balance-sheet-activities",
          "c.value-at-risk",
          "c.stress-testing"
        ],
        "heading": "Banks also earn fees off the balance sheet, and VaR controls that risk",
        "takeaway": "Off-balance sheet work earns fees without lending the bank's own funds. Value at risk (VaR) and stress tests control the risk.",
        "blocks": [
          {
            "type": "list",
            "label": "Three kinds of off-balance sheet work",
            "items": [
              "<b>Loan sales:</b> make loans, then sell them (securitisation). The bank keeps the fee and passes on the credit risk.",
              "<b>Fee-based services:</b> foreign exchange, loan commitments, guarantees, and letters of credit.",
              "<b>Trading and risk management:</b> derivatives, futures, options, swaps, and FX, for profit and for hedges."
            ]
          },
          {
            "type": "compare",
            "label": "On-balance sheet and off-balance sheet",
            "headers": [
              "",
              "On-balance sheet",
              "Off-balance sheet"
            ],
            "rows": [
              [
                "On the sheet?",
                "Yes",
                "No: contingent only"
              ],
              [
                "Revenue",
                "Net interest margin",
                "Fees, trading gains"
              ],
              [
                "Main risk",
                "Credit, liquidity",
                "Market, operational"
              ],
              [
                "Capital",
                "Yes: ratios",
                "Little or none upfront"
              ],
              [
                "Examples",
                "Deposits, loans, reserves",
                "Guarantees, FX, swaps, loan sales"
              ],
              [
                "Controls",
                "Capital adequacy ratio",
                "VaR, stress tests, position caps"
              ]
            ]
          },
          {
            "type": "example",
            "title": "Reading a VaR number (illustrative)",
            "given": "One-day VaR at 99% confidence = Rs 10 crore.",
            "steps": [
              "Under normal market conditions, the bank expects to lose no more than Rs 10 crore in one day.",
              "This holds on about 99 days out of 100.",
              "On the remaining 1 day in 100, the loss can be larger. VaR does not say by how much."
            ],
            "result": "Stress tests fill this gap with extreme but plausible scenarios: crashes, rate shocks, and credit crises."
          },
          {
            "type": "mistakes",
            "items": [
              "Off-balance sheet does not mean risk-free. Counterparties can default, and derivative prices can move.",
              "VaR underestimates tail losses by design. That is the reason banks add stress testing."
            ]
          }
        ],
        "background": "Spreads get thin in competitive markets. Fees diversify revenue and serve multinational clients that need guarantees and hedges."
      },
      {
        "id": "w02-credit-creation",
        "conceptIds": [
          "c.credit-creation",
          "c.reserve-requirement",
          "c.money-multiplier",
          "c.ex-credit-creation-chain"
        ],
        "heading": "Banks create money when they lend",
        "takeaway": "Banks keep a fraction of each deposit and lend the rest. At a 10% reserve ratio, Rs 100 becomes Rs 1,000 of deposits.",
        "builds": {
          "id": "c.commercial-bank",
          "text": "A bank lends most of each deposit. Credit creation adds up those loans across all banks."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "The <b>reserve requirement</b> is the minimum share of each deposit that a bank must hold as cash and cannot lend. The RBI sets it, and a change hits every bank at once."
          },
          {
            "type": "steps",
            "label": "One round of credit creation",
            "items": [
              "A deposit arrives. The bank keeps the required fraction and lends the rest.",
              "The borrower spends the loan. It lands as a deposit in the next bank.",
              "Each round is smaller by the reserve ratio.",
              "All rounds add up to the initial deposit times the money multiplier."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Money multiplier",
                "latex": "MM = \\frac{1}{\\text{reserve ratio}}"
              },
              {
                "label": "Total deposits",
                "latex": "\\text{Total deposits} = \\text{initial deposit} \\times MM"
              },
              {
                "label": "New money created",
                "latex": "\\text{New money} = \\text{total deposits} - \\text{initial deposit}"
              }
            ]
          },
          {
            "type": "example",
            "title": "Rs 100 at a 10% reserve ratio",
            "given": "Initial deposit Rs 100 in Bank A. Reserve ratio 10%.",
            "steps": [
              "Bank A: deposit Rs 100, keep Rs 10, lend Rs 90. Cumulative deposits Rs 100.",
              "Bank B: deposit Rs 90, keep Rs 9, lend Rs 81. Cumulative Rs 190.",
              "Bank C: deposit Rs 81, keep Rs 8.10, lend Rs 72.90. Cumulative Rs 271.",
              "Bank D: deposit Rs 72.90, keep Rs 7.29, lend Rs 65.61. Cumulative Rs 343.90.",
              "MM = 1 / 0.10 = 10. Total deposits = 100 × 10 = Rs 1,000.",
              "New money = 1,000 - 100 = Rs 900, equal to the sum of all loans."
            ],
            "result": "Rs 100 becomes Rs 1,000 of deposits across the system. Total reserves end at 10% of Rs 1,000 = Rs 100."
          },
          {
            "type": "visual",
            "widget": "line",
            "title": "Each round adds less, and total deposits creep up to Rs 1,000",
            "caption": "Cumulative deposits after each lending round for a Rs 100 deposit at a 10% reserve ratio.",
            "conceptIds": [
              "c.credit-creation",
              "c.money-multiplier",
              "c.ex-credit-creation-chain"
            ],
            "alt": "Cumulative deposits rise from Rs 100 after round 1 to Rs 651 after round 10 and Rs 878 after round 20. The curve flattens towards the Rs 1,000 limit.",
            "params": {
              "x": [
                1,
                2,
                3,
                4,
                5,
                6,
                7,
                8,
                9,
                10,
                11,
                12,
                13,
                14,
                15,
                16,
                17,
                18,
                19,
                20
              ],
              "series": [
                {
                  "label": "Total deposits",
                  "values": [
                    100,
                    190,
                    271,
                    343.9,
                    409.51,
                    468.56,
                    521.7,
                    569.53,
                    612.58,
                    651.32,
                    686.19,
                    717.57,
                    745.81,
                    771.23,
                    794.11,
                    814.7,
                    833.23,
                    849.91,
                    864.91,
                    878.42
                  ],
                  "role": "return"
                },
                {
                  "label": "Limit",
                  "values": [
                    1000,
                    1000,
                    1000,
                    1000,
                    1000,
                    1000,
                    1000,
                    1000,
                    1000,
                    1000,
                    1000,
                    1000,
                    1000,
                    1000,
                    1000,
                    1000,
                    1000,
                    1000,
                    1000,
                    1000
                  ],
                  "role": "context"
                }
              ],
              "xLabel": "Lending round (bank in the chain)",
              "yLabel": "Cumulative deposits (Rs)",
              "yFormat": "rs",
              "zero": true,
              "emphasis": 0
            }
          },
          {
            "type": "mistakes",
            "items": [
              "The video rounds Bank D to Rs 344. The exact value is Rs 343.90.",
              "The multiplier gives the maximum expansion. Leakage, such as extra reserves, makes the real figure smaller.",
              "In India, the RBI calls its reserve requirement the cash reserve ratio (CRR). The course uses the general term."
            ]
          }
        ],
        "background": "Nobody prints the new money. The reserve requirement is the brake: it protects liquidity, prevents over-lending, and breaks the chain of panic in a bank run. Banks cannot lend 100% of deposits."
      },
      {
        "id": "w02-reserve-scenarios",
        "conceptIds": [
          "c.ex-reserve-ratio-scenarios"
        ],
        "heading": "The reserve ratio is a dial: lower ratio, bigger multiplier",
        "takeaway": "The reserve ratio and the money multiplier move in opposite directions. Halve the ratio and the deposits that Rs 100 supports double.",
        "builds": {
          "id": "c.money-multiplier",
          "text": "The multiplier is 1 divided by the reserve ratio. This section turns the dial."
        },
        "blocks": [
          {
            "type": "compare",
            "label": "Three settings of the dial",
            "headers": [
              "Ratio",
              "From Rs 100",
              "Stance and use"
            ],
            "rows": [
              [
                "5% (MM 20)",
                "Rs 2,000 total, Rs 1,900 new",
                "Accommodative: slowdown"
              ],
              [
                "10% (MM 10)",
                "Rs 1,000 total, Rs 900 new",
                "Neutral: normal times"
              ],
              [
                "20% (MM 5)",
                "Rs 500 total, Rs 400 new",
                "Restrictive: overheating"
              ]
            ]
          },
          {
            "type": "steps",
            "label": "For any ratio",
            "items": [
              "Compute MM = 1 / ratio.",
              "Multiply the Rs 100 deposit by MM to get total deposits.",
              "Subtract the Rs 100 to get the new money created."
            ]
          },
          {
            "type": "example",
            "title": "A 25% reserve ratio",
            "given": "Deposit Rs 100, reserve ratio 25%.",
            "steps": [
              "MM = 1 / 0.25 = 4.",
              "Total deposits = 100 × 4 = Rs 400.",
              "New money = 400 - 100 = Rs 300."
            ],
            "result": "A quarter held back leaves room for only Rs 400 of deposits."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "Halve the reserve ratio and the deposits that Rs 100 can support double",
            "caption": "Total deposits from one Rs 100 deposit at four reserve ratios. The 10% case is the worked example.",
            "conceptIds": [
              "c.ex-reserve-ratio-scenarios",
              "c.money-multiplier",
              "c.reserve-requirement"
            ],
            "alt": "Bar chart. A 5% ratio supports Rs 2,000 of deposits, 10% supports Rs 1,000, 20% supports Rs 500, and 25% supports Rs 400.",
            "params": {
              "categories": [
                "5% ratio (MM 20)",
                "10% ratio (MM 10)",
                "20% ratio (MM 5)",
                "25% ratio (MM 4)"
              ],
              "values": [
                2000,
                1000,
                500,
                400
              ],
              "highlight": "10% ratio (MM 10)",
              "role": "return",
              "format": "rs",
              "xLabel": "Total deposits from a Rs 100 deposit (Rs)"
            }
          },
          {
            "type": "mistakes",
            "items": [
              "Total deposits include the first Rs 100. New money excludes it: Rs 1,000 total, but Rs 900 new at 10%.",
              "A higher ratio always gives a lower multiplier. There is no exception."
            ]
          }
        ]
      },
      {
        "id": "w02-investment-bank",
        "conceptIds": [
          "c.investment-bank",
          "c.investment-bank-fees",
          "c.ex-zomato-ipo"
        ],
        "heading": "An investment bank earns fees from deals, not interest from loans",
        "takeaway": "An investment bank takes no deposits and makes no loans. It raises capital and advises on deals for a fee.",
        "blocks": [
          {
            "type": "list",
            "label": "Four core functions",
            "ordered": true,
            "items": [
              "Underwriting.",
              "Mergers and acquisitions (M&A) advisory.",
              "Intermediary services.",
              "Wealth management."
            ]
          },
          {
            "type": "text",
            "label": "Fee model",
            "text": "The fee is a percentage of deal value, for example 3% of a large initial public offering (IPO, a first share sale to the public). The percentage is higher for small deals, but the absolute fee grows with size. Thus banks chase the biggest deals."
          },
          {
            "type": "example",
            "title": "Fee on a large IPO, and the Zomato listing",
            "given": "Large-deal fee 3% of deal value. Zomato listed on the NSE and BSE in July 2021 with a 66% day-one gain.",
            "steps": [
              "Fee on a $10 billion IPO = 3% × 10 billion = $300 million.",
              "Zomato: Rs 10,000 of shares at the IPO price was worth about 10,000 × 1.66 = Rs 16,600 at the day-one price (illustrative).",
              "Behind the listing: six months of bankers, lawyers, SEBI filings, roadshows, and pricing decisions."
            ],
            "result": "One mandate can fund a department for a year. The investment bankers, not only the founders, made the IPO possible."
          },
          {
            "type": "mistakes",
            "items": [
              "Investment banks live on the deal side of finance, not the deposit side.",
              "A 66% day-one gain is good news for IPO buyers but money left on the table for the issuer. See IPO underpricing below."
            ]
          }
        ],
        "background": "Large firms need long-term capital and complex deals that a branch bank cannot handle. The bulge bracket firms are Morgan Stanley, Goldman Sachs, Merrill Lynch, Credit Suisse (now part of UBS), and Bank of America."
      },
      {
        "id": "w02-ib-history",
        "conceptIds": [
          "c.evolution-of-investment-banking",
          "c.glass-steagall-act",
          "c.deregulation-universal-banks"
        ],
        "heading": "The 1933 wall between deposits and securities fell by 1999",
        "takeaway": "Law split investment banking from commercial banking in 1933. Deregulation joined them again by 1999, nine years before the 2008 crisis.",
        "blocks": [
          {
            "type": "steps",
            "label": "Four eras",
            "items": [
              "<b>1800s:</b> merchant firms financed government bonds, then private ventures. J.P. Morgan financed US railroads.",
              "<b>1900 to 1929:</b> banks took deposits and traded securities. Reckless lending into stock markets fed the 1929 crash and the Great Depression.",
              "<b>Glass-Steagall Act (1933):</b> commercial banks could not deal in securities, and investment banks could not take deposits.",
              "<b>1980s to 1999:</b> the walls eroded and the Act was repealed. Universal banks followed."
            ]
          },
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "The 1933 wall between deposits and securities stood for 60 years, then fell before 2008",
            "caption": "Timeline of investment banking from merchant firms to the 2008 crisis.",
            "conceptIds": [
              "c.evolution-of-investment-banking",
              "c.glass-steagall-act",
              "c.deregulation-universal-banks"
            ],
            "alt": "Merchant firms in the 1800s led to banks that did everything from 1900 to 1929, then the 1929 crash. The 1933 Glass-Steagall Act split the two types of bank. Deregulation from the 1980s to 1999 created universal banks, then the 2008 crisis came.",
            "code": "flowchart TD\n  A[\"1800s: merchant firms\"] --> B[\"1900 to 1929: deposits and securities mix\"]\n  B --> C[\"1929 crash\"]\n  C --> D[\"1933: Glass-Steagall split\"]\n  D --> E[\"1980s to 1999: universal banks\"]\n  E --> F[\"2008: global crisis\"]\n  class D ret\n  class A,B,C,E,F ctx"
          },
          {
            "type": "example",
            "title": "Two crisis mergers that deregulation made possible",
            "steps": [
              "Bank of America bought Merrill Lynch.",
              "J.P. Morgan absorbed Bear Stearns."
            ],
            "result": "Deposits, loans, securities, and advisory now sit under one roof."
          },
          {
            "type": "mistakes",
            "items": [
              "Glass-Steagall is a US law. The course uses it to explain why the two types of bank differ.",
              "Both mergers came in 2008, during the crisis. They were also forced acquisitions, see M&A cyclicality below."
            ]
          }
        ],
        "background": "When one bank takes deposits and speculates in securities, depositors carry the risk of the speculation. The history shows the cost of blurred lines."
      },
      {
        "id": "w02-commercial-vs-investment",
        "conceptIds": [
          "c.commercial-vs-investment-bank"
        ],
        "heading": "Commercial and investment banks differ on seven points",
        "takeaway": "A commercial bank earns the interest spread and faces credit and liquidity risk. An investment bank earns fees and faces market and execution risk.",
        "blocks": [
          {
            "type": "visual",
            "widget": "table",
            "title": "Same word, different business: spread and deposits against fees and deals",
            "caption": "Commercial and investment banks compared on seven points from the lesson.",
            "conceptIds": [
              "c.commercial-vs-investment-bank",
              "c.commercial-bank",
              "c.investment-bank"
            ],
            "alt": "Commercial banks serve depositors and small firms, earn the interest spread, face credit and liquidity risk, and are heavily regulated. Investment banks serve corporations, governments, and institutions, earn fees, face market and execution risk, and come under securities regulators.",
            "headers": [
              "",
              "Commercial bank",
              "Investment bank"
            ],
            "rows": [
              [
                "Customers",
                "Depositors, small firms",
                "Firms, governments, institutions"
              ],
              [
                "Core service",
                "Deposits, loans, payments",
                "Capital raising, M&A"
              ],
              [
                "Revenue",
                "Interest spread",
                "Fees, about 3% of large deals"
              ],
              [
                "Risk",
                "Credit, liquidity",
                "Market, execution"
              ],
              [
                "Regulation",
                "Heavy: capital ratios, deposit insurance",
                "Lighter: SEC, SEBI"
              ],
              [
                "Examples",
                "HDFC, SBI, Wells Fargo",
                "Goldman Sachs, Morgan Stanley"
              ],
              [
                "Glass-Steagall",
                "Deposits yes, securities no",
                "Securities yes, deposits no"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Commercial banks focus on deposit and credit creation. Investment banks focus on capital creation: equity and debt for large firms."
            ]
          }
        ]
      },
      {
        "id": "w02-underwriting",
        "conceptIds": [
          "c.underwriting",
          "c.ipo",
          "c.ipo-pricing",
          "c.subscription-outcomes"
        ],
        "heading": "In underwriting the bank buys the whole issue, so it owns the pricing risk",
        "takeaway": "In a firm commitment, the bank buys the whole issue and owns the pricing risk. Overpricing hurts the bank. Underpricing hurts the issuer.",
        "builds": {
          "id": "c.investment-bank",
          "text": "Underwriting is the first core function of an investment bank."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "An issue is a batch of new shares or bonds. An <b>initial public offering (IPO)</b> is a company's first sale of shares to the public. A <b>seasoned issue</b> is a new sale by a listed firm. The issuer wants a high price. The bank wants a realistic one, because it owns the issue."
          },
          {
            "type": "compare",
            "label": "IPO and seasoned issue",
            "headers": [
              "",
              "IPO",
              "Seasoned issue"
            ],
            "rows": [
              [
                "Market price before",
                "None",
                "Yes"
              ],
              [
                "Pricing method",
                "Comparables, models, judgement",
                "Current price, small change"
              ],
              [
                "Pricing risk",
                "Sharpest",
                "Lower"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Subscription outcomes",
            "items": [
              "Fully subscribed: demand matches supply.",
              "Oversubscribed: allocations are scaled back.",
              "Undersubscribed: the bank absorbs the unsold securities."
            ]
          },
          {
            "type": "example",
            "title": "Firm commitment with and without demand (illustrative)",
            "given": "The bank buys 1 crore shares at Rs 95 and offers them at Rs 100.",
            "steps": [
              "Fully subscribed: spread = (100 - 95) × 1 crore = Rs 5 crore for the bank.",
              "Undersubscribed: only 80 lakh shares sell at Rs 100. The bank earns 5 × 80 lakh = Rs 4 crore on them.",
              "The bank holds 20 lakh unsold shares that cost Rs 95 each. It later sells them at Rs 85.",
              "Loss on unsold shares = (95 - 85) × 20 lakh = Rs 2 crore. Net = 4 - 2 = Rs 2 crore."
            ],
            "result": "Overpricing cuts the bank's pay from Rs 5 crore to Rs 2 crore. The issuer still gets Rs 95 crore."
          },
          {
            "type": "mistakes",
            "items": [
              "Overpricing hurts the bank: it absorbs the shortfall. Underpricing hurts the issuer: it loses capital.",
              "Oversubscription shows strong demand, but it can also show that the price was too low."
            ]
          }
        ]
      },
      {
        "id": "w02-bringing-to-market",
        "conceptIds": [
          "c.pre-issue-process",
          "c.best-efforts",
          "c.private-placement"
        ],
        "heading": "Five steps take an issue to market, and the method decides who bears the risk",
        "takeaway": "Firm commitment puts unsold-share risk on the bank. Best efforts puts it on the issuer. Private placement leaves little risk.",
        "blocks": [
          {
            "type": "steps",
            "label": "The pre-issue process",
            "items": [
              "<b>Registration:</b> file with the regulator (SEC in the US, SEBI in India) and give investors a prospectus.",
              "<b>Credit rating:</b> an independent agency rates the issue.",
              "<b>Legal approval:</b> counsel checks compliance, and a trustee protects investors.",
              "<b>Syndicate:</b> the lead bank forms a group to share risk and distribution.",
              "<b>Exchange listing:</b> the securities list for secondary trading (week 4)."
            ]
          },
          {
            "type": "compare",
            "label": "Three methods",
            "headers": [
              "Method",
              "Who bears the risk of unsold securities",
              "Bank's pay"
            ],
            "rows": [
              [
                "Firm commitment",
                "The bank",
                "Underwriting spread"
              ],
              [
                "Best efforts",
                "The issuer (volume risk)",
                "Commission"
              ],
              [
                "Private placement",
                "Little risk: institutions agree to buy before the sale",
                "Fee"
              ]
            ]
          },
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "In firm commitment, the bank owns the risk from the moment it buys the issue",
            "caption": "The path of a public issue from the decision to go public to secondary trading.",
            "conceptIds": [
              "c.pre-issue-process",
              "c.underwriting",
              "c.ipo"
            ],
            "alt": "The issuer decides to go public and the bank advises. After registration and rating, the syndicate buys the issue at a fixed price. Investors subscribe, and the shares list on an exchange.",
            "code": "flowchart TD\n  A[\"Issuer decides to go public\"] --> B[\"Bank advises\"]\n  B --> C[\"Registration and rating\"]\n  C --> D[\"Syndicate buys at a fixed price\"]\n  D --> E[\"Investors subscribe\"]\n  E --> F[\"Exchange listing\"]\n  class D risk\n  class A,B,C,E,F ctx"
          },
          {
            "type": "mistakes",
            "items": [
              "Best efforts has no purchase guarantee. If demand is weak, the issuer raises less money.",
              "Private placements skip much of the public process because the public is not involved. Buyers are pension funds, insurers, and funds."
            ]
          }
        ]
      },
      {
        "id": "w02-flotation",
        "conceptIds": [
          "c.flotation-cost",
          "c.ipo-underpricing"
        ],
        "heading": "The real cost of going public includes money left on the table",
        "takeaway": "Flotation cost is direct costs plus the underwriting spread plus underpricing. Underpricing is often the largest part.",
        "builds": {
          "id": "c.underwriting",
          "text": "The underwriting spread of the last section is one part of this cost."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "Direct costs are legal, accounting, printing, and filing fees. They show on the invoice. <b>IPO underpricing</b> does not show. The stock jumps on day one, so the firm raised less than it could have."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Flotation cost",
                "latex": "\\text{Flotation cost} = \\text{direct} + \\text{spread} + \\text{underpricing}",
                "where": [
                  "Direct: legal, accounting, printing, and filing fees",
                  "Spread: the underwriting spread"
                ]
              },
              {
                "label": "Underpricing",
                "latex": "\\text{Underpricing} = (P_{\\text{day one}} - P_{\\text{offer}}) \\times \\text{shares sold}"
              }
            ]
          },
          {
            "type": "example",
            "title": "Cost of a Rs 100 crore IPO (illustrative)",
            "given": "1 crore shares offered at Rs 100. The bank pays the issuer Rs 97 a share. Direct costs Rs 2 crore. Day-one price Rs 120.",
            "steps": [
              "Underwriting spread = (100 - 97) × 1 crore = Rs 3 crore.",
              "Underpricing = (120 - 100) × 1 crore = Rs 20 crore.",
              "Flotation cost = 2 + 3 + 20 = Rs 25 crore.",
              "Cash to the issuer = 97 crore - 2 crore = Rs 95 crore."
            ],
            "result": "Flotation cost = Rs 25 crore. Underpricing is 80% of it."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "Underpricing can dwarf the fees of going public",
            "caption": "The three parts of flotation cost in the illustrative Rs 100 crore IPO.",
            "conceptIds": [
              "c.flotation-cost",
              "c.ipo-underpricing"
            ],
            "alt": "Bar chart. Direct costs Rs 2 crore, underwriting spread Rs 3 crore, underpricing Rs 20 crore. Underpricing is the largest bar.",
            "params": {
              "categories": [
                "Direct costs",
                "Underwriting spread",
                "Underpricing"
              ],
              "values": [
                2,
                3,
                20
              ],
              "highlight": "Underpricing",
              "role": "risk",
              "format": "num",
              "digits": 0,
              "xLabel": "Cost of going public (Rs crore, illustrative)"
            }
          },
          {
            "type": "mistakes",
            "items": [
              "Underpricing is a cost to the issuer, not to the IPO investor. The investor gains the day-one jump.",
              "Day-one trading shows the price that investors are willing to pay. This is price discovery, which week 4 explains."
            ]
          }
        ],
        "background": "In hot IPO markets, euphoria raises day-one jumps, and underpricing grows."
      },
      {
        "id": "w02-ma",
        "conceptIds": [
          "c.merger-vs-acquisition",
          "c.takeover",
          "c.ib-roles-in-ma",
          "c.equity-sale-process"
        ],
        "heading": "A merger makes one new firm, an acquisition is a purchase",
        "takeaway": "In a merger two firms become one new firm. In an acquisition one firm buys another and survives.",
        "blocks": [
          {
            "type": "list",
            "label": "Takeovers",
            "items": [
              "<b>Friendly takeover:</b> both boards agree.",
              "<b>Hostile takeover:</b> the target resists. The acquirer makes a <b>tender offer</b>, a public bid at a premium direct to shareholders."
            ]
          },
          {
            "type": "list",
            "label": "Four roles of the bank in M&A",
            "items": [
              "Identify targets or buyers.",
              "Manage tender offers.",
              "Arrange financing.",
              "Advise both sides."
            ]
          },
          {
            "type": "compare",
            "label": "Five stages of selling a business",
            "headers": [
              "Stage of a sale",
              "What happens"
            ],
            "rows": [
              [
                "1. Valuation",
                "Comparables, financial models, synergy potential"
              ],
              [
                "2. Confidential information memorandum (CIM)",
                "Sent to qualified buyers only after they sign non-disclosure agreements (NDAs)"
              ],
              [
                "3. Letter of intent",
                "Non-binding: price range, terms, structure"
              ],
              [
                "4. Due diligence",
                "20 to 40 days: financials, legal, operations, contracts"
              ],
              [
                "5. Definitive agreement",
                "Legally binding. Ownership transfers."
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "In a merger, both firms dissolve into a new entity. In an acquisition, the buyer survives and the target can stay as a subsidiary.",
              "The letter of intent is non-binding. Only the definitive agreement binds the parties."
            ]
          }
        ],
        "background": "M&A moves capital from one set of owners to another, not from savers to borrowers. Investment banks earn fees at every step. Financing mixes debt, equity, bridge loans, and junk bonds. Separate teams with ethical walls advise each side."
      },
      {
        "id": "w02-lbo",
        "conceptIds": [
          "c.junk-bond",
          "c.leveraged-buyout",
          "c.ma-cyclicality"
        ],
        "heading": "Debt in a buyout magnifies both gains and losses",
        "takeaway": "A leveraged buyout (LBO) uses mostly borrowed money. A 20% rise in firm value gives a 200% gain on the buyer's own money.",
        "builds": {
          "id": "c.takeover",
          "text": "An LBO is a way to pay for a takeover, with the target's own assets as support."
        },
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A <b>junk bond</b> (high-yield bond) pays a high coupon for high default risk and has little collateral. Junk bonds let a buyer buy a firm far larger than itself. Debt cuts both ways: a 20% fall in firm value wipes out the buyer's own money."
          },
          {
            "type": "example",
            "title": "Why debt cuts both ways (illustrative, interest ignored)",
            "given": "A buyer pays Rs 100 crore for a firm: Rs 10 crore equity and Rs 90 crore junk debt.",
            "steps": [
              "Boom: firm value rises 20% to Rs 120 crore. Equity = 120 - 90 = Rs 30 crore.",
              "Equity gain = (30 - 10) / 10 = 200%.",
              "Bust: firm value falls 20% to Rs 80 crore. Equity = 80 - 90 = -10, so the equity is wiped out."
            ],
            "result": "A 20% move in firm value gives a 200% gain or a total loss of the equity."
          },
          {
            "type": "text",
            "label": "M&A cyclicality",
            "text": "In booms, cheap finance and confidence raise deal volume and valuations. In downturns, credit tightens and deals stop. In 2008, Lehman Brothers failed and stronger firms absorbed weak ones."
          },
          {
            "type": "mistakes",
            "items": [
              "KKR's $45 billion buyout of TXU, the largest electricity provider in Texas, used junk bonds. Talks began in October 2006, and the deal is dated 2007.",
              "The video calls Henry Kravis 26 years old in 2006. He was born in 1944, so he was about 62.",
              "The video calls the TXU deal hostile. In fact, the TXU board agreed to the buyout in February 2007. For the exam, know the course definition: a hostile takeover goes past management with a tender offer."
            ]
          }
        ]
      },
      {
        "id": "w02-live-spending",
        "conceptIds": [
          "c.spending-vs-investing",
          "c.saving-vs-investing"
        ],
        "heading": "Every rupee can be spent, saved, or invested",
        "takeaway": "Spending gives up future growth. Saving keeps money accessible. Investing locks money away for a higher expected return and more risk.",
        "blocks": [
          {
            "type": "list",
            "label": "How to tell them apart",
            "items": [
              "Rs 100 invested can become Rs 120 in one year or Rs 200 in five years. Spending it today gives up that growth.",
              "Judge by use: a laptop is spending if it is for fun and investing if it earns money."
            ]
          },
          {
            "type": "example",
            "title": "Real return on a savings account",
            "given": "Savings rate 3.5%. Inflation 4.5%.",
            "steps": [
              "Real return is about 3.5% - 4.5% = -1%.",
              "After one year, the balance buys about 1% less than before."
            ],
            "result": "Saving protects access, not purchasing power. To grow wealth, you must invest."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Spending is not wrong. The point is the trade-off with future wealth.",
              "Keep 4 to 6 months of expenses as savings first, then invest the rest."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "A savings account at 3% to 4% with inflation at 4% to 5% gives a negative real return. Saving protects access, not buying power."
            ]
          }
        ],
        "background": "Finance is the management of money, a scarce resource against unlimited wants. You need spending for survival, health, and a fulfilling life. Young earners can take more risk, and older investors move to FD-type assets. Your money reaches companies through two channels: banks (loans) and the stock market, often through mutual funds. In class, Rs 1 lakh in a fixed deposit at 7% split opinion between saving and investing. Both sides have a point, because the risk and the return are low."
      },
      {
        "id": "w02-live-wealth",
        "conceptIds": [
          "c.wealth-vs-income",
          "c.ex-jyoti-wealth",
          "c.simple-interest"
        ],
        "heading": "Wealth is what you own, income is what you earn",
        "takeaway": "Wealth is a stock at one point in time. Income is a flow over a period. Income adds to wealth and spending reduces it.",
        "builds": {
          "id": "c.saving-vs-investing",
          "text": "Moving money from savings to an investment does not change wealth. Only income and spending do."
        },
        "blocks": [
          {
            "type": "formula",
            "items": [
              {
                "label": "Wealth roll-forward",
                "latex": "W_t = W_{t-1} + \\text{income}_t - \\text{spending}_t"
              },
              {
                "label": "Simple interest",
                "latex": "I = P \\times r \\times t"
              }
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Wealth versus income is one of the most important points of the session. Wealth for \"the month of January\" is a wrong use of the word.",
              "Break the case into small chunks and put yourself in Jyoti's place. Understand it, do not memorise it.",
              "<b>Simple interest</b> pays the rate on the amount invested only, with no interest on interest. The 12% on Rs 2,16,000 is simple interest. Compounding comes later (week 7)."
            ]
          },
          {
            "type": "example",
            "title": "Jyoti's wealth on 31 December 2027",
            "given": "Salary Rs 1,00,000 a month from 1 January 2026. Living costs Rs 65,000 a month. Holidays and festivals Rs 1,50,000 a year. At each year end she invests 80% of that year's saving at 12% a year. Opening wealth zero.",
            "steps": [
              "Monthly saving = 1,00,000 - 65,000 = Rs 35,000.",
              "2026 saving = 35,000 × 12 - 1,50,000 = 4,20,000 - 1,50,000 = Rs 2,70,000.",
              "31 Dec 2026: invest 80% = Rs 2,16,000. Keep Rs 54,000 in the bank. Wealth stays Rs 2,70,000.",
              "2027 saving = Rs 2,70,000 again.",
              "2027 return = 2,16,000 × 0.12 × 1 = Rs 25,920 (simple interest).",
              "31 Dec 2027 wealth = 2,70,000 + 2,70,000 + 25,920 = Rs 5,65,920."
            ],
            "result": "Wealth = Rs 5,65,920: investment Rs 2,41,920 + bank Rs 54,000 + new saving Rs 2,70,000."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "Saving builds Rs 5,40,000 of Jyoti's wealth, the return adds only Rs 25,920",
            "caption": "The three parts of Jyoti's wealth of Rs 5,65,920 on 31 December 2027.",
            "conceptIds": [
              "c.ex-jyoti-wealth",
              "c.wealth-vs-income"
            ],
            "alt": "Bar chart. Saving in 2026 gives Rs 2.70 lakh, saving in 2027 gives Rs 2.70 lakh, and the 2027 return gives Rs 0.26 lakh. Saving is most of the wealth.",
            "params": {
              "categories": [
                "Saving 2026",
                "Saving 2027",
                "Return 2027"
              ],
              "values": [
                2.7,
                2.7,
                0.2592
              ],
              "highlight": "Return 2027",
              "role": "return",
              "format": "num",
              "digits": 2,
              "xLabel": "Part of Jyoti's wealth on 31 Dec 2027 (Rs lakh)"
            }
          },
          {
            "type": "mistakes",
            "items": [
              "The instructor once says \"2,40,000, 80% of that\". The correct base is Rs 2,70,000, so 80% is Rs 2,16,000. He also says 31 December 2024 once. The case date is 31 December 2027.",
              "Rs 5,40,000 forgets the return. Rs 1,50,000 is easy to miss because the case mentions it after the 80% rule."
            ]
          }
        ],
        "background": "The same stock and flow idea later links a company's balance sheet (stock) to its profit and loss statement (flow). Example: wealth is Rs 100 on 1 January. Income is Rs 30 and spending is Rs 15, so wealth on 31 January is Rs 115."
      }
    ]
  },
  "quick": {
    "keyIdeas": [
      "<b>Functions of money</b>: medium of exchange, unit of account, store of value. The <b>RBI</b> is the central bank of India. It issues currency and regulates banks.",
      "The <b>central bank objectives</b> are growth, stable prices, and jobs, and they conflict. <b>Monetary policy</b> uses open market operations, the discount rate (India: repo rate), and the reserve requirement.",
      "<b>Expansionary monetary policy</b> adds money and cuts rates. RBI repo went 5.15% to 4% in two cuts during COVID-19. <b>Contractionary monetary policy</b> cools inflation.",
      "<b>Explicit inflation targeting</b>: the RBI target is 4% with a 2% to 6% band. OMO and the discount rate change the <b>monetary base</b>. The reserve ratio changes the money multiplier.",
      "<b>Credit creation</b>: Rs 100 at a 10% reserve ratio becomes Rs 1,000 of deposits. <b>Financial stability</b> is a co-mandate. The lender of last resort lends to illiquid, solvent banks.",
      "A <b>commercial bank</b> borrows short, lends long, and earns the <b>interest spread</b>. It screens loans with the five Cs of credit and earns fees from off-balance sheet activities.",
      "An <b>investment bank</b> earns fees, not interest (commercial bank versus investment bank). In <b>underwriting</b> the bank owns the IPO pricing challenge, and IPO underpricing costs the issuer.",
      "<b>Money market securities</b> such as the Treasury bill mature within a year. <b>Merger versus acquisition</b>: one new firm, or a purchase. In the live class, wealth versus income is the key point."
    ],
    "formulas": [
      {
        "label": "Money supply measures (M1, M2, M3)",
        "latex": "\\begin{aligned} M1 &= \\text{currency} + \\text{demand deposits} \\\\ M2 &= M1 + \\text{savings} + \\text{small time deposits} \\end{aligned}"
      },
      {
        "label": "Quantity theory of money",
        "latex": "MS \\times VM = GDP = RO \\times PL"
      },
      {
        "label": "Money multiplier and monetary base",
        "latex": "\\begin{aligned} MM &= \\frac{1}{\\text{reserve ratio}} \\\\ MB &= \\text{currency} + \\text{reserves} \\end{aligned}"
      },
      {
        "label": "Bank balance sheet equation",
        "latex": "\\text{Assets} = \\text{Liabilities} + \\text{Capital}"
      },
      {
        "label": "Flotation cost",
        "latex": "\\begin{aligned} \\text{Flotation cost} = {} & \\text{direct costs} + \\text{spread} \\\\ & + \\text{underpricing} \\end{aligned}"
      },
      {
        "label": "Wealth roll-forward",
        "latex": "W_t = W_{t-1} + \\text{income}_t - \\text{spending}_t"
      }
    ],
    "traps": [
      "A higher reserve ratio gives a lower multiplier. Reserves act on the multiplier, not the base.",
      "This week's discount rate is the central bank lending rate, not the valuation discount rate of week 6.",
      "The lender of last resort helps illiquid banks, not insolvent ones. Unconditional rescues cause moral hazard.",
      "Investment banks face market risk. Commercial banks face credit and liquidity risk.",
      "Moving savings into an investment does not change wealth. Jyoti's 12% return is simple interest."
    ],
    "recall": [
      {
        "q": "Reserve ratio 20%, initial deposit Rs 100. Give the multiplier, total deposits, and new money.",
        "a": "MM = 1 / 0.20 = 5. Total deposits = Rs 500. New money = 500 - 100 = Rs 400."
      },
      {
        "q": "Trace an RBI repo rate cut to loans and to bond prices.",
        "a": "Reserves get cheaper, loan rates fall, and spending rises. Bond yields fall, so bond prices rise."
      },
      {
        "q": "Which three central bank actions expand the money supply?",
        "a": "A lower discount rate, open market purchases, and a lower reserve requirement."
      },
      {
        "q": "Firm commitment or best efforts: who bears the risk of unsold shares?",
        "a": "Firm commitment: the bank. Best efforts: the issuer."
      },
      {
        "q": "Jyoti saves Rs 2,70,000 a year and invests Rs 2,16,000 at 12% at the end of 2026. Wealth on 31 December 2027?",
        "a": "2,70,000 + 2,70,000 + 25,920 = Rs 5,65,920."
      }
    ]
  },
  "chains": [
    {
      "id": "w02-reserve-ratio-rises",
      "title": "If the central bank raises the reserve ratio",
      "topic": "Rates, money, and banks",
      "steps": [
        {
          "id": "c.reserve-requirement",
          "label": "Reserve ratio",
          "dir": "up"
        },
        {
          "id": "c.money-multiplier",
          "label": "Money multiplier \\(MM\\)",
          "dir": "down",
          "via": "MM = \\frac{1}{\\text{reserve ratio}}",
          "why": "Banks must keep more of each deposit, so they lend less of it."
        },
        {
          "id": "c.credit-creation",
          "label": "Total deposits from one deposit",
          "dir": "down",
          "via": "\\text{Total deposits} = \\text{initial deposit} \\times MM",
          "why": "Each lending round is smaller, so the rounds add up to less."
        },
        {
          "id": "c.credit-creation",
          "label": "New money created",
          "dir": "down",
          "via": "\\text{New money} = \\text{total deposits} - \\text{initial deposit}"
        },
        {
          "id": "c.contractionary-monetary-policy",
          "label": "Money supply",
          "dir": "down",
          "why": "A higher ratio is the restrictive setting for an overheating economy."
        }
      ],
      "holds": "The initial deposit and the monetary base stay the same. Banks hold no extra reserves.",
      "trap": "The reserve ratio does not change the monetary base. It works only through the multiplier.",
      "exam": {
        "kind": "numerical",
        "q": "The RBI raises the reserve ratio from 10% to 20%. A deposit of Rs 100 enters the system. Find the multiplier, the total deposits, and the new money before and after.",
        "a": "Before: MM = 1 / 0.10 = 10. Total deposits = 100 × 10 = Rs 1,000. New money = Rs 900. After: MM = 1 / 0.20 = 5. Total deposits = Rs 500. New money = Rs 400. Twice the ratio halves the deposits that Rs 100 can support."
      }
    },
    {
      "id": "w02-omo-purchase",
      "title": "If the central bank buys government securities",
      "topic": "Rates, money, and banks",
      "steps": [
        {
          "id": "c.open-market-operations",
          "label": "Open market purchases",
          "dir": "up"
        },
        {
          "id": "c.monetary-base",
          "label": "Monetary base \\(MB\\)",
          "dir": "up",
          "via": "MB = \\text{currency in circulation} + \\text{reserves}",
          "why": "The central bank pays with new reserves. Every rupee that it injects shows up in the base at once."
        },
        {
          "id": "c.credit-creation",
          "label": "Total deposits",
          "dir": "up",
          "via": "\\text{Maximum new deposits} = \\Delta MB \\times MM",
          "why": "The purchase adds reserves to the base. Banks lend those reserves, and the loans come back as deposits."
        },
        {
          "id": "c.monetarist-vs-keynesian",
          "label": "Interest rates",
          "dir": "down",
          "why": "In the Keynesian view, more money first lowers interest rates. Lower rates raise investment and consumption."
        },
        {
          "id": "c.price-yield-relationship",
          "label": "Prices of existing bonds",
          "dir": "up",
          "why": "Week 7: bond prices and rates move in opposite directions."
        }
      ],
      "holds": "The reserve ratio, and thus the multiplier, stays the same.",
      "trap": "Open market operations change the base. The reserve ratio changes the multiplier. Do not mix up the two routes.",
      "exam": {
        "kind": "numerical",
        "q": "The RBI buys Rs 100 crore of government securities from banks. The reserve ratio is 10%. What is the largest possible rise in total deposits? What is it if the ratio is 20%?",
        "a": "The base rises by Rs 100 crore of new reserves. At 10%: MM = 10, so deposits can rise by up to 100 × 10 = Rs 1,000 crore. At 20%: MM = 5, so they can rise by up to Rs 500 crore. Leakage, such as extra reserves that banks keep, makes the real rise smaller."
      }
    },
    {
      "id": "w02-repo-cut",
      "title": "If the RBI cuts the repo rate",
      "topic": "Rates, money, and banks",
      "steps": [
        {
          "id": "c.repo-rate",
          "label": "Repo rate",
          "dir": "down"
        },
        {
          "id": "c.expansionary-monetary-policy",
          "label": "Bank lending rates",
          "dir": "down",
          "why": "Banks borrow reserves more cheaply, so they lend at lower rates."
        },
        {
          "id": "c.expansionary-monetary-policy",
          "label": "Borrowing and spending",
          "dir": "up",
          "why": "Firms and households borrow more for investment and consumption."
        },
        {
          "id": "c.central-bank-objectives",
          "label": "Growth and jobs",
          "dir": "up",
          "why": "More spending supports output and employment."
        },
        {
          "id": "c.inflation",
          "label": "Inflation pressure",
          "dir": "up",
          "why": "Week 1: inflation cuts purchasing power. Too much stimulus fuels it, and the central bank must then press the brake."
        }
      ],
      "holds": "The reserve ratio and government spending stay the same.",
      "trap": "Expansionary policy is not always good. The three objectives conflict: more growth can bring more inflation.",
      "exam": {
        "kind": "numerical",
        "q": "The RBI cut the repo rate from 5.15% to 4.40% on 27 March 2020, and to 4.00% on 22 May 2020. Find each cut and the total in basis points. State the effect on bank loan rates and on spending.",
        "a": "Cut 1: 5.15% - 4.40% = 0.75 points = 75 basis points. Cut 2: 4.40% - 4.00% = 40 basis points. Total = 115 basis points. Banks borrow reserves more cheaply and cut their loan rates. Firms and households borrow and spend more, which supports growth and jobs."
      }
    },
    {
      "id": "w02-money-supply-rises",
      "title": "If the money supply rises when output is near capacity",
      "topic": "Rates, money, and banks",
      "steps": [
        {
          "id": "c.quantity-theory-of-money",
          "label": "Money supply \\(MS\\)",
          "dir": "up"
        },
        {
          "id": "c.quantity-theory-of-money",
          "label": "Nominal GDP",
          "dir": "up",
          "via": "GDP = MS \\times VM",
          "why": "With velocity fixed, more money means more total spending."
        },
        {
          "id": "c.quantity-theory-of-money",
          "label": "Price level \\(PL\\)",
          "dir": "up",
          "via": "PL = \\frac{MS \\times VM}{RO}",
          "why": "Real output cannot grow, so the extra spending goes into prices."
        },
        {
          "id": "c.real-return",
          "label": "Real return on a fixed-rate deposit",
          "dir": "down",
          "via": "r_{\\text{real}} \\approx r_{\\text{after tax}} - \\pi",
          "why": "Week 1: higher inflation eats the purchasing power of a fixed return."
        },
        {
          "id": "c.inflation-targeting",
          "label": "Pressure on the RBI to act",
          "dir": "up",
          "why": "If inflation stays outside the 2% to 6% band, the RBI must explain the miss and act."
        }
      ],
      "holds": "Velocity \\(VM\\) and real output \\(RO\\) stay the same.",
      "trap": "The direct jump in prices is the monetarist view near capacity. Keynesians send the effect through interest rates first.",
      "exam": {
        "kind": "numerical",
        "q": "Illustrative levels: MS = Rs 200, VM = 5, and RO = 100 units. The money supply rises to Rs 250. Find the new price level. What is it if real output can grow to 110 units?",
        "a": "Old PL = 200 × 5 / 100 = Rs 10. New GDP = 250 × 5 = Rs 1,250. With RO fixed: PL = 1,250 / 100 = Rs 12.50, a rise of 25%, equal to the rise in money. With RO = 110: PL = 1,250 / 110 = Rs 11.36, a rise of about 13.6%. Output growth absorbs part of the extra money."
      }
    },
    {
      "id": "w02-rates-rise-bank",
      "title": "If the repo rate rises for a bank that borrows short and lends long",
      "topic": "Rates, money, and banks",
      "steps": [
        {
          "id": "c.repo-rate",
          "label": "Repo rate",
          "dir": "up"
        },
        {
          "id": "c.interest-spread",
          "label": "Rate paid on deposits",
          "dir": "up",
          "why": "Deposits are short. They renew within weeks at the new rate."
        },
        {
          "id": "c.maturity-mismatch",
          "label": "Rate earned on fixed-rate loans",
          "dir": "same",
          "why": "The bank borrows short and lends long, so these loans keep the old rate until they mature."
        },
        {
          "id": "c.interest-spread",
          "label": "Net interest income",
          "dir": "down",
          "via": "NII = \\text{loans} \\times r_L - \\text{deposits} \\times r_D"
        },
        {
          "id": "c.svb-collapse",
          "label": "Value of the long bonds that the bank holds",
          "dir": "down",
          "why": "Week 8: long assets lose value when rates rise. Silicon Valley Bank failed this way."
        }
      ],
      "holds": "The amounts of deposits, reserves, and loans stay the same.",
      "trap": "The same act, borrowing short to lend long, creates the profit and the risk. Banks use hedges to protect the margin.",
      "exam": {
        "kind": "numerical",
        "q": "Illustrative balance sheet: deposits of Rs 100 crore at 6%, reserves of Rs 10 crore, and fixed-rate loans of Rs 90 crore at 10%. The deposit rate rises to 7%. Find the net interest income and the margin before and after.",
        "a": "Before: 90 × 10% - 100 × 6% = 9 - 6 = Rs 3 crore. Margin = 3 / 90 = 3.33%. After: 9 - 7 = Rs 2 crore. Margin = 2 / 90 = 2.22%. Net interest income falls by one third. The rate spread falls from 4 points to 3 points."
      }
    },
    {
      "id": "w02-ipo-priced-lower",
      "title": "If the IPO offer price is set lower",
      "topic": "Markets and trading",
      "steps": [
        {
          "id": "c.ipo-pricing",
          "label": "Offer price",
          "dir": "down"
        },
        {
          "id": "c.subscription-outcomes",
          "label": "Demand from investors",
          "dir": "up",
          "why": "A low price makes the issue oversubscribed, so the bank has no unsold shares."
        },
        {
          "id": "c.ipo-underpricing",
          "label": "Underpricing",
          "dir": "up",
          "via": "\\text{Underpricing} = (P_{\\text{day one}} - P_{\\text{offer}}) \\times \\text{shares sold}"
        },
        {
          "id": "c.flotation-cost",
          "label": "Flotation cost",
          "dir": "up",
          "via": "\\text{Flotation cost} = \\text{direct} + \\text{spread} + \\text{underpricing}"
        },
        {
          "id": "c.ipo",
          "label": "Cash to the issuer",
          "dir": "down",
          "why": "The firm sells the same shares for less money."
        }
      ],
      "holds": "The day-one price, the number of shares, the underwriting spread, and the direct costs stay the same.",
      "trap": "Underpricing is a cost to the issuer, not to the IPO investor. The investor gains the day-one jump.",
      "exam": {
        "kind": "numerical",
        "q": "Illustrative issue: 1 crore shares. The bank pays the issuer Rs 3 a share below the offer price. Direct costs are Rs 2 crore. The day-one price is Rs 120. The offer price falls from Rs 100 to Rs 90. Find the flotation cost and the cash to the issuer in each case.",
        "a": "At Rs 100: underpricing = (120 - 100) × 1 crore = Rs 20 crore. Flotation cost = 2 + 3 + 20 = Rs 25 crore. Cash = 97 - 2 = Rs 95 crore. At Rs 90: underpricing = Rs 30 crore. Flotation cost = 2 + 3 + 30 = Rs 35 crore. Cash = 87 - 2 = Rs 85 crore. The lower price costs the issuer Rs 10 crore."
      }
    },
    {
      "id": "w02-lbo-value-falls",
      "title": "If the value of a firm bought in an LBO falls",
      "topic": "Markets and trading",
      "steps": [
        {
          "id": "c.leveraged-buyout",
          "label": "Firm value \\(V\\)",
          "dir": "down"
        },
        {
          "id": "c.junk-bond",
          "label": "Junk debt owed \\(D\\)",
          "dir": "same",
          "why": "The debt is a fixed claim. It does not fall with firm value."
        },
        {
          "id": "c.leveraged-buyout",
          "label": "Equity value \\(E\\)",
          "dir": "down",
          "via": "E = V - D",
          "why": "Each rupee of lost value comes out of the thin equity slice."
        },
        {
          "id": "c.leveraged-buyout",
          "label": "Percentage loss on equity",
          "dir": "up",
          "via": "\\frac{\\Delta E}{E} = \\frac{\\Delta V}{E}",
          "why": "While value stays above the debt, equity is only 10% of value, so a 1% fall in value is a 10% fall in equity. Past that point the equity is wiped out."
        },
        {
          "id": "c.default-risk",
          "label": "Default risk on the junk bonds",
          "dir": "up",
          "why": "Week 7: when value nears the debt, the promised payments may not arrive."
        }
      ],
      "holds": "Interest is ignored. The debt stays at Rs 90 crore.",
      "trap": "Debt magnifies both ways. The leverage that gives a 200% gain in a boom wipes out the equity in a bust.",
      "exam": {
        "kind": "numerical",
        "q": "Illustrative case, interest ignored: a buyer pays Rs 100 crore, with Rs 10 crore of equity and Rs 90 crore of junk debt. Firm value rises 20%. In a second case it falls 20%. Find the equity result in each case.",
        "a": "Rise: V = Rs 120 crore. E = 120 - 90 = Rs 30 crore. Gain = (30 - 10) / 10 = 200%, ten times the 20% move. Fall: V = Rs 80 crore. 80 - 90 is below zero, so the equity is wiped out. The loss is 100% of the equity, not 200%. The ten-times rule holds only while firm value stays above the debt."
      }
    }
  ]
};
