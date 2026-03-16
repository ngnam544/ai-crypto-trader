"use client";

import { PromptChainRunner } from "@/components/prompt-chain-runner";
import { MODULE_CONFIGS } from "@/lib/types";
import { Search } from "lucide-react";

export default function OnchainScannerPage() {
  const config = MODULE_CONFIGS["onchain-scanner"];

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
          <Search className="w-5 h-5 text-blue-400" />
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
