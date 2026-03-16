export interface ModuleConfig {
  id: string;
  name: string;
  description: string;
  icon: string;
  stepCount: number;
  steps: StepConfig[];
  color: string;
}

export interface StepConfig {
  stepNumber: number;
  title: string;
  description: string;
  inputFields: InputField[];
  estimatedTime: string;
}

export interface InputField {
  name: string;
  label: string;
  placeholder: string;
  type: "text" | "textarea";
  required: boolean;
}

export interface PromptChainStep {
  step: number;
  title: string;
  prompt: string;
  output: string;
  status: "pending" | "running" | "complete" | "error";
}

export interface Analysis {
  id: string;
  module: string;
  title: string;
  input: Record<string, string>;
  steps: PromptChainStep[];
  created_at: string;
}

export interface AnalyzeRequest {
  module: string;
  step: number;
  input: string;
  previousContext: string;
}

export const MODULE_CONFIGS: Record<string, ModuleConfig> = {
  "crisis-hedge": {
    id: "crisis-hedge",
    name: "Crisis Hedge Builder",
    description: "Turn a geopolitical headline into a hedged portfolio in 30 min. Every scenario nets positive.",
    icon: "Shield",
    stepCount: 4,
    color: "emerald",
    steps: [
      {
        stepNumber: 1,
        title: "Situation Scan",
        description: "Gather facts and data points about the crisis event",
        estimatedTime: "5 min",
        inputFields: [
          { name: "event", label: "Crisis Event", placeholder: "e.g., The US and Israel launched strikes on Iran on March 1. Iran has closed the Strait of Hormuz.", type: "textarea", required: true },
        ],
      },
      {
        stepNumber: 2,
        title: "Asset Map",
        description: "Map every tradeable asset affected by this crisis",
        estimatedTime: "5 min",
        inputFields: [],
      },
      {
        stepNumber: 3,
        title: "Scenario Matrix",
        description: "Build hedged portfolio where every scenario nets positive",
        estimatedTime: "10 min",
        inputFields: [],
      },
      {
        stepNumber: 4,
        title: "Sizing + Rules",
        description: "Get allocation percentages, exit triggers, and review schedule",
        estimatedTime: "5 min",
        inputFields: [],
      },
    ],
  },
  "onchain-scanner": {
    id: "onchain-scanner",
    name: "On-Chain Flow Scanner",
    description: "Track what smart money is actually doing, not what they're tweeting. Wallet flows → trade signals.",
    icon: "Search",
    stepCount: 2,
    color: "blue",
    steps: [
      {
        stepNumber: 1,
        title: "Wallet Flow Scan",
        description: "Check smart money wallets, exchange flows, and on-chain events",
        estimatedTime: "10 min",
        inputFields: [
          { name: "token", label: "Token / Asset", placeholder: "e.g., BTC, ETH, SOL, HYPE", type: "text", required: true },
        ],
      },
      {
        stepNumber: 2,
        title: "Signal Extraction",
        description: "Synthesize on-chain data into a clear directional take",
        estimatedTime: "5 min",
        inputFields: [],
      },
    ],
  },
  "polymarket-edge": {
    id: "polymarket-edge",
    name: "Polymarket Edge Finder",
    description: "Use prediction market odds to validate trades and find mispriced asymmetry.",
    icon: "TrendingUp",
    stepCount: 2,
    color: "purple",
    steps: [
      {
        stepNumber: 1,
        title: "Odds Scan",
        description: "Scan Polymarket for active prediction markets related to your event",
        estimatedTime: "5 min",
        inputFields: [
          { name: "event", label: "Event / Topic", placeholder: "e.g., Iran war, oil prices, Fed rate decision", type: "text", required: true },
        ],
      },
      {
        stepNumber: 2,
        title: "Thesis Validation",
        description: "Validate your trade thesis against crowd-sourced odds",
        estimatedTime: "5 min",
        inputFields: [
          { name: "thesis", label: "Your Trade Thesis", placeholder: "e.g., Oil goes to $120 because Hormuz stays closed", type: "textarea", required: true },
        ],
      },
    ],
  },
  "second-order": {
    id: "second-order",
    name: "Second-Order Mapper",
    description: "Surface the non-obvious plays that CT misses for 48 hours. Find alpha in causal chains.",
    icon: "GitBranch",
    stepCount: 2,
    color: "orange",
    steps: [
      {
        stepNumber: 1,
        title: "Second-Order Map",
        description: "Map second, third, and fourth order effects beyond the obvious trades",
        estimatedTime: "10 min",
        inputFields: [
          { name: "event", label: "Event / Situation", placeholder: "e.g., The Strait of Hormuz is closed. Oil is at $98.", type: "textarea", required: true },
          { name: "obvious_trades", label: "Obvious Trades (already priced in)", placeholder: "e.g., Everyone is already long oil and gold", type: "text", required: true },
        ],
      },
      {
        stepNumber: 2,
        title: "Filter & Rank",
        description: "Rank top plays by timing, causal strength, and liquidity",
        estimatedTime: "5 min",
        inputFields: [],
      },
    ],
  },
  "sentiment": {
    id: "sentiment",
    name: "Sentiment Monitor",
    description: "Daily briefing that tells you what matters before you open Twitter. Replace your morning scroll.",
    icon: "Activity",
    stepCount: 1,
    color: "cyan",
    steps: [
      {
        stepNumber: 1,
        title: "Morning Brief",
        description: "Generate a comprehensive daily market briefing",
        estimatedTime: "5 min",
        inputFields: [
          { name: "focus", label: "Focus Areas (optional)", placeholder: "e.g., Iran war, BTC accumulation, oil positions", type: "text", required: false },
        ],
      },
    ],
  },
};
