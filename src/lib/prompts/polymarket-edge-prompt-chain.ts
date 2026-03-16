export function polymarketEdgePrompt1(event: string): string {
  return `scan polymarket for every active prediction market related to: ${event}

for each active market, give me:
- the exact question being bet on
- current YES price (= probability)
- total volume traded
- when the market resolves

sort by volume (highest first). i want to see where the most money is concentrated.`;
}

export function polymarketEdgePrompt2(thesis: string, previousContext: string): string {
  return `here is my current trade thesis: "${thesis}"

based on the polymarket odds above, answer:

(1) does the crowd agree or disagree with my thesis? show me which specific odds support or contradict it
(2) what's already priced in? (anything above 75% YES is consensus — i'm not getting paid for being right)
(3) where is the asymmetry? (odds between 30-60% where i have a strong view = potential edge)
(4) what is the single polymarket contract that would most invalidate my thesis? (this is my exit signal)

be specific. reference exact contract names and odds.

context from previous analysis:
${previousContext}`;
}

export const POLYMARKET_EDGE_PROMPTS = [
  polymarketEdgePrompt1,
  polymarketEdgePrompt2,
];
