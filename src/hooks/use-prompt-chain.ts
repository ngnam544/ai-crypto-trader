"use client";

import { useState, useCallback } from "react";
import type { PromptChainStep } from "@/lib/types";
import { saveLocalAnalysis } from "@/lib/local-history-storage";

interface UsePromptChainOptions {
  module: string;
  totalSteps: number;
}

export function usePromptChain({ module, totalSteps }: UsePromptChainOptions) {
  const [steps, setSteps] = useState<PromptChainStep[]>(
    Array.from({ length: totalSteps }, (_, i) => ({
      step: i + 1,
      title: `Step ${i + 1}`,
      prompt: "",
      output: "",
      status: "pending" as const,
    })),
  );
  const [currentStep, setCurrentStep] = useState(1);
  const [isRunning, setIsRunning] = useState(false);

  const runStep = useCallback(
    async (stepNumber: number, input: string) => {
      setIsRunning(true);

      // Build previous context from completed steps
      const previousContext = steps
        .filter((s) => s.step < stepNumber && s.output)
        .map((s) => s.output)
        .join("\n\n---\n\n");

      // Mark step as running
      setSteps((prev) =>
        prev.map((s) =>
          s.step === stepNumber ? { ...s, status: "running", output: "" } : s,
        ),
      );

      try {
        const response = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            module,
            step: stepNumber,
            input,
            previousContext,
          }),
        });

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          throw new Error(errData.error || `HTTP ${response.status}`);
        }

        const reader = response.body?.getReader();
        if (!reader) throw new Error("No response stream");

        const decoder = new TextDecoder();
        let fullOutput = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          fullOutput += chunk;

          setSteps((prev) =>
            prev.map((s) =>
              s.step === stepNumber
                ? { ...s, output: fullOutput, status: "running" }
                : s,
            ),
          );
        }

        // Mark complete
        setSteps((prev) =>
          prev.map((s) =>
            s.step === stepNumber
              ? { ...s, output: fullOutput, status: "complete" }
              : s,
          ),
        );

        setIsRunning(false);
        return fullOutput;
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Unknown error";
        setSteps((prev) =>
          prev.map((s) =>
            s.step === stepNumber
              ? { ...s, output: `Error: ${message}`, status: "error" }
              : s,
          ),
        );
        setIsRunning(false);
        throw error;
      }
    },
    [module, steps],
  );

  const advanceStep = useCallback(() => {
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
    }
  }, [currentStep, totalSteps]);

  const reset = useCallback(() => {
    setSteps(
      Array.from({ length: totalSteps }, (_, i) => ({
        step: i + 1,
        title: `Step ${i + 1}`,
        prompt: "",
        output: "",
        status: "pending" as const,
      })),
    );
    setCurrentStep(1);
    setIsRunning(false);
  }, [totalSteps]);

  const saveAnalysis = useCallback(
    async (title: string, input: Record<string, string>) => {
      const stepsData = steps.map((s) => ({
        step: s.step,
        prompt: s.prompt,
        output: s.output,
      }));

      // Always save locally first
      const localResult = saveLocalAnalysis({
        module,
        title,
        input,
        steps: stepsData as PromptChainStep[],
      });

      // Also try Supabase (fire-and-forget)
      fetch("/api/history", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ module, title, input, steps: stepsData }),
      }).catch(() => {});

      return localResult;
    },
    [module, steps],
  );

  return {
    steps,
    currentStep,
    isRunning,
    runStep,
    advanceStep,
    reset,
    saveAnalysis,
    setCurrentStep,
  };
}
