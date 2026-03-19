"use client";

import React, { useCallback, useEffect, useState } from "react";
import { A2UIProvider, A2UISurface, useA2UI, ResolvedActionEvent } from "@/lib/a2ui";
import { CodeBlock } from "@/components/code-block";
import { ChevronDown, ChevronUp, RotateCcw } from "lucide-react";

interface ExampleViewerProps {
  endpoint: string;
  title: string;
  description: string;
  jsonPreview?: string;
}

function ExampleRenderer({ endpoint }: { endpoint: string }) {
  const { surfaceIds, connect } = useA2UI();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    connect(endpoint).finally(() => setLoading(false));
  }, [connect, endpoint]);

  return (
    <div>
      {loading && surfaceIds.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/40 [animation-delay:-0.3s]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/40 [animation-delay:-0.15s]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/40" />
          </div>
          <span className="text-xs text-muted-foreground">Streaming from agent...</span>
        </div>
      )}
      {surfaceIds.map((id) => (
        <A2UISurface key={id} surfaceId={id} />
      ))}
    </div>
  );
}

export function ExampleViewer({ endpoint, title, description, jsonPreview }: ExampleViewerProps) {
  const [actionLog, setActionLog] = useState<ResolvedActionEvent[]>([]);
  const [showSource, setShowSource] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const handleAction = useCallback(
    async (event: ResolvedActionEvent) => {
      setActionLog((prev) => [...prev, event]);
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(event),
      });
      return response;
    },
    [endpoint]
  );

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight">{title}</h1>
      <p className="mt-3 leading-relaxed text-muted-foreground">{description}</p>

      <div className="mt-8 rounded-2xl bg-[radial-gradient(circle_at_1px_1px,_rgb(0_0_0_/_0.04)_1px,_transparent_0)] bg-[length:24px_24px] bg-muted/40 p-6 ring-1 ring-foreground/[0.06]">
        <div className="mb-3 flex justify-end">
          <button
            onClick={() => { setReloadKey((k) => k + 1); setActionLog([]); }}
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground transition-all hover:bg-accent hover:text-foreground"
          >
            <RotateCcw size={12} />
            Reload
          </button>
        </div>
        <A2UIProvider key={reloadKey} onAction={handleAction}>
          <ExampleRenderer endpoint={endpoint} />
        </A2UIProvider>
      </div>

      {jsonPreview && (
        <div className="mt-8">
          <button
            onClick={() => setShowSource(!showSource)}
            className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium text-muted-foreground transition-all hover:bg-accent hover:text-foreground"
          >
            {showSource ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            {showSource ? "Hide" : "Show"} A2UI Messages
          </button>
          {showSource && (
            <div className="mt-3">
              <CodeBlock code={jsonPreview} language="jsonl" title="Agent JSONL Output" showLineNumbers />
            </div>
          )}
        </div>
      )}

      {actionLog.length > 0 && (
        <div className="mt-8">
          <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Action Log ({actionLog.length})
          </h3>
          <div className="mt-3 rounded-2xl border border-border/50 bg-card p-4 shadow-sm">
            <CodeBlock
              code={actionLog.map((e) => JSON.stringify(e, null, 2)).join("\n\n")}
              language="json"
              title="Dispatched Events"
            />
          </div>
        </div>
      )}
    </div>
  );
}
