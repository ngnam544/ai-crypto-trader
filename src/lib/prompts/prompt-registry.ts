import { CRISIS_HEDGE_PROMPTS } from "./crisis-hedge-prompt-chain";
import { ONCHAIN_SCANNER_PROMPTS } from "./onchain-scanner-prompt-chain";
import { POLYMARKET_EDGE_PROMPTS } from "./polymarket-edge-prompt-chain";
import { SECOND_ORDER_PROMPTS } from "./second-order-prompt-chain";
import { SENTIMENT_PROMPTS } from "./sentiment-monitor-prompt";

type PromptFn = (...args: string[]) => string;

const PROMPT_REGISTRY: Record<string, PromptFn[]> = {
  "crisis-hedge": CRISIS_HEDGE_PROMPTS,
  "onchain-scanner": ONCHAIN_SCANNER_PROMPTS,
  "polymarket-edge": POLYMARKET_EDGE_PROMPTS,
  "second-order": SECOND_ORDER_PROMPTS,
  "sentiment": SENTIMENT_PROMPTS,
};

export function getPrompt(
  module: string,
  step: number,
  input: string,
  previousContext: string,
): string {
  const prompts = PROMPT_REGISTRY[module];
  if (!prompts || !prompts[step - 1]) {
    throw new Error(`No prompt found for module "${module}" step ${step}`);
  }

  const promptFn = prompts[step - 1];

  // Step 1 prompts take user input directly
  if (step === 1) {
    // Some modules have 2 input fields for step 1
    if (module === "second-order") {
      // Input format: "event|||obvious_trades"
      const parts = input.split("|||");
      return promptFn(parts[0] || "", parts[1] || "");
    }
    return promptFn(input);
  }

  // Polymarket step 2 takes thesis + previous context
  if (module === "polymarket-edge" && step === 2) {
    return promptFn(input, previousContext);
  }

  // All other step 2+ prompts take previous context
  return promptFn(previousContext);
}
