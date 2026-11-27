import type { FlashcardItem } from './flashcards.ts';

// Strictly Ind AS-Wise FR Flashcards (37 unmixed units, 2–3 cards per Ind AS)
export const FR_FLASHCARDS: FlashcardItem[] = [
  // Unit 1: Conceptual Framework
  {
    id: 'fr-c1-framework',
    paper: 'fr',
    chapterNumber: 1,
    chapterName: 'Conceptual Framework · Financial Reporting under Ind AS',
    concept: 'Fundamental vs Enhancing Qualitative Characteristics & Materiality',
    reference: 'Conceptual Framework · Paras 2.4–2.39',
    promptHint: 'When does omitting or misstating an accounting policy cross into materiality?',
    definition:
      'Relevance and Faithful Representation are the two fundamental qualitative characteristics; Comparability, Verifiability, Timeliness and Understandability enhance usefulness. Information is material if omitting, misstating or obscuring it could reasonably influence primary users’ economic decisions.',
    caseContext:
      'Used to test whether "boilerplate" disclosures or buried offshore guarantees obscure investor risk in listed group financial statements.',
    examTip: 'Materiality depends on both quantitative size AND qualitative nature (e.g., related-party loans or covenant breaches).',
  },
  {
    id: 'fr-c1-elements',
    paper: 'fr',
    chapterNumber: 1,
    chapterName: 'Conceptual Framework · Financial Reporting under Ind AS',
    concept: 'Asset/Liability Definitions, Prudence vs Neutrality & Measurement Bases',
    reference: 'Conceptual Framework · Chapters 4, 6 & 8',
    promptHint: 'Why does the Revised Conceptual Framework define Asset as a "right" rather than a physical object?',
    definition:
      'An Asset is a present economic resource (right) controlled by the entity as a result of past events with potential to produce economic benefits. Neutrality is supported by Prudence (caution under uncertainty, NOT asymmetric conservatism). Measurement chooses between Historical Cost and Current Value (Fair Value, Value in Use, Current Cost) based on cash-flow relevance.',
    caseContext:
      'Explains why leased aircraft ROU assets and spectrum licenses sit on Balance Sheets even without legal title.',
    examTip: 'Expected benefits need only have the POTENTIAL to occur—they need not be certain or even probable at definition stage.',
  },

  // Unit 2: Ind AS 1
  {
    id: 'fr-indas1-covenant',
    paper: 'fr',
    chapterNumber: 2,
    chapterName: 'Ind AS 1 · Presentation of Financial Statements',
    concept: 'Current vs Non-Current Liability Covenant Breach Carve-Out',
    reference: 'Ind AS 1 · Paras 69–76',
    promptHint: 'If a loan covenant is breached on 31 March and the bank grants a waiver on 5 April, how is it classified?',
    definition:
      'A liability is Current unless the entity has an unconditional right to defer settlement for at least 12 months after the reporting period. Under Ind AS 1 (Indian carve-out), if a lender agrees AFTER the reporting date (before approval) not to demand payment upon breach, it remains Non-Current—provided the grace agreement is finalised before financial statement approval.',
    caseContext:
      'In stressed debt cases like DHFL and Café Coffee Day, year-end covenant breaches and late lender waivers determined whether long-term debt stayed non-current or flipped to current.',
    examTip: 'Distinguish carefully: under IAS 1 post-year-end waivers kept debt Current, whereas India’s Ind AS 1 carve-out allows Non-Current if waiver is agreed before Board approval.',
    storylineId: 'cafe-coffee-day',
  },
  {
    id: 'fr-indas1-going-concern',
    paper: 'fr',
    chapterNumber: 2,
    chapterName: 'Ind AS 1 · Presentation of Financial Statements',
    concept: 'Going Concern Assessment & Material Accounting Policy Information',
    reference: 'Ind AS 1 · Paras 25–26, 117',
    promptHint: 'What triggers mandatory disclosure of material uncertainties about Going Concern?',
    definition:
      'Management must assess ability to continue as a going concern for at least 12 months from the reporting date. Under the amended Ind AS 1, entities disclose "material accounting policy information" (transaction-specific judgements) rather than boilerplate summaries of "significant" policies.',
    caseContext:
      'Auditors and boards of distressed carriers (e.g. airline/NBFC liquidity crunches) scrutinise Ind AS 1 going-concern disclosures when net worth turns negative.',
    examTip: 'Even if Going Concern holds, any material uncertainty regarding refinancing MUST be explicitly disclosed.',
  },
  {
    id: 'fr-indas1-oci-thirdbs',
    paper: 'fr',
    chapterNumber: 2,
    chapterName: 'Ind AS 1 · Presentation of Financial Statements',
    concept: 'OCI Recycling vs Non-Recycling & Mandatory 3rd Balance Sheet',
    reference: 'Ind AS 1 · Paras 40A, 82A',
    promptHint: 'When must an entity present a third Balance Sheet as at the start of the preceding period?',
    definition:
      'OCI items must be grouped into those NEVER reclassified to P&L (revaluation surplus, defined benefit remeasurements, FVOCI equity) and those that WILL be reclassified later (FCTR, FVOCI debt, effective cash-flow hedges). A 3rd Balance Sheet (opening comparative) is mandatory when applying a retrospective policy change, restatement, or reclassification that materially affects opening balances.',
    caseContext:
      'Restatements of past financials or major Schedule III balance-sheet reclassifications trigger the 3rd opening Balance Sheet disclosure.',
    examTip: 'A 3rd Balance Sheet does NOT require repeating all comparative notes—only the affected opening statement line items and explanation.',
  },

  // Unit 3: Ind AS 2
  {
    id: 'fr-indas2-nrv',
    paper: 'fr',
    chapterNumber: 3,
    chapterName: 'Ind AS 2 · Inventories',
    concept: 'Lower of Cost & NRV and Raw Material Write-Down Exception',
    reference: 'Ind AS 2 · Paras 9, 28–33',
    promptHint: 'When is raw material NOT written down even if its replacement cost has fallen below purchase price?',
    definition:
      'Inventories are measured at lower of Cost and Net Realisable Value (NRV). Raw materials held for production are NOT written down below cost if the finished product in which they will be incorporated is expected to be sold at or above cost. NRV equals estimated selling price less estimated completion and selling costs.',
    caseContext:
      'Commodity-linked manufacturers (steel, chemicals, edible oils) facing sharp input-price drops apply the finished-goods NRV shield before writing down raw stock.',
    examTip: 'Write-downs are reversed if NRV later recovers—capped strictly at original cost.',
  },
  {
    id: 'fr-indas2-overheads',
    paper: 'fr',
    chapterNumber: 3,
    chapterName: 'Ind AS 2 · Inventories',
    concept: 'Normal Capacity Overhead Allocation, Joint Products & Cost Exclusions',
    reference: 'Ind AS 2 · Paras 12–18, 25',
    promptHint: 'How does idle plant capacity alter fixed production overhead capitalisation?',
    definition:
      'Fixed production overheads are allocated based on NORMAL capacity; unallocated overheads during abnormally low production are expensed immediately in P&L, whereas abnormally high production lowers per-unit overhead so stock isn’t carried above cost. Abnormal waste, post-production storage, admin overheads, and selling costs are always excluded. LIFO is strictly prohibited.',
    caseContext:
      'Auto OEMs and cement plants experiencing scheduled vs demand-shock shutdowns cannot park unabsorbed fixed factory depreciation in closing inventory.',
    examTip: 'Joint-product conversion costs are split on relative sales value (at split-off or completion); minor by-products are measured at NRV and deducted from main-product cost.',
  },

  // Unit 4: Ind AS 7
  {
    id: 'fr-indas7-cashflows',
    paper: 'fr',
    chapterNumber: 4,
    chapterName: 'Ind AS 7 · Statement of Cash Flows',
    concept: 'Cash Equivalents, Supplier Finance & Mandatory Interest/Dividend Rules',
    reference: 'Ind AS 7 · Paras 6–20, 31–34, 44F',
    promptHint: 'When does a liquid mutual fund or bank overdraft qualify as Cash & Cash Equivalents?',
    definition:
      'Cash equivalents are short-term (≤ 3 months maturity from acquisition), highly liquid investments with insignificant value-change risk—equity and most debt mutual funds fail due to NAV volatility. Amended Ind AS 7 requires quantitative Supplier Finance (reverse factoring) disclosures. Unlike IAS 7, Ind AS 7 mandates Interest & Dividends Paid as Financing (and Interest/Dividends Received as Investing) for non-financial entities.',
    caseContext:
      'Treasury-rich Indian corporates segregate mutual fund holdings out of Cash & Cash Equivalents, while EPC/auto OEMs disclose reverse-factoring payables under Ind AS 7.',
    examTip: 'Repayable-on-demand bank overdrafts forming an integral part of cash management sit inside Cash & Cash Equivalents; term CC limits do not.',
  },
  {
    id: 'fr-indas7-forex-noncash',
    paper: 'fr',
    chapterNumber: 4,
    chapterName: 'Ind AS 7 · Statement of Cash Flows',
    concept: 'Non-Cash Transactions, Subsidiary Acquisitions & Forex Cash Translation',
    reference: 'Ind AS 7 · Paras 25–28, 39–44',
    promptHint: 'Where do unrealised year-end FX gains on foreign currency bank balances appear in the Cash Flow Statement?',
    definition:
      'Investing and financing transactions without cash flow (e.g., acquiring PPE via Ind AS 116 lease or issuing shares in M&A) are excluded from Cash Flows and disclosed in notes. Acquiring or losing control of a subsidiary is shown as a single net line in Investing (cash paid net of cash acquired). Unrealised FX differences on cash held in foreign currency are reconciled separately at the bottom—never as Operating cash flow.',
    caseContext:
      'Tata Motors (JLR) and global IT exporters isolate unrealised exchange moves on overseas cash balances from operating cash generation.',
    examTip: 'Taxes paid are classified as Operating cash flows unless specifically identifiable with an Investing (capital gains) or Financing transaction.',
  },

  // Unit 5: Ind AS 8
  {
    id: 'fr-indas8-policies',
    paper: 'fr',
    chapterNumber: 5,
    chapterName: 'Ind AS 8 · Accounting Policies, Changes in Estimates & Errors',
    concept: 'Retrospective Policy/Error Restatement vs Prospective Estimate Change',
    reference: 'Ind AS 8 · Paras 19, 32, 42',
    promptHint: 'Is shifting depreciation from SLM to WDV a policy change or an accounting estimate change?',
    definition:
      'Voluntary accounting policy changes (permitted only if yielding reliable & more relevant info) and material prior-period errors are applied RETROSPECTIVELY (restating earliest comparative Opening Equity + comparatives). Changes in accounting estimates (useful life, depreciation method, ECL loss rate, warranty %) apply PROSPECTIVELY in current and future periods.',
    caseContext:
      'When telecom and steel firms revise tower/plant useful lives or depreciation methods, Ind AS 8 requires prospective P&L recognition rather than restating prior years.',
    examTip: 'When it is difficult to distinguish a policy change from an estimate change, Ind AS 8 mandates treating it as a change in accounting ESTIMATE.',
  },
  {
    id: 'fr-indas8-impracticable',
    paper: 'fr',
    chapterNumber: 5,
    chapterName: 'Ind AS 8 · Accounting Policies, Changes in Estimates & Errors',
    concept: 'Impracticability Exception & Issued-Not-Effective Standards Disclosure',
    reference: 'Ind AS 8 · Paras 23–25, 30–31, 43–45',
    promptHint: 'What must an entity do if historical records don’t exist to restate a 5-year-old error?',
    definition:
      'When retrospective application or restatement is impracticable (cannot be done after making every reasonable effort—without using hindsight), apply the change/correction from the earliest period practicable (which may be the start of the current period). Entities must also disclose new Ind AS amendments issued by MCA that are not yet effective and their known/reasonably estimable impact.',
    caseContext:
      'Statutory auditors flag missing Para 30 disclosures whenever listed companies ignore upcoming Ind AS amendments in their annual reports.',
    examTip: 'Initial adoption of a revaluation policy for PPE/Intangibles is governed prospectively by Ind AS 16/38—NOT retrospectively under Ind AS 8!',
  },

  // Unit 6: Ind AS 10
  {
    id: 'fr-indas10-events',
    paper: 'fr',
    chapterNumber: 6,
    chapterName: 'Ind AS 10 · Events after the Reporting Period',
    concept: 'Adjusting vs Non-Adjusting Events & Going Concern Override',
    reference: 'Ind AS 10 · Paras 8–16',
    promptHint: 'How do you separate a post-31 March court verdict from a post-31 March factory fire?',
    definition:
      'Adjusting events provide evidence of conditions EXISTING at 31 March (customer insolvency confirming bad receivable, settlement of year-end litigation, discovery of prior-year fraud). Non-adjusting events reflect new post-year-end conditions (fire, post-year-end market plunge, M&A, proposed equity dividends—no liability at 31 March). Material non-adjusting events are disclosed.',
    caseContext:
      'A post-March 31 regulatory action (such as an RBI supervisory restriction or tax order) must be analysed for whether the underlying non-compliance existed at 31 March.',
    examTip: 'Exception (Para 14): if a non-adjusting event destroys Going Concern after 31 March, financial statements MUST shift off going-concern basis.',
  },
  {
    id: 'fr-indas10-appa',
    paper: 'fr',
    chapterNumber: 6,
    chapterName: 'Ind AS 10 · Events after the Reporting Period',
    concept: 'Appendix A · Distribution of Non-Cash Assets to Owners (Demerger Spin-Off)',
    reference: 'Ind AS 10 · Appendix A (IFRIC 17)',
    promptHint: 'How is a non-common-control distribution of subsidiary shares or property to shareholders measured?',
    definition:
      'When an entity declares a non-cash dividend/distribution to owners outside common control, it recognises a Dividend Payable at the FAIR VALUE of the assets to be distributed when appropriately authorised and no longer at entity’s discretion. Upon settlement, any difference between the asset’s carrying amount and dividend payable is recognised in P&L.',
    caseContext:
      'Used in non-common-control corporate spin-offs (like listed conglomerate distributions to public shareholders) alongside Ind AS 105.',
    examTip: 'Appendix A does NOT apply if the same ultimate controlling party controls the asset both before and after distribution (common control).',
    storylineId: 'jio-financial',
  },

  // Unit 7: Ind AS 12
  {
    id: 'fr-indas12-tax',
    paper: 'fr',
    chapterNumber: 7,
    chapterName: 'Ind AS 12 · Income Taxes',
    concept: 'Balance Sheet Temporary Differences & Business Combination DTL',
    reference: 'Ind AS 12 · Paras 15–24, 66',
    promptHint: 'Why does fair-value step-up in an acquisition create Deferred Tax Liability and higher Goodwill?',
    definition:
      'Deferred tax arises on temporary differences between carrying amount and tax base. In a business combination, stepping up acquired PPE or intangibles to fair value without altering their tax base creates a Taxable Temporary Difference → DTL, reducing identifiable net assets and increasing Goodwill. No DTL is recognised on initial recognition of Goodwill itself.',
    caseContext:
      'In tax-neutral mergers/demergers under Income-tax Act, 2025 s.2(35)/s.70 where assets are revalued for accounting but keep old WDV tax base, material DTL arises.',
    examTip: 'DTA on unused tax losses/unabsorbed depreciation requires convincing evidence of future taxable profits (tax planning opportunities or reversing DTLs).',
  },
  {
    id: 'fr-indas12-leases-subs',
    paper: 'fr',
    chapterNumber: 7,
    chapterName: 'Ind AS 12 · Income Taxes',
    concept: 'Single-Transaction Deferred Tax Amendment & Unremitted Subsidiary Profits',
    reference: 'Ind AS 12 · Paras 15(b), 38–44',
    promptHint: 'Do you recognise Deferred Tax separately on an Ind AS 116 Right-of-Use Asset and Lease Liability?',
    definition:
      'Amended Ind AS 12 narrows the Initial Recognition Exemption: transactions giving rise to EQUAL taxable and deductible temporary differences (e.g., Ind AS 116 ROU Asset & Lease Liability, Ind AS 16 decommissioning asset & liability) MUST recognise gross DTL and DTA separately! Outside basis differences in subsidiaries/JVs are exempt from DTL ONLY if parent controls dividend timing AND non-reversal is probable.',
    caseContext:
      'Groups holding profitable foreign subsidiaries (like Tata Motors–JLR) avoid DTL on undistributed foreign earnings only when indefinite reinvestment is demonstrated.',
    examTip: 'Check DTA/DTL presentation: always Non-Current on the Ind AS Balance Sheet, and offset ONLY if legally enforceable right exists under the same tax authority.',
  },
  {
    id: 'fr-indas12-uncertain',
    paper: 'fr',
    chapterNumber: 7,
    chapterName: 'Ind AS 12 · Income Taxes',
    concept: 'Appendix C Uncertainty Over Income Tax Treatments & Tax Rate Changes',
    reference: 'Ind AS 12 · Paras 47, 58 · Appendix C (IFRIC 23)',
    promptHint: 'How do you measure an uncertain tax deduction disputed by tax authorities?',
    definition:
      'Under Appendix C, assume tax authorities WILL examine amounts with 100% full knowledge (zero detection risk discount). If it is probable (>50%) the authority will accept the treatment, book tax consistently; if NOT probable, reflect uncertainty using the Most Likely Amount (binary outcome) or Expected Value (range of outcomes). Deferred tax follows the underlying item (P&L, OCI, or Equity) at substantively enacted tax rates.',
    caseContext:
      'Corporates disputing goodwill depreciation, section 35/14A disallowances, or Transfer Pricing markups apply Appendix C for tax provisioning.',
    examTip: 'When a company shifts to a lower tax regime (e.g., 22% s.200), opening DTL/DTA balances MUST be remeasured immediately at the enacted lower rate.',
  },

  // Unit 8: Ind AS 16
  {
    id: 'fr-indas16-ppe',
    paper: 'fr',
    chapterNumber: 8,
    chapterName: 'Ind AS 16 · Property, Plant and Equipment',
    concept: 'Component Accounting, Decommissioning Liability & Revaluation Surplus',
    reference: 'Ind AS 16 · Paras 16, 39, 43',
    promptHint: 'How are major aircraft engine overhauls and site-restoration obligations accounted for?',
    definition:
      'Each significant part of PPE with a different useful life or consumption pattern (e.g., aircraft airframe vs engines, furnace linings) is depreciated separately, and replaced carrying amounts are derecognised. Initial cost includes PV of unavoidable dismantling/restoration obligations (credited to Ind AS 37 provision). Revaluation gains go to OCI (Revaluation Surplus) unless reversing a prior P&L impairment.',
    caseContext:
      'Aviation carriers like Air India and power/mining companies capitalise major inspection/overhaul components and derecognise remaining carrying amount of replaced parts.',
    examTip: 'Subsequent unwinding of the decommissioning discount hits P&L Finance Cost, whereas future estimate changes adjust the asset cost under Appendix A of Ind AS 16.',
    storylineId: 'air-india',
  },
  {
    id: 'fr-indas16-amendments',
    paper: 'fr',
    chapterNumber: 8,
    chapterName: 'Ind AS 16 · Property, Plant and Equipment',
    concept: 'Proceeds Before Intended Use Amendment & Commercial Substance Exchanges',
    reference: 'Ind AS 16 · Paras 20A, 24–26',
    promptHint: 'How are trial-run test sales accounted for during plant commissioning?',
    definition:
      'Amended Ind AS 16 (Para 20A) PROHIBITS deducting proceeds from selling trial-run items produced while testing PPE before intended use from asset cost—sale proceeds AND production cost of those items go directly to P&L (revenue & Ind AS 2 inventory cost). Non-monetary asset exchanges are measured at Fair Value unless the exchange lacks commercial substance or neither fair value is reliably measurable.',
    caseContext:
      'Newly commissioned steel, refinery, and chemical plants in India can no longer net pre-commercialisation trial output against CWIP.',
    examTip: 'Remember: costs of testing whether the asset is functioning properly remain capitalisable, ONLY the net trial-output sales move to P&L.',
  },
  {
    id: 'fr-indas16-depr-derecog',
    paper: 'fr',
    chapterNumber: 8,
    chapterName: 'Ind AS 16 · Property, Plant and Equipment',
    concept: 'Depreciation Commencement, Idle PPE & Revaluation Reserve Transfer',
    reference: 'Ind AS 16 · Paras 41, 55, 62A',
    promptHint: 'Does depreciation stop when a factory sits temporarily idle for 4 months?',
    definition:
      'Depreciation begins when PPE is available for use (in location and condition needed by management) and does NOT cease when an asset becomes idle unless units-of-production method is used (zero output → zero charge). Revenue-based depreciation is PROHIBITED for PPE. Revaluation surplus may be transferred to Retained Earnings progressively as used or on derecognition—NEVER through P&L.',
    caseContext:
      'Companies facing temporary plant shutdowns or seasonal demand pauses must continue charging time-based depreciation to P&L.',
    examTip: 'If residual value exceeds or equals carrying amount due to market price rises, depreciation charge becomes ZERO (never negative).',
  },

  // Unit 9: Ind AS 19
  {
    id: 'fr-indas19-emp',
    paper: 'fr',
    chapterNumber: 9,
    chapterName: 'Ind AS 19 · Employee Benefits',
    concept: 'Defined Benefit P&L vs OCI Remeasurements & Asset Ceiling',
    reference: 'Ind AS 19 · Paras 57–65, 120',
    promptHint: 'Where do actuarial gains/losses go, and can they ever be recycled back to Profit & Loss?',
    definition:
      'For Defined Benefit plans (gratuity, pension), Current Service Cost, Past Service Cost (recognised IMMEDIATELY on plan amendment/curtailment—even if unvested), and Net Interest on net defined benefit liability/asset go to P&L. Remeasurements (actuarial gains/losses, actual return minus interest income) go to OCI and are NEVER recycled to P&L.',
    caseContext:
      'Following merger integration or statutory wage-code gratuity revisions, any retrospective benefit increase hits P&L immediately as Past Service Cost.',
    examTip: 'If plan assets exceed DBO (surplus), cap the recognised Net Defined Benefit Asset at the PV of future refunds/contribution reductions (Asset Ceiling).',
  },
  {
    id: 'fr-indas19-short-term',
    paper: 'fr',
    chapterNumber: 9,
    chapterName: 'Ind AS 19 · Employee Benefits',
    concept: 'Short-Term vs Other Long-Term Leave & Termination Benefits Trigger',
    reference: 'Ind AS 19 · Paras 11–18, 155, 165',
    promptHint: 'When are accumulated earned leaves treated as Other Long-Term Employee Benefits, and where do their actuarial changes go?',
    definition:
      'Short-term benefits are expected to be settled wholly within 12 months after the end of the annual period (undiscounted). Accumulating compensated absences NOT expected to be wholly settled within 12 months classify as Other Long-Term Benefits (discounted using government/high-quality bond yields, with ALL actuarial gains/losses going to P&L, NOT OCI!). Termination benefits are recognised ONLY at the earlier of when offer cannot be withdrawn or Ind AS 37 restructuring recognition.',
    caseContext:
      'IT services and banking employers classify encashable privilege leave pools beyond 12 months as Other Long-Term Benefits with P&L actuarial sensitivity.',
    examTip: 'Big exam trap: Actuarial gains/losses go to OCI ONLY for Post-Employment Defined Benefit plans—for Other Long-Term benefits (long-term leave/sabbaticals) they hit P&L!',
  },

  // Unit 10: Ind AS 20
  {
    id: 'fr-indas20-grants',
    paper: 'fr',
    chapterNumber: 10,
    chapterName: 'Ind AS 20 · Accounting for Government Grants',
    concept: 'Asset-Related Grant Presentation & Below-Market Government Loan Benefit',
    reference: 'Ind AS 20 · Paras 10A, 24–32',
    promptHint: 'How are PLI subsidies or interest-free government loans recognised in financial statements?',
    definition:
      'Grants are recognised when reasonable assurance exists that conditions will be met and the grant will be received. Asset-related grants may either be presented as Deferred Income (amortised over useful life) OR deducted from the carrying amount of the asset. Below-market government loans measure the subsidy (cash proceeds minus Ind AS 109 fair value at market interest rate) as an Ind AS 20 grant.',
    caseContext:
      'EV, semiconductor, and telecom equipment makers receiving Indian PLI incentives must match grant amortisation to the period related Capex/production costs are expensed.',
    examTip: 'Remember that the 2018 MCA amendment restored the option to deduct asset-related grants directly from asset cost alongside Deferred Income.',
  },
  {
    id: 'fr-indas20-repayment',
    paper: 'fr',
    chapterNumber: 10,
    chapterName: 'Ind AS 20 · Accounting for Government Grants',
    concept: 'Non-Monetary Grants & Repayment of Income vs Asset Grants',
    reference: 'Ind AS 20 · Paras 23, 32',
    promptHint: 'How is repayment of an asset-related grant treated when the entity deducted it from PPE cost?',
    definition:
      'Non-monetary government grants (e.g., land or equipment transferred free/concessional) may be recorded at FAIR VALUE (with asset and grant at fair value) OR at nominal value. Repayment of a grant is accounted for as a change in accounting estimate: for income grants, debit unamortised deferred credit first then P&L; for asset grants, increase asset carrying amount (or reduce deferred income) and charge cumulative catch-up depreciation immediately in P&L.',
    caseContext:
      'State industrial land allotments clawed back for missed employment/export milestones require immediate cumulative depreciation catch-up under Ind AS 20.',
    examTip: 'Never forget the cumulative extra depreciation catch-up in current P&L when an asset grant repayment increases carrying value!',
  },

  // Unit 11: Ind AS 21
  {
    id: 'fr-indas21-forex',
    paper: 'fr',
    chapterNumber: 11,
    chapterName: 'Ind AS 21 · Effects of Changes in Foreign Exchange Rates',
    concept: 'Monetary vs Non-Monetary Items & Appendix B Foreign Advances',
    reference: 'Ind AS 21 · Paras 23–28, Appendix B',
    promptHint: 'When a company pays a USD advance for machinery on 1 Jan and receives the machine on 1 Mar, which exchange rate fixes PPE cost?',
    definition:
      'At reporting date, foreign-currency monetary items (cash, receivables, loans) retranslate at closing spot rate through P&L; non-monetary items at historical cost retain transaction-date rate. Under Appendix B (IFRIC 22), when consideration is paid or received in advance, the transaction date for the related asset/revenue is the date the NON-MONETARY prepayment/contract liability was initially recognised—advance is NOT retranslated.',
    caseContext:
      'Airlines and EPC importers paying USD/EUR pre-delivery advances fix machinery/inventory cost at the advance-payment FX rate rather than delivery-date rate.',
    examTip: 'If non-monetary PPE/equity investment is measured at Fair Value (e.g., FVOCI equity), its closing FX translation goes to OCI alongside the fair value change.',
  },
  {
    id: 'fr-indas21-subsidiary',
    paper: 'fr',
    chapterNumber: 11,
    chapterName: 'Ind AS 21 · Effects of Changes in Foreign Exchange Rates',
    concept: 'Foreign Operation Translation (FCTR), Goodwill FX & Net Investment Hedge',
    reference: 'Ind AS 21 · Paras 32, 39–48',
    promptHint: 'How is Goodwill arising on acquiring a foreign subsidiary translated at each year-end?',
    definition:
      'To translate a foreign operation from functional to presentation currency: translate Assets & Liabilities at closing rate, Income & Expenses at transaction/average rates, and park exchange differences in OCI (Foreign Currency Translation Reserve — FCTR). Goodwill and fair-value adjustments on acquiring a foreign operation are treated as assets/liabilities of THAT foreign operation and translated at CLOSING rate! Intra-group monetary loans forming part of net investment go to OCI in CFS.',
    caseContext:
      'Global Indian groups like Tata Motors (JLR GBP functional currency) accumulate FCTR in OCI and recycle it to P&L ONLY upon disposal/loss of control.',
    examTip: 'Watch the standalone vs CFS trap: FX gain/loss on a long-term loan receivable from a foreign subsidiary sits in P&L in Separate FS, then moves to OCI (FCTR) in Consolidated FS!',
  },
  {
    id: 'fr-indas21-exchangeability',
    paper: 'fr',
    chapterNumber: 11,
    chapterName: 'Ind AS 21 · Effects of Changes in Foreign Exchange Rates',
    concept: 'Functional Currency Hierarchy & Lack of Exchangeability Amendment',
    reference: 'Ind AS 21 · Paras 9–14, 19A',
    promptHint: 'How do you determine Functional Currency when INR billing and USD costs conflict?',
    definition:
      'Functional currency reflects the primary economic environment—prioritising (1) currency influencing sales prices and competitive regulations, and (2) currency of labour/material costs; financing and retention currencies are secondary indicators. Under the Lack of Exchangeability amendment (Para 19A), if a currency cannot be exchanged into another currency (beyond temporary administrative delay), the entity must estimate the spot rate that would have occurred in an orderly transaction and disclose financial impacts.',
    caseContext:
      'Indian IT subsidiaries and commodity affiliates operating in currency-restricted emerging markets apply Para 19A estimation.',
    examTip: 'Functional currency is NOT a policy choice—it is a fact-based determination and changes ONLY when underlying transactions/events change.',
  },

  // Unit 12: Ind AS 23
  {
    id: 'fr-indas23-borrowing',
    paper: 'fr',
    chapterNumber: 12,
    chapterName: 'Ind AS 23 · Borrowing Costs',
    concept: 'Capitalisation Window (Start, Suspension & Cessation) & Para 6(e) Forex',
    reference: 'Ind AS 23 · Paras 6(e), 17–25',
    promptHint: 'When does borrowing cost capitalisation suspend during delays vs cease permanently?',
    definition:
      'Capitalisation begins ONLY when ALL 3 conditions co-exist: expenditure is incurred, borrowing costs are incurred, and active preparation activities are underway. Suspend capitalisation during extended interruptions of active development (strike/funding halt—NOT routine technical curing or predictable monsoons). Cease when substantially all activities to prepare the asset (or completed part) are ready. Under Para 6(e), FX losses on foreign borrowings qualify up to the interest-rate differential vs local-currency borrowing.',
    caseContext:
      'Metro, highway, and greenfield manufacturing capex must halt capitalisation during long regulatory/environmental stay orders.',
    examTip: 'Watch the Para 6(e) cap: if USD loan costs 4% + 5% FX loss = 9%, and equivalent INR borrowing costs 8%, capitalise ONLY 4% + 4% = 8% (excess 1% goes to P&L); subsequent FX gain reverses up to prior capitalised FX loss.',
  },
  {
    id: 'fr-indas23-pool',
    paper: 'fr',
    chapterNumber: 12,
    chapterName: 'Ind AS 23 · Borrowing Costs',
    concept: 'Specific Borrowings Net Income vs General Pool Capitalisation Rate',
    reference: 'Ind AS 23 · Paras 12–15',
    promptHint: 'How do you calculate the weighted-average capitalisation rate for general borrowings?',
    definition:
      'For specific project borrowings, capitalise actual borrowing costs less any investment income earned from temporarily investing surplus unspent funds. For general borrowings, compute the weighted-average borrowing rate across all non-specific borrowings outstanding during the period (EXCLUDING specific borrowings while the qualifying asset isn’t yet complete—unless those specific loans remain outstanding AFTER asset completion, in which case they join the general pool!) and apply to weighted-average expenditure.',
    caseContext:
      'Large conglomerates using centralised corporate treasury pools allocate general WACD across multi-plant CWIP.',
    examTip: 'Total borrowing costs capitalised in any period can NEVER exceed actual borrowing costs incurred by the entity during that period.',
  },

  // Unit 13: Ind AS 24
  {
    id: 'fr-indas24-related',
    paper: 'fr',
    chapterNumber: 13,
    chapterName: 'Ind AS 24 · Related Party Disclosures',
    concept: 'Identifying Related Parties, Common Director Trap & Substance Over Form',
    reference: 'Ind AS 24 · Paras 9–11',
    promptHint: 'Are two entities with a common non-executive director or a customer buying 60% of output related parties?',
    definition:
      'Related parties cover parent/subsidiaries, associates/JVs (and subsidiaries of associates/JVs!), KMP and close family members, post-employment benefit plans, and entities controlled/significantly influenced by KMP or close family. Two entities are NOT related merely because they share ONE common director (unless that director holds control/significant influence in both), nor are two co-venturers, major customers, or lenders alone.',
    caseContext:
      'SEBI/forensic reviews in corporate governance crises frequently uncover undisclosed circular transactions routed through promoter-controlled shell entities.',
    examTip: 'Two entities where a KMP has Control in one and Significant Influence in the other ARE related parties under Para 9(b)(vi)!',
  },
  {
    id: 'fr-indas24-disclosures',
    paper: 'fr',
    chapterNumber: 13,
    chapterName: 'Ind AS 24 · Related Party Disclosures',
    concept: 'KMP Compensation Split, Arm’s Length Claim & Govt-Related Exemption',
    reference: 'Ind AS 24 · Paras 17–27',
    promptHint: 'When can an entity avoid disclosing every routine transaction with another PSU?',
    definition:
      'Disclose Parent/Ultimate Controlling Party even if zero transactions occurred. KMP compensation must be disclosed in total AND split into 5 buckets (short-term, post-employment, other long-term, termination, share-based payments)—including fees paid to a management entity providing KMP services. Government-related entities get partial exemption from detailed disclosures with fellow PSUs, disclosing only govt name and significant transaction nature/size.',
    caseContext:
      'Listed PSUs (NTPC, ONGC, SBI) rely on Para 25 exemptions for routine electricity/banking dealings with other state-owned bodies.',
    examTip: 'State that transactions were at "arm’s length" ONLY if such terms can be demonstrably substantiated—never as boilerplate!',
  },

  // Unit 14: Ind AS 27
  {
    id: 'fr-indas27-separate',
    paper: 'fr',
    chapterNumber: 14,
    chapterName: 'Ind AS 27 · Separate Financial Statements',
    concept: 'Three Measurement Options in Standalone Books & Dividend Recognition',
    reference: 'Ind AS 27 · Paras 10–13',
    promptHint: 'Can a parent measure Subsidiary A at Cost and Subsidiary B at FVTPL in Separate FS?',
    definition:
      'In Separate Financial Statements, investments in subsidiaries, joint ventures, and associates are accounted for: (1) at Cost, (2) per Ind AS 109 (FVTPL/FVOCI), or (3) using the Equity Method—applied CONSISTENTLY by category (e.g., all subsidiaries at Cost, associates at Ind AS 109). Dividends from investees go to P&L when right to receive is established (or reduce carrying value under Equity Method).',
    caseContext:
      'Holding companies restructuring group verticals must ensure dividend distributions and intragroup reorganisations follow Ind AS 27 category consistency.',
    examTip: 'Under the Cost option, whenever a subsidiary’s carrying value exceeds recoverable amount (e.g. post huge dividend payout), perform an Ind AS 36 impairment test!',
  },
  {
    id: 'fr-indas27-newparent',
    paper: 'fr',
    chapterNumber: 14,
    chapterName: 'Ind AS 27 · Separate Financial Statements',
    concept: 'Para 13 Group Reorganisation (Inserting a New Holding Company)',
    reference: 'Ind AS 27 · Para 13',
    promptHint: 'At what value does a newly formed TopCo record an existing operating parent when inserted above it?',
    definition:
      'When an entity reorganises its group by establishing a New Parent above an existing Parent (preserving identical asset/liability ownership proportions and equity immediately before and after), and the New Parent accounts for investment in Original Parent at Cost, the New Parent measures initial cost at the carrying amount of its share of Equity Items shown in Original Parent’s Separate FS at reorganisation date (Para 13).',
    caseContext:
      'Used when Indian conglomerates insert a new listed holding company above operating subsidiaries via NCLT share-swap schemes.',
    examTip: 'Notice Para 13 measures investment at Original Parent’s SEPARATE equity carrying amount—not fair value!',
  },

  // Unit 15: Ind AS 28
  {
    id: 'fr-indas28-associates',
    paper: 'fr',
    chapterNumber: 15,
    chapterName: 'Ind AS 28 · Investments in Associates and Joint Ventures',
    concept: 'Equity Method Mechanics, Embedded Goodwill & Unrealised Profit Elimination',
    reference: 'Ind AS 28 · Paras 10, 26–32',
    promptHint: 'How is Goodwill shown under the Equity Method, and how are inter-company inventory profits eliminated?',
    definition:
      'Significant influence (presumed ≥ 20% voting power, including potential rights) triggers Equity Method: start at cost, adjust for share of post-acquisition profit/loss & OCI, deduct dividends, and adjust for fair-value step-up amortisation. Embedded goodwill is NOT separately presented or amortised; any bargain-purchase excess is recognised immediately in P&L! Unrealised gains/losses on upstream/downstream sales are eliminated ONLY to the extent of the investor’s ownership %.',
    caseContext:
      'Strategic corporate joint ventures (like Reliance–Disney’s joint media platform or ITC retaining 40% in ITC Hotels) apply Ind AS 28 Equity Method in consolidated accounts.',
    examTip: 'Upstream vs Downstream elimination: eliminate ONLY investor’s % share of profit (unlike 100% in Ind AS 110 subsidiaries), and check impairment indicators if loss-making.',
    storylineId: 'reliance-disney',
  },
  {
    id: 'fr-indas28-losses',
    paper: 'fr',
    chapterNumber: 15,
    chapterName: 'Ind AS 28 · Investments in Associates and Joint Ventures',
    concept: 'Excess Losses Beyond Zero, Long-Term Interests & Discontinuing Equity Method',
    reference: 'Ind AS 28 · Paras 14A, 22, 38–39',
    promptHint: 'What happens when an associate’s losses exceed the equity investment carrying value, and a preference-share loan exists?',
    definition:
      'Once the investor’s share of losses reduces the ordinary equity carrying amount to zero, additional losses eat into OTHER long-term interests forming part of the net investment (e.g., long-term loans/preference shares—AFTER applying Ind AS 109 ECL first under Para 14A!). Beyond zero net investment, stop booking losses unless legal/constructive obligations exist. Losing significant influence triggers remeasuring retained stake to Fair Value with P&L gain/loss.',
    caseContext:
      'Telecom/infrastructure JVs funded with promoter subordinated loans apply Para 14A ordering: Ind AS 109 ECL on loans first, then Ind AS 28 loss absorption.',
    examTip: 'If an associate becomes an Ind AS 109 financial asset (say stake drops to 10%), recycle prior OCI items (like FCTR) on the SAME basis as if the associate directly sold those assets.',
  },

  // Unit 16: Ind AS 32
  {
    id: 'fr-indas32-presentation',
    paper: 'fr',
    chapterNumber: 16,
    chapterName: 'Ind AS 32 · Financial Instruments: Presentation',
    concept: 'Fixed-for-Fixed Test, Compound Instruments & Foreign-Currency Convertible Carve-Out',
    reference: 'Ind AS 32 · Paras 11, 16, 28',
    promptHint: 'How do Indian FCCBs differ from IAS 32 under Ind AS 32’s Fixed-for-Fixed carve-out?',
    definition:
      'Equity requires NO contractual obligation to deliver cash/financial assets AND settlement in own shares passes "fixed-for-fixed" (fixed cash for fixed number of own shares). Compound instruments (convertible debentures) split Day-1 Liability at PV of equivalent non-convertible debt and residual to Equity. Under India’s Ind AS 32 carve-out, a conversion option in a FOREIGN currency convertible bond (FCCB) is still Equity if fixed foreign cash converts into fixed shares!',
    caseContext:
      'PE/VC preference shares carrying down-round antidilution ratchets or guaranteed IRR buybacks fail fixed-for-fixed and classify as Financial Liability—unlike FCCBs covered by the Indian carve-out.',
    examTip: 'Remember that Transaction Costs on compound instruments split pro-rata between Liability (adjusts EIR) and Equity (deducted from Equity).',
  },
  {
    id: 'fr-indas32-puttable',
    paper: 'fr',
    chapterNumber: 16,
    chapterName: 'Ind AS 32 · Financial Instruments: Presentation',
    concept: 'Puttable Instruments Exception, Contingent Settlement & Treasury Shares',
    reference: 'Ind AS 32 · Paras 16A–16D, 25, 33',
    promptHint: 'Why can mutual-fund units or partnership capital classify as Equity despite investor redemption rights?',
    definition:
      'Puttable instruments (and instruments obligating net-asset distribution on liquidation) normally fail equity rules because the holder can demand cash—yet Para 16A classifies them as Equity ONLY if they sit in the most subordinate class, carry identical features, and pay pro-rata net assets. Contingent settlement provisions (triggered outside both parties’ control, e.g., IPO delay) create a Financial Liability unless non-genuine or liquidation-only. Treasury shares deduct from Equity (zero P&L on buy/sell).',
    caseContext:
      'LLP/partnership capital and startup CCPS with mandatory redemption if IPO doesn’t happen by Year 5 trigger Liability classification under Para 25.',
    examTip: 'Important nuance: Puttable exception applies ONLY in the issuer’s own books—in a parent’s CONSOLIDATED statements, a subsidiary’s puttable NCI remains a Financial Liability!',
  },
  {
    id: 'fr-indas32-offset',
    paper: 'fr',
    chapterNumber: 16,
    chapterName: 'Ind AS 32 · Financial Instruments: Presentation',
    concept: 'Balance Sheet Offsetting Rules (Dual Criteria)',
    reference: 'Ind AS 32 · Paras 42–50',
    promptHint: 'When can a bank or corporate net off a derivative asset against a derivative liability on the Balance Sheet?',
    definition:
      'A financial asset and financial liability are offset ONLY when the entity: (1) currently has a LEGALLY ENFORCEABLE right to set off the recognised amounts (in normal course, default, AND insolvency of ALL parties), AND (2) INTENDS either to settle on a net basis OR to realise the asset and settle the liability simultaneously. Master netting agreements effective ONLY on default fail criterion (1)!',
    caseContext:
      'Clearing-house derivatives and bilateral ISDA swaps stay gross on Balance Sheet if normal-course cash flows settle gross.',
    examTip: 'Always state BOTH limbs (unconditional legal enforceability even in bankruptcy + intention for net/simultaneous settlement) when answering Ind AS 32 offsetting questions.',
  },

  // Unit 17: Ind AS 33
  {
    id: 'fr-indas33-eps',
    paper: 'fr',
    chapterNumber: 17,
    chapterName: 'Ind AS 33 · Earnings per Share',
    concept: 'Bonus Restatements & Discounted Rights Issue TERP Adjustment',
    reference: 'Ind AS 33 · Paras 19–29, A2',
    promptHint: 'How does Theoretical Ex-Rights Price (TERP) adjust pre-rights weighted average shares?',
    definition:
      'Basic EPS uses profit attributable to ordinary equity holders (after cumulative preference dividends, even if undeclared) divided by weighted-average shares. Bonus issues, share splits, and the free bonus element inside a discounted Rights Issue require retrospective adjustment of all prior and pre-issue comparative periods using Adjustment Factor = Fair Value immediately before exercise ÷ TERP.',
    caseContext:
      'Listed Indian banks and corporates executing discounted rights issues restate comparative EPS cleanly under Para 26.',
    examTip: 'Be careful: ordinary share issues AT full market price use time-weighting from issue date—NEVER retrospective bonus adjustment!',
  },
  {
    id: 'fr-indas33-diluted',
    paper: 'fr',
    chapterNumber: 17,
    chapterName: 'Ind AS 33 · Earnings per Share',
    concept: 'Diluted EPS Ordering Sequence, Continuing Ops Control & Treasury Stock Method',
    reference: 'Ind AS 33 · Paras 33–57',
    promptHint: 'In what order do you include ESOPs, convertible bonds, and preference shares when testing dilution?',
    definition:
      'Potential ordinary shares (options, convertibles, contingently issuable shares) enter Diluted EPS ONLY if dilutive, tested sequentially from MOST dilutive (lowest Incremental EPS) to LEAST dilutive—options/warrants with nil incremental numerator always test first via Treasury Stock Method (proceeds = cash + unamortised Ind AS 102 ESOP cost!). Always use profit from CONTINUING operations as the control number.',
    caseContext:
      'High-growth tech/NBFC firms with loss from discontinued units yet positive continuing profit include dilutive options even if total net EPS increases loss.',
    examTip: 'Remember that for unvested ESOPs under Treasury Stock Method, assumed proceeds MUST include remaining unrecognised Ind AS 102 fair value per option!',
  },

  // Unit 18: Ind AS 34
  {
    id: 'fr-indas34-interim',
    paper: 'fr',
    chapterNumber: 18,
    chapterName: 'Ind AS 34 · Interim Financial Reporting',
    concept: 'Discrete Period Measurement vs Estimated Effective Annual Tax Rate',
    reference: 'Ind AS 34 · Paras 28–36, Appendix B',
    promptHint: 'Can seasonal Q1 ad-spend or planned Q4 major maintenance be accrued/deferred evenly across quarters?',
    definition:
      'Ind AS 34 adopts the discrete period view: uneven seasonal costs (major repairs, ad campaigns) are NOT deferred or anticipated unless an asset or legal/constructive liability actually exists at the interim date; year-end discretionary bonuses accrue only if legal/constructive obligation + reliable estimate exist. Exception: interim income tax expense applies the weighted-average estimated ANNUAL effective tax rate to YTD pre-tax income.',
    caseContext:
      'SEBI LODR quarterly financial results apply Ind AS 34 discrete rules for inventory NRV write-downs and discretionary bonus accruals.',
    examTip: 'Inventory write-downs to NRV in Q1 CAN be reversed in Q3 if prices recover—unlike Goodwill impairment!',
  },
  {
    id: 'fr-indas34-goodwill',
    paper: 'fr',
    chapterNumber: 18,
    chapterName: 'Ind AS 34 · Interim Financial Reporting',
    concept: 'Prohibition on Reversing Interim Goodwill Impairment & Disclosures',
    reference: 'Ind AS 34 · Paras 15–25 · Appendix A (IFRIC 10)',
    promptHint: 'Why can’t a Q1 Goodwill impairment loss be reversed if markets rebound strongly by 31 March?',
    definition:
      'Under Appendix A of Ind AS 34 (IFRIC 10), even though Ind AS 34 says reporting frequency shouldn’t change annual results, an impairment loss recognised on GOODWILL in an interim period can NEVER be reversed in a subsequent interim or annual period—Ind AS 36’s ban on Goodwill reversal overrides Ind AS 34 Para 28. Interim statements include condensed statements plus explanatory significant-event notes.',
    caseContext:
      'Listed conglomerates recording Q1/H1 macro-driven goodwill write-downs cannot undo them in Q4 annual accounts if valuations bounce back.',
    examTip: 'Watch the contrast: Ind AS 34 Appendix A bars reversal of interim GOODWILL impairment (and formerly equity impairment), NOT PPE or Inventory NRV reversals!',
  },

  // Unit 19: Ind AS 36
  {
    id: 'fr-indas36-impairment',
    paper: 'fr',
    chapterNumber: 19,
    chapterName: 'Ind AS 36 · Impairment of Assets',
    concept: 'Recoverable Amount (FVLCD vs VIU), Pre-Tax Discounting & Goodwill Order',
    reference: 'Ind AS 36 · Paras 6, 30–57, 104',
    promptHint: 'When impairment hits a Cash-Generating Unit containing Goodwill, what gets written down first?',
    definition:
      'Impairment loss equals Carrying Amount minus Recoverable Amount (higher of Fair Value Less Costs of Disposal and Value in Use using pre-tax cash flows & pre-tax discount rate). A CGU impairment loss allocates FIRST to Goodwill of the CGU, THEN pro-rata to remaining assets—never reducing any individual asset below the highest of its own FVLCD, VIU, or zero.',
    caseContext:
      'Post-acquisition write-downs in tech, telecom, and consumer roll-ups (such as Byju’s) require annual Goodwill CGU impairment testing regardless of indicators.',
    examTip: 'Impairment of Goodwill can NEVER be reversed in future periods; PPE/intangible impairment may reverse up to depreciated historical cost.',
    storylineId: 'byjus-crisis',
  },
  {
    id: 'fr-indas36-viu-rules',
    paper: 'fr',
    chapterNumber: 19,
    chapterName: 'Ind AS 36 · Impairment of Assets',
    concept: 'Value in Use Cash Flow Exclusions (Restructuring & Capex) & Corporate Assets',
    reference: 'Ind AS 36 · Paras 33–53, 100–102',
    promptHint: 'Why are uncommitted future restructurings and financing cash flows excluded from Value in Use?',
    definition:
      'Value in Use projections measure the asset in its CURRENT condition—excluding inflows/outflows from future restructurings not yet committed and future expansion Capex (maintenance Capex IS included), as well as income tax receipts/payments and financing cash flows. Corporate assets (headquarters, central IT) are allocated on a reasonable & consistent basis; if non-allocable, test at group-of-CGUs level.',
    caseContext:
      'Distressed airline and manufacturing valuations often get challenged by NFRA/auditors when turnaround Capex synergies are prematurely baked into VIU.',
    examTip: 'Only include uncommitted restructuring/enhancement benefits inside FVLCD if a market participant would pay for them—never inside Value in Use!',
  },
  {
    id: 'fr-indas36-nci-goodwill',
    paper: 'fr',
    chapterNumber: 19,
    chapterName: 'Ind AS 36 · Impairment of Assets',
    concept: 'Impairment Testing with Partial Goodwill (Grossing Up NCI Goodwill)',
    reference: 'Ind AS 36 · Appendix C',
    promptHint: 'How do you compare Recoverable Amount to Carrying Amount when NCI was measured proportionately under Ind AS 103?',
    definition:
      'When Goodwill was recorded only for the Parent’s share (Partial Goodwill method under Ind AS 103), the CGU’s Recoverable Amount reflects 100% of the business (including unrecognised NCI goodwill). Under Appendix C, notionally gross up Goodwill for the NCI share before comparing against CGU Recoverable Amount, then write down ONLY the Parent’s recognised share of the resulting Goodwill impairment.',
    caseContext:
      'Essential whenever an acquired 70% or 80% subsidiary tested as a CGU uses Partial Goodwill.',
    examTip: 'Do NOT forget Appendix C gross-up on partial-goodwill CGUs—omitting notional NCI goodwill understates impairment!',
  },

  // Unit 20: Ind AS 37
  {
    id: 'fr-indas37-provisions',
    paper: 'fr',
    chapterNumber: 20,
    chapterName: 'Ind AS 37 · Provisions, Contingent Liabilities & Contingent Assets',
    concept: 'Recognition Matrix, Best Estimate & Virtual Certainty Reimbursements',
    reference: 'Ind AS 37 · Paras 14, 36–58',
    promptHint: 'When can an expected insurance recovery offset a legal liability on the Balance Sheet?',
    definition:
      'A Provision requires: (1) present obligation (legal or constructive) from a past event, (2) probable (>50%) outflow, and (3) reliable estimate. Reimbursements (e.g. insurance claims) are recognised as a SEPARATE Asset ONLY when virtually certain (>95%)—never netted against the Provision on the Balance Sheet (though net expense may be shown in P&L).',
    caseContext:
      'Telecom AGR litigation contingencies and bank regulatory penalties turned strictly on Ind AS 37 present-obligation vs contingent-liability criteria.',
    examTip: 'Future operating losses can NEVER be provided under Ind AS 37; contingent assets are disclosed ONLY when inflow is probable.',
    storylineId: 'bharti-agr',
  },
  {
    id: 'fr-indas37-onerous',
    paper: 'fr',
    chapterNumber: 20,
    chapterName: 'Ind AS 37 · Provisions, Contingent Liabilities & Contingent Assets',
    concept: 'Onerous Contracts Full-Cost Amendment & Restructuring Plan Rules',
    reference: 'Ind AS 37 · Paras 66–72',
    promptHint: 'Under the Ind AS 37 amendment, which costs are included when testing if a customer contract is onerous?',
    definition:
      'An Onerous Contract is provided at the lower of cost of fulfilling vs exit penalty—after first impairing any assets dedicated to the contract. Under the Ind AS 37 amendment, Cost of Fulfilling includes BOTH incremental direct costs (labour/materials) AND an allocation of other directly related costs (depreciation of shared equipment, project supervision). Restructuring provisions require a detailed formal plan AND valid expectation raised via announcement/implementation BEFORE year-end.',
    caseContext:
      'Fixed-price EPC infrastructure contracts hit by commodity inflation and post-merger factory closures rely on these exact thresholds.',
    examTip: 'Restructuring provisions EXCLUDE staff retraining, marketing, or relocation of continuing staff—even if part of the broader reorganisation!',
  },
  {
    id: 'fr-indas37-levies-decomm',
    paper: 'fr',
    chapterNumber: 20,
    chapterName: 'Ind AS 37 · Provisions, Contingent Liabilities & Contingent Assets',
    concept: 'Appendix C Government Levies & Warranty vs Refund Liability Split',
    reference: 'Ind AS 37 · Para 39 · Appendix C (IFRIC 21)',
    promptHint: 'At what exact moment does a statutory levy triggered by reaching ₹100 Cr turnover become a Provision?',
    definition:
      'Under Appendix C (Levies), the obligating event is the activity triggering payment per the legislation—having no realistic alternative to continuing in business does NOT create a constructive obligation before the statutory threshold/date occurs. For progressive turnover levies, recognise liability progressively as threshold is crossed. Standard assurance warranties sit under Ind AS 37 (expected value), whereas extended service warranties sit under Ind AS 115.',
    caseContext:
      'Annual municipal property taxes, SEBI turnover levies, and bank deposit-insurance premiums follow Appendix C obligating-event timing.',
    examTip: 'Expected Value (probability-weighted) applies to large populations (e.g., product warranties); Most Likely Outcome applies to a single obligation (e.g., one lawsuit).',
  },

  // Unit 21: Ind AS 38
  {
    id: 'fr-indas38-intangible',
    paper: 'fr',
    chapterNumber: 21,
    chapterName: 'Ind AS 38 · Intangible Assets',
    concept: 'Research vs 6 Development Criteria & Prohibition on Internal Brands',
    reference: 'Ind AS 38 · Paras 54–67',
    promptHint: 'Which 6 strict criteria convert R&D spend from expense into a balance-sheet Intangible Asset?',
    definition:
      'Research expenditure is ALWAYS expensed (and once expensed, cannot be reinstated later!). Development costs capitalise prospectively ONLY from the date ALL 6 criteria are proven (PIRATE: Probable future benefits, Intention to complete, Resources available, Ability to use/sell, Technical feasibility, Expenditure reliably measurable). Internally generated goodwill, brands, mastheads, publishing titles, and customer lists are NEVER capitalised.',
    caseContext:
      'Pharma NCE trials, AI model training, and SaaS platform builds must separate expensed exploratory research from commercialised development, unlike brands acquired in Ind AS 103 M&A.',
    examTip: 'Start-up costs, training costs, and advertising/promotional spend are ALWAYS expensed immediately—even if expected to drive multi-year sales!',
  },
  {
    id: 'fr-indas38-life-saas',
    paper: 'fr',
    chapterNumber: 21,
    chapterName: 'Ind AS 38 · Intangible Assets',
    concept: 'Indefinite-Life Intangibles, Revenue Amortisation Ban & Cloud SaaS Rules',
    reference: 'Ind AS 38 · Paras 88–98A, 107',
    promptHint: 'When are SaaS configuration fees capitalised vs expensed as a service?',
    definition:
      'Intangibles with Indefinite useful lives (e.g., renewable telecom licenses or acquired perpetual brands) are NOT amortised—instead tested annually for Ind AS 36 impairment. Revenue-based amortisation is presumed inappropriate (allowed only in rare cases like cinema film rights where revenue and consumption are tightly correlated). Cloud SaaS fees and vendor-side configuration are generally expensed as services unless the customer controls distinct underlying code.',
    caseContext:
      'Indian corporates migrating ERPs to cloud SaaS evaluate customisation ownership rights before capitalising implementation fees.',
    examTip: 'Note the Ind AS 38 special Indian carve-out: Toll-road Concession Intangibles under Service Concession Arrangements MAY use revenue-based amortisation (Schedule II exception).',
  },

  // Unit 22: Ind AS 40
  {
    id: 'fr-indas40-invprop',
    paper: 'fr',
    chapterNumber: 22,
    chapterName: 'Ind AS 40 · Investment Property',
    concept: 'Indian Cost Model Carve-Out, Fair Value Note & Ancillary Services',
    reference: 'Ind AS 40 · Paras 5–14, 30, 56',
    promptHint: 'Can an Indian company carry Investment Property at Fair Value on its Ind AS Balance Sheet?',
    definition:
      'Property (land/building—including leased ROU property held for sublease) held to earn rentals or capital appreciation is Investment Property. Unlike IAS 40, Indian Ind AS 40 mandates ONLY the COST MODEL (fair value must be disclosed in notes, never recognised on balance sheet). If ancillary services (e.g., hotel housekeeping/catering) are significant to the overall arrangement, classify under Ind AS 16 instead.',
    caseContext:
      'REIT sponsors, commercial IT-park owners, and banks leasing surplus head-office floors apply Ind AS 40 Cost Model + Ind AS 113 Fair Value disclosure.',
    examTip: 'Watch the Indian carve-out: Fair Value Model is NOT permitted in Ind AS 40—always depreciate under Cost Model and disclose Fair Value in notes.',
  },
  {
    id: 'fr-indas40-transfers',
    paper: 'fr',
    chapterNumber: 22,
    chapterName: 'Ind AS 40 · Investment Property',
    concept: 'Dual-Use Property Splits, Group Leasing & Transfers Into/Out of Ind AS 40',
    reference: 'Ind AS 40 · Paras 10, 15, 57–65',
    promptHint: 'How is a building owned by Parent and leased to its Subsidiary presented in Standalone vs Consolidated FS?',
    definition:
      'If part of a building is owner-occupied and part is leased out, split between Ind AS 16 and Ind AS 40 ONLY if the portions could be sold/leased out separately; otherwise classify as Ind AS 40 ONLY if owner-occupied share is insignificant. Property leased by Parent to Subsidiary is Investment Property in Standalone FS, but owner-occupied PPE (Ind AS 16) in Consolidated FS! Transfers require a clear change in use (carrying amount carries over under Cost Model).',
    caseContext:
      'Holding companies owning corporate campuses leased to operating subsidiaries reverse Ind AS 40 classification during Ind AS 110 consolidation.',
    examTip: 'Merely changing management’s intention to sell without commencement of development with a view to sale does NOT transfer Investment Property into Ind AS 2 Inventory!',
  },

  // Unit 23: Ind AS 41
  {
    id: 'fr-indas41-agri',
    paper: 'fr',
    chapterNumber: 23,
    chapterName: 'Ind AS 41 · Agriculture',
    concept: 'Biological Assets at FVLCS vs Bearer Plants Carve-Out',
    reference: 'Ind AS 41 · Paras 5, 12–13',
    promptHint: 'How does accounting for a tea bush or mango tree differ from the plucked tea leaves or harvested mangoes?',
    definition:
      'Living animals and non-bearer biological assets are measured initially and at each year-end at Fair Value Less Costs to Sell (FVLCS) with gains/losses in P&L. Bearer plants (tea bushes, rubber/fruit trees used >1 period solely to grow produce, with remote scrap timber sale) are excluded from Ind AS 41 and accounted for as PPE under Ind AS 16—while produce growing on them stays under Ind AS 41 at FVLCS.',
    caseContext:
      'Listed Indian plantation, dairy, and poultry companies remeasure livestock/produce on trees at FVLCS through P&L while depreciating bearer estates under Ind AS 16.',
    examTip: 'Bearer ANIMALS (like dairy cattle or sheep kept for milk/wool) remain INSIDE Ind AS 41 at FVLCS—only Bearer PLANTS moved to Ind AS 16!',
  },
  {
    id: 'fr-indas41-harvest-grants',
    paper: 'fr',
    chapterNumber: 23,
    chapterName: 'Ind AS 41 · Agriculture',
    concept: 'Point-of-Harvest Transfer to Ind AS 2 & Unconditional Govt Grants',
    reference: 'Ind AS 41 · Paras 13, 30, 34–38',
    promptHint: 'When are agricultural government grants recognised differently from Ind AS 20?',
    definition:
      'At the point of harvest, agricultural produce is measured at FVLCS (gain/loss to P&L), and that FVLCS becomes its DEEMED COST upon transfer into Ind AS 2 Inventories. Unconditional government grants related to a biological asset measured at FVLCS are recognised in P&L immediately when receivable (conditional grants wait until conditions are met—different from Ind AS 20!). Historical cost is allowed ONLY if fair value is clearly unreliable on initial recognition.',
    caseContext:
      'Sugar mills and tea/coffee estates lock in harvest-date FVLCS as closing inventory cost before processing.',
    examTip: 'Land on which biological assets grow (e.g., vineyard/tea estate land) is NEVER under Ind AS 41—it stays under Ind AS 16 or Ind AS 40.',
  },

  // Unit 24: Ind AS 101
  {
    id: 'fr-indas101-firsttime',
    paper: 'fr',
    chapterNumber: 24,
    chapterName: 'Ind AS 101 · First-time Adoption of Ind AS',
    concept: 'Transition Date Balance Sheet & Mandatory Retrospective Exceptions',
    reference: 'Ind AS 101 · Paras 6–14, Appendix B',
    promptHint: 'Which 7 areas CANNOT be restated using hindsight when an entity shifts from AS to Ind AS?',
    definition:
      'A first-time adopter prepares an Opening Ind AS Balance Sheet at the Transition Date (start of earliest comparative period), booking transition adjustments directly to Retained Earnings/Reserves. Mandatory exceptions (Appendix B) forbid retrospective restatement of: Accounting Estimates (unless error), Hedge Accounting, Derecognition of financial assets/liabilities, Non-Controlling Interests profit attribution, Government Loans at below-market rate, Embedded Derivatives, and Impairment/Classification of Financial Assets.',
    caseContext:
      'Applies whenever newly listed Indian corporates or NBFCs crossing statutory net-worth thresholds transition from AS to Ind AS.',
    examTip: 'Pin down Transition Date immediately: for first Ind AS period FY 2026–27 (1 comparative year), Transition Date is 1 April 2025.',
  },
  {
    id: 'fr-indas101-exemptions',
    paper: 'fr',
    chapterNumber: 24,
    chapterName: 'Ind AS 101 · First-time Adoption of Ind AS',
    concept: 'Optional Transition Exemptions (Deemed Cost, Ind AS 103 & FCTR Reset)',
    reference: 'Ind AS 101 · Appendix C, Appendix D',
    promptHint: 'How can a transitioning company avoid reconstructing 40 years of historical PPE cost or FCTR?',
    definition:
      'Optional exemptions (Appendices C & D) relieve first-time burden: (1) Deemed Cost for PPE/Intangibles/Investment Property—choose Transition-Date Fair Value OR Indian GAAP previous carrying value (Para D7AA Indian carve-out); (2) Business Combinations—opt NOT to restate pre-transition acquisitions retrospectively; (3) Cumulative Translation Differences (FCTR)—reset foreign-operation FCTR to ZERO at Transition Date; (4) Leases—measure Lease Liability at PV of remaining lease payments using Transition-Date IBR.',
    caseContext:
      'Legacy capital-intensive manufacturers transitioning to Ind AS almost universally elect Para D7AA previous-GAAP carrying value as PPE deemed cost.',
    examTip: 'Watch Para D7AA carefully: electing previous-GAAP deemed cost requires applying it to ALL items of PPE consistently—not cherry-picking selected machines!',
  },

  // Unit 25: Ind AS 102
  {
    id: 'fr-indas102-sbp',
    paper: 'fr',
    chapterNumber: 25,
    chapterName: 'Ind AS 102 · Share-based Payment',
    concept: 'Equity-Settled Grant-Date FV vs Cash-Settled SARs Liability Remeasurement',
    reference: 'Ind AS 102 · Paras 10–33',
    promptHint: 'Which share-based plan remeasures fair value at every reporting date through Profit & Loss?',
    definition:
      'Equity-settled ESOPs are measured ONCE at Grant-Date Fair Value (never remeasured for subsequent stock-price swings) and expensed over the vesting period with credit to Equity (SBP Reserve). Cash-settled Share Appreciation Rights (SARs) recognise an Employee Liability remeasured to Fair Value at EVERY reporting date and settlement date through P&L. Plans giving the counterparty cash-vs-equity choice are Compound Instruments (split Debt & Equity).',
    caseContext:
      'Startup ESOPs vs listed bank cash-settled phantom stock SARs react completely differently to post-grant share price volatility.',
    examTip: 'For goods/services received from NON-employees (e.g. vendors/advisors), measure directly at Fair Value of goods/services received (unlike employees, which use equity-instrument FV).',
  },
  {
    id: 'fr-indas102-conditions',
    paper: 'fr',
    chapterNumber: 25,
    chapterName: 'Ind AS 102 · Share-based Payment',
    concept: 'Market Conditions vs Non-Market Conditions vs Non-Vesting Conditions',
    reference: 'Ind AS 102 · Paras 19–21A',
    promptHint: 'What happens to accumulated ESOP expense if an employee finishes 3 years of service, but the target share price is missed?',
    definition:
      'Non-Market Vesting Conditions (service tenure, EBITDA/PAT targets): excluded from Grant-Date FV and TRUED UP each year for expected number vesting (zero net expense if forfeited). Market Conditions (target share price, TSR) & Non-Vesting Conditions (employee monthly savings commitment): baked into Grant-Date FV—if the employee completes service, NEVER reverse the expense even if the share-price target is missed!',
    caseContext:
      'Executive PSU/tech stock grants tied to Nifty/TSR benchmarks still lock in P&L ESOP charges even during broad equity bear markets.',
    examTip: 'Exam gold: If a Market Condition fails after employee serves full tenure → NO reversal; if Service Condition fails (employee quits) → FULL cumulative reversal!',
  },
  {
    id: 'fr-indas102-mod-group',
    paper: 'fr',
    chapterNumber: 25,
    chapterName: 'Ind AS 102 · Share-based Payment',
    concept: 'Modifications, Cancellations (Acceleration) & Parent-Subsidiary ESOPs',
    reference: 'Ind AS 102 · Paras 26–29, 43A–43C',
    promptHint: 'How do you account for repricing an underwater ESOP or cancelling an unvested grant early?',
    definition:
      'Beneficial Modification (e.g., lowering exercise price): continue expensing original grant-date FV AND expense the Incremental Fair Value (New FV − Old FV at modification date) over the remaining vesting period; disadvantageous modifications are ignored. Cancellation/Settlement by entity accelerates ALL remaining unrecognised grant-date expense immediately! In Group plans, Subsidiary (receiving employee service) books Equity-Settled expense if Parent settles in Parent shares.',
    caseContext:
      'Spin-offs (like Jio Financial or ITC Hotels) and down-round tech repricings modify ESOP exercise prices—requiring incremental FV valuation under Para 27.',
    examTip: 'In Parent-Subsidiary ESOPs without recharge: Subsidiary debits Employee Expense & credits Capital Contribution from Parent (Equity); Parent debits Investment in Subsidiary & credits Equity!',
    storylineId: 'jio-financial',
  },

  // Unit 26: Ind AS 103
  {
    id: 'fr-indas103-buscomb',
    paper: 'fr',
    chapterNumber: 26,
    chapterName: 'Ind AS 103 · Business Combinations',
    concept: 'Acquisition Method, Full vs Partial Goodwill & Bargain Purchase OCI/Capital Reserve',
    reference: 'Ind AS 103 · Paras 19, 32–36, 53',
    promptHint: 'Compare Full vs Partial Goodwill and India’s bargain-purchase carve-out.',
    definition:
      'Recognise identifiable net assets (including previously unrecognised acquiree brands/patents & contingent liabilities if reliably measurable) at Acquisition-Date Fair Value. NCI is measured at Fair Value (Full Goodwill) or Proportionate Share of Net Identifiable Assets (Partial Goodwill). Unlike IFRS 3 (P&L), Indian Ind AS 103 parks Bargain Purchase Gain in OCI → Capital Reserve (or directly to Capital Reserve if no clear evidence of underlying reason).',
    caseContext:
      'HDFC–HDFC Bank used acquisition-date fair value alignment across entities, whereas Tata group’s intra-group Air India–Vistara integration applied common-control pooling.',
    examTip: 'Acquisition-related advisory/legal/valuation fees are ALWAYS expensed in P&L—never capitalised into Goodwill (debt/equity issuance costs follow Ind AS 109/32).',
    storylineId: 'hdfc-merger',
  },
  {
    id: 'fr-indas103-concentration',
    paper: 'fr',
    chapterNumber: 26,
    chapterName: 'Ind AS 103 · Business Combinations',
    concept: 'Business vs Asset Acquisition (Optional Concentration Test) & Step Acquisition',
    reference: 'Ind AS 103 · Paras 3, B7–B12, 41–42',
    promptHint: 'When does buying a company holding one commercial mall count as an Asset Acquisition rather than a Business?',
    definition:
      'A "Business" requires Inputs AND a Substantive Process that together significantly contribute to creating outputs. Under the Optional Concentration Test, if substantially all Fair Value of gross assets acquired is concentrated in a single identifiable asset (or group of similar assets, excluding cash/deferred tax), it is an ASSET acquisition (allocate cost pro-rata, NO Goodwill, NO DTL!). In a Step Acquisition (achieving control), remeasure previously held equity stake to Acquisition-Date FV through P&L/OCI.',
    caseContext:
      'REITs buying single-building SPVs pass the Concentration Test—avoiding Business Combination goodwill and acquisition DTL headaches.',
    examTip: 'Contingent Consideration is measured at Day-1 Fair Value; subsequent fair value moves after the 1-year measurement period hit P&L (if liability), NOT Goodwill!',
  },
  {
    id: 'fr-indas103-commonctrl',
    paper: 'fr',
    chapterNumber: 26,
    chapterName: 'Ind AS 103 · Business Combinations',
    concept: 'Appendix C Common Control Pooling of Interests & Measurement Period',
    reference: 'Ind AS 103 · Appendix C · Para 45',
    promptHint: 'How does Appendix C differ from IFRS 3 for mergers between two wholly owned group subsidiaries?',
    definition:
      'Common Control business combinations (entities ultimately controlled by the same party before and after, non-transitorily) MUST apply Pooling of Interests under Appendix C: record assets, liabilities, and reserves at historical CARRYING VALUES (no fair value step-up, no new Goodwill), restate comparatives from the start of the preceding period (or common-control inception), and park consideration vs net-asset difference in Capital Reserve.',
    caseContext:
      'Tata group’s internal airline/steel consolidations and Reliance vertical mergers apply Appendix C Pooling of Interests.',
    examTip: 'Watch the Appendix C comparative trap: restate PRIOR-YEAR comparatives as if the combination had occurred from the beginning of the preceding period!',
  },

  // Unit 27: Ind AS 105
  {
    id: 'fr-indas105-ahfs',
    paper: 'fr',
    chapterNumber: 27,
    chapterName: 'Ind AS 105 · Non-current Assets Held for Sale & Discontinued Operations',
    concept: 'Held-for-Sale Criteria, Stop Depreciation & Subsequent FVLCS Remeasurement',
    reference: 'Ind AS 105 · Paras 6–25',
    promptHint: 'When does a division classify as Held for Sale, and what happens to depreciation immediately?',
    definition:
      'Assets/disposal groups classify as Held for Sale when available for immediate sale in present condition and sale is HIGHLY PROBABLE within 12 months (committed management plan, active buyer programme, reasonable price vs fair value). Immediately upon classification: test impairment under normal standard first, STOP depreciation/amortisation, measure at LOWER of Carrying Amount and Fair Value Less Costs to Sell, and present separately in Current Assets/Liabilities.',
    caseContext:
      'Conglomerate divestments (such as Vedanta or Tata Motors asset carve-outs) test whether regulatory/NCLT approval steps keep 12-month sale "highly probable".',
    examTip: 'Subsequent increases in FVLCS can reverse previously booked write-downs ONLY up to cumulative impairment recognised under Ind AS 105 + Ind AS 36!',
  },
  {
    id: 'fr-indas105-discont',
    paper: 'fr',
    chapterNumber: 27,
    chapterName: 'Ind AS 105 · Non-current Assets Held for Sale & Discontinued Operations',
    concept: 'Discontinued Operations Presentation & Abandoned Assets Exclusion',
    reference: 'Ind AS 105 · Paras 13–14, 31–36',
    promptHint: 'Can a factory scheduled to be dismantled and abandoned classify as Held for Sale?',
    definition:
      'Assets to be ABANDONED (shut down and scrapped rather than sold) CANNOT be classified as Held for Sale because their carrying value is recovered through continuing use until closure (though once abandoned, the unit CAN qualify as a Discontinued Operation!). A Discontinued Operation is a disposed/HFS component representing a separate major line of business or geography—shown on ONE post-tax line in P&L, with comparative P&L restated.',
    caseContext:
      'Closure of loss-making legacy plants vs divestment of a full telecom/retail circle changes single-line P&L presentation and EPS splits.',
    examTip: 'Do NOT restate comparative Balance Sheets for newly classified Held-for-Sale assets—ONLY the comparative Statement of Profit & Loss (for Discontinued Operations) is restated!',
  },

  // Unit 28: Ind AS 107
  {
    id: 'fr-indas107-disclosures',
    paper: 'fr',
    chapterNumber: 28,
    chapterName: 'Ind AS 107 · Financial Instruments: Disclosures',
    concept: 'Credit, Liquidity (Undiscounted Maturity) & Market Risk Pillars',
    reference: 'Ind AS 107 · Paras 25–42',
    promptHint: 'Which three risk pillars and cash-flow basis are mandatory in Ind AS 107 liquidity tables?',
    definition:
      'Ind AS 107 mandates disclosures by instrument class, fair value vs carrying amount comparisons, and quantitative + qualitative exposures across: (1) Credit Risk (maximum exposure, collateral, Stage 1/2/3 ECL reconciliation), (2) Liquidity Risk (contractual UNDISCOUNTED cash flow maturity buckets including interest + principal + gross loan commitments/guarantees), and (3) Market Risk (interest/FX sensitivity analysis).',
    caseContext:
      'After the IL&FS and Yes Bank liquidity shocks, RBI/SEBI inspectors scrutinised Ind AS 107 undiscounted ALM maturity tables and credit concentration notes.',
    examTip: 'Liquidity maturity analysis uses contractual UNDISCOUNTED cash flows (earliest possible repayment date for callable debt)—NEVER discounted carrying amounts!',
  },
  {
    id: 'fr-indas107-transfers',
    paper: 'fr',
    chapterNumber: 28,
    chapterName: 'Ind AS 107 · Financial Instruments: Disclosures',
    concept: 'ECL Loss-Allowance Roll-Forward & Transferred Assets (Securitisation/FLDG)',
    reference: 'Ind AS 107 · Paras 35H–35N, 42A–42H',
    promptHint: 'What must an NBFC disclose when it securitises loans with a 10% First Loss Default Guarantee (FLDG)?',
    definition:
      'Entities must reconcile opening-to-closing ECL loss allowances separately across Stage 1 (12-month), Stage 2 (lifetime non-impaired), Stage 3 (lifetime credit-impaired), and POCI—alongside gross carrying-amount transfers across stages. For transferred financial assets NOT derecognised (e.g., securitisation with FLDG/recourse) or derecognised with continuing involvement, disclose asset/associated-liability carrying amounts, fair values, and maximum risk of loss.',
    caseContext:
      'Fintech lenders and NBFCs using co-lending/securitisation pools expose FLDG recourse obligations via Ind AS 107 Para 42D/42E.',
    examTip: 'Disclose Collateral held and credit enhancements separately—never net them when showing Maximum Exposure to Credit Risk unless legally enforceable offset applies.',
  },
  // Unit 29: Ind AS 108
  {
    id: 'fr-indas108-segments',
    paper: 'fr',
    chapterNumber: 29,
    chapterName: 'Ind AS 108 · Operating Segments',
    concept: 'CODM Management Approach, 10% Quantitative Thresholds & 75% Revenue Test',
    reference: 'Ind AS 108 · Paras 5–16',
    promptHint: 'How does the Chief Operating Decision Maker test identify reportable segments?',
    definition:
      'Operating segments follow internal reports regularly reviewed by the Chief Operating Decision Maker (CODM) to allocate resources and assess performance (even if measured non-Ind AS internally!). A segment is separately reportable if it meets ANY of the 10% thresholds: Revenue ≥ 10% of total internal+external segment revenue, Absolute Profit/Loss ≥ 10% of higher of total profit-making or total loss-making segments, or Assets ≥ 10% of combined assets—and external revenue of reportable segments must reach ≥ 75% of entity revenue.',
    caseContext:
      'Diversified groups (like ITC across cigarettes, FMCG, and hotels, or Reliance across retail, telecom, O2C) justify vertical valuations using Ind AS 108 CODM breakdowns.',
    examTip: 'Remember: if a segment was reportable in the PRIOR year and management deems it of continuing significance, keep reporting it even if it falls slightly below 10% this year.',
    storylineId: 'itc-hotels',
  },
  {
    id: 'fr-indas108-aggregation',
    paper: 'fr',
    chapterNumber: 29,
    chapterName: 'Ind AS 108 · Operating Segments',
    concept: 'Aggregation Criteria, Corporate HQ Non-Segment & Entity-Wide Disclosures',
    reference: 'Ind AS 108 · Paras 12, 31–34',
    promptHint: 'When are entity-wide product and ≥ 10% single-customer disclosures mandatory even with one segment?',
    definition:
      'Two operating segments may be aggregated ONLY if they share similar economic characteristics (long-term gross margins) AND similarity in ALL 5 areas (products/services, production processes, customer classes, distribution methods, regulatory environment). Corporate head-office functions earning nil/incidental revenue aren’t operating segments. Entity-wide disclosures (revenue by product/service, geography, non-current assets abroad, and single external customer ≥ 10% of revenue) apply EVEN IF the entity has ONLY ONE reportable segment!',
    caseContext:
      'Auto component ancillaries selling > 30% to Maruti or Tata Motors must disclose customer concentration (without needing to name the customer!) under Para 34.',
    examTip: 'Reconcile total reportable segment revenue, profit/loss, and assets back to entity Financial Statements clearly.',
  },

  // Unit 30: Ind AS 109
  {
    id: 'fr-indas109-fininst',
    paper: 'fr',
    chapterNumber: 30,
    chapterName: 'Ind AS 109 · Financial Instruments',
    concept: 'Business Model + SPPI Classification & Equity FVOCI Non-Recycling Option',
    reference: 'Ind AS 109 · Paras 4.1.1–4.1.5, 5.7.5',
    promptHint: 'Why do mutual-fund units ALWAYS go to FVTPL instead of Amortised Cost or Equity FVOCI?',
    definition:
      'Debt financial assets classify by Business Model + SPPI (Solely Payments of Principal and Interest): Hold-to-Collect + SPPI → Amortised Cost; Hold-to-Collect-and-Sell + SPPI → FVOCI (recycled to P&L on derecognition); all others (trading, callable/equity-linked notes failing SPPI, debt mutual funds because no fixed maturity/puttable equity) → FVTPL! Strategic non-held-for-trading Equity investments allow an irrevocable Day-1 FVOCI election (dividends go to P&L, gains stay permanently in OCI—zero recycling).',
    caseContext:
      'Treasury corporate investments in debt mutual funds cannot use Amortised Cost or Equity FVOCI—creating MTM P&L swings under Ind AS 109.',
    examTip: 'Notice the Asymmetric Liability Rule: for FVTPL-designated financial liabilities, fair value change due to OWN credit risk goes to OCI (never recycled to P&L)!',
  },
  {
    id: 'fr-indas109-ecl',
    paper: 'fr',
    chapterNumber: 30,
    chapterName: 'Ind AS 109 · Financial Instruments',
    concept: '3-Stage ECL Model, Gross vs Net Interest & Simplified Trade Receivable Matrix',
    reference: 'Ind AS 109 · Paras 5.5.1–5.5.16',
    promptHint: 'How does interest-income calculation change when a loan drops from Stage 2 to Stage 3 credit-impaired?',
    definition:
      'Expected Credit Loss uses Stage 1 (12-month ECL, EIR on Gross Carrying Amount), Stage 2 (Lifetime ECL upon significant credit deterioration—rebuttable 30 DPD presumption, EIR STILL on Gross Carrying Amount), and Stage 3 (Lifetime ECL once credit-impaired, EIR shifts to NET Amortised Cost!). For Trade Receivables/Contract Assets without significant financing component, Simplified Approach mandates Lifetime ECL via a Provision Matrix from Day 1.',
    caseContext:
      'In IL&FS and DHFL, delayed migration of stressed developer loans from Stage 1 to Stage 2/3 drastically understated lifetime credit provisions.',
    examTip: 'Remember: ECL applies to Amortised Cost debt, FVOCI debt, Lease Receivables, Loan Commitments, and Financial Guarantees—NEVER to Equity instruments or FVTPL assets!',
    storylineId: 'ilfs-crisis',
  },
  {
    id: 'fr-indas109-mod-hedge',
    paper: 'fr',
    chapterNumber: 30,
    chapterName: 'Ind AS 109 · Financial Instruments',
    concept: '10% Debt Modification Derecognition Test & Cash Flow vs Fair Value Hedges',
    reference: 'Ind AS 109 · Paras 3.3.2, 5.4.3, 6.5',
    promptHint: 'What triggers Extinguishment vs Non-Substantial Modification gain/loss when bank debt is restructured?',
    definition:
      'Debt restructuring triggers Derecognition (Extinguishment) if PV of modified cash flows (including fees paid/received) discounted at ORIGINAL EIR differs by ≥ 10% from remaining carrying amount (book P&L gain/loss, capitalise new fees in new EIR). If < 10% (Non-Substantial), keep original EIR, remeasure carrying amount to PV of new cash flows through P&L immediately, and adjust carrying value for fees! Cash Flow Hedges park effective MTM in OCI; Fair Value Hedges put both derivative & hedged-item MTM in P&L.',
    caseContext:
      'Distressed borrowers negotiating RBI restructuring schemes (like telecom/infra moratoria) booked immediate Day-1 P&L modification gains under Para 5.4.3.',
    examTip: 'Don’t forget: even for NON-substantial modification (<10%), you still book an immediate modification gain/loss at original EIR!',
  },

  // Unit 31: Ind AS 110
  {
    id: 'fr-indas110-consol',
    paper: 'fr',
    chapterNumber: 31,
    chapterName: 'Ind AS 110 · Consolidated Financial Statements',
    concept: 'Three-Element Control Model, De Facto Control & Substantive Rights',
    reference: 'Ind AS 110 · Paras 7, B15–B46',
    promptHint: 'Can a 41% shareholder consolidate a listed subsidiary without holding >50% votes?',
    definition:
      'Control requires ALL 3: (1) Power over relevant activities, (2) Exposure/rights to variable returns, and (3) Link—ability to use power to affect returns (Principal, not Agent). De facto control occurs when <50% voting stake (e.g. 41%) exceeds all other blocks combined in a widely dispersed public float and historical AGM attendance proves voting dominance. Only SUBSTANTIVE (not merely protective minority-veto) rights confer power.',
    caseContext:
      'Promoters with <50% stakes or complex SPV waterfalls in infrastructure/media disputes hinge on whether shareholder vetoes are substantive or protective.',
    examTip: 'Check Potential Voting Rights (options/convertibles): include them in Control testing if currently exercisable and economically/practically SUBSTANTIVE—even if out-of-the-money slightly!',
  },
  {
    id: 'fr-indas110-changes',
    paper: 'fr',
    chapterNumber: 31,
    chapterName: 'Ind AS 110 · Consolidated Financial Statements',
    concept: 'Equity Accounting for Stake Changes Without Losing Control vs Loss of Control',
    reference: 'Ind AS 110 · Paras 23–25, B96–B99',
    promptHint: 'Does selling 15% of a subsidiary (dropping from 80% to 65%) create a P&L gain in Consolidated FS?',
    definition:
      'Changes in ownership interest WITHOUT losing control (buying out NCI or selling down from 80% to 65%) are strictly EQUITY TRANSACTIONS between owners—adjust NCI carrying amount and recognise the difference vs consideration directly in Controlling Equity (ZERO P&L gain/loss, ZERO Goodwill change!). Conversely, LOSING Control derecognises 100% subsidiary assets/liabilities/Goodwill/NCI, remeasures any retained investment at Fair Value, recycles recyclable OCI (FCTR), and hits P&L.',
    caseContext:
      'Conglomerates diluting minority stakes in EV or subsidiary verticals via private equity pre-IPO rounds retain consolidation and credit surplus directly to Consolidated Other Equity.',
    examTip: 'Standalone vs CFS contrast: selling 15% subsidiary stake creates P&L gain in Parent’s Standalone FS, but ZERO P&L gain in Consolidated FS!',
  },
  {
    id: 'fr-indas110-invest-entity',
    paper: 'fr',
    chapterNumber: 31,
    chapterName: 'Ind AS 110 · Consolidated Financial Statements',
    concept: 'Investment Entities FVTPL Exception & Uniform Group Accounting Policies',
    reference: 'Ind AS 110 · Paras 19, 27–33',
    promptHint: 'When is a Private Equity fund parent PROHIBITED from consolidating its controlled portfolio companies?',
    definition:
      'An Investment Entity (obtains funds from investors for investment management, commits to capital appreciation/income exit strategy, measures substantially all investments at Fair Value) does NOT consolidate controlled subsidiaries—instead measuring them at FVTPL under Ind AS 109 (consolidating ONLY service subsidiaries supporting investment activities). Note: a non-investment parent above an investment entity MUST unwind FVTPL and consolidate all subsidiaries in its own group CFS! All group entities align reporting dates (≤ 3-month gap) and uniform accounting policies.',
    caseContext:
      'Listed PE/VC holding structures and family investment vehicles apply Para 31 FVTPL exception while aligning corporate subsidiaries.',
    examTip: 'Remember Para 33: India/IFRS requires a regular non-investment Ultimate Parent to CONSOLIDATE through an intermediate Investment Entity subsidiary!',
  },

  // Unit 32: Ind AS 111
  {
    id: 'fr-indas111-joint',
    paper: 'fr',
    chapterNumber: 32,
    chapterName: 'Ind AS 111 · Joint Arrangements',
    concept: 'Joint Control, Joint Operation (Line-by-Line) vs Joint Venture (Equity Method)',
    reference: 'Ind AS 111 · Paras 7–24',
    promptHint: 'What separates Unanimous Joint Control from simple 3-party majority governance?',
    definition:
      'Joint control exists ONLY when decisions about relevant activities require the UNANIMOUS consent of the parties sharing control (if any 2 of 3 equal partners can outvote the 3rd, NO joint control exists!). A Joint Operation grants direct rights to assets and obligations for liabilities (recognise share of assets, liabilities, revenue, expenses line-by-line—also in Separate FS!). A Joint Venture grants rights ONLY to net assets (accounted via Ind AS 28 Equity Method in CFS).',
    caseContext:
      'Oil-and-gas production sharing blocks and highway/metro SPV consortiums determine whether partners book proportionate revenue/PPE or single-line Equity Method.',
    examTip: 'Crucial Ind AS 111 check: a Joint Operation is accounted for identically (line-by-line) in BOTH Consolidated AND Separate Financial Statements!',
  },
  {
    id: 'fr-indas111-ofc',
    paper: 'fr',
    chapterNumber: 32,
    chapterName: 'Ind AS 111 · Joint Arrangements',
    concept: 'Separate Vehicle Override ("Other Facts and Circumstances")',
    reference: 'Ind AS 111 · Paras B15–B33',
    promptHint: 'When does a 50:50 incorporated company become a Joint Operation instead of a Joint Venture?',
    definition:
      'A joint arrangement NOT structured through a separate vehicle is ALWAYS a Joint Operation. If structured through a separate legal vehicle (company/LLP), assess: (1) Legal form, (2) Contractual terms modifying asset/liability rights, and (3) "Other Facts and Circumstances" (OFC): if the arrangement is designed to sell substantially all output exclusively to the joint parties AND relies continuously on the parties to settle its liabilities (cash-flow pass-through), it is a JOINT OPERATION!',
    caseContext:
      'Captive power plants or LNG regasification SPVs co-owned 50:50 by two industrial partners taking 100% of output at cost-plus trigger Joint Operation accounting.',
    examTip: 'Always walk through the 3-step Ind AS 111 flowchart in exam answers: Separate Vehicle? → Legal Form → Contractual Terms → Other Facts & Circumstances!',
  },

  // Unit 33: Ind AS 112
  {
    id: 'fr-indas112-interests',
    paper: 'fr',
    chapterNumber: 33,
    chapterName: 'Ind AS 112 · Disclosure of Interests in Other Entities',
    concept: 'Significant Judgements & Material NCI Pre-Elimination Summarised Financials',
    reference: 'Ind AS 112 · Paras 7–19, B10–B14',
    promptHint: 'Must summarised financial data disclosed for a 60%-owned subsidiary with material NCI be before or after inter-company eliminations?',
    definition:
      'Ind AS 112 mandates disclosure of significant judgements in determining control, joint control, or significant influence (e.g., consolidating with <50% shares or NOT consolidating with >50%), significant protective restrictions on moving cash/dividends within the group, and summarised financial information (current/non-current assets & liabilities, revenue, P&L, OCI, dividends paid to NCI) for every subsidiary with MATERIAL Non-Controlling Interests and material associates/JVs—strictly BEFORE inter-company eliminations!',
    caseContext:
      'Listed conglomerates with partially listed subsidiaries (like listed bank/retail arms) expose standalone subsidiary debt and dividend constraints via Ind AS 112.',
    examTip: 'Exam trap: Summarised financials for material NCI subsidiaries and JVs in Ind AS 112 are presented BEFORE intragroup eliminations (though after Ind AS 103 FV step-ups)!',
  },
  {
    id: 'fr-indas112-structured',
    paper: 'fr',
    chapterNumber: 33,
    chapterName: 'Ind AS 112 · Disclosure of Interests in Other Entities',
    concept: 'Unconsolidated Structured Entities & Maximum Loss Exposure Disclosures',
    reference: 'Ind AS 112 · Paras 24–31',
    promptHint: 'What must an NBFC disclose for off-balance-sheet securitisation trusts it sponsors without consolidating?',
    definition:
      'For Unconsolidated Structured Entities (SPVs, securitisation PTC trusts, debt funds where voting rights aren’t the dominant factor), disclose nature/purpose/size of the structured entity, carrying amounts of recognised interests (assets/liabilities on Balance Sheet), MAXIMUM exposure to loss (even if remote, including liquidity lines/guarantees), and any non-contractual financial support provided during the year (plus future intent to provide support).',
    caseContext:
      'Post-IL&FS shadow-bank distress, Ind AS 112 prevented NBFCs from hiding off-balance-sheet credit enhancement guarantees inside SPVs.',
    examTip: 'Unlike Ind AS 24, Ind AS 112 requires disclosing off-balance-sheet sponsorship support EVEN IF the entity holds zero equity stake in the structured entity!',
  },

  // Unit 34: Ind AS 113
  {
    id: 'fr-indas113-fairvalue',
    paper: 'fr',
    chapterNumber: 34,
    chapterName: 'Ind AS 113 · Fair Value Measurement',
    concept: 'Exit Price Framework, Principal vs Most Advantageous Market & Costs',
    reference: 'Ind AS 113 · Paras 9, 16–26',
    promptHint: 'In fair value computation, are transaction costs and transport costs deducted from market price?',
    definition:
      'Fair value is a market-participant EXIT price at measurement date in an orderly transaction. Always look first to the Principal Market (greatest volume & activity for that asset/liability—only if NONE exists, pick Most Advantageous Market after deducting both transaction & transport costs). In computing Fair Value itself: DEDUCT Transport Costs (location attribute), but NEVER deduct Transaction Costs (brokerage/stamp duty—unless measuring FVLCD under Ind AS 36/105)!',
    caseContext:
      'Agri/commodity exporters valuing physical inventory/biological assets across Mumbai vs Rotterdam hubs must keep Transport deducted and Transaction costs out of Ind AS 113 FV.',
    examTip: 'Remember: Use Most Advantageous Market ONLY to select WHICH market if no Principal Market exists—never adjust the selected market’s price for transaction costs!',
  },
  {
    id: 'fr-indas113-hierarchy',
    paper: 'fr',
    chapterNumber: 34,
    chapterName: 'Ind AS 113 · Fair Value Measurement',
    concept: 'Levels 1–3 Hierarchy, Blockage Factor Ban & Highest-and-Best Use',
    reference: 'Ind AS 113 · Paras 27–33, 69, 72–93',
    promptHint: 'Can a PE fund apply a 15% illiquidity/blockage discount when valuing a 22% stake in a listed company?',
    definition:
      'Hierarchy prioritises Level 1 (unadjusted quoted active-market prices) → Level 2 (observable market inputs for similar assets/yield curves) → Level 3 (unobservable DCF/management inputs, demanding sensitivity disclosures). Blockage Factor discounts for large holding size are STRICTLY PROHIBITED (Level 1 = P × Q always; though control premium in Ind AS 103 valuation of a whole controlling block isn’t a blockage adjustment). Non-financial assets use Highest-and-Best Use (physically possible, legally permissible, financially feasible).',
    caseContext:
      'Crucial for valuing unlisted subsidiary stakes, startup CCPS, and large listed promoter blocks held by NBFCs/funds.',
    examTip: 'Fair value of a Liability reflects Non-Performance Risk (including the entity’s OWN credit risk—not settlement value with counterparty).',
  },

  // Unit 35: Ind AS 115
  {
    id: 'fr-indas115-revenue',
    paper: 'fr',
    chapterNumber: 35,
    chapterName: 'Ind AS 115 · Revenue from Contracts with Customers',
    concept: '5-Step Control Model, Variable Consideration Constraint & Financing Component',
    reference: 'Ind AS 115 · Paras 9–65',
    promptHint: 'When do volume rebates, SLA penalties, or deferred 24-month payments adjust Transaction Price?',
    definition:
      'Revenue follows 5 steps: Identify Contract → Separate Distinct Performance Obligations → Determine Transaction Price → Allocate by Standalone Selling Price → Recognise as Control Transfers. Variable consideration (discounts, rebates, bonuses, returns) uses Expected Value or Most Likely Amount, constrained so significant revenue reversal is HIGHLY PROBABLE NOT to occur. Adjust for Significant Financing Component unless timing gap is ≤ 12 months (practical expedient) or driven by non-financing factors (e.g., retention for performance security).',
    caseContext:
      'EPC defence/infra milestone retentions and SaaS annual contracts apply Ind AS 115 financing vs security-retention distinctions.',
    examTip: 'Distinguish Contract Asset (conditional right beyond mere passage of time, e.g. unbilled milestone) from Receivable (unconditional right requiring only time)!',
  },
  {
    id: 'fr-indas115-principal-agent',
    paper: 'fr',
    chapterNumber: 35,
    chapterName: 'Ind AS 115 · Revenue from Contracts with Customers',
    concept: 'Principal (Gross) vs Agent (Net), Distinct Goods & Contract Modifications',
    reference: 'Ind AS 115 · Paras 18–29, B34–B38',
    promptHint: 'When does an e-commerce platform recognise gross order value vs net marketplace commission?',
    definition:
      'An entity is Principal (gross revenue) ONLY if it controls the specified good/service BEFORE customer transfer (indicators: primary fulfilment responsibility, inventory risk before/after order, pricing discretion)—otherwise Agent (net commission). Distinct promises require BOTH capable-of-being-distinct AND distinct within the context of the contract. Contract modifications form a SEPARATE contract if distinct goods are added at Standalone Selling Price; otherwise apply prospective or cumulative catch-up.',
    caseContext:
      'Quick-commerce and marketplace platforms like Zomato–Blinkit distinguish pure third-party marketplace commission (Agent) from dark-store owned-inventory sales (Principal).',
    examTip: 'Remember: Credit risk alone is NO longer an indicator of Principal status under Ind AS 115!',
    storylineId: 'zomato-blinkit',
  },
  {
    id: 'fr-indas115-overtime-repurchase',
    paper: 'fr',
    chapterNumber: 35,
    chapterName: 'Ind AS 115 · Revenue from Contracts with Customers',
    concept: 'Over-Time Recognition Criteria, Repurchase Agreements & Customer Licences',
    reference: 'Ind AS 115 · Paras 35, B52–B76',
    promptHint: 'When does a real-estate developer or custom equipment maker qualify to book revenue Over Time?',
    definition:
      'Recognise revenue OVER TIME if ANY 1 criterion holds: (a) customer simultaneously receives & consumes benefits (cleaning/SaaS support), (b) customer controls asset as created/enhanced (building on customer land), OR (c) asset has NO alternative use to entity AND entity has enforceable right to payment for performance completed to date (cost + reasonable margin). Repurchase forward/call options below original price → Lease (Ind AS 116); ≥ original price → Financing (Ind AS 109)!',
    caseContext:
      'Indian real-estate developers under RERA generally fail Over-Time criterion (c) on cancellation refunds—forcing Point-in-Time possession revenue recognition.',
    examTip: 'IP Licences split cleanly: Right-to-Access (dynamic brand updates → Over Time) vs Right-to-Use (static software/film copyright → Point in Time).',
  },

  // Unit 36: Ind AS 116
  {
    id: 'fr-indas116-leases',
    paper: 'fr',
    chapterNumber: 36,
    chapterName: 'Ind AS 116 · Leases',
    concept: 'Identified Asset, Substitution Rights, ROU Asset & Short-Term Exemptions',
    reference: 'Ind AS 116 · Paras 5–46, B9–B33',
    promptHint: 'When does a vendor’s "Substantive Substitution Right" prevent a logistics/server contract from being a Lease?',
    definition:
      'A contract is a Lease if it conveys the right to control the use of an IDENTIFIED asset for a period in exchange for consideration (excludes contracts where supplier has practical ability AND economic benefit to substitute assets throughout use). Lessees recognise a Lease Liability at PV of fixed + in-substance fixed + index-linked variable payments discounted at implicit rate (or IBR), plus ROU Asset. Optional practical expedients exempt Short-Term leases (≤ 12 months, no purchase option) and Low-Value assets (assessed when new, regardless of lessee size).',
    caseContext:
      'Air India’s fleet leases and Café Coffee Day’s store rationalisations capitalised multi-billion-rupee ROU assets and liabilities onto Ind AS balance sheets.',
    examTip: 'Pure sales-based variable lease payments (e.g., 5% of store retail revenue) are EXCLUDED from Lease Liability and expensed directly in P&L as incurred!',
    storylineId: 'cafe-coffee-day',
  },
  {
    id: 'fr-indas116-modifications',
    paper: 'fr',
    chapterNumber: 36,
    chapterName: 'Ind AS 116 · Leases',
    concept: 'Lease Modifications: Separate Lease vs Scope Increase vs Scope Reduction',
    reference: 'Ind AS 116 · Paras 44–46',
    promptHint: 'How do you account for cutting leased warehouse space from 10,000 sq ft to 6,000 sq ft mid-term?',
    definition:
      'A modification adding right-to-use additional asset(s) at Standalone Price (adjusted for contract circumstances) is a SEPARATE lease. All other modifications remeasure Lease Liability using REVISED discount rate at modification date: (a) extending term/rent or adding space below standalone price → adjust ROU Asset for exact liability change (zero P&L); (b) DECREASING scope (reducing sq ft or shortening term) → proportionately reduce ROU Asset & Lease Liability FIRST and book the difference immediately in P&L, then apply revised rate!',
    caseContext:
      'Retailers and IT companies downsizing office floors post-hybrid shifts booked immediate P&L modification gains upon cutting ROU scope.',
    examTip: 'Watch the two-step Scope Reduction rule: Step 1 proportionate ROU/Liability derecognition → P&L gain/loss; Step 2 remeasure remaining liability at NEW IBR → adjust ROU!',
  },
  {
    id: 'fr-indas116-slb-sublease',
    paper: 'fr',
    chapterNumber: 36,
    chapterName: 'Ind AS 116 · Leases',
    concept: 'Sale-and-Leaseback Gain Restriction & Intermediate Lessor Sublease Rule',
    reference: 'Ind AS 116 · Paras 61–66, 98–103',
    promptHint: 'How much profit is booked on selling an aircraft for ₹100 Cr (carrying ₹60 Cr) and leasing it back at PV ₹70 Cr?',
    definition:
      'If Sale-and-Leaseback meets Ind AS 115 sale criteria at fair value: Seller-Lessee measures ROU Asset at PROPORTION of previous carrying amount retained = Carrying Amount × (PV of Leaseback ÷ Fair Value), and recognises P&L gain ONLY on rights transferred to Buyer-Lessor! (If non-sale, both sides book Ind AS 109 secured loan). For Subleases, an Intermediate Lessor classifies the sublease as Finance or Operating Lease by reference to the HEAD-LEASE ROU ASSET—NOT the underlying physical asset!',
    caseContext:
      'Air India’s fleet sale-and-leasebacks deferred ~70% of gain via lower ROU asset depreciation instead of inflating Day-1 profit.',
    examTip: 'If Sale price ≠ Fair Value, treat below-FV shortfall as Prepayment of lease payments (adds to ROU) and above-FV excess as Additional Financing from buyer!',
    storylineId: 'air-india',
  },

  // Unit 37: Schedule III, Tech & PAIB Ethics
  {
    id: 'fr-c37-sched3-tech-ethics',
    paper: 'fr',
    chapterNumber: 37,
    chapterName: 'Schedule III Analysis, Accounting Tech & PAIB Ethics',
    concept: 'Schedule III Disclosures, Automated Ledger Controls & Rule 11(g) Audit Trails',
    reference: 'Companies Act Schedule III Div II · Rule 11(g)',
    promptHint: 'How do Schedule III analytical adjustments and ERP edit-log mandates protect FR integrity?',
    definition:
      'Schedule III Division II (Ind AS) mandates granular disclosures: Trade Receivables/Payables & CWIP ageing buckets (including overdue/MSME splits), Benami/Wilful Defaulter/Crypto/Struck-off Company notes, and 11 analytical financial ratios with >25% variance explanations. Financial analysis normalises EBITDA/ROCE for Ind AS 116 lease depreciation/interest and unrealised FVTPL gains, backed by Rule 11(g) tamper-proof ERP audit trails.',
    caseContext:
      'Adani–Hindenburg debt-ratio scrutiny and Satyam’s false-invoice overrides show why earnings quality and ERP log integrity sit at the core of CA Final FR.',
    examTip: 'Remember Schedule III Div II classifies Lease Liabilities explicitly under Financial Liabilities (Current vs Non-Current) on the face of the Balance Sheet!',
    storylineId: 'satyam',
  },
  {
    id: 'fr-c37-paib-ethics',
    paper: 'fr',
    chapterNumber: 37,
    chapterName: 'Schedule III Analysis, Accounting Tech & PAIB Ethics',
    concept: 'PAIB Ethical Dilemmas, Earnings Management Pressure & NOCLAR Escalation',
    reference: 'IESBA Code Part 2 (PAIB) · ICAI Ethics',
    promptHint: 'How must a CFO / CA in employment respond when pressured to capitalise repairs or defer ECL provisions?',
    definition:
      'Professional Accountants in Business (PAIB) face Self-Interest and Intimidation threats to Integrity and Objectivity when management seeks aggressive Ind AS judgements (e.g., delaying Stage 2 ECL, omitting Ind AS 37 provisions, hiding RPTs). Under ICAI/IESBA NOCLAR rules: verify facts & Ind AS mandate, decline preparing misleading information, escalate internally to CFO/Audit Committee/TCWG, document thoroughly, evaluate statutory reporting/regulator disclosure if unchecked, and resign/dissociate if unresolved.',
    caseContext:
      'Applies to whistleblowing CFO/controller scenarios in listed startups and corporate groups facing covenant breaches.',
    examTip: 'In CA Final FR ethics caselets, ALWAYS pair the technical Ind AS correction with exact IESBA threats (Self-Interest/Intimidation) and step-by-step escalation!',
  },
];
