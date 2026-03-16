"use client";

import ReactMarkdown from "react-markdown";

interface AnalysisOutputDisplayProps {
  content: string;
  isStreaming?: boolean;
}

export function AnalysisOutputDisplay({ content, isStreaming }: AnalysisOutputDisplayProps) {
  if (!content) return null;

  return (
    <div className="relative">
      {isStreaming && (
        <div className="absolute top-2 right-2 flex items-center gap-1.5 text-xs text-yellow-400">
          <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
          Streaming...
        </div>
      )}
      <div className="bg-card border border-border rounded-lg p-4 prose-output text-sm leading-relaxed">
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    </div>
  );
}
