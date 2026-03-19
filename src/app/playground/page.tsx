"use client";

import React, { useState, useCallback, useRef } from "react";
import { A2UIProvider, A2UISurface, useA2UI, ResolvedActionEvent, A2UIMessage } from "@/lib/a2ui";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CodeBlock } from "@/components/code-block";
import { Play, RotateCcw, FileCode2, CreditCard, FormInput } from "lucide-react";

const DEFAULT_MESSAGES = `{"version":"v0.9","createSurface":{"surfaceId":"playground","catalogId":"https://a2ui.org/specification/v0_9/basic_catalog.json"}}
{"version":"v0.9","updateDataModel":{"surfaceId":"playground","path":"/greeting","value":"Hello from A2UI!"}}
{"version":"v0.9","updateComponents":{"surfaceId":"playground","components":[{"id":"root","component":"Column","children":["title","subtitle","divider","form-section"],"gap":4},{"id":"title","component":"Text","text":{"path":"/greeting"},"variant":"h2"},{"id":"subtitle","component":"Text","text":"Edit the JSON on the left and click Run to see changes.","variant":"caption"},{"id":"divider","component":"Divider"},{"id":"form-section","component":"Row","children":["sample-input","sample-btn"],"gap":2,"align":"end"},{"id":"sample-input","component":"TextField","label":"Type something","placeholder":"Enter text...","value":{"path":"/input"}},{"id":"sample-btn","component":"Button","child":"btn-text","action":{"event":{"name":"greet","context":{"input":{"path":"/input"}}}}},{"id":"btn-text","component":"Text","text":"Submit"}]}}`;

const PRESETS = [
  {
    label: "Hello World",
    icon: FileCode2,
    messages: `{"version":"v0.9","createSurface":{"surfaceId":"playground","catalogId":"https://a2ui.org/specification/v0_9/basic_catalog.json"}}
{"version":"v0.9","updateComponents":{"surfaceId":"playground","components":[{"id":"hello","component":"Text","text":"Hello, A2UI!","variant":"h1"}]}}`,
  },
  {
    label: "Card",
    icon: CreditCard,
    messages: `{"version":"v0.9","createSurface":{"surfaceId":"playground","catalogId":"https://a2ui.org/specification/v0_9/basic_catalog.json"}}
{"version":"v0.9","updateComponents":{"surfaceId":"playground","components":[{"id":"card","component":"Card","child":"card-content","title":"A2UI Card","subtitle":"Rendered from declarative JSON"},{"id":"card-content","component":"Column","children":["card-text","card-btn"],"gap":3},{"id":"card-text","component":"Text","text":"Cards are container components that wrap child content with an optional title and subtitle. The child is referenced by ID."},{"id":"card-btn","component":"Button","child":"btn-label","variant":"outline"},{"id":"btn-label","component":"Text","text":"Learn More"}]}}`,
  },
  {
    label: "Form",
    icon: FormInput,
    messages: DEFAULT_MESSAGES,
  },
];

function PlaygroundRenderer({ messagesRef }: { messagesRef: React.RefObject<A2UIMessage[] | null> }) {
  const { surfaceIds, processMessages } = useA2UI();
  const [key, setKey] = useState(0);

  React.useEffect(() => {
    if (messagesRef.current && messagesRef.current.length > 0) {
      processMessages(messagesRef.current);
      messagesRef.current = null;
    }
  }, [key, processMessages, messagesRef]);

  React.useEffect(() => {
    const handler = () => setKey((k) => k + 1);
    window.addEventListener("playground-run", handler);
    return () => window.removeEventListener("playground-run", handler);
  }, []);

  return (
    <>
      {surfaceIds.length === 0 && (
        <div className="flex h-full items-center justify-center">
          <p className="text-sm text-muted-foreground">
            Click <strong>Run</strong> to render A2UI messages.
          </p>
        </div>
      )}
      {surfaceIds.map((id) => (
        <A2UISurface key={id} surfaceId={id} />
      ))}
    </>
  );
}

export default function PlaygroundPage() {
  const [jsonInput, setJsonInput] = useState(DEFAULT_MESSAGES);
  const [error, setError] = useState<string | null>(null);
  const [actionLog, setActionLog] = useState<ResolvedActionEvent[]>([]);
  const messagesRef = useRef<A2UIMessage[] | null>(null);
  const [providerKey, setProviderKey] = useState(0);

  const handleRun = useCallback(() => {
    setError(null);
    setActionLog([]);
    try {
      const lines = jsonInput.split("\n").filter((l) => l.trim());
      const messages: A2UIMessage[] = lines.map((line) => JSON.parse(line));
      messagesRef.current = messages;
      setProviderKey((k) => k + 1);
      setTimeout(() => window.dispatchEvent(new Event("playground-run")), 50);
    } catch (e) {
      setError(`Invalid JSON: ${(e as Error).message}`);
    }
  }, [jsonInput]);

  const handleAction = useCallback(async (event: ResolvedActionEvent) => {
    setActionLog((prev) => [...prev, event]);
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="max-w-2xl">
        <h1 className="font-serif text-4xl font-bold tracking-tight">Playground</h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Write A2UI JSONL messages and see them render live.
        </p>
      </div>

      <div className="mt-8 flex items-center gap-2">
        <span className="text-xs font-medium text-muted-foreground mr-1">Presets:</span>
        {PRESETS.map((preset) => (
          <Button
            key={preset.label}
            variant="outline"
            size="sm"
            onClick={() => setJsonInput(preset.messages)}
            className="gap-1.5"
          >
            <preset.icon size={14} />
            {preset.label}
          </Button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Editor Panel */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold">A2UI Messages</span>
              <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground uppercase">jsonl</span>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setJsonInput("");
                  setError(null);
                  setActionLog([]);
                }}
              >
                <RotateCcw size={14} />
              </Button>
              <Button size="sm" onClick={handleRun} className="gap-1.5">
                <Play size={14} />
                Run
              </Button>
            </div>
          </div>
          <Textarea
            className="mt-3 h-[520px] resize-none rounded-lg border-zinc-800 bg-zinc-950 font-mono text-[13px] leading-relaxed text-zinc-200 placeholder:text-zinc-600"
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            placeholder="Paste A2UI JSONL messages here..."
            spellCheck={false}
          />
          {error && (
            <p className="mt-2 text-sm text-destructive">{error}</p>
          )}
        </div>

        {/* Preview Panel */}
        <div className="flex flex-col">
          <span className="text-sm font-semibold">Preview</span>
          <div className="mt-3 min-h-[520px] rounded-xl border bg-card p-6 shadow-sm">
            <A2UIProvider key={providerKey} onAction={handleAction}>
              <PlaygroundRenderer messagesRef={messagesRef} />
            </A2UIProvider>
          </div>
        </div>
      </div>

      {/* Action Log */}
      {actionLog.length > 0 && (
        <div className="mt-8">
          <h3 className="text-sm font-semibold">Action Events</h3>
          <div className="mt-3">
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
