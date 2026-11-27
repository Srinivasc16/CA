import type { FlashcardItem } from './flashcards.ts';

// Strictly SA-Wise & Audit-Unit-Wise Flashcards (49 unmixed units, 2–3 cards per SA/unit)
export const AUDIT_FLASHCARDS: FlashcardItem[] = [
  // Unit 1: SQC 1
  {
    id: 'aud-sqc1-elements',
    paper: 'audit',
    chapterNumber: 1,
    chapterName: 'SQC 1 · Quality Control for Firms',
    concept: 'Firm-Level 6 Elements, Partner Rotation (7 Years) & Independence',
    reference: 'SQC 1 · Paras 6–27 · Companies Act s.139',
    promptHint: 'How does SQC 1’s partner rotation rule differ from Companies Act s.139 firm rotation?',
    definition:
      'SQC 1 mandates firm-wide quality systems across 6 elements: Leadership, Ethical Requirements (independence), Acceptance/Continuance of clients, Human Resources, Engagement Performance, and Monitoring. Under SQC 1, the Engagement Partner on a LISTED entity must rotate at least every 7 years (vs s.139 statutory rotation: 5 yrs individual auditor / 10 yrs audit firm). Obtain annual written independence confirmations from ALL personnel.',
    caseContext:
      'NFRA disciplinary orders scrutinise firm-level independence confirmations and undisclosed non-audit network fees across audit networks.',
    examTip: 'Remember SQC 1 covers ALL firms performing audits, reviews, other assurance AND related services—not just statutory audits!',
  },
  {
    id: 'aud-sqc1-eqcr-retention',
    paper: 'audit',
    chapterNumber: 1,
    chapterName: 'SQC 1 · Quality Control for Firms',
    concept: 'EQCR Timing Before Report Date & 7-Year File Retention Mandate',
    reference: 'SQC 1 · Paras 60–85',
    promptHint: 'What is the minimum retention period for audit documentation, and can an audit report be released pending EQCR?',
    definition:
      'Engagement Quality Control Review (EQCR) is mandatory for ALL listed-entity audits and other high-risk engagements—the audit report MUST NOT be dated until EQCR is completed! Final engagement files must be assembled within 60 days after report date and retained by the firm for NOT LESS THAN 7 YEARS from the date of the auditor’s report (or group report, if later).',
    caseContext:
      'NFRA sanctioned auditors in corporate collapses where EQCR sign-off timestamps occurred days after the audit report date.',
    examTip: 'Lock in both SQC 1 numbers: 60 days max to assemble final file + 7 years minimum retention period!',
  },

  // Unit 2: SA 200
  {
    id: 'aud-sa200-scepticism',
    paper: 'audit',
    chapterNumber: 2,
    chapterName: 'SA 200 · Overall Objectives of the Independent Auditor',
    concept: 'Reasonable Assurance, Professional Scepticism & Professional Judgement',
    reference: 'SA 200 · Paras 5–17',
    promptHint: 'Why is "Reasonable Assurance" high—yet never absolute—and what breaks Professional Scepticism?',
    definition:
      'SA 200 requires obtaining Reasonable Assurance (high, not absolute) that financial statements as a whole are free from material misstatement due to fraud or error. Professional Scepticism requires a questioning mind alert to contradictory evidence or fraud conditions—past experience of management honesty NEVER relieves the auditor from maintaining scepticism. Professional Judgement applies training and experience across materiality, RoMM, and evidence evaluation.',
    caseContext:
      'In Satyam and DHFL, auditors accepted management explanations and forged confirmations at face value instead of exercising SA 200 scepticism.',
    examTip: 'Scepticism does NOT mean assuming management is dishonest, NOR blindly believing management is always honest!',
    storylineId: 'satyam',
  },
  {
    id: 'aud-sa200-limitations',
    paper: 'audit',
    chapterNumber: 2,
    chapterName: 'SA 200 · Overall Objectives of the Independent Auditor',
    concept: 'Inherent Limitations of an Audit & Unconditional vs Conditional Requirements',
    reference: 'SA 200 · Paras 22–24, A45–A52',
    promptHint: 'Which three structural factors make it impossible to eliminate Audit Risk to zero?',
    definition:
      'Audit risk cannot drop to zero due to Inherent Limitations: (1) Nature of financial reporting (management judgement estimates like ECL/useful life), (2) Nature of audit procedures (selective testing/sampling, inability to compel forged-document forensics, management collusion), and (3) Timeliness & cost-benefit balance. Note: inability to verify an extraordinary fraud NEVER becomes a cost-saving excuse to omit a required procedure!',
    caseContext:
      'Explains why management collusion using falsified external documents can initially evade standard sampling unless forensic red flags arise.',
    examTip: 'Difficulty, time, or cost is NEVER a valid basis to omit an audit procedure for which no alternative exists.',
  },

  // Unit 3: SA 210
  {
    id: 'aud-sa210-preconditions',
    paper: 'audit',
    chapterNumber: 3,
    chapterName: 'SA 210 · Agreeing the Terms of Audit Engagements',
    concept: 'Preconditions for an Audit & Imposed Scope Limitation Before Acceptance',
    reference: 'SA 210 · Paras 6–8, 13',
    promptHint: 'What must an auditor do if management refuses access to key branches or rejects FRFW before signing the engagement letter?',
    definition:
      'Two Preconditions must exist before accepting: (1) Financial Reporting Framework (FRFW) is acceptable, and (2) Management acknowledges its responsibility for FS preparation, internal controls, and unrestricted access to info/personnel. If management imposes a scope limitation BEFORE acceptance so severe that a Disclaimer of Opinion would result, the auditor MUST NOT accept the engagement (unless mandated by law).',
    caseContext:
      'Prevents firms from knowingly onboarding distressed or opaque entities merely to issue an immediate disclaimer.',
    examTip: 'Distinguish timing: pre-acceptance severe scope limit → decline engagement; post-acceptance management-imposed limit → ask removal first, else Disclaim/withdraw under SA 705.',
  },
  {
    id: 'aud-sa210-change-terms',
    paper: 'audit',
    chapterNumber: 3,
    chapterName: 'SA 210 · Agreeing the Terms of Audit Engagements',
    concept: 'Request to Change Terms to Lower Assurance & Recurring Audit Letters',
    reference: 'SA 210 · Paras 13–17',
    promptHint: 'Can an auditor switch a Statutory Audit mid-way into a Limited Review because management wants to hide inventory problems?',
    definition:
      'The auditor shall NOT agree to a change in terms where there is NO reasonable justification (e.g., management wants lower assurance to avoid a qualified opinion on receivables/inventory). Valid justifications include misunderstanding of original nature or changed regulatory circumstances. For recurring audits, assess whether revised terms or reminders are needed (e.g., revised management/laws/framework).',
    caseContext:
      'Protects independence when unlisted borrowers ask auditors to convert an agreed audit into a SRS 4410 compilation mid-assignment.',
    examTip: 'If you cannot agree to the unjustified downgrade and management blocks continuing the audit, withdraw and check statutory/TCWG reporting obligations!',
  },

  // Unit 4: SA 220
  {
    id: 'aud-sa220-partner',
    paper: 'audit',
    chapterNumber: 4,
    chapterName: 'SA 220 · Quality Control for an Audit of Financial Statements',
    concept: 'Engagement Partner Leadership, Competence & Independence Threats',
    reference: 'SA 220 · Paras 8–14',
    promptHint: 'Who carries ultimate engagement-level responsibility for direction, supervision, and file review?',
    definition:
      'SA 220 applies SQC 1 policies at the INDIVIDUAL AUDIT level. The Engagement Partner bears overall responsibility for audit quality, evaluating team ethical compliance & independence throughout the audit, verifying client/engagement acceptance conclusions, and confirming the engagement team (plus any auditor’s expert) collectively possesses competence and time.',
    caseContext:
      'NFRA penalised audit partners who delegated entire subsidiary/estimate audits to junior staff without documented partner review of significant risk workpapers.',
    examTip: 'Unlike SQC 1 (firm-level Managing Partner responsibility), SA 220 places day-to-day audit quality squarely on the Engagement Partner!',
  },
  {
    id: 'aud-sa220-eqcr-diff',
    paper: 'audit',
    chapterNumber: 4,
    chapterName: 'SA 220 · Quality Control for an Audit of Financial Statements',
    concept: 'Engagement Review, Differences of Opinion & Listed-Entity EQCR Procedures',
    reference: 'SA 220 · Paras 16–23',
    promptHint: 'What must the Engagement Quality Control Reviewer evaluate for a listed company before sign-off?',
    definition:
      'Before dating the audit report, the Engagement Partner must review documentation to confirm sufficient appropriate evidence supports conclusions. For listed-entity audits, the EQCR Reviewer MUST evaluate: team independence, whether appropriate consultation occurred on contentious matters, whether workpapers reflect judgements on significant risks, and whether the proposed report is appropriate. Unresolved Differences of Opinion follow firm escalation policies—report cannot be dated until resolved.',
    caseContext:
      'Crucial safeguard when an engagement partner wants to issue an unmodified opinion despite audit team reservations on going concern or revenue cut-off.',
    examTip: 'EQCR does NOT reduce the Engagement Partner’s legal/professional responsibility for the audit opinion.',
  },

  // Unit 5: SA 230
  {
    id: 'aud-sa230-documentation',
    paper: 'audit',
    chapterNumber: 5,
    chapterName: 'SA 230 · Audit Documentation',
    concept: 'Experienced Auditor Benchmark, Form/Content & 60-Day Assembly Limit',
    reference: 'SA 230 · Paras 7–14',
    promptHint: 'Does oral explanation after an inspection cure missing working papers?',
    definition:
      'Audit documentation must enable an Experienced Auditor (having no previous connection with the audit) to understand nature/timing/extent of procedures, evidence obtained, and significant judgements. Oral explanations NEVER substitute for missing documentation ("not documented = not done"). Final audit file assembly is administrative (no new audit procedures/conclusions!) and must finish within 60 days after report date.',
    caseContext:
      'NFRA and ICAI QRB inspections treat undocumented journal-entry tests or verbal client assurances as complete failure of audit procedures.',
    examTip: 'Record three specific IDs for every sample tested: WHO performed + date, WHO reviewed + date/extent, and IDENTIFYING characteristics of items tested!',
  },
  {
    id: 'aud-sa230-post-assembly',
    paper: 'audit',
    chapterNumber: 5,
    chapterName: 'SA 230 · Audit Documentation',
    concept: 'Post-Assembly Exceptional Changes & Ownership/Confidentiality Rules',
    reference: 'SA 230 · Paras 15–16 · SQC 1',
    promptHint: 'If new information surfaces 4 months after report issue, what 3 details must be added if files are modified?',
    definition:
      'After the 60-day assembly window, NEVER delete or discard existing documentation before the 7-year retention period ends. If exceptional circumstances require adding/modifying documentation after assembly (e.g., new SA 560 facts), document: (1) specific reasons for change, (2) WHEN and BY WHOM changes were made and reviewed. Unless specified by law, working papers are the PROPERTY OF THE AUDITOR (client has no right to demand copies, though auditor may share extracts at discretion).',
    caseContext:
      'Backdating or silently overwriting electronic audit folders post-report triggers immediate NFRA suspension for tampering.',
    examTip: 'Remember: Audit files belong solely to the auditor—never hand over original working papers to the client, regulator-access rules aside.',
  },

  // Unit 6: SA 240
  {
    id: 'aud-sa240-override',
    paper: 'audit',
    chapterNumber: 6,
    chapterName: 'SA 240 · The Auditor’s Responsibilities Relating to Fraud',
    concept: 'Fraud Triangle, Revenue Presumption & Mandatory Management-Override Procedures',
    reference: 'SA 240 · Paras 26, 31–33',
    promptHint: 'Which three mandatory audit procedures MUST be performed on EVERY audit against Management Override of Controls?',
    definition:
      'Fraud risk factors track Incentive/Pressure, Opportunity, and Rationalisation. SA 240 presumes fraud risk in Revenue Recognition (rebuttable ONLY with documented justification). Because Management Override risk exists in ALL entities (non-rebuttable!), ALWAYS perform 3 mandatory procedures: (1) Test appropriateness of Journal Entries & period-end adjustments, (2) Review Accounting Estimates for management bias (retrospective review of prior year), and (3) Evaluate business rationale for significant unusual transactions outside normal course.',
    caseContext:
      'Satyam’s top-side fictitious revenue entries and period-end ledger overrides bypassed routine clerk controls—precisely what Para 32 targets.',
    examTip: 'Even if internal controls look spotless, NEVER skip the 3 Management Override procedures under Para 32!',
    storylineId: 'satyam',
  },
  {
    id: 'aud-sa240-risk-response',
    paper: 'audit',
    chapterNumber: 6,
    chapterName: 'SA 240 · The Auditor’s Responsibilities Relating to Fraud',
    concept: 'Engagement Team Fraud Brainstorming, Unpredictability & Misstatement Testing',
    reference: 'SA 240 · Paras 15–30',
    promptHint: 'How must overall audit strategy respond when fraud risk factors indicate management bias?',
    definition:
      'Hold an Engagement Team discussion on susceptibility to fraud (even with trusted clients). Overall responses to assessed fraud RoMM include assigning more experienced staff/forensic specialists, evaluating aggressive accounting policies, and incorporating UNPREDICTABILITY into audit procedures (unannounced inventory counts, shifting materiality/testing locations, non-routine automated queries). If a misstatement may indicate fraud, NEVER treat it as an isolated error—reassess reliability of ALL management representations!',
    caseContext:
      'Byju’s and distressed NBFC audits needed unpredictable physical/revenue cut-off checks and deeper scrutiny of channel-partner credit notes.',
    examTip: 'If you suspect senior management fraud, do NOT just ask the suspected CFO—escalate immediately to Audit Committee/TCWG and reassess continuing the audit!',
  },
  {
    id: 'aud-sa240-escalation',
    paper: 'audit',
    chapterNumber: 6,
    chapterName: 'SA 240 · The Auditor’s Responsibilities Relating to Fraud',
    concept: 'Fraud Reporting Escalation: TCWG, Companies Act s.143(12) ADT-4 & Withdrawal',
    reference: 'SA 240 · Paras 38–43 · Companies Act s.143(12)',
    promptHint: 'What distinguishes statutory ADT-4 Central Govt fraud reporting from SA 240 internal TCWG communication?',
    definition:
      'Communicate ANY identified/suspected fraud promptly to appropriate management level (or TCWG if management is involved or fraud is material). Under Companies Act s.143(12) & Rule 13, if fraud by officers/employees against the company involves ≥ ₹1 crore: report to Board/Audit Committee within 2 days seeking reply within 45 days, then file Form ADT-4 with Central Government within 15 days of reply (or 45-day expiry). If management integrity makes continuing impossible, consider legal advice and withdrawal (and ADT-3 if resigning).',
    caseContext:
      'Statutory auditors in corporate fraud scandals face criminal/NFRA liability when failing to file timely ADT-4 reports after discovering officer-led siphoning.',
    examTip: 'Thresholds matter: ≥ ₹1 Cr officer/employee fraud → Board + Central Govt (ADT-4); < ₹1 Cr → Board/Audit Committee within 2 days + Annual Report disclosure (no ADT-4)!',
    storylineId: 'byjus-crisis',
  },

  // Unit 7: SA 250
  {
    id: 'aud-sa250-laws',
    paper: 'audit',
    chapterNumber: 7,
    chapterName: 'SA 250 · Consideration of Laws & Regulations in an Audit',
    concept: 'Category 1 (Direct FS Laws) vs Category 2 (Operational Laws) Responsibilities',
    reference: 'SA 250 · Paras 6, 13–17',
    promptHint: 'Contrast the auditor’s duty toward Income-tax / Schedule III vs Labour / Pollution laws.',
    definition:
      'SA 250 splits laws into two categories: (1) Direct-Effect Laws determining reported amounts & disclosures (Companies Act, Income-tax Act, 2025, GST)—obtain SUFFICIENT APPROPRIATE EVIDENCE of compliance; (2) Other Operational Laws affecting ability to continue/penalties (SEBI, RBI, FEMA, Environmental, Labour)—perform ONLY specified procedures: inquire of management/TCWG AND inspect correspondence with licensing/regulatory authorities, while staying alert to non-compliance indicators (unexplained fines, cash payments, adverse press).',
    caseContext:
      'Paytm Payments Bank’s RBI Section 35A restrictions and FIU-IND PMLA penalties show how Category 2 banking/KYC violations cascade into Going Concern and Going-Forward FS impact.',
    examTip: 'Auditors are NOT expected to prevent non-compliance or detect every operational violation—only obtain evidence for Direct Laws and perform inquiry + regulator-correspondence inspection for Operational Laws!',
    storylineId: 'paytm-rbi',
  },
  {
    id: 'aud-sa250-reporting',
    paper: 'audit',
    chapterNumber: 7,
    chapterName: 'SA 250 · Consideration of Laws & Regulations in an Audit',
    concept: 'Identified/Suspected Non-Compliance (NOCLAR) Escalation & Opinion Impact',
    reference: 'SA 250 · Paras 18–28',
    promptHint: 'What if TCWG refuses to remediate a material legal breach affecting the financial statements?',
    definition:
      'When non-compliance is identified/suspected: understand the act & circumstances, evaluate FS impact (fines, contingencies under Ind AS 37, going concern), discuss with management/higher authority/TCWG, and take legal advice if senior management is complicit. If material non-compliance isn’t adequately reflected in FS → Qualified or Adverse opinion (SA 705); if client blocks investigation → Qualified or Disclaimer. Assess external regulatory reporting duties (RBI/SEBI/NFRA/Central Govt) overriding confidentiality.',
    caseContext:
      'NFRA expects auditors uncovering FEMA/PMLA/SEBI breaches to verify Ind AS 37 provisioning and consider external statutory escalation rather than burying issues.',
    examTip: 'Mention NOCLAR synergy: under IESBA/ICAI Ethics, confidentiality is overridden when law mandates or permits public-interest regulatory disclosure.',
  },

  // Unit 8: SA 260
  {
    id: 'aud-sa260-matters',
    paper: 'audit',
    chapterNumber: 8,
    chapterName: 'SA 260 · Communication with Those Charged with Governance',
    concept: 'Core Matters to Communicate to TCWG (Audit Committee / Board)',
    reference: 'SA 260 · Paras 11–17',
    promptHint: 'Which 5 mandatory blocks must the auditor communicate to the Audit Committee under SA 260?',
    definition:
      'SA 260 mandates communicating: (1) Auditor’s responsibilities in relation to FS audit, (2) Planned scope & timing (including identified Significant Risks—without compromising audit unpredictability!), (3) Significant findings (qualitative views on accounting policies/estimates/disclosures, significant difficulties encountered, uncorrected/significant written representations, matters affecting report wording like KAM/EOM/modifications), and (4) For LISTED entities: formal written statement on Independence, safeguards, and audit/non-audit fees.',
    caseContext:
      'Audit Committees of listed Indian banks/corporates track SA 260 independence letters and qualitative estimate challenges before approving results.',
    examTip: 'Highlight Qualitative Practices: communicate NOT just GAAP violations, but also technically acceptable policies/estimates that are aggressive or on the edge!',
  },
  {
    id: 'aud-sa260-process',
    paper: 'audit',
    chapterNumber: 8,
    chapterName: 'SA 260 · Communication with Those Charged with Governance',
    concept: 'Two-Way Communication Adequacy, Written vs Oral Form & Timing',
    reference: 'SA 260 · Paras 18–22',
    promptHint: 'When MUST SA 260 communications be strictly in writing, and what if two-way dialogue breaks down?',
    definition:
      'Communication must be TIMELY so TCWG can take appropriate action. Significant findings and Listed-Entity Independence disclosures MUST be in WRITING when oral communication isn’t adequate. Evaluate whether two-way communication between auditor and TCWG has been adequate for audit purposes—if NOT (e.g., Audit Committee ignores warnings or shields management), evaluate impact on RoMM, sufficiency of evidence, and possible SA 705 scope modification or withdrawal.',
    caseContext:
      'When promoter-dominated boards sideline independent Audit Committees (like in historical governance scandals), broken two-way SA 260 communication signals high fraud risk.',
    examTip: 'If TCWG restricts communication or is non-responsive, consider communicating with owners/shareholders or regulators!',
  },

  // Unit 9: SA 265
  {
    id: 'aud-sa265-deficiency',
    paper: 'audit',
    chapterNumber: 9,
    chapterName: 'SA 265 · Communicating Deficiencies in Internal Control',
    concept: 'Internal Control Deficiency vs Significant Deficiency Indicators',
    reference: 'SA 265 · Paras 6–8, A5–A7',
    promptHint: 'What elevates a routine control gap into a "Significant Deficiency" requiring Audit Committee attention?',
    definition:
      'A Deficiency exists when a control is designed/operated poorly or missing, failing to prevent/detect/correct misstatements timely. A SIGNIFICANT DEFICIENCY is one of sufficient importance (judgement-based, considering potential—not just actual!—misstatement size, fraud susceptibility, subjective estimates, or ineffective Audit Committee oversight) to merit TCWG attention. Absence of fraud/error to date does NOT disqualify a control flaw from being a Significant Deficiency.',
    caseContext:
      'Failure of super-user ERP access controls or absent maker-checker on manual journal entries qualifies as Significant Deficiency even before fraud occurs.',
    examTip: 'Remember: SA 265 creates NO duty to design extra procedures just to hunt for control deficiencies—it governs communicating those noticed during audit!',
  },
  {
    id: 'aud-sa265-letter',
    paper: 'audit',
    chapterNumber: 9,
    chapterName: 'SA 265 · Communicating Deficiencies in Internal Control',
    concept: 'Mandatory Written Letter of Significant Deficiencies & Content Rules',
    reference: 'SA 265 · Paras 9–11',
    promptHint: 'What disclaimer MUST accompany every SA 265 Management Letter on Significant Deficiencies?',
    definition:
      'The auditor MUST communicate Significant Deficiencies in WRITING to TCWG on a timely basis (and to appropriate management timely unless inappropriate—e.g., management fraud/weakness). The written communication MUST explain: (1) description of deficiencies & potential effects (need not quantify), and (2) context disclaimer clarifying that the audit expressed an opinion on FS—NOT on effectiveness of internal control overall (unless separately reporting ICFR under s.143(3)(i)) and covered only deficiencies identified during the audit.',
    caseContext:
      'Listed-company auditors align SA 265 Significant Deficiency letters with Companies Act s.143(3)(i) ICFR reporting.',
    examTip: 'Even if management already promised to fix a Significant Deficiency, the auditor MUST still communicate it in writing to TCWG!',
  },

  // Unit 10: SA 299
  {
    id: 'aud-sa299-liability',
    paper: 'audit',
    chapterNumber: 10,
    chapterName: 'SA 299 · Joint Audit of Financial Statements',
    concept: 'Joint Audit Work Allocation & Individual vs Joint-and-Several Liability',
    reference: 'SA 299 · Paras 7–15',
    promptHint: 'When are joint auditors strictly individually liable vs jointly and severally liable?',
    definition:
      'Joint auditors jointly plan and document formal Work Allocation signed by all joint auditors (communicated to TCWG). Each auditor is INDIVIDUALLY responsible for their allocated work area (evaluating risk, audit procedures, documentation). ALL joint auditors are JOINTLY & SEVERALLY responsible for: (1) Undivided work not allocated, (2) Common decisions on NTE of procedures for common areas, (3) Matters brought to notice of co-auditors by any one joint auditor where all agree, (4) Statutory/FRFW disclosure compliance of FS as a whole, and (5) Ensuring Audit Report complies with SAs & law.',
    caseContext:
      'PSU banks and mega-mergers (like SBI, HDFC Bank, IOCL) engage multiple CA firms under SA 299 joint audit mandates.',
    examTip: 'Key distinction: One joint auditor is NOT required to review the workpapers of another joint auditor for allocated work—each relies on the other’s competence!',
  },
  {
    id: 'aud-sa299-disagreement',
    paper: 'audit',
    chapterNumber: 10,
    chapterName: 'SA 299 · Joint Audit of Financial Statements',
    concept: 'Disagreement Between Joint Auditors, Separate Reports & Cross-Referencing',
    reference: 'SA 299 · Paras 16–20',
    promptHint: 'Must a minority joint auditor sign a majority unmodified report with a dissent note, or issue a separate report?',
    definition:
      'Before finalising the audit report, joint auditors discuss and communicate conclusions in writing to each other. A joint auditor is NOT bound by the views of the majority of joint auditors regarding opinion/modifications! If joint auditors disagree on matters covered by the audit opinion or reporting paragraphs, they express their opinions in SEPARATE AUDIT REPORTS—and each report MUST make a reference to the separate audit report(s) issued by the other joint auditor(s) in an Other Matter paragraph (SA 706).',
    caseContext:
      'Crucial safeguard preventing co-auditors from being forced to sign off on aggressive bank NPA classifications or revenue bookings.',
    examTip: 'No majority rule in SA 299 opinions: disagreement → separate audit reports + Other Matter cross-reference in each report!',
  },

  // Unit 11: SA 300
  {
    id: 'aud-sa300-strategy-plan',
    paper: 'audit',
    chapterNumber: 11,
    chapterName: 'SA 300 · Planning an Audit of Financial Statements',
    concept: 'Overall Audit Strategy vs Detailed Audit Plan & Preliminary Activities',
    reference: 'SA 300 · Paras 6–10',
    promptHint: 'Which comes first—the Overall Audit Strategy or the Audit Plan—and how do they differ?',
    definition:
      'Preliminary Engagement Activities (SA 220 client continuance, independence verification, SA 210 engagement terms) come BEFORE planning. The Overall Audit Strategy sets the Scope, Timing, and Direction of the audit and guides resource deployment (locations, specialists, materiality). Once Strategy is established, the Detailed Audit Plan sets exact Nature, Timing, and Extent (NTE) of Risk Assessment Procedures (SA 315) and Further Audit Procedures (SA 330) at assertion level.',
    caseContext:
      'Multi-plant conglomerates deploy SA 300 Strategy first to allocate branch teams, IT specialists, and inventory-count dates before writing unit audit programmes.',
    examTip: 'Planning is NOT a discrete phase—it is a continuous and iterative process throughout the entire engagement up to completion!',
  },
  {
    id: 'aud-sa300-initial-update',
    paper: 'audit',
    chapterNumber: 11,
    chapterName: 'SA 300 · Planning an Audit of Financial Statements',
    concept: 'Mandatory Plan Updates & Additional Considerations in Initial Audit Engagements',
    reference: 'SA 300 · Paras 10–13',
    promptHint: 'What extra planning steps apply in your very first year auditing a new client?',
    definition:
      'Auditors must update/change both Strategy and Plan during the audit whenever unexpected events, conditions, or evidence conflict with initial assumptions. In an Initial Audit Engagement (first-year audit), additionally plan: (1) Communicating with the Predecessor Auditor (and CA Act First Schedule Clause 8 NOC check), (2) Arrangements to inspect predecessor working papers on Opening Balances (SA 510), (3) Reviewing firm quality-control procedures for first-time audits, and (4) Assessing major issues discussed with management during selection.',
    caseContext:
      'Mandatory statutory firm rotation every 10 years (s.139(2)) routinely triggers SA 300 Initial Audit planning transitions across Nifty 500 companies.',
    examTip: 'Document BOTH Strategy and Plan (plus any significant mid-audit changes and WHY they were made) under SA 300 Para 12!',
  },

  // Unit 12: SA 315
  {
    id: 'aud-sa315-components',
    paper: 'audit',
    chapterNumber: 12,
    chapterName: 'SA 315 · Identifying & Assessing Risks of Material Misstatement',
    concept: 'Risk Assessment Procedures, Financial Assertions & 5 COSO Control Components',
    reference: 'SA 315 · Paras 5–24',
    promptHint: 'Which three Risk Assessment Procedures uncover RoMM, and what are the 5 Internal Control components?',
    definition:
      'Risk Assessment Procedures combine: (1) Inquiries of management, internal audit, & operational staff, (2) Analytical procedures, and (3) Observation & Inspection (never inquiry alone!). Controls comprise 5 components: Control Environment, Entity’s Risk Assessment Process, Information System & Communication, Control Activities, and Monitoring of Controls. Assess RoMM at both Overall Financial Statement level (pervasive) and Assertion level (Occurrence/Completeness/Accuracy/Cut-off/Classification for flows; Existence/Rights/Valuation/Completeness for balances).',
    caseContext:
      'Weak "Tone at the Top" (Control Environment) creates pervasive FS-level RoMM across every account balance.',
    examTip: 'Notice Walk-Throughs (tracing one transaction end-to-end) test Design & Implementation—NOT Operating Effectiveness (which requires SA 330 Tests of Controls)!',
  },
  {
    id: 'aud-sa315-sig-risks',
    paper: 'audit',
    chapterNumber: 12,
    chapterName: 'SA 315 · Identifying & Assessing Risks of Material Misstatement',
    concept: 'Identifying Significant Risks & Mandatory Audit Response Consequences',
    reference: 'SA 315 · Paras 27–31',
    promptHint: 'What characteristics flag an area as a "Significant Risk", and what 3 extra duties follow automatically?',
    definition:
      'Significant Risks require special audit consideration—judged EXCLUDING effects of identified controls (inherent risk basis!). Indicators include: Fraud risk, major recent economic/accounting/regulatory developments, complex transactions, Significant Related-Party deals, high degree of subjectivity in measurement/estimates, and unusual transactions outside normal business. Consequences: MUST obtain understanding of entity controls over that risk (Para 29), CANNOT rely solely on analytical procedures (SA 330), and CANNOT rely on prior-year control testing!',
    caseContext:
      'Related-party loans, ECL credit provisioning, and complex Ind AS 103 fair-value step-ups automatically qualify as Significant Risks.',
    examTip: 'Always assess Significant Risk on INHERENT risk BEFORE considering management controls ("don’t let strong controls hide an inherently risky area")!',
  },

  // Unit 13: SA 320
  {
    id: 'aud-sa320-benchmarks',
    paper: 'audit',
    chapterNumber: 13,
    chapterName: 'SA 320 · Materiality in Planning and Performing an Audit',
    concept: 'Overall Materiality Benchmarks, Performance Materiality & Specific Classes',
    reference: 'SA 320 · Paras 9–11',
    promptHint: 'Why is Performance Materiality always set lower than Overall Materiality for Financial Statements?',
    definition:
      'Overall Materiality (percentage of an appropriate benchmark: ~5% PBT for profit-oriented firms, or Revenue/Gross Margin/Net Assets for loss-making/asset-heavy entities) is set using professional judgement regarding users’ economic decisions. Performance Materiality (typically 50%–75% of Overall Materiality) is set LOWER to reduce aggregation risk—the probability that uncorrected & undetected misstatements combined exceed Overall Materiality. Specific lower materiality may also apply to sensitive classes (e.g., KMP remuneration, RPTs).',
    caseContext:
      'Loss-making Indian tech startups cannot base materiality on PBT—auditors shift benchmarks to Revenue or Total Expenses/Assets.',
    examTip: 'Normalise PBT for one-off extraordinary gains/losses (e.g. one-time plant sale) before computing materiality benchmark!',
  },
  {
    id: 'aud-sa320-revision',
    paper: 'audit',
    chapterNumber: 13,
    chapterName: 'SA 320 · Materiality in Planning and Performing an Audit',
    concept: 'Mandatory Mid-Audit Materiality Revision & Downstream Impact on NTE',
    reference: 'SA 320 · Paras 12–14',
    promptHint: 'What must happen to sample sizes and Performance Materiality if Q4 profits collapse 40% below planning estimates?',
    definition:
      'Materiality MUST be revised during the audit if the auditor becomes aware of information that would have caused a different initial amount (e.g., major actual profit drop vs draft budget, disposal of a major business segment). If revised materiality is LOWER than initial materiality, re-evaluate whether Performance Materiality remains appropriate AND whether Nature, Timing, and Extent of further audit procedures already performed remain sufficient!',
    caseContext:
      'Rapidly deteriorating NBFC/airline earnings between interim planning (Oct) and March audit force downward materiality revision and expanded sample testing.',
    examTip: 'Document EVERY materiality figure and revision: Overall Materiality, Specific Materiality (if any), Performance Materiality, and any mid-audit changes!',
  },

  // Unit 14: SA 330
  {
    id: 'aud-sa330-responses',
    paper: 'audit',
    chapterNumber: 14,
    chapterName: 'SA 330 · The Auditor’s Responses to Assessed Risks',
    concept: 'Overall Responses vs Assertion-Level Procedures & Mandatory Substantive Floor',
    reference: 'SA 330 · Paras 5–18',
    promptHint: 'Can an auditor skip substantive testing altogether when IT/internal controls test 100% effective?',
    definition:
      'Overall Responses target pervasive FS-level RoMM (scepticism emphasis, senior staff, unpredictability, year-end shift vs interim testing). At assertion level, combine Tests of Controls (ToC) and Substantive Procedures (Tests of Details + Substantive Analytical Procedures). CRITICAL FLOOR (Para 18): Irrespective of assessed RoMM—even if controls are 100% effective—the auditor MUST ALWAYS perform Substantive Procedures for EVERY material class of transactions, account balance, and disclosure (plus period-end FS closing/JE reconciliation)!',
    caseContext:
      'Automated fintech payment platforms still require year-end substantive reconciliations under Para 18 despite strong ITGCs.',
    examTip: 'For a SIGNIFICANT RISK (SA 315): substantive procedures MUST include Tests of Details (you CANNOT rely solely on Substantive Analytical Procedures)!',
  },
  {
    id: 'aud-sa330-rotation',
    paper: 'audit',
    chapterNumber: 14,
    chapterName: 'SA 330 · The Auditor’s Responses to Assessed Risks',
    concept: 'Relying on Prior-Year Control Evidence (3-Year Rule) & Interim Roll-Forward',
    reference: 'SA 330 · Paras 12–15, 22–23',
    promptHint: 'When are auditors strictly barred from rotating Tests of Controls over a 3-year cycle?',
    definition:
      'If relying on operating effectiveness of controls tested in prior audits, verify no significant changes occurred since prior audit and re-test AT LEAST ONCE EVERY THIRD AUDIT (testing some controls each year—never all in Year 3!). TWO STRICT BARS: (1) Controls mitigating a SIGNIFICANT RISK MUST be tested in the CURRENT period (NO 3-year rotation!), and (2) If controls changed, test current operating effectiveness. When substantive procedures run at an interim date, cover remaining period via substantive procedures (or ToC + substantive).',
    caseContext:
      'Multi-year statutory audit engagements test general IT controls and routine procurement every 3 years—but re-test revenue/related-party significant-risk controls every single year.',
    examTip: 'Memorise BOTH numbers cleanly: max 3-year rotation for non-significant unchanged controls; 0-year (every year) for Significant Risk controls!',
  },

  // Unit 15: SA 402
  {
    id: 'aud-sa402-reports',
    paper: 'audit',
    chapterNumber: 15,
    chapterName: 'SA 402 · Audit Considerations Relating to a Service Organisation',
    concept: 'Type 1 vs Type 2 Service Auditor Reports & Complementary User Controls',
    reference: 'SA 402 · Paras 9–17',
    promptHint: 'Why is a Type 1 SOC report NOT sufficient to reduce your assessed Control Risk?',
    definition:
      'When a client outsources payroll, cloud ERP, or transaction processing, evaluate how it affects internal control. A Type 1 Report covers description and DESIGN suitability of controls AS AT A SPECIFIC DATE (cannot serve as evidence of Operating Effectiveness!). Only a Type 2 Report covers design AND OPERATING EFFECTIVENESS over a SPECIFIED PERIOD—provided the period aligns closely with the client’s audit year, evaluates Complementary User Entity Controls (CUECs), and verifies service auditor’s competence/independence.',
    caseContext:
      'Banks and IT companies outsourcing payroll or custodial clearing rely on SAE 3402 / SOC 1 Type 2 assurance reports.',
    examTip: 'Note the scope limit: SA 402 does NOT apply to banks simply processing routine cash receipts/cheques or holding investments without executing transactions on the user’s behalf.',
  },
  {
    id: 'aud-sa402-carveout',
    paper: 'audit',
    chapterNumber: 15,
    chapterName: 'SA 402 · Audit Considerations Relating to a Service Organisation',
    concept: 'Inclusive vs Carve-Out Subservice Organisations & Report Referencing Prohibition',
    reference: 'SA 402 · Paras 18–22',
    promptHint: 'Can a user auditor mention the Type 2 service auditor’s name in an Unmodified Audit Report to share blame?',
    definition:
      'If the service organisation uses a Subservice Organisation (e.g., AWS hosting an outsourced payroll vendor): under the Carve-Out Method, subservice controls are excluded from the Type 1/2 report (user auditor must separately evaluate subservice controls if relevant); under the Inclusive Method, they are covered inside the report. Reporting Rule (Para 21): User auditor MUST NOT refer to the service auditor’s work in an UNMODIFIED opinion (unless law requires); in a MODIFIED opinion, reference is permitted only if needed to explain the modification (clearly stating it does not diminish auditor responsibility).',
    caseContext:
      'Ensures statutory auditors cannot shift audit responsibility onto third-party cloud/BPO SOC auditors.',
    examTip: 'Same golden rule as SA 620 Expert: NEVER name/reference a service auditor in an Unmodified Opinion!',
  },

  // Unit 16: SA 450
  {
    id: 'aud-sa450-types',
    paper: 'audit',
    chapterNumber: 16,
    chapterName: 'SA 450 · Evaluation of Misstatements Identified during the Audit',
    concept: 'Factual, Judgemental & Projected Misstatements + Clearly Trivial Accumulation',
    reference: 'SA 450 · Paras 4–7',
    promptHint: 'What are the 3 types of misstatements, and which items are NOT accumulated under SA 450?',
    definition:
      'Accumulate ALL identified misstatements EXCEPT those "Clearly Trivial" (far smaller than materiality, clearly inconsequential individually & in aggregate—typically ≤ 5% of materiality). Three categories: (1) Factual (zero doubt, e.g. wrong invoice total), (2) Judgemental (differences over estimates/accounting policies), and (3) Projected (auditor’s best estimate of total population error projected from an audit sample).',
    caseContext:
      'Summary of Audit Differences (SAD) presented to CFOs/Audit Committees splits hard arithmetic errors from ECL/provision estimate differences.',
    examTip: 'Note: Clearly Trivial is NOT simply "immaterial"—it is orders of magnitude smaller than materiality!',
  },
  {
    id: 'aud-sa450-eval',
    paper: 'audit',
    chapterNumber: 16,
    chapterName: 'SA 450 · Evaluation of Misstatements Identified during the Audit',
    concept: 'Evaluating Uncorrected Misstatements, Qualitative Factors & Written Rep',
    reference: 'SA 450 · Paras 8–15',
    promptHint: 'When can an uncorrected misstatement BELOW overall rupee materiality STILL be Material?',
    definition:
      'Communicate ALL accumulated misstatements timely to management and request correction (if management corrects some, re-perform audit procedures to verify). Before evaluating uncorrected misstatements, reassess SA 320 Materiality against actual final FS figures. Evaluate each uncorrected misstatement individually AND in aggregate—including QUALITATIVE factors (turns loss into profit, avoids debt covenant breach, hides unlawful/RPT deals, triggers management bonus). Obtain Written Representation from management/TCWG that they believe uncorrected items are immaterial (attaching the summary!).',
    caseContext:
      'Reclassifying ₹2 Cr to flip negative EBITDA positive or avoid a bank DSCR breach is qualitatively material regardless of total revenue size.',
    examTip: 'NEVER offset an overstated revenue error with an understated expense error if qualitative classification/covenant impacts differ!',
  },

  // Unit 17: SA 500
  {
    id: 'aud-sa500-evidence',
    paper: 'audit',
    chapterNumber: 17,
    chapterName: 'SA 500 · Audit Evidence',
    concept: 'Sufficiency (Quantity) vs Appropriateness (Quality) & Reliability Hierarchy',
    reference: 'SA 500 · Paras 6–9, A31',
    promptHint: 'Does collecting 500 client-printed PDF invoices compensate for doubts about client ERP reliability?',
    definition:
      'Sufficiency measures QUANTITY of evidence (driven by RoMM and quality of evidence); Appropriateness measures QUALITY—both Relevance (connects to the specific assertion—e.g. physical verification proves Existence, NOT Valuation/Ownership!) and Reliability. Reliability generalisations: External independent sources > Internal (unless strong controls); Direct auditor observation > Indirect inference; Documentary (paper/electronic) > Oral; Original documents > Photocopies/scans.',
    caseContext:
      'Fake sales invoices and photocopied FD certificates in Satyam failed external independent-source verification.',
    examTip: 'Higher quantity NEVER compensates for poor quality of audit evidence!',
  },
  {
    id: 'aud-sa500-mgmt-expert',
    paper: 'audit',
    chapterNumber: 17,
    chapterName: 'SA 500 · Audit Evidence',
    concept: 'IPE Testing & Using Information Prepared by a Management’s Expert',
    reference: 'SA 500 · Paras 8–9',
    promptHint: 'When relying on an actuarial gratuity report or registered valuer engaged by the CLIENT, what 3 things must you check?',
    definition:
      'When using Information Produced by the Entity (IPE—e.g., debtor ageing report), MUST test BOTH Accuracy & Completeness! When audit evidence uses work of a Management’s Expert (e.g., company-appointed actuary/property valuer under SA 500 Para 8), MUST: (1) Evaluate Competence, Capabilities, and Objectivity (note: lower objectivity if employee/fee-dependent!), (2) Obtain understanding of the expert’s work, and (3) Evaluate Appropriateness of expert’s work as audit evidence (assumptions, source data, consistency).',
    caseContext:
      'Auditors relying on client-hired registered valuers in NCLT mergers or gratuity actuaries apply SA 500 Para 8 (NOT SA 620, which covers AUDITOR’S own expert!).',
    examTip: 'Clean split: Client hires the valuer/actuary → SA 500 Para 8 (Management’s Expert); Audit Firm hires the valuer → SA 620 (Auditor’s Expert)!',
  },

  // Unit 18: SA 501
  {
    id: 'aud-sa501-inventory',
    paper: 'audit',
    chapterNumber: 18,
    chapterName: 'SA 501 · Audit Evidence — Selected Items',
    concept: 'Physical Inventory Counting: Impracticability, Roll-Back & Third-Party Custody',
    reference: 'SA 501 · Paras 4–8',
    promptHint: 'What if physical inventory count happened 5 days before 31 March, OR goods sit in an external port warehouse?',
    definition:
      'If inventory is material, MUST attend physical inventory counting (observe management procedures, inspect stock, perform test counts) UNLESS impracticable. If counted at a date OTHER than 31 March, perform roll-forward/roll-back procedures over intervening inventory movements. If attending is unforeseen-impossible, count on an alternative date + roll-back; if impracticable (e.g., hazardous/sealed nuclear material—cost/inconvenience alone NEVER excuses!), do alternative procedures, else SA 705 scope limitation. Inventory held by 3rd-party custodians: request direct Confirmation AND/OR inspect/arrange another auditor.',
    caseContext:
      'High-value commodity/pharma/jewellery audits validate port-bonded and consignment warehouse stock via third-party inspections + direct confirmations.',
    examTip: 'Inconvenience or audit cost is NEVER accepted as "impracticable" under SA 501!',
  },
  {
    id: 'aud-sa501-litigation',
    paper: 'audit',
    chapterNumber: 18,
    chapterName: 'SA 501 · Audit Evidence — Selected Items',
    concept: 'Litigation & Claims (Legal Counsel Letter) & Segment Reporting Procedures',
    reference: 'SA 501 · Paras 9–13',
    promptHint: 'When is a "Specific Inquiry" letter to external legal counsel mandatory under SA 501?',
    definition:
      'To uncover complete Litigation & Claims: inquire of management/in-house counsel, review TCWG minutes & correspondence with external counsel, and inspect Legal Expense accounts! If RoMM regarding litigation/claims is assessed (or general inquiry isn’t enough), seek DIRECT communication with the entity’s external legal counsel via Letter of Inquiry prepared by management and sent by auditor (use Specific Inquiry listing management’s litigation summary if General Inquiry barred by law/bar rules). For Segment Information (Ind AS 108), understand allocation methods & test analytical reasonableness.',
    caseContext:
      'Crucial for uncovering hidden tax/SEBI/arbitration claims in telecom and infra companies before signing off Ind AS 37 contingencies.',
    examTip: 'If management refuses permission to contact external legal counsel (or counsel refuses reply) and no alternative evidence exists → Scope Limitation under SA 705!',
  },

  // Unit 19: SA 505
  {
    id: 'aud-sa505-confirmations',
    paper: 'audit',
    chapterNumber: 19,
    chapterName: 'SA 505 · External Confirmations',
    concept: 'Direct Auditor Control, Reliability Checks & Negative Confirmation Restrictions',
    reference: 'SA 505 · Paras 7, 10–15',
    promptHint: 'Which 4 strict conditions must ALL be met before Negative Confirmations can serve as sole substantive evidence?',
    definition:
      'The auditor MUST maintain total control over confirmation selection, letter preparation, dispatch, and receiving responses directly (never let client mail or intercept!). Evaluate response authenticity (digital signatures, source domains, direct call-backs). Negative Confirmations (reply only if disagreeing) are LESS persuasive and CANNOT be the sole substantive procedure UNLESS ALL 4 hold: (1) Low RoMM & operating controls tested, (2) Large number of small homogeneous balances, (3) Very low exception rate expected, and (4) No reason to believe recipients will disregard.',
    caseContext:
      'Satyam’s management intercepted and fabricated bank FD confirmations—why SA 505 mandates independent address verification and direct auditor receipt.',
    examTip: 'Never send confirmation letters using email addresses/PO boxes supplied purely by the client’s accounts clerk without independent verification!',
    storylineId: 'satyam',
  },
  {
    id: 'aud-sa505-refusal',
    paper: 'audit',
    chapterNumber: 19,
    chapterName: 'SA 505 · External Confirmations',
    concept: 'Management Refusal Protocol, Non-Responses & Evaluating Exceptions',
    reference: 'SA 505 · Paras 8–9, 12–14',
    promptHint: 'How do you handle a client’s refusal to confirm an overdue debtor balance due to "ongoing legal dispute"?',
    definition:
      'If management refuses permission to send confirmation: (1) Inquire into reasons & seek evidence for their validity (e.g., pending litigation), (2) Evaluate implications on Fraud Risk (SA 240) and NTE of procedures, and (3) Perform alternative procedures. If refusal is UNREASONABLE or alternative procedures fail → Communicate to TCWG (SA 260) and modify opinion (SA 705)! For Non-Responses on Positive confirmations, MUST perform alternative procedures (subsequent cash receipts, shipping docs). Always investigate Exceptions (cut-off timing vs misstatement/fraud).',
    caseContext:
      'Used whenever distressed borrowers try blocking auditor confirmation to related-party debtors or offshore banks.',
    examTip: 'Even a 100% blank signed Positive Confirmation returned "as agreed" doesn’t detect unrecorded side-agreements unless terms are tested too!',
  },

  // Unit 20: SA 510
  {
    id: 'aud-sa510-initial',
    paper: 'audit',
    chapterNumber: 20,
    chapterName: 'SA 510 · Initial Audit Engagements — Opening Balances',
    concept: 'Verifying Opening Balances (Audited vs Unaudited Prior Year) & Consistency',
    reference: 'SA 510 · Paras 6–9',
    promptHint: 'Can an incoming auditor automatically trust prior-year closing figures because a reputed firm audited them?',
    definition:
      'In an Initial Audit Engagement (prior year unaudited or audited by a predecessor auditor), obtain sufficient appropriate evidence that Opening Balances contain no material misstatements AND appropriate accounting policies are consistently applied. Read most recent prior FS & predecessor report; review predecessor working papers (with permission) or perform current-year audit procedures (subsequent collections/payments for AR/AP; substantive verification/valuation for non-current PPE/loans/investments).',
    caseContext:
      'Mandatory firm rotations under Companies Act s.139 trigger full SA 510 opening-balance verification routines.',
    examTip: 'Remember: Reviewing predecessor working papers provides evidence ONLY if the predecessor auditor’s competence & independence are evaluated too!',
  },
  {
    id: 'aud-sa510-reporting',
    paper: 'audit',
    chapterNumber: 20,
    chapterName: 'SA 510 · Initial Audit Engagements — Opening Balances',
    concept: 'SA 510 Reporting Consequences on Unresolved Opening Misstatements',
    reference: 'SA 510 · Paras 10–13',
    promptHint: 'If you cannot verify 1 April Opening Inventory on a new audit, does it modify the P&L opinion, Balance Sheet opinion, or both?',
    definition:
      'If unable to obtain sufficient appropriate evidence regarding Opening Balances → Qualified or Disclaimer of Opinion! (Common case: unable to observe opening inventory affecting P&L & Cash Flows → Split Opinion: Qualified/Disclaimer on Financial Performance & Cash Flows, while expressing an Unmodified opinion on Financial Position / Balance Sheet at 31 March!). If Opening Balances contain an uncorrected material misstatement affecting current FS → Qualified or Adverse. If predecessor modified prior opinion and the matter remains unresolved → Modify current opinion too.',
    caseContext:
      'Incoming auditors appointed mid-year after resignation often issue split opinions on P&L vs Balance Sheet under SA 510.',
    examTip: 'Split Opinion is a classic CA Final favourite: Unmodified on Balance Sheet + Qualified/Disclaimer on P&L & Cash Flows when ONLY Opening Inventory lacks evidence!',
  },

  // Unit 21: SA 520
  {
    id: 'aud-sa520-substantive',
    paper: 'audit',
    chapterNumber: 21,
    chapterName: 'SA 520 · Analytical Procedures',
    concept: '4 Design Factors for Substantive Analytical Procedures & Overall Conclusion',
    reference: 'SA 520 · Paras 5–6',
    promptHint: 'Which 4 conditions make Substantive Analytical Procedures reliable enough to replace Tests of Details?',
    definition:
      'Analytical procedures evaluate plausible relationships among financial and non-financial data (used in SA 315 Risk Assessment, SA 520 Substantive Procedures, and mandatory Overall Conclusion near end of audit under Para 6). When designing Substantive Analytical Procedures (SAPs), consider 4 criteria: (1) Suitability of SAPs for assertion (best for large predictable volumes like payroll/rent/interest), (2) Reliability of underlying data (source, controls, IPE), (3) Sufficient precision of expectation to detect material misstatement, and (4) Acceptable difference threshold.',
    caseContext:
      'Auditors verify telecom ARPU revenue or hotel RevPAR/occupancy trends using high-precision disaggregated analytical models.',
    examTip: 'Remember: Analytical procedures are MANDATORY at BOTH the Planning/Risk Assessment stage (SA 315) AND Completion/Overall Conclusion stage (SA 520 Para 6)—optional as substantive!',
  },
  {
    id: 'aud-sa520-investigate',
    paper: 'audit',
    chapterNumber: 21,
    chapterName: 'SA 520 · Analytical Procedures',
    concept: 'Investigating Significant Fluctuations & Corroborating Management Explanations',
    reference: 'SA 520 · Para 7',
    promptHint: 'Is noting the CFO’s explanation for a sudden 8% gross-margin spike sufficient to close an analytical outlier?',
    definition:
      'If analytical procedures identify fluctuations or relationships inconsistent with other relevant information or differing significantly from expected values, MUST investigate by: (1) Inquiring of management AND obtaining appropriate audit evidence relevant to management’s responses (NEVER accept uncorroborated oral claims!), and (2) Performing other audit procedures as necessary (e.g., if management cannot give an explanation or corroboration fails).',
    caseContext:
      'Channel stuffing or omitted year-end purchase accruals show up immediately as abnormal Q4 gross-margin spikes.',
    examTip: 'Never stop at "asked management—they said product mix improved": verify invoice mix & sales-register margins empirically!',
  },

  // Unit 22: SA 530
  {
    id: 'aud-sa530-sampling',
    paper: 'audit',
    chapterNumber: 22,
    chapterName: 'SA 530 · Audit Sampling',
    concept: 'Sampling vs Non-Sampling Risk, Stratification & Selection Methods',
    reference: 'SA 530 · Paras 5–8, Appendices',
    promptHint: 'How does Stratification reduce sample size without increasing Sampling Risk?',
    definition:
      'Sampling Risk is the risk that the auditor’s sample conclusion differs from 100%-population conclusion (Alpha/Type I false rejection risks audit efficiency; Beta/Type II false acceptance risks audit EFFECTIVENESS!). Non-Sampling Risk comes from wrong procedures or misinterpreting errors. Stratification divides a population into discrete sub-populations (e.g., all invoices > ₹50L tested 100%, remainder sampled) to reduce variance and cut sample size. Selection methods: Random, Systematic, Monetary Unit Sampling (MUS), Haphazard (NOT Block Selection—biased!).',
    caseContext:
      'High-volume e-commerce/bank audits stratify top 50 high-value balances for 100% verification and statistically sample long-tail accounts.',
    examTip: 'Notice why Block Selection (e.g., picking all October invoices) is generally inappropriate: seasonal or batch patterns bias results!',
  },
  {
    id: 'aud-sa530-project',
    paper: 'audit',
    chapterNumber: 22,
    chapterName: 'SA 530 · Audit Sampling',
    concept: 'Anomaly Rules & Mandatory Error Projection in Tests of Details',
    reference: 'SA 530 · Paras 12–15',
    promptHint: 'When can a misstatement found inside a sample be excluded from population error projection?',
    definition:
      'For Tests of Details, the auditor MUST PROJECT factual monetary misstatements found in the sample to the ENTIRE population (or stratum) and compare (Projected Misstatement + any Anomalous error) against Tolerable Misstatement. An error may be excluded from projection ONLY in the rare, high-certainty case of an ANOMALY (demonstrably NOT representative of the population, e.g., unique isolated system glitch during a 2-hour power failure—must obtain high certainty!). Note: For Tests of Controls, NO projection is needed because the sample deviation rate IS the projected population deviation rate!',
    caseContext:
      'Junior teams often extrapolate a ₹1L sample error across ₹100 Cr inventory—or falsely dismiss repeated billing errors as "one-off anomalies".',
    examTip: 'Crucial distinction: Project errors for Tests of DETAILS; do NOT separately project for Tests of CONTROLS (rate already equals population estimate)!',
  },

  // Unit 23: SA 540
  {
    id: 'aud-sa540-estimates',
    paper: 'audit',
    chapterNumber: 23,
    chapterName: 'SA 540 · Auditing Accounting Estimates & Related Disclosures',
    concept: 'Estimation Uncertainty, Retrospective Review & 4 Testing Responses',
    reference: 'SA 540 · Paras 8–15',
    promptHint: 'Which 4 routes can an auditor use to test a subjective estimate like ECL, Goodwill VIU, or Warranty Provision?',
    definition:
      'Understand how management makes estimates and perform a RETROSPECTIVE REVIEW of prior-period estimates’ outcomes (to spot systematic bias—NOT to challenge hindsight!). Respond to high estimation uncertainty using 1 or more of: (1) Reviewing post-year-end subsequent events up to report date, (2) Testing how management made the estimate + underlying data & assumptions, (3) Testing operating effectiveness of management’s estimation controls, OR (4) Developing an independent Auditor’s Point Estimate or Range.',
    caseContext:
      'NFRA consistently penalises auditors who copy management’s DCF Goodwill VIU or Stage 1 ECL assumptions without challenging discount rates and cash-flow sensitivity.',
    examTip: 'Always verify BOTH measurement AND completeness/sensitivity disclosures for high-estimation-uncertainty items under Ind AS 1 Para 125 / Ind AS 113!',
  },
  {
    id: 'aud-sa540-range-bias',
    paper: 'audit',
    chapterNumber: 23,
    chapterName: 'SA 540 · Auditing Accounting Estimates & Related Disclosures',
    concept: 'Auditor’s Reasonable Range vs Misstatement & Indicators of Management Bias',
    reference: 'SA 540 · Paras 18–21',
    promptHint: 'If management books a ₹10 Cr provision and the auditor’s reasonable range is ₹14 Cr–₹19 Cr, what is the minimum misstatement?',
    definition:
      'When using an Auditor’s Range, narrow the range until all outcomes within it are reasonable (still can be multiples of materiality if high uncertainty!). Any management estimate sitting OUTSIDE the auditor’s range represents a misstatement of AT LEAST the difference between management’s figure and the CLOSEST endpoint of the auditor’s range (e.g., ₹14 Cr − ₹10 Cr = ₹4 Cr minimum judgemental misstatement). Cumulative bias indicators (always picking the optimistic end across multiple estimates) must be assessed under SA 240/705.',
    caseContext:
      'Helps auditors quantify exact SA 450 judgemental misstatements when management consistently leans optimistic on bad-debt, obsolescence, and legal reserves.',
    examTip: 'One-sided consistent optimism across multiple neutral-looking estimates is a classic SA 540/SA 240 Management Bias red flag!',
  },

  // Unit 24: SA 550
  {
    id: 'aud-sa550-identify',
    paper: 'audit',
    chapterNumber: 24,
    chapterName: 'SA 550 · Related Parties',
    concept: 'Uncovering Undisclosed RPTs & Significant Transactions Outside Normal Course',
    reference: 'SA 550 · Paras 13–23',
    promptHint: 'Where must an auditor look BEYOND management’s RPT register to catch undisclosed related parties?',
    definition:
      'Even in Ind AS/AS fair-presentation frameworks, undisclosed RPTs pose high fraud risk. ALWAYS inspect for hidden RPTs: Bank & Legal confirmations, Minutes of Board/Audit Committee/Shareholders, Register of Contracts (MBP-4 / s.189), Share-Transfer registers, significant loans/guarantees without interest, and complex offshore SPVs. Any Significant RPT OUTSIDE the normal course of business is automatically a Significant Risk (SA 315)—MUST inspect underlying contracts, verify business rationale, and confirm TCWG/Shareholder approvals (Companies Act s.188 & SEBI LODR Reg 23).',
    caseContext:
      'Adani–Hindenburg offshore entity scrutiny and Satyam/IL&FS circular lending cases turned on identifying undisclosed related-party webs.',
    examTip: 'Even if all RPTs are disclosed, verify whether management’s "arm’s length" assertion in Ind AS 24 notes is backed by TP/benchmarking evidence—never accept blindly!',
    storylineId: 'adani-hindenburg',
  },
  {
    id: 'aud-sa550-reporting',
    paper: 'audit',
    chapterNumber: 24,
    chapterName: 'SA 550 · Related Parties',
    concept: 'Identified Undisclosed RPTs Protocol & Substance-Over-Form Evaluation',
    reference: 'SA 550 · Paras 22–26',
    promptHint: 'What immediate steps trigger if you stumble upon a ₹40 Cr loan to a director’s trust omitted from management’s RPT list?',
    definition:
      'Upon discovering an undisclosed related party or RPT: (1) Promptly communicate the entity to ALL engagement team members, (2) Request management to identify all other transactions with that party, (3) Inquire why controls failed to catch it, (4) Reconsider fraud risk & whether OTHER undisclosed RPTs exist (re-evaluate management representations!), and (5) Obtain Written Representations under Para 26 confirming completeness of RPT identity and disclosures. Unresolved omissions or unsubstantiated arm’s-length claims trigger SA 705 modification.',
    caseContext:
      'Triggered whenever bank-statement reviews reveal undisclosed advances to promoter-owned LLPs or family trusts.',
    examTip: 'Remember Companies Act s.143(3) & CARO 2020 Clause 3(xiii) explicitly cross-check compliance with s.177 (Audit Committee) and s.188 (Board/SR approval) on RPTs!',
  },

  // Unit 25: SA 560
  {
    id: 'aud-sa560-periods',
    paper: 'audit',
    chapterNumber: 25,
    chapterName: 'SA 560 · Subsequent Events',
    concept: 'Three Time Phases: Before Report Date vs Report-to-Issue vs Post-Issue',
    reference: 'SA 560 · Paras 6–17',
    promptHint: 'Compare the auditor’s duty on 15 May (before signing) vs 10 June (after signing, before AGM release).',
    definition:
      'SA 560 divides post-31-March time into 3 strict zones: (1) 31 March → Audit Report Date: ACTIVE duty to perform procedures (minutes, interim FS, management/legal inquiries) identifying adjusting/non-adjusting events under Ind AS 10; (2) Report Date → FS Issue Date: NO obligation to perform further procedures—ONLY act if a fact becomes known that would have altered the report; (3) After FS Issued: NO duty unless a known pre-report fact surfaces—discuss management recall & amended FS.',
    caseContext:
      'Insolvency petitions, SEBI orders, or major customer defaults hitting between 31 March and AGM circulation test exact SA 560 phase duties.',
    examTip: 'Never blur Phase 1 and Phase 2: Active search ENDS on the Audit Report Date—after that, duty is passive reaction to facts that become known!',
  },
  {
    id: 'aud-sa560-amend',
    paper: 'audit',
    chapterNumber: 25,
    chapterName: 'SA 560 · Subsequent Events',
    concept: 'Dual-Dating vs New Report & Management Refusal to Amend Issued FS',
    reference: 'SA 560 · Paras 11–17',
    promptHint: 'What if management recalls already-issued financial statements to adjust a settled tax dispute—what must the new Audit Report contain?',
    definition:
      'If FS are amended between Report Date and Issue Date: extend procedures to new report date (OR restrict procedures solely to the amendment via Dual-Dating if law permits, adding EOM/OM). If ALREADY-ISSUED FS are amended and reissued: carry out procedures on the amendment, verify steps taken to notify everyone holding the earlier FS, and include an Emphasis of Matter (or Other Matter) referring to the note explaining revision of the previously issued FS! If management REFUSES to take steps, notify TCWG and take action (including public/regulatory alert) to prevent reliance.',
    caseContext:
      'Applies when Boards restate already-published annual reports after uncovering post-AGM accounting errors or regulatory directives.',
    examTip: 'In Phase 3 (post-issue amendment), an Emphasis of Matter / Other Matter referring to the prior-report revision note is MANDATORY!',
  },


  // Unit 26: SA 570
  {
    id: 'aud-sa570-indicators',
    paper: 'audit',
    chapterNumber: 26,
    chapterName: 'SA 570 · Going Concern',
    concept: 'Financial/Operating/Other Risk Indicators & Management’s 12-Month Assessment',
    reference: 'SA 570 · Paras 10–15, A3',
    promptHint: 'Can an auditor limit Going Concern evaluation to 6 months if management only prepared a 6-month cash budget?',
    definition:
      'Auditor MUST evaluate management’s Going Concern assessment covering AT LEAST 12 MONTHS from the balance sheet date (if management assessed < 12 months, MUST request management to extend it—refusal triggers SA 705 scope limitation!). Evaluate events beyond 12 months via inquiry. Indicators span Financial (negative net worth, looming loan defaults without renewal, negative operating cash flows), Operating (loss of key management/licence/supplier), and Other (pending catastrophic litigation, regulatory non-compliance).',
    caseContext:
      'Paytm Payments Bank’s RBI business curbs and airline/NBFC liquidity walls triggered intense SA 570 12-month cash-flow stress testing.',
    examTip: 'Remember: Even if a parent gives a Letter of Comfort, inspect the parent’s OWN financial capacity & legal enforceability to honour it!',
  },
  {
    id: 'aud-sa570-reporting',
    paper: 'audit',
    chapterNumber: 26,
    chapterName: 'SA 570 · Going Concern',
    concept: 'Four SA 570 Reporting Outcomes (MURGC Section vs Qualified/Adverse)',
    reference: 'SA 570 · Paras 21–24',
    promptHint: 'When does Going Concern trigger a separate "Material Uncertainty Related to Going Concern" section vs an Adverse Opinion?',
    definition:
      'Four exact outcomes: (1) Going Concern appropriate + Material Uncertainty exists + ADEQUATE disclosure → Unmodified Opinion + dedicated "Material Uncertainty Related to Going Concern" (MURGC) section (NOT EOM, NOT KAM!); (2) Material Uncertainty exists + INADEQUATE/OMITTED disclosure → Qualified or Adverse Opinion; (3) Going Concern assumption INAPPROPRIATE (liquidation inevitable) + FS still prepared on GC basis → MANDATORY ADVERSE Opinion!; (4) Close-Call ("no material uncertainty" after heavy mitigation) → disclose judgements under Ind AS 1 & may be a KAM.',
    caseContext:
      'Distressed telecom/airline auditors carefully distinguish MURGC (unmodified + dedicated alert section) from omitted-uncertainty modifications.',
    examTip: 'Never put an adequately disclosed Going Concern Material Uncertainty into Emphasis of Matter (SA 706)—SA 570 Para 22 mandates its OWN MURGC heading!',
  },

  // Unit 27: SA 580
  {
    id: 'aud-sa580-purpose',
    paper: 'audit',
    chapterNumber: 27,
    chapterName: 'SA 580 · Written Representations',
    concept: 'Corroborative Status, Mandatory Core Confirmations & Report-Date Alignment',
    reference: 'SA 580 · Paras 4, 10–14',
    promptHint: 'Why must Written Representations be dated as near as practicable to (never after) the Audit Report Date?',
    definition:
      'Written Representations (MRL) are NECESSARY audit evidence—yet NEVER sufficient appropriate audit evidence on their own about any matter! Mandatory core representations cover: (1) Management fulfilled responsibility for FS preparation per FRFW, and (2) Provided auditor with all relevant information/access and recorded ALL transactions (plus specific SA representations: SA 240 fraud, SA 250 laws, SA 450 uncorrected items, SA 550 RPTs, SA 560/570). Date MUST be as near as practicable to, NOT after, the Audit Report Date.',
    caseContext:
      'Protects auditors when promoters later claim they never confirmed completeness of off-book guarantees or related-party lists.',
    examTip: 'If current CFO wasn’t present throughout the whole year, that does NOT diminish their obligation to sign MRL covering the full comparative & current period!',
  },
  {
    id: 'aud-sa580-refusal',
    paper: 'audit',
    chapterNumber: 27,
    chapterName: 'SA 580 · Written Representations',
    concept: 'Mandatory Disclaimer on Refusal to Sign & Doubt Over Management Integrity',
    reference: 'SA 580 · Paras 16–20',
    promptHint: 'Which opinion is MANDATORY if management refuses to sign core FS-preparation & completeness representations?',
    definition:
      'If management REFUSES to provide the core mandatory representations (FS preparation & completeness of information/records) OR the auditor concludes sufficient doubt exists about management integrity making those representations unreliable → the auditor MUST issue a DISCLAIMER OF OPINION under SA 705 (Para 20)! Discuss with management/TCWG first; if specific non-core representation isn’t reliable/provided, evaluate SA 705 Qualified vs Disclaimer impact.',
    caseContext:
      'Newly appointed interim directors refusing to sign basic representation letters force a statutory Disclaimer of Opinion.',
    examTip: 'Memorise Para 20: Refusal of core Para 10/11 representations OR pervasive doubt over integrity → automatic DISCLAIMER OF OPINION (not Qualified)!',
  },

  // Unit 28: SA 600
  {
    id: 'aud-sa600-division',
    paper: 'audit',
    chapterNumber: 28,
    chapterName: 'SA 600 · Using the Work of Another Auditor',
    concept: 'Principal vs Component Auditor Competence, Coordination & Responsibility',
    reference: 'SA 600 · Paras 9–20 · ICAI Guidance Note on CFS',
    promptHint: 'Can the Principal Auditor of an Indian group rely on an overseas subsidiary’s statutory auditor without re-auditing?',
    definition:
      'Under India’s SA 600 (unlike international ISA 600), the Principal Auditor may rely on another auditor auditing a component (subsidiary/branch/JV) after considering their professional competence (presumed if ICAI member, else verify foreign qualification) and advising on audit areas, inter-component eliminations, uniform GAAP/Ind AS policies, and completion timetable. Principal Auditor reviews written summaries/questionnaires and is NOT liable for component work unless failing due care/coordination.',
    caseContext:
      'Essential for conglomerates with foreign subsidiaries (Tata Motors/JLR, Tata Steel) and multi-branch PSU audits.',
    examTip: 'Highlight India vs ISA distinction: SA 600 permits formal DIVISION OF RESPONSIBILITY via Other Matter disclosure—ISA 600 requires sole responsibility!',
  },
  {
    id: 'aud-sa600-reporting',
    paper: 'audit',
    chapterNumber: 28,
    chapterName: 'SA 600 · Using the Work of Another Auditor',
    concept: 'Other Matter Disclosure & Handling Modified Component Reports',
    reference: 'SA 600 · Paras 21–24 · SA 706',
    promptHint: 'What exact figures MUST appear in the Principal Auditor’s Other Matter paragraph for component-audited entities?',
    definition:
      'When relying on other auditors’ reports, the Principal Auditor’s CFS/entity report MUST clearly state in an Other Matter paragraph the division of responsibility—specifying the NUMBER of subsidiaries/branches/JVs audited by other auditors and their aggregate Assets, Revenues, and Net Cash Flows included in the consolidated statements. If a component auditor modifies their report, Principal Auditor evaluates whether the matter is material & unresolved at Group level → modify Group Opinion accordingly.',
    caseContext:
      'Group auditors must verify that overseas subsidiary GAAP-to-Ind AS conversion adjustments and inter-company profit eliminations are audited properly.',
    examTip: 'Always check Permanent Consolidation Adjustments (Goodwill/Capital Reserve/NCI) vs Current-Period Adjustments (intra-group sales, dividends, unrealised stock profit)!',
  },

  // Unit 29: SA 610
  {
    id: 'aud-sa610-work',
    paper: 'audit',
    chapterNumber: 29,
    chapterName: 'SA 610 · Using the Work of Internal Auditors',
    concept: 'Objectivity, Competence & Systematic Approach Criteria Before Relying on IA',
    reference: 'SA 610 · Paras 13–24',
    promptHint: 'Under what 3 preconditions can an external auditor use Internal Audit workpapers, and what happens if IA lacks objectivity?',
    definition:
      'External auditor bears SOLE responsibility for the audit opinion (never reduced by using IA!). Before using prior Internal Audit work, evaluate ALL 3: (1) Objectivity (organisational status—reports to Audit Committee, free from conflicting operational roles), (2) Competence (qualifications, training, resources), and (3) Systematic & disciplined approach (including quality control). If ANY factor fails—especially Objectivity—DO NOT use IA work! Plan, read reports, re-perform part of IA’s work, and test sufficiency.',
    caseContext:
      'Companies Act s.138 mandates internal audit; strong Audit-Committee-reporting IA teams aid routine branch compliance testing.',
    examTip: 'If external auditor expects to use MORE judgements and LESS objective data in a high-RoMM area, perform MORE work directly yourself!',
  },
  {
    id: 'aud-sa610-direct',
    paper: 'audit',
    chapterNumber: 29,
    chapterName: 'SA 610 · Using the Work of Internal Auditors',
    concept: 'Direct Assistance Prohibitions & Mandatory Written Agreements',
    reference: 'SA 610 · Paras 26–37',
    promptHint: 'Which 4 areas are strictly PROHIBITED from Internal Auditor "Direct Assistance" under SA 610?',
    definition:
      'Direct Assistance (internal auditors working under external auditor’s direction/supervision) is BARRED if prohibited by law, or if Objectivity/Competence fails. Even when permitted, NEVER assign Direct Assistance for: (1) Significant Audit Judgements (RoMM, materiality, sample size, estimates, going concern), (2) Higher Assessed RoMM areas requiring non-limited judgement, (3) Work with which Internal Audit was ALREADY involved / will report to management, or (4) Decisions on using Internal Audit / Fraud inquiries! Before using Direct Assistance, obtain written agreements from BOTH Entity (no interference) AND Internal Auditors (confidentiality).',
    caseContext:
      'External auditors can use IA assistants for routine inventory test-counts or voucher vouching—never for management-override journal entry review or going-concern judgement.',
    examTip: 'Remember: Communicate planned use of Direct Assistance to TCWG under SA 260 first, and obtain BOTH written confirmations (Entity + IA staff)!',
  },

  // Unit 30: SA 620
  {
    id: 'aud-sa620-engage',
    paper: 'audit',
    chapterNumber: 30,
    chapterName: 'SA 620 · Using the Work of an Auditor’s Expert',
    concept: 'Evaluating Competence/Objectivity & Written Scope Agreement',
    reference: 'SA 620 · Paras 7–11',
    promptHint: 'When must the auditor hire an Auditor’s Expert, and what 4 items go into the written scope agreement?',
    definition:
      'An Auditor’s Expert brings expertise OUTSIDE accounting/auditing (actuary, mining engineer, complex derivatives/startup valuer, tax lawyer). Evaluate Competence, Capability, AND Objectivity (especially inquire about interests/relationships—if internal firm expert, also subject to SQC 1 independence). Agree in writing (engagement/instruction letter) on: (1) Nature, scope, objectives, (2) Respective roles/responsibilities, (3) Nature/timing/extent of communication & report form, and (4) Confidentiality requirements.',
    caseContext:
      'Big 4 audit teams engage in-house or external valuation specialists to challenge startup CCPS Level 3 models and derivative fair values.',
    examTip: 'Remember: An Ind AS technical IFRS desk consultant is NOT an SA 620 expert (accounting/auditing lies within audit competence—covered under SA 220 consultation)!',
  },
  {
    id: 'aud-sa620-eval-report',
    paper: 'audit',
    chapterNumber: 30,
    chapterName: 'SA 620 · Using the Work of an Auditor’s Expert',
    concept: 'Evaluating Expert Findings & Prohibition on Naming Expert in Unmodified Report',
    reference: 'SA 620 · Paras 12–15',
    promptHint: 'Can an auditor cite their valuation expert’s name in an Unmodified Audit Report to clarify technical findings?',
    definition:
      'The auditor MUST evaluate the Adequacy of the expert’s work: relevance & reasonableness of findings/conclusions (consistency with other audit evidence), relevance & reasonableness of significant assumptions/methods, and relevance/completeness/accuracy of source data! If inadequate, agree additional work or perform extra procedures / hire another expert. Reporting Rule (Para 14): NEVER refer to the Auditor’s Expert in an UNMODIFIED report unless law mandates; only refer in a MODIFIED report if necessary to understand the modification (stating it doesn’t reduce auditor responsibility).',
    caseContext:
      'NFRA holds the statutory Engagement Partner solely liable—auditors cannot outsource blame to firm valuation specialists.',
    examTip: 'Parallel rule across SA 402 & SA 620: Unmodified report → NEVER name the service auditor or expert (unless law requires)!',
  },

  // Unit 31: SA 700
  {
    id: 'aud-sa700-framework',
    paper: 'audit',
    chapterNumber: 31,
    chapterName: 'SA 700 · Forming an Opinion & Reporting on Financial Statements',
    concept: 'Fair Presentation vs Compliance Frameworks & Prescribed Report Order',
    reference: 'SA 700 · Paras 10–46',
    promptHint: 'What exact phrasing differentiates a Fair Presentation opinion from a Compliance Framework opinion?',
    definition:
      'Fair Presentation frameworks (Ind AS / Companies Act AS) require management to provide disclosures beyond specific rules or depart if needed to achieve "true and fair view" ("give a true and fair view in accordance with..."). Compliance frameworks require strict conformity ("prepared, in all material respects, in accordance with..."). Prescribed ICAI Audit Report sequence: Title → Addressee → Opinion (FIRST!) → Basis for Opinion → Going Concern (if applicable) → Key Audit Matters (listed) → Other Information (SA 720) → Management Responsibilities → Auditor’s Responsibilities → Report on Other Legal & Regulatory Requirements (CARO/s.143(3)/Rule 11) → Signature, Date, Place, Membership No. & UDIN.',
    caseContext:
      'Revised SA 700 placed the Opinion paragraph first (before Basis for Opinion & Responsibilities) so investors read the conclusion immediately.',
    examTip: 'Always place "Opinion" FIRST, followed immediately by "Basis for Opinion" (mentioning SA compliance + Ethical/Independence compliance)!',
  },
  {
    id: 'aud-sa700-date-udin',
    paper: 'audit',
    chapterNumber: 31,
    chapterName: 'SA 700 · Forming an Opinion & Reporting on Financial Statements',
    concept: 'Audit Report Dating Rule, Dual Legal Sections & Mandatory UDIN',
    reference: 'SA 700 · Paras 43–49 · ICAI UDIN Mandate',
    promptHint: 'Can an auditor sign the Audit Report on 20 May if the Board approves financial statements on 22 May?',
    definition:
      'The Audit Report MUST be dated NO EARLIER than the date on which the auditor has obtained sufficient appropriate audit evidence—INCLUDING evidence that ALL statements & notes have been prepared AND those with recognised authority (Board of Directors) have asserted responsibility (Board approval!). Signature block includes Firm Name, FRN, Partner Name, Membership Number, Place, Date, and mandatory 18-digit UDIN generated within 60 days on ICAI’s portal. Statutory duties (s.143(3), CARO 2020) sit under "Report on Other Legal and Regulatory Requirements" AFTER FS responsibilities.',
    caseContext:
      'UDIN verification prevents forged audit reports in bank loan applications and MCA/ROC filings.',
    examTip: 'Remember: Partner signs in individual name + FRN + Membership No. + Date ≥ Board Approval Date + UDIN!',
  },

  // Unit 32: SA 701
  {
    id: 'aud-sa701-select',
    paper: 'audit',
    chapterNumber: 32,
    chapterName: 'SA 701 · Communicating Key Audit Matters',
    concept: 'Selecting KAMs from TCWG Communications (Listed Entities) & Three Filters',
    reference: 'SA 701 · Paras 8–10',
    promptHint: 'From which universe are Key Audit Matters selected, and which 3 factors pinpoint "Most Significance"?',
    definition:
      'SA 701 is MANDATORY for audits of complete general-purpose FS of LISTED entities (optional if voluntarily engaged or mandated by law elsewhere). Start ONLY from matters communicated to TCWG (SA 260) that required significant auditor attention, applying 3 filters: (1) Higher assessed RoMM / Significant Risks (SA 315), (2) Significant auditor judgements / high estimation uncertainty (SA 540), and (3) Significant events or transactions during the period. From that pool, pick matters of MOST significance in the current period audit.',
    caseContext:
      'Indian listed-entity reports highlight Goodwill/asset impairment, ECL provisioning, complex tax/AGR litigations, and merger fair valuations as KAMs.',
    examTip: 'Key Audit Matters are NEVER a substitute for required FS disclosures, Going Concern MURGC, or a SA 705 Modified Opinion!',
  },
  {
    id: 'aud-sa701-draft-omit',
    paper: 'audit',
    chapterNumber: 32,
    chapterName: 'SA 701 · Communicating Key Audit Matters',
    concept: 'KAM Drafting Structure & Mandatory Omission Under Disclaimer of Opinion',
    reference: 'SA 701 · Paras 11–16 · SA 705 Para 29',
    promptHint: 'What 3 elements belong in every KAM write-up, and when is the KAM section COMPLETELY PROHIBITED?',
    definition:
      'Each KAM description must state: (1) WHY the matter was considered most significant, (2) HOW the matter was addressed in the audit, and (3) Cross-reference to related FS disclosure(s) (never express a piecemeal opinion!). Under Qualified or Adverse opinions, matters causing modification are NOT repeated inside KAM—instead include a reference inside KAM pointing to Basis for Qualified/Adverse Opinion. CRITICAL RULE (SA 705 Para 29): When expressing a DISCLAIMER OF OPINION, the auditor is STRICTLY PROHIBITED from including a KAM section (unless required by law)!',
    caseContext:
      'Auditors disclaiming opinions on insolvent/non-cooperative companies must delete the KAM section entirely so readers aren’t misled into thinking partial assurance was given.',
    examTip: 'Exam favourite: Disclaimer of Opinion → OMIT Key Audit Matters (and Other Information under SA 720 too)!',
  },

  // Unit 33: SA 705
  {
    id: 'aud-sa705-matrix',
    paper: 'audit',
    chapterNumber: 33,
    chapterName: 'SA 705 · Modifications to the Opinion',
    concept: 'Materiality vs Pervasiveness Matrix (Qualified vs Adverse vs Disclaimer)',
    reference: 'SA 705 · Paras 7–10',
    promptHint: 'When does a material misstatement cross from Qualified into Adverse, or a scope limitation into Disclaimer?',
    definition:
      'Three Modified Opinions follow a 2×2 matrix: (1) FS are materially misstated: Material but NOT Pervasive → QUALIFIED ("except for"); Material AND Pervasive → ADVERSE ("do not give a true and fair view"); (2) Unable to obtain sufficient appropriate evidence (Scope Limitation): Material NOT Pervasive → QUALIFIED ("except for the possible effects"); Material AND Pervasive → DISCLAIMER ("do not express an opinion"). Pervasive = not confined to specific elements, OR represents a substantial proportion of FS, OR fundamental to users’ understanding.',
    caseContext:
      'Byju’s audit delays and IL&FS/DHFL shadow-bank diversion highlighted scope limitations vs pervasive governance misstatements.',
    examTip: 'Quantify financial effects in "Basis for Qualified/Adverse Opinion" unless impracticable (if impracticable, explicitly state so!).',
    storylineId: 'dhfl-ibc',
  },
  {
    id: 'aud-sa705-mechanics',
    paper: 'audit',
    chapterNumber: 33,
    chapterName: 'SA 705 · Modifications to the Opinion',
    concept: 'Management-Imposed Scope Limitation Protocol & Report Wording Changes',
    reference: 'SA 705 · Paras 11–29',
    promptHint: 'What exact escalation steps apply if management blocks audit procedures AFTER accepting engagement?',
    definition:
      'If management imposes a post-acceptance scope limitation likely to cause Qualification/Disclaimer: (1) Request management to remove limitation; (2) If management refuses, communicate to TCWG & perform alternative procedures; (3) If still unable to obtain sufficient evidence and effects are Material & Pervasive → WITHDRAW from audit if practicable/legally permitted (else Disclaim Opinion!). Under Disclaimer of Opinion: rephrase Opinion heading ("Disclaimer of Opinion"), state "we were engaged to audit" (not "we have audited"), simplify Auditor’s Responsibilities to 3 sentences, and OMIT KAM & SA 720 Other Information.',
    caseContext:
      'Indian listed-entity auditors resigning after scope restrictions must also follow SEBI’s strict circular completing current quarter/year work or filing ADT-3 reasons.',
    examTip: 'Even when issuing an Adverse Opinion or Disclaimer, ALWAYS also explain ANY OTHER known matters that would have required a modification inside Basis!',
  },

  // Unit 34: SA 706
  {
    id: 'aud-sa706-eom-om',
    paper: 'audit',
    chapterNumber: 34,
    chapterName: 'SA 706 · Emphasis of Matter & Other Matter Paragraphs',
    concept: 'EOM (Inside FS) vs OM (Outside FS) & Interaction with KAM / Modifications',
    reference: 'SA 706 · Paras 7–11',
    promptHint: 'Can an auditor put an unrecorded contingent liability inside Emphasis of Matter instead of qualifying the opinion?',
    definition:
      'Emphasis of Matter (EOM) highlights a matter ALREADY APPROPRIATELY PRESENTED/DISCLOSED IN THE FS that is fundamental to users’ understanding (e.g., exceptional litigation uncertainty, post-year-end major catastrophe, early adoption of standard, restated issued FS under SA 560, or special-purpose framework SA 800)—NEVER use EOM for omitted/misstated disclosures (those require SA 705!) or for matters already picked as KAM (SA 701) or Going Concern MURGC (SA 570)! Other Matter (OM) covers matters NOT presented in FS relevant to users’ understanding of the audit (e.g., SA 600 component reliance, SA 710 predecessor auditor).',
    caseContext:
      'Telecom auditors highlighted ongoing Supreme Court AGR curative rulings (when fully disclosed in Notes) using EOM paragraphs.',
    examTip: 'Rule of thumb: Is it disclosed in the FS Notes? → EOM (unless KAM or MURGC); Is it about the audit/another auditor NOT in FS Notes? → OM!',
  },
  {
    id: 'aud-sa706-mandatory',
    paper: 'audit',
    chapterNumber: 34,
    chapterName: 'SA 706 · Emphasis of Matter & Other Matter Paragraphs',
    concept: 'Placement Rules, Non-Modification Disclaimer & Mandatory EOM/OM Triggers',
    reference: 'SA 706 · Paras 8–10, Appendices',
    promptHint: 'Where does EOM sit in a report containing KAM, and what sentence MUST accompany every EOM?',
    definition:
      'Every EOM MUST explicitly state: "Our opinion is not modified in respect of this matter" and identify precisely where in the FS the disclosure is found. Mandatory EOM triggers across SAs: SA 210 (acceptable framework prescribed by law otherwise unacceptable), SA 560 (amended post-issue FS), and SA 800 (special purpose framework). Mandatory OM triggers: SA 560 (if not EOM), SA 600 (component auditors), SA 710 (prior year audited by predecessor or unaudited), SA 299 (separate joint-audit report), and SA 720 (uncorrected Other Information misstatement after refusal). Position EOM directly after Basis for Opinion (or after KAM if referencing closely); communicate text to TCWG!',
    caseContext:
      'Ensures investors never mistake an EOM paragraph highlighting litigation for an audit qualification.',
    examTip: 'Always communicate proposed wording of any EOM or OM paragraph to TCWG BEFORE issuing the report!',
  },

  // Unit 35: SA 710
  {
    id: 'aud-sa710-approaches',
    paper: 'audit',
    chapterNumber: 35,
    chapterName: 'SA 710 · Comparative Information',
    concept: 'Corresponding Figures (India Default) vs Comparative Financial Statements',
    reference: 'SA 710 · Paras 6–12',
    promptHint: 'Under India’s Corresponding Figures framework, does the auditor’s opinion cover last year’s numbers separately?',
    definition:
      'India Schedule III follows the Corresponding Figures approach: comparative numbers aren’t complete standalone FS—the auditor’s opinion refers ONLY to the CURRENT PERIOD (and covers comparatives solely as an integral part of current FS). Under Comparative Financial Statements (used in US/certain filings), opinion explicitly mentions EACH period presented. Verify that comparatives agree with prior audited amounts and accounting policies are consistent (or restated properly per Ind AS 8).',
    caseContext:
      'Crucial when prior-year figures are regrouped under amended Schedule III—audit opinion still covers only FY 2026–27 under Corresponding Figures.',
    examTip: 'If you suspect a possible material misstatement in prior-year comparatives while doing the current audit, perform additional audit procedures immediately!',
  },
  {
    id: 'aud-sa710-predecessor',
    paper: 'audit',
    chapterNumber: 35,
    chapterName: 'SA 710 · Comparative Information',
    concept: 'Unresolved Prior Modifications, Prior-Period Errors & Predecessor OM Rules',
    reference: 'SA 710 · Paras 11–19',
    promptHint: 'What must an incoming auditor state in an Other Matter paragraph when prior-year FS were audited by another firm (or unaudited)?',
    definition:
      'If prior-year report was MODIFIED and the issue remains unresolved: (a) If it also affects current figures → Modify current opinion on BOTH current & corresponding figures; (b) If it does NOT affect current figures (e.g. unresolved prior-year closing stock issue affecting opening/comparative profit) → STILL Modify current opinion because of effects on comparability! If prior FS were misstated with prior Unmodified opinion and restated now → disclose; if NOT restated → Qualified/Adverse. Incoming auditor adds Other Matter stating: prior FS audited by predecessor (or unaudited—though must STILL perform SA 510 opening balance procedures!), type of prior opinion & reasons (if modified), and date of prior report.',
    caseContext:
      'Every first-year statutory auditor post-rotation adds the SA 710 Para 13 Other Matter paragraph.',
    examTip: 'Even if prior-year FS were UNAUDITED (state that in OM!), SA 710 Para 14 reminds you that SA 510 STILL requires auditing Opening Balances!',
  },

  // Unit 36: SA 720
  {
    id: 'aud-sa720-scope',
    paper: 'audit',
    chapterNumber: 36,
    chapterName: 'SA 720 · Other Information in Annual Reports',
    concept: 'Scope (Annual Report / Board’s Report), Material Inconsistency & Timing',
    reference: 'SA 720 · Paras 12–20',
    promptHint: 'Does an auditor "audit" the Chairman’s Letter or MD&A—and what if Board’s Report numbers contradict Note 14?',
    definition:
      'SA 720 covers "Other Information" included in the Entity’s Annual Report (Board’s Report, MD&A, Chairman’s Statement, Corporate Governance report—NOT standalone press releases or XBRL websites). The auditor does NOT audit/assure Other Information—instead MUST READ IT and consider whether a Material Inconsistency exists with: (1) the Financial Statements, OR (2) the Auditor’s Knowledge obtained in the audit, while staying alert to unrelated misstatements. Obtain Other Information BEFORE report date if possible (or as soon as practicable if received after report date).',
    caseContext:
      'Catches inflated KPI claims in MD&A or Board’s Report CSR/borrowing summaries that contradict Ind AS notes.',
    examTip: 'Clarify clearly: Statutory auditor gives ZERO audit assurance on Other Information—only reads for material inconsistency/misstatement!',
  },
  {
    id: 'aud-sa720-reporting',
    paper: 'audit',
    chapterNumber: 36,
    chapterName: 'SA 720 · Other Information in Annual Reports',
    concept: 'Dedicated "Other Information" Report Section & Refusal to Correct Misstatement',
    reference: 'SA 720 · Paras 16–24',
    promptHint: 'How do you handle a material error in the MD&A discovered before vs after signing the Audit Report?',
    definition:
      'If a Material Misstatement exists in Other Information obtained BEFORE report date and management REFUSES to correct it (confirming FS themselves aren’t wrong): (1) Communicate to TCWG, (2) Describe uncorrected misstatement inside the dedicated "Other Information" section of the Audit Report (NEVER modify the FS opinion for an MD&A error!), OR withdraw / notify shareholders if integrity tainted. If discovered AFTER report date and management refuses correction → notify TCWG and take steps to alert users (e.g., address AGM). Remember: Under a SA 705 Disclaimer of Opinion, OMIT the SA 720 Other Information section!',
    caseContext:
      'Listed entities publishing early annual-report extracts must furnish draft Board’s Reports to statutory auditors before report sign-off.',
    examTip: 'Always check WHICH document is wrong: if FS are wrong → SA 705 Modification; if Other Information is wrong & management refuses → state inside "Other Information" section (Opinion stays Unmodified)!',
  },

  // Unit 37: SA 800
  {
    id: 'aud-sa800-framework',
    paper: 'audit',
    chapterNumber: 37,
    chapterName: 'SA 800 · Audits of Special Purpose Frameworks',
    concept: 'Cash/Tax/Contractual Basis Acceptability & Tailoring General SAs',
    reference: 'SA 800 · Paras 8–12',
    promptHint: 'What makes a Special Purpose Framework acceptable vs General Purpose Financial Statements?',
    definition:
      'SA 800 addresses audits of complete financial statements prepared under a Special Purpose Framework designed for specific users (e.g., cash-receipts/disbursements basis for creditors, tax-basis FS, or regulatory/contractual loan-covenant compliance). Evaluate Acceptability under SA 210 in light of intended users’ information needs. Adapt ALL SA 200–700 requirements carefully (e.g., materiality and SA 570 going concern depend on specific users; SA 260 TCWG may differ).',
    caseContext:
      'Project-finance escrow compliance statements, foreign-donor utilisation accounts, and M&A closing balance sheets prepared on contractual accounting terms.',
    examTip: 'Watch framework disclosures: Special Purpose FS must clearly describe the basis of accounting (and how it differs from Ind AS/AS if contractual)!',
  },
  {
    id: 'aud-sa800-alert',
    paper: 'audit',
    chapterNumber: 37,
    chapterName: 'SA 800 · Audits of Special Purpose Frameworks',
    concept: 'Mandatory Emphasis of Matter Alert & Restriction on Distribution/Use',
    reference: 'SA 800 · Paras 13–14',
    promptHint: 'Which paragraph is MANDATORY in every SA 800 audit report, and when can distribution also be restricted?',
    definition:
      'Every SA 800 Auditor’s Report MUST: (1) Describe the purpose for which FS are prepared and intended users (or refer to that note), (2) If management has a choice of frameworks, state management’s responsibility for determining acceptability, and (3) Include a MANDATORY EMPHASIS OF MATTER paragraph alerting users that FS are prepared under a special purpose framework and may NOT be suitable for another purpose! Optionally (or if contractual/restricted), add Restriction on Distribution or Use inside EOM/OM.',
    caseContext:
      'Prevents general banks or retail investors from relying on a project-specific cash-basis audit report as if it were statutory Ind AS FS.',
    examTip: 'Never forget SA 800’s mandatory duo: Describe Purpose/Users + Mandatory Emphasis of Matter alerting non-suitability for other purposes!',
  },

  // Unit 38: SA 805
  {
    id: 'aud-sa805-elements',
    paper: 'audit',
    chapterNumber: 38,
    chapterName: 'SA 805 · Single Financial Statements & Specific Elements',
    concept: 'Acceptability When Not Auditing Complete Set & Interrelated Items Check',
    reference: 'SA 805 · Paras 7–13',
    promptHint: 'Why is auditing JUST a Trade Receivables schedule much trickier than 1/10th of a full audit?',
    definition:
      'SA 805 covers audits of a single financial statement (e.g., Balance Sheet alone) or a specific element/account/item (e.g., Royalty Schedule, Net Working Capital statement). Materiality is determined purely for THAT single statement/element (significantly lower than full-FS materiality!). If the auditor is NOT also auditing the entity’s complete FS, check whether auditing a single element in isolation is practicable (interrelated items like Revenue/Receivables or Inventory/COGS still require testing related entries!).',
    caseContext:
      'Mall-lease revenue-share certificates, M&A earn-out EBITDA elements, and export-incentive schedules.',
    examTip: 'Don’t forget SA 805 Materiality trap: ₹50L materiality on full FS might drop to ₹5L when auditing ONLY a Cash/Royalty schedule!',
  },
  {
    id: 'aud-sa805-reporting',
    paper: 'audit',
    chapterNumber: 38,
    chapterName: 'SA 805 · Single Financial Statements & Specific Elements',
    concept: 'Simultaneous Complete-Set Adverse/Disclaimer Conflict Rule',
    reference: 'SA 805 · Paras 14–17',
    promptHint: 'If you issued an Adverse Opinion or Disclaimer on the COMPLETE financial statements, can you express an Unmodified Opinion on the Balance Sheet alone?',
    definition:
      'If auditing BOTH complete FS and a single statement/element, express SEPARATE opinions. If the complete-set opinion is Modified (or has MURGC/KAM/OM), evaluate relevance to the single element. CRITICAL RULE (Para 16): If you issued an ADVERSE Opinion or DISCLAIMER on the complete FS, you CANNOT express an Unmodified Opinion on a SINGLE FINANCIAL STATEMENT (e.g., Balance Sheet/P&L) in the same report context—AND for a specific ELEMENT (say Cash), an Unmodified opinion is permitted ONLY if: (1) not prohibited by law, (2) NOT published together with the adverse/disclaimed complete FS, AND (3) that element is NOT a major portion of complete FS!',
    caseContext:
      'Blocks distressed borrowers from showcasing an unmodified "Cash Balance Audit" report right alongside an adverse full annual report.',
    examTip: 'Memorise Para 16 cleanly: Complete FS Adverse/Disclaimer → NEVER unmodified on a single financial statement; for a minor specific element, ONLY if ALL 3 conditions hold!',
  },

  // Unit 39: SA 810
  {
    id: 'aud-sa810-precondition',
    paper: 'audit',
    chapterNumber: 39,
    chapterName: 'SA 810 · Engagements to Report on Summary Financial Statements',
    concept: 'Mandatory Complete-Set Audit Precondition & Evaluating Applied Criteria',
    reference: 'SA 810 · Paras 5–8',
    promptHint: 'Can CA Firm B accept an SA 810 audit of Summary Financial Statements when CA Firm A audited the complete accounts?',
    definition:
      'STRICT PRECONDITION (Para 5): An auditor shall accept an SA 810 Summary Financial Statements engagement ONLY when the auditor has BEEN ENGAGED TO CONDUCT AN AUDIT (per SAs) of the COMPLETE financial statements from which the summary is derived (CA Firm B CANNOT report under SA 810 if Firm A audited the full FS!). Evaluate acceptability of "Applied Criteria" (whether transparent, not misleading, and fair summary given information aggregation) and obtain management’s agreement on criteria and disclosure availability of audited full FS.',
    caseContext:
      'Abridged annual reports (Companies Act s.136) and IPO summary prospectus extracts require the exact statutory auditor to opine under SA 810.',
    examTip: 'Zero exceptions to Para 5: Never accept SA 810 unless YOU also audited the complete financial statements!',
  },
  {
    id: 'aud-sa810-opinion',
    paper: 'audit',
    chapterNumber: 39,
    chapterName: 'SA 810 · Engagements to Report on Summary Financial Statements',
    concept: 'Opinion Wording ("Consistent, in all Material Respects / Fair Summary") & Adverse Carry-Over',
    reference: 'SA 810 · Paras 9–20',
    promptHint: 'How do you word an SA 810 Summary opinion, and what if the complete FS had an Adverse Opinion?',
    definition:
      'Unmodified SA 810 opinion states the Summary FS are "consistent, in all material respects, with" (or "a fair summary of") the audited complete FS in accordance with the applied criteria (NEVER say "true and fair view"!). If the complete-set opinion was QUALIFIED (or had MURGC/EOM/OM), SA 810 opinion may remain unmodified on consistency while describing that qualification and its effect on the summary. However, if complete-set opinion was ADVERSE or DISCLAIMER → MUST state it is INAPPROPRIATE to express an opinion (or express Adverse/Denial) on Summary FS too!',
    caseContext:
      'Ensures abridged prospectus/shareholder summaries never conceal an Adverse or Disclaimer opinion issued on the full audited accounts.',
    examTip: 'Remember the dating rule: SA 810 report date MUST be NO EARLIER than BOTH sufficient SA 810 evidence AND the complete FS Audit Report Date!',
  },


  // Unit 40: CARO 2020
  {
    id: 'aud-caro-applicability',
    paper: 'audit',
    chapterNumber: 40,
    chapterName: 'CARO 2020 · Companies (Auditor’s Report) Order Reporting',
    concept: 'Applicability Exemptions (Private Co Limits) & Consolidated FS Clause 3(xxi)',
    reference: 'CARO 2020 · Paras 1–2, Clause 3(xxi)',
    promptHint: 'When is a Private Limited Company exempt from CARO 2020, and how does CARO apply to Consolidated FS?',
    definition:
      'CARO 2020 applies to ALL companies (including foreign companies) EXCEPT Banking, Insurance, Section 8, OPC, Small Companies (s.2(85)), and Private Companies satisfying ALL 4: (1) NOT a subsidiary/holding of a public company, (2) Paid-up capital + Reserves & Surplus ≤ ₹1 Cr at balance sheet date, (3) Total borrowings ≤ ₹1 Cr from any bank/FI at ANY point during the year, and (4) Total revenue (including discontinued ops) ≤ ₹10 Cr as per Schedule III! On Consolidated FS, CARO 2020 does NOT apply EXCEPT Clause 3(xxi) reporting adverse/qualified CARO clauses of consolidated Indian entities.',
    caseContext:
      'Startup holding entities often lose CARO exemption simply by taking a 2-day ₹1.2 Cr OD spike mid-year or having a public subsidiary.',
    examTip: 'Watch the word "AT ANY POINT OF TIME" for the ₹1 Cr borrowing limit vs "AS AT BALANCE SHEET DATE" for ₹1 Cr Paid-up Capital + Reserves!',
  },
  {
    id: 'aud-caro-clauses',
    paper: 'audit',
    chapterNumber: 40,
    chapterName: 'CARO 2020 · Companies (Auditor’s Report) Order Reporting',
    concept: 'High-Impact Clauses: 3(i) Title Deeds, 3(ix) Diversion, 3(xi) Fraud & 3(xvii) Cash Losses',
    reference: 'CARO 2020 · Clause 3(i), (iii), (ix), (xi), (xiv), (xvii), (xix)',
    promptHint: 'Which CARO clauses trap evergreening, undisclosed Benami assets, short-term fund diversion, and cash losses?',
    definition:
      'Key CARO 2020 Clauses: 3(i)(e) Benami proceedings; 3(i)(c) Immovable property title deeds not in company name; 3(ii)(b) > ₹5 Cr working capital limits—quarterly bank statements reconciliation; 3(iii) Loans/advances/guarantees (evergreening & on-demand loans to promoters/RPs); 3(viii) Unrecorded income surrendered in Income-tax surveys; 3(ix) Loan defaults & whether SHORT-TERM funds were used for LONG-TERM purposes; 3(xi) Fraud noticed/reported (ADT-4 & Whistleblower complaints!); 3(xvii) Cash losses in current & immediately preceding year; 3(xix) Material uncertainty on meeting liabilities falling due within 1 year.',
    caseContext:
      'DHFL and Byju’s audits spotlighted Clause 3(ix) short-term-to-long-term fund diversion and Clause 3(xi) whistleblower complaints.',
    examTip: 'Note Clause 3(xvii) vs Going Concern 3(xix): check financial ratios, ageing & expected realisations on 1-year maturity obligations carefully!',
  },

  // Unit 41: SRS 4400 & 4410
  {
    id: 'aud-srs4400-aup',
    paper: 'audit',
    chapterNumber: 41,
    chapterName: 'SRS 4400 & SRS 4410 · Agreed-Upon Procedures & Compilation',
    concept: 'SRS 4400 Agreed-Upon Procedures: Factual Findings Only & Restricted Distribution',
    reference: 'SRS 4400 · Paras 4–18',
    promptHint: 'Why does an Agreed-Upon Procedures report express ZERO assurance and restrict user distribution?',
    definition:
      'Under SRS 4400, the practitioner carries out specific procedures agreed between the entity, third parties (e.g., lender), and the practitioner—and reports ONLY FACTUAL FINDINGS without expressing ANY assurance or opinion! Users assess the procedures/findings and draw their own conclusions. Consequently, the report MUST be restricted strictly to those parties who agreed to the procedures (others unaware of scope/context might misread findings). Independence is NOT strictly mandated by SRS 4400 (disclose if NOT independent).',
    caseContext:
      'Used for venture-debt covenant factual-finding schedules, grant-utilisation checks, and vendor rebate verifications.',
    examTip: 'Three golden SRS 4400 takeaways: (1) Zero Assurance, (2) Factual Findings only, (3) Report restricted to agreeing parties!',
  },
  {
    id: 'aud-srs4410-compilation',
    paper: 'audit',
    chapterNumber: 41,
    chapterName: 'SRS 4400 & SRS 4410 · Agreed-Upon Procedures & Compilation',
    concept: 'SRS 4410 Compilation Engagements: Accounting Expertise Without Verification',
    reference: 'SRS 4410 · Paras 6–40',
    promptHint: 'What must a practitioner do if financial records supplied for an SRS 4410 Compilation appear obviously incomplete or misleading?',
    definition:
      'Under SRS 4410, the practitioner uses ACCOUNTING (not auditing) expertise to assist management in preparing and presenting historical financial information—WITHOUT verifying accuracy or completeness and expressing ZERO assurance. Practitioner must obtain management’s acknowledgement of responsibility for the FS and applicable framework. If supplied info appears incomplete/inaccurate/unsatisfactory, bring to management’s attention and request additional info; if management refuses/statements remain misleading, WITHDRAW from the engagement!',
    caseContext:
      'Common for pre-IPO startups or SME groups preparing Ind AS carved-out historical summaries where a CA firm compiles notes without auditing.',
    examTip: 'Like SRS 4400, SRS 4410 does NOT require independence—if NOT independent, state that clearly in the Compilation Report!',
  },

  // Unit 42: SRE 2400 & 2410
  {
    id: 'aud-sre-distinction',
    paper: 'audit',
    chapterNumber: 42,
    chapterName: 'SRE 2400 & SRE 2410 · Review of Historical Financial Information',
    concept: 'SRE 2410 (Existing Statutory Auditor) vs SRE 2400 (Practitioner) Limited Assurance',
    reference: 'SRE 2400 · SRE 2410',
    promptHint: 'When does SEBI Reg 33 quarterly Limited Review use SRE 2410 instead of SRE 2400?',
    definition:
      'Reviews provide LIMITED (moderate) assurance expressed in NEGATIVE form ("Nothing has come to our attention that causes us to believe that the financial information is not prepared, in all material respects, in accordance with..."). Apply SRE 2410 ONLY when the entity’s EXISTING INDEPENDENT AUDITOR reviews interim financial information (leveraging existing audit understanding of controls!). Apply SRE 2400 when a practitioner who is NOT the statutory auditor conducts a review of historical FS.',
    caseContext:
      'Every Indian listed company (HDFC Bank, Tata Motors, Zomato) files quarterly Limited Review reports under SRE 2410 within 45 days of quarter-end.',
    examTip: 'Always state the exact practitioner test: Statutory auditor reviewing interim results → SRE 2410; Non-auditor practitioner reviewing historical FS → SRE 2400!',
  },
  {
    id: 'aud-sre-procedures',
    paper: 'audit',
    chapterNumber: 42,
    chapterName: 'SRE 2400 & SRE 2410 · Review of Historical Financial Information',
    concept: 'Inquiry & Analytical Procedures Scope vs When to Expand Under SRE 2410',
    reference: 'SRE 2410 · Paras 19–35',
    promptHint: 'Are physical stock counts and external debtor confirmations normally performed in an SRE 2410 review?',
    definition:
      'Unlike an SA audit, an SRE 2410/2400 review does NOT ordinarily include tests of controls, physical inventory observation, or external bank/debtor confirmations—it consists primarily of INQUIRIES (management, accounting staff, legal/going-concern updates, minutes) and ANALYTICAL PROCEDURES (quarter-on-quarter ratios, margins, unusual fluctuations), plus reading interim FS. However, if the practitioner becomes aware of a matter causing doubt that FS are materially misstated, MUST perform additional inquiries/procedures sufficient to express a conclusion or modify!',
    caseContext:
      'Explains why quarterly SEBI limited reviews are completed rapidly within 45 days yet catch sharp margin anomalies or undisclosed RBI/SEBI notices.',
    examTip: 'Remember Going Concern in SRE 2410: If a material uncertainty exists & is adequately disclosed → add an EOM (unlike SA 570’s separate MURGC section in full audits)!',
  },

  // Unit 43: SAE 3400, 3402 & 3420
  {
    id: 'aud-sae3400-pfi',
    paper: 'audit',
    chapterNumber: 43,
    chapterName: 'SAE 3400, 3402 & 3420 · Prospective Info, SOC & Pro Forma',
    concept: 'SAE 3400 Forecasts (Best-Estimate) vs Projections (Hypothetical) Moderate Assurance',
    reference: 'SAE 3400 · Paras 3–27',
    promptHint: 'Can an auditor vouch that projected EBITDA in a bank loan CMA report WILL actually be achieved?',
    definition:
      'SAE 3400 governs examination of Prospective Financial Information (PFI): a FORECAST rests on management’s best-estimate assumptions of expected future events; a PROJECTION combines best-estimate & hypothetical ("what-if", e.g., new factory expansion) assumptions. Practitioner gives ONLY MODERATE NEGATIVE assurance on whether management’s assumptions provide a reasonable basis (and positive assurance on proper preparation/presentation)—explicitly warning that actual results are likely to vary because future events frequently don’t occur as expected!',
    caseContext:
      'Used in bank term-loan project appraisal CMAs, DRHP forward capex justifications, and greenfield EV/renewable expansion feasibility reports.',
    examTip: 'Before accepting SAE 3400, reject any engagement whose assumptions are clearly unrealistic or intended purely to mislead lenders!',
  },
  {
    id: 'aud-sae3402-3420',
    paper: 'audit',
    chapterNumber: 43,
    chapterName: 'SAE 3400, 3402 & 3420 · Prospective Info, SOC & Pro Forma',
    concept: 'SAE 3402 Service Org Controls (Type 1 vs Type 2) & SAE 3420 Pro Forma Financials',
    reference: 'SAE 3402 · SAE 3420',
    promptHint: 'Contrast SAE 3402 (Controls at Service Org) vs SAE 3420 (IPO Pro Forma Financial Compilation).',
    definition:
      'SAE 3402 sets assurance standards for Service Auditors reporting on controls at a Service Organisation relevant to user entities’ ICFR: Type 1 covers suitability of DESIGN at a point in time; Type 2 covers suitability of design AND OPERATING EFFECTIVENESS over a period (≥ 6 months typical). SAE 3420 gives Reasonable Assurance on whether Pro Forma Financial Information in an IPO prospectus/M&A circular has been properly COMPILED by management from unadjusted historical info plus factual, directly attributable pro-forma adjustments.',
    caseContext:
      'Blockbuster Indian IPOs post-demerger or post-acquisition (Jio Financial, ITC Hotels, Swiggy/Hyundai) rely on SAE 3420 for pro-forma restated financials.',
    examTip: 'Notice SAE 3420 assures PROPER COMPILATION on the stated basis—it does NOT re-audit the underlying historical numbers!',
  },

  // Unit 44: Digital Auditing
  {
    id: 'aud-digital-itgc',
    paper: 'audit',
    chapterNumber: 44,
    chapterName: 'Digital Auditing, CAATs & Rule 11(g) Audit Trail',
    concept: 'ITGC vs ITAC, CAATs Full-Population Analytics & IPE Validation',
    reference: 'Audit Digital Module · SA 315 · SA 330',
    promptHint: 'Why do broken IT General Controls (change management/user access) undermine every automated Application Control?',
    definition:
      'IT General Controls (ITGC: logical access/segregation of duties, program change management, IT operations/backups) underpin automated IT Application Controls (ITAC: 3-way PO-GRN-Invoice match, credit-limit blocks, automated revenue pricing). If ITGCs fail (developers pushing unapproved code into production), automated controls CANNOT be relied on! CAATs (ACL/IDEA/Python/RPA) test 100% of journal populations for weekend/holiday postings, round-rupee entries, and duplicate vendors—after validating accuracy & completeness of IPE.',
    caseContext:
      'Fintech payment processors and ERP-driven retail chains rely on automated ITGC/ITAC testing alongside continuous monitoring bots.',
    examTip: 'Always verify Information Produced by Entity (IPE) source query logic & completeness BEFORE relying on any CAATs script output!',
  },
  {
    id: 'aud-digital-rule11g',
    paper: 'audit',
    chapterNumber: 44,
    chapterName: 'Digital Auditing, CAATs & Rule 11(g) Audit Trail',
    concept: 'Companies Rule 11(g) Audit Trail (Edit Log) Mandatory Auditor Reporting',
    reference: 'Companies (Audit & Auditors) Rules · Rule 11(g)',
    promptHint: 'What exact 3 elements must the statutory auditor verify and report on accounting software audit trails?',
    definition:
      'Under Rule 11(g) (Companies Audit & Auditors Rules), EVERY company using accounting software MUST maintain an edit log (audit trail) of every change made to books of account—recorded with date of change—cannot be disabled. The statutory auditor MUST report under s.143(3)(j) whether: (1) Accounting software had an audit-trail (edit log) facility, (2) It operated THROUGHOUT the year for all transactions recorded, (3) It was NOT tampered with, AND (4) Prior-year audit trails have been PRESERVED per statutory retention (8 years under s.128)!',
    caseContext:
      'ERP SaaS admins who turned on edit logging mid-year or left direct backend DB-admin editing unlogged triggered mandatory Rule 11(g) adverse/qualification remarks.',
    examTip: 'Rule 11(g) covers ALL accounting software used for maintaining books—including billing, payroll, and fixed-asset sub-ledgers if feeding accounts!',
  },

  // Unit 45: Banks & NBFCs
  {
    id: 'aud-bank-irac',
    paper: 'audit',
    chapterNumber: 45,
    chapterName: 'Audit of Banks & NBFCs (IRAC & LFAR)',
    concept: 'RBI 90-Day NPA Rules, CC/OD "Out of Order" & Borrower-Wise Classification',
    reference: 'RBI IRAC Master Circular · Bank Audit',
    promptHint: 'When does a Cash Credit / Overdraft facility become "Out of Order" and pull ALL other healthy loans of that borrower into NPA?',
    definition:
      'Term loan becomes NPA if interest/instalment stays overdue > 90 days. A CC/OD account is "Out of Order" if: (a) outstanding balance remains continuously in excess of sanctioned limit/Drawing Power (DP) for 90 days, OR (b) NO credits continuously for 90 days, OR (c) credits are insufficient to cover interest debited during the previous 90 days! Asset classification is BORROWER-WISE (if one facility turns NPA, ALL facilities of that borrower turn NPA—except specified consortium/export packing credit nuances). Provisioning escalates: Standard (0.25–1%) → Sub-standard (15%/25% unsecured) → Doubtful (D1: 25%/100%, D2: 40%/100%, D3: 100%) → Loss (100%).',
    caseContext:
      'Yes Bank and PSU bank divergence audits penalised failure to classify evergreened accounts or stale-stock-statement DP overruns as NPA.',
    examTip: 'Check Stock Statements > 3 months old → Drawing Power becomes irregular; > 180 days pending → account turns NPA even if limit looks within sanction!',
    storylineId: 'yes-bank-at1',
  },
  {
    id: 'aud-bank-lfar-nbfc',
    paper: 'audit',
    chapterNumber: 45,
    chapterName: 'Audit of Banks & NBFCs (IRAC & LFAR)',
    concept: 'Bank LFAR, SLR/CRAR Verification & NBFC Prudential Norms / NOF',
    reference: 'RBI LFAR · Master Direction — NBFCs (Scale-Based)',
    promptHint: 'How do NBFC Scale-Based asset classification/provisioning norms differ from Scheduled Commercial Banks?',
    definition:
      'Bank branch/central statutory auditors submit the Long Form Audit Report (LFAR) covering credit appraisal, DP monitoring, quick-mortality NPAs, KYC/AML, suspense accounts, and branch reconciliation—plus statutory SLR/CRR & CRAR (Basel III) certifications. Under RBI Scale-Based NBFC Regulation (Base, Middle, Upper, Top Layers), NBFCs hold 90-day NPA alignment across layers, maintain Net Owned Fund (NOF ≥ ₹10 Cr baseline for new/phased NBFC-ICC/MFI/Factor), CRAR ≥ 15%, and follow RBI income-recognition vs Ind AS ECL (comparing Impairment Reserve shortfall if IRAC > Ind AS 109 ECL!).',
    caseContext:
      'IL&FS, DHFL, and Tata Sons Upper-Layer NBFC oversight spotlighted CRAR/NOF thresholds and RBI vs Ind AS 109 Impairment Reserve adjustments.',
    examTip: 'Crucial NBFC FR+Audit link: If RBI IRAC provision > Ind AS 109 ECL provision, NBFCs CANNOT reduce P&L—instead appropriate the shortfall into a non-distributable "Impairment Reserve"!',
  },

  // Unit 46: PSU Audit
  {
    id: 'aud-psu-cag',
    paper: 'audit',
    chapterNumber: 46,
    chapterName: 'Audit of Public Sector Undertakings (C&AG)',
    concept: 'C&AG Statutory Powers: Appointment (s.139(5)), Directions (s.143(5)) & 60-Day Test Audit',
    reference: 'Companies Act s.139(5), s.143(5)–(7) · DPC Act 1971',
    promptHint: 'What are the exact statutory timelines & reporting flow between a PSU’s statutory auditor and the C&AG?',
    definition:
      'For Government companies (≥ 51% Central/State govt paid-up share capital—or deemed govt companies controlled by govt bodies), C&AG appoints the statutory auditor within 180 days from 1 April (s.139(5)), issues Audit Directions on internal controls/asset records/subsidies (s.143(5)), and receives the statutory audit report to review. Within 60 DAYS of receiving the audit report, C&AG may order a Supplementary Audit (s.143(6)) or Test Audit (s.143(7)) and issue comments tabled alongside the report in Parliament/Legislature!',
    caseContext:
      'Applies across Maharatna/Navratna PSUs and pre-privatisation Air India statutory reviews.',
    examTip: 'Remember: Statutory auditor submits report to C&AG (not just AGM); C&AG gets strictly 60 DAYS to comment or supplement!',
  },
  {
    id: 'aud-psu-types',
    paper: 'audit',
    chapterNumber: 46,
    chapterName: 'Audit of Public Sector Undertakings (C&AG)',
    concept: 'Propriety Audit Principles & Performance Audit (3 E’s Framework)',
    reference: 'C&AG Auditing Standards · PSU Module',
    promptHint: 'How does Propriety Audit go beyond mere voucher-level Financial & Compliance Audit?',
    definition:
      'PSU auditing extends across four pillars: Financial Audit, Compliance Audit (rules/sanctions), Propriety Audit, and Performance Audit. PROPRIETY AUDIT examines whether public expenditure meets canons of financial propriety: expenditure isn’t more than occasion demands, every officer exercises the same vigilance as with their own money, no sanction benefits the sanctioning authority personally, and allowances aren’t sources of profit. PERFORMANCE AUDIT evaluates the 3 E’s: Economy (minimising input cost at right quality), Efficiency (maximising output per unit input), and Effectiveness (achieving intended public policy outcomes).',
    caseContext:
      'C&AG Parliament reports regularly critique highway toll concessions and PSU capex cost overruns under Economy/Efficiency/Effectiveness criteria.',
    examTip: 'Write all 3 E’s clearly with distinct one-line examples: Economy = input cost, Efficiency = input-to-output ratio, Effectiveness = policy outcome achieved!',
  },

  // Unit 47: Internal Audit, DD & Forensic
  {
    id: 'aud-forensic-dd',
    paper: 'audit',
    chapterNumber: 47,
    chapterName: 'Internal Audit, Due Diligence & Forensic Accounting',
    concept: 'Companies Act s.138 Internal Audit Thresholds & M&A Quality of Earnings DD',
    reference: 'Companies Act s.138 · Due Diligence Module',
    promptHint: 'Which companies MUST appoint an Internal Auditor under s.138, and what does Buyer Financial DD scrutinise?',
    definition:
      'Section 138 mandates Internal Audit (CA/CMA/other professional—employee or external!) for: (1) ALL Listed companies, (2) Unlisted Public companies with Paid-up capital ≥ ₹50 Cr OR Turnover ≥ ₹200 Cr OR Outstanding Loans/Borrowings from banks/PFIs > ₹100 Cr OR Public Deposits ≥ ₹25 Cr in preceding FY, and (3) Private companies with Turnover ≥ ₹200 Cr OR Loans/Borrowings > ₹100 Cr. Financial Due Diligence looks forward/commercially at Quality of Earnings (one-offs, related-party pricing), hidden off-balance liabilities (pending tax/gratuity), working capital swings, and over-valued assets.',
    caseContext:
      'Pre-acquisition buyer DD catches artificially deferred capex and inflated quarter-end channel inventory before SPA signing.',
    examTip: 'Watch s.138 wording traps: Listed = ALL; Private = ONLY Turnover ≥ 200 Cr or Borrowings > 100 Cr (NO paid-up capital or deposits test for Private)!',
  },
  {
    id: 'aud-forensic-fais',
    paper: 'audit',
    chapterNumber: 47,
    chapterName: 'Internal Audit, Due Diligence & Forensic Accounting',
    concept: 'Forensic Accounting & Investigation Standards (FAIS) & IBC PUFE Testing',
    reference: 'ICAI FAIS Standards · IBC s.43–66',
    promptHint: 'How do Forensic Auditors examine PUFE transactions and preserve court-admissible digital evidence?',
    definition:
      'Forensic Accounting applies ICAI FAIS (Forensic Accounting and Investigation Standards) to gather evidence admissible in courts/NCLT—maintaining strict Chain of Custody (cryptographic hash values, bit-stream disk imaging), neutral non-accusatory facts (never concluding "guilty" as a judge!), and interviewing protocols. Under IBC Resolution (CIRP), forensic/transaction auditors test PUFE transactions across the 1–2 year look-back period: Preferential (s.43), Undervalued (s.45), Fraudulent Trading (s.66—zero look-back limit!), and Extortionate Credit (s.50).',
    caseContext:
      'DHFL, Bhushan Power, and Amtek Auto IBC proceedings recovered thousands of crores via NCLT PUFE avoidance applications backed by CA forensic reports.',
    examTip: 'Remember IBC look-back periods cleanly: 2 YEARS for Related Parties (s.43/45/50), 1 YEAR for unrelated parties, and NO TIME LIMIT for s.66 Fraudulent Trading!',
    storylineId: 'dhfl-ibc',
  },

  // Unit 48: ESG & BRSR Core
  {
    id: 'aud-esg-brsr',
    paper: 'audit',
    chapterNumber: 48,
    chapterName: 'ESG & BRSR Core Assurance (SEBI & ISSA 5000)',
    concept: 'SEBI BRSR Core 9 Attributes, Reasonable vs Limited Assurance & Scope 1/2/3',
    reference: 'SEBI LODR Reg 34(2)(f) · SAE 3000 / ISSA 5000',
    promptHint: 'Distinguish Scope 1, 2, and 3 GHG emissions and identify the 9 SEBI BRSR Core attributes.',
    definition:
      'SEBI mandates Business Responsibility & Sustainability Reporting (BRSR) for top 1,000 listed companies and phased Reasonable/Limited Assurance on BRSR Core across 9 KPI pillars: GHG footprint (Scope 1 direct owned/controlled emissions; Scope 2 purchased electricity/steam; Scope 3 upstream/downstream value chain), Water footprint, Energy footprint, Circularity/waste management, Employee wellbeing & safety, Gender diversity/inclusiveness, Enabling inclusive development (MSME sourcing/wages), Fairness in engaging customers/suppliers, and Openness of business (RPTs/concentration).',
    caseContext:
      'Reliance, Tata Steel, and ITC publish BRSR Core assurance reports alongside integrated annual reports to access green bonds and EU CBAM compliance.',
    examTip: 'Check Boundary Consistency: BRSR consolidated boundaries and intensity denominators (revenue/output adjusted for PPP) must reconcile cleanly to Ind AS financial statements!',
  },
  {
    id: 'aud-esg-greenwashing',
    paper: 'audit',
    chapterNumber: 48,
    chapterName: 'ESG & BRSR Core Assurance (SEBI & ISSA 5000)',
    concept: 'Countering Greenwashing Risk, Carbon Credits & Assurance Evidence',
    reference: 'ISSA 5000 · ESG Assurance Guidelines',
    promptHint: 'Which audit procedures verify that a company’s "Net Zero 2030" or water-positive claim isn’t greenwashing?',
    definition:
      'To mitigate Greenwashing (exaggerated/cherry-picked ESG claims), assurance practitioners verify: underlying utility/IoT meter logs rather than top-down estimates, emission-factor sources (IPCC/CEA grid factors), completeness of subsidiary/plant inclusions, validity and non-double-counting of retired Carbon Credits/RECs (kept separate from gross Scope 1/2 reductions!), and consistency between BRSR disclosures, MD&A sustainability boasts, and Ind AS provisions/impairment assumptions.',
    caseContext:
      'Global investors and SEBI penalise selective reporting of favourable pilot plants while omitting high-emission subsidiaries.',
    examTip: 'Never net purchased carbon offsets silently against Gross Scope 1/2 emissions—disclose GROSS emissions and retired offsets separately!',
  },

  // Unit 49: Professional Ethics
  {
    id: 'aud-ethics-sched1',
    paper: 'audit',
    chapterNumber: 49,
    chapterName: 'Professional Ethics & CA Act 1949 Schedules',
    concept: 'First Schedule Part I Key Clauses (6 Solicitation, 7 Ads, 8 Outgoing Auditor, 10 Contingent Fees)',
    reference: 'CA Act 1949 · First Schedule Part I (Clauses 1–12)',
    promptHint: 'When IS a percentage/contingent fee permitted under Clause 10, and what violates Clause 8?',
    definition:
      'Key First Schedule Part I (Board of Discipline) clauses for CAs in practice: Clause 2/3/5 sharing fees/profits or securing business through non-CAs/brokers; Clause 6 Soliciting clients directly/indirectly (tenders allowed ONLY where minimum fee/open tender conditions apply); Clause 7 Advertising professional attainments (only subtle passport-size website/write-up allowed); Clause 8 Accepting audit previously held by another CA WITHOUT FIRST communicating in writing (get positive proof of delivery like RPAD/acknowledged email—mere ordinary post fails!); Clause 10 Charging % of profit/contingent fees EXCEPT prescribed exemptions (receiver/liquidator/co-op/valuation/certain tax/fundraising rules).',
    caseContext:
      'ICAI Disciplinary Committee routinely suspends/fines practitioners for unsolicited cold-pitching emails (Clause 6) or skipping Clause 8 outgoing-auditor communication.',
    examTip: 'Always state Schedule + Part + Clause EXACTLY in ethics answers: e.g., "Guilty under Clause (8) of Part I of the First Schedule to the CA Act, 1949"!',
  },
  {
    id: 'aud-ethics-sched2',
    paper: 'audit',
    chapterNumber: 49,
    chapterName: 'Professional Ethics & CA Act 1949 Schedules',
    concept: 'Second Schedule Part I Clauses (1 Confidentiality, 5/6 Misstatements, 7 Gross Negligence, 8 Evidence)',
    reference: 'CA Act 1949 · Second Schedule Part I & Part II',
    promptHint: 'Which clauses apply when an auditor signs off without verifying bank balances or violates ICAI Standards?',
    definition:
      'Second Schedule Part I (Disciplinary Committee—grave misconduct): Clause 1 Disclosing confidential client info without client consent or legal compulsion; Clause 4 Expressing opinion on FS of an enterprise in which member/firm/partner has SUBSTANTIAL INTEREST; Clause 5 Failing to disclose a known material fact not disclosed in FS; Clause 6 Failing to report a known material misstatement; Clause 7 Not exercising due diligence or GROSSLY NEGLIGENT; Clause 8 Failing to obtain sufficient information to express an opinion; Clause 9 Failing to invite attention to material departure from GAAP/ICAI Standards; Clause 10 Failing to keep client moneys in a separate bank account.',
    caseContext:
      'Satyam and NFRA enforcement orders combine Clause 6 (known misstatement), Clause 7 (gross negligence), and Clause 8 (missing audit evidence).',
    examTip: 'Contrast Clause 7 (negligence/due diligence failure) vs Clause 8 (didn’t obtain sufficient information before expressing opinion)—often triggered TOGETHER!',
  },
  {
    id: 'aud-ethics-indep-nfra',
    paper: 'audit',
    chapterNumber: 49,
    chapterName: 'Professional Ethics & CA Act 1949 Schedules',
    concept: 'Independence Safeguards (s.141(3), s.144 Bans), Audit Limit & NFRA (s.132)',
    reference: 'Companies Act s.132, s.141(3), s.144 · ICAI Self-Regulated Limits',
    promptHint: 'What are the ₹5L/₹100K security limits, s.144 prohibited non-audit services, and NFRA jurisdiction?',
    definition:
      'Companies Act s.141(3) disqualifies an auditor if: relative holds > ₹1,00,000 face value securities (cure within 60 days); auditor/partner/relative owes > ₹5,00,000 OR gave guarantee > ₹1,00,000; or business relationship exists (except arm’s-length ordinary/professional). Section 144 BARS statutory auditors from providing internal audit, bookkeeping, actuarial, investment banking, management services, or outsourced financial services to the company, holding, OR subsidiary! ICAI ceilings: max 20 company audits/partner (incl. specified exemptions), max 60 tax audits/partner (s.44AB/s.63), and Listed/PIE non-audit fees capped vs audit fees. NFRA (s.132) holds exclusive disciplinary power over listed & prescribed large PIE auditors (up to 10-year debarment + 5×/10× fee penalties).',
    caseContext:
      'NFRA barred auditors for multi-year terms and imposed crore-scale penalties where network firms provided prohibited s.144 advisory services.',
    examTip: 'Remember s.144 scope extends to Holding AND Subsidiary companies of the audit client—an associate is NOT covered by s.144 (only Holding/Subsidiary)!',
  },
];
