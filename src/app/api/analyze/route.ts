import { NextRequest } from "next/server";
import { getPrompt } from "@/lib/prompts/prompt-registry";
import { runPromptWithWebSearch } from "@/lib/openai-client";
import { getDemoResponse } from "@/lib/demo-mock-responses";
import { fetchCryptoPrices, formatPriceContext } from "@/lib/coingecko-price-fetcher";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { module, step, input, previousContext } = body;

    if (!module || !step) {
      return new Response(
        JSON.stringify({ error: "module and step are required" }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    // Demo mode: stream fake data with simulated delay
    if (input === "__demo__") {
      const demoText = getDemoResponse(module, step);
      const encoder = new TextEncoder();
      const demoStream = new ReadableStream({
        async start(controller) {
          const words = demoText.split(" ");
          for (const word of words) {
            controller.enqueue(encoder.encode(word + " "));
            await new Promise((r) => setTimeout(r, 20));
          }
          controller.close();
        },
      });
      return new Response(demoStream, {
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-cache" },
      });
    }

    const prompt = getPrompt(module, step, input || "", previousContext || "");

    // Fetch live prices and append to prompt
    const prices = await fetchCryptoPrices(["BTC", "ETH", "SOL", "HYPE", "PAXG", "LINK"]);
    const priceContext = formatPriceContext(prices);
    const enrichedPrompt = prompt + priceContext;

    const stream = await runPromptWithWebSearch(enrichedPrompt);

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
        "Cache-Control": "no-cache",
      },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Internal server error";
    console.error("Analyze API error:", message);
    return new Response(
      JSON.stringify({ error: message }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}
