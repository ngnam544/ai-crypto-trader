"use client";

import { PromptChainRunner } from "@/components/prompt-chain-runner";
import { MODULE_CONFIGS } from "@/lib/types";
import { Activity } from "lucide-react";

export default function SentimentPage() {
  const config = MODULE_CONFIGS["sentiment"];

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center">
          <Activity className="w-5 h-5 text-cyan-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold">{config.name}</h1>
          <p className="text-sm text-muted-foreground">{config.description}</p>
        </div>
      </div>

      <PromptChainRunner config={config} />
    </div>
  );
}
