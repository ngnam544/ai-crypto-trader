// Demo responses for testing UI without real API calls
// Usage: add ?demo=true to any module page URL

const DEMO_RESPONSES: Record<string, string[]> = {
  "crisis-hedge": [
    `## Situation Scan: Iran-Israel Conflict

**1. Hormuz Oil Flow:** 20.5% of global oil transits the Strait (~21M barrels/day). Currently reduced to ~4M bbl/day due to partial closure.

**2. Vessel Transit:** Down from 138/day to ~12 vessels (91% reduction). Multiple tankers anchored at Fujairah.

**3. Iran Leadership Statements:**
- Khamenei (IRNA, Mar 2): "The strait remains closed until aggression ceases"
- IRGC Navy Commander: "Any vessel without authorization will be intercepted"

**4. Oil Prices:**
- Brent: $94.20 (was $72.50 one week ago, **+30%**)
- WTI: $91.80 (was $69.10, **+32.8%**)

**5. Exemptions:** India granted passage for 2 LPG tankers. Japan negotiating. No blanket exemptions.

**6. US Military:** USS Eisenhower carrier group repositioned to Gulf of Oman. B-2 bombers deployed to Diego Garcia.`,

    `## Asset Map

| Asset | Direction | Move So Far | Priced In? | Where to Trade |
|-------|-----------|-------------|------------|----------------|
| **Oil (WTI perp)** | UP | +32% | Partially — Hormuz still closed | Hyperliquid CL-USDC |
| **Gold (PAXG)** | UP | +8% ATH | Room to run — CB buying 600t/quarter | On-chain PAXG or HL gold perp |
| **BTC spot** | DOWN | -15% from local high | Oversold — ceasefire = 20%+ bounce | Any CEX, spot only |
| **HYPE token** | UP | +45% (volume play) | Early — HL oil perp volume +533% | Hyperliquid spot |
| **USDC yield (Aave)** | UP | 3% → 9% APY | Mid — flight to stables | Aave v3 on Ethereum |
| **Altcoin index** | DOWN | -25% avg | Could drop more | Short via perps |`,

    `## Scenario Matrix

### Scenario 1: War Drags On (months)
- Oil perps: **WIN** (+40%+ upside)
- Gold: **WIN** (safe haven, ATH territory)
- HYPE: **WIN** (volume = fees = buybacks)
- Stables yield: **WIN** (elevated rates)
- BTC: **NEUTRAL** (choppy but accumulating)
- **NET: 4 winners, 1 neutral** ✅

### Scenario 2: Ceasefire within 30 days
- BTC: **WIN** (+25% relief rally)
- Oil: **CLOSE** (bank +30-40% profit)
- Gold: **SLIGHT DIP** then recovers
- HYPE: **HOLD** (platform growth intact)
- Stables: rotate to BTC
- **NET: BTC covers everything** ✅

### Scenario 3: Major Escalation
- Oil: **WIN** ($120+ parabolic)
- Gold: **WIN** (vertical)
- HYPE: **WIN** (volume explodes)
- BTC: **DOWN** to $55-60K → accumulate with stables
- **NET: 3 printing hard, 1 giving better entries** ✅`,

    `## Portfolio Allocation & Rules

| Position | Allocation | Exit Trigger |
|----------|-----------|-------------|
| BTC spot | 25% | No exit — accumulate on dips |
| Gold (PAXG) | 25% | Don't touch, weekly review only |
| Oil perps (HL) | 20% | Take profit: 33% at $100, 33% at $110, 33% at $120 |
| USDC yield (Aave) | 15% | Rotate to BTC if price <$60K |
| HYPE | 10% | Hold unless HL volume drops >50% |
| Cash buffer | 5% | Deploy only if BTC <$60K |

### Rules
1. Don't panic-close a losing leg while others win
2. **NO leverage on BTC** — drawdowns are temporary, leverage makes them permanent
3. Oil perp is active — take profits in chunks
4. Gold doesn't get touched for any reason
5. Review every Sunday night — re-run Step 1`,
  ],
  "onchain-scanner": [
    `## On-Chain Flow Scan: BTC

**1. Smart Money Wallets:** Net accumulating at $67-72K range. Arkham-labeled whale wallets added ~4,200 BTC over 7 days.

**2. Large Movements (48h):**
- Wallet "0x7a3..." (labeled: Jump Trading) → moved 850 BTC off Binance
- Wallet "0xf2b..." (labeled: Paradigm) → accumulated 1,200 BTC via OTC

**3. Exchange Flow:** Net outflow of 18,400 BTC in last 7 days. Strong accumulation signal.

**4. NUPL:** Dropped from "Belief" (0.5) to "Anxiety" zone (0.35). Historically where bottoms form.

**5. Notable Events:** No major unlocks. Grayscale GBTC outflows slowed to $12M/day (was $150M/day).

Data is clearly bullish despite bearish price action.`,

    `## Signal Extraction

**VERDICT: BULLISH (High Conviction)**

1. Smart money flow **CONTRADICTS** CT narrative. CT says "BTC going to $50K, cycle is dead." On-chain shows whales quietly accumulating 18K+ BTC off exchanges. Classic divergence.

2. **Bullish divergence confirmed:** Price dropping while smart money accumulates at $67-72K. This pattern preceded the Oct 2023 rally and Jan 2024 ETF pump.

3. **What most miss:** NUPL at 0.35 ("Anxiety") is the exact zone where BTC bottomed in every previous cycle correction. Combined with negative funding rates (-0.02%), the market is max bearish — which historically means the bottom is in or very close.

**Trade:** Accumulate BTC spot. No leverage. Target: $85K+ within 60 days.`,
  ],
  "polymarket-edge": [
    `## Polymarket Odds Scan: Iran War

| Market | YES Price | Volume | Resolves |
|--------|-----------|--------|----------|
| Oil hits $100 by March 31 | 86% | $6.0M | Mar 31 |
| Ceasefire by March 31 | 15% | $8.7M | Mar 31 |
| Oil hits $120 by March 31 | 45% | $3.2M | Mar 31 |
| US ground invasion by Mar 31 | 33% | $9.1M | Mar 31 |
| Ceasefire by June 30 | 59% | $987K | Jun 30 |
| Iran nuclear strike | 3% | $2.1M | Dec 31 |`,

    `## Thesis Validation

**Your thesis: "Oil goes to $120 because Hormuz stays closed"**

1. **Crowd partially agrees.** Oil $120 at 45% YES — not consensus yet. Ceasefire by Mar 31 at only 15% = 85% chance war continues. This supports your thesis.

2. **Already priced in:** Oil $100 at 86% — **don't chase this**. Only 14% upside probability. Terrible R/R.

3. **Asymmetry:** Oil $120 at 45% is the sweet spot. If Hormuz stays closed (85% implied by ceasefire odds), $120 is underpriced. **This is your edge.**

4. **Invalidation signal:** Watch "Ceasefire by March 31" — if it moves above 40%, your war-on positions lose runway. Currently at 15%, you have plenty of room.

**Action:** Size up oil $120 exposure. Don't add to $100 target positions.`,
  ],
  "second-order": [
    `## Second-Order Effects Map

### 1. HYPE Token (Hyperliquid) — **EARLY**
**Chain:** War → oil perp volume on HL +533% → HL earns trading fees → 97% of revenue goes to HYPE buybacks → HYPE price appreciates
**Where:** Hyperliquid spot market
**Status:** Early — CT hasn't connected HYPE to oil yet

### 2. Stablecoin Yield — **MID**
**Chain:** War fear → flight to stables → lending supply drops → borrow rates spike → USDC yield on Aave: 3% → 9%+
**Where:** Aave v3, Compound v3
**Status:** Mid — DeFi natives already caught this

### 3. Shipping Tokens — **EARLY**
**Chain:** Hormuz closed → vessels reroute around Africa → freight rates +180% → shipping-related tokens catch bid
**Where:** Various DEXs (thin liquidity warning)
**Status:** Early — nobody on CT talking about this

### 4. Oracle Tokens (LINK, PYTH) — **LATE**
**Chain:** Volume spike across all perp platforms → more price feeds needed → oracle revenue up
**Where:** Any CEX
**Status:** Late — already moved 15%+

### 5. Urals Crude Premium Flip — **EARLY (data point)**
Russia selling at +$5 vs Brent (first time ever). Normally trades at discount. Hormuz cut Middle East supply → Russian crude became accessible alternative.`,

    `## Top 3 Ranked Plays

**1. HYPE Token**
- Timing: EARLY (highest alpha)
- Causal chain: STRONG (direct revenue link — fees → buybacks)
- Liquidity: GOOD ($200M+ daily volume)
- *Thesis: "Oil war drives perp volume, HYPE captures fees, market hasn't priced this in yet"*

**2. Stablecoin Yield**
- Timing: MID (still elevated)
- Causal chain: STRONG (direct flow — fear → stables → rates)
- Liquidity: EXCELLENT (billions in Aave)
- *Thesis: "Earn 8%+ on USDC while waiting for BTC entry, zero directional risk"*

**3. Shipping Tokens**
- Timing: EARLY
- Causal chain: MODERATE (logical but narrative-dependent)
- Liquidity: **LOW** ($50K-200K daily) ⚠️
- *Thesis: "Freight rates spiking on rerouting, market hasn't connected to crypto shipping tokens"*`,
  ],
  "sentiment": [
    `## Morning Market Brief — March 16, 2026

**[ALERT]** Oil hit $118 overnight on HL while CME was closed. Ceasefire odds dropped from 22% → 15%.

### PRICES
- **BTC:** $67,200 (-4.2% 24h, -53% from ATH)
- **ETH:** $2,890 (-5.1% 24h)
- **SOL:** $112 (-6.8% 24h)

### MACRO
- Pentagon briefing scheduled 6am EST
- No economic data today
- Oil futures limit up on CME pre-market

### ON-CHAIN
- 8,200 BTC moved OFF exchanges in 24h (accumulation)
- ETH gas normal — no panic activity
- USDT supply +$400M in 24h (new capital entering)

### DERIVATIVES
- BTC funding: **-0.02%** (shorts paying — bearish positioning)
- $89M BTC longs liquidated in 12h
- Oil perp OI on HL at ATH: $183M

### SENTIMENT
- CT: "BTC going to $50K" — **on-chain CONTRADICTS** (accumulation) [ALERT]
- CT: "Buy oil at any price" — Polymarket has $100 at 86%, limited upside
- CT: "HYPE dead if war ends" — HL did $1.59T volume in 6mo, thesis intact

### POLYMARKET
- Ceasefire Mar 31: 22% → 15% (-7%) **[SIGNIFICANT]**
- Oil $120 Mar: 38% → 45% (+7%) **[SIGNIFICANT]**
- Ground invasion: 28% → 33% (+5%)

**ACTION:** Hold all positions. Add to BTC spot below $65K.`,
  ],
};

export function getDemoResponse(module: string, step: number): string {
  const responses = DEMO_RESPONSES[module];
  if (!responses || !responses[step - 1]) {
    return `Demo response for ${module} step ${step} — not available.`;
  }
  return responses[step - 1];
}
