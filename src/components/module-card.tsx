"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { Shield, Search, TrendingUp, GitBranch, Activity, ArrowRight } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Shield,
  Search,
  TrendingUp,
  GitBranch,
  Activity,
};

const colorMap: Record<string, string> = {
  emerald: "border-emerald-500/20 hover:border-emerald-500/40",
  blue: "border-blue-500/20 hover:border-blue-500/40",
  purple: "border-purple-500/20 hover:border-purple-500/40",
  orange: "border-orange-500/20 hover:border-orange-500/40",
  cyan: "border-cyan-500/20 hover:border-cyan-500/40",
};

const iconColorMap: Record<string, string> = {
  emerald: "text-emerald-400 bg-emerald-500/10",
  blue: "text-blue-400 bg-blue-500/10",
  purple: "text-purple-400 bg-purple-500/10",
  orange: "text-orange-400 bg-orange-500/10",
  cyan: "text-cyan-400 bg-cyan-500/10",
};

interface ModuleCardProps {
  id: string;
  name: string;
  description: string;
  icon: string;
  stepCount: number;
  color: string;
}

export function ModuleCard({ id, name, description, icon, stepCount, color }: ModuleCardProps) {
  const Icon = iconMap[icon] || Shield;

  return (
    <Link
      href={`/module/${id}`}
      className={cn(
        "group block bg-card border rounded-xl p-5 transition-all hover:shadow-lg hover:shadow-black/20",
        colorMap[color] || colorMap.emerald,
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", iconColorMap[color])}>
          <Icon className="w-5 h-5" />
        </div>
        <span className="text-xs text-muted-foreground px-2 py-0.5 rounded-full bg-accent">
          {stepCount} {stepCount === 1 ? "step" : "steps"}
        </span>
      </div>
      <h3 className="font-semibold mb-1.5">{name}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed mb-3">{description}</p>
      <div className="flex items-center text-sm text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity">
        Run module <ArrowRight className="w-3.5 h-3.5 ml-1" />
      </div>
    </Link>
  );
}
