export function onchainScannerPrompt1(token: string): string {
  return `i'm looking at ${token}. before i enter a position, i need to know what smart money is doing.

check the following and give me a clear verdict:

(1) are smart money wallets (labeled by nansen or arkham) accumulating or distributing this asset over the last 7 days?
(2) are there any large wallet movements (>$1M) in the last 48 hours? who are these wallets (labeled)?
(3) what's the exchange flow? is supply moving to exchanges (sell pressure) or off exchanges (accumulation)?
(4) for BTC/ETH specifically: what does glassnode's NUPL (net unrealized profit/loss) say about current holder sentiment?
(5) any notable on-chain events — large unlocks, vesting cliffs, bridge flows?

i want data, not narrative. if the data is mixed, say so.`;
}

export function onchainScannerPrompt2(previousContext: string): string {
  return `based on the on-chain data above, answer three questions:

(1) does smart money flow CONFIRM or CONTRADICT the current CT narrative about this asset?
(2) is there a divergence between price action and on-chain behavior? (example: price dropping but smart money accumulating = bullish divergence)
(3) what's the one thing in this data that most people would miss?

keep it under 200 words. no hedging language. give me a clear directional take with conviction level (high/medium/low).

context from previous analysis:
${previousContext}`;
}

export const ONCHAIN_SCANNER_PROMPTS = [
  onchainScannerPrompt1,
  onchainScannerPrompt2,
];
