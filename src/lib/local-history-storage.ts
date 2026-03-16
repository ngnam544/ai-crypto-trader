import type { Analysis } from "@/lib/types";

const STORAGE_KEY = "crypto-trader-analyses";

export function getLocalAnalyses(): Analysis[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveLocalAnalysis(analysis: Omit<Analysis, "id" | "created_at">): Analysis {
  const saved: Analysis = {
    ...analysis,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
  };

  const existing = getLocalAnalyses();
  existing.unshift(saved);
  // Keep max 50
  const trimmed = existing.slice(0, 50);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  return saved;
}

export function deleteLocalAnalysis(id: string): void {
  const existing = getLocalAnalyses();
  const filtered = existing.filter((a) => a.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}
