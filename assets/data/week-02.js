// Week 2 notes. Author: group A worker. Sources: week-02/transcripts.md, lecture.txt, l05-l07 lesson HTML.
window.FIN_NOTES = window.FIN_NOTES || { weeks: {} };
window.FIN_NOTES.weeks["week-02"] = {
  week: 2,
  title: "Central Bank, Commercial Banks, and Investment Banks",
  module: "Markets and institutions",
  overview: "Who controls money, and how does money reach the firms that need it? This week starts with money and the central bank. It follows the policy rate and reserves through commercial banks that create credit. It ends with investment banks, which raise long-term capital through IPOs and run mergers and acquisitions.",
  bigIdea: "The central bank sets the price and the amount of money. Commercial banks multiply it through loans, and investment banks turn savings into long-term capital. A change at the top, such as a repo rate cut, travels through every layer to loans, prices, and bond values.",
  detailed: {
    sections: [
      {
        id: "w02-money",
        conceptIds: ["c.functions-of-money", "c.benefits-of-money", "c.evolution-of-money"],
        heading: "Money: what it does and how it evolved",
        body: {
          what: ["Money has three functions:", "<b>Medium of exchange:</b> you buy and sell without barter.", "<b>Unit of account:</b> one common measure of value.", "<b>Store of value:</b> it keeps purchasing power for later."],
          why: "Barter needs a <b>double coincidence of wants</b>: each side must want exactly what the other side has. Money removes this need, so any two people can trade.",
          how: [
            "<b>Five economic benefits:</b> lower transaction costs, no double coincidence of wants, more division of labour, the most liquid asset, and smooth markets.",
            "<b>Commodity money</b> came first: gold and silver with intrinsic value, but hard to carry.",
            "<b>Paper or fiat money</b> came next: legal tender that is light, but it needs trust in the issuer. In India, the issuer is the RBI.",
            "<b>Banking innovations</b> such as cheques cut the need for cash. Today, digital payments such as UPI replace cash for everyday purchases."
          ]
        },
        example: {
          title: "A Tuesday in 1850s rural Punjab",
          given: "A farmer has 50 kg of wheat and needs shoes. The cobbler needs cloth. The cloth merchant needs wheat, but only 20 kg.",
          steps: [
            "The cobbler does not want wheat, so the farmer cannot pay him.",
            "The merchant wants only 20 kg, so the full trade fails too.",
            "Nobody trades, and everyone goes home empty-handed.",
            "Add coins: the farmer sells wheat to anyone, then pays the cobbler in coins."
          ],
          result: "Money as a medium of exchange removes the matching problem."
        },
        table: {
          headers: ["Stage (example)", "Strength", "Weakness"],
          rows: [
            ["Commodity money (gold)", "Intrinsic value", "Hard to carry"],
            ["Fiat money (rupee notes)", "Light, convenient", "Needs trust in the issuer"],
            ["Banking innovations (cheques)", "Less cash, safer", "Needs a bank"],
            ["Digital payments (UPI)", "Fast, everyday use", "Needs the network"]
          ]
        },
        pitfalls: [
          "Fiat money has no intrinsic value. Its value rests on trust in the issuer, which is why the central bank matters.",
          "Money is the most liquid asset. Liquidity is the ease of turning an asset into spending power without loss."
        ]
      },
      {
        id: "w02-central-bank",
        conceptIds: ["c.central-bank", "c.rbi", "c.central-bank-objectives"],
        heading: "The central bank and its three objectives",
        body: {
          what: "The <b>central bank</b> is the apex institution of the monetary system and of financial stability. In India, the central bank is the <b>Reserve Bank of India (RBI)</b>.",
          why: "Money works only if people trust it and banks stay sound. One institution must issue the currency, set the price of money, and stop panics.",
          how: [
            "The central bank issues currency.",
            "It acts as banker to the government and to commercial banks.",
            "It sets monetary policy through money supply and policy rates.",
            "It regulates and supervises banks, and it acts as lender of last resort in a crisis.",
            "<b>Three objectives:</b> economic growth, price stability, and full employment. The central bank balances all three."
          ]
        },
        table: {
          headers: ["Objective", "Aim", "Why it matters"],
          rows: [
            ["Economic growth", "Firms invest, GDP rises", "Growth without inflation"],
            ["Price stability", "Inflation in check", "Keeps purchasing power"],
            ["Full employment", "Work for most who want it", "Uses human capital"]
          ]
        },
        pitfalls: [
          "The three objectives conflict. More growth can raise inflation, and lower inflation can slow growth. Managing this tension is the main task of monetary policy.",
          "The RBI is the regulator of banks. The Securities and Exchange Board of India (SEBI) is the regulator of securities markets and of investment banks (week 4)."
        ],
        connectsNote: "Week 1 put the central bank at the top of the financial system. This week shows the tools that it uses."
      },
      {
        id: "w02-money-market",
        conceptIds: ["c.money-market-securities", "c.treasury-bill", "c.commercial-paper", "c.certificate-of-deposit", "c.bankers-acceptance", "c.repurchase-agreement", "c.federal-funds"],
        heading: "Money market securities",
        body: {
          what: "<b>Money market securities</b> are low-risk, highly liquid debt instruments with a maturity of one year or less.",
          why: "Governments, firms, and banks need cash for days or months. Investors need a safe place to park spare cash for the same short time.",
          how: [
            "Compare each instrument on four points: who issues it, its maturity, who holds it, and how active its secondary market is.",
            "Together, these six instruments form the core of the money market (week 1)."
          ]
        },
        table: {
          headers: ["Instrument", "Issuer", "Maturity"],
          rows: [
            ["Treasury bill (T-bill)", "Government", "91 days to 1 year"],
            ["Commercial paper", "Large firms, unsecured", "1 day to 9 months"],
            ["Negotiable certificate of deposit (CD)", "Banks", "Up to 1 year"],
            ["Bankers' acceptance", "Trade draft that a bank guarantees", "Up to 6 months"],
            ["Repurchase agreement (repo)", "Seller who agrees to buy back", "Up to 1 year"],
            ["Federal funds", "Banks lend to each other", "1 day to 1 week"]
          ]
        },
        visual: {
          widget: "table",
          title: "T-bills and bankers' acceptances trade actively, federal funds do not trade",
          caption: "Who holds each money market security, and how active its secondary market is.",
          conceptIds: ["c.money-market-securities", "c.treasury-bill", "c.bankers-acceptance", "c.federal-funds"],
          alt: "T-bills and bankers' acceptances have highly active secondary markets. Commercial paper is moderate and CDs are low. Repos generally have none, and federal funds have none.",
          headers: ["Instrument", "Main holders", "Secondary market"],
          rows: [
            ["T-bill", "Individuals, firms, institutions", "Highly active"],
            ["Commercial paper", "Firms, institutions", "Moderate"],
            ["Negotiable CD", "Business firms", "Low"],
            ["Bankers' acceptance", "Business firms", "Highly active"],
            ["Repo", "Firms, institutions", "Generally none"],
            ["Federal funds", "Banks", "None"]
          ]
        },
        pitfalls: [
          "The video describes US T-bills. In India, the RBI issues T-bills for the Government of India. Week 5 uses the 91-day T-bill yield as a risk-free rate.",
          "Do not mix up the repo instrument and the repo rate. The repo rate is the RBI policy rate at which banks borrow reserves.",
          "Commercial paper is unsecured. Large firms and financial institutions issue it on the strength of their name."
        ]
      },
      {
        id: "w02-money-supply",
        conceptIds: ["c.money-supply-measures", "c.quantity-theory-of-money", "c.monetarist-vs-keynesian"],
        heading: "Money supply, the quantity theory, and two transmission views",
        body: {
          what: [
            "<b>Money supply measures (M1, M2, M3)</b> count money in layers of liquidity. M1 is the narrowest. Each wider measure adds a less liquid part.",
            "The <b>quantity theory of money</b> says that total spending equals nominal GDP, which equals real output times the price level."
          ],
          why: "The central bank must measure money before it can steer money. The RBI uses these aggregates to make monetary policy.",
          how: [
            "<b>Monetarists:</b> more money raises nominal GDP directly. If real output is near capacity, the price level rises.",
            "<b>Keynesians:</b> more money first lowers interest rates. Lower rates raise investment and consumption, and then GDP.",
            "The RBI controls money supply and policy rates to influence output, prices, and inflation."
          ]
        },
        formula: [
          { label: "M1", latex: "M1 = \\text{currency in circulation} + \\text{demand deposits}" },
          { label: "M2", latex: "M2 = M1 + \\text{savings deposits} + \\text{small time deposits}" },
          { label: "M3", latex: "M3 = M2 + \\text{large deposits} + \\text{institutional funds}", where: ["Institutional funds: institutional money market funds"] },
          { label: "Quantity theory of money", latex: "MS \\times VM = GDP = RO \\times PL", where: ["\\(MS\\): money supply", "\\(VM\\): velocity of money, how fast money circulates", "\\(RO\\): real output", "\\(PL\\): price level"] }
        ],
        example: {
          title: "More money near full capacity (illustrative numbers)",
          given: "MS = Rs 200, VM = 5, real output RO = 100 units. Output cannot grow.",
          steps: [
            "Spending = 200 × 5 = Rs 1,000 = GDP.",
            "Price level PL = 1,000 / 100 = Rs 10 a unit.",
            "Money supply rises 10% to Rs 220. VM and RO stay the same.",
            "New GDP = 220 × 5 = Rs 1,100. New PL = 1,100 / 100 = Rs 11."
          ],
          result: "With output fixed, 10% more money gives a 10% higher price level. This is the monetarist view near capacity."
        },
        visual: {
          widget: "mermaid",
          title: "Both schools end at GDP, but Keynesians route money through interest rates",
          caption: "Two views of how a rise in the money supply reaches the economy.",
          conceptIds: ["c.monetarist-vs-keynesian", "c.quantity-theory-of-money"],
          alt: "A rise in money supply goes straight to nominal GDP in the monetarist view. In the Keynesian view it first lowers interest rates, which raise investment and consumption and then GDP. Near capacity, higher GDP means a higher price level.",
          code: "flowchart TD\n  M[\"Money supply rises\"] -->|\"Monetarist: direct\"| G[\"Nominal GDP rises\"]\n  M -->|\"Keynesian\"| R[\"Interest rates fall\"]\n  R --> I[\"Investment, consumption rise\"]\n  I --> G\n  G -->|\"Output near capacity\"| P[\"Price level rises\"]\n  class M ret\n  class R,I,G,P ctx"
        },
        pitfalls: [
          "M1 is the narrowest measure and M3 the broadest. Each step adds a less liquid component.",
          "Velocity is how many times one rupee is spent in a period. It is not a growth rate."
        ]
      },
      {
        id: "w02-policy-tools",
        conceptIds: ["c.monetary-policy", "c.open-market-operations", "c.bank-discount-rate", "c.repo-rate"],
        heading: "Monetary policy and its three tools",
        body: {
          what: "<b>Monetary policy</b> is how the central bank manages money supply and interest rates to reach its objectives. It has three core tools.",
          why: "The central bank cannot order firms to invest or households to spend. It changes the cost and the amount of money, and banks pass the change on.",
          how: [
            "<b>Open market operations (OMO):</b> the central bank buys or sells government securities. Purchases inject money and sales absorb it. OMO is the most frequently used tool.",
            "<b>Discount rate:</b> the rate at which banks borrow from the central bank. A higher rate means banks borrow less. The rate also signals the policy direction and moves the whole rate structure.",
            "<b>Repo rate:</b> India's policy rate, the rate at which banks borrow reserves from the RBI. A lower repo rate means cheaper credit and more lending.",
            "<b>Reserve requirement:</b> the minimum fraction of deposits that banks must hold. See the credit creation section below."
          ]
        },
        table: {
          headers: ["Tool", "Works through", "Note"],
          rows: [
            ["Open market operations", "Monetary base", "Most used, fast, reversible"],
            ["Discount rate", "Monetary base, plus a signal", "In this course, India's repo rate plays this role"],
            ["Reserve requirement", "Money multiplier", "Hits all banks at once"]
          ]
        },
        example: {
          title: "The RBI repo cuts in COVID-19",
          given: "Repo rate before COVID-19: 5.15%. Repo rate after two cuts in 2020: 4%.",
          steps: [
            "Cut 1, 27 March 2020: 5.15% to 4.40% (75 basis points).",
            "Cut 2, 22 May 2020: 4.40% to 4.00% (40 basis points).",
            "Total = 5.15% - 4.00% = 1.15 percentage points (115 basis points).",
            "Cheaper reserves let banks lend at lower rates, which injects liquidity."
          ],
          result: "Two rate decisions lowered the cost of money for every bank at once."
        },
        pitfalls: [
          "This week's <b>discount rate</b> is the central bank lending rate. Week 6 uses \"discount rate\" for the valuation rate in present value. They are different ideas.",
          "All three tools aim at one destination: control of the money supply. They differ in mechanism, not in goal.",
          "The video gives the total, 5.15% to 4%. The RBI made the cut in two steps. Week 1 shows the first step."
        ]
      },
      {
        id: "w02-policy-direction",
        conceptIds: ["c.expansionary-monetary-policy", "c.contractionary-monetary-policy"],
        heading: "Accelerator or brake: expansionary and contractionary policy",
        body: {
          what: "<b>Expansionary monetary policy</b> presses the accelerator: more money, lower rates. <b>Contractionary monetary policy</b> presses the brake: less money, higher rates.",
          why: "A slowdown needs more spending to support growth and jobs. An overheating economy needs less spending to slow inflation.",
          how: [
            "Expansionary: money supply up, rates down, borrowing cheaper, spending and investment up, growth and jobs up.",
            "Contractionary: money supply down, rates up, borrowing dearer, spending down, inflation cools.",
            "Both directions use the same three tools. Only the direction of use changes.",
            "Coordinated use in a slowdown: lower the reserve ratio, lower the rate, and buy bonds. In overheating: raise the ratio, raise the rate, and sell bonds."
          ]
        },
        table: {
          headers: ["", "Expansionary", "Contractionary"],
          rows: [
            ["Money supply", "Increases", "Decreases"],
            ["Rates", "Fall", "Rise"],
            ["Aim", "Growth and jobs", "Cool inflation"],
            ["Tools", "Lower ratio and rate, buy bonds", "Raise ratio and rate, sell bonds"],
            ["Case", "RBI repo 5.15% to 4% in two cuts, 2020", "US Fed hikes against high inflation, 2022 to 2023"]
          ]
        },
        visual: {
          widget: "mermaid",
          title: "One repo rate cut reaches loans, spending, prices, and bond values",
          caption: "The transmission chain of an RBI repo rate cut. A hike runs the same chain in reverse.",
          conceptIds: ["c.repo-rate", "c.expansionary-monetary-policy", "c.monetary-policy"],
          alt: "An RBI repo cut makes reserves cheaper and loan rates fall. Firms and households borrow and spend more, so growth rises and later inflation pressure builds. On a second branch, bond yields fall and bond prices rise.",
          code: "flowchart TD\n  A[\"RBI cuts repo rate\"] --> B[\"Cheaper<br>reserves\"]\n  B --> C[\"Loan rates<br>fall\"]\n  C --> D[\"More<br>spending\"]\n  D --> E[\"Growth, later<br>inflation\"]\n  A --> F[\"Yields<br>fall\"]\n  F --> G[\"Bond prices<br>rise\"]\n  class A ret\n  class B,C,D,E,F,G ctx"
        },
        pitfalls: [
          "Bondholders feel policy too. A rate cut lowers yields and raises the price of existing bonds. A hike does the opposite. Week 7 explains the inverse price-yield relationship.",
          "Expansionary is not always good. Too much stimulus fuels inflation, which the central bank must then fight with the brake."
        ],
        connectsNote: "This chain is the thread to later weeks. The policy rate moves the risk-free rate (week 5), bond yields and prices (week 7), and bond interest rate risk (week 8)."
      },
      {
        id: "w02-base-multiplier",
        conceptIds: ["c.monetary-base", "c.money-multiplier", "c.six-central-bank-actions"],
        heading: "Monetary base versus money multiplier: the six actions",
        body: {
          what: [
            "The <b>monetary base</b> is currency in circulation plus bank reserves held at the central bank. Only the central bank can change it.",
            "The <b>money multiplier</b> shows how much the banking system expands the base through lending cycles."
          ],
          why: "The tools reach the money supply by two different routes. You must know which route each tool takes.",
          how: [
            "OMO and the discount rate change the monetary base. Every rupee that the central bank injects shows up in the base at once.",
            "The reserve requirement changes the multiplier. A higher requirement means a smaller multiplier.",
            "Key distinction: reserve requirements change what the system can multiply. OMO and the discount rate change what there is to multiply.",
            "Three actions expand the money supply and three contract it. The outcomes are symmetrical."
          ]
        },
        formula: [
          { label: "Monetary base", latex: "MB = \\text{currency in circulation} + \\text{reserves}", where: ["\\(MB\\): monetary base", "Reserves: the reserves that banks hold"] },
          { label: "Money multiplier", latex: "MM = \\frac{1}{\\text{reserve ratio}}" }
        ],
        visual: {
          widget: "table",
          title: "Three actions expand the money supply and three contract it",
          caption: "The six central bank actions traced through the base or the multiplier to the money supply.",
          conceptIds: ["c.six-central-bank-actions", "c.monetary-base", "c.money-multiplier"],
          alt: "A lower discount rate, a lower reserve requirement, and open market purchases expand the money supply. A higher discount rate, a higher reserve requirement, and open market sales contract it.",
          headers: ["Action", "Works through", "Money supply"],
          rows: [
            ["Discount rate up", "Base shrinks", "Decreases (contractionary)"],
            ["Discount rate down", "Base expands", "Increases (expansionary)"],
            ["Reserve requirement up", "Multiplier falls", "Decreases (contractionary)"],
            ["Reserve requirement down", "Multiplier rises", "Increases (expansionary)"],
            ["Open market purchase", "Base increases", "Increases (expansionary)"],
            ["Open market sale", "Base decreases", "Decreases (contractionary)"]
          ]
        },
        pitfalls: [
          "The reserve requirement does not change the monetary base. It works only through the multiplier.",
          "<b>Leakage</b>, such as extra reserves that banks choose to hold, makes the real multiplier smaller than 1 / reserve ratio."
        ]
      },
      {
        id: "w02-inflation-targeting",
        conceptIds: ["c.inflation-targeting"],
        heading: "Explicit inflation targeting",
        body: {
          what: "Under <b>explicit inflation targeting</b>, the central bank declares a precise inflation target in public. It must explain any sustained miss and act to correct it.",
          why: "Inflation depends on what people expect. A credible target anchors expectations, so wages, prices, and contracts build in low inflation.",
          how: [
            "<b>Public commitment:</b> the target makes policy intentions clear to every market participant.",
            "<b>Accountability:</b> a sustained deviation needs a public explanation and corrective action.",
            "<b>Anchored expectations:</b> households and firms use the target in wage talks, prices, and long-term contracts.",
            "<b>Self-fulfilling stability:</b> people behave in ways that produce low inflation, and belief itself reduces volatility."
          ]
        },
        example: {
          title: "Reading the RBI target",
          given: "Target 4%, band 2% to 6%.",
          steps: [
            "Inflation of 5.5% is above target but inside the band.",
            "Inflation of 6.5% is outside the band for a sustained period.",
            "The RBI must then explain the miss and act, for example with contractionary policy."
          ],
          result: "The band gives flexibility. The 4% target gives clarity."
        },
        pitfalls: [
          "The target is 4%, not \"2% to 6%\". The band is the tolerance around the target.",
          "The framework works through credibility. If markets stop believing the RBI, the anchor fails."
        ]
      },
      {
        id: "w02-financial-stability",
        conceptIds: ["c.financial-stability", "c.lender-of-last-resort"],
        heading: "Financial stability and the lender of last resort",
        body: {
          what: [
            "<b>Financial stability</b> is a co-mandate of the central bank, as central as inflation.",
            "As <b>lender of last resort</b>, the central bank gives emergency liquidity to institutions that are illiquid but not insolvent."
          ],
          why: "Crises spread beyond banks: credit freezes, funds stop reaching their best uses, asset prices collapse, and the damage lasts for years. Rate cuts alone cannot fix a collapsed system.",
          how: [
            "Monitor <b>systemic risk</b>: the links across the financial system that show fragility.",
            "Act as lender of last resort: a bridge, not a bailout.",
            "Act as market stabiliser: intervene to stop panic and fire sales.",
            "Supervise banks for enough capital and prudent risk management."
          ]
        },
        table: {
          headers: ["", "Illiquid bank", "Insolvent bank"],
          rows: [
            ["Problem", "Short of cash today", "Owes more than it owns"],
            ["Response", "Emergency loan: a bridge", "No rescue: not a bailout"],
            ["Goal", "Stop a run from spreading", "Do not reward reckless risk"]
          ]
        },
        example: {
          title: "October 2008: the US Federal Reserve",
          given: "Banks stopped lending to each other. Credit froze. Companies could not make payroll.",
          steps: [
            "The Fed cut interest rates.",
            "It extended emergency credit to banks.",
            "It bought toxic assets from balance sheets.",
            "It injected liquidity on an unprecedented scale."
          ],
          result: "These actions are widely credited with preventing a second Great Depression."
        },
        pitfalls: [
          "Support must be conditional. Unconditional rescues cause <b>moral hazard</b>: banks take reckless risks because they expect a rescue.",
          "Illiquid is not insolvent. The lender of last resort lends against a temporary cash shortage only."
        ]
      },
      {
        id: "w02-commercial-bank",
        conceptIds: ["c.commercial-bank", "c.bank-balance-sheet"],
        heading: "The commercial bank and its balance sheet",
        body: {
          what: "A <b>commercial bank</b> accepts deposits from the public and gives loans to households and businesses. It is the financial intermediary that most people use every day.",
          why: "Savers want safety and access. Borrowers want large, long loans. The bank bridges both sides and finances economic activity.",
          how: [
            "<b>Five core functions:</b> channel funds from savers to borrowers, finance economic activity, give other services (payments, remittances, advisory), generate profit, and perform intermediation.",
            "Intermediation transforms risk, maturity, and denomination for both sides.",
            "All five functions rest on one equation: total assets = total liabilities + capital.",
            "Deposits and borrowings are liabilities. Loans, investments, and reserves are assets."
          ]
        },
        formula: [
          { label: "Bank balance sheet equation", latex: "\\text{Total assets} = \\text{Total liabilities} + \\text{Capital}" }
        ],
        example: {
          title: "A small bank balance sheet (illustrative)",
          given: "Deposits Rs 90 crore, owners' capital Rs 10 crore. The bank keeps Rs 10 crore as reserves, lends Rs 70 crore, and invests Rs 20 crore.",
          steps: [
            "Liabilities + capital = 90 + 10 = Rs 100 crore.",
            "Assets = reserves 10 + loans 70 + investments 20 = Rs 100 crore."
          ],
          result: "Both sides equal Rs 100 crore. Every rupee that the bank holds came from depositors or owners."
        },
        table: {
          headers: ["Assets (Rs crore)", "Liabilities and capital (Rs crore)"],
          rows: [
            ["Reserves 10", "Deposits 90"],
            ["Loans 70", "Capital 10"],
            ["Investments 20", ""],
            ["<b>Total 100</b>", "<b>Total 100</b>"]
          ]
        },
        visual: {
          widget: "mermaid",
          title: "Every deposit becomes a loan that funds growth",
          caption: "The intermediation chain of a commercial bank, from savers to GDP.",
          conceptIds: ["c.commercial-bank", "c.financial-intermediary"],
          alt: "Savers deposit funds, the bank's liabilities rise, the bank turns them into loans and investments for firms, students, and consumers, and output and GDP grow.",
          code: "flowchart TD\n  A[\"Savers deposit\"] --> B[\"Bank: liabilities rise\"]\n  B --> C[\"Loans and investments\"]\n  C --> D[\"Firms, students, consumers\"]\n  D --> E[\"Output and GDP grow\"]\n  class B ret\n  class A,C,D,E ctx"
        },
        pitfalls: [
          "A deposit is a liability of the bank, not an asset. The bank owes the money to you.",
          "Your Rs 10,000 salary deposit at SBI does not sit in the vault. Part funds a crop loan, part funds a startup, and only a fraction stays as reserves."
        ]
      },
      {
        id: "w02-spread",
        conceptIds: ["c.interest-spread", "c.maturity-mismatch"],
        heading: "Borrow short, lend long: the spread and its risk",
        body: {
          what: [
            "The <b>interest spread (net interest margin)</b> is the gap between the rate on loans and the rate on deposits.",
            "<b>Maturity mismatch</b> is the gap between short deposits and long loans. It creates <b>liquidity risk</b>."
          ],
          why: "The spread is the core of bank profit and the reason to intermediate. But depositors can withdraw before loans come back.",
          how: [
            "Borrow short: deposits repayable on demand or within weeks.",
            "Lend long: home loans, infrastructure, and project finance for 5, 15, or 30 years.",
            "The central bank fixes a fraction of each deposit as <b>required reserves</b>. The rest, the <b>excess reserves</b>, is the lending fuel.",
            "Manage the mismatch with reserves and liquid assets."
          ]
        },
        example: {
          title: "Net interest income of a bank (illustrative)",
          given: "Deposits Rs 100 crore at 6%. Reserves Rs 10 crore earn nothing. Loans Rs 90 crore at 10%.",
          steps: [
            "Interest earned = 90 × 10% = Rs 9 crore.",
            "Interest paid = 100 × 6% = Rs 6 crore.",
            "Net interest income = 9 - 6 = Rs 3 crore.",
            "The rate spread is 10% - 6% = 4 percentage points."
          ],
          result: "Net interest income is Rs 3 crore. Reserves earn nothing, so profit is below 4% of deposits."
        },
        pitfalls: [
          "The same act, borrowing short to lend long, creates both the profit and the liquidity risk.",
          "Rate rises also hurt a bank that holds long assets. Week 8 shows this with the Silicon Valley Bank collapse.",
          "The spread is 10% - 6% = 4 points. The net interest margin is net interest income over earning assets: 3 / 90 = 3.33%."
        ]
      },
      {
        id: "w02-lending-management",
        conceptIds: ["c.five-cs-of-credit", "c.bank-management"],
        heading: "Screening loans and managing the bank",
        body: {
          what: [
            "The <b>five Cs of credit</b> are the screen that banks use to judge borrower default risk.",
            "The <b>five dimensions of bank management</b> are liquidity, assets, liabilities, capital adequacy, and risk."
          ],
          why: "A bank lends other people's money. A bad loan hurts depositors, so the bank must screen each borrower and manage its whole balance sheet.",
          how: [
            "Judge all five Cs together. A weakness in any one can make an attractive loan unviable.",
            "Treat the five management dimensions as five views of one balance sheet. Never manage one alone."
          ]
        },
        table: {
          headers: ["Five Cs", "Question the bank asks"],
          rows: [
            ["Character", "Does the track record show willingness to repay past debts?"],
            ["Capacity", "Is income and cash flow enough to service the loan?"],
            ["Collateral", "Which assets can the bank seize and sell if the borrower defaults?"],
            ["Conditions", "How do the economy, the industry cycle, and the loan purpose affect risk?"],
            ["Capital", "How much of the borrower's own money is at stake?"]
          ]
        },
        example: {
          title: "Five dimensions of bank management",
          steps: [
            "<b>Liquidity:</b> hold cash and high-quality liquid assets (HQLA) to meet withdrawals. Regulators set a minimum.",
            "<b>Assets:</b> choose low-risk borrowers and diversify lending.",
            "<b>Liabilities:</b> raise deposits and borrowings at the lowest cost.",
            "<b>Capital adequacy:</b> keep equity above the minimum capital adequacy ratio (CAR) under Basel III.",
            "<b>Risk:</b> manage credit risk (covenants, provisions) and interest rate risk (hedges that protect the margin)."
          ],
          result: "The bank stays liquid, solvent, and profitable at the same time."
        },
        pitfalls: [
          "A higher borrower stake (capital) signals commitment and reduces moral hazard.",
          "Collateral does not replace capacity. A bank wants repayment from cash flow, not a forced sale of assets."
        ]
      },
      {
        id: "w02-off-balance-sheet",
        conceptIds: ["c.off-balance-sheet-activities", "c.value-at-risk", "c.stress-testing"],
        heading: "Off-balance sheet activities, VaR, and stress testing",
        body: {
          what: "<b>Off-balance sheet activities</b> are commitments and contingencies that are not assets or liabilities in normal conditions. They earn fees without lending the bank's own funds.",
          why: "Spreads get thin in competitive markets. Fees diversify revenue and serve multinational clients that need guarantees and hedges.",
          how: [
            "<b>Loan sales:</b> make loans, then sell them (securitisation). The bank earns fees and removes the credit risk.",
            "<b>Fee-based services:</b> foreign exchange, loan commitments, bank guarantees, letters of credit, standby credit lines.",
            "<b>Trading and risk management:</b> derivatives, futures, options, swaps, and FX trading, for profit and for hedges.",
            "Control the risk with <b>value at risk (VaR)</b>, <b>stress testing</b>, internal controls, and joint oversight."
          ]
        },
        table: {
          headers: ["", "On-balance sheet", "Off-balance sheet"],
          rows: [
            ["On the sheet?", "Yes", "No: contingent only"],
            ["Revenue", "Net interest margin", "Fees, trading gains"],
            ["Main risk", "Credit, liquidity", "Market, operational"],
            ["Capital", "Yes: ratios", "Little or none upfront"],
            ["Examples", "Deposits, loans, reserves", "Guarantees, FX, swaps, loan sales"],
            ["Controls", "Capital adequacy ratio", "VaR, stress tests, position caps"]
          ]
        },
        example: {
          title: "Reading a VaR number (illustrative)",
          given: "One-day VaR at 99% confidence = Rs 10 crore.",
          steps: [
            "Under normal market conditions, the bank expects to lose no more than Rs 10 crore in one day.",
            "This holds on about 99 days out of 100.",
            "On the remaining 1 day in 100, the loss can be larger. VaR does not say by how much."
          ],
          result: "Stress tests fill this gap with extreme but plausible scenarios: crashes, rate shocks, and credit crises."
        },
        pitfalls: [
          "Off-balance sheet does not mean risk-free. Counterparties can default, and derivative prices can move.",
          "VaR underestimates tail losses by design. That is the reason banks add stress testing."
        ]
      },
      {
        id: "w02-credit-creation",
        conceptIds: ["c.credit-creation", "c.reserve-requirement", "c.money-multiplier", "c.ex-credit-creation-chain"],
        heading: "Deposits and credit creation",
        body: {
          what: [
            "<b>Credit creation:</b> banks keep a fraction of each deposit as reserves and lend the rest. The loan is spent and comes back as a new deposit in another bank.",
            "The <b>reserve requirement</b> is the minimum fraction of each deposit that a bank must hold as cash in the vault or at the central bank. It cannot be lent."
          ],
          why: [
            "Credit creation is how the banking system grows the money supply far beyond the first deposit. Nobody prints the new money.",
            "The reserve requirement is the brake. It protects liquidity, prevents over-lending, and breaks the chain of panic in a bank run."
          ],
          how: [
            "Deposit arrives. The bank keeps the required fraction and lends the rest.",
            "The borrower spends the loan. It lands as a deposit in the next bank.",
            "Each round is smaller by the reserve ratio. The rounds add up to the initial deposit times the money multiplier.",
            "The RBI sets the requirement. A change hits every commercial bank at once."
          ]
        },
        formula: [
          { label: "Money multiplier", latex: "MM = \\frac{1}{\\text{reserve ratio}}" },
          { label: "Total deposits", latex: "\\text{Total deposits} = \\text{initial deposit} \\times MM" },
          { label: "New money created", latex: "\\text{New money} = \\text{total deposits} - \\text{initial deposit}" }
        ],
        example: {
          title: "Rs 100 at a 10% reserve ratio",
          given: "Initial deposit Rs 100 in Bank A. Reserve ratio 10%.",
          steps: [
            "Bank A: deposit Rs 100, keep Rs 10, lend Rs 90. Cumulative deposits Rs 100.",
            "Bank B: deposit Rs 90, keep Rs 9, lend Rs 81. Cumulative Rs 190.",
            "Bank C: deposit Rs 81, keep Rs 8.10, lend Rs 72.90. Cumulative Rs 271.",
            "Bank D: deposit Rs 72.90, keep Rs 7.29, lend Rs 65.61. Cumulative Rs 343.90.",
            "MM = 1 / 0.10 = 10. Total deposits = 100 × 10 = Rs 1,000.",
            "New money = 1,000 - 100 = Rs 900, equal to the sum of all loans."
          ],
          result: "Rs 100 becomes Rs 1,000 of deposits across the system. Total reserves end at 10% of Rs 1,000 = Rs 100."
        },
        table: {
          headers: ["Bank: deposit (Rs)", "Loan (Rs)", "Cumulative deposits (Rs)"],
          rows: [
            ["A: 100.00", "90.00", "100.00"],
            ["B: 90.00", "81.00", "190.00"],
            ["C: 81.00", "72.90", "271.00"],
            ["D: 72.90", "65.61", "343.90"],
            ["E onward", "Each 10% smaller", "Approaches 1,000"]
          ]
        },
        visual: {
          widget: "line",
          title: "Each round adds less, and total deposits creep up to Rs 1,000",
          caption: "Cumulative deposits after each lending round for a Rs 100 deposit at a 10% reserve ratio.",
          conceptIds: ["c.credit-creation", "c.money-multiplier", "c.ex-credit-creation-chain"],
          alt: "Cumulative deposits rise from Rs 100 after round 1 to Rs 651 after round 10 and Rs 878 after round 20. The curve flattens towards the Rs 1,000 limit.",
          params: {
            x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
            series: [
              { label: "Total deposits", values: [100, 190, 271, 343.9, 409.51, 468.56, 521.7, 569.53, 612.58, 651.32, 686.19, 717.57, 745.81, 771.23, 794.11, 814.7, 833.23, 849.91, 864.91, 878.42], role: "return" },
              { label: "Limit", values: [1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000, 1000], role: "context" }
            ],
            xLabel: "Lending round (bank in the chain)",
            yLabel: "Cumulative deposits (Rs)",
            yFormat: "rs",
            zero: true,
            emphasis: 0
          }
        },
        pitfalls: [
          "The video rounds Bank D to Rs 344. The exact value is Rs 343.90.",
          "Banks cannot lend 100% of deposits. The reserve requirement forbids it.",
          "The multiplier gives the maximum expansion. Leakage, such as extra reserves, makes the real figure smaller.",
          "In India, the RBI calls its reserve requirement the cash reserve ratio (CRR). The course uses the general term."
        ]
      },
      {
        id: "w02-reserve-scenarios",
        conceptIds: ["c.ex-reserve-ratio-scenarios"],
        heading: "The reserve ratio as a dial: three scenarios",
        body: {
          what: "The reserve ratio and the money multiplier move in opposite directions. Lower ratio, higher multiplier, more credit, and more inflation risk.",
          why: "This inverse law makes the reserve requirement a policy lever. The central bank turns the dial to expand or restrict the money supply.",
          how: [
            "Compute MM = 1 / ratio for each ratio.",
            "Multiply the Rs 100 deposit by MM to get total deposits.",
            "Subtract the Rs 100 to get the new money created."
          ]
        },
        table: {
          headers: ["Ratio", "From Rs 100", "Stance and use"],
          rows: [
            ["5% (MM 20)", "Rs 2,000 total, Rs 1,900 new", "Accommodative: slowdown"],
            ["10% (MM 10)", "Rs 1,000 total, Rs 900 new", "Neutral: normal times"],
            ["20% (MM 5)", "Rs 500 total, Rs 400 new", "Restrictive: overheating"]
          ]
        },
        example: {
          title: "A 25% reserve ratio",
          given: "Deposit Rs 100, reserve ratio 25%.",
          steps: ["MM = 1 / 0.25 = 4.", "Total deposits = 100 × 4 = Rs 400.", "New money = 400 - 100 = Rs 300."],
          result: "A quarter held back leaves room for only Rs 400 of deposits."
        },
        visual: {
          widget: "bar",
          title: "Halve the reserve ratio and the deposits that Rs 100 can support double",
          caption: "Total deposits from one Rs 100 deposit at four reserve ratios. The 10% case is the worked example.",
          conceptIds: ["c.ex-reserve-ratio-scenarios", "c.money-multiplier", "c.reserve-requirement"],
          alt: "Bar chart. A 5% ratio supports Rs 2,000 of deposits, 10% supports Rs 1,000, 20% supports Rs 500, and 25% supports Rs 400.",
          params: {
            categories: ["5% ratio (MM 20)", "10% ratio (MM 10)", "20% ratio (MM 5)", "25% ratio (MM 4)"],
            values: [2000, 1000, 500, 400],
            highlight: "10% ratio (MM 10)",
            role: "return",
            format: "rs",
            xLabel: "Total deposits from a Rs 100 deposit (Rs)"
          }
        },
        pitfalls: [
          "Total deposits include the first Rs 100. New money excludes it: Rs 1,000 total, but Rs 900 new at 10%.",
          "The law has no exceptions: a higher ratio always gives a lower multiplier."
        ]
      },
      {
        id: "w02-investment-bank",
        conceptIds: ["c.investment-bank", "c.investment-bank-fees", "c.ex-zomato-ipo"],
        heading: "The investment bank: deals, not deposits",
        body: {
          what: "An <b>investment bank</b> takes no deposits and gives no loans. It works in capital markets for corporations, governments, and institutional investors.",
          why: "Large firms need long-term capital and complex deals that a branch bank cannot handle. Investment banks raise that capital and act as market makers where no market exists.",
          how: [
            "<b>Four core functions:</b> underwriting, M&A advisory, intermediary services, and wealth management.",
            "<b>Fee model:</b> a percentage of deal value, not interest. The percentage is higher for small deals, but the absolute fee grows with size, so banks chase the biggest deals.",
            "<b>Bulge bracket:</b> Morgan Stanley, Goldman Sachs, Merrill Lynch, Credit Suisse (now part of UBS), Bank of America."
          ]
        },
        example: {
          title: "Fee on a large IPO, and the Zomato listing",
          given: "Large-deal fee 3% of deal value. Zomato listed on the NSE and BSE in July 2021 with a 66% day-one gain.",
          steps: [
            "Fee on a $10 billion IPO = 3% × 10 billion = $300 million.",
            "Zomato: Rs 10,000 of shares at the IPO price was worth about 10,000 × 1.66 = Rs 16,600 at the day-one price (illustrative).",
            "Behind the listing: six months of bankers, lawyers, SEBI filings, roadshows, and pricing decisions."
          ],
          result: "One mandate can fund a department for a year. The investment bankers, not only the founders, made the IPO possible."
        },
        pitfalls: [
          "Investment banks live on the deal side of finance, not the deposit side.",
          "A 66% day-one gain is good news for allottees but money left on the table for the issuer. See IPO underpricing below."
        ]
      },
      {
        id: "w02-ib-history",
        conceptIds: ["c.evolution-of-investment-banking", "c.glass-steagall-act", "c.deregulation-universal-banks"],
        heading: "From merchant firms to universal banks",
        body: {
          what: "Investment banking grew from 19th-century merchant firms. Law split it from commercial banking in 1933, and deregulation joined them again by 1999.",
          why: "When one bank takes deposits and speculates in securities, depositors carry the risk of the speculation. The history shows the cost of blurred lines.",
          how: [
            "<b>1800s:</b> merchant firms financed government bonds, then private ventures. J.P. Morgan financed US railroads.",
            "<b>1900 to 1929:</b> commercial banks took deposits and traded securities. Reckless lending into stock markets fed the 1929 crash and the Great Depression.",
            "<b>Glass-Steagall Act (1933):</b> commercial banks could not deal in securities, and investment banks could not take deposits. Pure-play investment banks grew for 60-plus years.",
            "<b>1980s to 1999:</b> the walls eroded and the Act was repealed. Mega-mergers created universal banks, which set the stage for 2008."
          ]
        },
        visual: {
          widget: "mermaid",
          title: "The 1933 wall between deposits and securities stood for 60 years, then fell before 2008",
          caption: "Timeline of investment banking from merchant firms to the 2008 crisis.",
          conceptIds: ["c.evolution-of-investment-banking", "c.glass-steagall-act", "c.deregulation-universal-banks"],
          alt: "Merchant firms in the 1800s led to banks that did everything from 1900 to 1929, then the 1929 crash. The 1933 Glass-Steagall Act split the two types of bank. Deregulation from the 1980s to 1999 created universal banks, then the 2008 crisis came.",
          code: "flowchart TD\n  A[\"1800s: merchant firms\"] --> B[\"1900 to 1929: deposits and securities mix\"]\n  B --> C[\"1929 crash\"]\n  C --> D[\"1933: Glass-Steagall split\"]\n  D --> E[\"1980s to 1999: universal banks\"]\n  E --> F[\"2008: global crisis\"]\n  class D ret\n  class A,B,C,E,F ctx"
        },
        example: {
          title: "Two crisis mergers that deregulation made possible",
          steps: ["Bank of America bought Merrill Lynch.", "J.P. Morgan absorbed Bear Stearns."],
          result: "Deposits, loans, securities, and advisory now sit under one roof."
        },
        pitfalls: [
          "Glass-Steagall is a US law. The course uses it to explain why the two types of bank differ.",
          "Repeal came by 1999, nine years before the 2008 crisis. The course links the two.",
          "Both deals came in 2008, during the crisis. They are also forced acquisitions, see M&A cyclicality below."
        ]
      },
      {
        id: "w02-commercial-vs-investment",
        conceptIds: ["c.commercial-vs-investment-bank"],
        heading: "Commercial bank versus investment bank",
        body: {
          what: "Two species share the word \"bank\". A commercial bank lives on deposits and loans. An investment bank lives on capital raising and deals.",
          why: "Their customers, income, risks, and regulators differ. Exam questions often ask you to compare them on these points.",
          how: [
            "Commercial bank: earns the interest spread and faces credit and liquidity risk.",
            "Investment bank: earns fees and faces market and execution risk."
          ]
        },
        visual: {
          widget: "table",
          title: "Same word, different business: spread and deposits against fees and deals",
          caption: "Commercial and investment banks compared on seven points from the lesson.",
          conceptIds: ["c.commercial-vs-investment-bank", "c.commercial-bank", "c.investment-bank"],
          alt: "Commercial banks serve depositors and small firms, earn the interest spread, face credit and liquidity risk, and are heavily regulated. Investment banks serve corporations, governments, and institutions, earn fees, face market and execution risk, and come under securities regulators.",
          headers: ["", "Commercial bank", "Investment bank"],
          rows: [
            ["Customers", "Depositors, small firms", "Firms, governments, institutions"],
            ["Core service", "Deposits, loans, payments", "Capital raising, M&A"],
            ["Revenue", "Interest spread", "Fees, about 3% of large deals"],
            ["Risk", "Credit, liquidity", "Market, execution"],
            ["Regulation", "Heavy: capital ratios, deposit insurance", "Lighter: SEC, SEBI"],
            ["Examples", "HDFC, SBI, Wells Fargo", "Goldman Sachs, Morgan Stanley"],
            ["Glass-Steagall", "Deposits yes, securities no", "Securities yes, deposits no"]
          ]
        },
        pitfalls: [
          "Commercial banks focus on deposit and credit creation. Investment banks focus on capital creation: equity and debt for large firms."
        ]
      },
      {
        id: "w02-underwriting",
        conceptIds: ["c.underwriting", "c.ipo", "c.ipo-pricing", "c.subscription-outcomes"],
        heading: "Underwriting and the IPO pricing challenge",
        body: {
          what: [
            "<b>Underwriting</b> (firm commitment): the investment bank buys the whole issue at a fixed price and resells it to investors. The spread is its pay.",
            "An <b>initial public offering (IPO)</b> is a company's first sale of shares to the public. A <b>seasoned issue</b> is a new sale by a firm that is already listed."
          ],
          why: "The bank owns the issue once it buys it, so it carries the pricing risk. Thus pricing is the most important decision of the deal.",
          how: [
            "The bank also advises: equity or debt, and when to enter the market.",
            "<b>IPO pricing challenge:</b> the issuer wants a high price to raise more capital. The bank wants a realistic price because it already owns the issue.",
            "An IPO has no market price, so pricing uses comparables, models, and judgement. A seasoned issue anchors to the current trading price.",
            "<b>Subscription outcomes:</b> fully subscribed (demand matches supply), oversubscribed (allocations scaled back), or undersubscribed (the bank absorbs unsold securities)."
          ]
        },
        table: {
          headers: ["", "IPO", "Seasoned issue"],
          rows: [
            ["Market price before", "None", "Yes"],
            ["Pricing method", "Comparables, models, judgement", "Current price, small change"],
            ["Pricing risk", "Sharpest", "Lower"]
          ]
        },
        example: {
          title: "Firm commitment with and without demand (illustrative)",
          given: "The bank buys 1 crore shares at Rs 95 and offers them at Rs 100.",
          steps: [
            "Fully subscribed: spread = (100 - 95) × 1 crore = Rs 5 crore for the bank.",
            "Undersubscribed: only 80 lakh shares sell at Rs 100. The bank earns 5 × 80 lakh = Rs 4 crore on them.",
            "The bank holds 20 lakh unsold shares that cost Rs 95 each. It later sells them at Rs 85.",
            "Loss on unsold shares = (95 - 85) × 20 lakh = Rs 2 crore. Net = 4 - 2 = Rs 2 crore."
          ],
          result: "Overpricing cuts the bank's pay from Rs 5 crore to Rs 2 crore. The issuer still gets Rs 95 crore."
        },
        pitfalls: [
          "Overpricing hurts the bank: it absorbs the shortfall. Underpricing hurts the issuer: it loses capital.",
          "Oversubscription shows strong demand, but it can also show that the price was too low."
        ]
      },
      {
        id: "w02-bringing-to-market",
        conceptIds: ["c.pre-issue-process", "c.best-efforts", "c.private-placement"],
        heading: "Bringing an issue to market, and two alternatives",
        body: {
          what: "The <b>pre-issue process</b> is the set of steps before an issue reaches investors. <b>Best efforts</b> and <b>private placement</b> are alternatives to firm commitment underwriting.",
          why: "Every step manages regulatory, financial, or reputational risk. The choice of method decides who carries the risk of unsold securities.",
          how: [
            "<b>Registration:</b> file with the regulator (the SEC in the US, SEBI in India). Investors get a prospectus with financials, risks, and the use of funds.",
            "<b>Credit rating:</b> an independent agency rates the issue.",
            "<b>Legal approval:</b> counsel checks compliance, and a trustee protects investors.",
            "<b>Syndicate:</b> the lead bank forms a group of banks to share risk and distribution.",
            "<b>Exchange listing:</b> the securities list on an exchange for secondary trading (week 4)."
          ]
        },
        table: {
          headers: ["Method", "Who bears the risk of unsold securities", "Bank's pay"],
          rows: [
            ["Firm commitment", "The bank", "Underwriting spread"],
            ["Best efforts", "The issuer (volume risk)", "Commission"],
            ["Private placement", "Little risk: institutions agree to buy before the sale", "Fee"]
          ]
        },
        visual: {
          widget: "mermaid",
          title: "In firm commitment, the bank owns the risk from the moment it buys the issue",
          caption: "The path of a public issue from the decision to go public to secondary trading.",
          conceptIds: ["c.pre-issue-process", "c.underwriting", "c.ipo"],
          alt: "The issuer decides to go public and the bank advises. After registration and rating, the syndicate buys the issue at a fixed price. Investors subscribe, and the shares list on an exchange.",
          code: "flowchart TD\n  A[\"Issuer decides to go public\"] --> B[\"Bank advises\"]\n  B --> C[\"Registration and rating\"]\n  C --> D[\"Syndicate buys at a fixed price\"]\n  D --> E[\"Investors subscribe\"]\n  E --> F[\"Exchange listing\"]\n  class D risk\n  class A,B,C,E,F ctx"
        },
        pitfalls: [
          "Best efforts has no purchase guarantee. If demand is weak, the issuer raises less money.",
          "Private placements skip much of the public process because the public is not involved. Buyers are pension funds, insurers, and funds."
        ]
      },
      {
        id: "w02-flotation",
        conceptIds: ["c.flotation-cost", "c.ipo-underpricing"],
        heading: "The true cost of going public",
        body: {
          what: [
            "<b>Flotation cost</b> is the total cost of going public: direct costs, the underwriting spread, and underpricing.",
            "<b>IPO underpricing</b> is money left on the table: the stock jumps on day one, so the firm raised less than it could have."
          ],
          why: "Direct costs are visible on the invoice. Underpricing is invisible but can be the largest part of the cost.",
          how: [
            "<b>Direct costs:</b> legal, accounting, printing, and regulator filing fees.",
            "<b>Underwriting spread:</b> the gap between what the bank pays the issuer and what investors pay.",
            "<b>Underpricing:</b> (day-one price - offer price) × shares sold.",
            "In hot IPO markets, euphoria raises day-one jumps, and underpricing grows."
          ]
        },
        formula: [
          { label: "Flotation cost", latex: "\\text{Flotation cost} = \\text{direct} + \\text{spread} + \\text{underpricing}", where: ["Direct: legal, accounting, printing, and filing fees", "Spread: the underwriting spread"] },
          { label: "Underpricing", latex: "\\text{Underpricing} = (P_{\\text{day one}} - P_{\\text{offer}}) \\times \\text{shares sold}" }
        ],
        example: {
          title: "Cost of a Rs 100 crore IPO (illustrative)",
          given: "1 crore shares offered at Rs 100. The bank pays the issuer Rs 97 a share. Direct costs Rs 2 crore. Day-one price Rs 120.",
          steps: [
            "Underwriting spread = (100 - 97) × 1 crore = Rs 3 crore.",
            "Underpricing = (120 - 100) × 1 crore = Rs 20 crore.",
            "Flotation cost = 2 + 3 + 20 = Rs 25 crore.",
            "Cash to the issuer = 97 crore - 2 crore = Rs 95 crore."
          ],
          result: "Flotation cost = Rs 25 crore. Underpricing is 80% of it."
        },
        visual: {
          widget: "bar",
          title: "Underpricing can dwarf the fees of going public",
          caption: "The three parts of flotation cost in the illustrative Rs 100 crore IPO.",
          conceptIds: ["c.flotation-cost", "c.ipo-underpricing"],
          alt: "Bar chart. Direct costs Rs 2 crore, underwriting spread Rs 3 crore, underpricing Rs 20 crore. Underpricing is the largest bar.",
          params: {
            categories: ["Direct costs", "Underwriting spread", "Underpricing"],
            values: [2, 3, 20],
            highlight: "Underpricing",
            role: "risk",
            format: "num",
            digits: 0,
            xLabel: "Cost of going public (Rs crore, illustrative)"
          }
        },
        pitfalls: [
          "Underpricing is a cost to the issuer, not to the IPO investor. The investor gains the day-one jump.",
          "Day-one trading shows the price that investors are willing to pay. This is price discovery, which week 4 explains."
        ]
      },
      {
        id: "w02-ma",
        conceptIds: ["c.merger-vs-acquisition", "c.takeover", "c.ib-roles-in-ma", "c.equity-sale-process"],
        heading: "Mergers, acquisitions, and selling a business",
        body: {
          what: [
            "<b>Merger:</b> two firms combine into one new entity, often with a new name.",
            "<b>Acquisition:</b> one firm buys another. The target can continue as a subsidiary or be absorbed.",
            "<b>Friendly takeover:</b> both boards agree. <b>Hostile takeover:</b> the target resists, so the acquirer makes a <b>tender offer</b>, a public bid at a premium direct to shareholders."
          ],
          why: "M&A moves capital from one set of owners to another, not from savers to borrowers. Investment banks earn fees at every step.",
          how: [
            "<b>Four bank roles in M&A:</b> identify targets or buyers, manage tender offers, arrange financing, and advise both sides.",
            "Financing mixes debt, equity, bridge loans, and junk bonds. Separate teams with ethical walls advise each side.",
            "<b>Selling a business</b> takes five stages, from valuation to a binding definitive agreement. The table gives each stage."
          ]
        },
        table: {
          headers: ["Stage of a sale", "What happens"],
          rows: [
            ["1. Valuation", "Comparables, financial models, synergy potential"],
            ["2. Confidential information memorandum (CIM)", "Sent to qualified buyers only after they sign non-disclosure agreements (NDAs)"],
            ["3. Letter of intent", "Non-binding: price range, terms, structure"],
            ["4. Due diligence", "20 to 40 days: financials, legal, operations, contracts"],
            ["5. Definitive agreement", "Legally binding. Ownership transfers."]
          ]
        },
        pitfalls: [
          "In a merger, both firms dissolve into a new entity. In an acquisition, the buyer survives and the target can stay as a subsidiary.",
          "The letter of intent is non-binding. Only the definitive agreement binds the parties."
        ]
      },
      {
        id: "w02-lbo",
        conceptIds: ["c.junk-bond", "c.leveraged-buyout", "c.ma-cyclicality"],
        heading: "Junk bonds, leveraged buyouts, and the M&A cycle",
        body: {
          what: [
            "A <b>junk bond</b> (high-yield bond) pays a high coupon for high default risk and has little collateral.",
            "A <b>leveraged buyout (LBO)</b> is an acquisition financed almost entirely with debt."
          ],
          why: "Junk bonds let a buyer buy firms far larger than itself: debt replaces the buyer's own balance sheet.",
          how: [
            "Debt magnifies gains in booms and losses in busts.",
            "<b>M&A cyclicality:</b> in booms, cheap finance and confidence raise deal volume and valuations. In downturns, credit tightens and deals stop.",
            "In the 2008 crisis, credit froze and Lehman Brothers failed. Stronger institutions absorbed weak ones."
          ]
        },
        example: {
          title: "Why debt cuts both ways (illustrative, interest ignored)",
          given: "A buyer pays Rs 100 crore for a firm: Rs 10 crore equity and Rs 90 crore junk debt.",
          steps: [
            "Boom: firm value rises 20% to Rs 120 crore. Equity = 120 - 90 = Rs 30 crore.",
            "Equity gain = (30 - 10) / 10 = 200%.",
            "Bust: firm value falls 20% to Rs 80 crore. Equity = 80 - 90 = -10, so the equity is wiped out."
          ],
          result: "A 20% move in firm value gives a 200% gain or a total loss of the equity."
        },
        pitfalls: [
          "KKR's $45 billion buyout of TXU, the largest electricity provider in Texas, used junk bonds. Talks began in October 2006, and the deal is dated 2007.",
          "The video calls Henry Kravis 26 years old in 2006. He was born in 1944, so he was about 62.",
          "The video calls the TXU deal hostile. In fact, the TXU board agreed to the buyout in February 2007. For the exam, know the course definition: a hostile takeover goes past management with a tender offer."
        ]
      },
      {
        id: "w02-live-spending",
        conceptIds: ["c.spending-vs-investing", "c.saving-vs-investing"],
        heading: "From the live class: spending, saving, and investing",
        body: {
          what: [
            "Money in your hand has three uses: spend it, save it, or invest it.",
            "<b>Spending versus investing:</b> each rupee spent today cannot grow for tomorrow.",
            "<b>Saving versus investing:</b> saving keeps money accessible. Investing locks it away for a higher expected return with more risk."
          ],
          why: "Finance is the management of money, a scarce resource against unlimited wants. Households, companies, financial institutions, and the government all face these three choices.",
          how: [
            "Rs 100 invested can become Rs 120 in one year or Rs 200 in five years. If you spend it today, you give up that growth.",
            "Judge by use: the same laptop is spending if it is for fun and investing if it earns you money.",
            "A savings account at 3% to 4% with inflation at 4% to 5% gives a negative real return.",
            "Your money reaches companies through two channels: banks (loans) and the stock market (often through mutual funds)."
          ]
        },
        example: {
          title: "Real return on a savings account",
          given: "Savings rate 3.5%. Inflation 4.5%.",
          steps: ["Real return is about 3.5% - 4.5% = -1%.", "After one year, the balance buys about 1% less than before."],
          result: "Saving protects access, not purchasing power. To grow wealth, you must invest."
        },
        pitfalls: [
          "Instructor stress: spending is not wrong. You need it for survival, health, and a fulfilling life. The point is the trade-off with future wealth.",
          "Instructor stress: keep about 4 to 6 months of expenses as savings first, then invest the rest. Young earners can take more risk, older investors move to FD-type assets.",
          "Rs 1 lakh in a fixed deposit at 7%: the class split between saving and investing. Both sides have a point, because the risk and the return are low."
        ]
      },
      {
        id: "w02-live-wealth",
        conceptIds: ["c.wealth-vs-income", "c.ex-jyoti-wealth", "c.simple-interest"],
        heading: "From the live class: wealth versus income, and Jyoti's case",
        body: {
          what: [
            "<b>Wealth</b> is what you own at a point in time (a stock). <b>Income</b> is what you earn over a period (a flow).",
            "Income adds to wealth and spending reduces it. Moving money from savings to an investment does not change wealth."
          ],
          why: "Students mix up the two. The same relationship later links a company's balance sheet (stock) to its profit and loss statement (flow).",
          how: [
            "Start from the opening wealth.",
            "Add income for the period and subtract spending.",
            "Add the return on investments.",
            "Example: wealth is Rs 100 on 1 January. Income is Rs 30 and spending is Rs 15, so wealth on 31 January is Rs 115.",
            "<b>Simple interest</b> pays the rate on the amount invested only, with no interest on interest. Week 7 owns this idea."
          ]
        },
        formula: [
          { label: "Wealth roll-forward", latex: "W_t = W_{t-1} + \\text{income}_t - \\text{spending}_t" },
          { label: "Simple interest", latex: "I = P \\times r \\times t" }
        ],
        example: {
          title: "Jyoti's wealth on 31 December 2027",
          given: "Salary Rs 1,00,000 a month from 1 January 2026. Living costs Rs 65,000 a month. Holidays and festivals Rs 1,50,000 a year. At each year end she invests 80% of that year's saving at 12% a year. Opening wealth zero.",
          steps: [
            "Monthly saving = 1,00,000 - 65,000 = Rs 35,000.",
            "2026 saving = 35,000 × 12 - 1,50,000 = 4,20,000 - 1,50,000 = Rs 2,70,000.",
            "31 Dec 2026: invest 80% = Rs 2,16,000. Keep Rs 54,000 in the bank. Wealth stays Rs 2,70,000.",
            "2027 saving = Rs 2,70,000 again.",
            "2027 return = 2,16,000 × 0.12 × 1 = Rs 25,920 (simple interest).",
            "31 Dec 2027 wealth = 2,70,000 + 2,70,000 + 25,920 = Rs 5,65,920."
          ],
          result: "Wealth = Rs 5,65,920: investment Rs 2,41,920 + bank Rs 54,000 + new saving Rs 2,70,000."
        },
        visual: {
          widget: "bar",
          title: "Saving builds Rs 5,40,000 of Jyoti's wealth, the return adds only Rs 25,920",
          caption: "The three parts of Jyoti's wealth of Rs 5,65,920 on 31 December 2027.",
          conceptIds: ["c.ex-jyoti-wealth", "c.wealth-vs-income"],
          alt: "Bar chart. Saving in 2026 gives Rs 2.70 lakh, saving in 2027 gives Rs 2.70 lakh, and the 2027 return gives Rs 0.26 lakh. Saving is most of the wealth.",
          params: {
            categories: ["Saving 2026", "Saving 2027", "Return 2027"],
            values: [2.7, 2.7, 0.2592],
            highlight: "Return 2027",
            role: "return",
            format: "num",
            digits: 2,
            xLabel: "Part of Jyoti's wealth on 31 Dec 2027 (Rs lakh)"
          }
        },
        pitfalls: [
          "Instructor stress: wealth versus income is one of the most important points of the session. Wealth for \"the month of January\" is a wrong use of the word.",
          "Instructor stress: break the case into small chunks and put yourself in Jyoti's place. Understand it, do not memorise it.",
          "Instructor stress: the 12% on Rs 2,16,000 is simple interest, not compounding. Compounding comes later in the course.",
          "The instructor once says \"2,40,000, 80% of that\". The correct base is Rs 2,70,000, so 80% is Rs 2,16,000. He also says 31 December 2024 once. The case date is 31 December 2027.",
          "Rs 5,40,000 forgets the return. Rs 1,50,000 is easy to miss because the case mentions it after the 80% rule."
        ],
        connectsNote: "Week 7 turns simple interest into compounding and present value."
      }
    ]
  },
  quick: {
    keyIdeas: [
      "<b>Functions of money</b>: medium of exchange, unit of account, store of value. The <b>central bank</b> (the <b>RBI</b> in India) issues currency and regulates banks.",
      "<b>Central bank objectives</b> (growth, stable prices, jobs) conflict. <b>Monetary policy</b> uses <b>open market operations</b>, the <b>discount rate</b> (India: <b>repo rate</b>), and the <b>reserve requirement</b>.",
      "<b>Expansionary monetary policy</b> adds money and cuts rates (RBI repo 5.15% to 4% in two cuts, COVID-19). <b>Contractionary monetary policy</b> cools inflation. <b>Explicit inflation targeting</b>: RBI 4%, band 2% to 6%.",
      "OMO and the discount rate change the <b>monetary base</b>. The reserve ratio changes the <b>money multiplier</b>. <b>Credit creation</b>: Rs 100 at 10% becomes Rs 1,000 of deposits.",
      "<b>Financial stability</b> is a co-mandate. The <b>lender of last resort</b> lends to illiquid, solvent banks.",
      "A <b>commercial bank</b> borrows short, lends long, and earns the <b>interest spread</b>. It screens with the <b>five Cs of credit</b> and earns fees from <b>off-balance sheet activities</b>.",
      "An <b>investment bank</b> earns fees, not interest (<b>commercial bank versus investment bank</b>). In <b>underwriting</b>, it buys the issue and owns the <b>IPO pricing challenge</b>. <b>IPO underpricing</b> costs the issuer.",
      "<b>Money market securities</b> such as the <b>Treasury bill</b> mature within a year. <b>Merger versus acquisition</b>: one new firm, or a purchase. Live class: <b>wealth versus income</b>."
    ],
    formulas: [
      { label: "Money supply measures (M1, M2, M3)", latex: "\\begin{aligned} M1 &= \\text{currency} + \\text{demand deposits} \\\\ M2 &= M1 + \\text{savings} + \\text{small time deposits} \\end{aligned}" },
      { label: "Quantity theory of money", latex: "MS \\times VM = GDP = RO \\times PL" },
      { label: "Money multiplier and monetary base", latex: "\\begin{aligned} MM &= \\frac{1}{\\text{reserve ratio}} \\\\ MB &= \\text{currency} + \\text{reserves} \\end{aligned}" },
      { label: "Bank balance sheet equation", latex: "\\text{Assets} = \\text{Liabilities} + \\text{Capital}" },
      { label: "Flotation cost", latex: "\\begin{aligned} \\text{Flotation cost} = {} & \\text{direct costs} + \\text{spread} \\\\ & + \\text{underpricing} \\end{aligned}" },
      { label: "Wealth roll-forward", latex: "W_t = W_{t-1} + \\text{income}_t - \\text{spending}_t" }
    ],
    traps: [
      "A higher reserve ratio gives a lower multiplier. Reserves act on the multiplier, not the base.",
      "This week's discount rate is the central bank lending rate, not the valuation discount rate of week 6.",
      "The lender of last resort helps illiquid banks, not insolvent ones. Unconditional rescues cause moral hazard.",
      "Investment banks face market risk. Commercial banks face credit and liquidity risk.",
      "Moving savings into an investment does not change wealth. Jyoti's 12% return is simple interest."
    ],
    recall: [
      { q: "Reserve ratio 20%, initial deposit Rs 100. Give the multiplier, total deposits, and new money.", a: "MM = 1 / 0.20 = 5. Total deposits = Rs 500. New money = 500 - 100 = Rs 400." },
      { q: "Trace an RBI repo rate cut to loans and to bond prices.", a: "Reserves get cheaper, loan rates fall, and spending rises. Bond yields fall, so bond prices rise." },
      { q: "Which three central bank actions expand the money supply?", a: "A lower discount rate, open market purchases, and a lower reserve requirement." },
      { q: "Firm commitment or best efforts: who bears the risk of unsold shares?", a: "Firm commitment: the bank. Best efforts: the issuer." },
      { q: "Jyoti saves Rs 2,70,000 a year and invests Rs 2,16,000 at 12% at the end of 2026. Wealth on 31 December 2027?", a: "2,70,000 + 2,70,000 + 25,920 = Rs 5,65,920." }
    ]
  },
  chains: [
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
