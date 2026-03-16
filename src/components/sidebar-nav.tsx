"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Shield, Search, TrendingUp, GitBranch, Activity, Home, Clock } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Shield,
  Search,
  TrendingUp,
  GitBranch,
  Activity,
};

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/module/crisis-hedge", label: "Crisis Hedge", icon: Shield, color: "text-emerald-400" },
  { href: "/module/onchain-scanner", label: "On-Chain Scanner", icon: Search, color: "text-blue-400" },
  { href: "/module/polymarket-edge", label: "Polymarket Edge", icon: TrendingUp, color: "text-purple-400" },
  { href: "/module/second-order", label: "Second-Order", icon: GitBranch, color: "text-orange-400" },
  { href: "/module/sentiment", label: "Sentiment", icon: Activity, color: "text-cyan-400" },
  { href: "/history", label: "History", icon: Clock },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-56 bg-card border-r border-border flex flex-col z-40">
      <div className="p-4 border-b border-border">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
            <span className="text-emerald-400 font-bold text-sm">AI</span>
          </div>
          <div>
            <h1 className="font-bold text-sm">CryptoTrader</h1>
            <p className="text-[10px] text-muted-foreground">AI Trading System</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors",
                isActive
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent/50",
              )}
            >
              <Icon className={cn("w-4 h-4", item.color)} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-border">
        <p className="text-[10px] text-muted-foreground text-center">
          Based on Axel Bitblaze&apos;s system
        </p>
      </div>
    </aside>
  );
}

export { iconMap };
