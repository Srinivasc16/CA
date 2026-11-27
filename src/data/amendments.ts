export type AmendmentPaperId = 'dt' | 'idt' | 'fr' | 'audit' | 'afm' | 'ibs';

export interface SyllabusAmendment {
  id: string;
  paper: AmendmentPaperId;
  tag: string;
  title: string;
  effectiveFrom: string;
  statutoryRefs: string;
  priorPosition: string;
  newPosition2026: string;
  examImpact: string;
  doubtPrompt: string;
}

export interface TaxCrosswalkEntry {
  category:
    | 'Core & Residency'
    | 'PGBP'
    | 'Capital Gains & Restructuring'
    | 'IFOS, Losses & Deductions'
    | 'Special Regimes, MAT & Funds'
    | 'TP, DTAA & GAAR'
    | 'Assessments, TDS & Penalties';
  section1961: string;
  section2025: string;
  title: string;
  changeNote: string;
}

export const TAX_CROSSWALK: TaxCrosswalkEntry[] = [
  {
    category: 'Core & Residency',
    section1961: 'Previous Year & Assessment Year (s.3 / s.2(9))',
    section2025: 's.3 — Unified "Tax Year"',
    title: 'Single Tax Year concept',
    changeNote:
      'Eliminates the dual PY/AY terminology. Income earned in Tax Year 2026–27 (1 Apr 2026 – 31 Mar 2027) is assessed for the same Tax Year; 1961 Act governs FY 2025–26 (AY 2026–27) and earlier.',
  },
  {
    category: 'Core & Residency',
    section1961: 's.2(1B) & s.2(19AA)',
    section2025: 's.2 (Amalgamation) & s.2(35) (Demerger)',
    title: 'Corporate reorganisation definitions',
    changeNote:
      'Preserves tax-neutrality conditions (all assets/liabilities at book value, ≥75% shareholder continuity in value; Ind AS override accepted).',
  },
  {
    category: 'Core & Residency',
    section1961: 's.6(1A), s.6(3), s.6(6)',
    section2025: 's.6(7) Deemed Resident, s.6(3) POEM, s.6(13) RNOR',
    title: 'Residential status & POEM',
    changeNote:
      'Sub-sections inside s.6 reorganised cleanly; ₹15L Indian-income stateless citizen rule sits at s.6(7).',
  },
  {
    category: 'Core & Residency',
    section1961: 's.9(1) (Business Connection, SEP, Indirect Transfer, Royalty)',
    section2025: 's.9',
    title: 'Income deemed to accrue or arise in India',
    changeNote:
      'Consolidates Business Connection, Significant Economic Presence, offshore indirect transfers (50% Indian value / ₹10 Cr), and Royalty/FTS explanations into structured sub-clauses.',
  },
  {
    category: 'Core & Residency',
    section1961: 's.10 (various exemption clauses, incl. 10(10D), 10(23FE))',
    section2025: 'Schedules II–VIII (e.g. Schedule II Life Policy, Schedule V SWF/Pension)',
    title: 'Exempt incomes shifted to Schedules',
    changeNote:
      'Cluttered s.10 clauses moved out of main text into dedicated tabular Schedules for faster statutory look-up.',
  },
  {
    category: 'PGBP',
    section1961: 's.28, s.32, s.37(1)',
    section2025: 's.26 PGBP Charge, s.33 Depreciation, s.34 General Deduction',
    title: 'Core PGBP charging & deductions',
    changeNote:
      'CSR disallowance and illegality bar carry seamlessly into s.34; depreciation block framework sits in s.33.',
  },
  {
    category: 'PGBP',
    section1961: 's.40(a) & s.40A(3)',
    section2025: 's.35 TDS/Tax Disallowance & s.36(4) Cash Limit',
    title: '30%/100% TDS default & ₹10,000 cash disallowance',
    changeNote:
      'Resident 30% / Non-resident 100% disallowance grouped in s.35; cash cap (₹10,000; ₹35,000 transporters) moves to s.36(4).',
  },
  {
    category: 'PGBP',
    section1961: 's.43B & s.43B(h) (MSME 45-day rule)',
    section2025: 's.37 Pay-to-Claim Deductions',
    title: 'Statutory dues & Micro/Small enterprise payment timeline',
    changeNote:
      'Actual-payment trigger and non-extension of ITR-due-date grace to Micro/Small enterprises retained under s.37.',
  },
  {
    category: 'PGBP',
    section1961: 's.44AD / s.44ADA / s.44AE & s.44AB / s.271B',
    section2025: 's.58 Consolidated Presumptive Tax, s.63 Tax Audit, s.428(c) Late Fee',
    title: 'Presumptive business & tax audit',
    changeNote:
      'All presumptive schemes unified into s.58; tax audit threshold & Form 3CD obligation placed in s.63.',
  },
  {
    category: 'Capital Gains & Restructuring',
    section1961: 's.45, s.47, s.48',
    section2025: 's.67 Charge, s.70 Exempt Transfers, s.72 Computation',
    title: 'Capital gains core & tax-neutral restructuring',
    changeNote:
      'Tax-neutral amalgamation/demerger transfers move into s.70(1)(e)/(f)/(j); holding-period & indexation transition preserved in s.72.',
  },
  {
    category: 'Capital Gains & Restructuring',
    section1961: 's.49(2C)/(2D), s.50B, s.50C, s.54 / s.54F',
    section2025: 's.73 Demerger Cost Split, s.77 Slump Sale, s.78 SDV, s.82 / s.86',
    title: 'Restructuring cost split, slump sale & exemptions',
    changeNote:
      'Rule 11UAE dual-FMV slump sale sits in s.77; 110% stamp duty safe harbour in s.78; ₹10 Cr reinvestment cap in s.82/s.86.',
  },
  {
    category: 'IFOS, Losses & Deductions',
    section1961: 's.2(22)(e)/(f) & s.56(2)(x)',
    section2025: 's.2(40)(e)/(f) Deemed Dividend & s.92(2)(m) IFOS',
    title: 'Shareholder advances, buyback dividend & inadequate consideration',
    changeNote:
      'Post-Oct 2024 buyback-as-dividend treatment codified cleanly under s.2(40)(f) / s.92.',
  },
  {
    category: 'IFOS, Losses & Deductions',
    section1961: 's.72A & s.79',
    section2025: 's.116 Restructuring Losses & s.119 Closely Held / IBC Waiver',
    title: 'Carry-forward of losses on M&A and IBC turnaround',
    changeNote:
      'Retains 51% continuity bar and NCLT-approved IBC plan carve-out under s.119 (unabsorbed depreciation unaffected).',
  },
  {
    category: 'IFOS, Losses & Deductions',
    section1961: 'Chapter VI-A (s.80C–80U, s.80JJAA, s.80M)',
    section2025: 'ss.122–148 (s.123 80C, s.141 Employment, s.148 Inter-Corp Dividend)',
    title: 'Deductions from Gross Total Income',
    changeNote:
      's.141 (new employment) and s.148 (inter-corporate dividend) continue as key corporate deductions available even under s.200.',
  },
  {
    category: 'Special Regimes, MAT & Funds',
    section1961: 's.87A, s.115BAA, s.115BAB, s.115BAC',
    section2025: 's.156 Rebate, s.200 (22% Corp), s.201 (15% Mfg), s.202 Default New Regime',
    title: 'Special & concessional tax regimes',
    changeNote:
      'Consolidates special rate sections sequentially into ss.200–207.',
  },
  {
    category: 'Special Regimes, MAT & Funds',
    section1961: 's.115JB MAT & s.115JAA MAT Credit',
    section2025: 's.206 MAT (2026 Update: 14% Final Tax)',
    title: 'Minimum Alternate Tax overhaul',
    changeNote:
      '2026 regime shifts MAT rate from 15% to 14% as a final tax and caps pre-Apr 2026 MAT credit set-off in the new regime at 25% of normal tax.',
  },
  {
    category: 'Special Regimes, MAT & Funds',
    section1961: 's.115A, s.115UA, s.115UB, s.11–13 / s.115TD',
    section2025: 's.207 NR Income, s.223 REIT/InvIT, s.224 AIFs, Chapter XVII (ss.332–355) NPOs',
    title: 'Non-residents, investment vehicles & NPOs',
    changeNote:
      'Charitable trusts reorganised as Registered NPOs in a single unified chapter (retaining 85% application, exit tax, and anonymous donation levy).',
  },
  {
    category: 'TP, DTAA & GAAR',
    section1961: 's.90(2), s.92–92F, s.92CA, s.92CC, s.92CE, s.94B',
    section2025: 's.159 DTAA, ss.161–173 TP (s.166 TPO, s.168 APA, s.170 Secondary Adj), s.177 EBITDA Cap',
    title: 'Double taxation relief & Transfer Pricing',
    changeNote:
      'Preserves treaty override (s.159), 6 ALP methods, ₹1 Cr secondary adjustment threshold (s.170), and 30% EBITDA interest cap (s.177).',
  },
  {
    category: 'TP, DTAA & GAAR',
    section1961: 'Chapter X-A (ss.95–102)',
    section2025: 'Chapter XI (ss.178–184 GAAR)',
    title: 'General Anti-Avoidance Rules',
    changeNote:
      '₹3 Cr tax benefit threshold, Main Purpose + Tainted Element test, and Approving Panel sanction unchanged in substance.',
  },
  {
    category: 'Assessments, TDS & Penalties',
    section1961: 's.139, s.144B, s.144C, s.147–153 (incl. s.148A)',
    section2025: 's.263 Return, s.273 Faceless, s.275 DRP, ss.279–286 (s.281 Pre-Notice Show-Cause)',
    title: 'Assessments, DRP & reassessment',
    changeNote:
      'Natural-justice pre-reopening notice (formerly s.148A) is s.281; DRP moves to s.275.',
  },
  {
    category: 'Assessments, TDS & Penalties',
    section1961: 's.192, s.194C/H/I/J/Q/R, s.195, s.206C',
    section2025: 's.392 Salary, s.393 Master Table (393(1) Res / 393(2) NR / 393(3) General), s.394 TCS',
    title: 'Master-Table TDS consolidation',
    changeNote:
      'Over 65 scattered TDS sections merged into one tabular Section 393 showing payee, threshold, rate, and payer conditions.',
  },
  {
    category: 'Assessments, TDS & Penalties',
    section1961: 's.270A & s.270AA',
    section2025: 's.439 Penalty (50% / 200%) & s.440(2) Immunity',
    title: 'Under-reporting / misreporting & immunity',
    changeNote:
      'Preserves 50% vs 200% penalty differential and 1-month no-appeal immunity application.',
  },
];

export const SYLLABUS_AMENDMENTS: SyllabusAmendment[] = [
  {
    id: 'dt-ita-2025-framework',
    paper: 'dt',
    tag: 'Structural Overhaul',
    title: 'Income-tax Act, 2025 replaces the 1961 Act & introduces "Tax Year"',
    effectiveFrom: '1 April 2026 (Tax Year 2026–27 onwards)',
    statutoryRefs: 'Income-tax Act, 2025 · s.3 (Tax Year) · Schedules II–VIII',
    priorPosition:
      'Income-tax Act, 1961 used overlapping "Previous Year" and "Assessment Year" concepts across 800+ dense sections, with exemptions scattered across s.10.',
    newPosition2026:
      'Condensed into 536 crisp sections across 23 chapters and 16 schedules. Section 3 replaces Previous/Assessment Year with a single unified "Tax Year". All s.10 exemptions relocate to Schedules II–VIII, while FY 2025–26 (AY 2026–27) remains governed by savings provisions of the 1961 Act.',
    examImpact:
      'Always cite Income-tax Act, 2025 section numbers for Tax Year 2026–27 computations, and identify whether an exam date falls in the 1961 transitional period (≤ 31 Mar 2026) or the 2025 Act.',
    doubtPrompt:
      'Explain how the unified "Tax Year" under s.3 of the Income-tax Act, 2025 works alongside transitional savings for FY 2025–26 (AY 2026–27) returns, assessments, and loss carry-forwards.',
  },
  {
    id: 'dt-tds-s393-matrix',
    paper: 'dt',
    tag: 'TDS Simplification',
    title: 'Section 393 Master TDS Matrix replaces 65+ scattered withholding sections',
    effectiveFrom: '1 April 2026 (Tax Year 2026–27)',
    statutoryRefs: 'Income-tax Act, 2025 · s.392 (Salary), s.393(1)–(3) (TDS), s.394 (TCS)',
    priorPosition:
      'Resident payments, non-resident charges, and general thresholds sat across dozens of alphabetic sections (194A, 194C, 194H, 194I, 194J, 194Q, 194R, 195).',
    newPosition2026:
      'Section 393 consolidates withholding into three structured tables: s.393(1) for payments to Residents (contractors, professional fees, commission, rent, goods > ₹50L, business perquisites), s.393(2) for Non-Residents (replacing s.195), and s.393(3) for Any Person. Seller TCS on goods sale overlap stays subordinate to buyer goods TDS.',
    examImpact:
      'Expect MCQs and integrated problems testing cross-mapping between legacy rates/thresholds and s.393 table entries plus s.35 (30%/100%) disallowance.',
    doubtPrompt:
      'How do s.393(1) and s.393(2) of the Income-tax Act, 2025 structure resident goods/service TDS and non-resident withholding compared to old ss.194C/194J/194Q/195?',
  },
  {
    id: 'dt-mat-2026-update',
    paper: 'dt',
    tag: 'Corporate Tax Update',
    title: 'MAT s.206 moved to 14% final tax & 25% brought-forward credit cap',
    effectiveFrom: 'Tax Year 2026–27 (Budget 2026 / Act 2025)',
    statutoryRefs: 'Income-tax Act, 2025 · s.200 (22% Regime), s.206 (MAT)',
    priorPosition:
      'MAT under s.115JB levied 15% on Book Profit with full MAT credit carry-forward (15 years) under old regime, and zero MAT credit portability when shifting to 22% s.115BAA.',
    newPosition2026:
      'The 2026 framework converts MAT under s.206 into a final tax at 14% (reduced from 15%; 9% for IFSC units) without generating new future credit, while allowing brought-forward MAT credit accumulated up to 31 March 2026 to be set off in the new corporate regime up to 25% (1/4th) of annual tax liability.',
    examImpact:
      'High-probability corporate tax computation trap: test old-to-new regime migration math where accumulated MAT credit up to FY 2025–26 partially offsets s.200 22% tax.',
    doubtPrompt:
      'How should a domestic company migrating to the 22% corporate regime (s.200) compute and restrict its pre-April 2026 MAT credit under the 2026 14%-MAT & 25%-setoff framework?',
  },
  {
    id: 'dt-buyback-dividend-npo',
    paper: 'dt',
    tag: 'Capital Flows & Trusts',
    title: 'Buybacks taxed as Deemed Dividend & Unified NPO Chapter',
    effectiveFrom: 'Oct 2024 (Buybacks) & Apr 2026 (NPO Consolidation)',
    statutoryRefs: 'Income-tax Act, 2025 · s.2(40)(f), s.92, ss.332–355 (NPOs)',
    priorPosition:
      'Company paid 23.296% buyback tax under s.115QA (exempt for shareholder); trusts were governed across split regimes (s.10(23C) vs ss.11–13 & s.115TD).',
    newPosition2026:
      'Share buyback proceeds are taxed entirely as Deemed Dividend in the shareholder’s hands (s.2(40)(f)) with zero deduction for original share cost; the cost basis triggers a separate Capital Loss usable against other capital gains. Charitable entities now follow a single unified Registered NPO chapter (ss.332–355).',
    examImpact:
      'Practise computing shareholder-level post-tax returns on share buyback vs open-market sale, and NPO registration/accreted-income exit tax triggers.',
    doubtPrompt:
      'Walk through the exact Income-tax computation for an Indian resident shareholder participating in a listed company buyback under s.2(40)(f), including TDS and capital loss carry-forward.',
  },
  {
    id: 'idt-gst-s74a',
    paper: 'idt',
    tag: 'Adjudication Overhaul',
    title: 'Unified Section 74A replaces s.73 (Non-Fraud) vs s.74 (Fraud) split',
    effectiveFrom: 'FY 2024–25 onwards (Finance (No. 2) Act 2024)',
    statutoryRefs: 'CGST Act · s.74A, s.73, s.74',
    priorPosition:
      'Different SCN deadlines and order limitation periods applied: 3 years from annual return due date for s.73 non-fraud vs 5 years for s.74 fraud/suppression.',
    newPosition2026:
      'For FY 2024–25 onwards, unified s.74A prescribes a common 42-month SCN issuance limit (from annual return due date) and 12-month order deadline (+6 months extendable) regardless of fraud intent. Penalty differentiates intent: 10% (or ₹10k) for non-fraud vs 100% (with 15%/25%/50% prompt-payment relief) for fraud.',
    examImpact:
      'Check the financial year in every GST demand question: ≤ FY 2023–24 applies s.73/74; ≥ FY 2024–25 requires s.74A timelines and penalty concessions (including 60-day extended prompt-payment window).',
    doubtPrompt:
      'Compare GST adjudication deadlines and reduced penalty windows under legacy s.73/74 (up to FY 2023-24) versus unified s.74A (FY 2024-25 onwards) with a worked timeline example.',
  },
  {
    id: 'idt-safari-retreats-17-5',
    paper: 'idt',
    tag: 'ITC Construction Ruling',
    title: 'Safari Retreats "plant or machinery" functionality test & s.17(5)(d) amendment',
    effectiveFrom: 'SC Judgment Oct 2024 & Retrospective Finance Act 2025 Amendment',
    statutoryRefs: 'CGST Act · s.17(5)(c), s.17(5)(d) & Explanation',
    priorPosition:
      'Tax authorities uniformly denied ITC on steel, cement, and construction works for commercial malls, hotels, and warehouses built for taxable leasing.',
    newPosition2026:
      'The Supreme Court upheld constitutional validity of s.17(5)(c)/(d) while distinguishing "plant or machinery" from "plant and machinery", ruling a building essential to supplying rental services can qualify as "plant" under a fact-based functionality test. Finance Act 2025 subsequently moved to retrospectively substitute "plant or machinery" with "plant and machinery" to restrict commercial building claims.',
    examImpact:
      'Explain both limbs cleanly in CA Final IDT: (1) SC’s Safari Retreats ratio & functionality test, and (2) legislative retrospective amendment reversing the reading-down relief.',
    doubtPrompt:
      'How should a commercial REIT evaluate ITC eligibility on mall construction inputs under CGST s.17(5)(d) given the Supreme Court Safari Retreats ruling and Finance Act 2025 retrospective amendment?',
  },
  {
    id: 'idt-isd-rule28-2',
    paper: 'idt',
    tag: 'Multi-State Compliance',
    title: 'Mandatory ISD (s.20) for common services & Rule 28(2) Corporate Guarantee relief',
    effectiveFrom: 'Effective 1 April 2025 (ISD) & Clarified Rule 28(2)',
    statutoryRefs: 'CGST Act · s.2(61), s.20 · CGST Rule 28(2)',
    priorPosition:
      'Input Service Distributor (ISD) registration was optional, allowing companies to choose cross-charge vs ISD; corporate guarantees triggered 1% tax uncertainty even on exports/full-ITC recipients.',
    newPosition2026:
      'ISD registration and distribution in proportion to state turnover are MANDATORY from 1 April 2025 for third-party common input services attributable to distinct GSTINs (including RCM services under s.9(3)/(4)). Under Rule 28(2), 1% per-annum corporate guarantee valuation applies prospectively to domestic related parties, with invoice value (even ₹Nil) acceptable if recipient enjoys full ITC (and excluded for foreign entity guarantees).',
    examImpact:
      'Always separate internally generated HO support (Cross-Charge under s.25) from third-party common invoices (Mandatory ISD under s.20) in multi-branch GST problems.',
    doubtPrompt:
      'Distinguish when a pan-India group must use Mandatory ISD (s.20) versus Cross-Charge for HO common expenses, and apply Rule 28(2) to holding-subsidiary bank guarantees.',
  },
  {
    id: 'fr-indas1-covenants',
    paper: 'fr',
    tag: 'Balance Sheet Classification',
    title: 'Ind AS 1: Classification of Liabilities with Covenants & Future Conditions',
    effectiveFrom: 'MCA Ind AS Amendment (Effective FY 2024–25 onwards)',
    statutoryRefs: 'Ind AS 1 (Presentation of Financial Statements) · Ind AS 10',
    priorPosition:
      'Ambiguity existed on whether covenants tested only AFTER the reporting date (e.g., 30 June) prevented non-current classification on 31 March.',
    newPosition2026:
      'ONLY covenants that an entity must comply with ON OR BEFORE the reporting date affect current vs non-current classification. Covenants tested after year-end do NOT make a loan current at 31 March, even if likely to be breached later—instead, entity must disclose covenant terms, carrying amount, and breach risk in notes. An existing 31 March breach still makes debt Current unless a formal 12-month waiver is received on or before 31 March.',
    examImpact:
      'Watch the exact testing date vs breach date! Waiver received in April (before Board approval) remains a non-adjusting event under Ind AS 10, keeping the liability Current.',
    doubtPrompt:
      'Under amended Ind AS 1, how does a covenant tested on 30 June differ in 31 March balance-sheet classification from a covenant breached on 31 March with an April bank waiver?',
  },
  {
    id: 'fr-indas7-supplier-finance',
    paper: 'fr',
    tag: 'Cash Flow Transparency',
    title: 'Ind AS 7 & Ind AS 107: Supplier Finance Arrangements (Reverse Factoring)',
    effectiveFrom: 'MCA Ind AS Amendment (Effective FY 2024–25 / 2025–26)',
    statutoryRefs: 'Ind AS 7 · Ind AS 107 · Working Capital & Financing Classification',
    priorPosition:
      'Companies routinely kept supply-chain / reverse-factoring programmes buried inside routine Trade Payables and Operating Cash Flows without uniform disclosures.',
    newPosition2026:
      'Entities must disclose in aggregate: (1) terms & conditions of supplier finance arrangements, (2) carrying amount and balance-sheet line items (trade payables vs borrowings), (3) portion for which suppliers ALREADY received early payment from banks, (4) payment due-date ranges vs comparable non-financed payables, and (5) non-cash transfers between operating and financing cash flows.',
    examImpact:
      'Pairs heavily with Cash Flow statement questions (when does a trade payable become a financing borrowing?) and liquidity-risk footnote drafting.',
    doubtPrompt:
      'When does a supplier finance / reverse-factoring arrangement convert Trade Payables into Borrowings under Ind AS 1/7/109, and what mandatory Ind AS 7 & 107 disclosures now apply?',
  },
  {
    id: 'fr-indas12-21-updates',
    paper: 'fr',
    tag: 'Pillar Two & FX',
    title: 'Ind AS 12 OECD Pillar Two Exception & Ind AS 21 Lack of Exchangeability',
    effectiveFrom: 'FY 2024–25 / FY 2025–26 Reporting Cycles',
    statutoryRefs: 'Ind AS 12 (Income Taxes) · Ind AS 21 (Foreign Exchange Rates)',
    priorPosition:
      'Unclear whether multinational groups had to recognise volatile deferred taxes on anticipated 15% OECD Pillar Two GloBE top-up taxes or how to pick FX rates in restricted currencies.',
    newPosition2026:
      'Ind AS 12 grants a mandatory temporary exception from recognising/disclosing deferred taxes arising from Pillar Two GloBE top-up rules (requiring separate disclosure of current GloBE tax expense and qualitative/quantitative exposure). Ind AS 21 amendment defines when a currency lacks exchangeability and prescribes estimating the spot rate an orderly transaction would use (e.g., observable auction/parallel official market rates).',
    examImpact:
      'Critical short-note and case-adjustment area in Paper 1 FR & Paper 6 IBS for MNE groups operating across multiple tax jurisdictions.',
    doubtPrompt:
      'Explain how the Ind AS 12 Pillar Two exception protects financial statements from deferred-tax distortion while preserving disclosure transparency.',
  },
  {
    id: 'audit-rule11g-trail',
    paper: 'audit',
    tag: 'Statutory Reporting',
    title: 'Companies (Audit & Auditors) Rule 11(g): Mandatory Edit-Log Audit Trail',
    effectiveFrom: 'Mandatory Reporting across FY 2023–24, 2024–25 & 2025–26 Audits',
    statutoryRefs: 'Companies Act s.143(3)(j) · Rule 11(g) · ICAI Implementation Guide',
    priorPosition:
      'Accounting software edit logs were optional/deferred until FY 2023–24, with initial confusion on database-level vs application-level logs and preservation.',
    newPosition2026:
      'Every company using accounting software must operate a daily non-disableable edit log feature across BOTH application and underlying database layers throughout the financial year and preserve logs per s.128 (8 years). Statutory auditors must affirmatively verify and report under Rule 11(g) whether the trail operated continuously without tampering—issuing factual adverse/modified comments if disabled for any sub-ledger or period.',
    examImpact:
      'High-frequency exam scenario: ERP audit trail switched off at database level or during migration—state exact Rule 11(g) reporting wording and impact on SA 315/330 ITGCs.',
    doubtPrompt:
      'An ERP client enabled application-level edit logs only from July and kept database-level audit logs off to save storage. How should the statutory auditor report under Rule 11(g)?',
  },
  {
    id: 'audit-brsr-esg-nfra',
    paper: 'audit',
    tag: 'ESG & NFRA Standards',
    title: 'SEBI BRSR Core Reasonable Assurance & NFRA EQCR Enforcement',
    effectiveFrom: 'Phased Top 150 → 250 → 500 Listed Entities (FY 2024–26) & NFRA Circulars',
    statutoryRefs: 'SEBI LODR Reg 34(2)(f) · SAE 3000 / ICAI SRS 3410 · SQC 1 / SA 220',
    priorPosition:
      'Sustainability reporting was largely narrative BRSR disclosure without mandatory third-party assurance across value-chain partners.',
    newPosition2026:
      'SEBI mandates Reasonable Assurance on 9 KPIs of BRSR Core (GHG Scope 1/2, water, waste, gender/safety, wage intensity) phased from Top 150 to Top 250/500 listed entities, extending progressively to value-chain disclosures. Simultaneously, NFRA inspections enforce documented Engagement Quality Control Reviews (EQCR), zero s.144 prohibited non-audit services, and independent corroboration of management estimates.',
    examImpact:
      'Distinguish Limited vs Reasonable ESG assurance conclusions under SAE 3000 and cite NFRA’s strict stance on SA 220 EQCR sign-off BEFORE audit report release.',
    doubtPrompt:
      'How does Reasonable Assurance on SEBI BRSR Core differ from Limited Assurance, and what audit documentation flaws trigger NFRA penalties under SA 220 & SQC 1?',
  },
  {
    id: 'afm-ibs-ibc-sebi-2026',
    paper: 'ibs',
    tag: 'Insolvency & Markets',
    title: 'IBC Waterfall Clarity, IBBI 2025 CIRP Norms & SEBI MF Liquidity/LODR Rules',
    effectiveFrom: '2024–2026 IBBI Regulations & SEBI Circulars',
    statutoryRefs: 'IBC s.53 · IBBI CIRP Regs · SEBI LODR Reg 30 · SEBI MF Regs',
    priorPosition:
      'Uncertainty over Rainbow Papers Crown-dues priority, undisclosed real-estate allottee transfers, and delayed RPT/event disclosures in M&A.',
    newPosition2026:
      'Paschimanchal + IBC oversight reaffirm contractual secured lenders rank above general statutory dues under s.53 unless a special statutory first-charge applies strictly as in GVAT s.48; IBBI tightened Resolution Professional project-wise resolution & avoidance-recovery tracking. SEBI enforced quantitative Reg 30 materiality thresholds (lower of 2% turnover / 2% net worth / 5% 3-yr avg PAT) and Mutual Fund swing-pricing & stress-test disclosures.',
    examImpact:
      'Essential for IBS Paper 6 boardroom cases combining stressed-debt Haircut valuation (Ind AS 109), CoC payouts, and listed-company event disclosure.',
    doubtPrompt:
      'In an IBS restructuring case, reconcile IBC s.53 Crown-dues priority after Paschimanchal with SEBI LODR Reg 30 quantitative materiality disclosure triggers.',
  },
];
