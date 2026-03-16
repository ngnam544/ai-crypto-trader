export function secondOrderPrompt1(event: string, obviousTrades: string): string {
  return `${event}. ${obviousTrades}. those are the obvious trades.

i want the NON-OBVIOUS trades. map the second, third, and fourth order effects across:
- crypto tokens (any chain, any sector)
- DeFi protocols (lending, perps, yield)
- platform tokens (exchange revenue plays)
- real-world asset tokens (commodities, forex)
- infrastructure (oracles, bridges, L1/L2 that benefit from volume spikes)

for each one:
- explain the causal chain (A causes B which causes C)
- estimate how far along the move is (early/mid/late)
- where to trade it (specific platform and contract)

i only care about things i can execute on-chain or on a CEX. no equities. no TradFi.`;
}

export function secondOrderPrompt2(previousContext: string): string {
  return `from the second-order map above, rank the top 3 by this criteria:

(1) how early am i? (early = most alpha)
(2) is the causal chain strong or speculative? (strong = direct revenue/flow impact, speculative = narrative only)
(3) can i size into it without moving the market? (liquidity check)

give me the top 3 ranked plays with a 1-sentence trade thesis for each.

context from previous analysis:
${previousContext}`;
}

export const SECOND_ORDER_PROMPTS = [
  secondOrderPrompt1,
  secondOrderPrompt2,
];
