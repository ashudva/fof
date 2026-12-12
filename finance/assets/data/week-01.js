// Week 1 notes. Author: group A worker. Sources: week-01/transcripts.md, lecture.txt, l01-l04 lesson HTML.
window.FIN_NOTES = window.FIN_NOTES || { weeks: {} };
window.FIN_NOTES.weeks["week-01"] = {
  week: 1,
  title: "Understanding Financial Markets",
  module: "Markets and institutions",
  overview: "How does money get from the people who save it to the people who use it? This week maps the financial system: its layers, its markets, its investors, and the intermediaries between them. It ends with price discovery, the process that tells capital where to go.",
  bigIdea: "Finance is one connected system. Savers, institutions, markets, and firms depend on each other, and a change in one part, such as an RBI rate cut, moves all the others.",
  detailed: {
    sections: [
      {
        id: "w01-finance",
        conceptIds: ["c.finance", "c.three-financial-decisions", "c.importance-of-finance"],
        heading: "What finance is: spend, save, invest",
        body: {
          what: [
            "<b>Finance</b> is the study of how individuals, institutions, governments, and businesses get, spend, and manage money and other financial assets (Melicher and Norton).",
            "Every actor makes <b>three core financial decisions</b>. Spending uses funds today. Saving sets funds aside for later. Investing puts funds into assets that grow or pay a return."
          ],
          why: "Finance shapes personal wealth, drives every large business decision, and supports a stable, growing economy. Poor financial decisions can destroy a business even when its product is strong.",
          how: [
            "Individuals: today's spending, saving, and investing decide tomorrow's financial security.",
            "Businesses: a new factory, new staff, or a new market all need capital that the firm must raise and allocate.",
            "Economy: when funds flow from those who have them to those who need them, firms invest, jobs appear, and living standards rise."
          ]
        },
        example: {
          title: "Your Rs 45,000 salary arrives",
          given: "Salary of Rs 45,000 on the first of the month.",
          steps: [
            "Pay the rent. This is a spending decision.",
            "Put some money aside for your parents. This is a saving decision.",
            "Start the systematic investment plan (SIP) that you planned in January. This is an investing decision."
          ],
          result: "You make all three decisions in 30 seconds, often without a name for them. That name is finance."
        },
        pitfalls: [
          "Instructor stress: saving and investing are different. Saving is money that you did not spend. Investing is what you do with that saved money.",
          "Instructor stress: the instructor does not define finance at the start. He wants you to define it at the end of the course.",
          "Instructor stress: most finance answers begin with \"it depends\". Context decides the correct choice."
        ]
      },
      {
        id: "w01-environment",
        conceptIds: ["c.financial-environment"],
        heading: "The financial environment",
        body: {
          what: "The <b>financial environment</b> has six interdependent components: the financial system, financial institutions, financial markets, businesses, individuals, and global interactions.",
          why: "No component acts alone. A change in one component flows through all the others, so you must study them together.",
          how: [
            "<b>Financial system:</b> the rules, regulations, and infrastructure for the movement of funds. In India this includes the Reserve Bank of India (RBI) and financial laws.",
            "<b>Financial institutions:</b> banks, non-banking finance companies, insurers, and others that connect savers with borrowers.",
            "<b>Financial markets:</b> physical or electronic venues where instruments trade, such as the National Stock Exchange (NSE) and the bond market.",
            "<b>Businesses, individuals, and global interactions</b> complete the six. Foreign institutional investors who buy on the NSE are a global interaction."
          ]
        },
        visual: {
          widget: "mermaid",
          title: "One RBI rate decision moves every part of the environment",
          caption: "The transcript example: when the RBI raises interest rates, individuals, businesses, and markets all react.",
          conceptIds: ["c.financial-environment", "c.central-bank"],
          alt: "A flow diagram. An RBI rate rise makes borrowing cost more for individuals and makes businesses invest less. Market prices respond to both.",
          code: "flowchart TD\n  R[\"RBI raises rates\"] --> I[\"Individuals:<br>borrowing<br>costs more\"]\n  R --> B[\"Businesses<br>invest less\"]\n  I --> M[\"Markets: prices respond\"]\n  B --> M\n  class R ret\n  class I,B,M ctx"
        }
      },
      {
        id: "w01-nested-model",
        conceptIds: ["c.nested-model-financial-environment"],
        heading: "The nested model of the financial environment",
        body: {
          what: "The <b>nested model</b> draws the financial environment as four concentric layers. The environment is the outer layer, then institutions, then markets, and financial investments sit at the core.",
          why: "The model shows which part depends on which part.",
          how: [
            "Each layer depends on the layer outside it.",
            "Investments need markets, markets need stable institutions, and all need a sound environment."
          ]
        },
        visual: {
          widget: "mermaid",
          title: "Financial investments sit at the core of four nested layers",
          caption: "The nested model, from the outer layer to the core.",
          conceptIds: ["c.nested-model-financial-environment"],
          alt: "A chain of four layers from the outside in: the financial environment, financial institutions, financial markets, and financial investments at the core.",
          code: "flowchart TD\n  EN[\"Financial environment\"] --> FI[\"Financial institutions\"]\n  FI --> FM[\"Financial markets\"]\n  FM --> INV[\"Financial investments: the core\"]\n  class INV ret\n  class EN,FI,FM ctx"
        },
        pitfalls: [
          "The six components and the four nested layers are two different views. The six components list the parts. The nested model shows which part depends on which."
        ]
      },
      {
        id: "w01-areas",
        conceptIds: ["c.areas-of-finance", "c.financial-market", "c.nbfc", "c.finance-vs-economics", "c.entrepreneurial-finance", "c.personal-finance"],
        heading: "Areas of finance, and how finance differs from economics",
        body: {
          what: [
            "Finance has two functional areas. <b>Financial institutions</b> transfer funds from savers to borrowers. A <b>financial market</b> is a physical or electronic venue where financial instruments are bought and sold.",
            "Institutions include banks and <b>non-banking finance companies (NBFCs)</b>, which lend and invest without a full banking licence.",
            "The <b>three facets of finance</b> are markets and institutions, investments, and financial management. The textbook draws them as an overlapping Venn diagram."
          ],
          why: "Economics allocates resources (land, labour, capital) through demand and supply. Finance allocates the funds that pay for those resources. A correct price is not enough: somebody must also have the ability to pay it.",
          how: [
            "Individuals usually reach markets through institutions. You buy NSE shares through a broker, not directly.",
            "<b>Entrepreneurial finance:</b> how firms of every size meet their financing needs. It uses <b>patient capital</b> (waits years for returns, backs innovation) and quick short-term funding (pays suppliers, bridges cash gaps).",
            "<b>Personal finance:</b> how individuals manage savings, investments, and spending across life stages. Education comes first, then housing, then health.",
            "Products follow life stages: housing loans and consumer loans (HDFC Bank), health insurance, and credit cards for short-term funds.",
            "The three facets overlap. A company that raises funds on the NSE uses markets and institutions, makes an investment decision, and manages its financial structure at once."
          ]
        },
        example: {
          title: "Priya's flat: price is not enough",
          given: "Flat price Rs 60 lakh. Priya has Rs 6 lakh.",
          steps: [
            "Gap = Rs 60 lakh - Rs 6 lakh = Rs 54 lakh.",
            "Demand and supply set the Rs 60 lakh price. That is the economics part.",
            "Somewhere, other people hold Rs 54 lakh that sits idle.",
            "A bank collects their deposits and lends Rs 54 lakh to Priya at an agreed rate. That is the finance part."
          ],
          result: "The financial system gives Priya the ability to pay the price. It connects her to savers that she never meets."
        },
        table: {
          headers: ["Facet", "What it covers", "Example"],
          rows: [
            ["Markets and institutions", "Banks, NBFCs, exchanges, regulators", "NSE, HDFC Bank"],
            ["Investments", "What assets to buy, value, and hold", "A mutual fund"],
            ["Financial management", "How a firm raises and uses capital", "Chief financial officer"]
          ]
        },
        pitfalls: [
          "The lesson summary names three different areas: personal finance, corporate finance, and public finance. The module summary video says personal, corporate, and investment finance. Know the transcript facets first.",
          "Finance is not the same as economics. Economics finds the equilibrium price. Finance asks if somebody can pay it, and from which source of funds."
        ],
        connectsNote: "Week 4 returns to the NSE as an exchange. Week 2 covers banks and investment banks."
      },
      {
        id: "w01-decisions",
        conceptIds: ["c.importance-of-financial-decision-making", "c.personal-financial-decisions", "c.business-finance-decisions", "c.factors-influencing-financial-decisions"],
        heading: "Financial decision-making",
        body: {
          what: "Financial decisions weigh cost against benefit, risk against return, and short-term needs against long-term goals.",
          why: [
            "Good decisions protect and grow personal wealth. Two people with the same income can be far apart in their 50s because of choices in their 30s.",
            "Managers must judge if a project creates value or if a firm carries too much debt.",
            "Citizens who understand inflation data, rate announcements, and budgets can hold institutions accountable."
          ],
          how: [
            "<b>Factors for personal decisions:</b> interest rates, inflation, economic conditions (growth or recession), government policy (tax, subsidies), and market expectations.",
            "<b>Factors for investment decisions:</b> the risk-return trade-off, market conditions, and the usual goal of wealth maximisation."
          ]
        },
        table: {
          headers: ["Personal financial decisions", "Business finance decisions"],
          rows: [
            ["Manage income and savings: spend, save, emergency fund", "Finance operations: equity, debt, or retained earnings"],
            ["Plan long-term goals: home, education, retirement", "Choose investments: projects, assets, acquisitions"],
            ["Invest by life stage and risk appetite: FD, mutual funds, equity share", "Manage costs and profit"],
            ["", "Evaluate risk: market, credit, and operational risk"]
          ]
        },
        pitfalls: [
          "Each financing choice for a business (equity, debt, retained earnings) has a different effect on cost, control, and risk. No source is free."
        ]
      },
      {
        id: "w01-system-layers",
        conceptIds: ["c.financial-system-layers", "c.policymakers"],
        heading: "Layers of the financial system",
        body: {
          what: "The <b>layers of the financial system</b> (the US example) run from policymakers at the top through the monetary system, institutions, and markets to financial investments.",
          why: "Each layer depends on the layer above it. Investments work because markets operate. Markets operate because institutions are stable. Institutions need a reliable monetary system inside the policy framework.",
          how: [
            "<b>Policymakers</b> (US: the President, Congress, the Treasury, the Federal Reserve Board) pass laws and set fiscal and monetary policy.",
            "They move interest rates, taxes, inflation, and employment.",
            "Their five economic goals: a balanced budget, lower taxes, free trade, low inflation, and full employment.",
            "<b>Monetary system:</b> the central bank and the commercial banking system. It creates and transfers money, controls liquidity, and manages interest rates.",
            "<b>Financial institutions:</b> depository institutions, contractual savings organisations, securities firms, finance companies.",
            "<b>Financial markets:</b> debt, equity, derivatives, and foreign exchange."
          ]
        },
        example: {
          title: "The March 2020 repo rate cut",
          given: "The RBI cuts the repo rate by 75 basis points (5.15% to 4.40%) at the start of the COVID-19 lockdown. This is the first of two cuts.",
          steps: [
            "Policy layer: the RBI decides the cut.",
            "Monetary system: within 48 hours, banks start to cut lending rates.",
            "Within weeks, borrowing costs fall for crores of people.",
            "Families can afford their home loan equated monthly instalments (EMIs)."
          ],
          result: "One decision at the top flows down through every layer. A second cut of 40 basis points on 22 May 2020 took the rate from 4.40% to 4.00%."
        },
        visual: {
          widget: "mermaid",
          title: "Each layer of the financial system rests on the layer above it",
          caption: "The five layers from the Decision Making in Finance lesson, top to bottom.",
          conceptIds: ["c.financial-system-layers", "c.policymakers"],
          alt: "A vertical chain of five layers: policymakers, monetary system, financial institutions, financial markets, and financial investments at the base.",
          code: "flowchart TD\n  P[\"Policymakers: laws and policy\"] --> MS[\"Monetary system: central bank, banks\"]\n  MS --> FI[\"Financial institutions\"]\n  FI --> FM[\"Financial markets\"]\n  FM --> INV[\"Financial investments\"]\n  class P ret\n  class MS,FI,FM,INV ctx"
        },
        pitfalls: [
          "The video dates the story 22 March 2020. India announced the national lockdown on 24 March, and the RBI cut the repo rate by 75 basis points on 27 March 2020.",          "The lesson first puts institutions and markets \"on each side\" of the monetary system. The summary lists them as layers in the order above. Use the summary order."
        ],
        connectsNote: "Week 2 explains the central bank, the repo rate, and monetary policy in full."
      },
      {
        id: "w01-financial-system",
        conceptIds: ["c.financial-system", "c.institutional-hierarchy"],
        heading: "The financial system and its institutional hierarchy",
        body: {
          what: "The <b>financial system</b> is a mix of intermediaries, markets, instruments, policymakers, and regulations. Together they move financial capital from savings into investment.",
          why: "No single bank or market can do this alone. The system is a network, and each part has its own function.",
          how: [
            "Institutional hierarchy, from top to base:",
            "1. Central bank: monetary policy and financial stability.",
            "2. Payment systems and depository banks: hold deposits and process everyday payments.",
            "3. NBFCs: lending and investment without a full banking licence.",
            "4. Investment banks: help companies raise capital and structure deals.",
            "5. Brokerages: execute trades for clients."
          ]
        },
        table: {
          headers: ["Component", "Function 1", "Function 2"],
          rows: [
            ["Monetary system", "Creates money", "Transfers money"],
            ["Financial institutions", "Accumulate savings", "Lend or invest them"],
            ["Financial markets", "Market financial assets", "Transfer them between investors"]
          ]
        },
        pitfalls: [
          "Three components, two functions each: six functions in all. A bank that takes your deposit and lends it to a business does both institution functions at once."
        ]
      },
      {
        id: "w01-six-principles",
        conceptIds: ["c.six-principles-of-finance", "c.time-value-of-money", "c.future-value", "c.compounding"],
        heading: "Six principles of finance, and a first look at time value of money",
        body: {
          what: "The <b>six principles of finance</b> are a common framework for every financial decision, by individuals, businesses, or institutions.",
          why: "The same few ideas sit under a savings account and a billion-dollar merger. Learn them once and you can use them everywhere.",
          how: [
            "<b>Time value of money (TVM):</b> money today is worth more than the same amount later, because money today can earn a return. Inflation and opportunity cost are the two reasons in the module summary.",
            "<b>Future value (FV)</b> moves a present sum forward at rate r for t periods.",
            "<b>Compounding</b> means returns earn more returns. Capital creates capital, but it needs time."
          ]
        },
        formula: [
          { label: "Future value", latex: "FV = PV \\times (1 + r)^{t}", where: ["\\(PV\\): present value", "\\(r\\): interest rate for each period", "\\(t\\): number of periods"] }
        ],
        example: {
          title: "$1,000 at 6% for one year",
          given: "PV = $1,000, r = 6%, t = 1.",
          steps: ["FV = 1,000 × (1 + 0.06)¹.", "FV = 1,000 × 1.06."],
          result: "FV = $1,060. Rs 1,00,000 today beats Rs 1,00,000 in one year for the same reason."
        },
        table: {
          headers: ["#", "Transcript", "Lesson summary"],
          rows: [
            ["1", "Time value of money", "Time value of money"],
            ["2", "Risk versus reward", "Risk-return trade-off"],
            ["3", "Diversification", "Diversification"],
            ["4", "Efficiency of financial markets", "Market efficiency"],
            ["5", "Principal-agent problem", "Cash flows"],
            ["6", "Trust and ethics", "Incentives and behaviour"]
          ]
        },
        pitfalls: [
          "The lesson summary replaces principles 5 and 6 with cash flows and incentives and behaviour. The transcript and the module summary use the list on the left.",
          "Instructor stress: invest early. The magic of compounding needs time and patience."
        ],
        connectsNote: "Week 7 owns time value of money, present value, and compounding, and uses them to price bonds."
      },
      {
        id: "w01-risk-reward",
        conceptIds: ["c.risk-return-tradeoff", "c.diversification"],
        heading: "Risk versus reward, and diversification",
        body: {
          what: [
            "<b>Risk</b> is uncertainty about the future outcome of a decision. More uncertainty means more risk.",
            "<b>Risk-return trade-off:</b> a rational investor accepts more risk only for a higher expected return.",
            "<b>Diversification</b> spreads money across many assets so that the extreme outcomes smooth out."
          ],
          why: "Different assets rarely do badly at the same time. Spreading money cuts overall risk without a proportional cut in expected return.",
          how: [
            "Compare the range of outcomes, not only the best case.",
            "With one concentrated investment, the result is good or bad, with little middle ground. Split it across two assets and the likely outcome moves to the middle.",
            "In the transcript's four-scenario table, diversification gives a 50% chance of a moderate $1,200 return."
          ]
        },
        visual: {
          widget: "line",
          title: "The business investment can return $0 to $2,400, the government security only $950 to $1,100",
          caption: "Worst and best outcomes of the two investments in the Six Principles lesson, on one dollar axis.",
          conceptIds: ["c.risk-return-tradeoff"],
          alt: "Line chart. The business investment runs from $0 in the worst case to $2,400 in the best case. The government security runs only from $950 to $1,100.",
          params: { x: ["Worst case", "Best case"], series: [{ label: "Business investment", values: [0, 2400], role: "risk" }, { label: "Government security", values: [950, 1100], role: "context" }], xLabel: "Case", yLabel: "Outcome ($)", yFormat: "num", digits: 0, points: true, emphasis: 0 }
        },
        pitfalls: [
          "Instructor stress: \"risk and return go hand in hand\" is the phrase to remember.",
          "Instructor stress: the course aims to answer one question: how do you split Rs 100 between equity, bonds, FD, and savings?"
        ],
        connectsNote: "Week 5 owns risk, return, and diversification and measures them with numbers."
      },
      {
        id: "w01-market-efficiency",
        conceptIds: ["c.market-efficiency"],
        heading: "Market efficiency",
        body: {
          what: "In an efficient market, prices reflect all available public information at any time.",
          why: "Many informed professionals hunt for mispriced securities. When they find one, they trade at once, and their trades correct the price.",
          how: [
            "Any edge from new information lasts a short time, because others act on the same news.",
            "Thus it is hard to beat the market again and again for a given level of risk.",
            "Three benefits: fair prices, high liquidity (you can buy and sell fast), and better allocation of resources."
          ]
        },
        visual: {
          widget: "bar",
          title: "Same companies, new information: the Sensex almost doubled in ten months",
          caption: "Sensex close on 23 March 2020 and the first cross of 50,000 on 21 January 2021, from the Price Discovery lesson.",
          conceptIds: ["c.market-efficiency", "c.price-discovery"],
          alt: "Bar chart. The Sensex was 25,981 on 23 March 2020 and 50,000 on 21 January 2021, a rise of about 92%.",
          params: { categories: ["23 Mar 2020", "21 Jan 2021"], values: [25981, 50000], role: "market", highlight: "21 Jan 2021", format: "num", digits: 0, xLabel: "Sensex level (index points)" }
        },
        pitfalls: [
          "The video dates the 25,981 low to 3 March 2020. The Sensex closed at 25,981 on 23 March 2020.",
          "Rise = (50,000 - 25,981) / 25,981 = 92%. The factories and workers did not change. Information and expectations did."
        ],
        connectsNote: "Week 4 splits efficiency into weak, semi-strong, and strong forms."
      },
      {
        id: "w01-agency-ethics",
        conceptIds: ["c.principal-agent-problem", "c.trust-and-ethics"],
        heading: "Principal-agent problem, and trust and ethics",
        body: {
          what: [
            "<b>Principal-agent problem:</b> shareholders (principals) want the highest return. Managers (agents) can chase higher pay, more power, or lower personal risk.",
            "<b>Trust and ethics:</b> customers, employees, investors, and society must believe that a firm is honest, fair, and legal."
          ],
          why: "When agents act for themselves, firm value falls. When trust breaks through fraud or misrepresentation, reputation goes, legal action follows, and the firm can collapse.",
          how: [
            "Align incentives: performance-linked pay, stock options, bonuses, and ownership stakes.",
            "A manager who holds shares gains when shareholders gain.",
            "Firms also owe safe products, fair working conditions, and legal conduct. Reputation is one of their most valuable assets.",
            "Governance and regulation bring ethics into the system."
          ]
        },
        visual: {
          widget: "mermaid",
          title: "Managers chase their own goals until incentives tie them to shareholders",
          caption: "The fifth principle of finance: the conflict, then the incentive fix.",
          conceptIds: ["c.principal-agent-problem"],
          alt: "Shareholders hire managers. Managers can chase pay, power, or low personal risk, and firm value falls. Performance pay and ownership align managers with shareholders.",
          code: "flowchart TD\n  SH[\"Shareholders hire managers\"] --> MG[\"Managers chase pay, power, low risk\"]\n  MG --> C[\"Firm value falls\"]\n  C -->|\"fix\"| F[\"Incentive pay and ownership\"]\n  F --> A[\"Managers act for shareholders\"]\n  class C risk\n  class SH,MG,F,A ctx"
        },
        pitfalls: [
          "The principals are the owners (shareholders), not the managers. The agent acts on behalf of the principal."
        ]
      },
      {
        id: "w01-debt-equity",
        conceptIds: ["c.debt-vs-equity"],
        heading: "Debt versus equity",
        body: {
          what: "Governments raise capital with debt. Businesses raise it with debt (borrow, then repay principal and interest) or equity (sell part ownership as shares).",
          why: "Debt is an obligation to repay, whatever the firm's results. Equity is ownership: shareholders share profits and growth but get no guaranteed payment.",
          how: [
            "Debt maturity: short-term under one year, intermediate-term one to ten years, long-term over ten years.",
            "Debt holders have a priority claim: they get paid before equity holders if the firm is in difficulty.",
            "Debt markets are larger than equity markets worldwide."
          ]
        },
        table: {
          headers: ["", "Debt (bonds)", "Equity (stock)"],
          rows: [
            ["Payments", "Fixed interest, principal", "Dividends if profitable"],
            ["Claim", "Priority: paid first", "Residual: paid last"],
            ["Maturity", "Yes", "None"],
            ["Voting rights", "No", "Yes"],
            ["Upside", "Fixed payments only", "Shares in growth"],
            ["Risk to the holder", "Lower", "Higher"]
          ]
        },
        pitfalls: [
          "Equity is riskier than debt because its return depends entirely on the firm's performance."
        ],
        connectsNote: "Week 3 treats stocks and bonds as instruments. Week 7 prices bonds."
      },
      {
        id: "w01-money-capital",
        conceptIds: ["c.money-market", "c.capital-market"],
        heading: "Money market versus capital market",
        body: {
          what: [
            "The <b>money market</b> deals in short-term debt with a maturity of one year or less.",
            "The <b>capital market</b> deals in instruments with longer maturities: long-term debt (bonds, mortgages) and equity (stocks)."
          ],
          why: "Short-term needs and long-term needs differ. A firm that must pay suppliers next month does not issue 20-year bonds.",
          how: [
            "Money market: high liquidity, low risk, low return, low price volatility.",
            "Governments, banks, and corporations use it for short-term funding and to park surplus funds.",
            "Capital market: funds homes, buildings, infrastructure, and long-term company projects.",
            "Insurers and pension funds invest there because they have long horizons and can carry more risk."
          ]
        },
        table: {
          headers: ["", "Money market", "Capital market"],
          rows: [
            ["Maturity", "One year or less", "More than one year"],
            ["Instruments", "Treasury bills, commercial paper", "Bonds, mortgages, stocks"],
            ["Risk and return", "Low", "Higher"],
            ["Typical use", "Short-term funding, parking cash", "Long-term investment"]
          ]
        },
        example: {
          title: "Where does a company go for funds?",
          steps: [
            "Short-term need: issue commercial paper in the money market.",
            "Long-term need: issue a corporate bond in the capital market.",
            "Or sell equity in an initial public offering (IPO) or a follow-on public offering."
          ],
          result: "The time horizon of the need picks the market."
        },
        pitfalls: [
          "The sources disagree on the boundary. L03 says \"one year or less\" for the money market. L04 says \"less than one year\" and gives the capital market \"one year or more\". Use one year as the dividing line."
        ],
        connectsNote: "Week 2 covers money market securities such as T-bills and commercial paper."
      },
      {
        id: "w01-primary-secondary",
        conceptIds: ["c.primary-market", "c.secondary-market"],
        heading: "Primary market versus secondary market",
        body: {
          what: [
            "In the <b>primary market</b>, securities are sold for the first time. The funds go directly to the issuer.",
            "In the <b>secondary market</b>, investors trade existing securities with each other. The issuer gets no funds."
          ],
          why: "The primary market raises fresh capital. The secondary market gives liquidity, daily price information, and a way to reallocate risk after the issue.",
          how: [
            "Primary: a company IPO or a new government bond issue. Investment banks help through underwriting.",
            "Secondary: brokers and dealers match buyers and sellers. The cash goes to the seller.",
            "Secondary prices signal how the issuer is doing. They decide how much the firm can raise in its next primary issue."
          ]
        },
        visual: {
          widget: "mermaid",
          title: "Only the primary market sends cash to the issuer",
          caption: "Where the money goes in each market.",
          conceptIds: ["c.primary-market", "c.secondary-market"],
          alt: "Two panels. In the primary market, investors pay cash to the issuer. In the secondary market, a buyer pays cash to another investor who sells.",
          code: "flowchart TD\n  subgraph P[\"Primary market\"]\n    direction TB\n    I1[\"Investors\"] -->|\"cash\"| CO[\"Issuer: firm or government\"]\n  end\n  subgraph S[\"Secondary market\"]\n    direction TB\n    B[\"Buyer\"] -->|\"cash\"| SE[\"Seller: an investor\"]\n  end\n  P ~~~ S\n  class CO ret\n  class I1,B,SE ctx"
        },
        pitfalls: [
          "Instructor stress: in an IPO the money goes directly to the company. On the stock market, investors trade among themselves.",
          "When you buy listed shares on an exchange, you buy from another investor, not from the company."
        ]
      },
      {
        id: "w01-exchange-otc",
        conceptIds: ["c.exchange-vs-otc"],
        heading: "Organised exchange versus OTC market",
        body: {
          what: "The secondary market works in two ways: an organised exchange or an over-the-counter (OTC) market.",
          why: "Retail investors need simple, standard products in one regulated place. Large institutions need flexible contracts to share and spread big risks.",
          how: [
            "Organised exchange: buyers and sellers meet in one central, regulated place.",
            "OTC market: dealers in different places trade from their own inventories, linked electronically. The result is a flexible, competitive market."
          ]
        },
        visual: {
          widget: "table",
          title: "Exchanges standardise for everyone, OTC markets customise for large players",
          caption: "Organised exchange and OTC market compared, from the Flow of Funds lesson and the module introduction.",
          conceptIds: ["c.exchange-vs-otc", "c.stock-exchange", "c.otc-market"],
          alt: "A comparison table. Exchanges are centralised, standardised, regulated, and open to retail investors. OTC markets are decentralised dealer networks with customised products used by large institutions.",
          headers: ["Feature", "Organised exchange", "OTC market"],
          rows: [
            ["Structure", "One central place", "Linked dealer network"],
            ["Products", "Standardised", "Customised"],
            ["Main users", "Retail and institutions", "Large firms, investment banks"],
            ["Instruments", "Large company stocks", "Government bonds, foreign exchange"]
          ]
        },
        pitfalls: [
          "The module introduction says that OTC markets \"are standardised\". This is a slip. OTC markets are customised. Exchanges are the standardised ones.",
          "Do not confuse OTC with unregulated or small. Government bonds and foreign exchange, two of the largest markets, trade OTC."
        ],
        connectsNote: "Week 4 covers exchanges and OTC dealer markets in detail."
      },
      {
        id: "w01-market-types",
        conceptIds: ["c.types-of-financial-markets"],
        heading: "Eight types of financial markets",
        body: {
          what: "The transcript sorts financial markets into eight categories by the instrument that they trade.",
          why: "Each market serves a specific purpose, a specific type of money, and a specific type of risk. Together they let capital reach every use.",
          how: [
            "Debt side: debt securities markets, debt markets, bond markets, mortgage markets.",
            "Equity side: equity securities markets, equity markets.",
            "Other: derivative markets and foreign exchange markets."
          ]
        },
        table: {
          headers: ["Market", "What trades there"],
          rows: [
            ["Debt securities markets", "Borrowing instruments such as Treasury bills and commercial paper"],
            ["Debt markets", "All fixed-income borrowing and lending"],
            ["Bond markets", "Long-term debt of governments and corporations"],
            ["Mortgage markets", "Loans secured on property: home and commercial property loans"],
            ["Equity securities markets", "Shares of listed companies"],
            ["Equity markets", "Venues such as stock exchanges where shares trade"],
            ["Derivative markets", "Contracts whose value comes from an underlying asset (stock, bond, commodity)"],
            ["Foreign exchange markets", "Currencies, for cross-border trade and investment"]
          ]
        },
        pitfalls: [
          "The lesson summary also lists commodity markets (gold, oil, agricultural goods). The transcript does not count them in the eight."
        ],
        connectsNote: "Weeks 9 and 10 cover derivative markets: options, futures, and hedging."
      },
      {
        id: "w01-investors",
        conceptIds: ["c.retail-investor", "c.institutional-investor", "c.government-investor", "c.foreign-investor", "c.market-maker"],
        heading: "Four types of investors",
        body: {
          what: "Four types of investors can own the same share for four different reasons: retail, institutional, government, and foreign investors.",
          why: "Each type has its own goals, scale, and risk preference. Their combined trades set prices and decide where capital goes.",
          how: [
            "<b>Retail investor</b> (individual investor): invests personal savings and bears the full result of each choice. Risk preference depends on age, income, and goals.",
            "<b>Institutional investor:</b> invests other people's money, not its own. This is the key difference. One large trade can move a price.",
            "<b>Government investor:</b> invests surplus public funds for safety and liquidity, not growth. Sovereign wealth funds are large examples.",
            "<b>Foreign investor:</b> crosses borders for geographic diversification and higher returns. Foreign institutional investors (FIIs) add capital, liquidity, and better price discovery, but a sudden exit moves prices and exchange rates.",
            "<b>Market maker</b> (lesson summary only): quotes buy and sell prices all the time so that trades happen smoothly."
          ]
        },
        example: {
          title: "One Infosys share at Rs 4,800, four owners",
          steps: [
            "Arjun, 24, invests Rs 5,000 of his first bonus through an app. Retail.",
            "HDFC Life, which manages Rs 2.5 lakh crore of policyholder money, buys for long-term stability. Institutional.",
            "A state government pension fund parks cash that it will not need for 20 years. Government.",
            "Singapore's sovereign wealth fund buys to diversify its national reserves across borders. Foreign."
          ],
          result: "Same company, same share, same price, four different goals."
        },
        visual: {
          widget: "table",
          title: "The key difference is whose money each investor manages",
          caption: "Whose money each of the four investor types manages, and its main goal.",
          conceptIds: ["c.retail-investor", "c.institutional-investor", "c.government-investor", "c.foreign-investor"],
          alt: "A comparison table. Retail investors use their own savings at small scale. Institutions manage other people's money at large scale. Governments seek safety. Foreign investors seek diversification and higher returns.",
          headers: ["Type", "Whose money", "Main goal"],
          rows: [
            ["Retail", "Own savings, small scale", "Wealth, retirement"],
            ["Institution", "Clients of insurers, pensions, funds", "Meet long-term payouts"],
            ["Government", "Surplus public funds", "Safety and liquidity"],
            ["Foreign", "Capital from abroad", "Spread risk, more return"]
          ]
        },
        pitfalls: [
          "Instructor stress: retail investors fall into get-rich-quick traps most often. They have little capital and little patience for compounding.",
          "Pension funds and insurers pick instruments whose maturities match their future payouts."
        ]
      },
      {
        id: "w01-flow-of-funds",
        conceptIds: ["c.flow-of-funds", "c.direct-finance", "c.indirect-finance"],
        heading: "Flow of funds: direct and indirect finance",
        body: {
          what: "The <b>flow of funds</b> moves money from lender-savers to borrower-spenders through the financial system.",
          why: "Lender-savers have surplus funds. Borrower-spenders need funds beyond their income. Without a working channel, good projects stay unfunded and savings sit idle.",
          how: [
            "Lender-savers and borrower-spenders are the same four groups: households, firms, governments, and foreigners.",
            "<b>Direct finance:</b> the borrower sells securities to lenders in financial markets. The securities are claims on the borrower's future income or assets.",
            "<b>Indirect finance:</b> a financial intermediary such as a bank collects funds from savers and lends them to borrowers.",
            "Most financing in the world is indirect. Thus intermediaries give corporations more funds than securities markets do."
          ]
        },
        visual: {
          widget: "mermaid",
          title: "Most money reaches borrowers through intermediaries, not markets",
          caption: "The two channels of the flow of funds. The route through intermediaries carries most of the money.",
          conceptIds: ["c.flow-of-funds", "c.direct-finance", "c.indirect-finance", "c.financial-intermediary"],
          alt: "Lender-savers send funds to borrower-spenders by two routes: directly through financial markets, or indirectly through financial intermediaries such as banks.",
          code: "flowchart TD\n  LS[\"Lender-savers\"] -->|\"direct\"| FM[\"Markets\"]\n  FM -->|\"funds\"| BS[\"Borrower-spenders\"]\n  LS -->|\"indirect\"| FI[\"Intermediaries\"]\n  FI -->|\"loans\"| BS\n  linkStyle 2,3 stroke-width:4px\n  class FI ret\n  class LS,FM,BS ctx"
        },
        example: {
          title: "September 2008: the flow stops",
          steps: [
            "Lehman Brothers files for bankruptcy, the largest in US history.",
            "Banks stop lending to each other.",
            "Firms with no link to Wall Street cannot get loans for payroll or inventory."
          ],
          result: "A crisis in US mortgage markets froze the flow of funds worldwide within days."
        },
        pitfalls: [
          "A company that sells its bonds to investors uses direct finance. A company that borrows from a bank uses indirect finance."
        ]
      },
      {
        id: "w01-intermediaries",
        conceptIds: ["c.financial-intermediary", "c.transaction-costs", "c.asset-transformation", "c.classification-of-intermediaries"],
        heading: "Financial intermediaries and the problems they solve",
        body: {
          what: "A <b>financial intermediary</b> (financial institution) such as a bank, NBFC, insurer, or mutual fund moves funds from savers to borrowers.",
          why: "Direct lending between strangers is slow, costly, and risky. Intermediaries solve three problems: transaction costs, risk, and asymmetric information.",
          how: [
            "<b>Transaction costs:</b> direct lending needs time, legal fees, and effort. Expertise and economies of scale cut the cost, so even small loans pay.",
            "<b>Asset transformation (risk):</b> borrow short, lend long. A bank takes short-term deposits and makes long-term loans.",
            "Depositors get a safe, liquid asset. The bank earns the spread between the return on its loans and the cost of its deposits.",
            "<b>Asymmetric information:</b> screening and monitoring. The next section explains both."
          ]
        },
        table: {
          headers: ["Category: source of funds", "Examples and uses of funds"],
          rows: [
            ["Depository institutions: deposits", "Commercial banks (business and consumer loans, government securities), savings and loan associations (mortgages), credit unions (consumer loans)"],
            ["Contractual savings institutions: premiums and contributions on long-term contracts", "Life insurers (corporate bonds, mortgages), property and casualty insurers (municipal and corporate bonds), pension funds (corporate bonds, equities)"],
            ["Investment intermediaries: shares or commercial paper", "Finance companies (consumer and business loans), mutual funds (stock and bond portfolios), money market mutual funds"]
          ]
        },
        pitfalls: [
          "Borrowing short and lending long earns the spread, but it also creates a mismatch. Week 2 shows how this becomes liquidity risk."
        ]
      },
      {
        id: "w01-asymmetric-info",
        conceptIds: ["c.asymmetric-information", "c.adverse-selection", "c.moral-hazard"],
        heading: "Asymmetric information: adverse selection and moral hazard",
        body: {
          what: "<b>Asymmetric information</b> means that one party to a deal, usually the borrower, knows more than the other.",
          why: "A lender cannot see everything about a borrower. This gap causes two problems, one before the loan and one after it.",
          how: [
            "<b>Adverse selection</b> (before the deal): the riskiest borrowers want loans most. A lender can lend to a bad risk without knowing it.",
            "Fix: <b>screening</b>. Check borrowers carefully before you lend.",
            "<b>Moral hazard</b> (after the deal): a borrower who has the money can take more risk than the lender would accept. Repayment becomes less likely.",
            "Fix: <b>monitoring</b>. Track how the borrower uses the funds."
          ]
        },
        visual: {
          widget: "mermaid",
          title: "Adverse selection strikes before the loan, moral hazard after it",
          caption: "The two problems of asymmetric information and the intermediary's fix for each.",
          conceptIds: ["c.asymmetric-information", "c.adverse-selection", "c.moral-hazard"],
          alt: "Asymmetric information leads to adverse selection before the loan, fixed by screening, and to moral hazard after the loan, fixed by monitoring.",
          code: "flowchart TD\n  A[\"Asymmetric information\"] --> AS[\"Adverse<br>selection<br>before\"]\n  A --> MH[\"Moral hazard<br>after\"]\n  AS -->|\"fix\"| SC[\"Screening\"]\n  MH -->|\"fix\"| MO[\"Monitoring\"]\n  class AS,MH risk\n  class A,SC,MO ctx"
        },
        example: {
          title: "Two borrowers at one bank",
          steps: [
            "A failing shop owner applies harder than a healthy one, because the need is urgent. This is adverse selection.",
            "The bank checks accounts and repayment history first. This is screening.",
            "A second borrower gets a loan for a machine but spends it on a risky side bet. This is moral hazard.",
            "The bank asks for regular statements. This is monitoring."
          ],
          result: "Screening works before the money goes out. Monitoring works after."
        },
        pitfalls: [
          "Remember the order: adverse selection = before, moral hazard = after."
        ]
      },
      {
        id: "w01-price-discovery",
        conceptIds: ["c.price-discovery", "c.bid-and-ask", "c.supply-demand-prices"],
        heading: "Price discovery: bid, ask, supply, and demand",
        body: {
          what: [
            "<b>Price discovery</b> is the process through which buyers and sellers interact to set the price of a security.",
            "The <b>bid</b> is the highest price a buyer will pay. The <b>ask</b> is the lowest price a seller will accept. A trade happens when they meet."
          ],
          why: "The price is the combined judgement of all participants, not the view of one analyst. Thus deep, liquid markets price more accurately than any single party.",
          how: [
            "New information (earnings, a rate change, a new outlook) makes investors revise their bids and asks. Prices adjust fast.",
            "<b>Supply and demand:</b> more demand pushes the price up. More supply (new shares, or holders who sell) pushes it down, unless demand rises too.",
            "A pension fund that buys a large block pushes the price up. An institution that sells bonds pushes their price down.",
            "Prices move until buyers and sellers reach a new equilibrium."
          ]
        },
        example: {
          title: "Bid Rs 500, ask Rs 505",
          given: "Buyer A bids Rs 500. Seller B asks Rs 505.",
          steps: [
            "The bid is below the ask, so no trade happens.",
            "The company reports strong earnings.",
            "Buyers raise their bids. Sellers lower their asks.",
            "Bids and asks meet at Rs 502, and a trade happens."
          ],
          result: "Rs 502 is the discovered price. Each trade refines the market's view of value."
        },
        visual: {
          widget: "line",
          title: "Bids rise and asks fall until they meet at Rs 502",
          caption: "The transcript example. The two middle steps are illustrative.",
          conceptIds: ["c.bid-and-ask", "c.price-discovery"],
          alt: "Two lines. The bid rises from Rs 500 to Rs 502. The ask falls from Rs 505 to Rs 502. The trade happens where they meet.",
          params: { x: ["Before news", "Earnings news", "Revised quotes", "Trade"], series: [{ label: "Bid", values: [500, 500, 501, 502], role: "return" }, { label: "Ask", values: [505, 504, 503, 502], role: "context" }], xLabel: "Step", yLabel: "Price (Rs)", yFormat: "rs", points: true, emphasis: 0 }
        },
        pitfalls: [
          "A price is set only when a trade happens. A bid or an ask alone is a quote, not a price."
        ],
        connectsNote: "Week 4 measures the gap between the bid and the ask as the bid-ask spread."
      },
      {
        id: "w01-pricing-link",
        conceptIds: ["c.secondary-primary-pricing-link", "c.price-discovery-allocation"],
        heading: "Secondary market prices guide primary issues",
        body: {
          what: "The price of a new issue is tied to secondary market prices of comparable securities, usually at a small discount.",
          why: "Secondary market pricing decides how much capital a firm can raise and at what cost. Accurate prices send capital to its most productive uses.",
          how: [
            "Shares: the secondary price tells the firm, its investment bank, and new investors what the share is worth.",
            "Bonds: rising secondary yields (falling prices) signal more risk, so the next bond issue costs more.",
            "<b>Resource allocation:</b> a well-run firm gets a higher share price and cheaper capital. A poorly run firm gets a lower price and costlier capital.",
            "Manipulation, opacity, or thin markets distort prices and misallocate capital. Thus regulators protect market integrity."
          ]
        },
        example: {
          title: "Shares at Rs 500, new issue at Rs 700?",
          given: "Existing shares trade at Rs 500 in the secondary market.",
          steps: [
            "The firm wants to issue new shares.",
            "Nobody pays Rs 700 for a new share when the same share costs Rs 500 on the exchange.",
            "The firm prices the new shares a little below Rs 500 to attract buyers."
          ],
          result: "The secondary price caps the primary price."
        },
        visual: {
          widget: "mermaid",
          title: "Secondary prices decide how much capital a firm can raise",
          caption: "The feedback loop between the secondary market and the primary market.",
          conceptIds: ["c.secondary-primary-pricing-link", "c.price-discovery-allocation"],
          alt: "Secondary trading sets the market price, and that price sets the price of new issues and the capital raised. Growth then brings new information back into trading.",
          code: "flowchart TD\n  T[\"Secondary market trading\"] --> P[\"Market price\"]\n  P --> N[\"Price of new issue\"]\n  N --> K[\"Capital raised\"]\n  K --> G[\"Growth and jobs\"]\n  G -->|\"news\"| T\n  class P mkt\n  class T,N,K,G ctx"
        },
        pitfalls: [
          "A higher bond yield means a lower bond price. Week 7 explains this inverse relationship."
        ]
      },
      {
        id: "w01-real-return",
        conceptIds: ["c.real-return", "c.inflation"],
        heading: "From the live class: real return and inflation",
        body: {
          what: [
            "<b>Inflation</b> is a rise in prices that cuts the purchasing power of money.",
            "<b>Real return</b> is the return left after taxes and inflation."
          ],
          why: "Your rupee balance can grow while you get poorer. If the after-tax return is below inflation, you lose purchasing power.",
          how: [
            "Take the tax off the nominal rate to get the after-tax return.",
            "Compare the after-tax return with the inflation rate.",
            "Inflation also explains part of the time value of money, and it is a factor in personal financial decisions."
          ]
        },
        formula: [
          { label: "After-tax return", latex: "r_{\\text{after tax}} = r\\,(1 - \\tau)", where: ["\\(r\\): nominal rate", "\\(\\tau\\): tax rate"] },
          { label: "Real return (approximate)", latex: "r_{\\text{real}} \\approx r_{\\text{after tax}} - \\pi", where: ["\\(\\pi\\): inflation rate"] }
        ],
        example: {
          title: "Poll 1: FD at 7%, tax 30%, inflation 5%",
          given: "Fixed deposit (FD) of Rs 100 on 1 January. Rate 7%. Tax on interest 30%. Prices rise 5%.",
          steps: [
            "After-tax return = 7% × (1 - 0.30) = 4.9%.",
            "At year end you have Rs 104.90.",
            "Goods that cost Rs 100 now cost Rs 105.",
            "Real return ≈ 4.9% - 5% = -0.1%. Exact: 104.90 / 105 - 1 = -0.095%."
          ],
          result: "You are not richer. You lose purchasing power although your balance grows."
        },
        visual: {
          widget: "bar",
          title: "After tax and inflation, the 7% FD returns -0.1%",
          caption: "The live-class poll. The highlighted real return is the after-tax return less inflation.",
          conceptIds: ["c.real-return", "c.inflation"],
          alt: "Bar chart. FD rate 7%, after-tax return 4.9%, inflation 5%, and real return -0.1%. The after-tax return is below inflation, so the real return is negative.",
          params: { categories: ["FD rate", "After-tax return", "Inflation", "Real return"], values: [7, 4.9, 5, -0.1], role: "risk", highlight: "Real return", format: "pct", digits: 1, xLabel: "Rate for one year (%)" }
        },
        pitfalls: [
          "Instructor stress: always compare a rate of return with the inflation rate. Nothing eats into purchasing power like inflation.",
          "Instructor stress: this needs only arithmetic, not finance. Taxes matter in real decisions, but the course seldom uses them.",
          "Instructor stress: rising inflation makes central banks raise interest rates. Economies are integrated, so the effect spills over to other countries.",
          "The lecture transcript says goods worth \"400 rupees\". The example means Rs 100."
        ],
        connectsNote: "Week 2 links inflation to monetary policy. Weeks 7 and 8 link it to interest rates and bond prices."
      },
      {
        id: "w01-risk-behaviour",
        conceptIds: ["c.risk-aversion", "c.behavioral-finance", "c.investment-vs-speculation"],
        heading: "From the live class: risk aversion, behaviour, and speculation",
        body: {
          what: [
            "<b>Risk aversion:</b> most people prefer certainty to uncertainty.",
            "<b>Behavioural finance</b> applies human psychology and biases to financial markets. It grew from Daniel Kahneman's behavioural economics.",
            "<b>Investment versus speculation:</b> quick money-making is speculation or gambling, not finance."
          ],
          why: "The same humans trade in stock markets and make economic policy. Their biases, such as overreaction and underreaction, can turn panic into a crash.",
          how: [
            "Poll: higher fixed pay or a bigger uncertain bonus? Most of the class chose fixed pay. That choice shows risk aversion.",
            "Reading: Kahneman's <i>Thinking, Fast and Slow</i>, with an AI assistant as a guide.",
            "Poll: a friend's app promises to double your money in one year. Gross domestic product (GDP) growth struggles to cross 8%, so a 100% return is not credible.",
            "Ask first about risk and the probability of the outcome. Returns must match macro factors: GDP growth, index returns, and bond rates."
          ]
        },
        visual: {
          widget: "mermaid",
          title: "Even the zero-risk rung loses money to inflation",
          caption: "The live-class risk ladder. Zero risk does not mean zero loss: cash loses value to inflation. The middle rungs are illustrative.",
          conceptIds: ["c.risk-return-tradeoff", "c.risk-aversion", "c.real-return"],
          alt: "A ladder from cash under the mattress, to a savings account, to fixed deposits and bonds, to stocks, to startup equity. Risk and expected return rise at each step. Cash has a negative real return.",
          code: "flowchart TD\n  M[\"Cash at home: negative real return\"] -->|\"more risk\"| SA[\"Savings account\"]\n  SA -->|\"more risk\"| FD[\"FD and bonds\"]\n  FD -->|\"more risk\"| ST[\"Stocks\"]\n  ST -->|\"more risk\"| SU[\"Startup equity\"]\n  class M risk\n  class SA,FD,ST,SU ctx"
        },
        pitfalls: [
          "Instructor stress: the double-your-money promise is the usual trap for retail investors. Ponzi schemes use the same promise.",
          "Instructor stress: after a loss, people defend their judgement and make a new prediction. Small losses then snowball into large ones.",
          "Markets did rise 1.5 to 2 times after some crashes (after 2008 and after COVID-19). Nobody predicted it, and nothing guaranteed it.",
          "An FD can never pay 100% in a year. Venture capital firms hope for 200% to 300% from startups, but only with large risk."
        ]
      },
      {
        id: "w01-two-pillars",
        conceptIds: ["c.two-pillars-of-finance"],
        heading: "From the live class: two pillars and a map of relationships",
        body: {
          what: "Finance has two pillars: investors, who supply capital, and firms, which use it. This course focuses on investors. The next course, Applied Financial Analytics, focuses on firms.",
          why: "Without investors, firms cannot act. Without firms, investors keep their money under the mattress. The two must coexist.",
          how: [
            "Investors deposit in banks, buy shares and bonds, take loans and insurance. Every student is one.",
            "The course goal is the relationships between terms, not the terms alone.",
            "Example chain: the RBI raises rates, a bank that holds long-term bonds loses money, and <a href=\"#c.duration\">duration</a> (Week 8) tells roughly how much.",
            "Example: derivatives behave like insurance. If you know insurance, you can learn derivatives (Weeks 9 and 10).",
            "Weeks 1 to 4 are mostly theory. Excel exercises start after Week 4."
          ]
        },
        visual: {
          widget: "mermaid",
          title: "Investors supply capital, firms use it, and neither works alone",
          caption: "The two pillars of finance from the closing slide of the live class.",
          conceptIds: ["c.two-pillars-of-finance", "c.flow-of-funds"],
          alt: "Investors send deposits and purchases of shares and bonds to banks and markets. Banks and markets pass loans and IPO money to firms. Firms pay interest and dividends back to investors.",
          code: "flowchart TD\n  INV[\"Investors: supply capital\"] -->|\"deposits, shares, bonds\"| CH[\"Banks and markets\"]\n  CH -->|\"loans, IPO money\"| FI[\"Firms: use capital\"]\n  FI -->|\"interest, dividends\"| INV\n  class INV ret\n  class CH,FI ctx"
        },
        pitfalls: [
          "Instructor stress: you know half the course if you can explain each term. The other half is how the terms connect, for example how diversification, risk and return, and mutual funds all lead to the efficient frontier."
        ],
        connectsNote: "The Connections view links each Week 1 idea to the week that develops it."
      }
    ]
  },
  quick: {
    keyIdeas: [
      "<b>Finance</b> is how people, firms, and governments get, spend, and manage money. The <b>three core financial decisions</b> are spend, save, and invest. Investing is what you do with saved money.",
      "The <b>financial environment</b> has six interdependent parts. The <b>layers of the financial system</b> run from policymakers down to investments.",
      "The <b>financial system</b> moves savings into investment. The <b>flow of funds</b> uses <b>direct finance</b> (markets) or <b>indirect finance</b> (a <b>financial intermediary</b>, the larger channel).",
      "The <b>three facets of finance</b>: markets and institutions, investments, financial management. A <b>financial market</b> is a venue where instruments trade.",
      "<b>Six principles of finance</b>: <b>time value of money</b>, <b>risk-return trade-off</b>, <b>diversification</b>, <b>market efficiency</b>, the <b>principal-agent problem</b>, trust and ethics.",
      "<b>Money market</b> (one year or less) versus <b>capital market</b>. <b>Primary market</b> (issuer gets the cash) versus <b>secondary market</b> (investors trade). Organised exchange versus <b>OTC market</b>. <b>Debt versus equity</b>: priority claim versus ownership with upside.",
      "A <b>retail investor</b> uses own savings. An <b>institutional investor</b> manages other people's money. Intermediaries cut costs, transform assets, and fight <b>asymmetric information</b>: screening for <b>adverse selection</b>, monitoring for <b>moral hazard</b>.",
      "<b>Price discovery</b>: a trade happens where <b>bid and ask</b> meet. <b>Secondary market prices guide primary issues</b>. Live class: compare every return with inflation to get the <b>real return</b>."
    ],
    formulas: [
      { label: "Future value", latex: "FV = PV \\times (1 + r)^{t}" },
      { label: "After-tax return", latex: "r_{\\text{after tax}} = r\\,(1 - \\tau)" },
      { label: "Real return (approximate)", latex: "r_{\\text{real}} \\approx r_{\\text{after tax}} - \\pi" }
    ],
    traps: [
      "OTC markets are customised, not standardised. The module introduction says \"standardised\" by mistake.",
      "In the secondary market the issuer gets no money. The cash goes to the selling investor.",
      "Adverse selection happens before the loan (fix: screening). Moral hazard happens after it (fix: monitoring).",
      "A 7% FD at 30% tax and 5% inflation has a negative real return.",
      "A promise to double money in one year is speculation, not investment."
    ],
    recall: [
      { q: "An FD pays 7%, tax on interest is 30%, and prices rise 5%. Are you richer after one year?", a: "No. After tax you earn 7% × 0.7 = 4.9%, below the 5% inflation. The real return is about -0.1%." },
      { q: "You buy Infosys shares on the NSE. Which market is this, and does Infosys get your money?", a: "The secondary market. The cash goes to the seller, not to Infosys." },
      { q: "A firm's shares trade at Rs 500. Can it sell new shares at Rs 700?", a: "No. Secondary market prices guide primary issues. The firm prices the new shares a little below Rs 500." },
      { q: "How does a bank deal with asymmetric information?", a: "It screens borrowers before the loan (adverse selection) and monitors them after it (moral hazard)." },
      { q: "You invest $1,000 at 6% for one year. What is the future value, and which principle does it show?", a: "FV = 1,000 × 1.06 = $1,060. This is the time value of money." }
    ]
  },
  chains: [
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
