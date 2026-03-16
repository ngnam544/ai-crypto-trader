export function crisisHedgePrompt1(event: string): string {
  return `${event}

(1) what % of global oil flows through hormuz and current daily barrel throughput
(2) how many vessels are currently transiting vs normal baseline
(3) what iran's leadership has publicly stated about keeping it closed — exact quotes with sources
(4) current brent and WTI prices vs one week ago, with % change
(5) any countries that have been granted safe passage or exemptions
(6) any US military repositioning in the region in the last 72 hours

facts and sources only. no analysis. no opinions.`;
}

export function crisisHedgePrompt2(previousContext: string): string {
  return `based on the data above, map every asset i can trade on hyperliquid, on-chain, or on major CEXs.

for each asset tell me:
- direction (up/down)
- how much it already moved since the event
- whether the move is priced in or has room to run (and why)
- where exactly i can trade it (specific platform, specific contract)

think beyond the obvious. i want oil, gold, BTC, stablecoins yield, platform tokens, shipping tokens, anything affected.

context from previous analysis:
${previousContext}`;
}

export function crisisHedgePrompt3(previousContext: string): string {
  return `i want to build a hedged portfolio using the positions identified above.

run 3 scenarios:
(1) war drags on for months — situation stays the same or worsens
(2) sudden ceasefire within 30 days
(3) major escalation — ground invasion, additional countries involved

for each scenario, tell me which legs win, which legs lose, and the net portfolio effect. i need every scenario to be net positive.

context from previous analysis:
${previousContext}`;
}

export function crisisHedgePrompt4(previousContext: string): string {
  return `give me allocation percentages for this portfolio. constraints:
- no single position over 25% of total capital
- BTC must be spot only, no leverage under any circumstances
- minimum 15% in stables earning yield as dry powder
- cap speculative/platform bets at 10%
- include specific exit triggers for each position
- include a review schedule

context from previous analysis:
${previousContext}`;
}

export const CRISIS_HEDGE_PROMPTS = [
  crisisHedgePrompt1,
  crisisHedgePrompt2,
  crisisHedgePrompt3,
  crisisHedgePrompt4,
];
