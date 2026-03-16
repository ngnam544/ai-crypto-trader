"use client";

import { useEffect, useState } from "react";
import { Clock, Shield, Search, TrendingUp, GitBranch, Activity } from "lucide-react";
import type { Analysis } from "@/lib/types";
import { AnalysisOutputDisplay } from "@/components/analysis-output-display";
import { getLocalAnalyses } from "@/lib/local-history-storage";
import { cn } from "@/lib/utils";

const moduleIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "crisis-hedge": Shield,
  "onchain-scanner": Search,
  "polymarket-edge": TrendingUp,
  "second-order": GitBranch,
  "sentiment": Activity,
};

const moduleColors: Record<string, string> = {
  "crisis-hedge": "text-emerald-400",
  "onchain-scanner": "text-blue-400",
  "polymarket-edge": "text-purple-400",
  "second-order": "text-orange-400",
  "sentiment": "text-cyan-400",
};

export default function HistoryPage() {
  const [analyses, setAnalyses] = useState<Analysis[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load from localStorage (always available)
    const local = getLocalAnalyses();

    // Also try Supabase, merge results
    fetch("/api/history")
      .then((res) => res.json())
      .then((remote) => {
        if (Array.isArray(remote) && remote.length > 0) {
          const localIds = new Set(local.map((a) => a.id));
          const merged = [...local, ...remote.filter((r: Analysis) => !localIds.has(r.id))];
          merged.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
          setAnalyses(merged);
        } else {
          setAnalyses(local);
        }
      })
      .catch(() => setAnalyses(local))
      .finally(() => setLoading(false));
  }, []);

  const selected = analyses.find((a) => a.id === selectedId);

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
          <Clock className="w-5 h-5 text-muted-foreground" />
        </div>
        <div>
          <h1 className="text-xl font-bold">Analysis History</h1>
          <p className="text-sm text-muted-foreground">Past analyses and saved results</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center text-muted-foreground py-12">Loading...</div>
      ) : analyses.length === 0 ? (
        <div className="bg-card border border-border rounded-xl p-8 text-center">
          <Clock className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
          <h3 className="font-medium mb-1">No analyses yet</h3>
          <p className="text-sm text-muted-foreground">
            Run a module and save the results to see them here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {analyses.map((analysis) => {
            const Icon = moduleIcons[analysis.module] || Clock;
            const color = moduleColors[analysis.module] || "text-muted-foreground";
            const isOpen = selectedId === analysis.id;

            return (
              <div key={analysis.id} className="bg-card border border-border rounded-xl overflow-hidden">
                <button
                  onClick={() => setSelectedId(isOpen ? null : analysis.id)}
                  className="w-full flex items-center gap-3 p-4 text-left hover:bg-accent/50 transition-colors"
                >
                  <Icon className={cn("w-4 h-4 shrink-0", color)} />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm truncate">{analysis.title}</div>
                    <div className="text-xs text-muted-foreground">
                      {analysis.module.replace("-", " ")} &middot;{" "}
                      {new Date(analysis.created_at).toLocaleDateString()}
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {isOpen ? "Close" : "View"}
                  </span>
                </button>

                {isOpen && selected && (
                  <div className="border-t border-border p-4 space-y-4">
                    {selected.steps.map((step: { step: number; output: string }) => (
                      <div key={step.step}>
                        <div className="text-xs text-muted-foreground mb-2">
                          Step {step.step}
                        </div>
                        <AnalysisOutputDisplay content={step.output} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
