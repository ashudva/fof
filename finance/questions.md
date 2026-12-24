# Fundamentals of Finance (MDS DF414): Structured Questions

Key questions in the instructor's order of exam priority: portfolio, bonds, and derivatives first (Units 1 to 3), then Weeks 1 to 4 (Units 4 and 5), then machine learning. The exam is mostly numerical, so most questions are worked step by step in a form that you can type. Write brief steps with every answer, not only the final number. Look for the Instructor Stressed lines. Use Practice Mode to hide the answers and test yourself.

## Unit 1: Equity Portfolio Management (Weeks 5–6)

### Question 1 (Week 5 — Time Value of Money) [8 Marks]

**Rahul has Rs 50,000 to invest at 8% a year. (a) Find its value after 4 years with compound interest and with simple interest, and explain the gap. (b) How much must he set aside today to have Rs 2,00,000 in 5 years? (c) A friend's Rs 40,000 became Rs 53,240 in 3 years. Find the annual return. (d) At 10% a year, how long does Rs 10,000 take to become Rs 14,641?**

#### Answer

**Core Idea:** Money today can earn a return, so compounding moves a value forward in time and discounting moves it back.

*Chart: Interest on interest is small at first, then it takes over. Rs 50,000 at 8% a year for 20 years. After 4 years compound interest is only Rs 2,024 ahead of simple interest. After 20 years it gives Rs 2.33 lakh against Rs 1.30 lakh.*

1. **Future value (FV), 4 years at 8%:** one year gives `FV = PV + PV * r`, the principal plus the return on it. Repeat it n times:
   - Compound: `FV = PV * (1+r)^n = 50,000 * 1.08^4 = 50,000 * 1.360489` = **Rs 68,024**
   - Simple: `FV = PV * (1 + n*r) = 50,000 * 1.32` = **Rs 66,000**
   - The gap of Rs 2,024 is **interest on interest**. It grows every year.

2. **Present value (PV), the value at t = 0:**
   - `PV = FV / (1+r)^n = 2,00,000 / 1.08^5 = 2,00,000 / 1.469328` = **Rs 1,36,117**
   - Rahul needs Rs 1,36,117 today. Discounting is not a shop discount: r is the return he could earn. A riskier investment has a higher r, so its PV is lower.

3. **Rate of return (r):**
   - `r = (FV/PV)^(1/n) - 1 = (53,240 / 40,000)^(1/3) - 1 = 1.331^(1/3) - 1` = **10% a year**

4. **Number of years (n):**
   - `n = ln(FV/PV) / ln(1+r) = ln(1.4641) / ln(1.10) = 0.38124 / 0.09531` = **4 years**

**Instructor Stressed:** Every problem gives three of PV, FV, r, and n, and you find the fourth. Compound interest needs the **reinvestment assumption**: all interim interest is reinvested at the same rate r. Investment plans, fixed deposits, and loans use compound interest, not simple interest.

**Exam Watch-Out:** In part (c), the total gain is 33.1%. Do not divide it by 3 to get 11.03%. The solved r is an annual rate that already includes compounding.

---

### Question 2 (Weeks 5–6 — Returns, Mean, and Standard Deviation) [8 Marks]

**ABC Limited closes at the prices below on five consecutive days. Calculate the daily returns, the mean return, the variance, and the standard deviation. Stock XYZ trades at Rs 2,500, with a mean daily return of 1% and a standard deviation of 6%. Which stock do you prefer, and why must you not compare the two prices?**

| Day | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| **Price (Rs)** | 200.00 | 210.00 | 203.70 | 211.85 | 207.61 |

#### Answer

**Core Idea:** Returns put all stocks on one scale. The mean return is the reward, and the standard deviation is the risk.

1. **Daily returns:** `R = (P1 - P0) / P0`. Five prices give four returns, rounded here to the nearest 1%.

| Day | Return | Deviation from mean | Squared |
|---|---|---|---|
| 2 | `(210 - 200) / 200` = +5% | +4 | 16 |
| 3 | `(203.70 - 210) / 210` = -3% | -4 | 16 |
| 4 | `(211.85 - 203.70) / 203.70` = +4% | +3 | 9 |
| 5 | `(207.61 - 211.85) / 211.85` = -2% | -3 | 9 |

2. **Mean return** = `(5 - 3 + 4 - 2) / 4` = **1% a day**. It is our estimate of the expected return.

3. **Risk:**
   - Variance = `sum of squares / (n - 1) = 50 / 3` = **16.67 (in % squared)**
   - Standard deviation (sigma) = `sqrt(16.67)` = **4.08% a day**
   - Meaning: a typical daily return is about 4% above or below the mean of 1%.

4. **Decision:** choose **ABC**. Both stocks earn 1% a day, but ABC has the lower risk (4.08% against 6%). ABC **dominates** XYZ.

5. **Why not prices:** a price depends on how many shares exist. In a 2-for-1 split, one Rs 100 share becomes two Rs 50 shares. The price halves, but the holder loses nothing.

**Instructor Stressed:** Expect to compute percent returns from consecutive prices in the exam. The numerator is only the gain: Rs 100 that becomes Rs 107 earns 7%, not 107%.

**Exam Watch-Out:** Divide by n - 1 (here 3, not 4), where n counts the returns and not the prices. Sigma is the square root of the variance, not its square.

---

### Question 3 (Week 5 — Risk-Return Trade-Off and the Risk-Free Rate) [6 Marks]

**Anjali can choose from the four assets below. State the intercept and calculate the slope of the risk-return line through the government bond and Stock P. Find the risk premium of each asset, and identify the asset that she must reject. Then explain why a company's shares are riskier than its bonds.**

| Asset | Risk (sigma) | Expected return |
|---|---|---|
| Government bond | 0% | 6.0% |
| Corporate bond | 8% | 9.6% |
| Stock P | 20% | 15.0% |
| Stock Q | 20% | 12.0% |

#### Answer

**Core Idea:** Nobody carries extra risk for free, so a higher risk must offer a higher expected return.

*Chart: Stock Q takes the risk of P but pays 3% less. Risk is on the x-axis and expected return is on the y-axis. The government bond, the corporate bond, and Stock P lie on one line that starts at 6% and rises 0.45% for each 1% of risk. Stock Q lies 3% below the line.*

1. **The line** has risk on the x-axis and return on the y-axis:
   - **Intercept = 6%**, the **risk-free rate (Rf)**. The government bond has a sigma of zero, because the government can print its own currency to repay.
   - **Slope** = `(15 - 6) / (20 - 0)` = **0.45**. Each extra 1% of risk pays 0.45% more return.
   - The corporate bond fits the line: `6 + 0.45 * 8 = 9.6%`.

2. **Risk premium** = `expected return - Rf`:
   - Corporate bond = 9.6 - 6 = **3.6%**
   - Stock P = 15 - 6 = **9%**
   - Stock Q = 12 - 6 = **6%**

3. **Reject Stock Q.** It has the same risk as P but pays 3% less, so P **dominates** Q. The other three depend on how much risk Anjali accepts.

4. **Shares are riskier than bonds of the same company:**
   - **Bondholders** are paid first. Their interest and principal are fixed.
   - **Shareholders** are residual owners. They get what is left after expenses and interest, which can be nothing.
   - Therefore, investors demand a higher return on shares.

**Instructor Stressed:** The ranking of returns must match the ranking of risk: government bond, then corporate bond, then stock. The risk-free rate usually compensates you only for inflation. The word "premium" always means the return above the risk-free rate.

**Exam Watch-Out:** Risk is not the same as loss. It is the spread of possible returns, both above and below the average.

---

### Question 4 (Week 5 — Two-Stock Portfolio and Correlation) [10 Marks]

**Meera invests Rs 1,20,000 in ABC (expected return 12%, sigma 20%) and Rs 80,000 in XYZ (expected return 18%, sigma 30%). The correlation (rho) is 0.2. Calculate the weights, the expected return, the risk, and the diversification benefit. Then find the risk at rho = +1, 0, and -1, and explain the pattern.**

#### Answer

**Core Idea:** Portfolio return is a weighted average, but portfolio risk is lower than the average when the stocks do not move perfectly together.

*Chart: The lower the correlation, the lower the risk, for the same 14.4% return. Portfolio risk against correlation for the 60:40 mix. Risk is 24% at a correlation of plus 1, 18.59% at 0.2, 16.97% at 0, and 0% at minus 1.*

1. **Weights:** ABC = `1,20,000 / 2,00,000` = **0.6** and XYZ = **0.4**. They must add up to 1.

2. **Expected return:** `E(Rp) = wA*RA + wB*RB = 0.6*12 + 0.4*18 = 7.2 + 7.2` = **14.4%**

3. **Risk:** `sigma_p = sqrt(wA^2*sA^2 + wB^2*sB^2 + 2*rho*wA*wB*sA*sB)`
   - First term: `0.36 * 400 = 144`
   - Second term: `0.16 * 900 = 144`
   - Third term: `2 * 0.2 * 0.6 * 0.4 * 20 * 30 = 57.6`
   - `sigma_p = sqrt(345.6)` = **18.59%**

4. **Diversification benefit:** the weighted average risk is `0.6*20 + 0.4*30 = 24%`. Meera saves `24 - 18.59` = **5.41%** of risk and gives up no expected return.

5. **Effect of correlation** (only the third term changes):

| rho | Third term | Portfolio risk | Meaning |
|---|---|---|---|
| +1 | +288 | `sqrt(576)` = **24%** | Weighted average, no benefit |
| 0 | 0 | `sqrt(288)` = **16.97%** | Moderate benefit |
| -1 | -288 | `sqrt(0)` = **0%** | Maximum benefit, at these weights |

   The expected return stays at 14.4% in every row.

**Instructor Stressed:** Portfolio return as a weighted average will definitely be asked. A negative rho makes the third term negative, which lowers risk, but a perfect -1 does not happen in practice. Returns, sigmas, and rho are historical, so a fund manager's skill is in choosing the **weights**.

**Exam Watch-Out:** Do not stop at 345.6. That is the variance, so take the square root. Always calculate correlation from returns, never from prices.

---

### Question 5 (Week 5 — Diversification, Systematic and Unsystematic Risk) [6 Marks]

**Rahul holds one stock with a risk (sigma) of 40%. Anjali holds 500 stocks from many sectors, with a risk of 15%, and says, "With 500 stocks, my risk is almost zero." Is she correct? Use the diversification graph in words, classify the events below, and explain why the market does not pay Rahul for all his risk.**

*Events: an RBI rate hike, a factory fire, a rise in crude oil prices, an accounting fraud at one firm.*

#### Answer

**Core Idea:** Diversification cancels the risk of single companies, but it cannot cancel a shock that hits every company at once.

*Chart: The first 10 stocks remove most of the risk that can go, then the curve flattens. Portfolio risk against the number of stocks. Risk falls from 40% for one stock to about 19% for 10 stocks, then flattens towards a floor of 15%, which is the systematic risk.*

1. **Two parts of total risk:** `Total risk = systematic risk + unsystematic risk`

| | Unsystematic risk | Systematic risk |
|---|---|---|
| **Source** | One company | The whole market |
| **Events** | Factory fire, accounting fraud | RBI rate hike, crude oil prices |
| **Other names** | Company-specific, diversifiable | Market, non-diversifiable |
| **Can you remove it?** | Yes, by holding more stocks | No |

2. **The graph in words:** the number of stocks is on the x-axis and portfolio risk is on the y-axis.
   - Risk starts high, at 40% for one stock.
   - It falls fast for the first 10 stocks, then more slowly. Stocks 20 to 30 remove only a sliver.
   - It flattens on a floor of about 15%. This floor is the **systematic risk**.

3. **Anjali is wrong.** Her 500 stocks removed almost all company risk. However, interest rates, recessions, and oil prices still move all her stocks together, so 15% remains.

4. **Why the market does not pay Rahul for all his risk:**
   - Any investor can remove company risk cheaply, for example with an index fund.
   - In theory, every rational investor holds the **market portfolio**, which contains only systematic risk.
   - These investors set the prices. Therefore, only systematic risk earns a premium, and Rahul's extra risk earns nothing.

**Instructor Stressed:** This is one of the most important graphs in finance, so learn its shape. Diversification is not magic: it works because of low correlation, so choose stocks from different sectors.

**Exam Watch-Out:** Thirty bank stocks are not a diversified portfolio. One rate change or banking crisis moves all of them together.

---

### Question 6 (Weeks 5–6 — Efficient Frontier and Asset Allocation) [8 Marks]

**The table shows five mixes of a gold fund and an equity fund with zero correlation. Identify the minimum variance portfolio, the inefficient portfolio, and the efficient portfolios. Use the age rule to suggest a mix for Rahul (age 30) and for his mother (age 60). Then explain what the market portfolio adds.**

| Portfolio | Gold | Equity | Expected return | Risk |
|---|---|---|---|---|
| P1 | 100% | 0% | 10% | 15.0% |
| P2 | 75% | 25% | 12% | 12.9% |
| P3 | 50% | 50% | 14% | 14.6% |
| P4 | 25% | 75% | 16% | 19.1% |
| P5 | 0% | 100% | 18% | 25.0% |

#### Answer

**Core Idea:** Changing the weights gives many portfolios, but only some are worth holding. **Asset allocation** chooses your point among those.

*Chart: Only the upper arm of the curve is worth holding. Risk and return of five gold and equity mixes. The curve starts at P1, bends left to the lowest risk near P2, then rises through P3 and P4 to P5. P3 has a higher return and a lower risk than P1, so P1 is inefficient.*

1. **Read the table:**
   - **Minimum variance portfolio = P2.** It has the lowest risk in the table, 12.9%.
   - **Inefficient = P1.** P3 pays more (14% against 10%) with less risk (14.6% against 15.0%), so nobody buys P1.
   - **Efficient = P2, P3, P4, and P5.** Each pays the highest return for its risk.

2. **The shape in words:** with risk on x and return on y, the points form a sideways bullet. It bends because return is linear in the weights, but risk is not. Its part above the minimum variance point is Markowitz's **efficient frontier**.

3. **Choose the point with the age rule:** `equity % = 100 - age`
   - Rahul: `100 - 30` = **70% equity**, close to P4. He has time to recover from a crash.
   - His mother: `100 - 60` = **40% equity**, between P2 and P3.
   - Check the goal, horizon, risk tolerance, and constraints (such as cash needs) too.

4. **The market portfolio** holds all risky assets, weighted by market value, so only systematic risk remains. A Nifty 50 index fund is its practical form (**passive investing**).

**Instructor Stressed:** Only the weights move you from one portfolio to the next. Asset allocation is the most important investment decision, and the age rule is a rough guide, not a formula. Equity and gold are good partners because their correlation is low.

**Exam Watch-Out:** No asset class (equity, debt, gold, or real estate) wins every season. Do not recommend 100% of any class, even for a young investor.

---

### Question 7 (Weeks 5–7 — Capital Market Line and the Sharpe Ratio) [10 Marks]

**The risk-free rate is 6%. The market portfolio returns 14% with a sigma of 20%. (a) Rahul puts 40% in the risk-free asset and 60% in the market. Find his return and risk. (b) Meera wants a 12% return. Find her weights and risk. (c) Fund X returns 11% with a sigma of 16%. Is it efficient? (d) How does this line differ from the security market line (SML)?**

#### Answer

**Core Idea:** When you mix a risk-free asset with a risky portfolio, return and risk both change in a straight line. That line is the **capital market line (CML)**.

*Chart: Every mix of the risk-free asset and the market lies on one line. The capital market line starts at 6% and passes through Rahul at 12% risk, Meera at 15% risk, and the market portfolio at 20% risk. Fund X has 16% risk and an 11% return, which is 1.4% below the line.*

1. **Why the line is straight:** the risk-free asset has zero sigma and zero correlation with every asset. In the two-asset risk formula, only one term remains.
   - `E(Rp) = Rf + w*(Rm - Rf)` and `sigma_p = w * sigma_m`, where w is the weight in the market.

2. **(a) Rahul, w = 0.6:**
   - Return = 6 + 0.6 x 8 = **10.8%**
   - Risk = 0.6 x 20 = **12%**

3. **Equation of the CML:** `E(Rp) = Rf + [(Rm - Rf) / sigma_m] * sigma_p`
   - Slope = (14 - 6) / 20 = **0.40**. This is the **Sharpe ratio**: 0.40% of extra return for each 1% of total risk.
   - It is the same at every point: for Rahul, (10.8 - 6) / 12 = 0.40.

4. **(b) Meera:** 12 = 6 + w x 8, so w = **0.75 in the market** and **0.25 risk-free**. Risk = 0.75 x 20 = **15%**.

5. **(c) Fund X:** at a sigma of 16%, the CML gives 6 + 0.40 x 16 = **12.4%**. The fund gives only 11%, so it lies **below the line and is not efficient**. Its Sharpe ratio is 5 / 16 = 0.31, which is less than 0.40.

6. **(d) Two different lines:**

| | CML | SML |
|---|---|---|
| **Risk used** | Sigma (total risk) | Beta (systematic risk) |
| **Slope** | Sharpe ratio of the market | Market risk premium, `Rm - Rf` |
| **Use it for** | Mixes of the market and the risk-free asset | Any stock or portfolio (it plots CAPM) |

**Instructor Stressed:** Learn the sequence: one asset, then two assets, then the efficient frontier, then the risk-free asset and the CML. The Sharpe ratio comes from this last step. Remember the formulas.

**Exam Watch-Out:** The CML touches the efficient frontier at one point only, the **market portfolio**. It has the highest Sharpe ratio of all risky portfolios.

---

### Question 8 (Weeks 5–6 — Beta and CAPM) [8 Marks]

**The risk-free rate is 7% and the expected market return is 13%. ABC Limited (sigma 25%) rises 3% on average when the Nifty 50 rises 2%. XYZ (sigma 40%) has a required return of 10%. Calculate the beta and required return of ABC, and the beta of XYZ. What happens to each stock if the market falls 10%? Why does the stock with the higher sigma have the lower required return?**

#### Answer

**Core Idea:** The market pays only for the risk that diversification cannot remove, and beta measures that risk.

*Chart: Beta is the slope: a steeper line swings more than the market. Stock move against market move. ABC has a slope of 1.5, so it falls 15% when the market falls 10%. XYZ has a slope of 0.5, so it falls 5%.*

1. **Beta of ABC:** beta is the slope of the regression line of stock returns (y) on market returns (x).
   - `beta = change in stock return / change in market return = 3 / 2` = **1.5**

2. **Required return of ABC**, from the Capital Asset Pricing Model (CAPM): `E(Ri) = Rf + beta * (E(Rm) - Rf)`
   - Market risk premium = `13 - 7 = 6%`
   - Stock risk premium = `1.5 * 6 = 9%`
   - Required return = `7 + 9` = **16%**

3. **Beta of XYZ:** `beta = (E(Ri) - Rf) / (E(Rm) - Rf) = (10 - 7) / 6` = **0.5**

4. **If the market falls 10%:**
   - ABC falls about `1.5 * 10` = **15%**. It is **aggressive** (beta above 1).
   - XYZ falls about `0.5 * 10` = **5%**. It is **defensive** (beta below 1).

5. **Sigma or beta?**
   - **Sigma** measures total risk, which includes company risk. **Beta** measures only systematic risk.
   - XYZ has a high sigma (40%), but most of it is company risk. A diversified investor removes that part.
   - ABC moves more with the market, so it must pay more: 16% against 10%.

**Instructor Stressed:** CAPM takes three inputs (Rf, market return, and beta) and gives one output, the required return. In Excel, type `=SLOPE(stock returns, market returns)`: Y first, X second. If you swap them, beta is wrong. A negative-beta asset is rare and works like insurance.

**Exam Watch-Out:** Multiply beta by the market risk **premium** (6%), not by the market return (13%). `7 + 1.5 * 13 = 26.5%` is a common wrong answer.

---

### Question 9 (Week 6 — Security Market Line and Valuation) [10 Marks]

**The risk-free rate is 6% and the expected market return is 14%. Decide whether each stock below is undervalued or overvalued, and find its fair price today. Then value an asset with beta 1.5 that pays Rs 5,000 in one year and Rs 8,000 in two years. What happens to this value if beta rises to 2?**

| Stock | Beta | Price today | Expected price in 1 year |
|---|---|---|---|
| X | 1.5 | Rs 200 | Rs 248 |
| Y | 0.5 | Rs 500 | Rs 540 |

#### Answer

**Core Idea:** The **security market line (SML)** gives the return that each beta must earn. The same return is the discount rate that turns future cash into value today.

*Chart: Above the line is cheap, below the line is expensive. The security market line starts at 6% and passes through the market at beta 1 and 14%. Stock X offers 24% at beta 1.5, above the 18% that it needs. Stock Y offers 8% at beta 0.5, below the 10% that it needs.*

1. **Compare offered and required returns:** the SML has intercept Rf = 6% and slope `14 - 6 = 8%`.

| | Stock X | Stock Y |
|---|---|---|
| **Required (SML)** | `6 + 1.5*8` = **18%** | `6 + 0.5*8` = **10%** |
| **Offered** | `(248 - 200) / 200` = **24%** | `(540 - 500) / 500` = **8%** |
| **Position** | Above the line | Below the line |
| **Verdict** | **Undervalued**: price will rise | **Overvalued**: price will fall |
| **Fair price** | `248 / 1.18` = **Rs 210.17** | `540 / 1.10` = **Rs 490.91** |

   At the fair price, each stock offers exactly its required return.

2. **Value of the asset at beta 1.5:** `V0 = CF1/(1+r) + CF2/(1+r)^2` with r = 18%
   - `5,000 / 1.18 = 4,237.29`
   - `8,000 / 1.18^2 = 8,000 / 1.3924 = 5,745.48`
   - V0 = **Rs 9,983** (nearest rupee)

3. **If beta rises to 2:** `r = 6 + 2*8 = 22%`
   - `5,000 / 1.22 + 8,000 / 1.4884 = 4,098.36 + 5,374.90` = **Rs 9,473**
   - The value falls by about Rs 510, although the cash flows are the same.

**Instructor Stressed:** Compare a stock with the SML return at its own beta, not with another stock. Only beta changes along the line. The riskier the asset, the higher the discount rate, and small changes in this rate move the value a lot.

**Exam Watch-Out:** Above the line means a high return, which means a price that is too **low**. Students often reverse this and call Stock X overvalued.

---

### Question 10 (Week 6 — Portfolio Beta, Alpha, Sharpe, and Treynor) [10 Marks]

**The risk-free rate is 6% and the market returned 14%. The growth fund holds three stocks with weights 0.5, 0.3, and 0.2 and betas 1.4, 1.0, and 0.5. Find its beta. Then calculate Jensen's alpha, the Sharpe ratio, and the Treynor ratio of both funds. Which fund suits Meera, who will put all her wealth in one fund? Which suits Rahul, who will add it to a diversified portfolio?**

| Fund | Return | Sigma | Beta |
|---|---|---|---|
| Growth | 17% | 22% | ? |
| Balanced | 14% | 12.5% | 1.0 |

#### Answer

**Core Idea:** A high return can come from skill or only from high risk, so divide or adjust the return by the risk taken.

1. **Growth fund beta** = `0.5*1.4 + 0.3*1.0 + 0.2*0.5 = 0.70 + 0.30 + 0.10` = **1.10**

2. **Three measures:**

| Measure | Growth | Balanced | Winner |
|---|---|---|---|
| **Alpha** = `Rp - [Rf + beta*(Rm - Rf)]` | `17 - (6 + 1.1*8)` = **+2.2%** | `14 - (6 + 1.0*8)` = **0%** | Growth |
| **Sharpe** = `(Rp - Rf) / sigma` | `11 / 22` = **0.50** | `8 / 12.5` = **0.64** | Balanced |
| **Treynor** = `(Rp - Rf) / beta` | `11 / 1.1` = **10.0** | `8 / 1.0` = **8.0** | Growth |

3. **What they mean:**
   - **Alpha:** the growth manager earned 2.2% more than CAPM requires, which suggests skill. The balanced manager added no value.
   - **Sharpe:** the balanced fund earns more for each unit of **total** risk.
   - **Treynor:** the growth fund earns more for each unit of **systematic** risk.

4. **Decision:**
   - **Meera chooses the balanced fund.** It is her entire wealth, so she carries all of its risk. Use Sharpe.
   - **Rahul chooses the growth fund.** His other holdings cancel its company risk, so only beta matters. Use Treynor and alpha.

**Instructor Stressed:** The Sharpe denominator is sigma, and the Treynor denominator is beta. That is the key difference, and the right measure depends on what your portfolio is. The growth fund beat the market by 3%, but its alpha is only 2.2%, and alpha tells the honest story.

**Exam Watch-Out:** You can average betas, but you cannot average sigmas, because sigma depends on correlation.

---

### Question 11 (Week 6 — Correlation Matrix and Three-Stock Portfolio Risk) [10 Marks]

**Use the data below to find the expected return and the risk of the portfolio with the matrix method. Which pair diversifies best? How many unique correlations do 3 stocks need, and how many do 20 stocks need?**

| Stock | Weight | Return | Sigma | Correlation with ABC | with PQR | with LMN |
|---|---|---|---|---|---|---|
| ABC | 0.5 | 14% | 20% | 1.0 | 0.5 | -0.1 |
| PQR | 0.3 | 10% | 10% | 0.5 | 1.0 | 0.2 |
| LMN | 0.2 | 16% | 30% | -0.1 | 0.2 | 1.0 |

#### Answer

**Core Idea:** Portfolio risk depends on how every pair of stocks moves together, and the matrix keeps all the pairs in order.

1. **Return** = `0.5*14 + 0.3*10 + 0.2*16 = 7 + 3 + 3.2` = **13.2%**

2. **Covariance matrix:** `Cov(i,j) = rho * sigma_i * sigma_j`. The diagonal is the variance, `sigma^2`.

| (% squared) | ABC | PQR | LMN |
|---|---|---|---|
| **ABC** | 400 | `0.5*20*10` = 100 | `-0.1*20*30` = -60 |
| **PQR** | 100 | 100 | `0.2*10*30` = 60 |
| **LMN** | -60 | 60 | 900 |

3. **Weights × matrix** (one number for each column):
   - ABC: `0.5*400 + 0.3*100 + 0.2*(-60) = 218`
   - PQR: `0.5*100 + 0.3*100 + 0.2*60 = 92`
   - LMN: `0.5*(-60) + 0.3*60 + 0.2*900 = 168`

4. **Result × weights:**
   - Variance = `218*0.5 + 92*0.3 + 168*0.2` = **170.2**
   - Risk = `sqrt(170.2)` = **13.05%**
   - The weighted average of the sigmas is 19%, so diversification saves almost 6%.

5. **Pairs:** `n(n - 1) / 2` gives **3** for 3 stocks and **190** for 20 stocks. The best pair is **ABC and LMN** (-0.1): one tends to rise when the other falls.

**Instructor Stressed:** The matrix method is the main skill of the week, and you need only the steps, not matrix theory. Look at the off-diagonal cells: a pair with a negative correlation is priceless for a portfolio.

**Exam Watch-Out:** Keep the minus sign of the negative covariance. It appears twice in the calculation. Correlation also does not prove that one stock causes the other to move.

---

## Unit 2: Bond Portfolio Management (Weeks 7–8, with the week 9 bond review)

### Question 12 (Week 7 — What a Bond Is) [6 Marks]

**You invest Rs 2,00,000 in 9% ABC Limited bonds. Each bond has a face value of Rs 1,000, annual coupons, and 4 years to maturity. Calculate your cash flows per bond and in total. Then compare a bond with a share, and compare this bond with four other types.**

#### Answer

**Core Idea:** A bond is a loan cut into small equal pieces. You are a lender with dated promises, not an owner.

*Chart: You pay once, collect small coupons, and get the face value back at the end. Cash flows of one bond. You pay Rs 1,000 today, receive Rs 90 in each of years 1 to 3, and receive Rs 1,090 in year 4.*

1. **Cash flows:**
   - `Coupon = coupon rate x face value` = 9% x Rs 1,000 = Rs 90 per bond each year.
   - Number of bonds = 2,00,000 / 1,000 = 200.
   - Years 1 to 3: Rs 90 per bond, **Rs 18,000 in total**.
   - Year 4: Rs 90 + Rs 1,000 = Rs 1,090 per bond, **Rs 2,18,000 in total**.
   - The **face value**, coupon rate, coupon frequency, and maturity fix these cash flows. Security, seniority, and terms describe how safe they are.

2. **Bond vs share:**

| | Bond | Share |
|---|---|---|
| **Your role** | Lender | Part owner |
| **Income** | Fixed coupon, then principal | Variable dividend and capital gain |
| **If the firm closes** | Paid before shareholders | Paid last, from what is left |

3. **The bond family:** ABC's bond is a **debenture**, which means a corporate bond. It is also **plain vanilla**: fixed coupons, then principal.

| Type | What changes | Reaction to interest rates |
|---|---|---|
| **Floating rate** | Coupon resets, for example repo rate + 2% | Lowest |
| **Convertible** | The holder can swap it for shares | Moderate |
| **Government (G-Sec)** | Very low default risk, fixed coupon | High |
| **Zero coupon** | No coupons, bought below face value | Highest |

**Instructor Stressed:** Analyse a bond per bond, as you analyse a share per share. Face value is critical, because the coupon is a percentage of it. The bond market is the lifeline of the economy and is far larger than the stock market.

**Exam Watch-Out:** A G-Sec is safe from default, but not from price falls. When market rates rise, its price drops too.

---

### Question 13 (Weeks 7–9 — Pricing a Bond by Hand) [10 Marks]

**ABC Limited has a 4-year bond with a face value of Rs 1,000 and a 9% annual coupon. The discount rate is 11%. (a) Calculate the price year by year. (b) Check it with the annuity shortcut. (c) Price a 4-year zero coupon bond with the same face value and discount rate.**

#### Answer

**Core Idea:** A bond is worth the present value of its future cash flows. Rupees on different dates cannot be added until you bring them all to today.

*Chart: The later the cash arrives, the more of it discounting removes. Cash flow and present value in each year. Rs 90 in year 1 is worth Rs 81 today. Rs 1,090 in year 4 is worth Rs 718 today, which is most of the price of Rs 937.95.*

1. **Year by year:** `P0 = C/(1+r) + C/(1+r)^2 + ... + (C+F)/(1+r)^T`, with C = 9% x 1,000 = Rs 90.

| Year | Cash flow (Rs) | Divide by | Present value (Rs) |
|---|---|---|---|
| 1 | 90 | 1.11 = 1.1100 | 81.08 |
| 2 | 90 | 1.11^2 = 1.2321 | 73.05 |
| 3 | 90 | 1.11^3 = 1.3676 | 65.81 |
| 4 | 90 + 1,000 = 1,090 | 1.11^4 = 1.5181 | 718.02 |

   **Price = Rs 937.95** (the rounded rows add to 937.96).

2. **Annuity shortcut:** equal coupons form an **annuity**, and the face value is one lump sum.
   - `P0 = C x [1 - (1+r)^(-T)]/r + F/(1+r)^T`
   - Coupons: 90 x (1 - 0.65873)/0.11 = 90 x 3.10245 = Rs 279.22
   - Face value: 1,000 / 1.51807 = Rs 658.73
   - **Price = 279.22 + 658.73 = Rs 937.95**, the same answer.

3. **Two special cases of the shortcut:**
   - **Zero coupon bond:** only the lump sum remains. `P0 = F/(1+r)^T` = 1,000 / 1.11^4 = **Rs 658.73**. The whole return is the gap of Rs 341.27 to the face value.
   - **Perpetual bond:** it pays coupons forever and never repays the face value, so only the coupons remain. `P0 = C/r`. A Rs 90 coupon forever is worth 90 / 0.11 = **Rs 818.18**.

**Meaning:** At Rs 937.95, a buyer earns 11% a year. The coupon bond sells below Rs 1,000 because its 9% coupon is less than the 11% that the market wants.

**Instructor Stressed:** You must be able to do this by hand with a calculator, for a 4-year or 5-year bond. Do not forget to add the principal at maturity. For bonds, discounting is the direction that matters: divide by 1 + r to come back to today.

**Exam Watch-Out:** Keep at least four decimals in the discount factors, and round only the final price.

---

### Question 14 (Weeks 7–8 — Coupon Rate, Discount Rate, and Yield Layers) [8 Marks]

**XYZ Infrastructure has a 5-year bond with an 8% coupon. The 5-year government bond yields 6.80%. Investors want 2.10% more for credit risk and 0.50% more for low liquidity. Calculate the discount rate and explain what it means. Contrast it with the coupon rate. What happens if (a) the RBI raises rates, or (b) only XYZ is downgraded?**

#### Answer

**Core Idea:** The coupon rate decides what you are owed. The discount rate decides what that promise is worth today.

*Chart: The discount rate is the safe rate plus one layer for each extra risk. A bar with three layers: 6.80% for the government bond, 2.10% for credit risk, and 0.50% for low liquidity, which add up to 9.40%. The coupon of 8% is shorter, so the bond sells below face value.*

1. **Build the discount rate in layers:**
   - `Discount rate = risk-free rate + risk premium`
   - Risk premium = credit spread 2.10% + liquidity premium 0.50% = 2.60%
   - **Discount rate = 6.80% + 2.60% = 9.40%**
   - The 5-year government yield already includes the **term premium**, the extra yield for lending longer.
   - The coupon of 8% is below 9.40%, so the bond sells below face value.

2. **What 9.40% means:** it is the **opportunity cost**, the return that you give up on other bonds of the same risk. For one bond, at one price, on one day, these names describe the same number: discount rate, yield to maturity, internal rate of return, required return, and market interest rate.

3. **Two different rates:**

| | Coupon rate (8%) | Discount rate (9.40%) |
|---|---|---|
| **Set by** | The issuer, at issue | The market, every day |
| **Applied to** | Face value | Every future cash flow |
| **Role** | Fixes the cash flows | Sets the price |

4. **When a layer moves:**
   - **(a) RBI raises rates:** the risk-free layer rises under every bond. This is a **parallel shift** if all yields rise equally, and all fixed-coupon prices fall.
   - **(b) Downgrade:** only XYZ's credit spread widens, so only XYZ's price falls.

**Instructor Stressed:** The discount rate is the most important concept in bond analysis. The exam gives you the number, but you must explain what it means. Bonds have a risk premium, as stocks do, but never use the Capital Asset Pricing Model (CAPM) or beta to find it.

**Exam Watch-Out:** There is no single market rate. Each mix of maturity, credit risk, and liquidity has its own.

---

### Question 15 (Weeks 7–9 — Premium, Par, Discount, and Fair Price) [8 Marks]

**Three 4-year bonds have the same credit rating and a face value of Rs 100. Their annual coupons are 6% (A), 9% (B), and 12% (C). The market rate is 9%. (a) Without a calculation, say which bond sells at a premium, at par, and at a discount. (b) Calculate the price of A. Is it the best buy? (c) The market rate rises to 10%. Find the new price of B.**

#### Answer

**Core Idea:** The coupons are fixed, so only the price can adjust. It moves until every comparable bond gives the same return.

*Chart: Different prices, the same 9% return, and all three end at Rs 100. Prices of three bonds until maturity at a market rate of 9%. The 12% bond starts at Rs 109.72 and falls to Rs 100. The 9% bond stays at Rs 100. The 6% bond starts at Rs 90.28 and rises to Rs 100.*

1. **Compare the coupon rate with the market rate:**

| Bond | Coupon vs 9% | Sells at | Price (Rs) |
|---|---|---|---|
| **A** | Lower | **Discount** | 90.28 |
| **B** | Equal | **Par** | 100.00 |
| **C** | Higher | **Premium** | 109.72 |

2. **Price of A:** 6/1.09 + 6/1.09^2 + 6/1.09^3 + 106/1.09^4
   - The terms are 5.50 + 5.05 + 4.63 + 75.09 = **Rs 90.28** (the unrounded sum).
   - A is not the best buy. You gain Rs 9.72 at maturity, but you receive Rs 3 less than B each year. C pays more each year, but you lose Rs 9.72 at maturity.
   - **All three bonds return 9% a year.**

3. **Why the prices must adjust:** if all three sold at Rs 100, everyone would buy C and nobody would buy A. Buying pushes C up, and selling pushes A down, until investors are indifferent. This is **no-arbitrage pricing**.

4. **Market rate rises to 10%:** new bonds now pay 10%, so B's 9% coupon looks weak.
   - Price of B = 9/1.10 + 9/1.10^2 + 9/1.10^3 + 109/1.10^4 = **Rs 96.83**
   - The rate went up and the price went down. B is now a discount bond.

**Instructor Stressed:** If the coupon rate equals the discount rate, write that the price equals the face value. You need no calculation. A cheaper bond is not a better opportunity. Compare only comparable bonds, with the same maturity and credit quality, and compare yields, not prices.

**Exam Watch-Out:** A longer maturity raises the price of a premium bond only. It lowers the price of a discount bond.

---

### Question 16 (Weeks 7–9 — Yield to Maturity) [10 Marks]

**(a) A 3-year bond has a face value of Rs 100 and a 9% annual coupon. It trades at Rs 95.11. Check that its yield to maturity (YTM) is 11%, and explain why it is above 9%. (b) A zero coupon bond costs Rs 75 and pays Rs 100 in 4 years. Find its YTM. (c) You can reinvest the coupons in (a) at only 6%. Find your actual return.**

#### Answer

**Core Idea:** YTM is the one discount rate that makes the present value of all cash flows equal to today's price. It is the return that you earn, if two assumptions hold.

1. **Check by pricing at 11%:**
   - 9/1.11 + 9/1.11^2 + 109/1.11^3 = 8.11 + 7.30 + 79.70 = **Rs 95.11**
   - This equals the market price, so **YTM = 11%**.
   - You collect the coupons and also gain 100 - 95.11 = Rs 4.89 at maturity. The gain lifts the YTM above the 9% coupon rate. A price above Rs 100 would do the opposite.

2. **Zero coupon bond:** there is one cash flow, so you can solve directly.
   - `YTM = (F/P)^(1/T) - 1` = (100/75)^(1/4) - 1 = 1.0746 - 1 = **7.46% a year**

3. **The two assumptions:** you hold the bond to maturity, and you reinvest every coupon at the YTM.

| Reinvestment rate | Value at year 3 (Rs) | Actual return |
|---|---|---|
| **11%** | 9 x 1.11^2 + 9 x 1.11 + 109 = 130.08 | (130.08/95.11)^(1/3) - 1 = **11%** |
| **6%** | 9 x 1.06^2 + 9 x 1.06 + 109 = 128.65 | (128.65/95.11)^(1/3) - 1 = **10.59%** |

   The bond paid everything that it promised, but you earned less than the YTM. The zero coupon bond has no coupons, so it does not have this problem.

**Instructor Stressed:** YTM is your actual return, not the coupon rate. Among bonds of similar risk, choose by YTM, not by price or coupon. Money is never left idle, so bond pricing uses compound interest. Reinvestment at the YTM is an assumption, and it is the weakness of YTM.

**Exam Watch-Out:** You will not have to solve the YTM of a coupon bond, because that needs Excel. Know what it means, and be ready to check a given YTM by pricing the bond.

---

### Question 17 (Weeks 7–8 — Interest Rate Risk, Reinvestment Risk, and Callable Bonds) [7 Marks]

**Compare interest rate risk with reinvestment risk. Then solve this case: ABC Limited has Rs 50 crore of 11% callable bonds, and you hold Rs 2,00,000 of them. Market rates fall to 7%, and ABC calls the bonds. Calculate the yearly effect on ABC and on you. Why must a callable bond offer a higher yield?**

#### Answer

**Core Idea:** Rising rates hurt the price of your bond, and falling rates hurt the income from your coupons. A call makes the second problem worse.

1. **Two opposite risks:**

| | Interest rate risk (price risk) | Reinvestment risk |
|---|---|---|
| **Hurts when rates** | Rise | Fall |
| **What suffers** | The selling price | The income on reinvested coupons |
| **Who feels it** | An investor who sells before maturity | An investor who reinvests coupons |
| **Strongest for** | Long bonds, low coupons | High coupons |
| **Zero coupon bond** | Highest for its maturity | None |

2. **The call:** a **callable bond** gives the issuer the right to repay early. ABC repays the 11% bonds and issues new bonds at 7%, as a homeowner refinances a loan.
   - ABC's interest: 11% x 50 = Rs 5.5 crore before, 7% x 50 = Rs 3.5 crore after. **ABC saves Rs 2 crore a year.**
   - Your income: 11% x 2,00,000 = Rs 22,000 before, 7% x 2,00,000 = Rs 14,000 after. **You lose Rs 8,000 a year.**
   - You get your principal back, but only when new bonds pay less.

3. **Why the yield is higher:**
   - The right to call is an **embedded option**, and it belongs only to the issuer. You cannot force the call or stop it.
   - When rates fall, a normal bond gains value. A callable bond gains little, because ABC can take it back.
   - The issuer pays you for this right with a higher coupon, a lower issue price, or both. In the same way, a tenant who can end a lease early pays more rent.

**Exam Watch-Out:** Check who owns the option. In a callable bond it is the issuer, so the investor wants a higher yield. In a convertible bond it is the holder, who can switch to shares.

---

### Question 18 (Week 8 — Why Bond Prices Move, and Convexity) [8 Marks]

**A bond fund is worth Rs 10,000 crore in the morning and Rs 9,700 crore in the evening, but no issuer has defaulted. Explain how this happens and name five forces that can cause it. A 10-year 8% bond at Rs 100 goes to Rs 114.72 if its yield falls to 6%, and to Rs 87.71 if its yield rises to 10%. What do these prices show?**

#### Answer

**Core Idea:** The cash flows are fixed, but the yield that the market demands changes every day. The price must follow it.

*Chart: A fall in yield helps you more than an equal rise hurts you. The price-yield curve of a 10-year 8% bond. A yield of 6% gives a price of Rs 114.72, a gain of 14.72. A yield of 10% gives Rs 87.71, a loss of 12.29. The line curves towards the origin.*

1. **Mark to market** means that you value a bond at today's market price, not at the price that you paid. The fund lost Rs 300 crore, or 3%, because yields rose on comparable bonds.

2. **Five forces that move yields:**

| Force | Example | Yield | Price |
|---|---|---|---|
| **Monetary policy** | RBI raises the repo rate | Up | Down |
| **Inflation** | Inflation is higher than expected | Up | Down |
| **Credit events** | IL&FS default in 2018; fear spread to sound firms (**contagion**) | Up for corporate bonds | Down |
| **Global spillover** | US rates rise and foreign investors leave India | Up | Down |
| **Supply and demand** | The government borrows more | Up | Down |

   When the RBI buys bonds, demand rises, so yields fall and prices rise.

3. **Four rules of price volatility:**
   - Price and yield move in opposite directions.
   - A fall in yield raises the price more than an equal rise lowers it.
   - A longer maturity makes the price more sensitive.
   - A lower coupon makes the price more sensitive.

4. **The two prices show the second rule:**
   - Yield down 2 points: 114.72 - 100 = **+Rs 14.72**
   - Yield up 2 points: 87.71 - 100 = **-Rs 12.29**
   - The gain is Rs 2.43 larger than the loss. The price-yield line is a curve that bends toward the origin. This shape is **convexity**, and it helps the bondholder.

**Instructor Stressed:** Bond price sensitivity is the concern of a bond portfolio manager, not of a stock portfolio manager.

**Exam Watch-Out:** Forces can work against each other. In a credit scare, government bond yields can fall while corporate yields rise.

---

### Question 19 (Weeks 8–9 — Duration and Modified Duration) [10 Marks]

**A 4-year bond has a face value of Rs 100, a 10% annual coupon, and a yield to maturity (YTM) of 10%. (a) Calculate its Macaulay duration. (b) Calculate its modified duration. (c) The YTM rises to 10.5%. Estimate the percentage price change and the new price without pricing the bond again.**

#### Answer

**Core Idea:** Duration is the average time to receive your money, weighted by present value. It also tells you how strongly the price reacts to a change in yield.

*Chart: Duration is the point where the present values balance. Present values of the bond by year: 9.09, 8.26, 7.51, and 75.13. The balance point is at 3.49 years, close to year 4, because most of the value arrives then.*

1. **Macaulay duration:** find each present value, divide by the price to get a weight, multiply by the year, and add.

| Year (t) | Cash flow | Present value at 10% | Weight = PV/100 | t x weight |
|---|---|---|---|---|
| 1 | 10 | 9.09 | 0.0909 | 0.0909 |
| 2 | 10 | 8.26 | 0.0826 | 0.1653 |
| 3 | 10 | 7.51 | 0.0751 | 0.2254 |
| 4 | 110 | 75.13 | 0.7513 | 3.0053 |
| **Total** | | **100.00** | **1.0000** | **3.4869** |

   **Duration = 3.49 years.** The coupon rate equals the YTM, so the price is Rs 100. Duration is below 4 years because some money arrives early. It is above the simple average of 2.5 years, because most value arrives in year 4.

2. **Modified duration:** `MD = D/(1 + YTM)` = 3.4869/1.10 = **3.17**. If the yield moves by 1 percentage point, the price moves by about 3.17% in the opposite direction.

3. **Estimated price change:** `% change in price = -MD x change in YTM`
   - Change in YTM = 10.5% - 10% = 0.5% = 0.005
   - Price change = -3.17 x 0.005 = -0.01585 = **-1.59%**
   - **New price = 100 x (1 - 0.01585) = about Rs 98.42**

4. **How good is the estimate?** The exact price is Rs 98.43. Duration draws a straight line, but the true curve bends (**convexity**). The actual fall is therefore slightly smaller. Trust the estimate for small changes only.

**Instructor Stressed:** Know the steps of duration by hand. Do not miss the minus sign: when YTM goes up, the price falls. If the exam gives you the duration, use it to estimate the new price. Do not price the bond again.

**Exam Watch-Out:** Write 0.5% as 0.005, and divide by 1 + YTM before you multiply.

---

### Question 20 (Week 8 — Long and Short Duration, and Silicon Valley Bank) [9 Marks]

**(a) Explain how maturity, coupon, and yield change duration. (b) Meera holds the three bonds below, all at a yield of 8%. Calculate the portfolio duration and the loss in rupees if all yields rise by 1 percentage point. (c) Silicon Valley Bank held USD 91 billion of securities with a duration of about 6.5 years. US rates then rose by 5.25 percentage points. Estimate the loss and explain the collapse.**

| Bond | Value (Rs crore) | Macaulay duration (years) |
|---|---|---|
| Short government bond | 300 | 3 |
| Corporate bond | 500 | 7 |
| 12-year zero coupon bond | 200 | 12 |

#### Answer

**Core Idea:** The later your money arrives, the longer the duration, and the harder a rate rise hits you.

1. **What changes duration:**

| If this rises | Duration | Reason |
|---|---|---|
| **Maturity** | Rises, but more and more slowly | Cash arrives later |
| **Coupon rate** | Falls | More cash arrives early |
| **Yield** | Falls | Distant cash flows lose the most value |

   A zero coupon bond has one payment, so its duration **equals** its maturity. For 10-year bonds at 8%, duration is 6.74 years with a 12% coupon, 8.12 with a 4% coupon, and 10 with no coupon.

2. **Portfolio duration:** weights are 300/1,000 = 0.30, 500/1,000 = 0.50, and 200/1,000 = 0.20.
   - `D_P = w1 x D1 + w2 x D2 + w3 x D3`
   - 0.30 x 3 + 0.50 x 7 + 0.20 x 12 = 0.9 + 3.5 + 2.4 = **6.8 years**

3. **Loss in rupees:**
   - Modified duration = 6.8/1.08 = 6.30
   - `Change in value = -MD x value x change in yield` = -6.30 x 1,000 x 0.01 = **about -Rs 63 crore**
   - To cut this risk, Meera can move money from the zero to the short bond.

4. **Silicon Valley Bank (2023):** long duration met a fast rate rise.
   - Estimate: -6.5 x 91 x 0.0525 = **about -USD 31 billion**
   - The actual paper loss was about USD 17 billion, partly because of coupons and early repayments. It was still larger than the bank's equity.
   - A forced sale then made the paper loss real.

**Exam Watch-Out:** Duration is not maturity. Maturity tells you when a bond ends, and duration tells you how strongly its price reacts.

---

### Question 21 (Week 8 — Balancing Two Risks: Immunisation) [10 Marks]

**(a) Rahul buys a 5-year 10% bond at its face value of Rs 100. Its duration is 4.17 years. Rates jump to 12% at once and stay there, and he sells after 3 years. Calculate the price effect and the reinvestment effect. (b) A fund must pay Rs 50 crore in 4 years. The yield is 8%. Bond X has a duration of 2.78 years, and Bond Y has 6.21 years. Build an immunised portfolio.**

#### Answer

**Core Idea:** A rate change moves the selling price and the coupon income in opposite directions. If you hold for exactly the duration, the two effects nearly cancel.

*Chart: The rate rise hurts until about the duration, then it helps. Net effect of a rate rise from 10% to 12% against the holding period. A sale after 3 years loses Rs 2.74. The effect is close to zero near the duration of 4.17 years, and it is a gain after that.*

1. **Rahul's two effects:**
   - **Selling price** (2 years left): 10/1.12 + 110/1.12^2 = 8.93 + 87.69 = Rs 96.62. **Price effect = -Rs 3.38.**
   - **Coupons at 12%:** 10 x 1.12^2 + 10 x 1.12 + 10 = Rs 33.74. At 10% they give Rs 33.10. **Reinvestment effect = +Rs 0.64.**
   - **Net effect = -3.38 + 0.64 = -Rs 2.74.**
   - He held for 3 years, less than the duration of 4.17 years, so the price effect wins. If he holds longer than the duration, the reinvestment effect wins.

2. **Immunisation** sets the portfolio duration equal to the date of the payment, here 4 years.
   - **Money needed today:** 50/1.08^4 = **Rs 36.75 crore**
   - **Weight of X:** `w x 2.78 + (1 - w) x 6.21 = 4`
   - w = (6.21 - 4)/(6.21 - 2.78) = 2.21/3.43 = **64.43%**
   - **Bond X:** 0.6443 x 36.75 = **Rs 23.68 crore**
   - **Bond Y:** 36.75 - 23.68 = **Rs 13.07 crore**

3. **What this achieves:**
   - If rates rise, the bonds lose value, but the coupons earn more. If rates fall, the opposite happens.
   - In both cases, the fund stays close to Rs 50 crore in year 4.

4. **Limits:** it works for small, **parallel** yield changes. Duration also drifts as time passes, so the manager must **rebalance**.

**Exam Watch-Out:** Match the duration, not the maturity, to the payment date. Then check your weights: 0.6443 x 2.78 + 0.3557 x 6.21 = 4.00.

---

## Unit 3: Derivatives (Weeks 9–10, with the option and futures classes of Weeks 11–13)

### Question 22 (Weeks 9 & 11 — Options, Rights, and the Four Positions) [6 Marks]

**Explain why an option is a derivative and name the terms that its contract fixes. ABC Limited trades at Rs 200, one contract has a notional value of Rs 4 lakh, and a call costs Rs 8 per share. Find the lot size and the cost of one lot. Then compare the four option positions.**

#### Answer

**Core Idea:** An option buyer pays for a **right**. The seller is paid to carry an **obligation**.

*Chart: Buyers can lose only the premium, sellers can gain only the premium. Payoffs of the four option positions. The long call and the long put have a small fixed loss. The short call and the short put are their mirror images, with a small fixed gain.*

1. **Derivative:** its value comes from an **underlying asset**, such as a share or an index. No share, no option.

2. **Fixed terms:** the underlying, the **strike price** K (the pre-decided price), the **expiry date**, and the **lot size**. Only the premium moves during the day. The exchange lists many strikes, and near-month, next-month, and far-month expiries.

3. **Lot size and cost:**
   - Lot size = notional value / spot price = 4,00,000 / 200 = **2,000 shares**
   - Cost of one lot = 8 × 2,000 = **Rs 16,000**
   - Meaning: Rs 16,000 gives control over shares worth Rs 4 lakh.

4. **Four positions** (C = call premium, P = put premium):

| Position | Right or duty | View | Maximum gain | Maximum loss |
|---|---|---|---|---|
| **Long call** | Right to buy at K | Bullish | No limit | C |
| **Short call** | Duty to sell at K | Not bullish | C | No limit |
| **Long put** | Right to sell at K | Bearish, or protects shares | K - P | P |
| **Short put** | Duty to buy at K | Not bearish | P | K - P, if the share falls to zero |

   Options have two uses: **protection** of an asset that you own, and **speculation** with little capital.

**Instructor Stressed:** Buying a right is going long, and selling a right is going short. Both sides cannot hold the option to choose. A buyer has capped losses. A seller has capped profits and very large losses, so selling calls needs experience.

**Exam Watch-Out:** A short call is not a long put. Both suit a falling price, but only the long put gains more as the price falls further.

---

### Question 23 (Weeks 9, 11 & 12 — Long Call and Short Call) [8 Marks]

**Rahul buys one ABC Limited call with strike Rs 420 at a premium of Rs 15. The spot price is Rs 400 and the lot size is 500. Calculate his profit at expiry prices of Rs 390, 425, 435, and 470. State the break-even point and the result for the seller.**

#### Answer

**Core Idea:** A call buyer risks a small fixed premium for a gain that grows with the share price.

*Chart: The buyer needs Rs 435 to break even, and the seller is the mirror image. Profit per share of a 420 call with a premium of Rs 15. The buyer loses Rs 15 up to Rs 420, breaks even at Rs 435, and gains Rs 35 at Rs 470. The seller has the opposite result.*

1. **Formulas at expiry** (S = spot price, K = strike):
   - `Intrinsic value = max(S - K, 0)`
   - `Profit per share = max(S - K, 0) - premium`
   - Cost today = 15 × 500 = **Rs 7,500**

2. **Results:**

| Expiry price (Rs) | Intrinsic value | Exercise? | Buyer, per share | Buyer, one lot (Rs) | Seller, one lot (Rs) |
|---|---|---|---|---|---|
| 390 | 0 | No | -15 | **-7,500** | +7,500 |
| 425 | 5 | Yes | -10 | **-5,000** | +5,000 |
| 435 | 15 | Yes | 0 | **0** | 0 |
| 470 | 50 | Yes | +35 | **+17,500** | -17,500 |

3. **Break-even** = K + premium = 420 + 15 = **Rs 435**. The share must rise 8.75% from Rs 400 before Rahul earns anything.

4. **Meaning:** at Rs 470 he buys at Rs 420, sells at Rs 470, and earns 17,500 / 7,500 = 233% on the premium. At or below Rs 420 he loses 100% of it. The **short call** is the exact mirror image: the gain stops at Rs 7,500, and the loss has no limit.

**Instructor Stressed:**

- Assume that you stand on the expiry date, so time value is zero. The payoff line bends at the strike price, not at the break-even point.
- Find S - K first, then subtract the premium, then multiply by the given lot size.
- Option buying is highly risky. If the share does not cross the strike, the whole premium is lost.

**Exam Watch-Out:** At Rs 425 Rahul still exercises, although he makes a loss. Exercise recovers Rs 5 of the Rs 15 that he paid.

---

### Question 24 (Weeks 9 & 11 — Long Put, Short Put, and the Zero-Sum Result) [8 Marks]

**Zomato trades at Rs 250. Anjali buys one put with strike Rs 240 at a premium of Rs 8, and the lot size is 1,000. Calculate the profit of the buyer and the seller at expiry prices of Rs 260, 236, 232, and 200. Find the break-even point and the largest gain, and say why anyone would sell this put.**

#### Answer

**Core Idea:** A put gains when the share falls, and each rupee that the buyer gains comes from the seller.

*Chart: A put pays when the share falls below Rs 232. Profit per share of a 240 put with a premium of Rs 8. The buyer gains Rs 32 at Rs 200, breaks even at Rs 232, and loses Rs 8 above Rs 240. The seller has the opposite result.*

1. **Formula at expiry:** `Buyer's profit per share = max(K - S, 0) - premium`. The seller's result has the opposite sign.

2. **Results:**

| Expiry price (Rs) | K - S, minimum 0 | Buyer, per share | Buyer, one lot (Rs) | Seller, one lot (Rs) | Sum |
|---|---|---|---|---|---|
| 260 | 0 | -8 | **-8,000** | +8,000 | 0 |
| 236 | 4 | -4 | **-4,000** | +4,000 | 0 |
| 232 | 8 | 0 | **0** | 0 | 0 |
| 200 | 40 | +32 | **+32,000** | -32,000 | 0 |

3. **Break-even and limits:**
   - Break-even = K - premium = 240 - 8 = **Rs 232**
   - Anjali's maximum loss = 8 × 1,000 = **Rs 8,000**
   - Her maximum gain, if the share falls to zero = (240 - 8) × 1,000 = **Rs 2,32,000**
   - The last column shows a **zero-sum** contract: the two results always add to zero.

4. **Why sell a put?** The seller has a neutral or bullish view and wants the premium. In a **cash-secured put**, a long-term investor keeps cash ready and is happy to buy at Rs 240.
   - Share above Rs 240: keep Rs 8,000.
   - Share below Rs 240: buy at an effective cost of 240 - 8 = **Rs 232 per share**.

**Instructor Stressed:** A put is the reverse of a call, so use K - S and not S - K. Mixing up the two causes big mistakes in the exam. Be ready to define a **short put**: you sell another trader the right to sell the share to you.

**Exam Watch-Out:** Subtract the premium for a put break-even. Add it for a call.

---

### Question 25 (Weeks 9, 11 & 12 — Premium, Intrinsic Value, Time Value, and Square Off) [8 Marks]

**Zomato trades at Rs 255. Use the time values below to find each option price and its moneyness. Rahul buys the 240 call (lot 1,000), and a week later the spot is Rs 275 and the call trades at Rs 37: should he square off or exercise?**

| Option | 240 call | 270 call | 270 put | 240 put |
|---|---|---|---|---|
| **Time value (Rs)** | 3.70 | 2.75 | 3.40 | 2.30 |

#### Answer

**Core Idea:** Premium = what the option is worth if used now + the price of uncertainty until expiry.

*Chart: Only options in the money have intrinsic value, but all have time value. Premium of four options split into two parts. The 240 call and the 270 put have Rs 15 of intrinsic value plus time value. The 270 call and the 240 put have only time value, Rs 2.75 and Rs 2.30.*

1. **Prices:** `Premium = intrinsic value + time value`. Intrinsic value is `max(S - K, 0)` for a call and `max(K - S, 0)` for a put.

| Option | Intrinsic value | Premium (Rs) | Moneyness |
|---|---|---|---|
| 240 call | 255 - 240 = 15 | 15 + 3.70 = **18.70** | In the money |
| 270 call | 0 | 0 + 2.75 = **2.75** | Out of the money |
| 270 put | 270 - 255 = 15 | 15 + 3.40 = **18.40** | In the money |
| 240 put | 0 | 0 + 2.30 = **2.30** | Out of the money |

   If S = K, the option is **at the money**: all time value.

2. **Square off or exercise?**
   - New premium: intrinsic value 275 - 240 = 35, time value 37 - 35 = 2.
   - Square off (sell the same call): (37 - 18.70) × 1,000 = **Rs 18,300**
   - Exercise value only: (35 - 18.70) × 1,000 = **Rs 16,300**
   - **Square off**: it earns Rs 2,000 more and avoids share trading costs.

3. **What moves the premium:**
   - Spot up: calls gain and puts lose.
   - Higher strike: a call is cheaper and a put is dearer.
   - More time or more **volatility**: both premiums rise.

**Instructor Stressed:**

- Never write a negative intrinsic value. For the 270 call it is 0, not -15.
- The exam gives the time value (also called sigma). It is larger for a longer expiry and zero on expiry.
- About 99% of option trades are squared off, not exercised.

**Exam Watch-Out:** To square off, match the underlying, expiry date, and strike. Another strike opens a new position.

---

### Question 26 (Weeks 9, 10 & 13 — Protective Put) [10 Marks]

**An investor bought 100 shares at Rs 75. They now trade at Rs 2,700, but a war may push the price down: should she sell or hedge? For a 2,600 put at a premium of Rs 60, calculate the cost, the maximum loss, and the result at Rs 2,200, 2,600, and 2,900, then compare a 2,700 put at Rs 110.**

#### Answer

**Core Idea:** A **protective put** (shares + long put) is insurance: a premium buys a floor and keeps the upside. The combined payoff looks like a long call (**financial engineering**).

*Chart: The put sets a floor under the loss and keeps the gain above it. Result per share against the expiry price. Shares alone lose Rs 500 at Rs 2,200. Shares with the 2,600 put never lose more than Rs 160, break even at Rs 2,760, and gain Rs 60 less than the shares alone if the price rises.*

1. **Sell or hedge?** Sell if the problem is **internal**, such as poor governance or falling margins. Hedge if the risk is **external**, such as a war, and the company is still good. So she **hedges**.

2. **Result from today's price** (S0 = 2,700, K = 2,600, P = 60):
   - `Net = (S - S0) + max(K - S, 0) - P`
   - Cost = 60 × 100 = **Rs 6,000**

| Expiry price (Rs) | Shares | Put, after premium | Net per share | Net, 100 shares (Rs) |
|---|---|---|---|---|
| 2,200 | -500 | 400 - 60 = +340 | -160 | **-16,000** |
| 2,600 | -100 | -60 | -160 | **-16,000** |
| 2,900 | +200 | -60 | +140 | **+14,000** |

   - Maximum loss = S0 - K + P = 2,700 - 2,600 + 60 = **Rs 160 per share**
   - Floor = K - P = **Rs 2,540**. Break-even = S0 + P = **Rs 2,760**.
   - Without the put, she loses Rs 50,000 at Rs 2,200.

3. **The 2,700 put:** cost Rs 11,000, maximum loss 0 + 110 = **Rs 110 per share**. She pays more for a higher floor of Rs 2,590.

**Instructor Stressed:**

- Use the current spot price. The purchase price of Rs 75 is **sunk**.
- You can hedge only an asset that you already hold.
- A hedge is not free. The premium is the **compensation** that the other side demands, and it rises with the pre-decided selling price.

**Exam Watch-Out:** If the price rises, the put does not cancel the gain. It costs only the premium.

---

### Question 27 (Weeks 10, 11 & 13 — Forward vs Futures vs Option) [8 Marks]

**Ramu agrees to sell wheat to Neha at Rs 25 per kg in 3 months, but the price falls to Rs 20 and Neha disappears. Explain the problem and how an exchange solves it. Then compare one lot (1,000) of long futures at Rs 105 with a 105 call at Rs 4, if the spot ends at Rs 65 or Rs 135.**

#### Answer

**Core Idea:** A forward is a private promise, a futures contract is a guaranteed promise, and an option is a paid right.

*Chart: The call gives up Rs 4,000 of the gain to cap the loss at Rs 4,000. Result for one lot. At Rs 65 the long futures loses Rs 40,000 and the call loses Rs 4,000. At Rs 135 the futures gains Rs 30,000 and the call gains Rs 26,000.*

1. **The problem and the solution:**
   - Ramu is **short** (he promised to sell) and Neha is **long** (she promised to buy). Her failure to honour the deal is **counterparty risk**.
   - A forward is also custom-made, so it is hard to pass to someone else.
   - An **exchange** stands between the two sides and guarantees both. It standardises quantity, quality, and dates, so a trader can close early.

2. **Comparison:**

| | Forward | Futures | Option |
|---|---|---|---|
| **Market** | Private, over the counter | Exchange | Exchange |
| **Who is bound** | Both sides | Both sides | Seller only |
| **Paid at the start** | Nothing | Refundable margin | Premium, not refundable |
| **Counterparty risk** | High | Exchange guarantee | Exchange guarantee |

3. **Futures vs call at expiry:** `Long futures = S - F` and `Long call = max(S - K, 0) - premium`

| Spot (Rs) | Long futures, one lot (Rs) | Long call, one lot (Rs) |
|---|---|---|
| 65 | (65 - 105) × 1,000 = **-40,000** | -4 × 1,000 = **-4,000** |
| 135 | (135 - 105) × 1,000 = **+30,000** | (30 - 4) × 1,000 = **+26,000** |

   The call costs Rs 4,000 of the gain, but it caps the loss.

**Instructor Stressed:** A futures contract binds both sides, so a long futures gives no downside protection. Its payoff is a **straight line** because no premium is paid. An option payoff bends at the strike because the buyer can walk away.

**Exam Watch-Out:** Futures have two positions (long and short). Options have four. Margin is a deposit, not a price.

---

### Question 28 (Weeks 10 & 13 — Futures Price, Basis, and Convergence) [8 Marks]

**A share trades at Rs 800 and the risk-free rate is 7.5% a year. Find the theoretical price of a 2-month futures contract and the basis. If the market futures price is Rs 822 (lot 500), show the arbitrage and check it for a final share price of Rs 835.**

#### Answer

**Core Idea:** A futures price is today's spot price grown at the risk-free rate, because buying now with borrowed money gives the same share later.

*Chart: The futures price meets the spot price on expiry. With a share price of Rs 800, the fair futures price is Rs 810 two months before expiry and falls to Rs 800 on expiry. The market price of Rs 822 is Rs 12 above the fair price.*

1. **Theoretical price** (simple interest, m = months to expiry):
   - `F = S * (1 + r * m/12)`
   - F = 800 × (1 + 0.075 × 2/12) = 800 × 1.0125 = **Rs 810**

2. **Basis** = spot - futures = 800 - 810 = **-Rs 10**. It is usually negative, because the futures price includes interest. It shrinks to zero by expiry.

3. **Arbitrage at Rs 822:** the futures price is too high by 822 - 810 = Rs 12. Sell what is dear and buy what is cheap.
   - Today: borrow Rs 800, buy the share, and sell the futures at Rs 822.
   - On expiry: deliver the share, receive Rs 822, and repay Rs 810.
   - Locked profit = 12 × 500 = **Rs 6,000**, before costs.

4. **Check at Rs 835**, where futures price = spot price = 835:

| Part | Result per share (Rs) |
|---|---|
| Share: 835 - 800 | +35 |
| Short futures: 822 - 835 | -13 |
| Interest: 810 - 800 | -10 |
| **Total** | **+12** |

   The profit is the same at any final price. Such trades push the futures price back towards Rs 810. If the futures price were below Rs 810, the trades would reverse: sell the share short and buy the futures.

**Instructor Stressed:** On expiry the futures price equals the spot price, by the **law of convergence**. No time is left, so there is no future to price. Futures pricing is a basic time value of money application, and the futures price always depends on the spot price.

**Exam Watch-Out:** Change the yearly rate to the contract period first. Real gaps can vanish after brokerage, taxes, and borrowing costs. State your basis convention, because some texts use futures - spot.

---

### Question 29 (Weeks 10 & 13 — Margin, Mark to Market, and Leverage) [10 Marks]

**Rahul goes long one futures contract at Rs 500 (lot 500), with an initial margin of 20% and a maintenance margin of Rs 37,500. The price closes at Rs 508, 490, and 472 on the next three days. Calculate the leverage, the daily margin balance, the day of the margin call, and the percentage of the deposit lost.**

#### Answer

**Core Idea:** A small deposit controls a large position, so the exchange settles gains and losses in cash every evening.

*Chart: Two bad days take the balance below the maintenance margin. Margin balance by day: Rs 50,000, 54,000, 45,000, and 36,000. The maintenance margin is Rs 37,500, so day 3 brings a margin call.*

1. **Deposit and leverage:**
   - Contract value = 500 × 500 = Rs 2,50,000
   - Initial margin = 20% × 2,50,000 = **Rs 50,000**
   - `Leverage = contract value / initial margin` = 2,50,000 / 50,000 = **5 times**

2. **Mark to market:** `Daily settlement = (today's close - previous close) * lot size`

| Day | Close (Rs) | Settlement (Rs) | Balance (Rs) | Status |
|---|---|---|---|---|
| 0 | 500 | - | 50,000 | Position opened |
| 1 | 508 | +8 × 500 = +4,000 | **54,000** | Safe |
| 2 | 490 | -18 × 500 = -9,000 | **45,000** | Safe |
| 3 | 472 | -18 × 500 = -9,000 | **36,000** | Below 37,500: **margin call** |

3. **Margin call on day 3:** to restore the initial margin, Rahul adds 50,000 - 36,000 = **Rs 14,000**. If he does not pay, the broker can close his position.

4. **Effect of leverage:**
   - Price fall = 28 / 500 = 5.6%
   - Loss on the deposit = 14,000 / 50,000 = **28%** = 5.6% × 5
   - The short trader gains the same Rs 14,000, so that balance is Rs 64,000.

   Daily settlement keeps each loss small and protects the exchange if a trader fails to pay. But Rahul can be forced out at a bad moment, even if the price recovers later.

**Instructor Stressed:** A long futures is an obligation, so it gives no downside protection. Multiply the loss per share by the lot size to see the full loss: here 28 × 500 = Rs 14,000.

**Exam Watch-Out:** Use the previous day's close, not the entry price, for each settlement. Margin is a refundable deposit that both sides pay.

---

### Question 30 (Weeks 10 & 13 — Hedging a Portfolio with Index Futures) [10 Marks]

**Meera holds a fund worth Rs 8 crore with beta 1.25, and the Nifty and its futures are both at 25,000 (lot 20). How many contracts hedge the fund, and what is the result if the Nifty falls or rises 4% by expiry? Compare this with a 25,000 put at 250 points on the same number of lots.**

#### Answer

**Core Idea:** A hedge gains when your asset loses. Short futures lock the value, while a put insures it.

*Chart: Futures lock the value, and a put keeps the upside for a fee. Result in Rs lakh against the Nifty move. The fund alone loses 40 if the Nifty falls 4% and gains 40 if it rises 4%. With futures the result is always 0. With puts it is minus 10 after a fall and plus 30 after a rise.*

1. **Hedge ratio:** `N = (beta * portfolio value) / (futures price * lot size)`
   - One contract = 25,000 × 20 = Rs 5 lakh
   - N = (1.25 × 8 crore) / 5 lakh = 10 crore / 5 lakh = **200 contracts, short**

2. **Workings for a 4% move (1,000 points):**
   - Fund = 1.25 × 4% × 8 crore = Rs 40 lakh
   - Futures = 1,000 × 20 × 200 = Rs 40 lakh
   - Put cost = 250 × 20 × 200 = Rs 10 lakh

| Rs lakh | Nifty falls 4% | Nifty rises 4% |
|---|---|---|
| Fund alone | -40 | +40 |
| Short futures | +40 | -40 |
| **Fund + short futures** | **0** | **0** |
| Long put, after premium | 40 - 10 = +30 | -10 |
| **Fund + put** | **-10** | **+30** |

3. **Decision:** choose futures for certainty at no premium. Choose the put to keep the upside and accept a known cost of Rs 10 lakh.

4. **Keep the hedge correct:**
   - Without beta, she shorts only 160 contracts. A 4% fall then leaves a loss of 40 - 32 = **Rs 8 lakh**.
   - Beta changes, so update N. Each change has a trading cost.

**Instructor Stressed:**

- You need an asset in hand first, and an instrument whose profit moves opposite to it. Long shares need **short** futures, not long futures.
- There is no free lunch. A put costs a premium, and short futures give up all the upside.
- Contracts expire in 1 to 3 months, but new ones always exist. A longer hedge **rolls** into the next contract.

**Exam Watch-Out:** Index futures settle in cash and remove only market risk. Company-specific risk stays.

---

### Question 31 (Week 10 — Covered Call, Straddle, and Strangle) [10 Marks]

**ABC Limited trades at Rs 500. For each strategy, find the cost or income, the break-even points, the profit per share at Rs 430, 500, and 560, and the market view that fits.**

| Strategy | Trades |
|---|---|
| **Covered call** | Own the share at Rs 500, sell the 530 call at Rs 12 |
| **Long straddle** | Buy the 500 call at Rs 22 and the 500 put at Rs 18 |
| **Long strangle** | Buy the 530 call at Rs 12 and the 470 put at Rs 9 |

#### Answer

**Core Idea:** A covered call earns income in a calm market. A straddle or strangle pays for a chance to gain from a large move in either direction.

*Chart: A covered call earns in a calm market, the other two need a big move. Profit per share of three strategies. The covered call gains between Rs 488 and above, up to Rs 42. The straddle gains below Rs 460 or above Rs 540. The strangle gains below Rs 449 or above Rs 551.*

1. **Cost and break-even:**
   - **Covered call:** income Rs 12. Break-even = 500 - 12 = **Rs 488**. Maximum gain = 530 - 500 + 12 = **Rs 42**.
   - **Straddle:** cost 22 + 18 = Rs 40. Break-evens = 500 - 40 = **Rs 460** and 500 + 40 = **Rs 540**.
   - **Strangle:** cost 12 + 9 = Rs 21. Break-evens = 470 - 21 = **Rs 449** and 530 + 21 = **Rs 551**.

2. **Profit per share at expiry:**

| Expiry price (Rs) | Covered call | Straddle | Strangle |
|---|---|---|---|
| 430 | -70 + 12 = **-58** | 70 - 40 = **+30** | 40 - 21 = **+19** |
| 500 | 0 + 12 = **+12** | 0 - 40 = **-40** | 0 - 21 = **-21** |
| 560 | 60 - 30 + 12 = **+42** | 60 - 40 = **+20** | 30 - 21 = **+9** |

3. **Which view fits:**
   - **Covered call:** calm or slightly rising. You collect income, give up gains above Rs 530, and have only a small cushion in a fall.
   - **Straddle:** a large move, direction unknown, such as before a budget.
   - **Strangle:** the same view for less money, but it needs a bigger move.

**Instructor Stressed:** Work out every payoff as if you stand on the expiry date. Time value is then zero, and each option is worth only its intrinsic value.

**Exam Watch-Out:** Premiums are high before the news and can collapse after it (**volatility crush**), so a small move still loses money.

---

## Unit 4: Financial Markets and Banks (Weeks 1–2)

### Question 32 (Week 1 — Flow of Funds and Why Banks Exist) [6 Marks]

**Anjali has Rs 5 lakh of savings, and a shop owner whom she does not know needs a Rs 5 lakh loan. Compare direct and indirect finance. Explain the problems that a bank solves for her, and separate adverse selection from moral hazard.**

#### Answer

**Core Idea:** Finance moves money from people who have a surplus to people who can use it, and a bank makes that journey cheaper and safer.

*Chart: A bank stands between the saver and the borrower, and carries the risk. Two routes for savings. In direct finance, Anjali buys a bond from a company and carries the risk. In indirect finance, Anjali deposits in a bank, the bank lends to the shop, and the bank carries the risk.*

1. **Two routes for the same money:**

| | Direct finance | Indirect finance |
|---|---|---|
| **Route** | Saver → market → borrower | Saver → **financial intermediary** → borrower |
| **Example** | Anjali buys a bond that a company issues | Anjali deposits in a bank, and the bank lends to the shop |
| **Who carries the borrower's risk** | Anjali | The bank |
| **Share of world financing** | Smaller | Larger |

2. **What the bank solves:**
   - **Transaction costs:** one legal contract for one small loan is expensive. A bank spreads this cost over thousands of loans.
   - **Asset transformation:** the bank borrows short (deposits) and lends long (loans). Anjali can withdraw at any time, although the shop repays over years. The bank earns the **interest spread**.
   - **Asymmetric information:** the shop owner knows more about the shop than Anjali does. The bank has the skill to check.

3. **Two information problems:**

| | Adverse selection | Moral hazard |
|---|---|---|
| **When** | **Before** the loan | **After** the loan |
| **Problem** | The riskiest borrowers try hardest to get a loan | The borrower uses the money for a risky side bet |
| **Fix** | **Screening:** accounts, repayment history | **Monitoring:** regular statements, limits on use |

4. **If the route breaks:** in September 2008, Lehman Brothers failed and banks stopped lending to each other. Healthy firms could not borrow even for salaries.

**Instructor Stressed:** Finance has two pillars, investors who supply capital and firms who use it, and neither works alone. You must be able to define finance in your own words by the end of the course.

**Exam Watch-Out:** A company that sells bonds to investors uses direct finance, even if a bank helps to sell them. The test is whose claim the saver holds.

---

### Question 33 (Week 1 — Six Principles of Finance and the Principal-Agent Problem) [6 Marks]

**ABC Limited can spend Rs 500 crore on a factory that raises the value of the firm. Its chief executive, who owns no shares, prefers a grand head office. Name this problem and suggest two solutions. Then explain the six principles of finance with one example each, and compare the four types of investors who may own ABC's shares.**

#### Answer

**Core Idea:** Every financial decision weighs time, risk, information, and the interests of the people who decide.

1. **The problem:** this is the **principal-agent problem**. The shareholders are the **principals** (owners), and the manager is their **agent**. The agent chases status, pay, or power, and the owners lose value.
   - **Solution 1:** link pay to results, for example with bonuses and stock options.
   - **Solution 2:** ask managers to own shares, so that they gain and lose with the owners.

2. **Six principles:**

| Principle | Meaning | Example |
|---|---|---|
| **Time value of money** | Money today is worth more than the same money later | Rs 1,00,000 at 6% is Rs 1,06,000 in one year |
| **Risk and return** | A higher expected return needs higher risk | A share against a government bond |
| **Diversification** | Spreading money reduces risk | Stocks from several sectors |
| **Market efficiency** | Prices already reflect public information | Old news gives no extra profit |
| **Principal-agent problem** | Managers may not serve the owners | The head office above |
| **Trust and ethics** | Finance fails without honesty | Fraud destroys a firm's reputation |

3. **Four types of investors:**

| Investor | Whose money | Goal |
|---|---|---|
| **Retail** | Own savings | Personal goals |
| **Institutional** | Other people's money, such as an insurer | Long-term stability |
| **Government** | Surplus public funds | Safety |
| **Foreign** | Capital from another country | Spread risk across countries |

**Instructor Stressed:** Risk and return go hand in hand. Money under the mattress has no risk, but its real return is negative. Invest early, because compounding needs time.

**Exam Watch-Out:** The principals are the owners, not the managers. One lesson summary lists "cash flows" and "incentives and behaviour" as principles 5 and 6. The video uses the list above.

---

### Question 34 (Weeks 1–2 — Wealth, Income, and Real Return) [10 Marks]

**Jyoti starts on 1 January 2026 with no wealth. She earns Rs 1,20,000 a month, spends Rs 80,000 a month, and pays Rs 1,20,000 a year for holidays. On 31 December 2026 she invests 70% of her saving at 10% simple interest. The year 2027 repeats 2026, and bank money earns nothing. (a) Find her wealth on 31 December 2027. (b) A fixed deposit (FD) pays 8%, tax is 25%, and inflation is 6.5%. Find the real return. (c) An app promises to double her money in one year. Advise her.**

#### Answer

**Core Idea:** Income and saving build wealth, but only a return above tax and inflation makes you richer.

*Chart: Tax and inflation turn an 8% deposit into a small loss. The deposit pays 8%. Tax takes 2%, which leaves 6%. Inflation takes 6.5%, which leaves a real return of minus 0.5%.*

1. **Wealth:** `Wealth at end = Wealth at start + Income - Spending`
   - Saving in 2026 = (1,20,000 - 80,000) x 12 - 1,20,000 = Rs 3,60,000
   - Invested = 70% x 3,60,000 = Rs 2,52,000. Bank = Rs 1,08,000. Wealth is still Rs 3,60,000.
   - Return in 2027 = `P x r x t` = 2,52,000 x 0.10 x 1 = Rs 25,200
   - Saving in 2027 = Rs 3,60,000
   - **Wealth on 31 December 2027 = 3,60,000 + 3,60,000 + 25,200 = Rs 7,45,200**

2. **Real return:** `After-tax return = r x (1 - tax rate)`
   - After-tax return = 8% x (1 - 0.25) = 6%
   - **Real return = 6% - 6.5% = -0.5%** (approximate)
   - Meaning: Rs 100 grows to Rs 106, but the same goods now cost Rs 106.50. Her balance rises and her buying power falls.

3. **The promise:** she must refuse.
   - Returns must match the economy. Gross domestic product (GDP) grows by less than 8% a year, so 100% is **speculation**, not investment.
   - **Risk and return go hand in hand.** A very high promised return means a very high risk of loss. Most people are **risk averse**, so she must ask about the probability of loss first.

**Instructor Stressed:** Wealth is what you own on one date, and income is what you earn over a period. Saving is money that you did not spend, and investing is what you do with it. A laptop for fun is spending, but a laptop for paid work is investing. Keep 4 to 6 months of expenses as savings, then invest the rest. Always compare a return with inflation. Small investors with little patience fall into get-rich-quick traps.

**Exam Watch-Out:** Moving money from the bank to an investment does not change wealth. Do not add the Rs 2,52,000 a second time.

---

### Question 35 (Week 2 — Money Supply, Prices, and the Inflation Target) [8 Marks]

**(a) State the three functions of money, and calculate M1, M2, and M3 from the table. (b) In a small economy, money supply is Rs 200, velocity is 4, and real output is 160 units. Money supply rises by 10%. Find the new price level if output stays at 160 units, and if output grows to 168 units. (c) Inflation stays at 10%. What must the Reserve Bank of India (RBI) do under its inflation target?**

| Item | Rs lakh crore |
|---|---|
| Currency in circulation | 30 |
| Demand deposits | 25 |
| Savings deposits | 60 |
| Small time deposits | 35 |
| Large deposits and institutional funds | 50 |

#### Answer

**Core Idea:** More money raises prices when the economy cannot produce more goods.

1. **Functions of money:** a **medium of exchange** (you pay with it, so no barter), a **unit of account** (one measure of value), and a **store of value** (it keeps buying power for later).

2. **Money supply, from narrow to broad:**
   - M1 = currency + demand deposits = 30 + 25 = **Rs 55 lakh crore**
   - M2 = M1 + savings + small time deposits = 55 + 60 + 35 = **Rs 150 lakh crore**
   - M3 = M2 + large deposits and institutional funds = 150 + 50 = **Rs 200 lakh crore**

3. **Quantity theory of money:** `money supply x velocity = real output x price level`

| Case | Spending (Rs) | Output | Price level (Rs) | Change in prices |
|---|---|---|---|---|
| **Before** | 200 x 4 = 800 | 160 | 800 / 160 = **5.00** | |
| **Output fixed** | 220 x 4 = 880 | 160 | 880 / 160 = **5.50** | **+10%** |
| **Output grows** | 880 | 168 | 880 / 168 = **5.24** | **+4.8%** |

   Meaning: at full capacity, 10% more money gives 10% higher prices. **Monetarists** stress this direct link. **Keynesians** say that more money first lowers interest rates, and then spending rises.

4. **Inflation target:** the RBI aims for **4%**, inside a band of **2% to 6%**. Inflation of 10% is outside the band. The RBI must explain the miss and use **contractionary policy**, such as a higher repo rate. The cost is slower growth, because growth, price stability, and full employment pull against each other.

**Instructor Stressed:** Nothing eats into purchasing power like inflation, so central banks raise interest rates when it rises.

**Exam Watch-Out:** The target is 4%. The 2% to 6% range is only the tolerance around it.

---

### Question 36 (Week 2 — Monetary Policy and Credit Creation) [8 Marks]

**A deposit of Rs 10,000 enters the banking system, and the reserve ratio is 20%. Show the first three banks in the chain, and calculate total deposits and new money. Repeat the totals for a ratio of 12.5%. Is this change expansionary, and which tools does the Reserve Bank of India (RBI) use to fight inflation?**

#### Answer

**Core Idea:** Banks create money when they lend, and the central bank controls how much there is to lend and how many times it multiplies.

*Chart: Each loan becomes the next bank's deposit, but the steps get smaller. Deposits in eight banks at a 20% reserve ratio: Rs 10,000, 8,000, 6,400, 5,120, 4,096, 3,277, 2,621, and 2,097. The whole chain adds up to Rs 50,000, of which Rs 40,000 is new money.*

1. **The chain at 20%:** each bank keeps 20% and lends 80%. The loan becomes a deposit in the next bank.

| Bank | Deposit (Rs) | Reserve (Rs) | Loan (Rs) | Total deposits so far (Rs) |
|---|---|---|---|---|
| **A** | 10,000 | 2,000 | 8,000 | 10,000 |
| **B** | 8,000 | 1,600 | 6,400 | 18,000 |
| **C** | 6,400 | 1,280 | 5,120 | 24,400 |

2. **Totals:** `Money multiplier = 1 / reserve ratio` and `Total deposits = first deposit x multiplier`

| Reserve ratio | Multiplier | Total deposits | New money (total - first deposit) |
|---|---|---|---|
| **20%** | 1 / 0.20 = 5 | **Rs 50,000** | **Rs 40,000** |
| **12.5%** | 1 / 0.125 = 8 | **Rs 80,000** | **Rs 70,000** |

   Meaning: a lower ratio lets each rupee support more loans, so the cut is **expansionary**. Money supply rises, interest rates fall, and spending and jobs grow.

3. **Tools in both directions:**

| Tool | Works through | To support growth | To fight inflation |
|---|---|---|---|
| **Open market operations** | Monetary base | Buy government securities | **Sell** securities |
| **Repo rate** | Monetary base | Cut the rate | **Raise** the rate |
| **Reserve ratio** | Multiplier | Cut the ratio | **Raise** the ratio |

   The **monetary base** is currency in circulation plus bank reserves. In 2020, the RBI cut the repo rate from 5.15% to 4% to support the economy.

**Instructor Stressed:** Nothing eats into purchasing power like inflation. When inflation rises, central banks raise interest rates, and the effect spills over to other connected economies.

**Exam Watch-Out:** The formula gives a maximum. The real multiplier is smaller, because banks hold extra reserves and people keep cash. A change in the reserve ratio does not change the monetary base.

---

### Question 37 (Week 2 — How a Bank Earns, and How It Fails) [10 Marks]

**A bank has deposits of Rs 200 crore at 5% and capital of Rs 20 crore. It holds reserves of Rs 20 crore (no interest), government securities of Rs 40 crore at 7%, and loans of Rs 160 crore fixed at 9%. (a) Find its net interest income and margin, before and after the deposit rate rises to 6%. (b) Is the bank illiquid or insolvent if depositors withdraw Rs 70 crore today? What if loans of Rs 25 crore fail instead? (c) How does a bank screen a borrower?**

#### Answer

**Core Idea:** A bank borrows short and lends long. This earns a spread, but it can run out of cash or out of capital.

1. **Balance sheet:** `assets = liabilities + capital`. Here 20 + 40 + 160 = 200 + 20 = Rs 220 crore. A deposit is a **liability** of the bank.

2. **(a) Income:** earning assets are 40 + 160 = Rs 200 crore.

| Rs crore | Deposit rate 5% | Deposit rate 6% |
|---|---|---|
| Interest earned | 2.8 + 14.4 = 17.2 | 17.2 |
| Interest paid | 10 | 12 |
| **Net interest income** | **7.2** | **5.2** |
| **Net interest margin** | 7.2 / 200 = **3.6%** | 5.2 / 200 = **2.6%** |

   Deposits reprice quickly, but old loans keep their fixed rate. A rate rise therefore squeezes the bank.

3. **(b) Two ways to fail:**
   - **Withdrawal of Rs 70 crore:** reserves and securities give only 20 + 40 = Rs 60 crore. The bank is **illiquid**: its assets still exceed its deposits, but it is short of cash. The central bank can act as **lender of last resort** with an emergency loan, which is a bridge, not a bailout.
   - **Loan loss of Rs 25 crore:** assets fall to Rs 195 crore, below the deposits of Rs 200 crore. The loss is larger than the capital of Rs 20 crore, so the bank is **insolvent**. Easy rescues of such banks cause **moral hazard**.

4. **(c) Five Cs of credit:** **character** (past repayment), **capacity** (cash flow), **collateral** (assets to seize), **conditions** (economy and loan purpose), and **capital** (the borrower's own money).

5. **Other income:** guarantees, foreign exchange, and loan sales earn fees **off the balance sheet**. They still carry risk.

**Exam Watch-Out:** The **spread** is 9% - 5% = 4 points. The **margin** is net interest income divided by earning assets. Do not mix them.

---

### Question 38 (Week 2 — Investment Banks and the Cost of an IPO) [8 Marks]

**ABC Limited offers 2 crore shares in an initial public offering (IPO) at Rs 150. The investment bank buys the whole issue at Rs 145 a share. Direct costs are Rs 6 crore, and the share closes at Rs 180 on day one. Calculate the flotation cost and the cash that ABC gets. Then find the bank's result if it sells only 1.5 crore shares at Rs 150 and the rest at Rs 135.**

#### Answer

**Core Idea:** The largest cost of an IPO is often invisible: it is the money that the firm did not raise because the offer price was too low.

1. **Flotation cost:** `Flotation cost = direct costs + underwriting spread + underpricing`
   - Direct costs (legal, accounting, filing) = Rs 6 crore
   - Underwriting spread = (150 - 145) x 2 crore = Rs 10 crore
   - Underpricing = (180 - 150) x 2 crore = Rs 60 crore
   - **Flotation cost = 6 + 10 + 60 = Rs 76 crore**
   - **Cash to ABC = 145 x 2 crore - 6 = Rs 284 crore**
   - Meaning: ABC pays Rs 16 crore in visible costs, but leaves Rs 60 crore on the table. Zomato's 66% gain on day one in 2021 shows the same effect.

2. **If the price is too high:** in a **firm commitment**, the bank owns the unsold shares.
   - Earned on 1.5 crore shares = 5 x 1.5 crore = Rs 7.5 crore
   - Lost on 0.5 crore shares = (145 - 135) x 0.5 crore = Rs 5 crore
   - **Bank's net result = 7.5 - 5 = Rs 2.5 crore**, not Rs 10 crore. ABC still gets its Rs 284 crore.
   - In a **best efforts** issue, the bank only sells what it can, and the issuer carries this risk.

3. **Two kinds of bank:**

| | Commercial bank (SBI, HDFC) | Investment bank (Goldman Sachs) |
|---|---|---|
| **Work** | Takes deposits, gives loans | Underwriting, mergers, advice |
| **Income** | Interest spread | Fees on deal value |
| **Main risk** | Credit and liquidity risk | Market and execution risk |

**Instructor Stressed:** An IPO is expensive and rare. The money goes directly to the company, and only at the issue.

**Exam Watch-Out:** Underpricing is a cost to the issuer and a gain to the IPO investor. It is not a cash payment, so do not subtract it from the cash that ABC gets.

---

### Question 39 (Week 2 — Mergers, Takeovers, and Leveraged Buyouts) [8 Marks]

**A buyer pays Rs 200 crore for XYZ Limited, with Rs 40 crore of its own money and Rs 160 crore of junk bonds. Ignore interest. Find the return on the buyer's money if the firm's value rises by 15% and if it falls by 15%. Compare both with a purchase without debt. At what fall does the buyer lose everything? Then distinguish a merger from an acquisition, and a friendly from a hostile takeover.**

#### Answer

**Core Idea:** Debt does not change the gain or loss of the firm. It puts the whole change on a small amount of the buyer's own money.

*Chart: The debt never changes, so the buyer's thin slice takes the whole swing. Firm value split into debt and equity. Today it is 160 of debt and 40 of equity. After a 15% rise the equity is 70, a gain of 75%. After a 15% fall the equity is 10, a loss of 75%.*

1. **Leveraged buyout (LBO):** a purchase financed almost entirely with debt. `Equity = firm value - debt`

| | Firm value (Rs crore) | Equity (Rs crore) | Return with debt | Return without debt |
|---|---|---|---|---|
| **Rise of 15%** | 230 | 230 - 160 = 70 | 30 / 40 = **+75%** | +15% |
| **Fall of 15%** | 170 | 170 - 160 = 10 | -30 / 40 = **-75%** | -15% |

   - Leverage = 200 / 40 = **5 times**, so 15% becomes 5 x 15% = 75%.
   - The buyer loses everything at a fall of 40 / 200 = **20%**.
   - **Junk bonds** pay a high coupon because the default risk is high and there is little collateral.

2. **Merger or acquisition:**
   - **Merger:** two firms combine into **one new firm**.
   - **Acquisition:** one firm **buys** the other and survives. The target can stay as a subsidiary.

3. **Friendly or hostile takeover:**
   - **Friendly:** the boards of both firms agree.
   - **Hostile:** the target resists. The buyer makes a **tender offer**, a public bid to the shareholders at a price above the market.

4. **Role of the investment bank:** find targets, manage the tender offer, arrange finance, and advise the parties. Its fees follow the cycle: deals rise in booms, when credit is cheap, and stop when credit tightens.

**Exam Watch-Out:** Subtract the **full debt** from the new firm value. The debt stays at Rs 160 crore, even if the firm loses value.

---

## Unit 5: Securities and Secondary Markets (Weeks 3–4)

### Question 40 (Week 3 — What a Share Is Worth to You) [10 Marks]

**ABC Limited is worth Rs 50 crore and has 25 lakh shares. Anjali buys 500 shares. After one year, the firm is worth Rs 60 crore, and this includes a net profit of Rs 5 crore. (a) Find her cost, her claim on the profit, and her return. (b) ABC then pays a dividend of Rs 8 a share. Find her wealth. (c) When should ABC reinvest instead? (d) Compare a share with a bond.**

#### Answer

**Core Idea:** A share is one equal slice of the firm, so your return follows the size of the cake and not the number of slices.

1. **Price, claim, and return:** `Price per share = firm value / number of shares`
   - Buying price = 50,00,00,000 / 25,00,000 = Rs 200. Cost = 500 x 200 = **Rs 1,00,000**
   - Profit per share = 5,00,00,000 / 25,00,000 = Rs 20. Her claim = 500 x 20 = **Rs 10,000**
   - New price = 60,00,00,000 / 25,00,000 = Rs 240. **Return = (240 - 200) / 200 = 20%**, the same as the rise in firm value

2. **After the dividend:**
   - The share price falls by the dividend: 240 - 8 = Rs 232
   - **Wealth = 500 x 232 + 500 x 8 = 1,16,000 + 4,000 = Rs 1,20,000**
   - Without a dividend: 500 x 240 = Rs 1,20,000, the same wealth.
   - The 20% return is now 16% **capital gain** plus 4% **dividend**.

3. **Pay or reinvest:** if Anjali can earn 12% elsewhere, ABC should reinvest in an 18% project. If its best project earns only 9%, it should pay out the cash.

4. **Share vs bond:**

| | Share (equity) | Bond (debt) |
|---|---|---|
| **You are** | An owner with a vote | A lender |
| **Income** | Dividend, not guaranteed | Fixed coupon |
| **If the firm fails** | Paid last | Paid before shareholders |
| **Growth and maturity** | Unlimited gain, no maturity | Face value back at maturity |

**Instructor Stressed:** A share is a claim on **assets, profits, and future cash flows**. The net profit belongs to shareholders, not to managers. Capital gains and dividends are the only two returns, and a gain is not realised until you sell. Remember for life: a dividend or reinvestment makes no difference to wealth, so do not judge a firm by its dividend.

**Exam Watch-Out:** Firm value goes on top, and the number of shares goes below.

---

### Question 41 (Week 3 — Types of Bonds, After-Tax Yield, and Prepayment Risk) [8 Marks]

**A taxable corporate bond yields 8%, and a tax-free municipal bond yields 6%. Which one suits Meera (tax rate 30%), and which one suits Rahul (tax rate 20%)? Find the tax rate at which they are equal. Rank the main types of bonds by risk. Then explain why an investor in a mortgage-backed security can lose when interest rates fall.**

#### Answer

**Core Idea:** The yield on paper is not the yield that you keep. Compare bonds after tax, and ask what risk pays for the extra yield.

1. **After-tax yield** = `taxable yield x (1 - tax rate)`

| Investor | Corporate bond after tax | Municipal bond | Better choice |
|---|---|---|---|
| **Meera, 30%** | 8 x 0.70 = **5.6%** | 6% | **Municipal**, by 0.4 points |
| **Rahul, 20%** | 8 x 0.80 = **6.4%** | 6% | **Corporate**, by 0.4 points |

   - Equal at: 1 - 6 / 8 = **25%**. Above a 25% tax rate, the municipal bond wins.

2. **Bonds from lower to higher risk:**
   - **Government bond (Treasury):** the safest, with the lowest yield.
   - **Agency bond:** almost as safe as the government, with a slightly higher yield.
   - **Corporate bond:** pays a **default premium**. A secured bond is backed by assets. A **debenture** is not secured. A **subordinated** bond is paid after the senior lenders.
   - **Preferred shares** come after all bonds: a fixed dividend, usually no vote, and payment before the common shareholders.
   - A municipal bond depends on what supports it: general taxes or the income of one project, such as a toll road.

3. **Mortgage-backed security (MBS):** it pools thousands of home loans, and the monthly payments pass through to investors.
   - When rates fall from 9% to 7%, homeowners **refinance** and repay their old loans early.
   - The investor gets the principal back now and must reinvest at about 7%. This is **prepayment risk**.

**Exam Watch-Out:** Never compare 8% with 6% directly. Prepayment risk hurts the investor when rates **fall**, not when they rise.

---

### Question 42 (Week 3 — Mutual Funds, NAV, and SIP) [8 Marks]

**A fund has assets of Rs 260 crore, liabilities of Rs 10 crore, and 10 crore units. (a) Calculate its net asset value (NAV). A closed-end fund with the same NAV trades at Rs 23. Find the discount. (b) Priya invests Rs 6,000 a month for three months at NAVs of Rs 30, Rs 20, and Rs 25. Find her average cost and her gain at the last NAV. (c) Compare an index fund, an exchange-traded fund (ETF), and a hedge fund.**

#### Answer

**Core Idea:** A mutual fund lets a small investor own a slice of a large, diversified portfolio, and NAV is the price of one slice.

1. **NAV:** `NAV = (total assets - total liabilities) / units`
   - **NAV = (260 - 10) / 10 = Rs 25 a unit**
   - An **open-end** fund issues and redeems units at this NAV each day.
   - A **closed-end** fund has a fixed number of units that trade on an exchange. Discount = (25 - 23) / 25 = **8%**.

2. **Systematic investment plan (SIP):**

| Month | NAV (Rs) | Units = 6,000 / NAV |
|---|---|---|
| **1** | 30 | 200 |
| **2** | 20 | 300 |
| **3** | 25 | 240 |
| **Total** | Average NAV 25 | 740 units for Rs 18,000 |

   - **Average cost = 18,000 / 740 = Rs 24.32**, below the average NAV of Rs 25
   - **Value at the last NAV = 740 x 25 = Rs 18,500, so the gain is Rs 500**
   - Meaning: a fixed amount buys more units when prices fall. This is **rupee cost averaging**.

3. **Three fund types:**

| | Index fund | ETF | Hedge fund |
|---|---|---|---|
| **Aim** | Match an index | Match an index | High return by any strategy |
| **Trading** | Once a day at NAV | All day on an exchange | Lock-in periods |
| **Cost** | Low | Low | "2 and 20": 2% fee plus 20% of profit above a hurdle |
| **Investors** | Everyone | Everyone | Wealthy people and institutions |

**Instructor Stressed:** Start early, because the magic of **compounding** needs time and patience. The course asks how to split Rs 100 between equity, bonds, fixed deposits, and savings. **Diversification** is the reason to split it.

**Exam Watch-Out:** Subtract the liabilities before you divide. A SIP lowers the average cost, but it does not protect you from a loss if the NAV keeps falling.

---

### Question 43 (Week 3 — Insurance and Pension Plans) [7 Marks]

**(a) An insurer covers 5 lakh people. Each has a 1 in 400 chance of a Rs 4 lakh hospital bill in a year. Find the premium that covers only the claims, and explain why pooling works. (b) Meera has cover of Rs 5 lakh, and a careless driver causes damage of Rs 3 lakh to her car. How much does she receive, and which principles apply? (c) Compare defined benefit and defined contribution pension plans. Who loses in each one if the market falls?**

#### Answer

**Core Idea:** Both products answer one question: who carries the risk?

1. **(a) Risk pooling:**
   - Expected claims = 5,00,000 / 400 = **1,250**
   - Total payout = 1,250 x Rs 4 lakh = **Rs 50 crore**
   - Cost per person = Rs 50 crore / 5 lakh = **Rs 1,000**
   - The real premium is higher, because it also covers expenses and profit.
   - Nobody can predict one person's bill, but the average of a large group is predictable.

2. **(b) Meera receives Rs 3 lakh.**
   - **Indemnity:** insurance restores the loss. It does not make you richer.
   - **Subrogation:** the insurer can then recover the money from the driver.
   - **Insurable interest:** she can insure the car because its loss would hurt her.
   - **Utmost good faith:** she must disclose all material facts, or the policy can be void.

3. **(c) Pension plans:**

| | Defined benefit | Defined contribution |
|---|---|---|
| **What is fixed** | The pension | The contribution |
| **Pension depends on** | Salary and years of service | Account balance and returns |
| **Who carries the investment risk** | **Employer** | **Employee** |
| **If the market falls** | The employer must fill the gap | The employee gets a smaller pension |
| **Trend** | Falling | Rising, such as the National Pension System (NPS) |

   Life insurance runs for many years and often includes savings. Property insurance usually runs for one year and has no savings part.

**Exam Watch-Out:** Insurance and mutual funds both pool money, but the aims differ. Insurance limits a loss, and a mutual fund tries to grow wealth.

---

### Question 44 (Weeks 1 and 4 — Primary and Secondary Markets) [6 Marks]

**ABC Limited sells 50 lakh new shares to the public at Rs 200 each to build a factory. One year later, Anjali sells her 100 shares to Meera at Rs 260. Calculate what ABC receives from each sale. Then name the right market for a 3-month need and for a 20-year need, and compare an exchange with an over-the-counter (OTC) market.**

#### Answer

**Core Idea:** The primary market gives the firm capital. The secondary market gives investors the freedom to sell, so they are willing to buy a new issue.

1. **Who gets the money:**
   - Primary sale: 50,00,000 x 200 = **Rs 100 crore to ABC** (before issue costs)
   - Secondary sale: 100 x 260 = Rs 26,000 goes to Anjali. **ABC receives Rs 0.**
   - Anjali's gain = 100 x (260 - 200) = Rs 6,000
   - ABC still cares about the Rs 260. A higher market price lets it raise more money for each share in its next issue.

2. **Which market fits the need:**

| | Money market | Capital market |
|---|---|---|
| **Maturity** | One year or less | More than one year |
| **Use** | 3 months of salaries (**working capital**) | A factory for 20 years |
| **Instruments** | **Treasury bills** (government), **commercial paper** (firms), **certificates of deposit** (banks), **repos** (sell a security and agree to buy it back) | Shares, bonds, debentures |
| **Risk and return** | Low | Higher |

3. **Where securities trade:**

| | Exchange (NSE, BSE) | OTC market |
|---|---|---|
| **Structure** | One central, regulated venue | A network of dealers |
| **Price** | Public, one order book | Negotiated between two parties |
| **Products** | Standard, such as listed shares | Custom or rarely traded, such as swaps and many bonds |
| **Risk of default by the other side** | Low, because a clearing corporation guarantees the trade | Higher, unless the trade is centrally cleared |

**Instructor Stressed:** A company gets money from investors only once, when it issues the shares. After that, the share price is a barometer of its health. Use the words correctly: **financing** raises the money, and **investment** is what the money buys. For a long-term need, debt or equity is not a clear-cut choice. Debentures suit a finite need, and shares have no maturity.

**Exam Watch-Out:** A new issue by a company that is already listed is also a primary market sale. "Primary" means new securities, not only the first issue.

---

### Question 45 (Week 4 — Liquidity and the Cost of Trading) [8 Marks]

**Stock A has a bid of Rs 499 and an ask of Rs 501. Stock B has a bid of Rs 48 and an ask of Rs 52. (a) Find the relative spread of each, and the cost to buy and at once sell Rs 1,00,000 of each at these quotes. (b) A market order to buy B fills at Rs 53. Find the effective spread. (c) A bond pays Rs 1,100 in one year. Liquid bonds yield 10%, and this one needs a 3% liquidity premium. Find its price.**

#### Answer

**Core Idea:** Liquidity means that you can sell fast and at a fair price, and the spread tells you what this costs.

1. **Relative spread:** `Relative spread = (ask - bid) / midpoint`, where `midpoint = (ask + bid) / 2`

| | Spread | Midpoint | Relative spread | Shares for Rs 1,00,000 at the midpoint | Round-trip cost |
|---|---|---|---|---|---|
| **A** | Rs 2 | Rs 500 | **0.4%** | 200 | 200 x 2 = **Rs 400** |
| **B** | Rs 4 | Rs 50 | **8%** | 2,000 | 2,000 x 4 = **Rs 8,000** |

   Meaning: B looks cheap at Rs 50, but it costs 20 times as much to trade. **A is more liquid.**

2. **Effective spread:** `2 x |trade price - midpoint|` = 2 x (53 - 50) = **Rs 6**, or 12% of the midpoint. A large order uses up the shares at Rs 52 and moves to a higher price.
   - A **market order** gives speed but no price guarantee.
   - A **limit order** at Rs 52 controls the price, but it can stay unfilled. Use it for a stock such as B.

3. **Liquidity premium:** investors want extra return for an asset that is hard to sell.
   - Required return = 10% + 3% = 13%
   - **Price = 1,100 / 1.13 = Rs 973.45**
   - A liquid bond costs 1,100 / 1.10 = Rs 1,000. The buyer gets a discount of Rs 26.55 for the difficult exit.

**Instructor Stressed:** Liquidity has two parts, **time and price**. If you sell a Rs 50,000 phone for Rs 500, the sale is fast, but the phone is not liquid. Gold and Infosys shares are liquid. A house is not.

**Exam Watch-Out:** Compare stocks with the relative spread, not the rupee spread. The illiquid asset has the **higher** required return and thus the **lower** price.

---

### Question 46 (Week 4 — Order Book, Price Discovery, and Fair Markets) [8 Marks]

**The order book of ABC Limited is below. (a) Meera sends a market order to buy 10,000 shares. Find her average price, the effective spread, and the extra cost above the best ask. (b) ABC then reports strong earnings. Explain how the price adjusts. (c) Some traders knew the earnings a day early. How does this harm the market, and which rules protect investors?**

| Buy orders (bids) | Sell orders (asks) |
|---|---|
| 6,000 at Rs 499 | 5,000 at Rs 500 |
| 9,000 at Rs 498 | 8,000 at Rs 502 |

#### Answer

**Core Idea:** A price is a meeting point of orders, and it is only as good as the information and the depth behind it.

*Chart: A large order uses up the best price and climbs to the next one. Shares waiting at each price. Buyers wait for 9,000 at Rs 498 and 6,000 at Rs 499. Sellers offer 5,000 at Rs 500 and 8,000 at Rs 502. Meera's order takes all 5,000 at Rs 500 and 5,000 of the 8,000 at Rs 502.*

1. **(a) Meera's order uses two levels of the book:**
   - 5,000 x 500 + 5,000 x 502 = 25,00,000 + 25,10,000 = Rs 50,10,000
   - **Average price** = 50,10,000 / 10,000 = **Rs 501**
   - Midpoint = (499 + 500) / 2 = Rs 499.50
   - **Effective spread** = 2 x (501 - 499.50) = **Rs 3**, against a quoted spread of Rs 1
   - **Extra cost (slippage)** = (501 - 500) x 10,000 = **Rs 10,000**
   - A deeper book, or smaller orders over time, would reduce this cost.

2. **(b) Price discovery:** buyers raise their bids, and sellers raise their asks or cancel them. Trades happen at higher prices until buyers and sellers agree on a new level. The price rises because **demand** rises. In a liquid market, this takes minutes.

3. **(c) Harm from unequal information:** dealers fear trading against someone who knows more. The **spread widens**, the **depth falls**, and small investors lose to the informed traders.

4. **Protection:**
   - **Insider trading laws** ban trading on material information that is not public.
   - **Disclosure rules** give the news to everyone at the same time. In India, the **Securities and Exchange Board of India (SEBI)** enforces them.
   - **Circuit breakers** stop trading for a time after a very large fall in the index, so that panic can cool.
   - The National Stock Exchange (NSE) is **order-driven**: a public order book matches the orders by price, then by time.

**Exam Watch-Out:** A bid or an ask is only a quote. A price exists when a trade happens. The quoted spread is correct only for small orders.

---

### Question 47 (Week 4 — Margin, Short Selling, Settlement, and Value) [10 Marks]

**On a Friday, Meera buys 1,000 shares at Rs 300 with a broker loan of Rs 1,20,000. Rahul shorts 1,000 shares of the same stock at Rs 300. (a) The price falls to Rs 240. Find Meera's margin and both results. (b) Find the price that triggers a margin call at a 30% maintenance margin. (c) Find Rahul's result at Rs 390. (d) When do the trades settle? (e) Can they profit from public news, and how do they judge value?**

#### Answer

**Core Idea:** Borrowed money magnifies the result, and borrowed shares reverse it.

*Chart: A short sale is the mirror image of a purchase. Result on 1,000 shares against the share price. At Rs 240 Meera loses Rs 60,000 and Rahul gains Rs 60,000. At Rs 390 Rahul loses Rs 90,000. Both are at zero at Rs 300.*

1. **Meera's margin:** `Margin = (value of shares - loan) / value of shares`

| Price | Value (Rs) | Loan (Rs) | Her equity (Rs) | Margin |
|---|---|---|---|---|
| **Rs 300** | 3,00,000 | 1,20,000 | 1,80,000 | 60% |
| **Rs 240** | 2,40,000 | 1,20,000 | 1,20,000 | **50%** |

   - The share fell 20%, but her equity fell 60,000 / 1,80,000 = **33.3%**.
   - Margin call: `(V - 1,20,000) / V = 0.30`, so V = 1,20,000 / 0.70 = Rs 1,71,429. **Price = Rs 171.43**

2. **Rahul's short sale:** he borrows shares, sells them, and buys them back later.
   - At Rs 240: (300 - 240) x 1,000 = **gain of Rs 60,000**
   - At Rs 390: (300 - 390) x 1,000 = **loss of Rs 90,000**
   - His gain stops at Rs 3,00,000 (price zero). His loss has no limit.

3. **Settlement:** India uses **T+1**, so the trades settle on Monday if it is a working day. The **clearing corporation** is the buyer to each seller and the seller to each buyer. It removes default risk, not price risk.

4. **News and value:**
   - In an **efficient market**, prices already hold public information (semi-strong form). News that everyone has read gives no steady profit.
   - **Price** is what you pay. **Value** is what you expect to get: for a share, the stream of future dividends. Buy if value is at least the price.

**Instructor Stressed:** Valuation is the gateway to core finance, and its first principle is the time value of money. Do not start from a future selling price, because each investor has a different horizon. Humans have biases, and these can turn a panic into a crash.

**Exam Watch-Out:** The loan does not shrink when the price falls. Divide by the current value of the shares, not by the purchase value.

---

## Unit 6: Machine Learning in Finance (Weeks 11–13, lowest exam priority)

### Question 48 (Weeks 11–12 — Rare Events and the Accuracy Trap) [8 Marks]

**A fund holds 2,000 bonds, and 2% of them default each year. A model catches 80% of the defaults, but it also flags 10% of the safe bonds. Build the confusion matrix. Calculate the accuracy and the probability that a flagged bond defaults. Then compare the model with a lazy model that calls every bond safe, if a missed default costs 20 times a false alarm.**

#### Answer

**Core Idea:** When an event is rare, most warnings are false, and a useless model can still have high accuracy.

*Chart: Of 228 flagged bonds, only 32 really default. A grid of 228 dots, one for each flagged bond. 32 dots are orange, for real defaults. The other 196 are grey, for false alarms.*

1. **Work with counts:**
   - Defaults = 2% x 2,000 = 40. Caught = 80% x 40 = 32. Missed = 8.
   - Safe bonds = 1,960. False alarms = 10% x 1,960 = 196. Correct safe = 1,764.

| | Model says risky | Model says safe | Total |
|---|---|---|---|
| **Defaults** | 32 (caught) | 8 (**missed defaults**) | 40 |
| **Stays safe** | 196 (**false alarms**) | 1,764 | 1,960 |
| **Total** | 228 | 1,772 | 2,000 |

2. **What a flag means (Bayes' theorem):** `P(default given flag) = caught / all flagged`
   - **32 / 228 = 14.0%**
   - The flag raises the probability from 2% (the **base rate**) to 14%, but about 6 of 7 flags are false. A flag is a reason to investigate, not an order to sell.

3. **The accuracy trap:** `Accuracy = correct answers / total`

| | Model | Lazy model |
|---|---|---|
| **Accuracy** | (1,764 + 32) / 2,000 = **89.8%** | 1,960 / 2,000 = **98%** |
| **Defaults caught** | 32 of 40 | 0 of 40 |
| **Cost in false-alarm units** | 196 + 8 x 20 = **356** | 40 x 20 = **800** |

   **Choose the model.** Its accuracy is lower, but its mistakes cost less than half as much.

4. **Threshold:** the manager flags a bond when its probability of default is above a cut-off. A lower cut-off misses fewer defaults but gives more false alarms. A false alarm loses some yield, but a missed default can lose much of the principal. So credit managers often accept more false alarms.

**Exam Watch-Out:** Do not mix up the two probabilities. P(flag given default) is 80%, but P(default given flag) is only 14%.

---

### Question 49 (Weeks 11–13 — Where Machine Learning Helps and Fails) [6 Marks]

**Meera hedged a Rs 5 crore fund at a beta of 1.2. Three weeks later the beta is 1.4, and the market falls 4%. Calculate the loss that the old hedge does not cover, if futures fall by the same 4%. Then explain where machine learning helps in portfolios, bonds, and derivatives, and give three ways in which it fails.**

#### Answer

**Core Idea:** Machine learning improves the inputs of a finance formula, but it does not replace the formula or the judgement.

1. **Meera's stale hedge:**
   - Fund loss = 5 crore x 1.4 x 4% = Rs 28 lakh
   - Futures gain = 5 crore x 1.2 x 4% = Rs 24 lakh
   - **Uncovered loss = 28 - 24 = Rs 4 lakh**
   - The hedge formula was right. The input, beta, was old. A model can estimate beta again each day.

2. **Where it helps:**

| Area | The fundamental idea | What the machine adds |
|---|---|---|
| **Portfolio** | Return, correlation, beta | Ranks many stocks and updates beta |
| **Bonds** | Price from yield, default risk | Estimates prices for bonds that did not trade, and the probability of default |
| **Derivatives** | Payoff, hedge ratio | **Decision trees** follow the bend of an option payoff at the strike. **Monte Carlo simulation** averages the payoff over thousands of random paths |
| **Trading** | Liquidity, price impact | **Reinforcement learning** learns by reward how to split a large order |

3. **Where it fails:**
   - **Noisy inputs:** an average return is an estimate. Small errors make an optimiser choose very different portfolios. Even Markowitz split his own retirement money 50/50.
   - **Overfitting:** the model memorises old data and fails on new data. Test it **out of sample**, on data that it did not see.
   - **Simulator limits:** a model trained without crashes does not know a crash. Set hard risk limits and a manual stop.

**Instructor Stressed:** Strengthen the fundamentals first. Revise Weeks 5 to 10, then Weeks 1 to 4, and do not expect the machine learning tools in the exam. You can hedge only an asset that you already hold, and a hedge is never free. Frequent rebalancing also costs money.

**Exam Watch-Out:** Do not write that the machine predicts the market. Say which input it improves and how you test it.
