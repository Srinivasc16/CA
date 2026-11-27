import type { FlashcardItem } from './flashcards.ts';

// Paper 2: AFM — Advanced Financial Management (All 15 Official ICAI Chapters, 5 cards per chapter = 75 cards)
export const AFM_FLASHCARDS: FlashcardItem[] = [
  // =========================================================================
  // Ch 1 · Financial Policy and Corporate Strategy (5 cards)
  // =========================================================================
  {
    id: 'afm-c1-strategy',
    paper: 'afm',
    chapterNumber: 1,
    chapterName: 'Ch 1 · Financial Policy and Corporate Strategy',
    concept: 'Sustainable Growth Rate (SGR) & Financial Strategy Alignment',
    reference: 'AFM Ch 1 · Financial Policy',
    promptHint: 'How fast can a firm grow sales without issuing new equity or changing leverage?',
    definition:
      'Sustainable Growth Rate = ROE × Retention Ratio (b), or equivalently [Net Margin × Asset Turnover × Leverage × b] / [1 − numerator depending on opening vs closing equity]. Growing above SGR requires fresh equity, higher leverage, better asset efficiency, or dividend cuts; growing below SGR accumulates idle cash.',
    caseContext:
      'High-growth conglomerates vs cash-cow FMCG firms (like ITC spinning off capex-heavy Hotels) rebalance capital allocation around SGR and ROIC > WACC.',
    examTip:
      'State clearly whether SGR formula uses Opening Equity (ROE × b) or Closing Equity [ROE×b / (1 − ROE×b)].',
    storylineId: 'itc-hotels',
  },
  {
    id: 'afm-c1-strategic-decisions',
    paper: 'afm',
    chapterNumber: 1,
    chapterName: 'Ch 1 · Financial Policy and Corporate Strategy',
    concept: 'Strategic vs Tactical vs Operational Decisions & Wealth Maximisation',
    reference: 'AFM Ch 1 · Strategy Hierarchy',
    promptHint: 'Why does shareholder wealth maximisation outrank profit maximisation in strategic finance?',
    definition:
      'Strategic decisions are long-term, irreversible resource allocations (mergers, new plants, capital structure resets); tactical decisions translate strategy into annual budgets; operational decisions handle daily cash/working capital. Wealth maximisation uses discounted risk-adjusted cash flows (NPV), overcoming accounting-profit ambiguity and short-termism.',
    caseContext:
      'Reliance and Tata Group allocate capex across multi-year telecom, retail, and semiconductor horizons despite near-term EPS drag.',
    examTip:
      'When asked to contrast objectives in Ch 1 theory questions, score on three pillars: Time Value of Money, Risk Adjustment, and Cash Flow vs Accounting Profit.',
  },
  {
    id: 'afm-c1-financial-planning',
    paper: 'afm',
    chapterNumber: 1,
    chapterName: 'Ch 1 · Financial Policy and Corporate Strategy',
    concept: 'Financial Planning Interface: Investment, Financing & Dividend Policies',
    reference: 'AFM Ch 1 · Financial Policy Matrix',
    promptHint: 'Why must high business risk companies typically pair with conservative financial leverage?',
    definition:
      'Corporate strategy synchronises three policies: Investment (project selection where IRR > WACC), Financing (optimal Debt/Equity matching cash-flow stability and tax shields), and Dividend (retaining funds when internal reinvestment earns > Ke, returning excess via dividends/buybacks). High operating leverage demands lower financial leverage to cap total risk.',
    caseContext:
      'Airlines (Air India) and cyclical metals firms (Vedanta) face acute distress when high fixed-cost operations combine with heavy debt.',
    examTip:
      'Link Operating Leverage × Financial Leverage = Combined Leverage in strategic risk commentary.',
    storylineId: 'air-india',
  },
  {
    id: 'afm-c1-sgr-levers',
    paper: 'afm',
    chapterNumber: 1,
    chapterName: 'Ch 1 · Financial Policy and Corporate Strategy',
    concept: 'Closing Growth Deficits (g > SGR) vs Surpluses (g < SGR)',
    reference: 'AFM Ch 1 · Higgins SGR Framework',
    promptHint: 'If target sales growth is 24% while SGR is 15%, what exact financial policy levers bridge the gap?',
    definition:
      'When actual growth exceeds SGR, management must either (1) issue fresh equity (dilution), (2) raise Target Debt/Equity ratio, (3) cut Dividend Payout to raise retention b, (4) improve Net Profit Margin, or (5) trim working capital / outsource fixed assets to raise Asset Turnover. If g < SGR persistently, return cash via buybacks or pursue inorganic M&A.',
    caseContext:
      'Quick-commerce players (Zomato–Blinkit) issued QIP equity when dark-store expansion outpaced internal accruals, while cash-rich IT firms run recurring buybacks.',
    examTip:
      'In numerical SGR problems, check if the examiner asks for NEW equity needed after exhausting existing debt capacity at the target D/E ratio.',
    storylineId: 'zomato-blinkit',
  },
  {
    id: 'afm-c1-stakeholder-esg',
    paper: 'afm',
    chapterNumber: 1,
    chapterName: 'Ch 1 · Financial Policy and Corporate Strategy',
    concept: 'Stakeholder Balancing, Agency Costs & ESG Capital Allocation',
    reference: 'AFM Ch 1 · Sustainable Finance',
    promptHint: 'How do green bonds and agency controls align management incentives with long-term value?',
    definition:
      'Modern financial policy balances shareholders, lenders (covenant protection), employees, and regulators. Agency conflicts (empire-building, debt overhang, asset substitution) are mitigated via performance ESOPs, board audit oversight, and dividend discipline. ESG integration lowers WACC through green financing and reduces stranded-asset regulatory risk.',
    caseContext:
      'Tata Steel’s Port Talbot electric-arc transition and green-bond issuances by Indian utilities reflect ESG-linked cost-of-capital discipline.',
    examTip:
      'Connect agency costs specifically to Jensen’s Free Cash Flow hypothesis: excess idle cash invites value-destroying M&A unless returned or bonded by debt.',
    storylineId: 'tata-steel-corus',
  },

  // =========================================================================
  // Ch 2 · Risk Management (5 cards)
  // =========================================================================
  {
    id: 'afm-c2-risk',
    paper: 'afm',
    chapterNumber: 2,
    chapterName: 'Ch 2 · Risk Management',
    concept: 'Value at Risk (VaR) & Parametric Risk Limits',
    reference: 'AFM Ch 2 · Risk Management',
    promptHint: 'How does VaR quantify maximum expected portfolio loss over a given horizon and confidence level?',
    definition:
      'VaR estimates the maximum expected loss over a target horizon at a given confidence level under normal market conditions: VaR = Portfolio Value × z-score × σ × √t (assuming zero mean daily return). Example: 99% 1-day VaR uses z = 2.33; 10-day VaR scales 1-day VaR by √10.',
    caseContext:
      'Banks and hedge funds size trading limits via VaR—while tail events (SVB bond run, Credit Suisse AT1 wipeout) demonstrate why Stress Testing must supplement VaR.',
    examTip:
      'Remember VaR only covers normal market days; it tells you the threshold loss, NOT the expected loss beyond the threshold (Expected Shortfall).',
    storylineId: 'svb-collapse',
  },
  {
    id: 'afm-c2-var-methods',
    paper: 'afm',
    chapterNumber: 2,
    chapterName: 'Ch 2 · Risk Management',
    concept: 'VaR Computation Methods: Variance-Covariance vs Historical vs Monte Carlo',
    reference: 'AFM Ch 2 · VaR Approaches',
    promptHint: 'Which VaR approach handles non-linear option portfolios best without assuming normal returns?',
    definition:
      '(1) Variance-Covariance (Parametric) assumes normal distribution and linear exposures—fast using σ_p and z-score, fails on options/fat tails. (2) Historical Simulation ranks actual past daily returns (e.g., worst 5th of 500 days = 99% VaR) without normality assumptions. (3) Monte Carlo simulates thousands of stochastic paths—captures convexity, options, and path dependency.',
    caseContext:
      'Derivative desks holding deep out-of-the-money options rely on Monte Carlo or Historical Simulation because Parametric VaR understates gamma risk.',
    examTip:
      'In Variance-Covariance numericals with two assets, remember Portfolio Variance σ_p² = w₁²σ₁² + w₂²σ₂² + 2w₁w₂ρσ₁σ₂ BEFORE multiplying by z-score!',
  },
  {
    id: 'afm-c2-expected-shortfall',
    paper: 'afm',
    chapterNumber: 2,
    chapterName: 'Ch 2 · Risk Management',
    concept: 'Expected Shortfall (CVaR), Stress Testing & VaR Backtesting',
    reference: 'AFM Ch 2 · Tail Risk & Basel Norms',
    promptHint: 'Why did Basel III shift market risk capital from VaR toward Expected Shortfall (ES)?',
    definition:
      'Expected Shortfall (Conditional VaR) measures the average loss given that losses exceed the VaR threshold—making it sub-additive (coherent) and sensitive to fat tails. Stress Testing models extreme historical/hypothetical shocks (e.g., +300 bps rate jump). Backtesting compares daily actual P&L against prior-day VaR to count "exceptions".',
    caseContext:
      'Credit Suisse’s Archegos loss ($5.5B) and SVB’s uninsured deposit run exposed blind spots where benign historical VaR masked extreme tail concentration.',
    examTip:
      'Expected Shortfall is ALWAYS greater than or equal to VaR at the same confidence level and horizon.',
    storylineId: 'credit-suisse-ubs',
  },
  {
    id: 'afm-c2-risk-taxonomy',
    paper: 'afm',
    chapterNumber: 2,
    chapterName: 'Ch 2 · Risk Management',
    concept: 'Enterprise Risk Taxonomy: Strategic, Financial, Operational & Compliance Risk',
    reference: 'AFM Ch 2 · Types of Risk',
    promptHint: 'How does Financial Risk divide into Market, Credit, and Liquidity Risk?',
    definition:
      'Corporate risks span Strategic (business model disruption), Operational (people, IT, fraud, process failure), Compliance/Legal (regulatory sanctions), and Financial Risk. Financial Risk splits into Market Risk (equity, FX, interest-rate, commodity prices), Credit/Counterparty Risk (default & downgrade), and Liquidity Risk (funding gap vs market illiquidity).',
    caseContext:
      'Paytm Payments Bank’s RBI KYC restrictions illustrate Compliance/Operational risk cascading rapidly into Liquidity and Valuation loss.',
    examTip:
      'Distinguish Market Liquidity Risk (unable to sell asset without huge haircut) from Funding Liquidity Risk (unable to meet maturing liabilities).',
    storylineId: 'paytm-rbi',
  },
  {
    id: 'afm-c2-fx-country-risk',
    paper: 'afm',
    chapterNumber: 2,
    chapterName: 'Ch 2 · Risk Management',
    concept: 'Country / Political Risk & Enterprise Risk Mitigation Matrix',
    reference: 'AFM Ch 2 · Evaluation & Mitigation',
    promptHint: 'How do multinationals mitigate sovereign/political risk when investing in emerging markets?',
    definition:
      'Country/Political Risk includes expropriation, blocked profit repatriation, sudden tax changes, and currency inconvertibility. Mitigants follow the 4T framework: Tolerate (retain small risk), Treat (local debt financing, JV with local partners, staggered capex), Transfer (ECGC/MIGA political-risk insurance, derivatives), and Terminate (exit jurisdiction).',
    caseContext:
      'Retrospective tax disputes (Vodafone) and cross-border commodity sanctions demonstrate why sovereign stability premiums enter hurdle rates.',
    examTip:
      'Financing overseas subsidiaries with LOCAL currency debt both hedges FX exposure and limits net equity exposed to political expropriation.',
    storylineId: 'vodafone-tax',
  },

  // =========================================================================
  // Ch 3 · Advanced Capital Budgeting Decisions (5 cards)
  // =========================================================================
  {
    id: 'afm-c3-capbud',
    paper: 'afm',
    chapterNumber: 3,
    chapterName: 'Ch 3 · Advanced Capital Budgeting Decisions',
    concept: 'Real Options, Certainty Equivalent & Inflation-Adjusted NPV',
    reference: 'AFM Ch 3 · Capital Budgeting',
    promptHint: 'Why must nominal cash flows always be discounted at a nominal rate (Fisher Equation)?',
    definition:
      'Consistent capital budgeting pairs nominal cash flows with nominal discount rates via the Fisher equation: (1 + r_nom) = (1 + r_real)(1 + i). Risk is incorporated via Certainty Equivalents (adjusted cash flows discounted at risk-free rate) or Risk-Adjusted Discount Rate. Real options (abandon, expand, delay) add flexibility value beyond static NPV.',
    caseContext:
      'Infrastructure and green-energy projects price phased expansion options and inflation-indexed toll escalation carefully before locking long-term debt.',
    examTip:
      'Never discount real cash flows using a nominal WACC—and remember depreciation tax shields are nominal (unadjusted for future inflation).',
  },
  {
    id: 'afm-c3-inflation-tax',
    paper: 'afm',
    chapterNumber: 3,
    chapterName: 'Ch 3 · Advanced Capital Budgeting Decisions',
    concept: 'Differential Inflation & Depreciation Tax Shield Trap in Capital Budgeting',
    reference: 'AFM Ch 3 · Inflation in NPV',
    promptHint: 'When revenues inflate at 7% and costs at 5%, why can you NOT simply ignore inflation?',
    definition:
      'Neutral inflation cancels only if ALL cash flows grow at the same rate AND tax depreciation didn’t exist. In reality: (1) Depreciation is fixed on historical cost, so higher inflation ERRODES the real PV of depreciation tax shields; (2) Differential inflation (revenue inflation ≠ wage/material inflation) alters real operating margins every year.',
    caseContext:
      'Power utilities and infra concessionaires suffer real IRR compression during inflation spikes if regulated tariff pass-through lags input costs.',
    examTip:
      'Safest exam protocol: inflate each revenue/cost item at its specific rate to get NOMINAL cash flows, keep depreciation uninflated, compute tax, and discount at NOMINAL WACC!',
  },
  {
    id: 'afm-c3-risk-adjusted',
    paper: 'afm',
    chapterNumber: 3,
    chapterName: 'Ch 3 · Advanced Capital Budgeting Decisions',
    concept: 'RADR vs Certainty Equivalent (α_t) & Sensitivity vs Scenario Analysis',
    reference: 'AFM Ch 3 · Risk Techniques',
    promptHint: 'Why is the Certainty Equivalent approach theoretically superior to RADR when risk is non-uniform?',
    definition:
      'RADR compounds a constant risk premium into the discount rate, implicitly assuming risk grows exponentially over time. Certainty Equivalent multiplies each year’s expected cash flow by a custom factor α_t (0 ≤ α_t ≤ 1) and discounts at the Risk-Free Rate (R_f)—separating time value from risk cleanly. Sensitivity varies ONE input at a time; Scenario varies multiple correlated inputs.',
    caseContext:
      'Oil/mining projects have high upfront exploration uncertainty but stable contracted production later—requiring year-specific α_t rather than constant RADR.',
    examTip:
      'Double-check exam wording: Risk-Free Rate is used ONLY with Certainty Equivalents; using WACC with Certainty Equivalents double-counts risk!',
  },
  {
    id: 'afm-c3-decision-tree',
    paper: 'afm',
    chapterNumber: 3,
    chapterName: 'Ch 3 · Advanced Capital Budgeting Decisions',
    concept: 'Decision Tree Rollback, Expected NPV & Standard Deviation (Hillier)',
    reference: 'AFM Ch 3 · Probabilistic NPV',
    promptHint: 'In a multi-stage Decision Tree, do you evaluate decisions forward from Year 0 or backward from terminal nodes?',
    definition:
      'Decision Trees map sequential decision nodes (squares, e.g., expand vs abandon) and chance nodes (circles, e.g., high vs low demand). Always roll BACKWARD from terminal payoffs: compute Expected Value at chance nodes and pick the highest-NPV branch at decision nodes. For multi-period independent vs perfectly correlated cash flows, compute σ(NPV) to find Z = (0 − Expected NPV)/σ.',
    caseContext:
      'Pharma R&D stage-gate approvals and semiconductor fab expansion options are valued via decision trees rather than static single-path DCF.',
    examTip:
      'Remember joint probability along a path = P(Year 1 state) × P(Year 2 conditional state); sum of all path probabilities must equal 1.0.',
  },
  {
    id: 'afm-c3-replacement-mirr',
    paper: 'afm',
    chapterNumber: 3,
    chapterName: 'Ch 3 · Advanced Capital Budgeting Decisions',
    concept: 'Unequal Lives (EAC), Asset Replacement Cycle & Modified IRR (MIRR)',
    reference: 'AFM Ch 3 · Replacement & MIRR',
    promptHint: 'When comparing machines with 4-year vs 6-year lives, why does raw NPV mislead?',
    definition:
      'Projects with unequal economic lives must be compared via Equivalent Annual Cost / Annuity: EAC = PV of Costs / PVAF(r, n), choosing the lowest annualised cost (or highest EAB). MIRR eliminates multiple IRRs and unrealistic reinvestment assumptions by compounding positive inflows forward to terminal year n at WACC, then solving Terminal Value / (1+MIRR)^n = Initial Outlay.',
    caseContext:
      'Logistics fleets and manufacturing plants evaluate optimal machine replacement cycles every 3–5 years by comparing marginal holding cost vs EAC.',
    examTip:
      'In asset replacement problems, check whether Capital Gains Tax or Block-of-Assets WDV impact applies on scrapping the old machine today!',
  },

  // =========================================================================
  // Ch 4 · Security Analysis (5 cards)
  // =========================================================================
  {
    id: 'afm-c4-secan',
    paper: 'afm',
    chapterNumber: 4,
    chapterName: 'Ch 4 · Security Analysis',
    concept: 'EIC Framework, Technical Indicators & Efficient Market Hypothesis',
    reference: 'AFM Ch 4 · Security Analysis',
    promptHint: 'Which form of EMH renders insider trading legally unprofitable vs technical charting useless?',
    definition:
      'Fundamental security analysis follows Top-Down EIC (Economy → Industry → Company). Under EMH: Weak form says past prices cannot predict future returns (charting fails); Semi-strong says all public news is instantly priced (fundamental public analysis earns normal risk-adjusted return); Strong form says even private/insider info is priced.',
    caseContext:
      'Event-study market reactions around Adani–Hindenburg reports and RBI circulars test semi-strong market efficiency.',
    examTip:
      'Distinguish EMA weighting factor [2/(n+1)] and Runs Test / Autocorrelation tests used to verify weak-form efficiency.',
    storylineId: 'adani-hindenburg',
  },
  {
    id: 'afm-c4-emh-tests',
    paper: 'afm',
    chapterNumber: 4,
    chapterName: 'Ch 4 · Security Analysis',
    concept: 'Empirical Tests of EMH: Runs Test, Serial Correlation & Filter Rules',
    reference: 'AFM Ch 4 · EMH Statistical Tests',
    promptHint: 'How do you perform a Runs Test in an AFM exam to verify Weak-Form Efficiency?',
    definition:
      'Weak-form tests check price independence: (1) Runs Test counts sign runs (+, −) vs Expected Runs μ = [2n₁n₂/(n₁+n₂)] + 1 and standard deviation σ; if observed runs lie within μ ± t·σ (usually ±1.96σ at 95%), market is weak-form efficient. (2) Serial/Autocorrelation tests return correlation across lags. (3) Filter Rules test if buying after x% rally beats buy-and-hold after transaction costs.',
    caseContext:
      'SEBI surveillance and quantitative funds run serial-correlation and event-window Abnormal Return (AR = R_actual − R_expected) studies around earnings releases.',
    examTip:
      'In Runs Test numericals, ignore "0" (no price change) days when counting n₁ (+) and n₂ (−), and compute σ = √[2n₁n₂(2n₁n₂ − n₁ − n₂) / ((n₁+n₂)²(n₁+n₂−1))].',
  },
  {
    id: 'afm-c4-technical-tools',
    paper: 'afm',
    chapterNumber: 4,
    chapterName: 'Ch 4 · Security Analysis',
    concept: 'Dow Theory, Moving Averages (SMA/EMA) & Momentum Oscillators',
    reference: 'AFM Ch 4 · Technical Analysis',
    promptHint: 'How is an Exponential Moving Average (EMA) updated each trading day?',
    definition:
      'Dow Theory identifies three trends: Primary (1+ yr), Secondary (corrections), Minor (noise), requiring Industrial & Transport averages to confirm. EMA_today = Price_today × α + EMA_yesterday × (1 − α), where smoothing exponent α = 2 / (n + 1). Golden Cross (short MA crosses above long MA) signals bullish momentum; RSI > 70 signals overbought, < 30 oversold.',
    caseContext:
      'Brokerage quant desks track 50-day/200-day Nifty moving average crossovers and delivery-volume confirmation during index breakouts.',
    examTip:
      'Double-check whether the exam gives α directly (e.g., 0.18) or requires computing α = 2/(n+1) from period n (e.g., 10-day EMA → 2/11 = 0.1818).',
  },
  {
    id: 'afm-c4-equity-multiples',
    paper: 'afm',
    chapterNumber: 4,
    chapterName: 'Ch 4 · Security Analysis',
    concept: 'Fundamental Valuation Anchors: Justified P/E, PEG & Quality of Earnings',
    reference: 'AFM Ch 4 · Company Analysis',
    promptHint: 'What are the three fundamental drivers of a stock’s Justified Leading P/E Ratio?',
    definition:
      'From Gordon Growth Model (P₀ = D₁/(Ke − g)), dividing both sides by E₁ gives Justified Leading P/E = Payout Ratio (1 − b) / (Ke − g). Higher growth g and lower risk Ke expand P/E ONLY if ROE > Ke! PEG Ratio = (P/E) / EPS Growth Rate (%). Quality of earnings scrutinises cash conversion (OCF/PAT), aggressive revenue recognition, and one-off gains.',
    caseContext:
      'Analysts contrasted high OCF-conversion FMCG names against working-capital-stretched companies in Satyam and Coffee Day.',
    examTip:
      'Note carefully whether exam gives Trailing P/E (P₀/E₀) = (1−b)(1+g)/(Ke−g) or Leading P/E (P₀/E₁) = (1−b)/(Ke−g)!',
    storylineId: 'cafe-coffee-day',
  },
  {
    id: 'afm-c4-industry-lifecycle',
    paper: 'afm',
    chapterNumber: 4,
    chapterName: 'Ch 4 · Security Analysis',
    concept: 'Industry Life-Cycle & Porter’s Five Forces in Margin Forecasting',
    reference: 'AFM Ch 4 · Industry Analysis',
    promptHint: 'How do dividend payout, capital intensity, and valuation multiples shift across the Industry Life Cycle?',
    definition:
      'Industry Analysis evaluates Michael Porter’s 5 Forces (rivalry, new entrants, substitutes, buyer power, supplier power) alongside the 4-stage Life Cycle: Pioneering (negative cash flow, 0% payout, Sales multiples), Rapid Growth (high ROE > Ke, low payout, high P/E), Maturity (slower growth, rising dividends), and Decline (consolidation, cash harvest/buybacks).',
    caseContext:
      'India’s telecom consolidation reduced rivalry from 10+ players to 3, lifting pricing power and EBITDA margins across Bharti Airtel and Jio.',
    examTip:
      'Link Economy Analysis (GDP, Repo rate, CPI, Fiscal deficit) → Industry moat → Company ROE vs WACC in EIC long-form questions.',
    storylineId: 'bharti-agr',
  },

  // =========================================================================
  // Ch 5 · Security Valuation (5 cards)
  // =========================================================================
  {
    id: 'afm-c5-secval',
    paper: 'afm',
    chapterNumber: 5,
    chapterName: 'Ch 5 · Security Valuation',
    concept: 'Modified Duration, Convexity & Multi-Stage Dividend/FCFE Valuation',
    reference: 'AFM Ch 5 · Bond & Equity Valuation',
    promptHint: 'How does bond duration measure rate sensitivity, and when does FCFE replace DDM?',
    definition:
      'Macaulay Duration is the PV-weighted average time to receive bond cash flows; Modified Duration = Macaulay / (1 + y/k) approximates % price change per 1% yield move. For equities paying low/irregular dividends, value shares using FCFE discounted at Ke (or H-model for linearly declining supernormal growth).',
    caseContext:
      'Silicon Valley Bank collapsed when rising Fed rates caused steep mark-to-market losses across long-duration Treasury/MBS portfolios funded by flighty deposits.',
    examTip:
      'Always state the negative sign in Modified Duration price sensitivity: ΔP/P ≈ −D_mod × Δy.',
    storylineId: 'svb-collapse',
  },
  {
    id: 'afm-c5-bond-convexity',
    paper: 'afm',
    chapterNumber: 5,
    chapterName: 'Ch 5 · Security Valuation',
    concept: 'Bond Convexity Adjustment, Immunisation & Bootstrapped Spot Rates',
    reference: 'AFM Ch 5 · Fixed Income Analytics',
    promptHint: 'Why does Modified Duration under-predict price gains when yields drop sharply, and how is a bond liability immunised?',
    definition:
      'Modified Duration uses a straight-line tangent approximation; Convexity corrects the curvature: %ΔP ≈ (−D_mod × Δy) + (½ × Convexity × Δy²). Positive convexity makes bond prices rise MORE on rate drops than they fall on equal rate hikes. A bond portfolio is Immunised against parallel rate shifts when Portfolio PV ≥ PV(Liability) AND Portfolio Duration = Liability Horizon.',
    caseContext:
      'Insurance treasuries and pension funds immunise long-dated rupee annuity liabilities using zero-coupon G-Secs (STRIPS).',
    examTip:
      'For a Zero-Coupon Bond, Macaulay Duration ALWAYS equals its Maturity (n years), regardless of coupon rate (0%) or YTM!',
  },
  {
    id: 'afm-c5-convertible-dirty',
    paper: 'afm',
    chapterNumber: 5,
    chapterName: 'Ch 5 · Security Valuation',
    concept: 'Convertible Bonds (Floor Value, Conversion Parity) & Clean vs Dirty Price',
    reference: 'AFM Ch 5 · Convertibles & Accrued Interest',
    promptHint: 'What sets the minimum theoretical price floor of a Convertible Debenture?',
    definition:
      'A Convertible Bond’s Straight Debt Value (Investment Value) = PV of coupons + redemption at non-convertible YTM; Conversion Value = Conversion Ratio × Current Share Price. Minimum Floor Value = Max(Straight Value, Conversion Value); excess market price over Floor is the Option/Downside Protection Premium. Dirty Price = Clean Quoted Price + Accrued Interest since last coupon date.',
    caseContext:
      'Indian corporates issue FCCBs and Compulsorily Convertible Debentures (CCDs) with conversion premia of 15–30% above spot share prices.',
    examTip:
      'Break-even payback period (years to recover Conversion Premium) = (Market Price − Conversion Value) / (Annual Bond Coupon − Dividends from Converted Shares).',
  },
  {
    id: 'afm-c5-hmodel-ddm',
    paper: 'afm',
    chapterNumber: 5,
    chapterName: 'Ch 5 · Security Valuation',
    concept: 'Gordon Model, Multi-Stage DDM & Fuller-Hsia H-Model',
    reference: 'AFM Ch 5 · Dividend Discount Models',
    promptHint: 'When supernormal dividend growth slows linearly from g_s to g_n over 2H years, what is the H-Model formula?',
    definition:
      'Under the H-Model, growth glides linearly from initial rate g_s down to stable rate g_n over 2H years: P₀ = [D₀(1 + g_n) + D₀ × H × (g_s − g_n)] / (Ke − g_n), where H = half-life of transition period (total transition years / 2). Also remember sustainable growth g = b × ROE.',
    caseContext:
      'Analysts use the H-Model for maturing Indian private banks or mid-cap IT firms tapering from 18% growth toward nominal GDP ~10% over 6–8 years.',
    examTip:
      'Check D₀ vs D₁ carefully! The H-model numerator uses LAST paid dividend D₀, NOT D₁, and H is HALF the total supernormal period!',
  },
  {
    id: 'afm-c5-rights-buyback',
    paper: 'afm',
    chapterNumber: 5,
    chapterName: 'Ch 5 · Security Valuation',
    concept: 'Theoretical Ex-Rights Price (TERP), Value of Right & Share Buyback Math',
    reference: 'AFM Ch 5 · Corporate Actions Valuation',
    promptHint: 'Does a rights issue below market price make an existing shareholder wealthier if they sell their rights?',
    definition:
      'TERP = [(N × Cum-Rights Price P₀) + (M × Issue Price S)] / (N + M). Value of ONE Right (per existing share) = (P₀ − S) / (N/M + 1) = P₀ − TERP. Shareholder wealth remains unchanged whether they subscribe or sell the right at fair value (ignoring taxes/transaction costs). In a Buyback, post-buyback EPS rises if Earnings Yield (E/P) exceeds after-tax return lost on cash used.',
    caseContext:
      'Bharti Airtel and Reliance executed mega rights issues to deleverage balance sheets, while TCS/Infosys run regular tender buybacks.',
    examTip:
      'Read carefully whether the question asks for Value of Right PER EXISTING SHARE [TERP − S divided by N/M] vs Value of Right to buy ONE NEW SHARE [N/M × (TERP − S)]!',
  },

  // =========================================================================
  // Ch 6 · Portfolio Management (5 cards)
  // =========================================================================
  {
    id: 'afm-c6-portfolio',
    paper: 'afm',
    chapterNumber: 6,
    chapterName: 'Ch 6 · Portfolio Management',
    concept: 'CAPM, CML vs SML, Sharpe/Treynor/Jensen Alpha & Hamada Beta',
    reference: 'AFM Ch 6 · Portfolio Theory',
    promptHint: 'When do you rank portfolios using Sharpe Ratio versus Treynor Ratio?',
    definition:
      'Capital Market Line (CML) prices efficient portfolios using Total Risk (σ); Security Market Line (SML) prices individual securities using Systematic Risk (β). Sharpe Ratio [(Rp − Rf)/σp] measures reward per unit of total risk (best for undiversified holdings); Treynor [(Rp − Rf)/βp] uses systematic risk. Hamada unlevers beta via β_a = β_e / [1 + (1−t)(D/E)].',
    caseContext:
      'Fund managers and equity analysts unlever peer betas before re-levering to value newly demerged units like ITC Hotels or Tata Motors PV/CV.',
    examTip:
      'Jensen’s Alpha = Actual Return − CAPM Expected Return; positive alpha indicates superior security selection above SML.',
    storylineId: 'tata-motors-split',
  },
  {
    id: 'afm-c6-markowitz-gmvp',
    paper: 'afm',
    chapterNumber: 6,
    chapterName: 'Ch 6 · Portfolio Management',
    concept: 'Markowitz Diversification & Global Minimum Variance Portfolio (GMVP)',
    reference: 'AFM Ch 6 · Markowitz Model',
    promptHint: 'What exact weight w_A minimises the variance of a two-asset portfolio?',
    definition:
      'Portfolio risk falls whenever correlation ρ < +1. For two securities A and B, Minimum Variance Weight w_A = [σ_B² − Cov(A,B)] / [σ_A² + σ_B² − 2·Cov(A,B)], where Cov(A,B) = ρ·σ_A·σ_B. When ρ = −1, zero-variance portfolio is achieved with w_A = σ_B / (σ_A + σ_B).',
    caseContext:
      'Multi-asset allocation funds pair equities with sovereign gold bonds or long-duration gilts where negative equity-bond correlation dampens drawdowns.',
    examTip:
      'If ρ = +1, portfolio σ_p is simply the weighted average w_A·σ_A + w_B·σ_B—zero diversification benefit!',
  },
  {
    id: 'afm-c6-sharpe-single-index',
    paper: 'afm',
    chapterNumber: 6,
    chapterName: 'Ch 6 · Portfolio Management',
    concept: 'Sharpe Single-Index Model & Optimal Portfolio Cut-Off Rate (C*)',
    reference: 'AFM Ch 6 · Sharpe Index Model',
    promptHint: 'How does Sharpe’s Single-Index Model rank stocks by Excess Return-to-Beta to find optimal portfolio weights?',
    definition:
      'Return R_i = α_i + β_i R_m + e_i; Total Variance σ_i² = β_i²σ_m² (Systematic) + σ_ei² (Unsystematic). To construct the optimal portfolio (no short sales): rank stocks descending by (R_i − R_f)/β_i, compute running Cut-off C_i = [σ_m² Σ((R_j−R_f)β_j/σ_ej²)] / [1 + σ_m² Σ(β_j²/σ_ej²)], pick all stocks with Excess Return/Beta > C*, then normalise Z_i = (β_i/σ_ei²)[(R_i−R_f)/β_i − C*].',
    caseContext:
      'Eliminates estimating n(n−1)/2 pairwise covariances across NIFTY 500 constituents—requiring only 3n + 2 inputs instead of 125,000+.',
    examTip:
      'Remember to stop adding stocks as soon as a stock’s (R_i − R_f)/β_i drops below its own C_i—the highest C_i reached becomes C*!',
  },
  {
    id: 'afm-c6-apt-factor',
    paper: 'afm',
    chapterNumber: 6,
    chapterName: 'Ch 6 · Portfolio Management',
    concept: 'Arbitrage Pricing Theory (APT) vs CAPM Multi-Factor Risk Premia',
    reference: 'AFM Ch 6 · APT Model',
    promptHint: 'How does Arbitrage Pricing Theory determine expected return without relying on a Market Portfolio?',
    definition:
      'APT posits returns are driven by multiple systematic macro factors (GDP surprises, inflation, interest spreads, oil): E(R_i) = R_f + Σ β_ik × λ_k, where λ_k is the risk premium for factor k. Unlike CAPM, APT requires no Market Portfolio mean-variance assumption and permits riskless factor-mimicking arbitrage whenever a security is mispriced.',
    caseContext:
      'Factor-investing and smart-beta funds decompose Indian equity returns into Market, Size, Value, Momentum, and Rate-Sensitivity betas.',
    examTip:
      'When solving APT problems, check whether factor sensitivities represent UNEXPECTED changes (Actual − Expected GDP); expected macro info is already in base return!',
  },
  {
    id: 'afm-c6-rebalancing',
    paper: 'afm',
    chapterNumber: 6,
    chapterName: 'Ch 6 · Portfolio Management',
    concept: 'Portfolio Rebalancing: Buy-and-Hold vs Constant Mix vs CPPI',
    reference: 'AFM Ch 6 · Asset Allocation Strategies',
    promptHint: 'Which dynamic rebalancing strategy performs best in choppy sideways markets vs sustained bull/bear trends?',
    definition:
      '(1) Buy-and-Hold ("Do Nothing"): linear payoff, floor = initial debt allocation; trails in sideways volatility. (2) Constant Mix (e.g., always 60:40 equity/debt): buys equity after dips, sells after rallies—concave payoff, EXCELS in oscillating sideways markets. (3) CPPI (Constant Proportion Portfolio Insurance): Equity = m × (Portfolio Value − Floor); buys rising markets, protects floor in crashes (convex payoff).',
    caseContext:
      'Hybrid Balanced Advantage Funds (BAFs) in India adapt Constant-Mix / counter-cyclical valuation rules while institutional principal-protected notes use CPPI.',
    examTip:
      'In CPPI calculations, NEVER let Equity Allocation exceed 100% of total Portfolio Value (unless borrowing/leverage is explicitly permitted).',
  },

  // =========================================================================
  // Ch 7 · Securitisation (5 cards)
  // =========================================================================
  {
    id: 'afm-c7-securitisation',
    paper: 'afm',
    chapterNumber: 7,
    chapterName: 'Ch 7 · Securitisation',
    concept: 'SPV Pass-Through vs Pay-Through Certificates & Credit Enhancement',
    reference: 'AFM Ch 7 · Securitisation',
    promptHint: 'How do NBFCs ring-fence loan pools off-balance-sheet via SPVs and tranches?',
    definition:
      'Securitisation pools illiquid receivables (mortgages, auto loans) and executes a "true sale" to a bankruptcy-remote Special Purpose Vehicle (SPV), which issues senior/mezzanine/junior securities (PTC Pass-Through vs Pay-Through Certificates). First-loss credit enhancement and over-collateralisation protect senior AAA tranches.',
    caseContext:
      'Indian HFCs/NBFCs (like DHFL pre-crisis and HDFC Ltd pre-merger) routinely securitised retail loan books to unlock liquidity and manage capital adequacy.',
    examTip:
      'Distinguish Pass-Through Certificates (direct proportional claim, prepayment risk passes to investors) from Pay-Through (tranched/re-structured cash flows).',
    storylineId: 'dhfl-ibc',
  },
  {
    id: 'afm-c7-participants-mrr',
    paper: 'afm',
    chapterNumber: 7,
    chapterName: 'Ch 7 · Securitisation',
    concept: 'Securitisation Participants, True Sale & RBI Minimum Retention Requirement',
    reference: 'AFM Ch 7 · Mechanics & RBI Directions',
    promptHint: 'Why must an NBFC originator retain skin-in-the-game (MRR) after transferring a loan pool to an SPV?',
    definition:
      'Key participants: Originator (creates & sells loans), Obligors (borrowers), SPV/Trust (bankruptcy-remote issuer), Servicer (collects EMIs), Credit Rating Agency, and Investors. RBI requires Minimum Holding Period (MHP) seasoning plus Minimum Retention Requirement (MRR: 5% for loans ≤24 months, 10% for >24 months; 5% for residential mortgages) so originators do not dump bad loans.',
    caseContext:
      'Post-2008 subprime crisis and IL&FS/DHFL NBFC shocks, RBI tightened MHP/MRR rules on securitised pools under Securitisation of Standard Assets Directions.',
    examTip:
      'True Sale requires legal isolation so if the Originator goes bankrupt under IBC, creditors CANNOT claw back the SPV’s securitised pool.',
    storylineId: 'ilfs-crisis',
  },
  {
    id: 'afm-c7-credit-enhancements',
    paper: 'afm',
    chapterNumber: 7,
    chapterName: 'Ch 7 · Securitisation',
    concept: 'Internal vs External Credit Enhancements & Excess Interest Spread (EIS)',
    reference: 'AFM Ch 7 · Credit Enhancement',
    promptHint: 'How does Subordination (Tranching) protect Senior AAA bondholders ahead of Junior equity holders?',
    definition:
      'Credit enhancement lifts PTC ratings above the originator’s standalone rating. Internal forms: Over-Collateralisation (pool ₹110 cr backing ₹100 cr PTCs), Subordination (Junior/Equity tranche absorbs first losses), Reserve Accounts, and Excess Interest Spread (borrower yield minus PTC coupon & servicing fee). External forms: Bank Letters of Credit, Cash Collateral, or Surety Guarantees.',
    caseContext:
      'Microfinance and CV loan PTC pools rely on 8–15% first-loss cash collateral and thick EIS buffers to earn AA/AAA domestic ratings.',
    examTip:
      'Remember First-Loss Credit Enhancement must generally be deducted from Tier-1/Tier-2 regulatory capital of the originating bank/NBFC!',
  },
  {
    id: 'afm-c7-pricing-tranches',
    paper: 'afm',
    chapterNumber: 7,
    chapterName: 'Ch 7 · Securitisation',
    concept: 'Pool Amortisation, Prepayment (CPR/PSA) & Securitisation Pricing',
    reference: 'AFM Ch 7 · Cash-Flow Tranching',
    promptHint: 'Why does falling market interest rates trigger Prepayment Contraction Risk for PTC investors?',
    definition:
      'When interest rates fall, home/auto borrowers refinance early—accelerating cash returns just when PTC investors can only reinvest at lower yields (Prepayment/Reinvestment Risk). Conversely, rising rates slow prepayments (Extension Risk). Tranching creates Sequential-Pay or Planned Amortisation Class (PAC) bonds to redirect prepayment timing across investor risk appetites.',
    caseContext:
      'Mortgage-backed securities in the US and priority-sector housing PTCs in India model CPR (Conditional Prepayment Rate) and Weighted Average Life (WAL).',
    examTip:
      'In PTC vs Originator strip valuation problems, always separate Principal Cash Flows from Servicing Fee and Excess Spread!',
  },
  {
    id: 'afm-c7-da-vs-ptc',
    paper: 'afm',
    chapterNumber: 7,
    chapterName: 'Ch 7 · Securitisation',
    concept: 'Direct Assignment (Bilateral Pool Sale) vs SPV Pass-Through Certificates',
    reference: 'AFM Ch 7 · DA vs PTC Instruments',
    promptHint: 'How does Direct Assignment differ structurally from SPV-backed PTC securitisation in India?',
    definition:
      'Under Direct Assignment (DA), an originating NBFC sells a bilateral undivided interest in a loan pool directly to a purchasing Bank WITHOUT creating an SPV or offering Credit Enhancement (originator holds the MRR slice pari-passu). Under PTC, an SPV Trust issues tradable demat securities backed by Credit Enhancement and prioritised cash-flow waterfalls.',
    caseContext:
      'Indian private & PSU banks buy Priority Sector Lending (PSL) home/MSME loan pools from NBFCs primarily via Direct Assignment to hit PSL targets.',
    examTip:
      'Key exam distinction: Credit Enhancement is PERMITTED in SPV-PTC structures, whereas Credit Enhancement by the seller is PROHIBITED in Direct Assignment!',
  },

  // =========================================================================
  // Ch 8 · Mutual Funds (5 cards)
  // =========================================================================
  {
    id: 'afm-c8-mutual-funds',
    paper: 'afm',
    chapterNumber: 8,
    chapterName: 'Ch 8 · Mutual Funds',
    concept: 'NAV Calculation, Holding Period Yield & Expense Ratio Impact',
    reference: 'AFM Ch 8 · Mutual Funds',
    promptHint: 'How are reinvested dividends, entry/exit loads, and TER factored into true investor return?',
    definition:
      'NAV = (Market Value of Investments + Receivables + Accrued Income − Liabilities − Accrued Expenses) / Outstanding Units. Investor Yield = [(Closing NAV − Opening NAV) + Dividends + Capital Gains Distributed] / Opening NAV (adjusted for entry/exit loads and unit reinvestment in Growth vs IDCW Reinvestment plans).',
    caseContext:
      'SEBI TER slabs, mark-to-market debt fund valuation post-IL&FS/Franklin Templeton, and side-pocketing protect continuing unitholders during credit defaults.',
    examTip:
      'Remember: mutual fund return required to match investor net return after TER = Required Investor Return / (1 − Expense Ratio) or + Recurring Expense adjustment per ICAI convention.',
    storylineId: 'franklin-templeton-debt',
  },
  {
    id: 'afm-c8-idcw-growth-bonus',
    paper: 'afm',
    chapterNumber: 8,
    chapterName: 'Ch 8 · Mutual Funds',
    concept: 'Growth vs IDCW Reinvestment vs Bonus Plans & Effective Annualised Return',
    reference: 'AFM Ch 8 · Plan Return Math',
    promptHint: 'When an investor reinvests interim dividends at ex-dividend NAV, how do closing units determine net yield?',
    definition:
      'In IDCW (Dividend) Reinvestment or Bonus plans, total units grow at each distribution date: New Units = Distribution Amount / Ex-IDCW NAV (or Original Units × Bonus Ratio). Investor Effective Holding Yield = [(Closing Units × Closing NAV × (1 − Exit Load)) − Initial Outlay] / Initial Outlay, then annualised via (1 + r)^(12/m) − 1 or simple 365/days convention.',
    caseContext:
      'Arbitrage and equity-savings fund returns differ sharply post-tax between Growth and IDCW plans after dividend taxation shifts in India.',
    examTip:
      'Check if Initial Purchase includes Entry Load: Purchase Price = Opening NAV × (1 + Entry Load %); Redemption = Closing NAV × (1 − Exit Load %).',
  },
  {
    id: 'afm-c8-tracking-sortino',
    paper: 'afm',
    chapterNumber: 8,
    chapterName: 'Ch 8 · Mutual Funds',
    concept: 'Tracking Error, Information Ratio, Sortino Ratio & ETF Arbitrage',
    reference: 'AFM Ch 8 · Fund Performance Metrics',
    promptHint: 'Why does an Index Fund / ETF use Tracking Error while an active fund uses Information Ratio?',
    definition:
      'Tracking Error = Standard Deviation of (Fund Return − Benchmark Return)—driven by cash drag, TER, and rebalancing lags. Information Ratio = Active Return (Rp − Rb) / Tracking Error. Sortino Ratio = (Rp − MAR) / Downside Deviation, penalising ONLY negative volatility below Minimum Acceptable Return. ETF Market Makers arbitrage NAV vs market price via Creation Units.',
    caseContext:
      'SEBI mandates Nifty 50 / Sensex index funds and ETFs to maintain tight tracking error disclosures daily on AMC websites.',
    examTip:
      'Do NOT confuse Tracking Difference (mean return lag Rp − Rb) with Tracking Error (standard deviation of return differences)!',
  },
  {
    id: 'afm-c8-side-pocket-swing',
    paper: 'afm',
    chapterNumber: 8,
    chapterName: 'Ch 8 · Mutual Funds',
    concept: 'Side-Pocketing (Segregated Portfolio), Swing Pricing & PRC Matrix',
    reference: 'AFM Ch 8 · SEBI Debt Fund Safeguards',
    promptHint: 'How does Side-Pocketing stop opportunistic investors from exploiting a debt default recovery?',
    definition:
      'Side-Pocketing splits a defaulted/downgraded bond (below investment grade) into a Segregated Portfolio locked ONLY for existing unitholders on the trigger date—preventing new entrants from capturing recovery upside or panic redeemers from draining liquid assets. Swing Pricing adjusts NAV downward on heavy net-outflow days so redeeming investors bear transaction/illiquidity costs.',
    caseContext:
      'Adopted by Indian debt mutual funds after the IL&FS/DHFL defaults and Franklin Templeton’s ₹25,800 crore six-scheme wind-up.',
    examTip:
      'Under SEBI rules, AMC cannot charge Investment Management Fees on a Segregated (side-pocketed) Portfolio until recovery.',
    storylineId: 'franklin-templeton-debt',
  },
  {
    id: 'afm-c8-treynor-mazuy',
    paper: 'afm',
    chapterNumber: 8,
    chapterName: 'Ch 8 · Mutual Funds',
    concept: 'Fama Performance Decomposition, Modigliani M² & Net Selectivity',
    reference: 'AFM Ch 8 · Attribution Analysis',
    promptHint: 'How does Eugene Fama decompose total portfolio alpha into Stock Selection vs Diversification Risk?',
    definition:
      'Fama Decomposition breaks excess return (Rp − Rf) into: (1) Systematic Risk Return [βp(Rm − Rf)], plus (2) Selectivity [Rp − (Rf + βp(Rm − Rf))]. Selectivity splits further into Diversification Cost (reward lost for holding unsystematic risk = [σp/σm − βp](Rm − Rf)) and Net Selectivity (true stock-picking skill). Modigliani M² levers the fund to match market σ_m for direct return comparison.',
    caseContext:
      'Institutional pension trustees use Fama attribution to evaluate whether high-fee PMS and AIF managers generate Net Selectivity or merely take concentrated sector risk.',
    examTip:
      'Positive Gross Selectivity with NEGATIVE Net Selectivity means the manager picked good stocks but failed to diversify away firm-specific risk!',
  },

  // =========================================================================
  // Ch 9 · Derivatives Analysis and Valuation (5 cards)
  // =========================================================================
  {
    id: 'afm-c9-derivatives',
    paper: 'afm',
    chapterNumber: 9,
    chapterName: 'Ch 9 · Derivatives Analysis and Valuation',
    concept: 'Cost-of-Carry Futures, Black-Scholes & Binomial Option Pricing',
    reference: 'AFM Ch 9 · Derivatives',
    promptHint: 'How do Put-Call Parity and risk-neutral probabilities price derivatives arbitrage-free?',
    definition:
      'Fair Futures Price = S₀ × e^((r − q)t) (adjusted for discrete dividend PV). Put-Call Parity for European options states C + PV(K) = P + S₀. In Binomial pricing, risk-neutral probability p = (e^(rt) − d) / (u − d); Black-Scholes uses N(d₁) as call delta and N(d₂) as risk-neutral exercise probability.',
    caseContext:
      'Merger-arbitrage funds, treasury desks, and ESOP valuation models apply Black-Scholes and binomial lattices daily.',
    examTip:
      'Watch continuous vs discrete compounding on r and dividend yield—use the exact table values (e^x, ln, N(d)) supplied in the exam.',
  },
  {
    id: 'afm-c9-basis-hedge',
    paper: 'afm',
    chapterNumber: 9,
    chapterName: 'Ch 9 · Derivatives Analysis and Valuation',
    concept: 'Minimum-Variance Hedge Ratio, Stock Index Beta Hedging & Basis Risk',
    reference: 'AFM Ch 9 · Index Futures Hedging',
    promptHint: 'How many Nifty futures contracts must a fund short to shift portfolio beta from 1.35 down to 0.60?',
    definition:
      'To adjust equity portfolio beta from β_current to β_target using index futures: Contracts Needed = [(β_target − β_current) × Portfolio Value] / (Futures Price × Lot Size). Negative means SHORT futures; positive means LONG. Optimal commodity cross-hedge ratio h* = ρ × (σ_S / σ_F). Basis = Spot Price − Futures Price, which converges to zero at expiry (Basis Risk).',
    caseContext:
      'Long-short Category III AIFs adjust net market beta rapidly using Nifty/Bank Nifty futures ahead of Union Budget or RBI MPC policy days.',
    examTip:
      'For COMPLETE hedging, set β_target = 0; for aggressive bullish tilting, set β_target > β_current and go LONG contracts!',
  },
  {
    id: 'afm-c9-option-greeks',
    paper: 'afm',
    chapterNumber: 9,
    chapterName: 'Ch 9 · Derivatives Analysis and Valuation',
    concept: 'Option Greeks (Delta, Gamma, Theta, Vega, Rho) & Delta-Neutral Hedging',
    reference: 'AFM Ch 9 · Option Greeks',
    promptHint: 'Which Greek measures how fast Call Delta shifts per ₹1 move in the underlying stock?',
    definition:
      'Delta (Δ = ∂V/∂S): price sensitivity (+0 to +1 calls, −1 to 0 puts; shares to short = N × Δ). Gamma (Γ = ∂²V/∂S²): curvature/rate of change of Delta (highest ATM near expiry). Theta (Θ): daily time decay (negative for long options). Vega (ν): sensitivity to implied volatility σ (positive for both long calls & puts). Rho (ρ): interest-rate sensitivity.',
    caseContext:
      'NSE options market-makers rebalance delta-neutral books intraday whenever gamma spikes on weekly expiry Thursdays.',
    examTip:
      'Remember: Long Calls AND Long Puts BOTH have POSITIVE Gamma and POSITIVE Vega, while Long options almost always have NEGATIVE Theta!',
  },
  {
    id: 'afm-c9-option-strategies',
    paper: 'afm',
    chapterNumber: 9,
    chapterName: 'Ch 9 · Derivatives Analysis and Valuation',
    concept: 'Option Combinations: Straddle, Strangle, Bull/Bear Spreads & Butterfly',
    reference: 'AFM Ch 9 · Payoff Strategies',
    promptHint: 'When would a trader buy a Long Strangle instead of a Long Straddle before earnings?',
    definition:
      'Long Straddle = Buy ATM Call + ATM Put (same strike K; profits on large move either way; max loss = C + P). Long Strangle = Buy OTM Call (K₂) + OTM Put (K₁ < K₂) — cheaper upfront premium than Straddle, requires a bigger breakout. Bull Call Spread = Long low-K Call + Short high-K Call (capped upside, lower net cost). Butterfly limits loss and profits if spot stays pinned near middle strike.',
    caseContext:
      'Event-driven desks deploy Long Straddles/Strangles ahead of RBI rate shocks or election verdicts when direction is uncertain but implied volatility is cheap.',
    examTip:
      'Always construct a clean Payoff Table across price regimes (S < K₁, K₁ ≤ S ≤ K₂, S > K₂) and subtract INITIAL NET PREMIUM to compute Net Profit & Breakevens!',
  },
  {
    id: 'afm-c9-real-world-exotics',
    paper: 'afm',
    chapterNumber: 9,
    chapterName: 'Ch 9 · Derivatives Analysis and Valuation',
    concept: 'Futures Margin Account (MTM), Margin Call & Credit Default Swaps (CDS)',
    reference: 'AFM Ch 9 · Margins & Credit Derivatives',
    promptHint: 'When a trader’s margin balance breaches Maintenance Margin, to which level must they top up?',
    definition:
      'Clearing houses mark futures contracts to market daily. If cumulative MTM losses pull the margin balance STRICTLY BELOW Maintenance Margin (typically ~75% of Initial Margin), a Margin Call (Variation Margin) requires topping up ALL the way back to INITIAL MARGIN—not merely back to Maintenance Margin! A CDS transfers reference-entity default risk in exchange for a periodic CDS spread.',
    caseContext:
      'Sharp gap moves in global commodities and sovereign CDS spreads during the Credit Suisse crisis highlight counterparty margin discipline.',
    examTip:
      'Trap check: If margin balance hits EXACTLY Maintenance Margin, usually no call triggers until it drops BELOW Maintenance—state your assumption clearly and reset to Initial Margin!',
  },

  // =========================================================================
  // Ch 10 · Foreign Exchange Exposure & Risk Management (5 cards)
  // =========================================================================
  {
    id: 'afm-c10-forex-erm',
    paper: 'afm',
    chapterNumber: 10,
    chapterName: 'Ch 10 · Foreign Exchange Exposure & Risk Management',
    concept: 'Transaction vs Economic Exposure, Leading/Lagging & Money Market Hedge',
    reference: 'AFM Ch 10 · Forex Management',
    promptHint: 'How do forward contracts, options, and money-market hedges compare for an exporter/importer?',
    definition:
      'Transaction exposure covers contracted FX cash flows; Economic exposure reflects long-term competitive PV sensitivity to real FX shifts. A Money Market Hedge locks INR proceeds by borrowing foreign currency (PV of receivable), converting at spot, and investing in INR (or vice-versa for payables). Covered Interest Parity aligns forward premia with interest differentials.',
    caseContext:
      'Cross-border payouts (Walmart–Flipkart) and USD-denominated aviation lease/fuel costs (Air India) require dynamic hedging against INR depreciation.',
    examTip:
      'Always check Bid/Ask spreads carefully: customer SELLS foreign currency at Bank BID rate and BUYS at Bank ASK rate.',
    storylineId: 'flipkart-walmart',
  },
  {
    id: 'afm-c10-bid-ask-cross',
    paper: 'afm',
    chapterNumber: 10,
    chapterName: 'Ch 10 · Foreign Exchange Exposure & Risk Management',
    concept: 'Bid-Ask Swap Points (Ascending vs Descending) & Cross Currency Quotes',
    reference: 'AFM Ch 10 · Forward Margin & Cross Rates',
    promptHint: 'If 3-month swap points are quoted as 45 / 35 (descending), do you ADD or SUBTRACT them from Spot?',
    definition:
      'In direct quotes (INR/USD): ASCENDING swap points (e.g., 25 / 35) mean Base Currency is at a FORWARD PREMIUM → ADD to Spot (Bid+25, Ask+35). DESCENDING swap points (e.g., 45 / 35) mean Base Currency is at a FORWARD DISCOUNT → SUBTRACT from Spot (Bid−45, Ask−35) so Forward Ask stays wider than Bid. Cross Rate rule: Bid(A/C) = Bid(A/B)×Bid(B/C); Ask(A/C) = Ask(A/B)×Ask(B/C); Inverse: Bid(B/A) = 1/Ask(A/B).',
    caseContext:
      'Authorised Dealer (AD) Category-I treasury desks quote swap points in paise/pips across USD/INR, EUR/INR, and GBP/USD merchant desks.',
    examTip:
      'Check if bank also adds Exchange Margin (+0.10% on Ask when selling to customer; −0.10% on Bid when buying from customer) AFTER finding interbank forward rate!',
  },
  {
    id: 'afm-c10-cancel-rollover',
    paper: 'afm',
    chapterNumber: 10,
    chapterName: 'Ch 10 · Foreign Exchange Exposure & Risk Management',
    concept: 'Forward Contract Early Delivery, Extension & Cancellation (FEDAI Rules)',
    reference: 'AFM Ch 10 · Forward Alterations',
    promptHint: 'Which rate applies when an importer cancels a forward USD buy contract on the due date vs 1 month early?',
    definition:
      'On due-date Cancellation: Bank buys back/sells at prevailing SPOT rate (TT Buying rate to close customer’s Buy Forward; TT Selling rate to close customer’s Sell Forward) and settles the difference. On EARLY Cancellation (say 1 month left): cancel against matching FORWARD rate for the remaining 1-month tenor. On Extension: cancel old contract at Spot + book fresh forward at prevailing Forward rate + swap gain/loss recovery.',
    caseContext:
      'Indian exporters facing delayed Red Sea shipments frequently extend or roll over forward export covers with AD banks under FEDAI norms.',
    examTip:
      'On Early Delivery, remember the bank charges/pays Swap Loss/Gain (spot vs forward swap difference) PLUS interest on cash outlay for the gap days!',
  },
  {
    id: 'afm-c10-nostro-vostro-netting',
    paper: 'afm',
    chapterNumber: 10,
    chapterName: 'Ch 10 · Foreign Exchange Exposure & Risk Management',
    concept: 'Nostro / Vostro / Loro Accounts, Exchange vs Cash Position & Netting',
    reference: 'AFM Ch 10 · Treasury Operations & Exposure',
    promptHint: 'How does Multilateral Netting cut inter-company FX conversion spreads across MNC subsidiaries?',
    definition:
      'Nostro ("Our account with you", foreign currency held abroad by domestic bank), Vostro ("Your account with us", foreign bank’s INR account in India), Loro ("Their account with them"). Bank Exchange Position tracks total forward+spot overbought/oversold FX commitment; Cash Position tracks immediate Nostro balance only. Multilateral Netting offsets cross-subsidiary payables/receivables via a central treasury so only net balances cross borders.',
    caseContext:
      'Global IT and pharma treasuries (Infosys, Sun Pharma) run central treasury pools in GIFT City IFSC to execute multilateral netting.',
    examTip:
      'Note carefully: Opening spot TT sales hit Cash Position immediately, whereas new Forward contracts alter Exchange Position ONLY (not today’s Nostro Cash balance)!',
  },
  {
    id: 'afm-c10-parities-irpt-ppp',
    paper: 'afm',
    chapterNumber: 10,
    chapterName: 'Ch 10 · Foreign Exchange Exposure & Risk Management',
    concept: 'Interest Rate Parity (IRPT), Purchasing Power Parity (PPP) & Arbitrage',
    reference: 'AFM Ch 10 · International Parities',
    promptHint: 'When actual forward USD/INR is mispriced relative to IRPT, which currency do you borrow for Covered Interest Arbitrage?',
    definition:
      'Under IRPT (Direct quote INR/USD): F / S = (1 + r_INR·t) / (1 + r_USD·t) — higher-interest currency trades at a forward discount. Under PPP: E(S_t)/S₀ = [(1 + i_INR)/(1 + i_USD)]^t. If actual Forward Premium % differs from Interest Differential, Covered Interest Arbitrage borrows in the currency where forward-implied yield is cheaper, converts at Spot, invests abroad, and locks exit via Forward.',
    caseContext:
      'Explains why USD/INR typically carries a 1.5–2.5% annual forward premium reflecting the India–US short-term interest differential.',
    examTip:
      'Always pro-rate annual interest rates by months/365 or months/12 BEFORE applying IRPT—never plug full 1-year rates for a 3-month or 6-month forward!',
  },

  // =========================================================================
  // Ch 11 · International Financial Management (5 cards)
  // =========================================================================
  {
    id: 'afm-c11-ifm',
    paper: 'afm',
    chapterNumber: 11,
    chapterName: 'Ch 11 · International Financial Management',
    concept: 'International Capital Budgeting (Home vs Foreign Currency Approach) & APV',
    reference: 'AFM Ch 11 · IFM',
    promptHint: 'Why should both Home-Currency and Foreign-Currency NPV methods yield identical decisions?',
    definition:
      'Home Currency Approach converts foreign cash flows using expected forward rates (via Interest Rate/PPP parity) and discounts at domestic WACC. Foreign Currency Approach discounts in foreign currency at foreign WACC (adjusted for inflation differential via International Fisher Effect) and converts NPV at spot. Blocked funds use Adjusted Present Value (APV).',
    caseContext:
      'Indian MNCs evaluating overseas capex or acquisitions (e.g., Tata Motors / JLR or Reliance global JVs) reconcile parent-currency repatriable NPV against host-country tax and withholding barriers.',
    examTip:
      'Include ONLY repatriable cash flows to parent when evaluating from the parent company’s viewpoint.',
  },
  {
    id: 'afm-c11-apv-cross-border',
    paper: 'afm',
    chapterNumber: 11,
    chapterName: 'Ch 11 · International Financial Management',
    concept: 'Adjusted Present Value (APV) Framework for Cross-Border Projects',
    reference: 'AFM Ch 11 · Cross-Border APV',
    promptHint: 'Why does APV separate Operating Base-Case NPV from Financing Side-Effects in overseas projects?',
    definition:
      'APV = Base-Case Unlevered NPV (discounted at Unlevered Ke_u) + PV(Tax Shield on Debt) + PV(Concessional Host-Country Loan Subsidy) − PV(Issue Costs) − PV(Blocked Funds Penalty) + PV(Tax Losses Carried Forward). APV shines in cross-border deals where capital structure shifts rapidly or subsidised host-government loans exist.',
    caseContext:
      'Green-hydrogen and semiconductor plants overseas receive sovereign interest subsidies and tax holidays best priced via side-effect blocks in APV.',
    examTip:
      'Remember to discount Debt Tax Shields and Concessionary Loan Savings at the market cost of debt (Kd), NOT at the higher unlevered Ke_u!',
  },
  {
    id: 'afm-c11-gdr-adr-ecb',
    paper: 'afm',
    chapterNumber: 11,
    chapterName: 'Ch 11 · International Financial Management',
    concept: 'GDR, ADR, FCCB & External Commercial Borrowings (ECB) Cost of Capital',
    reference: 'AFM Ch 11 · International Raising',
    promptHint: 'How do you compute the all-in rupee cost of a USD ECB or a GDR issue after issue expenses?',
    definition:
      'GDRs (listed on Luxembourg/London) and ADRs (US SEC-regulated) raise offshore equity denominated in USD/EUR; Net Issue Proceeds = Issue Price × (1 − Underwriting/Issue Fee %), raising Cost of GDR = [Dividend₁ / Net Proceeds] + g (or adjusted for expected FX depreciation). Effective INR cost of foreign borrowing = [(1 + r_foreign)(1 + Expected FX Depreciation %) − 1] (and check tax shield if interest is deductible).',
    caseContext:
      'Indian banks and infra firms tap USD/JPY ECBs when domestic bond yields spike—must model unhedged FX depreciation carefully under FEMA ECB caps.',
    examTip:
      'Don’t forget: 1 GDR often equals multiple underlying domestic equity shares (e.g., 1 GDR = 2 or 5 shares)—match dividend per GDR before dividing by Net GDR Proceeds!',
  },
  {
    id: 'afm-c11-sovereign-withholding',
    paper: 'afm',
    chapterNumber: 11,
    chapterName: 'Ch 11 · International Financial Management',
    concept: 'Host vs Home Corporate Tax, Withholding Tax & Blocked Repatriation',
    reference: 'AFM Ch 11 · Cross-Border Tax Flows',
    promptHint: 'If a foreign subsidiary earns profit taxed at 20% abroad plus 10% dividend WHT, what happens if parent home tax is 30%?',
    definition:
      'Under worldwide credit method: Subsidiary pays Host CIT (20%), then Dividend Withholding Tax (e.g., 10% of remitted dividend). Parent recognises Grossed-Up Dividend, applies Home Tax Rate (30%), and claims Foreign Tax Credit up to Home Tax due—paying incremental Home Tax ONLY if (Host CIT + WHT) < Home Tax Rate (if higher, excess foreign credit is normally unrefunded!). Blocked funds remain invested in local Treasury/T-bills until end of moratorium.',
    caseContext:
      'Multinationals structuring dividends via Singapore, Netherlands, or Mauritius DTAAs weigh WHT leakage against Income-tax Act, 2025 FTC rules.',
    examTip:
      'Check if project evaluation is from SUBSIDIARY Viewpoint (ignore parent taxes & WHT) vs PARENT Viewpoint (evaluate solely post-WHT, post-home-tax repatriated INR)!',
  },
  {
    id: 'afm-c11-international-working-cap',
    paper: 'afm',
    chapterNumber: 11,
    chapterName: 'Ch 11 · International Financial Management',
    concept: 'International Working Capital, Cash Pooling & Interest-Differential Financing',
    reference: 'AFM Ch 11 · MNC Treasury',
    promptHint: 'When deciding between borrowing in USD at 5% vs INR at 9%, what expected INR depreciation makes you indifferent?',
    definition:
      'International working capital optimises cross-border liquidity via Notional/Physical Cash Pooling, Reinvoicing Centres, and Lead/Lagging intra-group settlements. Borrowing Parity Breakeven Depreciation = [(1 + r_INR) / (1 + r_USD)] − 1 ≈ r_INR − r_USD. If expected INR depreciation exceeds ~3.81% here, INR debt is cheaper despite the higher nominal coupon!',
    caseContext:
      'IT exporters with natural USD revenues use PCFC (Pre-shipment Credit in Foreign Currency) to enjoy natural revenue-debt currency matching.',
    examTip:
      'Always evaluate short-term foreign trade financing options (PCFC vs Rupee Cash Credit) on EFFECTIVE ALL-IN INR COST including bank spread and forward cover fee!',
  },

  // =========================================================================
  // Ch 12 · Interest Rate Risk Management (5 cards)
  // =========================================================================
  {
    id: 'afm-c12-irrm',
    paper: 'afm',
    chapterNumber: 12,
    chapterName: 'Ch 12 · Interest Rate Risk Management',
    concept: 'Forward Rate Agreements (FRA), Interest Rate Swaps & Collars',
    reference: 'AFM Ch 12 · IRRM',
    promptHint: 'How do two firms exploit Comparative Advantage in an Interest Rate Swap?',
    definition:
      'An FRA locks a future borrowing/lending rate with cash settlement at the start of the reference period discounted back by (1 + R_ref × d/360). An Interest Rate Swap lets two borrowers with comparative advantage in fixed vs floating markets exchange coupon streams to lower both firms’ all-in funding cost. Caps, Floors, and Collars bound floating rate exposure.',
    caseContext:
      'Corporate treasuries hedging ECB/SOFR floating debt and banks hedging fixed-rate loan books use IRS and rate collars to stabilise net interest margin.',
    examTip:
      'In FRA settlement, don’t forget to discount the interest differential back from the END of the borrowing period to the settlement (start) date.',
  },
  {
    id: 'afm-c12-ir-futures-cheapest',
    paper: 'afm',
    chapterNumber: 12,
    chapterName: 'Ch 12 · Interest Rate Risk Management',
    concept: 'Interest Rate Futures (SOFR/Eurodollar), Quote Pricing & Number of Contracts',
    reference: 'AFM Ch 12 · IR Futures',
    promptHint: 'If a borrower fears interest rates will RISE before taking a 3-month loan, should they BUY or SELL Interest Rate Futures?',
    definition:
      'Short-term Interest Rate Futures are quoted as (100 − Implied Annualised Rate %). When rates RISE, futures price FALLS! Therefore, a BORROWER fearing rising rates SELLS (Shorts) IR Futures today and buys back lower later; a DEPOSITOR/INVESTOR fearing falling rates BUYS (Goes Long) IR Futures. Contracts = (Loan Amount / Contract Size) × (Loan Tenor / Futures Tenor, usually 3 months).',
    caseContext:
      'Banks and NBFC treasuries hedge quarterly CP/CD rollovers using NSE MIBOR/G-Sec futures and CME 3-month SOFR futures.',
    examTip:
      'Lock the rule in blood: Borrower Shorts Futures (fears rate ↑ → price ↓); Lender/Depositor Buys Futures (fears rate ↓ → price ↑)!',
  },
  {
    id: 'afm-c12-cap-floor-collar',
    paper: 'afm',
    chapterNumber: 12,
    chapterName: 'Ch 12 · Interest Rate Risk Management',
    concept: 'Interest Rate Cap, Floor, Collar & Amortised Upfront Option Premium',
    reference: 'AFM Ch 12 · Interest Rate Options',
    promptHint: 'How does buying a Cap and simultaneously selling a Floor construct a Zero-Cost Collar?',
    definition:
      'A Cap is a series of Call options on interest rates ("caplets") protecting a floating-rate borrower above Strike R_cap (Payoff = Principal × Max(0, R_ref − R_cap) × d/360). A Floor is a series of Puts protecting a lender below R_floor. A Collar = Buy Cap (at R_cap) + Sell Floor (at R_floor)—reducing or eliminating net upfront premium by giving up downside savings below R_floor.',
    caseContext:
      'Infrastructure SPVs borrowing floating SOFR/MCLR project debt frequently purchase rate caps or zero-cost collars to satisfy lender DSCR covenants.',
    examTip:
      'Remember to add the amortised periodic cost of Net Premium [Premium × (r_annual / (1 − (1+r)^-n)) or spot compounded to period end] to compute Effective All-In Interest Cost!',
  },
  {
    id: 'afm-c12-irs-valuation-termination',
    paper: 'afm',
    chapterNumber: 12,
    chapterName: 'Ch 12 · Interest Rate Risk Management',
    concept: 'Plain Vanilla Swap Valuation (Fixed vs Floating Bond), OIS & Swaptions',
    reference: 'AFM Ch 12 · Swap Valuation & Benchmarks',
    promptHint: 'How do you calculate the Mark-to-Market termination value of an existing Fixed-for-Floating IRS?',
    definition:
      'A Pay-Fixed, Receive-Floating Interest Rate Swap equals Long a Floating-Rate Bond minus Short a Fixed-Rate Bond: V_swap = B_float − B_fixed. Immediately after a coupon reset, B_float equals Par (Notional). Between resets, discount the next fixed+known floating payment back to today using the prevailing spot/OIS swap curve. Swaptions give the right (not obligation) to enter a swap at a pre-agreed fixed rate.',
    caseContext:
      'Following global LIBOR cessation and transition to SOFR/MIBOR OIS curves, bank treasuries re-indexed legacy corporate swaps cleanly.',
    examTip:
      'In Swap Comparative Advantage questions, check Total Potential Gain = |Fixed Spread − Floating Spread|, then deduct Bank Intermediary Spread BEFORE splitting net savings 50:50 (or in given ratio)!',
  },
  {
    id: 'afm-c12-cheapest-to-deliver',
    paper: 'afm',
    chapterNumber: 12,
    chapterName: 'Ch 12 · Interest Rate Risk Management',
    concept: 'Long-Term Bond Futures, Conversion Factor & Cheapest-to-Deliver (CTD)',
    reference: 'AFM Ch 12 · Treasury Bond Futures',
    promptHint: 'Given multiple deliverable G-Sec bonds, how does the short futures seller choose which bond to deliver?',
    definition:
      'Sellers of Bond Futures hold a delivery option across eligible bonds. Invoice Price received = (Futures Settlement Price × Conversion Factor) + Accrued Interest. The seller picks the Cheapest-to-Deliver (CTD) bond that maximises Seller’s Profit = Invoice Price − Spot Purchase Cost (i.e., minimises [Quoted Clean Spot Price − (Futures Price × Conversion Factor)]).',
    caseContext:
      'Primary dealers in Indian 10-year G-Sec futures compute CTD basis before executing cash-and-carry arbitrage around RBI repo operations.',
    examTip:
      'When hedging a bond portfolio using Treasury Bond Futures, adjust contract count by Duration Ratio: Contracts = (Portfolio Value × D_portfolio) / (Futures Value × D_CTD × CF)!',
  },

  // =========================================================================
  // Ch 13 · Business Valuation (5 cards)
  // =========================================================================
  {
    id: 'afm-c13-busval',
    paper: 'afm',
    chapterNumber: 13,
    chapterName: 'Ch 13 · Business Valuation',
    concept: 'FCFF vs FCFE, Terminal Value, EVA/MVA & SOTP Valuation',
    reference: 'AFM Ch 13 · Business Valuation',
    promptHint: 'Why is FCFF discounted at WACC while FCFE is discounted at Cost of Equity (Ke)?',
    definition:
      'FCFF = EBIT(1−t) + Depreciation − Capex − ΔNWC belongs to all capital providers and is discounted at WACC to give Firm Value (subtract Net Debt for Equity Value). FCFE = FCFF − Interest(1−t) + Net Borrowing is discounted at Ke. EVA = NOPAT − (Invested Capital × WACC). SOTP values conglomerate segments separately.',
    caseContext:
      'SOTP valuation drove Reliance’s Jio Financial spin-off, ITC Hotels’ demerger, Tata Motors’ PV/CV split, and Vedanta’s vertical restructuring.',
    examTip:
      'Check Terminal Value sanity: perpetual growth g MUST remain below nominal GDP growth and below WACC.',
    storylineId: 'tata-motors-split',
  },
  {
    id: 'afm-c13-eva-mva',
    paper: 'afm',
    chapterNumber: 13,
    chapterName: 'Ch 13 · Business Valuation',
    concept: 'Economic Value Added (EVA) Accounting Adjustments & Market Value Added',
    reference: 'AFM Ch 13 · Value-Based Metrics',
    promptHint: 'Which accounting adjustments convert GAAP EBIT & Equity into Economic NOPAT and Invested Capital?',
    definition:
      'EVA = NOPAT − (Opening Invested Capital × WACC). Key Stern Stewart adjustments: (1) Capitalise R&D/brand-building (add back expensed R&D to NOPAT, deduct economic amortisation, add net unamortised R&D to Capital); (2) Add back Goodwill impairment/provisions for doubtful debts (use actual cash write-offs); (3) Capitalise off-balance-sheet leases. MVA = Market Value of Firm − Invested Capital = PV of all future EVAs.',
    caseContext:
      'Godrej, Marico, and Asian Paints track internal division-level EVA and ROIC spreads over WACC to govern capital allocation.',
    examTip:
      'Watch Operating Capital vs Total Balance Sheet Assets: subtract Non-Interest-Bearing Current Liabilities (Trade Payables, Accrued Expenses) from Total Assets to get Invested Capital!',
  },
  {
    id: 'afm-c13-relative-multiples',
    paper: 'afm',
    chapterNumber: 13,
    chapterName: 'Ch 13 · Business Valuation',
    concept: 'Relative Valuation (EV/EBITDA, P/B vs ROE) & Valuation Discounts/Premia',
    reference: 'AFM Ch 13 · Multiples & Adjustments',
    promptHint: 'Why does EV/EBITDA beat P/E when comparing companies with sharply different debt levels?',
    definition:
      'Enterprise Value = Market Cap + Total Debt + Minority Interest + Preferred Stock − Cash & Marketable Securities. EV/EBITDA is capital-structure and depreciation neutral; Justified Price-to-Book = (ROE − g) / (Ke − g) (high ROE > Ke justifies P/B > 1). Unlisted valuation applies DLOM (Discount for Lack of Marketability) and DLOC (Lack of Control) unless valuing a controlling buyout.',
    caseContext:
      'Conglomerate holding-company discounts (like Tata Sons or HoldCo plays) illustrate marketability and minority control adjustments.',
    examTip:
      'Never divide Enterprise Value by PAT or subtract Debt AFTER using Equity P/E! Pair EV solely with pre-debt flows (Sales, EBIT, EBITDA, FCFF) and Equity Value with PAT/FCFE.',
  },
  {
    id: 'afm-c13-brand-intangibles',
    paper: 'afm',
    chapterNumber: 13,
    chapterName: 'Ch 13 · Business Valuation',
    concept: 'Brand, Intangible & Human Capital Valuation (Relief-from-Royalty & Lev-Schwartz)',
    reference: 'AFM Ch 13 · Intangibles & Human Capital',
    promptHint: 'How does the Relief-from-Royalty method price a consumer brand without direct comparables?',
    definition:
      'Brand Valuation approaches: (1) Relief-from-Royalty: PV of hypothetical after-tax arm’s-length royalty saved by owning the brand rather than licensing it; (2) Price Premium × Incremental Volume; (3) Multi-Period Excess Earnings Method (MEEM): deducts Contributory Asset Charges from brand cash flows. Human Capital (Lev & Schwartz) computes PV of future employee compensation discounted at Cost of Capital.',
    caseContext:
      'Consumer giant M&As (HUL–GSK Horlicks) allocate purchase price heavily to trademark intangibles under Ind AS 103 via Relief-from-Royalty.',
    examTip:
      'In Lev & Schwartz human capital valuation, separate employees by age brackets and discount each bracket’s remaining annual salaries to retirement age!',
  },
  {
    id: 'afm-c13-distressed-ibc',
    paper: 'afm',
    chapterNumber: 13,
    chapterName: 'Ch 13 · Business Valuation',
    concept: 'Valuing Distressed Firms & Liquidation Value vs IBC Going-Concern DCF',
    reference: 'AFM Ch 13 · Distressed Valuation',
    promptHint: 'Why does standard WACC DCF break down for a distressed company facing insolvency?',
    definition:
      'Standard DCF assumes perpetual going-concern survival and stable D/E ratios—both fail under distress. Analysts value distressed firms via Probability-Weighted Expected Return: V = [(1 − P_default) × Going-Concern DCF] + [P_default × Distress/Liquidation Value], OR by discounting cash flows assuming deleveraging back to industry target debt once restructured. Equity in a deeply levered distressed firm behaves like a Deep OTM Call Option on Firm Assets.',
    caseContext:
      'IBC resolution bids for Essar Steel and DHFL pitted IBBI Registered Valuers’ Fair Value vs Liquidation Value to set CoC recovery benchmarks.',
    examTip:
      'If Interest exceeds EBIT (negative equity flows now) but operational EBITDA turns positive post-restructuring, ALWAYS value the firm via FCFF first before checking debt claims!',
    storylineId: 'essar-steel-ibc',
  },

  // =========================================================================
  // Ch 14 · Mergers, Acquisitions and Corporate Restructuring (5 cards)
  // =========================================================================
  {
    id: 'afm-c14-ma',
    paper: 'afm',
    chapterNumber: 14,
    chapterName: 'Ch 14 · Mergers, Acquisitions and Corporate Restructuring',
    concept: 'Swap Ratio, Synergy Split, Max/Min Exchange Ratio & Reverse Merger',
    reference: 'AFM Ch 14 · M&A Valuation',
    promptHint: 'How do you calculate the maximum swap ratio an acquirer can offer without diluting EPS or wealth?',
    definition:
      'Net Synergy = PV(Combined) − [PV(A) + PV(T)]. Maximum Swap Ratio without share-price dilution sets post-merger price ≥ pre-merger acquirer price; without EPS dilution sets Combined EPS ≥ Acquirer pre-merger EPS. Demergers, slump sales, and management buyouts unlock operational focus and tax/balance-sheet restructuring.',
    caseContext:
      'HDFC–HDFC Bank (42:25 exchange ratio), Zee–Sony, and Reliance–Disney balanced relative valuation weights, control premia, and synergy capture.',
    examTip:
      'In cash deals, Target shareholders’ gain is fixed (Cash − Standalone Value), while Acquirer absorbs 100% of synergy variance.',
    storylineId: 'zee-sony',
  },
  {
    id: 'afm-c14-eps-pe-bootstrapping',
    paper: 'afm',
    chapterNumber: 14,
    chapterName: 'Ch 14 · Mergers, Acquisitions and Corporate Restructuring',
    concept: 'EPS Bootstrapping Fallacy vs True Post-Merger P/E Re-rating',
    reference: 'AFM Ch 14 · Earnings vs Economic Value',
    promptHint: 'When a high-P/E acquirer buys a low-P/E target with zero synergy, why does EPS jump even though no wealth is created?',
    definition:
      'If Acquirer (P/E 25) issues fewer shares to buy Target (P/E 10) at no premium, Combined EPS rises artificially ("Bootstrapping"). However, in an efficient market with zero synergy, Combined Market Cap equals V_A + V_T, forcing Combined P/E to drop to the earnings-weighted harmonic average—leaving Share Price unchanged! True shareholder gain occurs ONLY via genuine Operating/Financial Synergy or Buying Below Intrinsic Value.',
    caseContext:
      'Serial roll-up acquirers rely on P/E arbitrage until investors see organic growth slowing and compress the acquirer’s multiple.',
    examTip:
      'In exam questions, check if post-merger P/E is explicitly stated as "Acquirer’s P/E maintained" vs "Weighted Average P/E"—follow the explicit assumption stated!',
  },
  {
    id: 'afm-c14-demerger-slump',
    paper: 'afm',
    chapterNumber: 14,
    chapterName: 'Ch 14 · Mergers, Acquisitions and Corporate Restructuring',
    concept: 'Demerger (Spin-off) vs Equity Carve-Out vs Slump Sale Value Unlocking',
    reference: 'AFM Ch 14 · Corporate Restructuring',
    promptHint: 'How does an Equity Carve-Out differ from a pure Demerger (Spin-off) in raising cash?',
    definition:
      'In a Demerger (Spin-off), parent distributes 100% (or mirror-image % like ITC Hotels) of subsidiary shares directly to existing shareholders—no cash raised, tax-neutral under Income-tax Act, 2025 s.2(35). In an Equity Carve-Out, the subsidiary executes an IPO of ~10–25% fresh shares to public investors, raising growth cash while parent retains control. In a Slump Sale (s.77), an undertaking sells for lump-sum cash consideration.',
    caseContext:
      'ITC’s Hotels mirror demerger, Jio Financial spin-off, and Vedanta’s pure-play vertical split unlock conglomerate discounts.',
    examTip:
      'Remember reverse-merger tax logic: a profitable company merging INTO a loss-making shell allows accumulated losses to set off subject to Income-tax Act, 2025 conditions!',
    storylineId: 'itc-hotels',
  },
  {
    id: 'afm-c14-lbo-mbo',
    paper: 'afm',
    chapterNumber: 14,
    chapterName: 'Ch 14 · Mergers, Acquisitions and Corporate Restructuring',
    concept: 'Leveraged Buyouts (LBO), Management Buyouts (MBO) & IRR Value Drivers',
    reference: 'AFM Ch 14 · Buyout Structuring',
    promptHint: 'Which three engines generate 20%+ Equity IRR in a Leveraged Buyout even at flat exit multiples?',
    definition:
      'An LBO acquires a mature, predictable-cash-flow company using 60–80% senior/mezzanine debt secured against target assets/cash flows (in India, watch Companies Act s.67 restriction on public company financial assistance for buying own shares). PE Equity IRR stems from: (1) EBITDA growth, (2) Debt Paydown via Free Cash Flow converting EV into Equity, and (3) Exit Multiple Expansion.',
    caseContext:
      'Global PE buyouts (Blackstone, KKR) structure Indian holding vehicles or NCD/acquisition-debt structures using target cash flows within RBI/FEMA limits.',
    examTip:
      'Compute Exit Equity Value = (Exit EBITDA × Exit Multiple) − Remaining Net Debt at Exit Year, then solve IRR = (Exit Equity / Initial Sponsor Equity)^(1/n) − 1!',
  },
  {
    id: 'afm-c14-takeover-defences',
    paper: 'afm',
    chapterNumber: 14,
    chapterName: 'Ch 14 · Mergers, Acquisitions and Corporate Restructuring',
    concept: 'SEBI Takeover Code Triggers & Hostile Takeover Defences',
    reference: 'AFM Ch 14 · Takeover Defences & SAST',
    promptHint: 'Distinguish White Knight, Poison Pill, Crown Jewel Sale, and Pac-Man Defence.',
    definition:
      'Under SEBI (SAST) Regulations, acquiring ≥25% voting rights (or control, or >5% creeping in a year) triggers a mandatory 26% Open Offer. Defences against hostile bids include: Poison Pill (dilutive share rights for existing holders), White Knight (friendly counter-bidder like L&T vs Mindtree scenario context), Crown Jewels (selling prized division), Pac-Man (target bids for acquirer), and Staggered Board.',
    caseContext:
      'L&T’s hostile takeover of Mindtree and Adani’s open offer for NDTV tested Indian boardroom takeover defences and SEBI SAST pricing rules.',
    examTip:
      'SEBI Open Offer price must be at least the highest of negotiated price, 52-week volume-weighted price, and 60-trading-day VWAP!',
  },

  // =========================================================================
  // Ch 15 · Startup Finance (5 cards)
  // =========================================================================
  {
    id: 'afm-c15-startup',
    paper: 'afm',
    chapterNumber: 15,
    chapterName: 'Ch 15 · Startup Finance',
    concept: 'Bootstrapping, VC Valuation Method, Pitch Decks & SAFE / Term Sheets',
    reference: 'AFM Ch 15 · Startup Finance',
    promptHint: 'How does the Venture Capital method work backward from an expected exit valuation?',
    definition:
      'The VC Method estimates Exit Value (e.g., Year 5 EBITDA × Peer Multiple), discounts it by the VC’s target IRR (typically 30–50%) to find Post-Money Valuation today, and divides Investment by Post-Money Value to determine required equity %—adjusted for expected future dilution. Founders also weigh bootstrapping, angel rounds, and convertible notes/CCDs.',
    caseContext:
      'Startup governance and down-round pressures in Byju’s and quick-commerce scaling in Zomato–Blinkit showcase liquidation preferences, anti-dilution ratchets, and burn-rate discipline.',
    examTip:
      'Always check whether the question specifies Pre-Money vs Post-Money Valuation: Post-Money = Pre-Money + New Investment.',
    storylineId: 'byjus-crisis',
  },
  {
    id: 'afm-c15-first-chicago-berkus',
    paper: 'afm',
    chapterNumber: 15,
    chapterName: 'Ch 15 · Startup Finance',
    concept: 'Pre-Revenue Startup Valuation: Berkus, Scorecard & First Chicago Methods',
    reference: 'AFM Ch 15 · Startup Valuation Approaches',
    promptHint: 'How does the First Chicago Method blend DCF/Multiples with binary startup survival odds?',
    definition:
      'Traditional DCF fails when startups have zero/negative cash flows. Early-stage alternatives: (1) Berkus Method assigns capped dollar values across 5 pillars (Idea, Prototype, Quality Team, Strategic Relations, Rollout); (2) Scorecard scales regional median seed valuation by weighted team/market factors; (3) First Chicago Method builds 3 scenarios (Success/Base/Failure), values each via exit multiple/DCF, and takes probability-weighted PV.',
    caseContext:
      'Indian angel networks and Series A funds pair Scorecard benchmarks with First Chicago probability trees for deeptech and SaaS ventures.',
    examTip:
      'In First Chicago calculations, ALWAYS weight the Terminal Values by their scenario probabilities BEFORE or AFTER discounting consistently—both yield identical Expected Present Value!',
  },
  {
    id: 'afm-c15-unit-economics',
    paper: 'afm',
    chapterNumber: 15,
    chapterName: 'Ch 15 · Startup Finance',
    concept: 'Startup Unit Economics: CAC, LTV, Burn Rate, Runway & Bootstrapping',
    reference: 'AFM Ch 15 · Unit Economics & Cash Burn',
    promptHint: 'Why do SaaS and consumer investors insist on LTV : CAC ≥ 3x and Payback < 12 months?',
    definition:
      'Customer Acquisition Cost (CAC) = Sales & Marketing Spend / New Customers Acquired. Lifetime Value (LTV) = (ARPU × Gross Margin %) / Monthly Churn Rate. Healthy startups require LTV/CAC ≥ 3x and short CAC Payback. Net Monthly Burn = Cash Outflows − Cash Inflows; Cash Runway = Cash Balance / Net Monthly Burn. Bootstrapping (trade credit, customer advances, leasing) avoids early equity dilution.',
    caseContext:
      'Zerodha bootstrapped without VC capital via profitable unit economics, whereas Zomato shifted focus from subsidised GMV to contribution-margin-positive quick commerce.',
    examTip:
      'Never compute LTV on Gross Revenue without multiplying by Gross Margin %—and always remember Churn Rate = 1 / Average Customer Lifespan!',
    storylineId: 'zomato-blinkit',
  },
  {
    id: 'afm-c15-term-sheet-ratchets',
    paper: 'afm',
    chapterNumber: 15,
    chapterName: 'Ch 15 · Startup Finance',
    concept: 'Term Sheet Mechanics: Liquidation Preference & Anti-Dilution Ratchets',
    reference: 'AFM Ch 15 · Term Sheet Clauses',
    promptHint: 'How does "1x Participating Preferred" differ from "1x Non-Participating" in a moderate startup exit?',
    definition:
      'Non-Participating 1x Liquidation Preference lets investors take Max(1x Investment OR Equity % × Exit Proceeds). Participating Preferred lets investors take BOTH their 1x investment FIRST ("double-dip") AND their pro-rata share of remaining proceeds! Anti-dilution protects VCs in Down Rounds: Full Ratchet reprices all prior VC shares down to the new cheap price; Weighted Average adjusts gradually based on new shares issued.',
    caseContext:
      'Valuation markdowns at Byju’s and late-stage Indian unicorns triggered intense debates over liquidation-preference stacks and down-round dilution.',
    examTip:
      'Show the exact Crossover Exit Valuation where a Non-Participating Preferred investor switches from taking 1x cash to converting into common equity!',
    storylineId: 'byjus-crisis',
  },
  {
    id: 'afm-c15-funding-rounds',
    paper: 'afm',
    chapterNumber: 15,
    chapterName: 'Ch 15 · Startup Finance',
    concept: 'Startup Financing Lifecycle: Angel, iSAFE/CCDs, Series A–C & Dilution Math',
    reference: 'AFM Ch 15 · Financing Stages & Cap Table',
    promptHint: 'Why do Indian startups use CCPS or iSAFE Notes instead of straight foreign Convertible Notes?',
    definition:
      'Funding progression: Bootstrapping/Friends → Angel/Seed (iSAFE/CCPS) → Venture Capital Series A (product-market fit), Series B/C (scale) → Private Equity/Pre-IPO → IPO or Strategic Exit. In India, Compulsorily Convertible Preference Shares (CCPS) and RBI-compliant Convertible Notes (DPIIT-recognised startups, min ₹25 lakh tranche, convert within 10 years) delay messy early valuations. Retention Formula: Founder % after Series B = Current % × (1 − Series B Investor %).',
    caseContext:
      'Swiggy, Zomato, and Nykaa progressed from early angel/Sequoia seed rounds through multi-billion growth rounds to NSE/BSE mainboard listings.',
    examTip:
      'In multi-round VC retention math, multiply forward or work backward carefully: Required Current Ownership = Target Exit Ownership / (1 − Expected Future Dilution %)!',
  },
];
