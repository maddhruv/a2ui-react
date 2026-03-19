import { CodeBlock } from "@/components/code-block";

export default function ActionsDocsPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="font-serif text-4xl font-bold tracking-tight">Action System</h1>
      <p className="mt-3 text-lg text-muted-foreground">
        How A2UI handles client-to-agent communication through events and context resolution.
      </p>

      <section className="mt-12">
        <h2 className="font-serif text-2xl font-bold">Action Definition</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Actions are defined on interactive components (typically Buttons) and fire when the user
          interacts with them. Each action has an <code className="rounded bg-muted px-1.5 py-0.5 text-sm">event</code> with a <code className="rounded bg-muted px-1.5 py-0.5 text-sm">name</code> and
          optional <code className="rounded bg-muted px-1.5 py-0.5 text-sm">context</code>.
        </p>
        <div className="mt-4">
          <CodeBlock
            code={`{
  "id": "submit-btn",
  "component": "Button",
  "child": "btn-text",
  "action": {
    "event": {
      "name": "submit_form",
      "context": {
        "name": {"path": "/form/name"},
        "email": {"path": "/form/email"},
        "staticValue": "hello"
      }
    }
  }
}`}
            language="json"
            title="Action Definition"
            showLineNumbers
          />
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-serif text-2xl font-bold">Context Resolution</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          When an action fires, the renderer resolves all context values. Values with{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 text-sm">{`{path: "..."}`}</code> are resolved from the data model using JSON Pointer.
          Static values pass through unchanged.
        </p>
        <div className="mt-4">
          <CodeBlock
            code={`// Data model state:
{"form": {"name": "Alice", "email": "alice@example.com"}}

// Context definition (paths):
{"name": {"path": "/form/name"}, "email": {"path": "/form/email"}}

// Resolved event sent to agent:
{
  "name": "submit_form",
  "surfaceId": "main",
  "context": {
    "name": "Alice",
    "email": "alice@example.com"
  }
}`}
            language="json"
            title="Context Resolution"
            showLineNumbers
          />
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-serif text-2xl font-bold">Handling Actions</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          The <code className="rounded bg-muted px-1.5 py-0.5 text-sm">onAction</code> callback on <code className="rounded bg-muted px-1.5 py-0.5 text-sm">A2UIProvider</code> receives resolved action
          events. If your handler returns a <code className="rounded bg-muted px-1.5 py-0.5 text-sm">Response</code>, the renderer processes
          it as an A2UI JSONL stream.
        </p>
        <div className="mt-4">
          <CodeBlock
            code={`<A2UIProvider
  onAction={async (event) => {
    console.log("Action:", event.name, event.context);

    // Send to agent and get response stream
    const response = await fetch("/api/agent/form", {
      method: "POST",
      body: JSON.stringify(event),
    });

    // Returning Response tells renderer to process
    // the body as A2UI JSONL messages
    return response;
  }}
>
  <A2UISurface surfaceId="main" />
</A2UIProvider>`}
            language="tsx"
            title="Action Handler"
            showLineNumbers
          />
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-serif text-2xl font-bold">Action Flow</h2>
        <div className="mt-6 space-y-4">
          {[
            "User clicks a Button with an action definition",
            "Renderer resolves all context paths from the data model",
            "Resolved event dispatched to onAction callback",
            "App sends event to agent, agent responds with new A2UI messages",
            "If onAction returns a Response, renderer processes it as JSONL stream",
          ].map((step, i) => (
            <div key={i} className="flex items-start gap-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {i + 1}
              </span>
              <p className="pt-0.5 text-muted-foreground">{step}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
