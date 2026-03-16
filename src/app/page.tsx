import { ModuleCard } from "@/components/module-card";
import { MODULE_CONFIGS } from "@/lib/types";

export default function DashboardPage() {
  const modules = Object.values(MODULE_CONFIGS);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1">AI Crypto Trading System</h1>
        <p className="text-muted-foreground">
          5 modules, 11 prompts. Turn geopolitical events into hedged crypto portfolios.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {modules.map((mod) => (
          <ModuleCard
            key={mod.id}
            id={mod.id}
            name={mod.name}
            description={mod.description}
            icon={mod.icon}
            stepCount={mod.stepCount}
            color={mod.color}
          />
        ))}
      </div>

      <div className="bg-card border border-border rounded-xl p-5">
        <h2 className="font-semibold mb-3">How It Works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="space-y-1">
            <div className="text-emerald-400 font-medium">1. Pick a module</div>
            <p className="text-muted-foreground">
              Each module solves a different trading problem. Start with Crisis Hedge for macro events.
            </p>
          </div>
          <div className="space-y-1">
            <div className="text-emerald-400 font-medium">2. Run the prompt chain</div>
            <p className="text-muted-foreground">
              AI searches the web for real-time data and builds structured analysis step by step.
            </p>
          </div>
          <div className="space-y-1">
            <div className="text-emerald-400 font-medium">3. Execute</div>
            <p className="text-muted-foreground">
              Get executable trade setups with sizing, exit triggers, and review schedules.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
