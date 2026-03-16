"use client";

import { useState } from "react";
import { usePromptChain } from "@/hooks/use-prompt-chain";
import { StepIndicator } from "@/components/step-indicator";
import { AnalysisOutputDisplay } from "@/components/analysis-output-display";
import type { ModuleConfig } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Play, ArrowRight, Save, RotateCcw, Loader2, FlaskConical } from "lucide-react";

interface PromptChainRunnerProps {
  config: ModuleConfig;
}

export function PromptChainRunner({ config }: PromptChainRunnerProps) {
  const {
    steps,
    currentStep,
    isRunning,
    runStep,
    advanceStep,
    reset,
    saveAnalysis,
    setCurrentStep,
  } = usePromptChain({ module: config.id, totalSteps: config.stepCount });

  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [saveTitle, setSaveTitle] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [demoMode, setDemoMode] = useState(false);

  const currentStepConfig = config.steps[currentStep - 1];
  const currentStepData = steps[currentStep - 1];
  const isLastStep = currentStep === config.stepCount;
  const allComplete = steps.every((s) => s.status === "complete");

  const handleRun = async () => {
    if (demoMode) {
      await runStep(currentStep, "__demo__");
      return;
    }

    let input = "";

    if (currentStep === 1) {
      const fields = currentStepConfig.inputFields;
      if (config.id === "second-order") {
        input = `${inputs.event || ""}|||${inputs.obvious_trades || ""}`;
      } else {
        input = fields.map((f) => inputs[f.name] || "").join(" ");
      }
    } else if (config.id === "polymarket-edge" && currentStep === 2) {
      input = inputs.thesis || "";
    }

    await runStep(currentStep, input);
  };

  const handleSave = async () => {
    if (!saveTitle.trim()) return;
    setIsSaving(true);
    try {
      await saveAnalysis(saveTitle, inputs);
      setSaved(true);
    } catch {
      // silently fail for MVP
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    reset();
    setInputs({});
    setSaveTitle("");
    setSaved(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <StepIndicator
          steps={steps}
          currentStep={currentStep}
          onStepClick={setCurrentStep}
          stepTitles={config.steps.map((s) => s.title)}
        />
        <button
          onClick={() => setDemoMode(!demoMode)}
          className={cn(
            "flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors shrink-0",
            demoMode
              ? "bg-yellow-500/20 text-yellow-400"
              : "text-muted-foreground hover:text-foreground hover:bg-accent",
          )}
        >
          <FlaskConical className="w-3 h-3" />
          {demoMode ? "Demo ON" : "Demo"}
        </button>
      </div>

      {/* Current step info */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-semibold">
              Step {currentStep}: {currentStepConfig.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-0.5">
              {currentStepConfig.description}
            </p>
          </div>
          <span className="text-xs text-muted-foreground bg-accent px-2 py-1 rounded">
            ~{currentStepConfig.estimatedTime}
          </span>
        </div>

        {/* Input fields (only for steps that have them) */}
        {currentStepConfig.inputFields.length > 0 &&
          currentStepData.status !== "complete" && (
            <div className="space-y-3 mt-4">
              {currentStepConfig.inputFields.map((field) => (
                <div key={field.name}>
                  <label className="block text-sm font-medium mb-1.5">
                    {field.label}
                    {field.required && (
                      <span className="text-red-400 ml-0.5">*</span>
                    )}
                  </label>
                  {field.type === "textarea" ? (
                    <textarea
                      value={inputs[field.name] || ""}
                      onChange={(e) =>
                        setInputs((prev) => ({
                          ...prev,
                          [field.name]: e.target.value,
                        }))
                      }
                      placeholder={field.placeholder}
                      rows={3}
                      className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500/50 resize-none"
                    />
                  ) : (
                    <input
                      type="text"
                      value={inputs[field.name] || ""}
                      onChange={(e) =>
                        setInputs((prev) => ({
                          ...prev,
                          [field.name]: e.target.value,
                        }))
                      }
                      placeholder={field.placeholder}
                      className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500/50"
                    />
                  )}
                </div>
              ))}
            </div>
          )}

        {/* Action buttons */}
        <div className="flex items-center gap-2 mt-4">
          {currentStepData.status !== "complete" && (
            <button
              onClick={handleRun}
              disabled={isRunning}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                isRunning
                  ? "bg-yellow-500/20 text-yellow-400 cursor-not-allowed"
                  : "bg-emerald-500 text-black hover:bg-emerald-400",
              )}
            >
              {isRunning ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Running...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" /> Run Step {currentStep}
                </>
              )}
            </button>
          )}

          {currentStepData.status === "complete" && !isLastStep && (
            <button
              onClick={advanceStep}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-emerald-500 text-black hover:bg-emerald-400 transition-colors"
            >
              Next Step <ArrowRight className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* Output display */}
      {currentStepData.output && (
        <AnalysisOutputDisplay
          content={currentStepData.output}
          isStreaming={currentStepData.status === "running"}
        />
      )}

      {/* Save section (after all steps complete) */}
      {allComplete && !saved && (
        <div className="bg-card border border-emerald-500/20 rounded-xl p-5">
          <h3 className="font-semibold mb-3">Save Analysis</h3>
          <div className="flex gap-2">
            <input
              type="text"
              value={saveTitle}
              onChange={(e) => setSaveTitle(e.target.value)}
              placeholder="Give this analysis a title..."
              className="flex-1 bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500/50"
            />
            <button
              onClick={handleSave}
              disabled={isSaving || !saveTitle.trim()}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-emerald-500 text-black hover:bg-emerald-400 disabled:opacity-50 transition-colors"
            >
              {isSaving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              Save
            </button>
          </div>
        </div>
      )}

      {saved && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 text-center text-sm text-emerald-400">
          Analysis saved successfully!
        </div>
      )}

      {/* Previous steps outputs */}
      {steps
        .filter((s) => s.step !== currentStep && s.output)
        .map((s) => (
          <details key={s.step} className="group">
            <summary className="cursor-pointer text-sm text-muted-foreground hover:text-foreground transition-colors">
              Step {s.step} output (click to expand)
            </summary>
            <div className="mt-2">
              <AnalysisOutputDisplay content={s.output} />
            </div>
          </details>
        ))}
    </div>
  );
}
