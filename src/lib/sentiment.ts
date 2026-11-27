import type { MarketSentiment, NewsItem } from '../types.ts';

const BULLISH_RULES: Array<{ re: RegExp; weight: number }> = [
  {
    re: /\b(rate cut|cuts?\s+(?:repo\s+)?rates?|eases?\s+policy|dovish|policy easing|liquidity injection|stimulus)\b/i,
    weight: 3,
  },
  {
    re: /\b(inflation\s+(?:cools?|eases?|falls?|drops?|slows?|moderates?)|disinflation)\b/i,
    weight: 3,
  },
  {
    re: /\b(losses?\s+(?:narrow|shrink|halved?)|turns?\s+profitable|swings?\s+to\s+profit)\b/i,
    weight: 3,
  },
  {
    re: /\b(profit|earnings|net\s+income|revenue|sales|ebitda|margins?|exports?|gdp|growth|credit\s+growth|collections?|aum|inflows?)\s+(?:jumps?|surges?|soars?|rises?|climbs?|grows?|beats?|tops?|accelerates?|expands?)\b/i,
    weight: 3,
  },
  {
    re: /\b(all[- ]time\s+high|record\s+high|52[- ]week\s+high|bullish|bull\s+run|rallies|rallying|rebounds?|recovers?|outperforms?|upgrades?|overweight|buy\s+rating|tailwinds?)\b/i,
    weight: 2,
  },
  {
    re: /\b(cci\s+(?:clears?|approves?)|rbi\s+(?:approves?|lifts?\s+curbs?|grants?\s+licen[cs]e)|sebi\s+(?:relaxes?|eases?|approves?)|nclt\s+(?:approves?|sanctions?))\b/i,
    weight: 3,
  },
  {
    re: /\b(oversubscribed|bumper\s+listing|listing\s+gain|raises?\s+(?:rs|₹|\$|€)?\s*\d|fundraise|capital\s+infusion|strategic\s+partnership|expansion\s+plan|dividend\s+hike|share\s+buyback|value\s+unlocking|windfall)\b/i,
    weight: 2,
  },
  {
    re: /\b(surge[sd]?|soar(?:ed|ing|s)?|rally|rallied|booms?|booming|upbeat|optimis(?:m|tic)|strong\s+demand|record\s+profit|robust|resilient|wins?\s+order|bags?\s+contract|acquires?\s+stake)\b/i,
    weight: 1,
  },
];

const BEARISH_RULES: Array<{ re: RegExp; weight: number }> = [
  {
    re: /\b(rate\s+hike|hikes?\s+rates?|hawkish|tightens?\s+liquidity|credit\s+crunch|yield\s+spike|liquidity\s+deficit)\b/i,
    weight: 3,
  },
  {
    re: /\b(inflation\s+(?:surges?|spikes?|jumps?|accelerates?|hotter|sticky)|stagflation)\b/i,
    weight: 3,
  },
  {
    re: /\b(profit|earnings|net\s+income|revenue|margins?|exports?|gdp|shares?|stocks?|nifty|sensex|rupee|valuations?)\s+(?:falls?|drops?|slumps?|plunges?|tumbles?|slides?|sinks?|crashes?|shrinks?|declines?|misses?|contracts?|weakens?)\b/i,
    weight: 3,
  },
  {
    re: /\b(cuts?\s+(?:forecast|guidance|outlook)|slashes?\s+target|warns?\s+on|profit\s+warning|downgrades?|underweight|sell[- ]?off|rout|bearish|bear\s+market|headwinds?|slowdown|recession)\b/i,
    weight: 3,
  },
  {
    re: /\b(defaults?|insolvency|bankrupt(?:cy)?|cirp|liquidation|haircut|npas?|bad\s+loans?|stressed\s+assets?|write[- ]off|impairment|covenant\s+breach|liquidity\s+crisis|wind[- ]?down)\b/i,
    weight: 3,
  },
  {
    re: /\b(penalt(?:y|ies)|fined?|slaps?\s+fine|bars?|barred|bans?|banned|restricts?|restriction|curbs?|cracks?\s+down|probe|investigation|raids?|fraud|scam|misreporting|show[- ]cause|nfra|money\s+laundering|sanctions?)\b/i,
    weight: 2,
  },
  {
    re: /\b(layoffs?|job\s+cuts?|tariff\s+hik|trade\s+war|geopolitical\s+escalation|cyberattack|outage|terminates?\s+(?:deal|merger)|deal\s+collapses?|losses?\s+widen|widens?\s+loss)\b/i,
    weight: 2,
  },
  {
    re: /\b(slump(?:s|ed|ing)?|plunge(?:s|d|ing)?|tumble(?:s|d|ing)?|selloff|crisis|turmoil|distress|volatile|volatility|pressure|miss(?:es|ed)?\s+estimates?|warning|concern|risks?\s+mount|halt(?:s|ed)?)\b/i,
    weight: 1,
  },
];

const NEUTRAL_DAMPENER_RE =
  /\b(keeps?\s+(?:repo\s+)?rate\s+(?:steady|unchanged)|holds?\s+rates?|status\s+quo|clarifies?|invites?\s+comments|consultation\s+paper|discussion\s+paper|draft\s+norms|appoints?|reappoints?|annual\s+general\s+meeting|schedule)\b/i;

export function classifyMarketSentiment(
  item: Pick<NewsItem, 'title' | 'summary' | 'category'>,
): MarketSentiment {
  const titleText = (item.title || '').toLowerCase();
  const summaryText = (item.summary || '').toLowerCase();

  let bullish = 0;
  let bearish = 0;

  for (const { re, weight } of BULLISH_RULES) {
    if (re.test(titleText)) bullish += weight * 2;
    else if (re.test(summaryText)) bullish += weight;
  }

  for (const { re, weight } of BEARISH_RULES) {
    if (re.test(titleText)) bearish += weight * 2;
    else if (re.test(summaryText)) bearish += weight;
  }

  // Neutral policy/procedural notices dampen weak 1-pt noise
  if (NEUTRAL_DAMPENER_RE.test(titleText) && Math.abs(bullish - bearish) <= 2) {
    return 'neutral';
  }

  const net = bullish - bearish;
  if (net >= 2 || (bullish > 0 && bearish === 0)) return 'bullish';
  if (net <= -2 || (bearish > 0 && bullish === 0)) return 'bearish';
  return 'neutral';
}

export function getItemSentiment(item: NewsItem): MarketSentiment {
  if (
    item.sentiment === 'bullish' ||
    item.sentiment === 'bearish' ||
    item.sentiment === 'neutral'
  ) {
    return item.sentiment;
  }
  return classifyMarketSentiment(item);
}
