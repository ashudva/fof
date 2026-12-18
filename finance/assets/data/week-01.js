// Week 1 notes, schema v2. Source: _work/v2-spec/week-01.mjs. Built by scripts/finance-v2-convert.mjs from _work/v1/week-01.js. Edit the spec, not this file.
window.FIN_NOTES = window.FIN_NOTES || { weeks: {} };
window.FIN_NOTES.weeks["week-01"] = {
  "week": 1,
  "title": "Understanding Financial Markets",
  "module": "Markets and institutions",
  "overview": "How does money get from the people who save it to the people who use it? This week maps the financial system: its layers, its markets, its investors, and the intermediaries between them. It ends with price discovery, the process that tells capital where to go.",
  "bigIdeas": [
    {
      "text": "Finance is one connected system. Savers, institutions, markets, and firms depend on each other, so a change in one part, such as an RBI rate cut, moves all the others.",
      "sections": [
        "w01-environment",
        "w01-system-layers",
        "w01-financial-system",
        "w01-two-pillars"
      ]
    },
    {
      "text": "Money moves from savers to borrowers by two routes: directly through markets or indirectly through intermediaries. Intermediaries carry most of it because they cut cost and handle information gaps.",
      "sections": [
        "w01-flow-of-funds",
        "w01-intermediaries",
        "w01-asymmetric-info",
        "w01-primary-secondary"
      ]
    },
    {
      "text": "Prices come from the trades of many informed buyers and sellers. They steer capital to the best uses, and secondary market prices set the price of new issues.",
      "sections": [
        "w01-market-efficiency",
        "w01-price-discovery",
        "w01-pricing-link"
      ]
    },
    {
      "text": "Every return has a price in risk and a cost in time and inflation. Compare each return with the risk taken, the time held, and the inflation rate.",
      "sections": [
        "w01-six-principles",
        "w01-risk-reward",
        "w01-real-return"
      ]
    }
  ],
  "storyline": [
    {
      "section": "w01-finance",
      "text": "Everyone spends, saves, or invests. Those choices happen inside a larger setting, so the next section maps it."
    },
    {
      "section": "w01-environment",
      "text": "The financial environment has six parts that depend on each other. The layers of the financial system show which part rests on which."
    },
    {
      "section": "w01-system-layers",
      "text": "A decision at the policy layer flows down to investments. Every choice in the system rests on six principles, so we look at those next."
    },
    {
      "section": "w01-six-principles",
      "text": "Six principles guide every decision: time value of money, risk and return, diversification, efficient prices, and aligned incentives. They play out in markets, so we sort the markets next."
    },
    {
      "section": "w01-primary-secondary",
      "text": "Markets differ by maturity, by who gets the cash, and by who trades. Money must still travel from savers to borrowers, so we follow the flow of funds."
    },
    {
      "section": "w01-flow-of-funds",
      "text": "The flow goes directly through markets or indirectly through intermediaries. Intermediaries must solve cost, risk, and information problems."
    },
    {
      "section": "w01-asymmetric-info",
      "text": "Screening and monitoring answer the information problem. Markets then need a way to set prices."
    },
    {
      "section": "w01-price-discovery",
      "text": "Bids and asks meet at a price, and secondary prices guide new issues. Prices matter only in real terms, so every return must beat inflation (real return)."
    }
  ],
  "detailed": {
    "sections": [
      {
        "id": "w01-finance",
        "conceptIds": [
          "c.finance",
          "c.three-financial-decisions",
          "c.importance-of-finance"
        ],
        "heading": "Finance is how you get, spend, and manage money",
        "takeaway": "Finance is the management of money. Everyone makes three decisions with it: spend, save, or invest.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "<b>Finance</b> is the study of how individuals, institutions, governments, and businesses get, spend, and manage money and other financial assets (Melicher and Norton)."
          },
          {
            "type": "list",
            "label": "Three core financial decisions",
            "ordered": true,
            "hook": "Spend, save, invest.",
            "items": [
              "<b>Spend:</b> use money today.",
              "<b>Save:</b> set money aside for later.",
              "<b>Invest:</b> put saved money into assets that grow or pay a return."
            ]
          },
          {
            "type": "example",
            "title": "Your Rs 45,000 salary arrives",
            "given": "Salary of Rs 45,000 on the first of the month.",
            "steps": [
              "Pay the rent. This is a spending decision.",
              "Put some money aside for your parents. This is a saving decision.",
              "Start the systematic investment plan (SIP) that you planned in January. This is an investing decision."
            ],
            "result": "You make all three decisions in 30 seconds, often without a name for them. That name is finance."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Most finance answers begin with \"it depends\". Context decides the correct choice."
            ]
          }
        ],
        "background": "Poor financial decisions can destroy a business even when its product is strong. Individuals build future security with today's choices. A new factory, new staff, or a new market needs capital that a firm must raise and allocate. When funds flow to those who need them, firms invest, jobs appear, and living standards rise. The instructor does not define finance at the start. He wants you to define it at the end of the course."
      },
      {
        "id": "w01-environment",
        "conceptIds": [
          "c.financial-environment"
        ],
        "heading": "The financial environment has six linked parts",
        "takeaway": "The financial environment has six parts that depend on each other. A change in one part moves all the others.",
        "blocks": [
          {
            "type": "list",
            "label": "The six parts",
            "hook": "System, institutions, markets, businesses, individuals, global.",
            "items": [
              "<b>Financial system:</b> the rules and infrastructure that move funds. In India, this includes the Reserve Bank of India (RBI), the central bank, and financial laws.",
              "<b>Financial institutions:</b> banks, non-banking finance companies, and insurers. They connect savers with borrowers.",
              "<b>Financial markets:</b> venues where instruments trade, such as the National Stock Exchange (NSE) and the bond market.",
              "<b>Businesses, individuals, and global interactions</b> make up the last three. A foreign institutional investor who buys on the NSE is a global interaction."
            ]
          },
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "One RBI rate decision moves every part of the environment",
            "caption": "The transcript example: when the RBI raises interest rates, individuals, businesses, and markets all react.",
            "conceptIds": [
              "c.financial-environment",
              "c.central-bank"
            ],
            "alt": "A flow diagram. An RBI rate rise makes borrowing cost more for individuals and makes businesses invest less. Market prices respond to both.",
            "code": "flowchart TD\n  R[\"RBI raises rates\"] --> I[\"Individuals:<br>borrowing<br>costs more\"]\n  R --> B[\"Businesses<br>invest less\"]\n  I --> M[\"Markets: prices respond\"]\n  B --> M\n  class R ret\n  class I,B,M ctx"
          }
        ]
      },
      {
        "id": "w01-nested-model",
        "conceptIds": [
          "c.nested-model-financial-environment"
        ],
        "heading": "The nested model shows which layer depends on which",
        "takeaway": "Draw the environment as four nested layers: environment, institutions, markets, and investments at the core. Each layer depends on the one outside it.",
        "blocks": [
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "Financial investments sit at the core of four nested layers",
            "caption": "The nested model, from the outer layer to the core.",
            "conceptIds": [
              "c.nested-model-financial-environment"
            ],
            "alt": "A chain of four layers from the outside in: the financial environment, financial institutions, financial markets, and financial investments at the core.",
            "code": "flowchart TD\n  EN[\"Financial environment\"] --> FI[\"Financial institutions\"]\n  FI --> FM[\"Financial markets\"]\n  FM --> INV[\"Financial investments: the core\"]\n  class INV ret\n  class EN,FI,FM ctx"
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Investments need markets, markets need stable institutions, and all need a sound environment."
          },
          {
            "type": "mistakes",
            "items": [
              "The six parts and the four layers are two different views. The six parts list what exists. The nested model shows which part depends on which."
            ]
          }
        ]
      },
      {
        "id": "w01-areas",
        "conceptIds": [
          "c.areas-of-finance",
          "c.financial-market",
          "c.nbfc",
          "c.finance-vs-economics",
          "c.entrepreneurial-finance",
          "c.personal-finance"
        ],
        "heading": "Economics sets the price, finance supplies the money to pay it",
        "takeaway": "Economics sets prices through demand and supply. Finance provides the funds that let someone pay them.",
        "blocks": [
          {
            "type": "example",
            "title": "Priya's flat: price is not enough",
            "given": "Flat price Rs 60 lakh. Priya has Rs 6 lakh.",
            "steps": [
              "Gap = Rs 60 lakh - Rs 6 lakh = Rs 54 lakh.",
              "Demand and supply set the Rs 60 lakh price. That is the economics part.",
              "Somewhere, other people hold Rs 54 lakh that sits idle.",
              "A bank collects their deposits and lends Rs 54 lakh to Priya at an agreed rate. That is the finance part."
            ],
            "result": "The financial system gives Priya the ability to pay the price. It connects her to savers that she never meets."
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Finance has two functional areas. Financial institutions move funds from savers to borrowers. A <b>financial market</b> is a physical or electronic venue where financial instruments trade. Institutions include banks and <b>non-banking finance companies (NBFCs)</b>. An NBFC lends and invests without a full banking licence."
          },
          {
            "type": "compare",
            "label": "Three facets of finance",
            "headers": [
              "Facet",
              "What it covers",
              "Example"
            ],
            "rows": [
              [
                "Markets and institutions",
                "Banks, NBFCs, exchanges, regulators",
                "NSE, HDFC Bank"
              ],
              [
                "Investments",
                "What assets to buy, value, and hold",
                "A mutual fund"
              ],
              [
                "Financial management",
                "How a firm raises and uses capital",
                "Chief financial officer"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Two special areas",
            "items": [
              "<b>Entrepreneurial finance:</b> how firms of every size meet their financing needs. It uses <b>patient capital</b> (waits years, backs innovation) and quick short-term funding (pays suppliers, bridges cash gaps).",
              "<b>Personal finance:</b> how individuals manage savings, investments, and spending across life stages. Education comes first, then housing, then health."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The lesson summary names personal, corporate, and public finance. The module summary video says personal, corporate, and investment finance. Know the transcript facets first.",
              "Finance is not economics. Economics finds the equilibrium price. Finance asks if somebody can pay it, and from which source of funds.",
              "The three facets overlap. A company that raises funds on the NSE uses markets and institutions, makes an investment decision, and manages its financial structure at once."
            ]
          }
        ],
        "background": "The textbook draws the three facets as an overlapping Venn diagram. Individuals usually reach markets through institutions: you buy NSE shares through a broker, not directly. Products follow life stages: housing loans and consumer loans (HDFC Bank), health insurance, and credit cards for short-term funds. Economics allocates resources (land, labour, capital) through demand and supply. Finance allocates the funds that pay for them. Week 4 returns to the NSE as an exchange. Week 2 covers banks and investment banks."
      },
      {
        "id": "w01-decisions",
        "conceptIds": [
          "c.importance-of-financial-decision-making",
          "c.personal-financial-decisions",
          "c.business-finance-decisions",
          "c.factors-influencing-financial-decisions"
        ],
        "heading": "Every financial decision trades cost against benefit",
        "takeaway": "Financial decisions weigh cost against benefit, risk against return, and short-term needs against long-term goals.",
        "blocks": [
          {
            "type": "compare",
            "label": "Personal and business decisions",
            "headers": [
              "Personal financial decisions",
              "Business finance decisions"
            ],
            "rows": [
              [
                "Manage income and savings: spend, save, emergency fund",
                "Finance operations: equity, debt, or retained earnings"
              ],
              [
                "Plan long-term goals: home, education, retirement",
                "Choose investments: projects, assets, acquisitions"
              ],
              [
                "Invest by life stage and risk appetite: FD, mutual funds, equity share",
                "Manage costs and profit"
              ],
              [
                "",
                "Evaluate risk: market, credit, and operational risk"
              ]
            ]
          },
          {
            "type": "list",
            "label": "What shapes a decision",
            "items": [
              "<b>Personal decisions:</b> interest rates, inflation, economic conditions (growth or recession), government policy (tax, subsidies), and market expectations.",
              "<b>Investment decisions:</b> the trade-off between risk and return, market conditions, and the usual goal of wealth maximisation (raising the value that owners hold)."
            ]
          },
          {
            "type": "list",
            "label": "Why good decisions matter",
            "items": [
              "Two people with the same income can be far apart in their 50s because of choices in their 30s.",
              "Managers must judge if a project creates value or if a firm carries too much debt.",
              "Citizens who understand inflation data, rate announcements, and budgets can hold institutions accountable."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Each way to finance a business, such as borrowing or selling shares, has a different effect on cost, control, and risk. No source is free."
            ]
          }
        ]
      },
      {
        "id": "w01-system-layers",
        "conceptIds": [
          "c.financial-system-layers",
          "c.policymakers"
        ],
        "heading": "One decision at the top flows down through every layer",
        "takeaway": "Five layers run from policymakers at the top to investments at the base. A decision at the top flows down through every layer.",
        "blocks": [
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "Each layer of the financial system rests on the layer above it",
            "caption": "The five layers from the Decision Making in Finance lesson, top to bottom.",
            "conceptIds": [
              "c.financial-system-layers",
              "c.policymakers"
            ],
            "alt": "A vertical chain of five layers: policymakers, monetary system, financial institutions, financial markets, and financial investments at the base.",
            "code": "flowchart TD\n  P[\"Policymakers: laws and policy\"] --> MS[\"Monetary system: central bank, banks\"]\n  MS --> FI[\"Financial institutions\"]\n  FI --> FM[\"Financial markets\"]\n  FM --> INV[\"Financial investments\"]\n  class P ret\n  class MS,FI,FM,INV ctx"
          },
          {
            "type": "list",
            "label": "The five layers",
            "ordered": true,
            "items": [
              "<b>Policymakers</b> pass laws and set fiscal and monetary policy.",
              "<b>Monetary system:</b> the central bank and commercial banks. It creates and transfers money, controls liquidity, and manages interest rates, such as the repo rate (the RBI rate for short bank loans).",
              "<b>Financial institutions:</b> depository institutions, contractual savings organisations, securities firms, and finance companies.",
              "<b>Financial markets:</b> debt, equity, derivatives, and foreign exchange.",
              "<b>Financial investments:</b> the assets that investors hold."
            ]
          },
          {
            "type": "list",
            "label": "Five goals of policymakers",
            "items": [
              "A balanced budget, lower taxes, free trade, low inflation, and full employment."
            ]
          },
          {
            "type": "example",
            "title": "The March 2020 repo rate cut",
            "given": "The RBI cuts the repo rate by 75 basis points (5.15% to 4.40%) at the start of the COVID-19 lockdown. This is the first of two cuts.",
            "steps": [
              "Policy layer: the RBI decides the cut.",
              "Monetary system: within 48 hours, banks start to cut lending rates.",
              "Within weeks, borrowing costs fall for crores of people.",
              "Families can afford their home loan equated monthly instalments (EMIs)."
            ],
            "result": "One decision at the top flows down through every layer. A second cut of 40 basis points on 22 May 2020 took the rate from 4.40% to 4.00%."
          },
          {
            "type": "mistakes",
            "items": [
              "The video dates the story 22 March 2020. India announced the national lockdown on 24 March, and the RBI cut the repo rate by 75 basis points on 27 March 2020.",
              "The lesson first puts institutions and markets \"on each side\" of the monetary system. The summary lists them as layers in the order above. Use the summary order."
            ]
          }
        ],
        "background": "In the US example, the policymakers are the President, Congress, the Treasury, and the Federal Reserve Board. Policymakers move interest rates, taxes, inflation, and employment. Each layer depends on the layer above it. Investments work because markets operate. Markets operate because institutions are stable. Institutions need a reliable monetary system inside the policy framework. Week 2 explains the central bank, the repo rate, and monetary policy in full."
      },
      {
        "id": "w01-financial-system",
        "conceptIds": [
          "c.financial-system",
          "c.institutional-hierarchy"
        ],
        "heading": "The financial system is a network, not one bank",
        "takeaway": "The financial system moves savings into investment through intermediaries, markets, instruments, policymakers, and regulations. Each part has its own function.",
        "blocks": [
          {
            "type": "list",
            "label": "Institutional hierarchy, top to base",
            "ordered": true,
            "items": [
              "<b>Central bank:</b> monetary policy and financial stability.",
              "<b>Payment systems and depository banks:</b> hold deposits and process everyday payments.",
              "<b>NBFCs:</b> lending and investment without a full banking licence.",
              "<b>Investment banks:</b> help companies raise capital and structure deals.",
              "<b>Brokerages:</b> execute trades for clients."
            ]
          },
          {
            "type": "compare",
            "label": "Three components, two functions each",
            "headers": [
              "Component",
              "Function 1",
              "Function 2"
            ],
            "rows": [
              [
                "Monetary system",
                "Creates money",
                "Transfers money"
              ],
              [
                "Financial institutions",
                "Accumulate savings",
                "Lend or invest them"
              ],
              [
                "Financial markets",
                "Market financial assets",
                "Transfer them between investors"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Three components with two functions each make six functions in all. A bank that takes your deposit and lends it to a business does both institution functions at once."
            ]
          }
        ],
        "background": "No single bank or market can move capital alone. The system is a network, and each part has its own function."
      },
      {
        "id": "w01-six-principles",
        "conceptIds": [
          "c.six-principles-of-finance",
          "c.time-value-of-money",
          "c.future-value",
          "c.compounding"
        ],
        "heading": "Six principles sit under every financial decision",
        "takeaway": "Six principles apply to every financial decision. The first says that money today is worth more than the same money later.",
        "blocks": [
          {
            "type": "compare",
            "label": "The six principles. Later sections explain 2 to 6. The transcript and the lesson summary differ at 5 and 6.",
            "headers": [
              "#",
              "Transcript",
              "Lesson summary"
            ],
            "rows": [
              [
                "1",
                "Time value of money",
                "Time value of money"
              ],
              [
                "2",
                "Risk versus reward",
                "Risk-return trade-off"
              ],
              [
                "3",
                "Diversification",
                "Diversification"
              ],
              [
                "4",
                "Efficiency of financial markets",
                "Market efficiency"
              ],
              [
                "5",
                "Principal-agent problem",
                "Cash flows"
              ],
              [
                "6",
                "Trust and ethics",
                "Incentives and behaviour"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Time value of money",
            "items": [
              "<b>Time value of money (TVM):</b> money today is worth more than the same amount later, because it can earn a return. Inflation (rising prices) and opportunity cost (what you give up by not using the money elsewhere) are the two reasons.",
              "<b>Future value (FV)</b> moves a present sum forward at rate r for t periods.",
              "<b>Compounding</b> means returns earn more returns. Capital creates capital, but it needs time."
            ]
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "Future value",
                "latex": "FV = PV \\times (1 + r)^{t}",
                "where": [
                  "\\(PV\\): present value",
                  "\\(r\\): interest rate for each period",
                  "\\(t\\): number of periods"
                ]
              }
            ]
          },
          {
            "type": "example",
            "title": "$1,000 at 6% for one year",
            "given": "PV = $1,000, r = 6%, t = 1.",
            "steps": [
              "FV = 1,000 × (1 + 0.06)¹.",
              "FV = 1,000 × 1.06."
            ],
            "result": "FV = $1,060. Rs 1,00,000 today beats Rs 1,00,000 in one year for the same reason."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Invest early. The magic of compounding needs time and patience."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The lesson summary replaces principles 5 and 6 with cash flows and incentives and behaviour. The transcript and the module summary use the list in the table."
            ]
          }
        ],
        "background": "The same few ideas sit under a savings account and a billion-dollar merger. Week 7 owns time value of money, present value, and compounding, and uses them to price bonds."
      },
      {
        "id": "w01-risk-reward",
        "conceptIds": [
          "c.risk-return-tradeoff",
          "c.diversification"
        ],
        "heading": "Risk and return go hand in hand, and spreading money cuts risk",
        "takeaway": "A rational investor takes more risk only for more expected return. Spreading money across assets cuts risk without a matching cut in return.",
        "blocks": [
          {
            "type": "list",
            "label": "Three ideas",
            "items": [
              "<b>Risk</b> is uncertainty about the outcome of a decision.",
              "<b>Risk-return trade-off:</b> more risk needs a higher expected return.",
              "<b>Diversification</b> spreads money across many assets so that extreme outcomes smooth out."
            ]
          },
          {
            "type": "visual",
            "widget": "line",
            "title": "The business investment can return $0 to $2,400, the government security only $950 to $1,100",
            "caption": "Worst and best outcomes of the two investments in the Six Principles lesson, on one dollar axis.",
            "conceptIds": [
              "c.risk-return-tradeoff"
            ],
            "alt": "Line chart. The business investment runs from $0 in the worst case to $2,400 in the best case. The government security runs only from $950 to $1,100.",
            "params": {
              "x": [
                "Worst case",
                "Best case"
              ],
              "series": [
                {
                  "label": "Business investment",
                  "values": [
                    0,
                    2400
                  ],
                  "role": "risk"
                },
                {
                  "label": "Government security",
                  "values": [
                    950,
                    1100
                  ],
                  "role": "context"
                }
              ],
              "xLabel": "Case",
              "yLabel": "Outcome ($)",
              "yFormat": "num",
              "digits": 0,
              "points": true,
              "emphasis": 0
            }
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Different assets rarely do badly at the same time. In the transcript's four-scenario table, diversification gives a 50% chance of a moderate $1,200 return."
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "The course asks one question: how do you split Rs 100 between equity, bonds, fixed deposits (FDs), and savings?"
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Compare the range of outcomes, not only the best case. One concentrated investment gives a good or bad result with little middle ground. Two assets move the likely outcome to the middle."
            ]
          }
        ],
        "background": "Week 5 owns risk, return, and diversification and measures them with numbers."
      },
      {
        "id": "w01-market-efficiency",
        "conceptIds": [
          "c.market-efficiency"
        ],
        "heading": "In an efficient market, prices already reflect public information",
        "takeaway": "In an efficient market, prices reflect all available public information. Thus it is hard to beat the market again and again.",
        "blocks": [
          {
            "type": "list",
            "label": "Why it holds",
            "items": [
              "Many informed professionals hunt for mispriced securities.",
              "They trade at once, and their trades correct the price.",
              "Any edge from new information lasts a short time.",
              "Thus it is hard to beat the market again and again for a given level of risk."
            ]
          },
          {
            "type": "list",
            "label": "Three benefits",
            "items": [
              "Fair prices.",
              "High liquidity: you can buy and sell fast.",
              "Better allocation of resources."
            ]
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "Same companies, new information: the Sensex almost doubled in ten months",
            "caption": "Sensex close on 23 March 2020 and the first cross of 50,000 on 21 January 2021, from the Price Discovery lesson.",
            "conceptIds": [
              "c.market-efficiency",
              "c.price-discovery"
            ],
            "alt": "Bar chart. The Sensex was 25,981 on 23 March 2020 and 50,000 on 21 January 2021, a rise of about 92%.",
            "params": {
              "categories": [
                "23 Mar 2020",
                "21 Jan 2021"
              ],
              "values": [
                25981,
                50000
              ],
              "role": "market",
              "highlight": "21 Jan 2021",
              "format": "num",
              "digits": 0,
              "xLabel": "Sensex level (index points)"
            }
          },
          {
            "type": "mistakes",
            "items": [
              "The video dates the 25,981 low to 3 March 2020. The Sensex closed at 25,981 on 23 March 2020.",
              "Rise = (50,000 - 25,981) / 25,981 = 92%. The factories and workers did not change. Information and expectations did."
            ]
          }
        ],
        "background": "Week 4 splits efficiency into weak, semi-strong, and strong forms."
      },
      {
        "id": "w01-agency-ethics",
        "conceptIds": [
          "c.principal-agent-problem",
          "c.trust-and-ethics"
        ],
        "heading": "Managers can chase their own goals, so incentives must tie them to owners",
        "takeaway": "Shareholders own the firm and managers run it. Managers can serve themselves, so firms tie pay to owner gains and protect trust.",
        "blocks": [
          {
            "type": "list",
            "label": "The problem and the fix",
            "items": [
              "<b>Principal-agent problem:</b> shareholders (principals) want the highest return. Managers (agents) can chase higher pay, more power, or lower personal risk.",
              "Fix: link pay to results with performance pay, stock options, bonuses, and ownership stakes. A manager who owns shares gains with shareholders."
            ]
          },
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "Managers chase their own goals until incentives tie them to shareholders",
            "caption": "The fifth principle of finance: the conflict, then the incentive fix.",
            "conceptIds": [
              "c.principal-agent-problem"
            ],
            "alt": "Shareholders hire managers. Managers can chase pay, power, or low personal risk, and firm value falls. Performance pay and ownership align managers with shareholders.",
            "code": "flowchart TD\n  SH[\"Shareholders hire managers\"] --> MG[\"Managers chase pay, power, low risk\"]\n  MG --> C[\"Firm value falls\"]\n  C -->|\"fix\"| F[\"Incentive pay and ownership\"]\n  F --> A[\"Managers act for shareholders\"]\n  class C risk\n  class SH,MG,F,A ctx"
          },
          {
            "type": "list",
            "label": "Trust and ethics",
            "items": [
              "Customers, employees, investors, and society must see a firm as honest, fair, and legal.",
              "Fraud or misrepresentation ends trust. Then reputation goes, legal action follows, and the firm can collapse.",
              "Governance and regulation bring ethics into the system."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The principals are the owners (shareholders), not the managers. The agent acts on behalf of the principal."
            ]
          }
        ],
        "background": "When agents act for themselves, firm value falls. Firms also owe safe products, fair working conditions, and legal conduct. Reputation is one of their most valuable assets."
      },
      {
        "id": "w01-debt-equity",
        "conceptIds": [
          "c.debt-vs-equity"
        ],
        "heading": "Debt is a promise to repay, equity is a share of ownership",
        "takeaway": "Debt must be repaid whatever the results, and it is paid first. Equity shares profits and growth but has no guaranteed payment.",
        "blocks": [
          {
            "type": "compare",
            "label": "Debt and equity side by side",
            "headers": [
              "",
              "Debt (bonds)",
              "Equity (stock)"
            ],
            "rows": [
              [
                "Payments",
                "Fixed interest, principal",
                "Dividends if profitable"
              ],
              [
                "Claim",
                "Priority: paid first",
                "Residual: paid last"
              ],
              [
                "Maturity",
                "Yes",
                "None"
              ],
              [
                "Voting rights",
                "No",
                "Yes"
              ],
              [
                "Upside",
                "Fixed payments only",
                "Shares in growth"
              ],
              [
                "Risk to the holder",
                "Lower",
                "Higher"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Where each is used",
            "items": [
              "Governments raise capital with debt.",
              "Businesses raise it with debt (borrow, then repay principal and interest) or with equity (sell part ownership as shares).",
              "Debt maturity: short-term is under one year, intermediate-term is one to ten years, and long-term is over ten years.",
              "Debt markets are larger than equity markets worldwide."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Equity is riskier than debt because its return depends entirely on the firm's performance."
            ]
          }
        ],
        "background": "Week 3 treats stocks and bonds as instruments. Week 7 prices bonds."
      },
      {
        "id": "w01-money-capital",
        "conceptIds": [
          "c.money-market",
          "c.capital-market"
        ],
        "heading": "The money market serves short needs, the capital market long ones",
        "takeaway": "The money market deals in debt that matures in one year or less. The capital market deals in longer debt and in equity.",
        "blocks": [
          {
            "type": "compare",
            "label": "Money market and capital market",
            "headers": [
              "",
              "Money market",
              "Capital market"
            ],
            "rows": [
              [
                "Maturity",
                "One year or less",
                "More than one year"
              ],
              [
                "Instruments",
                "Treasury bills, commercial paper",
                "Bonds, mortgages, stocks"
              ],
              [
                "Risk and return",
                "Low",
                "Higher"
              ],
              [
                "Typical use",
                "Short-term funding, parking cash",
                "Long-term investment"
              ]
            ]
          },
          {
            "type": "example",
            "title": "Where does a company go for funds?",
            "steps": [
              "Short-term need: issue commercial paper in the money market.",
              "Long-term need: issue a corporate bond in the capital market.",
              "Or sell equity in an initial public offering (IPO) or a follow-on public offering."
            ],
            "result": "The time horizon of the need picks the market."
          },
          {
            "type": "list",
            "label": "Who uses each",
            "items": [
              "Money market: high liquidity (easy to turn into cash), low risk, low return, and low price swings. Governments, banks, and corporations use it to fund short needs and park surplus cash.",
              "Capital market: funds homes, buildings, infrastructure, and long-term company projects. Insurers and pension funds invest there because they have long horizons and can carry more risk."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The sources disagree on the boundary. L03 says \"one year or less\" for the money market. L04 says \"less than one year\" and gives the capital market \"one year or more\". Use one year as the dividing line."
            ]
          }
        ],
        "background": "A firm that must pay suppliers next month does not issue 20-year bonds. Week 2 covers money market securities such as T-bills and commercial paper."
      },
      {
        "id": "w01-primary-secondary",
        "conceptIds": [
          "c.primary-market",
          "c.secondary-market"
        ],
        "heading": "Only the primary market sends cash to the issuer",
        "takeaway": "In the primary market, the issuer gets the cash. In the secondary market, investors trade with each other and the issuer gets nothing.",
        "blocks": [
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "Only the primary market sends cash to the issuer",
            "caption": "Where the money goes in each market.",
            "conceptIds": [
              "c.primary-market",
              "c.secondary-market"
            ],
            "alt": "Two panels. In the primary market, investors pay cash to the issuer. In the secondary market, a buyer pays cash to another investor who sells.",
            "code": "flowchart TD\n  subgraph P[\"Primary market\"]\n    direction TB\n    I1[\"Investors\"] -->|\"cash\"| CO[\"Issuer: firm or government\"]\n  end\n  subgraph S[\"Secondary market\"]\n    direction TB\n    B[\"Buyer\"] -->|\"cash\"| SE[\"Seller: an investor\"]\n  end\n  P ~~~ S\n  class CO ret\n  class I1,B,SE ctx"
          },
          {
            "type": "compare",
            "headers": [
              "",
              "Primary market",
              "Secondary market"
            ],
            "rows": [
              [
                "What happens",
                "Securities are sold for the first time",
                "Investors trade existing securities with each other"
              ],
              [
                "Who gets the cash",
                "The issuer, directly",
                "The selling investor"
              ],
              [
                "Example",
                "A company's first sale of shares to the public (an initial public offering, IPO) or a new government bond issue. Investment banks help through underwriting.",
                "Brokers and dealers match buyers and sellers"
              ],
              [
                "Job",
                "Raises fresh capital",
                "Gives liquidity, daily price information, and a way to reallocate risk"
              ]
            ]
          },
          {
            "type": "text",
            "label": "In plain words",
            "text": "Secondary prices signal how the issuer is doing. They decide how much the firm can raise in its next primary issue."
          },
          {
            "type": "mistakes",
            "items": [
              "When you buy listed shares on an exchange, you buy from another investor, not from the company. Only an IPO sends your money to the company."
            ]
          }
        ]
      },
      {
        "id": "w01-exchange-otc",
        "conceptIds": [
          "c.exchange-vs-otc"
        ],
        "heading": "Exchanges standardise, OTC markets customise",
        "takeaway": "An organised exchange is one central, regulated place with standard products. An over-the-counter (OTC) market is a dealer network with custom products.",
        "blocks": [
          {
            "type": "visual",
            "widget": "table",
            "title": "Exchanges standardise for everyone, OTC markets customise for large players",
            "caption": "Organised exchange and OTC market compared, from the Flow of Funds lesson and the module introduction.",
            "conceptIds": [
              "c.exchange-vs-otc",
              "c.stock-exchange",
              "c.otc-market"
            ],
            "alt": "A comparison table. Exchanges are centralised, standardised, regulated, and open to retail investors. OTC markets are decentralised dealer networks with customised products used by large institutions.",
            "headers": [
              "Feature",
              "Organised exchange",
              "OTC market"
            ],
            "rows": [
              [
                "Structure",
                "One central place",
                "Linked dealer network"
              ],
              [
                "Products",
                "Standardised",
                "Customised"
              ],
              [
                "Main users",
                "Retail and institutions",
                "Large firms, investment banks"
              ],
              [
                "Instruments",
                "Large company stocks",
                "Government bonds, foreign exchange"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Why both exist",
            "items": [
              "Retail investors need simple, standard products in one regulated place.",
              "Large institutions need flexible contracts to share and spread big risks.",
              "In an OTC market, dealers in different places trade from their own inventories, linked electronically. The result is a flexible, competitive market."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The module introduction says that OTC markets \"are standardised\". This is a slip. OTC markets are customised. Exchanges are the standardised ones.",
              "Do not confuse OTC with unregulated or small. Government bonds and foreign exchange, two of the largest markets, trade OTC."
            ]
          }
        ],
        "background": "Week 4 covers exchanges and OTC dealer markets in detail."
      },
      {
        "id": "w01-market-types",
        "conceptIds": [
          "c.types-of-financial-markets"
        ],
        "heading": "Financial markets come in eight types, sorted by what trades",
        "takeaway": "The transcript sorts financial markets into eight types by the instrument that they trade. Each serves a different purpose and type of risk.",
        "blocks": [
          {
            "type": "compare",
            "label": "Eight types of financial markets",
            "headers": [
              "Market",
              "What trades there"
            ],
            "rows": [
              [
                "Debt securities markets",
                "Borrowing instruments such as Treasury bills and commercial paper"
              ],
              [
                "Debt markets",
                "All fixed-income borrowing and lending"
              ],
              [
                "Bond markets",
                "Long-term debt of governments and corporations"
              ],
              [
                "Mortgage markets",
                "Loans secured on property: home and commercial property loans"
              ],
              [
                "Equity securities markets",
                "Shares of listed companies"
              ],
              [
                "Equity markets",
                "Venues such as stock exchanges where shares trade"
              ],
              [
                "Derivative markets",
                "Contracts whose value comes from an underlying asset (stock, bond, commodity)"
              ],
              [
                "Foreign exchange markets",
                "Currencies, for cross-border trade and investment"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Three groups",
            "items": [
              "<b>Debt side:</b> debt securities, debt, bond, and mortgage markets.",
              "<b>Equity side:</b> equity securities and equity markets.",
              "<b>Other:</b> derivative and foreign exchange markets."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The lesson summary also lists commodity markets (gold, oil, agricultural goods). The transcript does not count them in the eight."
            ]
          }
        ],
        "background": "Together the markets let capital reach every use. Weeks 9 and 10 cover derivative markets: options, futures, and hedging."
      },
      {
        "id": "w01-investors",
        "conceptIds": [
          "c.retail-investor",
          "c.institutional-investor",
          "c.government-investor",
          "c.foreign-investor",
          "c.market-maker"
        ],
        "heading": "Four types of investors own the same share for four reasons",
        "takeaway": "Investors differ most in whose money they manage. Retail investors use their own savings. Institutional investors manage other people's money.",
        "blocks": [
          {
            "type": "visual",
            "widget": "table",
            "title": "The key difference is whose money each investor manages",
            "caption": "Whose money each of the four investor types manages, and its main goal.",
            "conceptIds": [
              "c.retail-investor",
              "c.institutional-investor",
              "c.government-investor",
              "c.foreign-investor"
            ],
            "alt": "A comparison table. Retail investors use their own savings at small scale. Institutions manage other people's money at large scale. Governments seek safety. Foreign investors seek diversification and higher returns.",
            "headers": [
              "Type",
              "Whose money",
              "Main goal"
            ],
            "rows": [
              [
                "Retail",
                "Own savings, small scale",
                "Wealth, retirement"
              ],
              [
                "Institution",
                "Clients of insurers, pensions, funds",
                "Meet long-term payouts"
              ],
              [
                "Government",
                "Surplus public funds",
                "Safety and liquidity"
              ],
              [
                "Foreign",
                "Capital from abroad",
                "Spread risk, more return"
              ]
            ]
          },
          {
            "type": "example",
            "title": "One Infosys share at Rs 4,800, four owners",
            "steps": [
              "Arjun, 24, invests Rs 5,000 of his first bonus through an app. Retail.",
              "HDFC Life, which manages Rs 2.5 lakh crore of policyholder money, buys for long-term stability. Institutional.",
              "A state government pension fund parks cash that it will not need for 20 years. Government.",
              "Singapore's sovereign wealth fund buys to diversify its national reserves across borders. Foreign."
            ],
            "result": "Same company, same share, same price, four different goals."
          },
          {
            "type": "list",
            "label": "Details to remember",
            "items": [
              "A <b>retail investor</b> carries the full result of each choice. Risk preference depends on age, income, and goals.",
              "One large trade by an <b>institutional investor</b> can move a price.",
              "Government investors seek safety and liquidity, not growth. Sovereign wealth funds are large examples.",
              "<b>Foreign investors</b> (foreign institutional investors, FIIs) add capital, liquidity, and better price discovery. A sudden exit moves prices and exchange rates.",
              "Pension funds and insurers pick instruments whose maturities match their future payouts.",
              "A <b>market maker</b> (lesson summary only) quotes buy and sell prices all the time so that trades happen smoothly."
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Retail investors fall into get-rich-quick traps most often. They have little capital and little patience for compounding."
            ]
          }
        ]
      },
      {
        "id": "w01-flow-of-funds",
        "conceptIds": [
          "c.flow-of-funds",
          "c.direct-finance",
          "c.indirect-finance"
        ],
        "heading": "Money reaches borrowers directly through markets or indirectly through intermediaries",
        "takeaway": "Funds flow from lender-savers to borrower-spenders. Most of the flow goes through intermediaries such as banks, not directly through markets.",
        "blocks": [
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "Most money reaches borrowers through intermediaries, not markets",
            "caption": "The two channels of the flow of funds. The route through intermediaries carries most of the money.",
            "conceptIds": [
              "c.flow-of-funds",
              "c.direct-finance",
              "c.indirect-finance",
              "c.financial-intermediary"
            ],
            "alt": "Lender-savers send funds to borrower-spenders by two routes: directly through financial markets, or indirectly through financial intermediaries such as banks.",
            "code": "flowchart TD\n  LS[\"Lender-savers\"] -->|\"direct\"| FM[\"Markets\"]\n  FM -->|\"funds\"| BS[\"Borrower-spenders\"]\n  LS -->|\"indirect\"| FI[\"Intermediaries\"]\n  FI -->|\"loans\"| BS\n  linkStyle 2,3 stroke-width:4px\n  class FI ret\n  class LS,FM,BS ctx"
          },
          {
            "type": "compare",
            "headers": [
              "",
              "Direct finance",
              "Indirect finance"
            ],
            "rows": [
              [
                "How it works",
                "The borrower sells securities to lenders in financial markets. A security is a claim on the borrower's future income or assets.",
                "A financial intermediary such as a bank collects funds from savers and lends them to borrowers"
              ],
              [
                "Share of the world's financing",
                "The smaller part",
                "The larger part"
              ]
            ]
          },
          {
            "type": "list",
            "label": "Key points",
            "items": [
              "Lender-savers and borrower-spenders are the same four groups: households, firms, governments, and foreigners.",
              "Without a working channel, good projects stay unfunded and savings sit idle.",
              "Thus intermediaries give corporations more funds than securities markets do."
            ]
          },
          {
            "type": "example",
            "title": "September 2008: the flow stops",
            "steps": [
              "Lehman Brothers files for bankruptcy, the largest in US history.",
              "Banks stop lending to each other.",
              "Firms with no link to Wall Street cannot get loans for payroll or inventory."
            ],
            "result": "A crisis in US mortgage markets froze the flow of funds worldwide within days."
          },
          {
            "type": "mistakes",
            "items": [
              "A company that sells its bonds to investors uses direct finance. A company that borrows from a bank uses indirect finance."
            ]
          }
        ]
      },
      {
        "id": "w01-intermediaries",
        "conceptIds": [
          "c.financial-intermediary",
          "c.transaction-costs",
          "c.asset-transformation",
          "c.classification-of-intermediaries"
        ],
        "heading": "Intermediaries cut cost, change assets, and fight information gaps",
        "takeaway": "Intermediaries make lending cheaper and safer. They cut costs, turn short deposits into long loans, and deal with one side knowing more.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "A <b>financial intermediary</b> (financial institution) such as a bank, NBFC, insurer, or mutual fund moves funds from savers to borrowers. Direct lending between strangers is slow, costly, and risky."
          },
          {
            "type": "list",
            "label": "Three problems that intermediaries solve",
            "ordered": true,
            "items": [
              "<b>Transaction costs:</b> direct lending needs time, legal fees, and effort. Expertise and economies of scale cut the cost, so even small loans pay.",
              "<b>Asset transformation (risk):</b> borrow short, lend long. Depositors get a safe, liquid asset. The bank earns the spread, the gap between its loan return and its deposit cost.",
              "<b>Asymmetric information:</b> screening and monitoring. The next section explains both."
            ]
          },
          {
            "type": "compare",
            "label": "Classification of intermediaries",
            "headers": [
              "Category: source of funds",
              "Examples and uses of funds"
            ],
            "rows": [
              [
                "Depository institutions: deposits",
                "Commercial banks (business and consumer loans, government securities), savings and loan associations (mortgages), credit unions (consumer loans)"
              ],
              [
                "Contractual savings institutions: premiums and contributions on long-term contracts",
                "Life insurers (corporate bonds, mortgages), property and casualty insurers (municipal and corporate bonds), pension funds (corporate bonds, equities)"
              ],
              [
                "Investment intermediaries: shares or commercial paper",
                "Finance companies (consumer and business loans), mutual funds (stock and bond portfolios), money market mutual funds"
              ]
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Borrowing short and lending long earns the spread, but it also creates a mismatch. Week 2 shows how this becomes liquidity risk."
            ]
          }
        ]
      },
      {
        "id": "w01-asymmetric-info",
        "conceptIds": [
          "c.asymmetric-information",
          "c.adverse-selection",
          "c.moral-hazard"
        ],
        "heading": "Adverse selection strikes before the loan, moral hazard after it",
        "takeaway": "When a borrower knows more than the lender, two problems follow. Screening fixes the first, before the loan. Monitoring fixes the second, after it.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "<b>Asymmetric information</b> means that one party to a deal, usually the borrower, knows more than the other. A lender cannot see everything about a borrower."
          },
          {
            "type": "compare",
            "headers": [
              "",
              "Adverse selection",
              "Moral hazard"
            ],
            "rows": [
              [
                "When",
                "Before the deal",
                "After the deal"
              ],
              [
                "Problem",
                "The riskiest borrowers want loans most. A lender can lend to a bad risk without knowing it.",
                "A borrower who has the money takes more risk than the lender would accept. Repayment becomes less likely."
              ],
              [
                "Fix",
                "Screening: check borrowers carefully before you lend",
                "Monitoring: track how the borrower uses the funds"
              ]
            ]
          },
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "Adverse selection strikes before the loan, moral hazard after it",
            "caption": "The two problems of asymmetric information and the intermediary's fix for each.",
            "conceptIds": [
              "c.asymmetric-information",
              "c.adverse-selection",
              "c.moral-hazard"
            ],
            "alt": "Asymmetric information leads to adverse selection before the loan, fixed by screening, and to moral hazard after the loan, fixed by monitoring.",
            "code": "flowchart TD\n  A[\"Asymmetric information\"] --> AS[\"Adverse<br>selection<br>before\"]\n  A --> MH[\"Moral hazard<br>after\"]\n  AS -->|\"fix\"| SC[\"Screening\"]\n  MH -->|\"fix\"| MO[\"Monitoring\"]\n  class AS,MH risk\n  class A,SC,MO ctx"
          },
          {
            "type": "example",
            "title": "Two borrowers at one bank",
            "steps": [
              "A failing shop owner applies harder than a healthy one, because the need is urgent. This is adverse selection.",
              "The bank checks accounts and repayment history first. This is screening.",
              "A second borrower gets a loan for a machine but spends it on a risky side bet. This is moral hazard.",
              "The bank asks for regular statements. This is monitoring."
            ],
            "result": "Screening works before the money goes out. Monitoring works after."
          },
          {
            "type": "mistakes",
            "items": [
              "Remember the order: adverse selection = before, moral hazard = after."
            ]
          }
        ]
      },
      {
        "id": "w01-price-discovery",
        "conceptIds": [
          "c.price-discovery",
          "c.bid-and-ask",
          "c.supply-demand-prices"
        ],
        "heading": "A price is set where the highest bid meets the lowest ask",
        "takeaway": "Price discovery is how buyers and sellers set a price. A trade happens where the bid and the ask meet.",
        "blocks": [
          {
            "type": "list",
            "label": "Bid and ask",
            "items": [
              "<b>Bid:</b> the highest price a buyer will pay.",
              "<b>Ask:</b> the lowest price a seller will accept."
            ]
          },
          {
            "type": "example",
            "title": "Bid Rs 500, ask Rs 505",
            "given": "Buyer A bids Rs 500. Seller B asks Rs 505.",
            "steps": [
              "The bid is below the ask, so no trade happens.",
              "The company reports strong earnings.",
              "Buyers raise their bids. Sellers lower their asks.",
              "Bids and asks meet at Rs 502, and a trade happens."
            ],
            "result": "Rs 502 is the discovered price. Each trade refines the market's view of value."
          },
          {
            "type": "visual",
            "widget": "line",
            "title": "Bids rise and asks fall until they meet at Rs 502",
            "caption": "The transcript example. The two middle steps are illustrative.",
            "conceptIds": [
              "c.bid-and-ask",
              "c.price-discovery"
            ],
            "alt": "Two lines. The bid rises from Rs 500 to Rs 502. The ask falls from Rs 505 to Rs 502. The trade happens where they meet.",
            "params": {
              "x": [
                "Before news",
                "Earnings news",
                "Revised quotes",
                "Trade"
              ],
              "series": [
                {
                  "label": "Bid",
                  "values": [
                    500,
                    500,
                    501,
                    502
                  ],
                  "role": "return"
                },
                {
                  "label": "Ask",
                  "values": [
                    505,
                    504,
                    503,
                    502
                  ],
                  "role": "context"
                }
              ],
              "xLabel": "Step",
              "yLabel": "Price (Rs)",
              "yFormat": "rs",
              "points": true,
              "emphasis": 0
            }
          },
          {
            "type": "list",
            "label": "What moves a price",
            "items": [
              "New information makes investors revise their bids and asks. Prices adjust fast.",
              "More demand pushes the price up. More supply pushes it down, unless demand rises too.",
              "A pension fund that buys a large block pushes the price up. An institution that sells bonds pushes their price down.",
              "Prices move until buyers and sellers reach a new equilibrium."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "A price is set only when a trade happens. A bid or an ask alone is a quote, not a price."
            ]
          }
        ],
        "background": "The price is the combined judgement of all participants, not the view of one analyst. Thus deep, liquid markets price more accurately than any single party. New information can be earnings, a rate change, or a new outlook. Extra supply can be new shares or holders who sell. Week 4 measures the gap between the bid and the ask as the bid-ask spread."
      },
      {
        "id": "w01-pricing-link",
        "conceptIds": [
          "c.secondary-primary-pricing-link",
          "c.price-discovery-allocation"
        ],
        "heading": "Secondary market prices cap the price of a new issue",
        "takeaway": "The price of a new issue follows the secondary market price of comparable securities, usually at a small discount.",
        "blocks": [
          {
            "type": "example",
            "title": "Shares at Rs 500, new issue at Rs 700?",
            "given": "Existing shares trade at Rs 500 in the secondary market.",
            "steps": [
              "The firm wants to issue new shares.",
              "Nobody pays Rs 700 for a new share when the same share costs Rs 500 on the exchange.",
              "The firm prices the new shares a little below Rs 500 to attract buyers."
            ],
            "result": "The secondary price caps the primary price."
          },
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "Secondary prices decide how much capital a firm can raise",
            "caption": "The feedback loop between the secondary market and the primary market.",
            "conceptIds": [
              "c.secondary-primary-pricing-link",
              "c.price-discovery-allocation"
            ],
            "alt": "Secondary trading sets the market price, and that price sets the price of new issues and the capital raised. Growth then brings new information back into trading.",
            "code": "flowchart TD\n  T[\"Secondary market trading\"] --> P[\"Market price\"]\n  P --> N[\"Price of new issue\"]\n  N --> K[\"Capital raised\"]\n  K --> G[\"Growth and jobs\"]\n  G -->|\"news\"| T\n  class P mkt\n  class T,N,K,G ctx"
          },
          {
            "type": "list",
            "label": "How the link works",
            "items": [
              "<b>Shares:</b> the secondary price tells the firm and new investors what a share is worth.",
              "<b>Bonds:</b> rising secondary yields (falling prices) signal more risk, so the next bond issue costs more.",
              "<b>Resource allocation:</b> a well-run firm gets a higher share price and cheaper capital. A poorly run firm gets the opposite.",
              "Manipulation, opacity, or thin markets distort prices. Thus regulators protect market integrity."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "A higher bond yield means a lower bond price. Week 7 explains this inverse relationship."
            ]
          }
        ],
        "background": "Secondary market pricing decides how much capital a firm can raise and at what cost. Accurate prices send capital to its most productive uses."
      },
      {
        "id": "w01-real-return",
        "conceptIds": [
          "c.real-return",
          "c.inflation"
        ],
        "heading": "After tax and inflation, a growing balance can still lose buying power",
        "takeaway": "Real return is the return left after tax and inflation. If it is negative, you lose purchasing power.",
        "blocks": [
          {
            "type": "text",
            "label": "In plain words",
            "text": "<b>Inflation</b> is a rise in prices. It cuts what each rupee can buy. <b>Real return</b> is the return left after taxes and inflation."
          },
          {
            "type": "formula",
            "items": [
              {
                "label": "After-tax return",
                "latex": "r_{\\text{after tax}} = r\\,(1 - \\tau)",
                "where": [
                  "\\(r\\): nominal rate",
                  "\\(\\tau\\): tax rate"
                ]
              },
              {
                "label": "Real return (approximate)",
                "latex": "r_{\\text{real}} \\approx r_{\\text{after tax}} - \\pi",
                "where": [
                  "\\(\\pi\\): inflation rate"
                ]
              }
            ]
          },
          {
            "type": "example",
            "title": "Poll 1: FD at 7%, tax 30%, inflation 5%",
            "given": "Fixed deposit (FD) of Rs 100 on 1 January. Rate 7%. Tax on interest 30%. Prices rise 5%.",
            "steps": [
              "After-tax return = 7% × (1 - 0.30) = 4.9%.",
              "At year end you have Rs 104.90.",
              "Goods that cost Rs 100 now cost Rs 105.",
              "Real return ≈ 4.9% - 5% = -0.1%. Exact: 104.90 / 105 - 1 = -0.095%."
            ],
            "result": "You are not richer. You lose purchasing power although your balance grows."
          },
          {
            "type": "visual",
            "widget": "bar",
            "title": "After tax and inflation, the 7% FD returns -0.1%",
            "caption": "The live-class poll. The highlighted real return is the after-tax return less inflation.",
            "conceptIds": [
              "c.real-return",
              "c.inflation"
            ],
            "alt": "Bar chart. FD rate 7%, after-tax return 4.9%, inflation 5%, and real return -0.1%. The after-tax return is below inflation, so the real return is negative.",
            "params": {
              "categories": [
                "FD rate",
                "After-tax return",
                "Inflation",
                "Real return"
              ],
              "values": [
                7,
                4.9,
                5,
                -0.1
              ],
              "role": "risk",
              "highlight": "Real return",
              "format": "pct",
              "digits": 1,
              "xLabel": "Rate for one year (%)"
            }
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "Always compare a rate of return with the inflation rate. Nothing eats into purchasing power like inflation.",
              "This needs only arithmetic. The course seldom uses taxes.",
              "Rising inflation makes central banks raise interest rates, and the effect spills over to other countries."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "The lecture transcript says goods worth \"400 rupees\". The example means Rs 100."
            ]
          }
        ],
        "background": "Inflation also explains part of the time value of money, and it is a factor in personal financial decisions. Week 2 links inflation to monetary policy. Weeks 7 and 8 link it to interest rates and bond prices."
      },
      {
        "id": "w01-risk-behaviour",
        "conceptIds": [
          "c.risk-aversion",
          "c.behavioral-finance",
          "c.investment-vs-speculation"
        ],
        "heading": "People dislike risk, and biases can turn panic into a crash",
        "takeaway": "Most people prefer certainty. Quick money is speculation, and a promise to double your money in a year is the usual trap.",
        "blocks": [
          {
            "type": "list",
            "label": "Three ideas",
            "items": [
              "<b>Risk aversion:</b> most people prefer certainty to uncertainty.",
              "<b>Behavioural finance</b> applies psychology and biases to markets. Overreaction and underreaction can turn panic into a crash.",
              "<b>Investment versus speculation:</b> quick money-making is speculation or gambling, not finance."
            ]
          },
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "Even the zero-risk rung loses money to inflation",
            "caption": "The live-class risk ladder. Zero risk does not mean zero loss: cash loses value to inflation. The middle rungs are illustrative.",
            "conceptIds": [
              "c.risk-return-tradeoff",
              "c.risk-aversion",
              "c.real-return"
            ],
            "alt": "A ladder from cash under the mattress, to a savings account, to fixed deposits and bonds, to stocks, to startup equity. Risk and expected return rise at each step. Cash has a negative real return.",
            "code": "flowchart TD\n  M[\"Cash at home: negative real return\"] -->|\"more risk\"| SA[\"Savings account\"]\n  SA -->|\"more risk\"| FD[\"FD and bonds\"]\n  FD -->|\"more risk\"| ST[\"Stocks\"]\n  ST -->|\"more risk\"| SU[\"Startup equity\"]\n  class M risk\n  class SA,FD,ST,SU ctx"
          },
          {
            "type": "list",
            "label": "Test a promise",
            "items": [
              "Ask first about risk and the probability of the outcome. Returns must match GDP growth, index returns, and bond rates."
            ]
          },
          {
            "type": "mistakes",
            "items": [
              "Markets did rise 1.5 to 2 times after some crashes (after 2008 and after COVID-19). Nobody predicted it, and nothing guaranteed it.",
              "An FD can never pay 100% in a year. Gross domestic product (GDP) growth struggles to cross 8%, so a 100% return is not credible. Venture capital firms hope for 200% to 300% from startups, but only with large risk."
            ]
          }
        ],
        "background": "Most of the class chose fixed pay over a bigger uncertain bonus. Ponzi schemes use the double-your-money promise. Behavioural finance grew from Daniel Kahneman's behavioural economics. The class reading is his book Thinking, Fast and Slow, with an AI assistant as a guide. After a loss, people defend their judgement and make a new prediction. Small losses then snowball into large ones. The same humans trade in stock markets and make economic policy."
      },
      {
        "id": "w01-two-pillars",
        "conceptIds": [
          "c.two-pillars-of-finance"
        ],
        "heading": "Finance has two pillars: investors and firms",
        "takeaway": "Investors supply capital and firms use it. Neither works alone, and this course focuses on investors.",
        "blocks": [
          {
            "type": "visual",
            "widget": "mermaid",
            "title": "Investors supply capital, firms use it, and neither works alone",
            "caption": "The two pillars of finance from the closing slide of the live class.",
            "conceptIds": [
              "c.two-pillars-of-finance",
              "c.flow-of-funds"
            ],
            "alt": "Investors send deposits and purchases of shares and bonds to banks and markets. Banks and markets pass loans and IPO money to firms. Firms pay interest and dividends back to investors.",
            "code": "flowchart TD\n  INV[\"Investors: supply capital\"] -->|\"deposits, shares, bonds\"| CH[\"Banks and markets\"]\n  CH -->|\"loans, IPO money\"| FI[\"Firms: use capital\"]\n  FI -->|\"interest, dividends\"| INV\n  class INV ret\n  class CH,FI ctx"
          },
          {
            "type": "list",
            "label": "How the course works",
            "items": [
              "Investors deposit in banks, buy shares and bonds, and take loans and insurance. Every student is one.",
              "The goal is the relationships between terms, not the terms alone.",
              "Example chain: the RBI raises rates, a bank that holds long-term bonds loses money, and <a href=\"#c.duration\">duration</a> (Week 8) tells roughly how much."
            ]
          },
          {
            "type": "list",
            "label": "Instructor stress",
            "items": [
              "You know half the course if you can explain each term. The other half is how the terms connect."
            ]
          }
        ],
        "background": "Example of a connection: diversification, risk and return, and mutual funds all lead to the efficient frontier. Derivatives behave like insurance. If you know insurance, you can learn derivatives (Weeks 9 and 10). Weeks 1 to 4 are mostly theory. Excel exercises start after Week 4. Without investors, firms cannot act. Without firms, investors keep their money under the mattress. The next course, Applied Financial Analytics, focuses on firms. The Connections view links each Week 1 idea to the week that develops it."
      }
    ]
  },
  "quick": {
    "keyIdeas": [
      "<b>Finance</b> is how people, firms, and governments get, spend, and manage money. The <b>three core financial decisions</b> are spend, save, and invest. The three facets of finance are markets and institutions, investments, and financial management.",
      "The <b>financial environment</b> has six linked parts. The <b>layers of the financial system</b> run from policymakers down to investments. The financial system moves savings into investment.",
      "The <b>flow of funds</b> uses <b>direct finance</b> (markets) or indirect finance (a financial intermediary, the larger channel). Intermediaries cut costs and change assets. They fight asymmetric information: screening for adverse selection before the loan, and monitoring for moral hazard after it.",
      "<b>Six principles of finance</b>: <b>time value of money</b>, risk-return trade-off, diversification, market efficiency, the principal-agent problem, and trust and ethics. Future value moves a sum forward at a rate.",
      "A <b>financial market</b> is a venue where instruments trade. <b>Money market</b> debt matures in one year or less. The capital market is longer debt and equity. Debt versus equity: a priority claim, or ownership with upside. Primary market: the issuer gets the cash. Secondary market: investors trade among themselves. Organised exchange versus OTC market: standard against customised.",
      "A <b>retail investor</b> uses own savings. An <b>institutional investor</b> manages other people's money. Government and foreign investors have their own goals.",
      "<b>Price discovery</b>: a trade happens where <b>bid and ask</b> meet. Secondary market prices guide primary issues.",
      "Compare every return with inflation to get the <b>real return</b>. Real return is the return after tax and inflation."
    ],
    "formulas": [
      {
        "label": "Future value",
        "latex": "FV = PV \\times (1 + r)^{t}"
      },
      {
        "label": "After-tax return",
        "latex": "r_{\\text{after tax}} = r\\,(1 - \\tau)"
      },
      {
        "label": "Real return (approximate)",
        "latex": "r_{\\text{real}} \\approx r_{\\text{after tax}} - \\pi"
      }
    ],
    "traps": [
      "OTC markets are customised, not standardised. The module introduction says \"standardised\" by mistake.",
      "In the secondary market the issuer gets no money. The cash goes to the selling investor.",
      "Adverse selection happens before the loan (fix: screening). Moral hazard happens after it (fix: monitoring).",
      "A 7% FD at 30% tax and 5% inflation has a negative real return.",
      "A promise to double money in one year is speculation, not investment."
    ],
    "recall": [
      {
        "q": "An FD pays 7%, tax on interest is 30%, and prices rise 5%. Are you richer after one year?",
        "a": "No. After tax you earn 7% × 0.7 = 4.9%, below the 5% inflation. The real return is about -0.1%."
      },
      {
        "q": "You buy Infosys shares on the NSE. Which market is this, and does Infosys get your money?",
        "a": "The secondary market. The cash goes to the seller, not to Infosys."
      },
      {
        "q": "A firm's shares trade at Rs 500. Can it sell new shares at Rs 700?",
        "a": "No. Secondary market prices guide primary issues. The firm prices the new shares a little below Rs 500."
      },
      {
        "q": "How does a bank deal with asymmetric information?",
        "a": "It screens borrowers before the loan (adverse selection) and monitors them after it (moral hazard)."
      },
      {
        "q": "You invest $1,000 at 6% for one year. What is the future value, and which principle does it show?",
        "a": "FV = 1,000 × 1.06 = $1,060. This is the time value of money."
      }
    ]
  },
  "chains": [
    {
      "id": "w01-inflation-rises",
      "title": "If inflation rises",
      "topic": "Rates, money, and banks",
      "steps": [
        {
          "id": "c.inflation",
          "label": "Inflation \\(\\pi\\)",
          "dir": "up"
        },
        {
          "id": "c.real-return",
          "label": "Real return",
          "dir": "down",
          "via": "r_{\\text{real}} \\approx r\\,(1 - \\tau) - \\pi",
          "why": "The FD rate and the tax rate do not change, so each point of inflation comes off the real return."
        },
        {
          "id": "c.contractionary-monetary-policy",
          "label": "Policy interest rates",
          "dir": "up",
          "why": "Week 2: the central bank presses the brake to cool inflation. The live class says that when inflation spikes, central banks raise rates."
        },
        {
          "id": "c.factors-influencing-financial-decisions",
          "label": "Borrowing rates for households and firms",
          "dir": "up",
          "why": "Bank lending rates follow the policy rate. Loans cost more, so people and firms borrow and spend less."
        }
      ],
      "holds": "The FD rate (7%) and the tax rate (30%) stay the same.",
      "trap": "A larger balance in rupees does not mean that you are richer. Always compare the after-tax return with inflation.",
      "exam": {
        "kind": "numerical",
        "q": "You hold an FD at 7%. Tax on interest is 30%. Inflation rises from 5% to 6%. Find the real return before and after the change.",
        "a": "After-tax return = 7% × (1 - 0.30) = 4.9% in both cases. At 5% inflation: real return ≈ 4.9% - 5% = -0.1%. At 6% inflation: real return ≈ 4.9% - 6% = -1.1% (exact: 104.90 / 106 - 1 = -1.04%). You lose about one more point of purchasing power each year."
      }
    },
    {
      "id": "w01-invest-longer",
      "title": "If you stay invested for more years",
      "topic": "Rates, money, and banks",
      "steps": [
        {
          "id": "c.compounding",
          "label": "Number of years \\(t\\)",
          "dir": "up"
        },
        {
          "id": "c.future-value",
          "label": "Future value \\(FV\\)",
          "dir": "up",
          "via": "FV = PV \\times (1 + r)^{t}",
          "why": "Each extra year multiplies the whole balance by \\((1 + r)\\) again."
        },
        {
          "id": "c.compounding",
          "label": "Interest earned on past interest",
          "dir": "up",
          "why": "Returns earn more returns. Capital creates capital, but it needs time."
        },
        {
          "id": "c.time-value-of-money",
          "label": "Value given up by a late start",
          "dir": "up",
          "why": "A rupee invested today has more years to grow than a rupee invested later."
        }
      ],
      "holds": "The amount invested and the rate \\(r\\) stay the same.",
      "trap": "The growth is not a straight line. Twice the years gives more than twice the gain.",
      "exam": {
        "kind": "numerical",
        "q": "The lecture invests $1,000 at 6% for one year. Keep that amount and that rate, and find the future value after 10 years and after 20 years.",
        "a": "One year, as in the lecture: 1,000 × 1.06 = $1,060. Ten years: 1,000 × 1.06¹⁰ = $1,790.85, a gain of $790.85. Twenty years: 1,000 × 1.06²⁰ = $3,207.14, a gain of $2,207.14. Twice the years gives about 2.8 times the gain. This is why the instructor says that you must invest early."
      }
    },
    {
      "id": "w01-rbi-raises-rates",
      "title": "If the RBI raises interest rates",
      "topic": "Rates, money, and banks",
      "steps": [
        {
          "id": "c.policymakers",
          "label": "RBI policy rate",
          "dir": "up"
        },
        {
          "id": "c.financial-system-layers",
          "label": "Bank lending rates",
          "dir": "up",
          "why": "The change flows down from the policy layer through the monetary system to the banks. In March 2020, banks passed a cut on within 48 hours."
        },
        {
          "id": "c.financial-environment",
          "label": "Borrowing cost for individuals",
          "dir": "up",
          "why": "Home loans and other loans cost more."
        },
        {
          "id": "c.business-finance-decisions",
          "label": "Business investment",
          "dir": "down",
          "why": "Borrowing costs more, so firms invest less."
        },
        {
          "id": "c.price-yield-relationship",
          "label": "Price of long-term bonds that banks hold",
          "dir": "down",
          "why": "Week 7: bond prices fall when rates rise. Week 8 uses duration to tell roughly how much a bank loses."
        }
      ],
      "holds": "The other policy tools and tax policy stay the same.",
      "trap": "A rate rise is good for a new depositor. It is bad for a holder of an existing bond, because the price of that bond falls.",
      "exam": {
        "kind": "theory",
        "q": "The instructor asks: the RBI raises interest rates. Why does a bank that holds long-term bonds lose money? Trace the effect through the layers of the financial system.",
        "a": "The policy layer raises the rate. The monetary system passes it on, so market rates rise. A bond pays fixed coupons, so its price must fall until its yield matches the new rate. The bank holds these bonds as assets, so the value of its assets falls. Duration (Week 8) tells roughly how much the price falls."
      }
    },
    {
      "id": "w01-secondary-price-falls",
      "title": "If the secondary market price of a firm's shares falls",
      "topic": "Markets and trading",
      "steps": [
        {
          "id": "c.secondary-market",
          "label": "Secondary market share price",
          "dir": "down"
        },
        {
          "id": "c.secondary-primary-pricing-link",
          "label": "Price of the new issue",
          "dir": "down",
          "why": "Nobody pays more for a new share than for the same share on the exchange. The firm prices the new issue a little below the market price."
        },
        {
          "id": "c.primary-market",
          "label": "Capital raised from the new issue",
          "dir": "down",
          "via": "\\text{Capital raised} = \\text{issue price} \\times \\text{new shares}",
          "why": "In the primary market, the cash goes to the issuer."
        },
        {
          "id": "c.price-discovery-allocation",
          "label": "Cost of capital for the firm",
          "dir": "up",
          "why": "A lower share price means costlier capital. Capital moves toward firms with higher prices."
        }
      ],
      "holds": "The number of new shares and the discount below the market price stay the same.",
      "trap": "The firm gets no cash from secondary trades. The fall hurts the firm at its next primary issue.",
      "exam": {
        "kind": "numerical",
        "q": "Illustrative issue: a firm plans to sell 10 lakh new shares at Rs 10 below the market price. The lecture price is Rs 500. Before the issue, that price falls to Rs 400. How much less capital does the firm raise?",
        "a": "Before: 10,00,000 × Rs 490 = Rs 49 crore. After: 10,00,000 × Rs 390 = Rs 39 crore. The firm raises Rs 10 crore less for the same shares. To raise Rs 49 crore, it must now sell about 12.6 lakh shares."
      }
    },
    {
      "id": "w01-good-news",
      "title": "If a company reports strong earnings",
      "topic": "Markets and trading",
      "steps": [
        {
          "id": "c.price-discovery",
          "label": "Good news about the firm",
          "dir": "up"
        },
        {
          "id": "c.supply-demand-prices",
          "label": "Demand for the share",
          "dir": "up",
          "why": "Investors revise their view of the value of the share."
        },
        {
          "id": "c.bid-and-ask",
          "label": "Bids",
          "dir": "up",
          "why": "Buyers raise the highest price that they will pay. Sellers lower their asks until the two meet."
        },
        {
          "id": "c.price-discovery",
          "label": "Traded price",
          "dir": "up",
          "why": "More demand pushes the price up until buyers and sellers reach a new equilibrium."
        },
        {
          "id": "c.market-efficiency",
          "label": "Gain left for a late trader",
          "dir": "down",
          "why": "Many informed traders act at once, so the price adjusts fast and the edge lasts a short time."
        }
      ],
      "holds": "The number of shares on offer stays the same.",
      "trap": "A bid or an ask alone is a quote. A price exists only when a trade happens.",
      "exam": {
        "kind": "theory",
        "q": "A firm reports strong earnings at 10 am. You read the news at 4 pm and buy the share. Do you earn an extra return from the news? Use price discovery and market efficiency.",
        "a": "Usually not. Informed traders act on the news at once. They raise their bids, and the price rises until buyers and sellers meet again. By 4 pm, the price already reflects the news. In an efficient market, an edge from public information lasts a short time."
      }
    },
    {
      "id": "w01-diversify",
      "title": "If you spread one investment across two assets",
      "topic": "Portfolio risk and return",
      "steps": [
        {
          "id": "c.diversification",
          "label": "Number of assets held",
          "dir": "up"
        },
        {
          "id": "c.diversification",
          "label": "Chance of an extreme outcome",
          "dir": "down",
          "why": "Different assets rarely do badly at the same time, so the extremes smooth out."
        },
        {
          "id": "c.diversification",
          "label": "Chance of a moderate outcome",
          "dir": "up",
          "why": "In the lecture's four-scenario table, diversification gives a 50% chance of a moderate $1,200 return."
        },
        {
          "id": "c.risk-return-tradeoff",
          "label": "Overall risk",
          "dir": "down",
          "why": "Risk is the range of possible outcomes, and the range is now narrower."
        },
        {
          "id": "c.systematic-risk",
          "label": "Risk that hits all assets together",
          "dir": "same",
          "why": "Week 5: diversification removes company-specific risk only. Market-wide risk stays."
        }
      ],
      "holds": "The assets do not move perfectly together.",
      "trap": "Diversification cuts risk without a proportional cut in expected return. It does not take risk to zero.",
      "exam": {
        "kind": "theory",
        "q": "You can put $1,000 into one business, or split it across two businesses. Explain what happens to the range of outcomes and to the risk.",
        "a": "One business gives a good or a bad result with little middle ground. Two businesses rarely do badly at the same time, so the extreme outcomes become less likely. The likely outcome moves to the middle: in the lecture table, a 50% chance of a moderate $1,200. Risk falls, but the expected return does not fall in proportion."
      }
    }
  ]
};
