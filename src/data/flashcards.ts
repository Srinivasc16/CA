import { AFM_FLASHCARDS } from './flashcardsAfm.ts';
import { AUDIT_FLASHCARDS } from './flashcardsAudit.ts';
import { FR_FLASHCARDS } from './flashcardsFr.ts';

export interface FlashcardItem {
  id: string;
  paper: string;
  chapterNumber: number;
  chapterName: string;
  concept: string;
  reference: string;
  promptHint: string;
  definition: string;
  caseContext: string;
  examTip: string;
  storylineId?: string;
}

export interface ChapterSummary {
  paper: string;
  chapterNumber: number;
  chapterName: string;
  cards: FlashcardItem[];
}

export const FLASHCARDS: FlashcardItem[] = [
  // =========================================================================
  // PAPER 1: FR — FINANCIAL REPORTING (Strictly Ind AS-Wise, 2–3 cards per Ind AS)
  // =========================================================================
  ...FR_FLASHCARDS,

  // =========================================================================
  // PAPER 2: AFM — ADVANCED FINANCIAL MANAGEMENT (All 15 Chapters, 5 cards each)
  // =========================================================================
  ...AFM_FLASHCARDS,

  // =========================================================================
  // PAPER 3: AUDIT — ADVANCED AUDITING & ETHICS (Strictly SA-Wise, 2–3 cards per SA)
  // =========================================================================
  ...AUDIT_FLASHCARDS,

  // =========================================================================
  // PAPER 4: DT — DIRECT TAX & INTERNATIONAL TAX (Income-tax Act, 2025 · All 20 Chapters)
  // =========================================================================
  {
    id: 'dt-c1-basic',
    paper: 'dt',
    chapterNumber: 1,
    chapterName: 'Ch 1 · Basic Concepts, Tax Year (s.3) & Special Regimes',
    concept: 'Tax Year (s.3), s.200 (22% Corporate) vs s.201 (15% Mfg) vs s.202 Default Regime',
    reference: 'Income-tax Act, 2025 · s.3, s.200, s.201, s.202',
    promptHint: 'How does the unified Tax Year replace PY/AY, and what are the special corporate regime rules under s.200?',
    definition:
      'Effective 1 April 2026, the Income-tax Act, 2025 replaces dual Previous/Assessment Years with a single "Tax Year" (s.3; FY 2025–26 remains governed by savings under the 1961 Act). Domestic companies opting irrevocably for s.200 [ex-115BAA] pay 22% (+10% flat surcharge + 4% HEC = 25.168%) with MAT s.206 exemption, provided specified deductions are foregone; new manufacturing sits in s.201 [ex-115BAB]. Individuals default to s.202 [ex-115BAC].',
    caseContext:
      'Most large listed Indian corporates (HDFC Bank, ITC, Infosys) adopted the 22% regime (now s.200), evaluating the 2026 25% pre-April 2026 MAT credit set-off rule.',
    examTip: 'Surcharge under s.200 is FLAT 10% regardless of income tier, and remember s.141 (employment) & s.148 (inter-corporate dividend) deductions stay allowed!',
  },
  {
    id: 'dt-c2-exempt',
    paper: 'dt',
    chapterNumber: 2,
    chapterName: 'Ch 2 · Exempt Incomes (Schedules II–VIII & SEZ)',
    concept: 'Schedule II Life Policy Cap, Schedule V SWF/Pension Exemption & SEZ Sunset',
    reference: 'Income-tax Act, 2025 · Schedules II & V · SEZ Chapter',
    promptHint: 'Where did old s.10 exemptions move in the 2025 Act, and when do high-premium life policies lose exemption?',
    definition:
      'All legacy s.10 exemptions now sit cleanly inside Schedules II–VIII of the Income-tax Act, 2025. Under Schedule II [ex-s.10(10D)], non-ULIP life insurance proceeds lose exemption if aggregate annual premium exceeds ₹5 lakh (₹2.5 lakh for ULIPs), becoming taxable under IFOS (except on death). Under Schedule V [ex-s.10(23FE)], notified Sovereign Wealth Funds & Pension Funds remain exempt on qualifying Indian infrastructure dividends, interest, and LTCG.',
    caseContext:
      'Global SWFs (ADIA, GIC, CPPIB) rely on Schedule V [ex-s.10(23FE)] to invest tax-efficiently in Indian toll roads, renewables, and InvITs.',
    examTip: 'For SEZ export deductions, export proceeds must be realised in convertible forex within 6 months (or RBI-extended timeline) with timely Form 56F certification.',
  },
  {
    id: 'dt-c3-pgbp',
    paper: 'dt',
    chapterNumber: 3,
    chapterName: 'Ch 3 · Profits & Gains of Business or Profession (PGBP & ICDS)',
    concept: 's.37 MSME 45-Day Rule, s.34 CSR Disallowance & s.35 TDS Disallowance',
    reference: 'Income-tax Act, 2025 · ss.26–37, s.58, s.63, ICDS',
    promptHint: 'Why is an unpaid Micro/Small enterprise invoice disallowed even if paid before the ITR due date?',
    definition:
      'Under s.37 [ex-s.43B(h)], sums payable to Micro or Small enterprises (registered under MSMED Act—excluding Medium enterprises and pure traders) beyond the s.15 MSMED credit limit (15 days, max 45 days if written agreement) are deductible ONLY in the Tax Year of ACTUAL payment—ITR due-date grace does NOT apply. CSR under s.135 is disallowed under s.34 [ex-s.37(1)], while s.36(4) [ex-40A(3)] bars cash payments > ₹10,000.',
    caseContext:
      'Tax audit (s.63, ex-44AB) clause checks across manufacturing and retail supply chains heavily scrutinise year-end MSME vendor ageing.',
    examTip: 'Under s.35 [ex-40(a)], disallowance for resident TDS default is 30% of expenditure; for non-resident default, it is 100%!',
  },
  {
    id: 'dt-c4-capgains',
    paper: 'dt',
    chapterNumber: 4,
    chapterName: 'Ch 4 · Capital Gains (Slump Sale s.77 & Corporate Restructuring)',
    concept: 's.77 Slump Sale (Rule 11UAE FMV), s.70 Tax-Neutral Transfers & s.78 SDV',
    reference: 'Income-tax Act, 2025 · s.67, s.70(1), s.72, s.77, s.78',
    promptHint: 'How is Full Value of Consideration computed in a Slump Sale under s.77?',
    definition:
      'Slump sale transfers an undertaking for a lump sum without itemised asset values. Under s.77 [ex-s.50B], Full Value of Consideration is the HIGHER of asset FMV (FMV1) or consideration FMV (FMV2) per Rule 11UAE, less "Net Worth" (tax WDV of depreciable assets + book value of other assets − liabilities, ignoring revaluation), without indexation. Section 70 [ex-s.47] lists tax-neutral amalgamation/demerger transfers; s.78 [ex-50C] enforces 110% SDV safe harbour.',
    caseContext:
      'Carve-outs that fail strict s.2(35) [ex-2(19AA)] demerger conditions default to s.77 Slump Sale capital-gains taxation.',
    examTip: 'If liabilities exceed assets in a slump sale, Net Worth (cost of acquisition) is taken as ZERO rather than inflating gain into a negative cost.',
  },
  {
    id: 'dt-c5-ifos',
    paper: 'dt',
    chapterNumber: 5,
    chapterName: 'Ch 5 · Income from Other Sources (s.92 & Deemed Dividend)',
    concept: 's.92(2)(m) Inadequate Consideration & s.2(40)(e)/(f) Deemed Dividend',
    reference: 'Income-tax Act, 2025 · s.2(40), s.92–94',
    promptHint: 'How are shareholder advances, below-FMV transfers, and share buybacks taxed under the 2025 Act?',
    definition:
      'Under s.92(2)(m) [ex-s.56(2)(x)], receiving immovable property (> 10% SDV gap & > ₹50,000) or unlisted shares (> ₹50,000 below FMV) taxes the shortfall under IFOS. Under s.2(40)(e) [ex-s.2(22)(e)], loans/advances by a closely held company to a ≥ 10% voting shareholder or ≥ 20%-interest concern are taxed as dividend up to accumulated profits. Share buyback payouts are taxed completely as Deemed Dividend under s.2(40)(f) with zero cost offset.',
    caseContext:
      'Closely held promoter group loans, pre-IPO family share transfers, and listed share buybacks trigger s.2(40)(e)/(f) and s.92 scrutiny.',
    examTip: 'When buyback proceeds are taxed as dividend under s.2(40)(f), the investor’s original share cost becomes a separate Capital Loss usable against future capital gains!',
  },
  {
    id: 'dt-c6-losses',
    paper: 'dt',
    chapterNumber: 6,
    chapterName: 'Ch 6 · Clubbing, Set-Off & Carry-Forward of Losses',
    concept: 's.116 Amalgamation/Demerger Losses & s.119 Closely Held IBC Rescue',
    reference: 'Income-tax Act, 2025 · s.116, s.119',
    promptHint: 'How do IBC resolution plans rescue accumulated business losses despite > 51% ownership change?',
    definition:
      'Under s.119 [ex-s.79], closely held companies forfeit brought-forward business losses if ≥ 51% voting shareholding changes since the year of loss—EXCEPT for NCLT-approved IBC resolution plans, DPIIT-eligible startups (first 10 years if all original loss-year shareholders remain), or strategic PSU divestments. Section 116 [ex-s.72A] allows loss carry-forward in qualifying industrial/banking amalgamations and demergers.',
    caseContext:
      'Crucial to bidder IRR in DHFL (Piramal) and stressed IBC turnarounds where unabsorbed losses shield post-resolution profits.',
    examTip: 'Remember: s.119 bars carry-forward of BUSINESS losses, NOT unabsorbed depreciation under s.33!',
    storylineId: 'dhfl-ibc',
  },
  {
    id: 'dt-c7-deductions',
    paper: 'dt',
    chapterNumber: 7,
    chapterName: 'Ch 7 · Deductions from Gross Total Income (ss.122–148)',
    concept: 's.141 New Employment Deduction & s.148 Inter-Corporate Dividend',
    reference: 'Income-tax Act, 2025 · ss.123–148 (s.141, s.148)',
    promptHint: 'How does s.148 prevent cascading dividend tax in holding-subsidiary structures?',
    definition:
      'Section 148 [ex-s.80M] lets a domestic company receiving dividends (from domestic/foreign companies or business trusts) deduct dividends distributed by it up to 1 month before ITR due date—eliminating multi-tier holding tax. Section 141 [ex-s.80JJAA] grants a 30% additional deduction for 3 years on emoluments of new employees (retained ≥ 240 days; 150 days for apparel/footwear/leather). Individual deductions (80C/D/G) span ss.123–133.',
    caseContext:
      'Holding-company groups (Tata Sons, Reliance, Bajaj) and labour-intensive IT/retail employers rely heavily on s.148 and s.141.',
    examTip: 's.141 [ex-80JJAA] and s.148 [ex-80M] remain the TWO corporate deductions STILL available even under the 22% s.200 corporate regime!',
  },
  {
    id: 'dt-c8-trusts',
    paper: 'dt',
    chapterNumber: 8,
    chapterName: 'Ch 8 · Registered NPOs, REITs/InvITs (s.223) & AIFs (s.224)',
    concept: 'Unified NPO Chapter (85% Application & Exit Tax) & REIT/AIF Pass-Through',
    reference: 'Income-tax Act, 2025 · ss.332–355 (NPOs) · s.223, s.224',
    promptHint: 'How did the 2025 Act unify charitable trusts, and how do Cat I/II AIFs & REITs pass through income?',
    definition:
      'The 2025 Act merges dual charitable regimes into a unified Registered NPO chapter (ss.332–355): ≥ 85% income application required, 30% tax on anonymous donations, and accreted-income exit tax on conversion/registration breach. Business Trusts/REITs (s.223, ex-115UA) and Category I/II AIFs (s.224, ex-115UB) get pass-through on non-business income (taxed directly in unitholders’ hands), while PGBP income is taxed at fund level.',
    caseContext:
      'Private Equity Category-II AIFs and infrastructure InvITs structure fund waterfalls around s.224/s.223 pass-through rules.',
    examTip: 'Non-business losses of a Category I/II AIF under s.224 pass through to unitholders ONLY if units were held for ≥ 12 months.',
  },
  {
    id: 'dt-c9-companies-mat',
    paper: 'dt',
    chapterNumber: 9,
    chapterName: 'Ch 9 · Assessment of Companies & 2026 MAT (s.206)',
    concept: 's.206 MAT (14% Final Tax), 25% Credit Cap & Ind AS Book Profit Adjustments',
    reference: 'Income-tax Act, 2025 · s.200, s.206 [ex-115JB]',
    promptHint: 'How did the 2026 framework reshape MAT under s.206 and legacy MAT credit utilisation?',
    definition:
      'Under the 2026 corporate tax update, MAT under s.206 [ex-s.115JB] for companies not under s.200/s.201 shifts to a 14% final tax on Book Profit (9% in IFSC) without generating fresh future credit. Brought-forward MAT credit accumulated up to 31 March 2026 may be set off by companies transitioning into the s.200 new regime up to 25% (1/4th) of normal tax liability. Ind AS transition reserve adjustments continue over 5 years.',
    caseContext:
      'Indian corporates holding pre-April 2026 MAT credit balances from SEZ/capex holidays re-model transition timing into s.200 under the 25% credit cap.',
    examTip: 'Verify both rates carefully: 14% final MAT under s.206 (Tax Year 2026–27 onwards) vs 15% under 1961 s.115JB for FY 2025–26!',
  },
  {
    id: 'dt-c10-tds-tcs',
    paper: 'dt',
    chapterNumber: 10,
    chapterName: 'Ch 10 · Tax Audit (s.63), Master TDS Table (s.393) & TCS (s.394)',
    concept: 's.393(1) Resident Table, s.393(2) Non-Resident TDS & s.394 TCS Overlap',
    reference: 'Income-tax Act, 2025 · s.63, s.392, s.393(1)–(3), s.394',
    promptHint: 'How does Master Table s.393 replace 65+ old TDS sections, and what governs > ₹50L goods overlap?',
    definition:
      'The 2025 Act merges 65+ scattered TDS sections into one Master Table: s.392 covers Salary; s.393(1) covers Residents (contractors, professional fees, commission, rent, goods > ₹50L at 0.1% [ex-194Q], business perquisites at 10% [ex-194R]); s.393(2) covers Non-Residents (withholding on any sum chargeable to tax [ex-s.195]); s.393(3) covers Any Person. Buyer TDS under s.393(1) overrides seller TCS under s.394 [ex-206C].',
    caseContext:
      'Vodafone–Hutchison turned on non-resident withholding obligations (now s.393(2)) on an offshore share transfer deriving value from Indian telecom assets.',
    examTip: 'GST exclusion rule remains intact: TDS under s.393(1) is deducted excluding GST if shown separately on invoice, whereas TCS under s.394 applies inclusive of GST.',
    storylineId: 'vodafone-tax',
  },
  {
    id: 'dt-c11-assessments',
    paper: 'dt',
    chapterNumber: 11,
    chapterName: 'Ch 11 · Returns (s.263), Faceless Assessment (s.273) & Reassessment',
    concept: 's.281 Pre-Reopening Show-Cause, s.280 Notice & s.273 Faceless Natural Justice',
    reference: 'Income-tax Act, 2025 · s.263, s.273, ss.279–286',
    promptHint: 'What safeguards must the AO follow under s.281 before issuing a s.280 reassessment notice?',
    definition:
      'Before reopening an assessment under s.280 [ex-s.148], the AO must serve a pre-notice show-cause under s.281 [ex-s.148A], evaluate assessee objections via a speaking order, and secure specified-authority sanction under s.284 [ex-s.151]. Faceless assessments under s.273 [ex-s.144B] risk quashing if Draft Assessment Orders or requested Video Conferencing personal hearings are denied. Return filing sits in s.263 [ex-s.139].',
    caseContext:
      'Reopening notices resting purely on borrowed third-party wing reports or short-seller headlines face strict s.281 [ex-148A] natural-justice challenges.',
    examTip: 'Appellate hierarchy stays intact: AO → CIT(A)/NFAC (30 days) → ITAT (60 days, final fact-finder) → High Court (substantial question of law, 120 days) → Supreme Court.',
  },
  {
    id: 'dt-c12-penalties',
    paper: 'dt',
    chapterNumber: 12,
    chapterName: 'Ch 12 · Penalties, Immunity (s.440) & Prosecution',
    concept: 's.439 Under-Reporting (50%) vs Misreporting (200%) & s.440(2) Immunity',
    reference: 'Income-tax Act, 2025 · s.428(c), s.439, s.440(2)',
    promptHint: 'How can an assessee avoid 50% penalty under s.439 using s.440(2) immunity?',
    definition:
      'Section 439 [ex-s.270A] imposes 50% tax penalty for under-reporting of income, escalating to 200% for misreporting (misrepresentation/suppression, false entries, unrecorded receipts). Under s.440(2) [ex-s.270AA], an assessee may apply within 1 month for full penalty & prosecution immunity by paying assessed tax + interest within the demand notice window and waiving appeal (strictly unavailable for 200% misreporting).',
    caseContext:
      'Corporate groups frequently evaluate s.440(2) immunity vs ITAT litigation when disallowances turn on debatable valuation or documentation gaps.',
    examTip: 'Full bona fide disclosure with a legally debatable claim is NOT under-reporting under s.439; late tax audit penalty sits at s.428(c).',
  },
  {
    id: 'dt-c13-dispute',
    paper: 'dt',
    chapterNumber: 13,
    chapterName: 'Ch 13 · Dispute Resolution Panel (s.275), BAR & Black Money Act',
    concept: 'DRP (s.275), Board for Advance Rulings & Undisclosed Foreign Assets',
    reference: 'Income-tax Act, 2025 · s.275 · BAR · BMA 2015',
    promptHint: 'Why do foreign companies and TP taxpayers prefer the DRP (s.275) over first appeal?',
    definition:
      'Eligible assessees (foreign companies or TP variation cases) receive a Draft Order under s.275 [ex-s.144C] and may object to the 3-CIT Dispute Resolution Panel within 30 days—obtaining binding directions within 9 months while pausing demand enforcement until final order. Board for Advance Rulings (BAR) orders are appealable to High Court. Black Money Act taxes undisclosed foreign income/assets at 30% + 90% penalty.',
    caseContext:
      'MNCs facing large Transfer Pricing adjustments (captive R&D / brand royalty) routinely choose s.275 DRP for fast ITAT access.',
    examTip: 'Under Black Money Act valuation (Rule 3), undisclosed foreign immovable property or unlisted shares are valued at the HIGHER of cost or current FMV!',
  },
  {
    id: 'dt-c14-gaar',
    paper: 'dt',
    chapterNumber: 14,
    chapterName: 'Ch 14 · Tax Planning, Tax Avoidance & GAAR (ss.178–184)',
    concept: 'Chapter XI GAAR Impermissible Avoidance Arrangement & ₹3 Cr Threshold',
    reference: 'Income-tax Act, 2025 · Chapter XI (ss.178–184)',
    promptHint: 'What are the two mandatory limbs (Main Purpose + Tainted Element) to invoke GAAR under s.178?',
    definition:
      'GAAR under Chapter XI (ss.178–184) [ex-Chapter X-A ss.95–102] applies only where aggregate tax benefit exceeds ₹3 crore in a Tax Year. An arrangement is an Impermissible Avoidance Arrangement (IAA) if: (1) its MAIN purpose is obtaining a tax benefit, AND (2) it contains at least one tainted element: non-arm’s-length terms, misuse/abuse of the Act, lack of commercial substance (round-tripping), or non-bona-fide business execution. Approving Panel sanction is mandatory.',
    caseContext:
      'Scrutinised in bonus-stripping, post-2017 offshore treaty-shopping structures, and circular intra-group financing.',
    examTip: 'Remember: FIIs not claiming DTAA relief and pre-1 April 2017 investments remain grandfathered from GAAR!',
  },
  {
    id: 'dt-c15-nr',
    paper: 'dt',
    chapterNumber: 15,
    chapterName: 'Ch 15 · Non-Resident Taxation, POEM & Indirect Transfers',
    concept: 's.6(3) POEM Residency, s.9 Business Connection / SEP & Indirect Transfer',
    reference: 'Income-tax Act, 2025 · s.6(3), s.6(7), s.9, s.207',
    promptHint: 'When does a foreign holding company become Indian resident via POEM, or trigger s.9 indirect transfer tax?',
    definition:
      'A foreign company is resident in India if its Place of Effective Management (POEM, s.6(3)) is in India (turnover > ₹50 Cr & failing Active Business Outside India test). Stateless Indian citizens with > ₹15L Indian income are Deemed Residents under s.6(7). Offshore share transfers trigger Indian tax under s.9 if substantial value (≥ ₹10 Cr AND > 50% total assets) derives from India (exempting ≤ 5% small investors). s.207 [ex-115A] fixes NR dividend/royalty/FTS rates.',
    caseContext:
      'Vodafone–Hutchison shaped the s.9 indirect-transfer framework, while global PE funds isolate board governance offshore to avoid Indian POEM.',
    examTip: 'If a non-resident earns ONLY s.207 [ex-115A] dividend/interest/royalty/FTS and TDS has been deducted at ≥ s.207 rates, Indian ITR filing is exempt (unless lower DTAA rate claimed!).',
    storylineId: 'vodafone-tax',
  },
  {
    id: 'dt-c16-dtaa',
    paper: 'dt',
    chapterNumber: 16,
    chapterName: 'Ch 16 · Double Taxation Relief (DTAA s.159 & FTC)',
    concept: 's.159 Treaty Override, Permanent Establishment & Foreign Tax Credit',
    reference: 'Income-tax Act, 2025 · s.159 [ex-s.90] · FTC Rules',
    promptHint: 'How do Fixed Place, Agency, and Service PEs trigger host-country business profits tax?',
    definition:
      'Under s.159 [ex-s.90(2)], the Income-tax Act, 2025 or DTAA applies—whichever is MORE beneficial to the taxpayer (requiring valid TRC + Form 10F). Business profits are taxable in India ONLY if attributable to a Permanent Establishment (Fixed Place, Dependent Agent habitually concluding contracts, or Service PE exceeding threshold days). Foreign Tax Credit is capped per country/source at the lower of foreign tax paid or Indian tax payable.',
    caseContext:
      'Foreign consulting firms, SaaS providers, and engineering contractors tightly track employee travel days in India to prevent Service PE creation.',
    examTip: 'Form 67 for Foreign Tax Credit must be filed within the relevant Tax Year / return deadline alongside a valid return under s.263.',
  },
  {
    id: 'dt-c17-tp',
    paper: 'dt',
    chapterNumber: 17,
    chapterName: 'Ch 17 · Transfer Pricing (ss.161–177)',
    concept: 'Arm’s Length Price (6 Methods), s.170 Secondary Adj & s.177 EBITDA Cap',
    reference: 'Income-tax Act, 2025 · ss.161–173, s.170, s.177',
    promptHint: 'What triggers a Secondary Adjustment under s.170, and how does s.177 cap AE interest?',
    definition:
      'International and specified domestic transactions with Associated Enterprises must satisfy Arm’s Length Price (CUP, RPM, CPM, PSM, TNMM, or Other Method; 3% tolerance band, 1% wholesale). Primary TP adjustment > ₹1 crore triggers Secondary Adjustment under s.170 [ex-s.92CE] (repatriate excess cash within 90 days else deemed loan interest, or pay 18%+12% additional tax). s.177 [ex-s.94B] disallows AE interest > ₹1 Cr exceeding 30% of EBITDA.',
    caseContext:
      'Indian IT/R&D captives and PE-backed leveraged subsidiaries use Advance Pricing Agreements (ss.168–169, 5 forward + 4 rollback years) to eliminate TP disputes.',
    examTip: 'Check AE triggers cleanly: ≥ 26% voting power, loan ≥ 51% total assets, guarantee ≥ 10% total borrowings, or appointing > 50% directors.',
  },
  {
    id: 'dt-c18-models',
    paper: 'dt',
    chapterNumber: 18,
    chapterName: 'Ch 18 · Overview of Model Tax Conventions (OECD vs UN)',
    concept: 'Residence vs Source Bias, Royalty/FTS Articles & Force of Attraction',
    reference: 'OECD Model · UN Model · Art. 5, 7, 12, 12A',
    promptHint: 'How does the UN Model protect developing source countries compared to the OECD Model?',
    definition:
      'The OECD Model favours Capital-Exporting (Residence) countries: zero source tax on Royalties (Art. 12), no dedicated FTS article, no Service PE in main text, and narrower attribution. The UN Model favours Source countries: includes Service PE (183 days), Construction PE at 6 months (vs 12 in OECD), shared source taxing rights on Royalties & Technical Services (Art. 12A), and limited Force of Attraction under Art. 7.',
    caseContext:
      'Explains why India’s DTAAs with emerging economies follow the UN Model while EU/US treaties negotiate compromises like the "make available" FTS test.',
    examTip: 'Remember Art. 12A (Fees for Technical Services) was added to the UN Model in 2017—taxable in source state on gross basis without requiring a PE!',
  },
  {
    id: 'dt-c19-interpretation',
    paper: 'dt',
    chapterNumber: 19,
    chapterName: 'Ch 19 · Application and Interpretation of Tax Treaties',
    concept: 'Vienna Convention (VCLT), Static vs Ambulatory & Domestic Override',
    reference: 'VCLT Art. 31–33 · Treaty Art. 3(2) · s.159',
    promptHint: 'Can unilateral domestic-law amendments override an existing DTAA?',
    definition:
      'Tax treaties are interpreted in good faith in accordance with ordinary meaning in light of object and purpose (VCLT Art. 31). Undefined treaty terms take domestic law meaning (Art. 3(2) — ambulatory vs static debate). In India (Azadi Bachao / Engineering Analysis), unilateral domestic amendments CANNOT expand treaty scope unless the treaty itself is amended via bilateral protocol or MLI.',
    caseContext:
      'Supreme Court in Engineering Analysis relied on OECD Commentary & VCLT principles to hold that payments for shrink-wrapped/SaaS software without copyright transfer are NOT "royalty" under DTAAs.',
    examTip: 'Cite VCLT Art. 27 (a party may not invoke internal law as justification for failure to perform a treaty) alongside s.159 [ex-s.90(2)].',
  },
  {
    id: 'dt-c20-beps',
    paper: 'dt',
    chapterNumber: 20,
    chapterName: 'Ch 20 · Fundamentals of BEPS & Pillar Two',
    concept: 'MLI Principal Purpose Test (PPT), BEPS Actions & Pillar Two 15% GloBE',
    reference: 'OECD BEPS Actions 1–15 · MLI Art. 7 · GloBE',
    promptHint: 'How does the MLI Principal Purpose Test deny treaty benefits without renegotiating bilateral treaties?',
    definition:
      'The Multilateral Instrument (MLI) simultaneously modifies Covered Tax Agreements to insert anti-abuse rules: notably the Principal Purpose Test (PPT), which denies treaty relief if obtaining it was "one of the principal purposes" (unless aligned with treaty object), plus anti-PE fragmentation rules. Pillar Two (GloBE) enforces a 15% global minimum effective tax rate on MNEs with ≥ €750M revenue via IIR and UTPR.',
    caseContext:
      'Prevents treaty-shopping via pure conduit shell companies in Mauritius, Singapore, or Netherlands lacking local personnel and decision-making.',
    examTip: 'Contrast Chapter XI GAAR s.178 ("THE main purpose" + tainted element + ₹3 Cr limit) with MLI PPT ("ONE OF the principal purposes", no monetary threshold).',
  },

  // =========================================================================
  // PAPER 5: IDT — INDIRECT TAX LAWS: GST & CUSTOMS (All 18 Official Chapters)
  // =========================================================================
  {
    id: 'idt-c1-supply',
    paper: 'idt',
    chapterNumber: 1,
    chapterName: 'Ch 1 · Supply under GST (s.7, Schedules I, II, III)',
    concept: 'Schedule I Deemed Supply, Composite vs Mixed Supply & Schedule III',
    reference: 'CGST Act · s.7, s.8, Schedules I–III',
    promptHint: 'When does a free transfer between head office and branch attract GST?',
    definition:
      'Supply requires consideration in the course/furtherance of business—EXCEPT Schedule I (permanent transfer of business assets on which ITC availed, supplies between related/distinct persons even without consideration, principal-agent, import of business services from related offshore person). Composite supply (naturally bundled) takes the Principal Supply’s rate; Mixed supply takes the HIGHEST rate among components.',
    caseContext:
      'Employee gifts > ₹50,000/yr, inter-state branch IT support, and actionable claims (online gaming/casinos at 28% full face value) rely on s.7 and Schedules I–III.',
    examTip: 'High-sea sales, merchanting trade (goods never entering India), and bonded-warehouse sales before home clearance sit in Schedule III (neither supply of goods nor services).',
  },
  {
    id: 'idt-c2-charge-rcm',
    paper: 'idt',
    chapterNumber: 2,
    chapterName: 'Ch 2 · Charge of GST & Composition Levy (s.9, s.10, RCM)',
    concept: 'Reverse Charge Mechanism (s.9(3)/9(5)) & ECO Liability',
    reference: 'CGST Act · s.9(3), s.9(5), s.10',
    promptHint: 'When must the recipient or e-commerce operator pay GST directly in cash?',
    definition:
      'Under s.9(3) RCM, the registered recipient pays GST (in CASH via Electronic Cash Ledger—ITC cannot pay RCM output tax!) on notified supplies such as GTA (where GTA hasn’t opted for FCM), legal services from advocates, sponsorship, director sitting fees (non-employee), and import of services. Under s.9(5), ECOs like Uber/Zomato pay GST on passenger transport, accommodation (unregistered hotel), and restaurant services.',
    caseContext:
      'Quick-commerce and food-delivery aggregators (Zomato) act as deemed supplier under s.9(5) for restaurant food orders while charging FCM commission to partner restaurants.',
    examTip: 'Remember: Composition scheme (s.10) covers intra-state goods (≤ ₹1.5 Cr/₹75L) and small service providers (s.10(2A) ≤ ₹50L at 6%), with zero ITC and no inter-state outward supply.',
    storylineId: 'zomato-blinkit',
  },
  {
    id: 'idt-c3-pos',
    paper: 'idt',
    chapterNumber: 3,
    chapterName: 'Ch 3 · Place of Supply (IGST s.10–14)',
    concept: 'Intermediary PoS (s.13(8)(b)), Immovable Property & OIDAR Services',
    reference: 'IGST Act · s.10, s.12, s.13, s.14',
    promptHint: 'Why do Indian facilitation agents of foreign companies fail the Export of Services test?',
    definition:
      'Export of Services (zero-rated) requires Place of Supply outside India. While general cross-border B2B services follow recipient location (s.13(2)), an "intermediary" arranging/facilitating a main supply (without supplying on own account) has Place of Supply at the SUPPLIER’s location in India under s.13(8)(b)—attracting 18% CGST+SGST/IGST! OIDAR services to unregistered Indian consumers trigger mandatory foreign-supplier registration (s.14).',
    caseContext:
      'Global cloud/AI SaaS platforms supplying Indian retail consumers register under OIDAR simplified regime, while Indian sourcing arms litigate intermediary classification.',
    examTip: 'If a service is delivered on one’s "own account" (principal-to-principal consulting/software development), s.13(8)(b) intermediary rule does NOT apply.',
  },
  {
    id: 'idt-c4-exemptions',
    paper: 'idt',
    chapterNumber: 4,
    chapterName: 'Ch 4 · Exemptions from GST (Notification 12/2017)',
    concept: 'Going-Concern Business Transfer, Healthcare, Education & Pure Agent',
    reference: 'Notif. 12/2017-CT(R) · Entry 2 & Sector Exemptions',
    promptHint: 'Contrast GST impact on transferring a hotel division as a going concern vs selling hotel buildings.',
    definition:
      'Entry 2 of Notification 12/2017 unconditionally exempts services by way of transfer of a going concern as a whole or independent part thereof. Healthcare clinical services, core school/college education, pure labour/agricultural activities, and specified RBI/government services are exempt—requiring proportionate ITC reversal under Rule 42/43.',
    caseContext:
      'Strategic demergers such as ITC Hotels or Tata Motors’ business transfers stay GST-exempt as going concerns while unutilised ITC transfers via Form ITC-02.',
    examTip: 'Remember: Interest on loans/deposits is exempt (except credit-card interest), whereas penal charges/late-payment interest on taxable supply form part of s.15(2)(d) value!',
    storylineId: 'itc-hotels',
  },
  {
    id: 'idt-c5-tos',
    paper: 'idt',
    chapterNumber: 5,
    chapterName: 'Ch 5 · Time of Supply (s.12, s.13, s.14)',
    concept: 'Goods vs Services Advance Rule, RCM Time of Supply & Rate Change (s.14)',
    reference: 'CGST Act · s.12, s.13, s.14',
    promptHint: 'Are advances received for goods taxable immediately on receipt?',
    definition:
      'Under Notification 66/2017, normal-charge suppliers of GOODS pay GST at invoice date (or due date u/s 31)—advances for goods are NOT taxed on receipt (unlike SERVICES where earliest of invoice/payment triggers s.13 tax!). Under RCM: goods = earliest of receipt, payment, or 31st day from invoice; services = earliest of payment or 61st day from invoice. s.14 governs rate changes using "2 out of 3" events (supply, invoice, payment).',
    caseContext:
      'Manufacturing EPC contractors and SaaS firms carefully separate goods advances from composite/service advances during statutory GST audits.',
    examTip: 'For RCM of services from an offshore Associated Enterprise, Time of Supply is earlier of entry in books of account or date of payment!',
  },
  {
    id: 'idt-c6-vos',
    paper: 'idt',
    chapterNumber: 6,
    chapterName: 'Ch 6 · Value of Supply (s.15 & Rules 27–35)',
    concept: 's.15(2)/(3) Discounts, Pure Agent (Rule 33) & Related-Party Rule 28',
    reference: 'CGST Act s.15 · Rules 28, 30, 32, 33',
    promptHint: 'When can post-supply discounts reduce taxable value, and how are corporate guarantees valued?',
    definition:
      'Post-supply discounts reduce s.15 value ONLY if pre-agreed before/at supply, linked to specific invoices, and proportionate ITC is reversed by the recipient. Rule 33 excludes "Pure Agent" out-of-pocket reimbursements. For related parties/distinct persons (Rule 28), value follows OMV (invoice value accepted if full ITC eligible); corporate guarantees to related entities are valued at 1% p.a. of guaranteed amount (subject to full-ITC caveats).',
    caseContext:
      'Holding-company guarantees for subsidiaries (Vedanta, IL&FS) and multi-branch cross-charges (HDFC Bank) rely directly on Rule 28 provisos.',
    examTip: 'Non-government subsidies directly linked to price ARE included in taxable value under s.15(2)(e); Central/State Government subsidies are EXCLUDED.',
    storylineId: 'vedanta-demerger',
  },
  {
    id: 'idt-c7-itc',
    paper: 'idt',
    chapterNumber: 7,
    chapterName: 'Ch 7 · Input Tax Credit (s.16–21, ISD & Rules 36–45)',
    concept: 's.16(2)(aa) GSTR-2B Match, s.17(5) Blocked Credit, Rule 42/43 & Mandatory ISD',
    reference: 'CGST Act · s.16, s.17(5), s.20, Rule 37A, 42',
    promptHint: 'When does ISD become mandatory, and what happens if your supplier defaults on GSTR-3B?',
    definition:
      'ITC requires invoice, receipt, GSTR-2B reflection (s.16(2)(aa)), vendor payment within 180 days (Rule 37), and supplier filing GSTR-3B by 30 Sep (else reverse by 30 Nov via Rule 37A). s.17(5) blocks motor vehicles (≤13 seats), food/catering, works contract/immovable property construction (subject to Safari Retreats "plant or machinery" functionality interpretation / retro amendments), and CSR. Mandatory ISD (s.20) distributes third-party common input services across state GSTINs.',
    caseContext:
      'Pan-India mergers (Reliance–Disney, HDFC Bank) align HQ audit/media vendor contracts under mandatory ISD while defending capex credits.',
    examTip: 'Rule 86B restricts paying > 99% output tax via Electronic Credit Ledger if monthly taxable supplies > ₹50 lakh (subject to ≥ ₹1L income tax / export refund exceptions).',
  },
  {
    id: 'idt-c8-registration',
    paper: 'idt',
    chapterNumber: 8,
    chapterName: 'Ch 8 · Registration (s.22–30)',
    concept: 'Aggregate Turnover Thresholds, Compulsory Registration (s.24) & Revocation',
    reference: 'CGST Act · s.22, s.23, s.24, s.25',
    promptHint: 'When does a business with ₹5 lakh turnover STILL need mandatory GST registration?',
    definition:
      'Threshold is ₹20L (₹40L exclusive intra-state goods in most states; ₹10L for 4 special category states). Section 24 mandates registration regardless of turnover for inter-state taxable goods suppliers, casual taxable persons, RCM payers, non-resident taxable persons, ISDs, and suppliers selling through ECOs (except service providers ≤ ₹20L/10L and notified intra-state micro-goods sellers under conditions).',
    caseContext:
      'Multi-state warehousing for Zomato–Blinkit dark stores requires separate state GSTINs as "distinct persons" under s.25(4).',
    examTip: 'Aggregate Turnover INCLUDES exempt supplies, exports, and inter-state branch stock transfers, but EXCLUDES inward RCM supplies and GST taxes.',
  },
  {
    id: 'idt-c9-invoice-eway',
    paper: 'idt',
    chapterNumber: 9,
    chapterName: 'Ch 9 · Tax Invoice, Credit/Debit Notes & E-Way Bill',
    concept: 'E-Invoicing (IRN), Credit Note (s.34) Time Limit & E-Way Bill Rules',
    reference: 'CGST Act · s.31, s.34 · Rule 48(4), Rule 138',
    promptHint: 'What is the last date to issue a GST Credit Note for FY 2025-26, and when is E-Way Bill required?',
    definition:
      'E-invoicing (IRP/IRN) applies to notified B2B/export taxpayers (turnover > ₹5 Cr)—invoices without IRN are invalid for recipient ITC. Credit Notes under s.34 (for sales return, deficiency, post-supply discount) must be declared in returns by 30 November following the FY (or annual return date, earlier). E-Way Bill is mandatory for goods consignment movement > ₹50,000 (including exempt/job-work movements in specified cases).',
    caseContext:
      'High-volume FMCG and electronics supply chains automate ERP-to-IRP IRN generation and Part-B vehicle updates to prevent s.129 transit detentions.',
    examTip: 'Debit Notes are linked to the year of ISSUE for s.16(4) ITC time limit—NOT the date of the original invoice!',
  },
  {
    id: 'idt-c10-payment-returns',
    paper: 'idt',
    chapterNumber: 10,
    chapterName: 'Ch 10 · Accounts, Payment of Tax & Returns',
    concept: 'ITC Utilisation Cross-Order (s.49A/B & Rule 88A), PMT-09 & Interest (s.50)',
    reference: 'CGST Act · s.49, s.49A, s.50 · Rule 88A',
    promptHint: 'In what exact order MUST IGST credit be exhausted before touching CGST or SGST ITC?',
    definition:
      'IGST ITC MUST first be fully exhausted against IGST output, and remaining IGST ITC may be set off against CGST and/or SGST in ANY order/proportion BEFORE using CGST or SGST ITC! CGST cannot pay SGST (and vice-versa). Under s.50, 18% p.a. interest applies ONLY on the net CASH portion paid late (gross tax if return not filed or wrong ITC utilised—24%/18% per Rule 88B).',
    caseContext:
      'Large multi-state treasury teams optimise IGST cross-utilisation across CGST/SGST ledgers and shift cash balances across heads using Form PMT-09.',
    examTip: 'Remember Rule 88B: if wrongly availed ITC is merely lying unutilised in the Electronic Credit Ledger, ZERO interest applies on reversal!',
  },
  {
    id: 'idt-c11-refunds',
    paper: 'idt',
    chapterNumber: 11,
    chapterName: 'Ch 11 · Import, Export under GST & Refunds (s.54)',
    concept: 'Zero-Rated Supply (LUT vs IGST Refund) & Inverted Duty Structure Formula',
    reference: 'IGST s.16 · CGST s.54 · Rule 89(4), 89(5)',
    promptHint: 'Why does Inverted Duty refund exclude Input Services and Capital Goods?',
    definition:
      'Exporters/SEZ suppliers choose between exporting under Bond/LUT (claiming unutilised ITC refund under Rule 89(4)) OR paying IGST on select notified supplies for automated refund. Inverted Duty Structure refund under Rule 89(5) applies ONLY where input tax rate exceeds output rate (not nil/exempt outputs) and covers Net ITC of INPUTS only—adjusted proportionally by marginal output tax payable.',
    caseContext:
      'Textiles, footwear, and EV component makers frequently claim Rule 89(5) refunds while IT/consulting exporters rely on LUT zero-rated refunds.',
    examTip: 'Time limit to file refund in Form RFD-01 is 2 years from the "Relevant Date" (export ship-departure date, BRC/FIRC date for services, or tax payment date).',
  },
  {
    id: 'idt-c12-jobwork-audit',
    paper: 'idt',
    chapterNumber: 12,
    chapterName: 'Ch 12 · Job Work (s.143), Assessment & Audit (s.65–66)',
    concept: '1-Year / 3-Year Job Work Return Limits & Special Audit (s.66)',
    reference: 'CGST Act · s.59–66, s.143',
    promptHint: 'What happens if inputs sent to a job worker aren’t returned within 1 year?',
    definition:
      'Under s.143, a principal sending inputs (1 year; extendable +1 yr by Commissioner) or capital goods (3 years; extendable +2 yrs) under Form ITC-04 retains ITC even on direct dispatch from vendor to job worker. If unreturned in time (excluding moulds/dies/jigs/tools), it is deemed a taxable supply on the original dispatch date, triggering GST + 18% interest. s.65 is departmental audit; s.66 directs special audit by a CA/CMA.',
    caseContext:
      'Automotive (Tata Motors), apparel, and pharma contract manufacturing networks track ITC-04 ageing vigilantly.',
    examTip: 'Moulds, dies, jigs, fixtures, and tools sent to a job worker are EXEMPT from the 1-year/3-year return deadline!',
  },
  {
    id: 'idt-c13-demand',
    paper: 'idt',
    chapterNumber: 13,
    chapterName: 'Ch 13 · Inspection, Search, Seizure, Demand & Recovery (s.73–74A)',
    concept: 's.73 vs s.74 vs Unified s.74A Demand Timelines & Pre-SCN Relief',
    reference: 'CGST Act · s.67, s.73, s.74, s.74A',
    promptHint: 'How do time limits and penalty slabs change between bona fide non-fraud vs fraud demands?',
    definition:
      'For periods up to FY 2023-24: s.73 (non-fraud) allows order within 3 years from annual return due date (0% penalty if paid before SCN/30 days; else 10%/₹10k); s.74 (fraud/suppression) allows 5 years (15% penalty before SCN, 25% within 30 days of SCN, 50% within 30 days of order, else 100%). From FY 2024-25 onwards, unified s.74A sets a common 42-month SCN / 12-month order window (penalty slabs stay 10% non-fraud vs 100% fraud, 15/25/50% reductions).',
    caseContext:
      'Sector-wide GST show-cause notices on corporate guarantees, online gaming, and insurance co-insurer ITC turn on whether s.74 fraud invocation is legally sustainable.',
    examTip: 'Mention s.74A (inserted via Finance (No. 2) Act 2024) for unified FY 2024-25+ demands alongside classic s.73/74 distinctions.',
  },
  {
    id: 'idt-c14-appeals',
    paper: 'idt',
    chapterNumber: 14,
    chapterName: 'Ch 14 · Liability to Pay, Offences, Penalties & Appeals (GSTAT)',
    concept: 'Pre-Deposit Caps (10% / +10% GSTAT), s.129 Transit Detention & Prosecution',
    reference: 'CGST Act · s.107, s.112, s.122, s.129, s.132',
    promptHint: 'What pre-deposit unlocks an automatic stay at First Appellate Authority vs GSTAT?',
    definition:
      'Appeal to First Appellate Authority (s.107, within 3 months + 1 month condonable) requires 100% admitted tax + 10% of disputed tax (max ₹20 Cr CGST / ₹40 Cr IGST). Further appeal to GSTAT (s.112) requires an ADDITIONAL 10% of disputed tax (max ₹20 Cr CGST / ₹40 Cr IGST). Section 132 makes tax evasion > ₹5 crore cognisable and non-bailable.',
    caseContext:
      'Large corporate disputes over intermediary PoS or ITC blocks use the GSTAT pre-deposit cap to halt coercive recovery under s.79.',
    examTip: 'Under s.129 transit detention, penalty for taxable goods is 200% of tax (owner comes forward) or higher of 50% of value / 200% of tax (owner doesn’t come forward).',
  },
  {
    id: 'idt-c15-customs-levy',
    paper: 'idt',
    chapterNumber: 15,
    chapterName: 'Ch 15 · Customs: Levy, Exemptions & Classification (CTA 1975)',
    concept: 'Section 15 Rate Date, General Rules of Interpretation (GIR) & SWS/IGST',
    reference: 'Customs Act s.12, s.15 · CTA 1975 Rules 1–6',
    promptHint: 'Which date fixes the customs duty rate when a Bill of Entry is filed BEFORE ship arrival?',
    definition:
      'Under s.15, duty rate for home consumption is the LATER of Bill of Entry presentation date or Entry Inwards date of the vessel (for warehouse clearance, date of ex-bond Bill of Entry!). Classification follows 6 General Rules of Interpretation (Rule 1 titles/section notes → Rule 2 incomplete/mixtures → Rule 3 specific over general / essential character / last numerical). Assessable value adds BCD + SWS (10% of BCD) before computing 18% IGST.',
    caseContext:
      'EV battery/chip imports (Tata Motors) and consumer electronics test GIR Rule 3(b) essential character vs CKD/SKD kits under Rule 2(a).',
    examTip: 'Remember: Social Welfare Surcharge (SWS @ 10%) is computed ONLY on Basic Customs Duty (BCD)—NOT on IGST, Anti-Dumping, or Safeguard Duty.',
  },
  {
    id: 'idt-c16-customs-val',
    paper: 'idt',
    chapterNumber: 16,
    chapterName: 'Ch 16 · Customs Valuation Rules 2007',
    concept: 'Rule 10 Additions (Royalties, Assists, Freight 20% / Insurance 1.125%)',
    reference: 'Customs Valuation (Import) Rules 2007 · Rules 3–10',
    promptHint: 'When are foreign royalties or buyer-supplied free tools added to CIF import value?',
    definition:
      'Import duty applies on Transaction Value (Rule 3) plus Rule 10(1) adjustments (commissions EXCEPT buying commission, buyer-supplied free "assists" like foreign engineering/tools, and royalties paid as a condition of sale) and Rule 10(2) CIF costs (actual transport—capped at 20% of FOB for air freight!—actual insurance or 1.125% of FOB if unknown). Exchange rate is CBIC notified rate on Bill of Entry filing date.',
    caseContext:
      'Global auto and tech manufacturers importing branded kits pay customs duty on brand/tech royalties if linked to imported hardware under Rule 10(1)(c).',
    examTip: 'Watch the two classic traps: (1) Air freight CANNOT exceed 20% of FOB (after Rule 10(1) adjustments); (2) Buying commission is NEVER added; (3) Indian unloading/stevedoring charges are NOT added!',
  },
  {
    id: 'idt-c17-customs-proc',
    paper: 'idt',
    chapterNumber: 17,
    chapterName: 'Ch 17 · Importation, Exportation, Warehousing & Baggage',
    concept: 'MOOWR s.65 Bonded Manufacturing, Warehousing Period & Baggage Rules',
    reference: 'Customs Act · s.46–68, s.74–75 · Baggage Rules 2016',
    promptHint: 'How does s.65 MOOWR defer customs duty & IGST for domestic/export manufacturers?',
    definition:
      'Under s.65 MOOWR (Manufacture and Other Operations in Warehouse), manufacturers import capital goods and raw materials duty-free into a private bonded warehouse; duty is completely remitted on exported finished goods and deferred without interest until domestic clearance! Normal warehousing period (s.61) is 1 year (capital goods till clearance by EOUs, interest-free for first 90 days then 15% p.a.). General baggage free allowance is ₹50,000.',
    caseContext:
      'Solar, electronics, and EV assemblers in India adopt MOOWR bonded factories to eliminate working-capital lockup on imported equipment and inputs.',
    examTip: 'Remember: Pilfered goods (s.13) before unloading/clearance = ZERO duty; Damaged/deteriorated goods (s.22) = proportionate abatement; Destroyed/lost goods (s.23) = full remission!',
  },
  {
    id: 'idt-c18-drawback-ftp',
    paper: 'idt',
    chapterNumber: 18,
    chapterName: 'Ch 18 · Duty Drawback & Foreign Trade Policy (FTP 2023)',
    concept: 's.74 Re-Export Drawback vs s.75 Brand Rate & Advance Authorisation / EPCG',
    reference: 'Customs s.74, s.75 · FTP 2023 · RoDTEP',
    promptHint: 'Compare s.74 (98% / graded re-export drawback) with s.75 (manufactured goods drawback).',
    definition:
      'Section 74 refunds 98% of import duty when identical imported goods are re-exported within 2 years unused (or graded % if used—0% for specified goods like wearing apparel/tea/exposed film). Section 75 refunds customs/excise duty suffered on inputs used in exported manufactured goods (All Industry Rate or Brand Rate, provided positive value addition). FTP 2023 offers Advance Authorisation (duty-free inputs, 18-month EO), EPCG (0% duty on capital goods, 6× duty saved EO in 6 yrs), and RoDTEP scrips.',
    caseContext:
      'Exporters verify that RoDTEP & s.75 drawback rules aren’t double-claimed alongside Advance Authorisation exemptions.',
    examTip: 'Minimum value addition for Advance Authorisation is generally 15% (50% for tea), and export proceeds must be realised within FEMA timelines else drawback is recovered.',
  },

  // =========================================================================
  // PAPER 6: IBS — INTEGRATED BUSINESS SOLUTIONS (All 10 Core Modules)
  // =========================================================================
  {
    id: 'ibs-c1-restructuring',
    paper: 'ibs',
    chapterNumber: 1,
    chapterName: 'Ch 1 · Corporate Restructuring, M&A & Spin-Offs',
    concept: 'Tri-Law Merger Matrix (NCLT s.230–232 + Ind AS 103 + DT s.2(35) + GST)',
    reference: 'Companies Act s.230–232 · Ind AS 103 · s.2(35) [ex-2(19AA)]',
    promptHint: 'How do accounting, direct tax, GST, and stamp duty interact in one corporate demerger?',
    definition:
      'A compliant Indian demerger aligns four tracks simultaneously: (1) NCLT approval under s.230–232 (requiring 75% creditor/member majority in value + regulatory NOCs from SEBI/RBI/CCI), (2) Tax neutrality under s.2(35)/s.70(1) [ex-2(19AA)/47(vib)] at book values (Ind AS fair-value overrides permitted), (3) Ind AS 103 acquisition or common-control pooling, and (4) GST going-concern exemption + ITC-02 transfer.',
    caseContext:
      'Jio Financial’s spin-off, ITC Hotels’ demerger, and Tata Motors’ PV/CV split orchestrated all four pillars seamlessly to prevent tax leakage.',
    examTip: 'In IBS integrated questions, always verify the "Appointed Date" vs "Effective Date" impact across Ind AS, Income Tax, and ROC filings.',
    storylineId: 'jio-financial',
  },
  {
    id: 'ibs-c2-ibc',
    paper: 'ibs',
    chapterNumber: 2,
    chapterName: 'Ch 2 · Insolvency and Bankruptcy Code 2016 (IBC)',
    concept: 'CIRP Timeline, Section 14 Moratorium, s.29A Bar & s.53 Waterfall',
    reference: 'IBC 2016 · s.7–14, s.29A, s.30, s.53',
    promptHint: 'What stops during s.14 Moratorium, who cannot bid under s.29A, and what is the s.53 payout order?',
    definition:
      'On NCLT admission (default ≥ ₹1 Cr), s.14 imposes a strict Moratorium halting suits, asset transfers, and SARFAESI enforcement while IRP/RP runs the company as a going concern (330-day outer CIRP cap). Section 29A disqualifies wilful defaulters, undischarged insolvents, and NPA-linked promoters (unless cured) from submitting resolution plans. Liquidation proceeds follow the s.53 waterfall (CIRP costs → Workmen 24m + Secured creditors → Employees 12m → Unsecured FC → Govt dues 2y + balance secured → Operational → Equity).',
    caseContext:
      'DHFL’s ₹34,250 Cr Piramal resolution tested CoC commercial wisdom, retail deposit haircuts, and NCLAT/SC supremacy over judicial interference.',
    examTip: 'CoC approval requires ≥ 66% voting share by value for resolution plans and key s.28 actions; Operational Creditors get at least liquidation value or proportionate plan value (whichever higher).',
    storylineId: 'dhfl-ibc',
  },
  {
    id: 'ibs-c3-sebi',
    paper: 'ibs',
    chapterNumber: 3,
    chapterName: 'Ch 3 · SEBI Laws (LODR, SAST Open Offer & PIT Insider Trading)',
    concept: 'SEBI SAST 25%/26% Open Offer, PIT UPSI Trading Window & LODR Reg 23/30',
    reference: 'SEBI SAST Reg 3/4 · PIT 2015 · LODR Reg 23/30',
    promptHint: 'What triggers a mandatory public open offer vs immediate UPSI disclosure?',
    definition:
      'SAST triggers a mandatory 26% public Open Offer upon acquiring ≥ 25% voting rights or "control" (or creeping > 5%/yr between 25%–75%). PIT 2015 bars insiders from trading while possessing Unpublished Price Sensitive Information (UPSI), requiring Structured Digital Database (SDD) tracking and trading-window closure. LODR Reg 30 mandates prompt disclosure of material events; Reg 23 governs material RPTs (≥ ₹1,000 Cr or 10% turnover).',
    caseContext:
      'Adani’s NDTV open offer, Zee–Sony’s merger disclosures, and Paytm’s RBI action materiality disclosures under Reg 30 illustrate SEBI enforcement.',
    examTip: 'Remember: Materiality under LODR Reg 30(4) has quantitative triggers (lower of 2% turnover, 2% net worth, or 5% 3-year avg PAT)!',
    storylineId: 'zee-sony',
  },
  {
    id: 'ibs-c4-cci',
    paper: 'ibs',
    chapterNumber: 4,
    chapterName: 'Ch 4 · Competition Act 2002 (Antitrust & Combinations)',
    concept: 'Deal Value Threshold (₹2,000 Cr), AAEC Test & Gun-Jumping (s.43A)',
    reference: 'Competition Act · s.3, s.4, s.5, s.6, s.43A',
    promptHint: 'Why do high-valuation tech/AI acquisitions now require CCI clearance even with low target turnover?',
    definition:
      'Combinations exceeding traditional asset/turnover thresholds OR the Deal Value Threshold (> ₹2,000 crore where target has Substantial Business Operations in India — SBOI) require prior CCI notification and standstill observance. Implementing or coordinating pricing before approval constitutes "gun-jumping" (penalty up to 1% of total turnover/assets/deal value). Cartels (s.3(3)) carry a statutory presumption of Appreciable Adverse Effect on Competition (AAEC).',
    caseContext:
      'Reliance–Disney’s $8.5B media merger obtained CCI clearance after divesting overlapping TV channels and committing not to bundle IPL/cricketing ad inventory unfairly.',
    examTip: 'Under the 2023 Amendment, CCI’s combination review deadline shortened from 210 days to 150 days (with Phase I deemed approval in 30 days).',
    storylineId: 'reliance-disney',
  },
  {
    id: 'ibs-c5-fema',
    paper: 'ibs',
    chapterNumber: 5,
    chapterName: 'Ch 5 · FEMA 1999 & Cross-Border Capital Flows',
    concept: 'FDI Pricing Guidelines (NDI Rules), ECB End-Use & ODI/LRS Caps',
    reference: 'FEMA 1999 · NDI Rules 2019 · RBI ECB & OI Rules',
    promptHint: 'Why are assured-IRR put options to foreign PE investors prohibited under FEMA?',
    definition:
      'Capital account transactions are prohibited unless expressly permitted (unlike current account). Under NDI Rules, non-resident equity/CCPS/CCD entry cannot be BELOW fair value and exit to residents cannot exceed fair value on exit date—eliminating assured-return equity structures (disguised debt). External Commercial Borrowings (ECB) follow minimum average maturity (typically 3 yrs) and all-in-cost ceilings; LRS caps resident individuals at $250,000/FY.',
    caseContext:
      'Foreign PE exits (Flipkart–Walmart, Byju’s investor disputes) and overseas subsidiary investments (OI Rules 2022) depend strictly on FEMA pricing and round-tripping limits.',
    examTip: 'Under Overseas Investment (OI) Rules 2022, Indian corporates can invest in a foreign entity with step-down subsidiaries (limited to 2 layers of subsidiaries) provided financial commitment stays within 400% of net worth.',
    storylineId: 'flipkart-walmart',
  },
  {
    id: 'ibs-c6-pmla',
    paper: 'ibs',
    chapterNumber: 6,
    chapterName: 'Ch 6 · PMLA 2002 & Anti-Money Laundering Compliance',
    concept: 'Beneficial Ownership, Reporting Entity Duties (CTR/STR) & Attachment',
    reference: 'PMLA 2002 · s.3, s.5, s.12 · PML Rules',
    promptHint: 'When do Chartered Accountants practicing specified client transactions become PMLA "Reporting Entities"?',
    definition:
      'Under s.3 PMLA, any direct/indirect attempt to conceal, possess, or project "proceeds of crime" as untainted property is an offence (3–7 years rigorous imprisonment + attachment under s.5). Reporting Entities (banks, fintechs, intermediaries, and notified CAs/CSs executing financial/property/company-formation deals on behalf of clients) must perform strict KYC/beneficial-owner checks, maintain 5-year records, and file Cash/Suspicious Transaction Reports (CTR/STR) with FIU-IND.',
    caseContext:
      'Paytm Payments Bank’s ₹5.49 Cr FIU-IND penalty and RBI Section 35A curbs underscored how KYC/STR gaps in fintech wallets trigger PMLA enforcement.',
    examTip: 'Remember Beneficial Owner threshold under PML Rules: > 10% ownership/profits for companies/trusts (recently tightened from 25% to 10%) and > 10% for partnerships!',
    storylineId: 'paytm-rbi',
  },
  {
    id: 'ibs-c7-treasury',
    paper: 'ibs',
    chapterNumber: 7,
    chapterName: 'Ch 7 · Strategic Financial & Treasury Risk Integration',
    concept: 'Integrated ALM, FX Hedging, AT1 Capital & Ind AS Hedge Accounting',
    reference: 'AFM + Ind AS 109 Ch 6 · Basel III',
    promptHint: 'How do treasury hedges avoid P&L volatility while managing interest-rate and FX mismatches?',
    definition:
      'Integrated treasury management aligns economic hedging (IRS, FX forwards, options) with Ind AS 109 Hedge Accounting: Cash Flow Hedges defer effective derivative MTM gains/losses into OCI (until hedged cash flow hits P&L), whereas Fair Value Hedges recognise both derivative and hedged-item fair value changes in P&L. Basel III AT1 bonds absorb losses at PONV.',
    caseContext:
      'Yes Bank’s AT1 write-down, Credit Suisse’s AT1 wipeout, and SVB’s unhedged AFS/HTM bond duration mismatch demonstrate the fatal cost of broken treasury governance.',
    examTip: 'To qualify for Ind AS 109 hedge accounting, formal documentation, economic relationship, and hedge effectiveness testing must be in place from INCEPTION.',
    storylineId: 'yes-bank-at1',
  },
  {
    id: 'ibs-c8-multitax',
    paper: 'ibs',
    chapterNumber: 8,
    chapterName: 'Ch 8 · Multi-Tax Direct & GST Business Structuring',
    concept: 'Cross-Border SaaS/IP Structuring (DTAA + Equalization/TDS + IGST + TP)',
    reference: 'DT s.9, TP, DTAA + IGST s.13/14 + Customs',
    promptHint: 'What 4 tax lenses apply simultaneously when an Indian group licenses AI/software from a foreign affiliate?',
    definition:
      'Cross-border IP/SaaS inflows require harmonising: (1) Direct Tax/DTAA withholding under s.393(2) (Royalty vs FTS "make available" vs Business Income under Engineering Analysis), (2) Transfer Pricing ALP benchmarking + s.177 [ex-94B] if financing involved, (3) GST Reverse Charge under s.5(3) IGST (import of service—eligible for ITC if taxable output), and (4) Customs Rule 10(1)(c) addition if software/royalty is a condition of hardware import.',
    caseContext:
      'Multinational tech, e-commerce, and EV joint ventures (Tata Motors EV, Reliance–Disney media rights) evaluate net post-tax cash leakage across all four statutes.',
    examTip: 'Always check whether GST RCM paid on imported services becomes 100% recoverable ITC—if yes, GST is cash-flow timing only, NOT a permanent P&L cost!',
  },
  {
    id: 'ibs-c9-governance',
    paper: 'ibs',
    chapterNumber: 9,
    chapterName: 'Ch 9 · Governance, Board Oversight & Statutory Escalations',
    concept: 'Independent Director Safe Harbour (s.149(12)), s.143(12) ADT-4 & NFRA',
    reference: 'Companies Act s.149(12), s.143(12), s.132 · SA 250',
    promptHint: 'When must an auditor file Form ADT-4 vs when is an Independent Director shielded?',
    definition:
      'Under s.149(12), Independent Directors are liable ONLY for acts occurring with their knowledge via Board processes AND with their consent/connivance or lack of diligence. Under s.143(12), suspected officer/employee fraud ≥ ₹1 crore obligates the auditor to report to the Board/Audit Committee within 2 days and to the Central Government (Form ADT-4) after 45 days. NFRA holds sole disciplinary jurisdiction over listed/large public-interest entity auditors.',
    caseContext:
      'Byju’s mass audit-committee resignations and Satyam’s board failures underline why recorded dissent in board minutes and timely ADT-4 escalation are critical.',
    examTip: 'In case studies where an auditor resigns mid-year, cite SEBI’s strict circular requiring listed-entity auditors resigning after 45 days of a quarter to complete that quarter’s review/audit before stepping down!',
    storylineId: 'byjus-crisis',
  },
  {
    id: 'ibs-c10-synthesis',
    paper: 'ibs',
    chapterNumber: 10,
    chapterName: 'Ch 10 · ESG, Digital Disruption & Boardroom Case Synthesis',
    concept: 'Multidisciplinary Boardroom Memo Structure (FR + Law + Tax + Strategy)',
    reference: 'IBS Case Synthesis · BRSR · DPDP Act 2023',
    promptHint: 'How should a CFO structure an integrated board recommendation across accounting, tax, legal, and strategy?',
    definition:
      'Boardroom synthesis evaluates strategic upside alongside accounting impact (Ind AS EBITDA/EPS/net worth), tax efficiency (Direct Tax + GST + TP), regulatory clearances (CCI/SEBI/RBI/DPDP Act data-fiduciary penalties up to ₹250 Cr), and ESG/BRSR assurance. Recommendations must quantify net cash flow, balance-sheet covenant headroom, and sequenced execution milestones.',
    caseContext:
      'Used in board-level restructurings like Tata Motors’ PV/CV demerger and Reliance–Disney’s AI/streaming integration.',
    examTip: 'In IBS Paper 6, ALWAYS lead with a concise Executive Recommendation before diving into statutory and numerical workings across subjects.',
  },

  // =========================================================================
  // PROFESSIONAL TRACKS (IB, PE, HF, AI, GEO, MC — All Chapters Covered)
  // =========================================================================
  {
    id: 'ib-c1-valuation',
    paper: 'ib',
    chapterNumber: 1,
    chapterName: 'Ch 1 · Core Valuation, Comps & Football Field',
    concept: 'EV vs Equity Value Bridge & Trading/Transaction Multiples',
    reference: 'IB Ch 1 · Valuation Bridge',
    promptHint: 'How do you move from Enterprise Value to Implied Share Price cleanly?',
    definition:
      'Enterprise Value = Market Cap + Total Debt + Preferred Stock + Minority Interest − Cash & Marketable Securities. Trading comps measure baseline minority value (EV/EBITDA, EV/EBIT, P/E), while Precedent Transactions include control premia (typically 20–35%).',
    caseContext:
      'Applied in fairness opinions for HDFC–HDFC Bank, Zee–Sony, and ITC Hotels demergers.',
    examTip: 'Always match numerator and denominator consistently: EV pairs with EBITDA/EBIT/Revenue; Equity Value pairs with Net Income/FCFE.',
  },
  {
    id: 'ib-c2-ma-exec',
    paper: 'ib',
    chapterNumber: 2,
    chapterName: 'Ch 2 · M&A Execution, Earn-Outs & Accretion/Dilution',
    concept: 'Deal Structuring · Cash vs Stock vs Contingent Earn-Out',
    reference: 'IB Ch 2 · M&A Deal Mechanics',
    promptHint: 'When do investment bankers bridge valuation gaps using earn-outs?',
    definition:
      'Stock deals share post-merger upside/downside; cash deals transfer 100% synergy risk to acquirer. Earn-outs defer part of purchase price contingent on post-close revenue/EBITDA milestones—bridging buyer-seller valuation gaps (accounted for as contingent consideration at Day-1 fair value under Ind AS 103).',
    caseContext:
      'Reliance–Disney, Walmart–Flipkart, and Zomato–Blinkit balanced cash infusions, equity rollovers, and performance milestones.',
    examTip: 'Check breakeven synergies: if cash interest foregone/cost of debt exceeds target’s after-tax earnings yield, cash deals dilute EPS until synergies kick in.',
  },
  {
    id: 'ib-c3-ecm',
    paper: 'ib',
    chapterNumber: 3,
    chapterName: 'Ch 3 · Equity Capital Markets (IPO, QIP & OFS)',
    concept: 'Book Building, Anchor Allocation, Greenshoe Option & QIP Pricing',
    reference: 'IB Ch 3 · SEBI ICDR ECM',
    promptHint: 'How do Greenshoe stabilisation and Anchor lock-ins support post-IPO trading?',
    definition:
      'In Indian book-built IPOs (SEBI ICDR), QIBs receive up to 50% (with up to 60% of QIB reserved for Anchor Investors subject to 30/90-day lock-ins). A Greenshoe option allows stabilising agent to over-allot up to 15% and buy back shares in the open market for 30 days if price drops below issue price.',
    caseContext:
      'Blockbuster Indian tech and consumer IPOs (Zomato, Swiggy, Hyundai India) calibrate OFS vs Fresh Issue mix to avoid over-supply overhang.',
    examTip: 'Fresh Issue raises primary capital for the company; Offer for Sale (OFS) gives cash purely to selling PE/promoter shareholders.',
  },
  {
    id: 'ib-c4-dcm',
    paper: 'ib',
    chapterNumber: 4,
    chapterName: 'Ch 4 · Debt Capital Markets & Leveraged Finance',
    concept: 'Investment Grade vs High-Yield Covenants & AT1/Subordinated Debt',
    reference: 'IB Ch 4 · DCM & Credit Structuring',
    promptHint: 'Contrast Maintenance Covenants in bank term loans vs Incurrence Covenants in HY bonds.',
    definition:
      'Term Loans/NCDs feature Maintenance Covenants tested quarterly (e.g., Net Debt/EBITDA ≤ 3.5x, DSCR ≥ 1.2x). High-Yield bonds feature Incurrence Covenants triggered ONLY if the issuer takes a voluntary action (issuing new debt, paying dividends, selling assets). AT1/mezzanine tranches sit junior to senior secured debt.',
    caseContext:
      'Yes Bank and Credit Suisse AT1 structures and Vedanta’s offshore HoldCo bond refinancings demonstrate covenant headroom and structural subordination risks.',
    examTip: 'Structural subordination occurs when bonds are issued at a pure HoldCo whose only asset is equity in an already-leveraged OpCo.',
  },
  {
    id: 'ib-c5-fairness',
    paper: 'ib',
    chapterNumber: 5,
    chapterName: 'Ch 5 · Fairness Opinions, Activism & Takeover Defence',
    concept: 'Independent Committee Fairness Opinions & Minority Protection',
    reference: 'IB Ch 5 · Governance & Activism',
    promptHint: 'Why do listed boards obtain independent fairness opinions in promoter-group mergers?',
    definition:
      'Registered merchant bankers issue Fairness Opinions to attest that swap ratios or buyout prices are fair from a financial point of view to public shareholders. Special Committees of Independent Directors negotiate arm’s-length terms and verify minority-of-minority voting rules where required.',
    caseContext:
      'Prominent in Vedanta’s failed delisting attempt and HDFC–HDFC Bank / ITC Hotels restructuring.',
    examTip: 'A Fairness Opinion evaluates financial fairness of price/ratio—NOT the strategic wisdom of the deal.',
  },

  {
    id: 'pe-c1-lbo',
    paper: 'pe',
    chapterNumber: 1,
    chapterName: 'Ch 1 · LBO Mechanics & Debt Sizing',
    concept: 'Sources & Uses, Debt Paydown Waterfall & IRR / MOIC Drivers',
    reference: 'PE Ch 1 · LBO Modelling',
    promptHint: 'What three levers drive Private Equity returns over a 5-year holding period?',
    definition:
      'PE LBO returns come from: (1) EBITDA growth (revenue expansion + margin improvement), (2) De-leveraging via free-cash-flow debt paydown, and (3) Multiple Expansion (exit EV/EBITDA > entry EV/EBITDA). Debt capacity is sized by max Leverage (Debt/EBITDA) and minimum Interest Coverage/DSCR.',
    caseContext:
      'Global carve-outs like GE’s spin-offs and Indian IT/healthcare buyouts use senior term loans + mezzanine debt sweeps to target 20%+ gross IRR and ≥ 2.5× MOIC.',
    examTip: 'Remember the Rule of 72 / quick IRR checks: 2.0× MOIC over 5 years ≈ 14.9% IRR; 2.5× over 5 years ≈ 20.1% IRR.',
  },
  {
    id: 'pe-c2-dd',
    paper: 'pe',
    chapterNumber: 2,
    chapterName: 'Ch 2 · Commercial & Quality-of-Earnings Due Diligence',
    concept: 'Normalised EBITDA, Working Capital Peg & Debt-Like Items',
    reference: 'PE Ch 2 · QoE & NWC Peg',
    promptHint: 'Why do PE buyers deduct customer deposits and deferred capex as "debt-like items"?',
    definition:
      'Quality of Earnings (QoE) adjusts historical EBITDA for non-recurring gains, owner perks, and aggressive revenue pull-forwards. The Net Working Capital (NWC) Peg ensures normal cash-free debt-free delivery; items like overdue payables, unfunded pensions, or tax arrears are treated as "debt-like" deductions from purchase price.',
    caseContext:
      'Crucial in Indian SaaS, EdTech (Byju’s), and multi-store consumer rollups where upfront annual customer prepayments artificially inflate cash balances.',
    examTip: 'Every ₹1 of sustainable EBITDA haircut at 10× EV/EBITDA cuts deal valuation by ₹10!',
  },
  {
    id: 'pe-c3-value',
    paper: 'pe',
    chapterNumber: 3,
    chapterName: 'Ch 3 · Value Creation & Operational Turnaround',
    concept: '100-Day Plan, Buy-and-Build Rollups & Working Capital Release',
    reference: 'PE Ch 3 · Portfolio Ops',
    promptHint: 'How does multiple arbitrage create instant equity value in a "Buy-and-Build" strategy?',
    definition:
      'Operating partners execute 100-day plans covering pricing optimisation, SKU rationalisation, procurement savings, and cash-conversion-cycle compression. In Buy-and-Build rollups, acquiring smaller bolt-ons at 6× EBITDA and integrating them into a platform valued at 12× EBITDA creates immediate multiple arbitrage.',
    caseContext:
      'Seen across Indian healthcare chains, specialty chemicals, and Zomato’s quick-commerce dark-store density scale-up.',
    examTip: 'Always verify integration cost and churn risk before crediting roll-up synergies.',
  },
  {
    id: 'pe-c4-terms',
    paper: 'pe',
    chapterNumber: 4,
    chapterName: 'Ch 4 · Term Sheets, Governance & Investor Protections',
    concept: 'Liquidation Preference (1x Non-Participating vs Participating) & Anti-Dilution',
    reference: 'PE Ch 4 · SHA & Term Sheets',
    promptHint: 'How does a 1x Participating Liquidation Preference double-dip on exit proceeds?',
    definition:
      'In a 1x Non-Participating preference, preferred holders take the GREATER of 1× invested capital OR pro-rata converted common share. In Participating preference, they take 1× invested capital FIRST AND share the remaining proceeds pro-rata (subject to any cap). Broad-based weighted-average anti-dilution adjusts conversion ratio in down rounds.',
    caseContext:
      'Down-round disputes and board veto rights at Byju’s and late-stage Indian startups revolved around liquidation preferences and affirmative voting matters.',
    examTip: 'In India, FEMA bars fixed-IRR guaranteed puts—investors use drag-along, IPO timelines, and FMV exit rights instead.',
    storylineId: 'byjus-crisis',
  },
  {
    id: 'pe-c5-exits',
    paper: 'pe',
    chapterNumber: 5,
    chapterName: 'Ch 5 · Exits, Continuation Funds & GP/LP Waterfall',
    concept: 'European vs American Carry Waterfall, Hurdle Rate (8%) & DPI vs TVPI',
    reference: 'PE Ch 5 · Fund Economics',
    promptHint: 'What separates Realised DPI from Paper TVPI, and Whole-Fund vs Deal-by-Deal Carry?',
    definition:
      'LPs track DPI (Distributions to Paid-In—actual cash returned) vs TVPI (Total Value including unrealised NAV). Under a European (whole-fund) waterfall, the GP earns 20% carried interest ONLY after LPs recover 100% of contributed capital plus an ~8% preferred hurdle (followed by GP catch-up). American deal-by-deal carry pays earlier, backed by clawback guarantees.',
    caseContext:
      'Walmart–Flipkart ($16B cash exit for Tiger Global/SoftBank) and India’s booming PE OFS IPO exits converted high paper TVPI into cash DPI.',
    examTip: 'Notice how GP Catch-Up gives 100% (or 80%) of profits after the 8% hurdle to the GP until total profit split reaches 80/20.',
    storylineId: 'flipkart-walmart',
  },

  {
    id: 'hf-c1-nav',
    paper: 'hf',
    chapterNumber: 1,
    chapterName: 'Ch 1 · NAV Strikes, Share Classes & Equalisation',
    concept: 'Series Accounting vs Equalisation Credit for Incentive Fees',
    reference: 'HF Ch 1 · Fund Accounting',
    promptHint: 'How do hedge funds stop new mid-year investors from free-riding below a prior investor’s High-Water Mark?',
    definition:
      'To allocate performance fees fairly across monthly subscribers at different NAVs, funds either issue a new share Series each month (consolidated annually once above HWM) OR use Equalisation (issuing Equalisation Credits when subscribing above HWM, or Depreciation Deposits when subscribing below HWM).',
    caseContext:
      'Multi-strategy offshore funds accepting monthly LP subscriptions rely on series/equalisation accounting at every monthly NAV strike.',
    examTip: 'GAV (Gross Asset Value) deducts management fees (e.g., 2%) BEFORE computing performance fee (20%), whereas crystalised performance fee reduces Net NAV.',
  },
  {
    id: 'hf-c2-hwm',
    paper: 'hf',
    chapterNumber: 2,
    chapterName: 'Ch 2 · High-Water Marks, Hurdles & Fee Crystallisation',
    concept: '2-and-20 Fee Mechanics, Loss Carryforward & Hard vs Soft Hurdles',
    reference: 'HF Ch 2 · Incentive Fees',
    promptHint: 'How does a Hard Hurdle differ from a Soft Hurdle when a fund beats its benchmark?',
    definition:
      'A High-Water Mark (HWM) ensures the manager earns performance fees ONLY on net new profits above the investor’s peak prior NAV. A Hard Hurdle pays 20% only on return EXCEEDING the hurdle rate (e.g., SOFR + 2%); a Soft Hurdle pays 20% on the ENTIRE return once the hurdle is cleared (often with catch-up).',
    caseContext:
      'After sharp drawdown quarters (like SVB / regional bank shocks or 2022 rate sell-offs), funds below HWM cut costs or launch recovery share classes.',
    examTip: 'Always track investor redemptions: when an investor redeems at a loss, the unrecovered HWM deficit reduces proportionately—it doesn’t burden remaining LPs.',
  },
  {
    id: 'hf-c3-asc820',
    paper: 'hf',
    chapterNumber: 3,
    chapterName: 'Ch 3 · Fair Value Hierarchy (ASC 820 / IFRS 13) & Side Pockets',
    concept: 'Side-Pocketing Illiquid Assets & Valuation Committee Controls',
    reference: 'HF Ch 3 · Valuation & Liquidity',
    promptHint: 'Why do hedge funds segregate defaulted or private holdings into a "Side Pocket"?',
    definition:
      'When a holding becomes illiquid or distressed (e.g., halted equity, defaulted corporate debt, private Level 3 stake), transferring it into a designated Side Pocket prevents redeeming investors from taking cash at stale marks and stops new subscribers from buying into distressed upside/litigation claims. Independent valuation agents mitigate manager mark-bias.',
    caseContext:
      'Credit funds holding Yes Bank AT1 claims or defaulted IL&FS/DHFL paper used side pockets while awaiting court/IBC recoveries.',
    examTip: 'Side-pocket shares typically do NOT charge performance fees until realisation/liquidation event occurs.',
  },
  {
    id: 'hf-c4-arb',
    paper: 'hf',
    chapterNumber: 4,
    chapterName: 'Ch 4 · Merger Arbitrage & Event-Driven Spreads',
    concept: 'Annualised Merger-Arb Spread, Regulatory Break Risk & Short Rebates',
    reference: 'HF Ch 4 · Event-Driven Strategies',
    promptHint: 'How do merger-arb funds lock the deal spread in a stock-for-stock merger?',
    definition:
      'In a stock-for-stock merger (say 1.68 acquirer shares per target share), arbitrageurs BUY the target and SHORT 1.68× acquirer shares simultaneously—eliminating broad market beta and isolating regulatory/deal-break risk. Annualised Spread = [(Offer Price − Current Target Price) / Current Target Price] × (365 / Days to Close) + dividend/short-rebate adjustments.',
    caseContext:
      'Funds earned huge spreads—or suffered painful break losses—across Microsoft–Activision (FTC/CMA clearances) and Zee–Sony (deal termination).',
    examTip: 'Deal breaks are sharply asymmetric: upside is capped at a 5–10% spread, while downside to undisturbed pre-deal price can exceed 30–40%.',
    storylineId: 'msft-activision',
  },
  {
    id: 'hf-c5-prime',
    paper: 'hf',
    chapterNumber: 5,
    chapterName: 'Ch 5 · Prime Brokerage, Margin, Shorting & Repo Accounting',
    concept: 'Gross vs Net Leverage, Rehypothecation & Securities Lending Mechanics',
    reference: 'HF Ch 5 · Financing & Counterparty Risk',
    promptHint: 'Why did Lehman/Credit Suisse hedge-fund clients diversify across multiple Prime Brokers?',
    definition:
      'Gross Leverage = (|Longs| + |Shorts|) / NAV; Net Exposure = (Longs − Shorts) / NAV. Prime brokers finance longs via margin loans and source shares for shorts via stock-loan desks—often rehypothecating (re-pledging) client collateral up to contractual caps (e.g., 140% of debit balance). Multi-prime setups prevent frozen collateral if one bank fails.',
    caseContext:
      'Credit Suisse’s collapse into UBS and Archegos’s concentrated total-return-swap leverage transformed global prime-brokerage margining rules.',
    examTip: 'Dividends paid on shorted stocks are an expense to the short seller ("payment in lieu of dividend") debited to the fund’s prime brokerage cash account.',
    storylineId: 'credit-suisse-ubs',
  },

  {
    id: 'ai-c1-capex',
    paper: 'ai',
    chapterNumber: 1,
    chapterName: 'Ch 1 · AI Capex vs Opex & Intangible Capitalisation',
    concept: 'Ind AS 38 / IAS 38 · Training Compute vs Custom Model Capitalisation',
    reference: 'AI Ch 1 · Ind AS 38 & Ind AS 16',
    promptHint: 'When are LLM training costs and GPU clusters expensed immediately vs capitalised?',
    definition:
      'Data-cleaning and exploratory R&D (research phase) must be expensed immediately. Development of internal proprietary AI models is capitalised under Ind AS 38 ONLY once all 6 criteria (technical feasibility, intention, ability to use/sell, probable future economic benefits, resources, reliable cost) are met—never for pure cloud API token usage (Opex). Owned GPU servers depreciate rapidly (3–5 yrs) under Ind AS 16.',
    caseContext:
      'Hyperscalers and Indian IT/fintech firms disclose massive AI GPU capex depreciation schedules and cloud commit liabilities.',
    examTip: 'Cloud SaaS/API contracts without right to take possession of underlying software generally represent service contracts (Opex), not software intangibles.',
  },
  {
    id: 'ai-c2-audit-caat',
    paper: 'ai',
    chapterNumber: 2,
    chapterName: 'Ch 2 · Automated Audit Sampling & AI Anomaly Detection',
    concept: 'Full-Population Journal Testing & Explainability under SA 230/530',
    reference: 'AI Ch 2 · SA 230, SA 500, SA 530',
    promptHint: 'Can an auditor rely blindly on a black-box AI anomaly score as audit evidence?',
    definition:
      'AI models scan 100% of general ledger journal entries to flag unusual timing, round-tripping, or weekend postings—replacing random sampling in risk identification. However, under SA 230 & SA 500, an AI flag is only a risk pointer; the auditor MUST corroborate flagged items with underlying human-verifiable documentary evidence and validate training-data completeness.',
    caseContext:
      'Big 4 audit platforms ingest client ERP dumps to detect revenue channel stuffing and undisclosed related-party transfers before year-end.',
    examTip: 'Always test completeness and integrity of the client’s raw ERP extract ("IPE — Information Produced by Entity") before running AI tools.',
  },
  {
    id: 'ai-c3-model-risk',
    paper: 'ai',
    chapterNumber: 3,
    chapterName: 'Ch 3 · Model Risk Management & Hallucination Controls',
    concept: 'SR 11-7 / RBI Model Governance, Drift Monitoring & Human-in-the-Loop',
    reference: 'AI Ch 3 · Model Risk Governance',
    promptHint: 'What internal controls prevent GenAI hallucinations in financial reporting and credit underwriting?',
    definition:
      'Financial AI models require strict Model Risk Management: documented purpose, independent validation (challenger models), ground-truth retrieval (RAG over authoritative filings), continuous population-drift monitoring, and mandatory Human-in-the-Loop (HITL) sign-off before journal posting or credit sanction.',
    caseContext:
      'Automated credit-scoring NBFCs and advisory firms build deterministic guardrails so LLM narratives never fabricate statutory citations or figures.',
    examTip: 'Separate Data Drift (input distribution shifts) from Concept Drift (relationship between inputs and defaults changes during macro shocks).',
  },
  {
    id: 'ai-c4-dpdp',
    paper: 'ai',
    chapterNumber: 4,
    chapterName: 'Ch 4 · DPDP Act 2023 & Data Governance Liabilities',
    concept: 'Data Fiduciary Duties, Explicit Consent & ₹250 Cr Breach Penalties',
    reference: 'AI Ch 4 · India DPDP Act 2023',
    promptHint: 'When does a data breach trigger contingent-liability provisioning under Ind AS 37?',
    definition:
      'India’s Digital Personal Data Protection (DPDP) Act 2023 imposes strict obligations on Data Fiduciaries (and Significant Data Fiduciaries requiring DPOs and independent DPIAs): explicit purpose-limited consent, prompt breach notification to DPBI and users, erasure upon withdrawal, and penalties up to ₹250 crore per breach—requiring Ind AS 37 contingent liability/provision assessment once breach occurs.',
    caseContext:
      'Fintech, healthcare, and telecom platforms training AI models on customer KYC/transaction data face strict consent and cross-border restriction audits.',
    examTip: 'Check Ind AS 37: once a personal data breach occurs by 31 March, estimate probable statutory penalty and remediation costs rather than treating it as remote.',
  },
  {
    id: 'ai-c5-compute',
    paper: 'ai',
    chapterNumber: 5,
    chapterName: 'Ch 5 · AI Compute Unit Economics & Cloud Commitments',
    concept: 'Inference Margin, Take-or-Pay Cloud Commitments & Onerous Contracts',
    reference: 'AI Ch 5 · Unit Economics & Ind AS 37',
    promptHint: 'How do minimum GPU cloud commitments impact gross margins and onerous contract risk?',
    definition:
      'AI SaaS businesses balance fixed multi-year cloud GPU commitments ("take-or-pay") against variable inference token costs per query. If token costs per user exceed subscription ARPU and committed GPU capacity cannot be monetised or subleased, Ind AS 37 requires provisioning the unavoidable net loss as an onerous contract.',
    caseContext:
      'Enterprise AI startups must disclose unconditional cloud purchase obligations in financial statement commitments notes.',
    examTip: 'Contrast fixed-seat SaaS pricing (high gross margin) with heavy token/inference AI usage (margin compresses if power users aren’t tiered).',
  },

  {
    id: 'geo-c1-tariffs',
    paper: 'geo',
    chapterNumber: 1,
    chapterName: 'Ch 1 · Tariffs, Supply Chains & Transfer Pricing Shifts',
    concept: 'China+1 Friend-Shoring, Rules of Origin & Customs/TP Interaction',
    reference: 'Geo Ch 1 · Trade Policy & Customs',
    promptHint: 'Why does moving assembly to India/Vietnam fail tariff relief if "Rules of Origin" aren’t met?',
    definition:
      'Tariff escalation and "China+1" diversification push MNCs to shift final assembly, but preferential/non-punitive tariff treatment requires meeting substantial transformation / domestic value-add "Rules of Origin" (CAROTAR 2020 verification in India). Shifting IP and risk profiles also reshapes Transfer Pricing margins across manufacturing vs distribution hubs.',
    caseContext:
      'Electronics, solar, and EV supply chains investing in India under PLI schemes verify local value addition under Customs CAROTAR norms.',
    examTip: 'Remember the tension between Customs (wants higher import value for duty) and Transfer Pricing (wants lower import cost for higher Indian taxable profit)!',
  },
  {
    id: 'geo-c2-rates',
    paper: 'geo',
    chapterNumber: 2,
    chapterName: 'Ch 2 · Central Bank Cycles & Sovereign Spreads',
    concept: 'Fed/RBI Policy Divergence, Yield Curve Inversion & Debt Refinancing Walls',
    reference: 'Geo Ch 2 · Monetary Policy',
    promptHint: 'How do higher-for-longer US yields tighten Indian corporate offshore borrowing costs?',
    definition:
      'Aggressive central bank tightening lifts risk-free benchmarks (US Treasury/SOFR) and widens EM credit spreads—raising unhedged ECB rollover costs and forcing mark-to-market losses on long-duration bank bond books. Inverted yield curves signal tighter bank net-interest-margins and heightened recession risk.',
    caseContext:
      'Higher global yields triggered SVB’s bond-book crisis and raised refinancing costs for Indian infrastructure issuers tapping USD high-yield markets.',
    examTip: 'Track Real Interest Rate (Nominal Policy Rate − Core CPI) when evaluating central bank room to cut without destabilising FX.',
  },
  {
    id: 'geo-c3-fx',
    paper: 'geo',
    chapterNumber: 3,
    chapterName: 'Ch 3 · Currency Pressures, FX Reserves & Capital Controls',
    concept: 'Impossible Trinity (Mundell-Fleming) & Carry-Trade Unwinds',
    reference: 'Geo Ch 3 · Macro FX Dynamics',
    promptHint: 'Why can’t a central bank maintain fixed FX, free capital flows, and independent rates simultaneously?',
    definition:
      'Under the Impossible Trinity, an economy can pick only two of: (1) free capital movement, (2) fixed exchange rate, and (3) independent monetary policy. RBI manages rupee volatility via spot/NDF FX reserve intervention and targeted capital controls (FEMA/ECB ceilings). Carry-trade unwinds (borrowing low-yield JPY/CHF to invest in high-yield EM assets) cause sharp sudden FX spikes.',
    caseContext:
      'Rapid USD strength pressures Indian oil/electronics importers while widening FPI equity outflows.',
    examTip: 'Differentiate Nominal Exchange Rate from REER (Real Effective Exchange Rate adjusted for inflation differentials across trade partners).',
  },
  {
    id: 'geo-c4-sanctions',
    paper: 'geo',
    chapterNumber: 4,
    chapterName: 'Ch 4 · Sanctions, Export Controls & Counterparty Risk',
    concept: 'Secondary Sanctions, Restricted Entities & Force Majeure / Impairment',
    reference: 'Geo Ch 4 · Trade Sanctions & Compliance',
    promptHint: 'How do OFAC/EU sanctions affect Indian exporters, banks, and Ind AS 109 ECL?',
    definition:
      'Sanctions and semiconductor/tech export controls bar USD clearing, insurance, and dual-use shipments to listed counterparties—forcing rerouting into alternative currencies (INR/AED) and triggering immediate Stage 3 ECL write-downs on frozen receivables or stranded JV investments under Ind AS 109/36.',
    caseContext:
      'Global banks face multi-billion compliance penalties for correspondent clearing breaches, while commodity traders verify vessel ownership and price caps.',
    examTip: 'Verify whether sanctions constitute legal Force Majeure or Frustration of Contract under Indian Contract Act s.56.',
  },
  {
    id: 'geo-c5-commodities',
    paper: 'geo',
    chapterNumber: 5,
    chapterName: 'Ch 5 · Energy Transition & Commodity Shocks',
    concept: 'Critical Minerals, Carbon Border Taxes (CBAM) & Commodity Hedging',
    reference: 'Geo Ch 5 · Commodities & Climate Trade',
    promptHint: 'How does the EU’s CBAM carbon tariff act like a trade barrier on Indian steel and aluminium?',
    definition:
      'Commodity price spikes (crude, copper, lithium) squeeze working capital and test pass-through pricing power. Mechanisms like the EU Carbon Border Adjustment Mechanism (CBAM) impose embedded-emission levies on imported steel, aluminium, cement, and fertilisers—directly rewarding verified Scope 1/2 decarbonisation under BRSR.',
    caseContext:
      'Metals conglomerates (Vedanta, Tata Steel) accelerate captive renewable power to shield European export margins from CBAM tariffs.',
    examTip: 'Check whether commodity derivative hedges qualify for Ind AS 109 Cash Flow Hedge accounting to keep P&L smooth.',
  },

  {
    id: 'mc-c1-mece',
    paper: 'mc',
    chapterNumber: 1,
    chapterName: 'Ch 1 · Issue Trees & MECE Structuring',
    concept: 'Profitability Tree (Revenue × Mix vs Fixed/Variable Costs) & MECE Rule',
    reference: 'MC Ch 1 · Structured Problem Solving',
    promptHint: 'How do you decompose a sudden EBITDA margin drop without missing or overlapping causes?',
    definition:
      'MECE (Mutually Exclusive, Collectively Exhaustive) ensures diagnostic branches don’t overlap or leave gaps. A Profitability Issue Tree splits Profit = (Price × Volume across segments) − (Fixed Costs + Variable Costs × Volume), isolating whether margin erosion stems from price discounting, adverse product mix, input inflation, or capacity under-utilisation.',
    caseContext:
      'Applied in quick-commerce unit-economics diagnostics (Zomato–Blinkit order AOV vs delivery cost) and airline turnarounds (Air India RASK vs CASK).',
    examTip: 'Always state your top-level structure up front ("I will test three drivers...") before asking for or analysing numbers.',
  },
  {
    id: 'mc-c2-sizing',
    paper: 'mc',
    chapterNumber: 2,
    chapterName: 'Ch 2 · Market Sizing & Unit Economics',
    concept: 'Top-Down vs Bottom-Up Sizing & LTV / CAC Payback',
    reference: 'MC Ch 2 · Commercial Sizing & SaaS/Consumer Metrics',
    promptHint: 'Why is LTV / CAC > 3× incomplete without checking CAC Payback Period?',
    definition:
      'Market sizing triangulates Top-Down (TAM → SAM → SOM from macro population/GDP) with Bottom-Up (store/customer capacity × frequency × ticket size). Healthy unit economics require Contribution Margin > 0, LTV / CAC ≥ 3×, and short CAC Payback Period (< 12–18 months) so cash isn’t starved by growth—especially where churn is high.',
    caseContext:
      'Tested in Indian EdTech (high CAC in Byju’s) vs quick-commerce dark stores (high repeat order density in Blinkit).',
    examTip: 'Compute LTV on CONTRIBUTION MARGIN (Revenue × Gross Margin% − Variable Servicing), NOT gross revenue!',
  },
  {
    id: 'mc-c3-pricing',
    paper: 'mc',
    chapterNumber: 3,
    chapterName: 'Ch 3 · Pricing, Margin & Turnaround Diagnostics',
    concept: 'Value-Based Pricing vs Cost-Plus & Elasticity Breakeven',
    reference: 'MC Ch 3 · Pricing & Turnaround',
    promptHint: 'How much volume can you afford to lose when raising prices by 5% at a 40% contribution margin?',
    definition:
      'Value-based pricing prices to Customer Willingness-to-Pay (differentiating by segment/tier) rather than Cost-Plus. Breakeven Volume Change for a price change ΔP = −ΔP / (Old CM + ΔP): raising price 5% on a 40% CM product yields breakeven even if volume falls up to 11.1%!',
    caseContext:
      'Telecom tariff hikes (Bharti Airtel ARPU expansion) and SaaS tiered enterprise pricing drive massive operating-leverage EBITDA expansion.',
    examTip: 'In turnaround cases, separate immediate cash-preservation levers (working capital, capex freeze) from 12-month structural cost resets.',
    storylineId: 'bharti-agr',
  },
  {
    id: 'mc-c4-gtm-pmi',
    paper: 'mc',
    chapterNumber: 4,
    chapterName: 'Ch 4 · Go-to-Market & Post-Merger Integration (PMI)',
    concept: '100-Day Integration Playbook, Revenue vs Cost Synergies & Cultural Risk',
    reference: 'MC Ch 4 · Growth & PMI',
    promptHint: 'Why do management consultants weight cost synergies higher than revenue cross-sell synergies?',
    definition:
      'Cost synergies (headcount duplication, procurement scale, branch/plant consolidation) are direct and controllable within 12–18 months, whereas revenue synergies (cross-selling, pricing power) take longer and face customer churn/cannibalisation. Effective PMI establishes a clean-room Integration Management Office (IMO) pre-close without violating antitrust gun-jumping rules.',
    caseContext:
      'Air India’s integration of Vistara/AirAsia and HDFC–HDFC Bank’s branch cross-sell engine demonstrate PMI execution discipline.',
    examTip: 'Always subtract one-time integration/severance costs from Year-1 net synergy payback calculations.',
  },
  {
    id: 'mc-c5-pyramid',
    paper: 'mc',
    chapterNumber: 5,
    chapterName: 'Ch 5 · Top-Down Communication (Pyramid Principle)',
    concept: 'SCQA Opening & Answer-First Board Recommendations',
    reference: 'MC Ch 5 · Executive Communication',
    promptHint: 'How do you deliver a CEO recommendation in 30 seconds before diving into supporting analysis?',
    definition:
      'The Minto Pyramid Principle leads directly with the Governing Recommendation ("We should divest Division B within 6 months to lift ROCE from 9% to 15%"), supported by 3 mutually exclusive reasoning pillars, backed by quantitative evidence. SCQA frames context cleanly: Situation → Complication → Question → Answer.',
    caseContext:
      'Used in board memos for conglomerate restructurings (Tata Motors, ITC Hotels) and distressed lender turnarounds.',
    examTip: 'Never build up chronologically to the punchline at the end—always put the Answer FIRST, followed by quantified risks and next steps.',
  },
];

export function getChaptersForPaper(paperId: string): ChapterSummary[] {
  const filtered =
    paperId === 'all' ? FLASHCARDS : FLASHCARDS.filter((c) => c.paper === paperId);
  const map = new Map<string, ChapterSummary>();

  for (const card of filtered) {
    const key = `${card.paper}::${card.chapterNumber}`;
    const existing = map.get(key);
    if (existing) {
      existing.cards.push(card);
    } else {
      map.set(key, {
        paper: card.paper,
        chapterNumber: card.chapterNumber,
        chapterName: card.chapterName,
        cards: [card],
      });
    }
  }

  return Array.from(map.values());
}
