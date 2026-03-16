"use client";

import { cn } from "@/lib/utils";
import type { PromptChainStep } from "@/lib/types";

interface StepIndicatorProps {
  steps: PromptChainStep[];
  currentStep: number;
  onStepClick: (step: number) => void;
  stepTitles: string[];
}

export function StepIndicator({
  steps,
  currentStep,
  onStepClick,
  stepTitles,
}: StepIndicatorProps) {
  return (
    <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
      {steps.map((step, i) => {
        const isActive = step.step === currentStep;
        const isComplete = step.status === "complete";
        const isRunning = step.status === "running";
        const isError = step.status === "error";
        const isClickable = step.step <= currentStep || isComplete;

        return (
          <button
            key={step.step}
            onClick={() => isClickable && onStepClick(step.step)}
            disabled={!isClickable}
            className={cn(
              "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap",
              isActive && "bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-500/30",
              isComplete && !isActive && "bg-emerald-500/10 text-emerald-500/70",
              isRunning && "bg-yellow-500/20 text-yellow-400 animate-pulse",
              isError && "bg-red-500/20 text-red-400",
              !isActive && !isComplete && !isRunning && !isError && "text-muted-foreground opacity-50",
              isClickable && "cursor-pointer hover:bg-accent",
              !isClickable && "cursor-not-allowed",
            )}
          >
            <span
              className={cn(
                "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border",
                isActive && "border-emerald-500 bg-emerald-500/20",
                isComplete && "border-emerald-500 bg-emerald-500 text-black",
                isRunning && "border-yellow-500 bg-yellow-500/20",
                isError && "border-red-500 bg-red-500/20",
                !isActive && !isComplete && !isRunning && !isError && "border-muted-foreground/30",
              )}
            >
              {isComplete ? "\u2713" : step.step}
            </span>
            <span className="hidden sm:inline">{stepTitles[i] || `Step ${step.step}`}</span>
          </button>
        );
      })}
    </div>
  );
}
