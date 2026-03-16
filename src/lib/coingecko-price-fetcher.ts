// Fetch real-time crypto prices from CoinGecko free API
// No API key needed for basic price endpoints

const COINGECKO_BASE = "https://api.coingecko.com/api/v3";

const COIN_IDS: Record<string, string> = {
  BTC: "bitcoin",
  ETH: "ethereum",
  SOL: "solana",
  HYPE: "hyperliquid",
  PAXG: "pax-gold",
  LINK: "chainlink",
  PYTH: "pyth-network",
};

interface PriceData {
  symbol: string;
  price: number;
  change24h: number;
  marketCap: number;
  ath: number;
  athChangePercent: number;
}

export async function fetchCryptoPrices(
  symbols: string[] = ["BTC", "ETH", "SOL"],
): Promise<PriceData[]> {
  const ids = symbols
    .map((s) => COIN_IDS[s.toUpperCase()])
    .filter(Boolean)
    .join(",");

  if (!ids) return [];

  try {
    const res = await fetch(
      `${COINGECKO_BASE}/coins/markets?vs_currency=usd&ids=${ids}&order=market_cap_desc&sparkline=false`,
      { next: { revalidate: 60 } }, // cache 60s
    );

    if (!res.ok) return [];

    const data = await res.json();

    return data.map((coin: Record<string, unknown>) => ({
      symbol: (coin.symbol as string).toUpperCase(),
      price: coin.current_price as number,
      change24h: coin.price_change_percentage_24h as number,
      marketCap: coin.market_cap as number,
      ath: coin.ath as number,
      athChangePercent: coin.ath_change_percentage as number,
    }));
  } catch {
    return [];
  }
}

export function formatPriceContext(prices: PriceData[]): string {
  if (prices.length === 0) return "";

  const lines = prices.map(
    (p) =>
      `${p.symbol}: $${p.price.toLocaleString()} (24h: ${p.change24h > 0 ? "+" : ""}${p.change24h?.toFixed(2)}%, ATH: $${p.ath?.toLocaleString()}, ${p.athChangePercent?.toFixed(1)}% from ATH)`,
  );

  return `\n\nLIVE PRICES (CoinGecko, updated just now):\n${lines.join("\n")}`;
}
