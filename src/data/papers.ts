import type { DeskInfo, DifficultyId, DifficultyOption, PaperInfo } from '../types.ts';

export const PAPERS: PaperInfo[] = [
  {
    id: 'fr',
    short: 'FR',
    name: 'Financial Reporting',
    group: 'ca',
    description: 'Ind AS recognition, business combinations, financial instruments and consolidation.',
  },
  {
    id: 'afm',
    short: 'AFM',
    name: 'Advanced Financial Management',
    group: 'ca',
    description: 'Valuation, M&A swap ratios, derivatives, forex risk and treasury strategy.',
  },
  {
    id: 'audit',
    short: 'Audit',
    name: 'Advanced Auditing & Ethics',
    group: 'ca',
    description: 'Standards on Auditing (SA), SEBI LODR governance, CARO and forensic checks.',
  },
  {
    id: 'dt',
    short: 'DT',
    name: 'Direct Tax & International Tax',
    group: 'ca',
    description: 'Income-tax Act, 2025 (Tax Year 2026–27): demerger s.2(35), s.393 TDS, TP & GAAR.',
  },
  {
    id: 'idt',
    short: 'IDT',
    name: 'Indirect Tax (GST & Customs)',
    group: 'ca',
    description: 'GST valuation, ITC reversals, cross-border services and customs classification.',
  },
  {
    id: 'ibs',
    short: 'IBS',
    name: 'Integrated Business Solutions',
    group: 'ca',
    description: 'Cross-disciplinary boardroom cases blending accounting, tax, law and strategy.',
  },
  {
    id: 'ib',
    short: 'IB',
    name: 'Investment Banking',
    group: 'pro',
    description: 'Deal structuring, DCF/comps/SOTP valuation, fairness opinions and ECM/DCM.',
  },
  {
    id: 'pe',
    short: 'PE',
    name: 'Private Equity',
    group: 'pro',
    description: 'LBO unit economics, investment memos, value creation, covenants and exits.',
  },
  {
    id: 'hf',
    short: 'HF',
    name: 'Hedge Fund Accounting',
    group: 'pro',
    description: 'NAV strikes, side-pockets, merger-arb spreads, high-water marks and ASC 820.',
  },
  {
    id: 'ai',
    short: 'AI',
    name: 'AI in Finance & Audit',
    group: 'pro',
    description: 'Model risk, automated audit sampling, AI capex depreciation and DPDP/regulatory controls.',
  },
  {
    id: 'geo',
    short: 'Geo',
    name: 'Geopolitics & Economy',
    group: 'pro',
    description: 'Tariffs, central bank cycles, supply-chain realignment and sovereign FX pressure.',
  },
  {
    id: 'mc',
    short: 'MC',
    name: 'Management Consulting',
    group: 'pro',
    description: 'Issue trees, market sizing, unit-economics diagnostics and CEO recommendations.',
  },
];

export const paperById = (id: string | null | undefined): PaperInfo | undefined =>
  PAPERS.find((p) => p.id === id);

export const DIFFICULTIES: DifficultyOption[] = [
  {
    id: 'beginner',
    label: 'Beginner',
    focusTag: 'Foundational concepts',
    summary:
      'Core definitions, primary Ind AS / SA / statutory sections, and single-step illustrations.',
  },
  {
    id: 'intermediate',
    label: 'Intermediate',
    focusTag: 'ICAI exam standard',
    summary:
      'Multi-adjustment corporate & tax cases combining statutory provisos, computations, and current rulings.',
  },
  {
    id: 'advanced',
    label: 'Advanced',
    focusTag: 'Ranker & boardroom depth',
    summary:
      'Complex cross-standard edge cases, anti-avoidance/IBC disputes, forensic red flags & executive judgement.',
  },
];

export function normalizeDifficulty(id: string | null | undefined): DifficultyId {
  if (id === 'beginner' || id === 'foundation') return 'beginner';
  if (id === 'advanced') return 'advanced';
  return 'intermediate';
}

export const diffLabel = (id: DifficultyId | string): string => {
  const norm = normalizeDifficulty(id);
  return DIFFICULTIES.find((d) => d.id === norm)?.label || id;
};

export const DESKS: DeskInfo[] = [
  { id: 'all', label: 'Everything', cats: null },
  {
    id: 'ca',
    label: 'CA & Indian markets',
    cats: ['Policy & Economy', 'Banking & Finance', 'Corporate', 'Markets', 'Tax', 'Regulators'],
  },
  {
    id: 'ma',
    label: 'M&A & demergers',
    cats: ['M&A India', 'M&A Global', 'Demergers & Restructuring'],
  },
  {
    id: 'deals',
    label: 'Deals, funds & strategy',
    cats: ['Investment Banking', 'Private Equity', 'Hedge Funds', 'Consulting & Strategy'],
  },
  { id: 'ai', label: 'AI development', cats: ['AI & Tech'] },
  { id: 'world', label: 'Local & world', cats: ['Local', 'Geopolitics'] },
];

export const MA_CATS = ['M&A India', 'M&A Global', 'Demergers & Restructuring'];

export function dealType(category: string, title: string): string | null {
  if (!MA_CATS.includes(category)) return null;
  const t = title.toLowerCase();
  if (/demerg|spin-?off|spinoff|carve-?out|hive[- ]off|split into|break ?up/.test(t)) return 'Demerger';
  if (/open offer|delist/.test(t)) return 'Open offer';
  if (/insolven|resolution plan|nclt|ibc|slump sale|restructur/.test(t)) return 'Restructuring';
  if (/merg|amalgamat|combine/.test(t)) return 'Merger';
  if (/acqui|buys|buy |takeover|stake|bid for|to purchase/.test(t)) return 'Acquisition';
  return null;
}
