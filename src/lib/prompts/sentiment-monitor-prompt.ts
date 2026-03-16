export function sentimentPrompt1(focus: string): string {
  const focusLine = focus ? `\npay special attention to: ${focus}` : "";

  return `give me a morning market brief. cover:

1. PRICES: BTC, ETH, SOL — current price, 24h change, distance from ATH
2. MACRO: any overnight developments — fed speakers, CPI/PPI data, geopolitical events, regulatory news
3. ON-CHAIN: BTC exchange flows (net in or out in last 24h), ETH gas (spiking = activity), stablecoin supply changes
4. DERIVATIVES: BTC funding rate (positive = longs paying, negative = shorts paying), open interest changes, notable liquidations
5. SENTIMENT: what are the top 3 topics crypto twitter is talking about right now? for each, note if the on-chain data confirms or contradicts the narrative. mark anything that's a genuine signal with [ALERT]
6. POLYMARKET: any significant odds changes (>5% move) on markets related to crypto, macro, or geopolitics

format: bullet points only. no paragraphs. put the most important thing at the top.

if nothing significant happened overnight, just say "quiet night, no action needed."${focusLine}`;
}

export const SENTIMENT_PROMPTS = [
  sentimentPrompt1,
];
