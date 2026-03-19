import { CodeBlock } from "@/components/code-block";

export default function ConceptsPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="font-serif text-4xl font-bold tracking-tight">Core Concepts</h1>

      <section className="mt-12">
        <h2 className="font-serif text-2xl font-bold">Surfaces</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          A <strong className="text-foreground">surface</strong> is a UI container identified by a unique <code className="rounded bg-muted px-1.5 py-0.5 text-sm">surfaceId</code>.
          Each surface is bound to a catalog and maintains its own component state and data model.
          Multiple surfaces can coexist independently.
        </p>
        <div className="mt-4">
          <CodeBlock
            code={`{"version": "v0.9", "createSurface": {
  "surfaceId": "main",
  "catalogId": "https://a2ui.org/specification/v0_9/basic_catalog.json"
}}`}
            language="json"
            title="createSurface"
          />
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-serif text-2xl font-bold">Component Model (Adjacency List)</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          A2UI uses a <strong className="text-foreground">flat adjacency list</strong> instead of nested trees.
          Each component has an <code className="rounded bg-muted px-1.5 py-0.5 text-sm">id</code> and references its children by their IDs.
          This design is optimized for LLM generation - models can emit components incrementally
          without tracking nesting depth.
        </p>
        <div className="mt-4">
          <CodeBlock
            code={`// Flat list - not nested!
[
  {"id": "root", "component": "Column", "children": ["title", "btn"]},
  {"id": "title", "component": "Text", "text": "Hello"},
  {"id": "btn", "component": "Button", "child": "btn-text"},
  {"id": "btn-text", "component": "Text", "text": "Click me"}
]`}
            language="json"
            title="Adjacency List"
            showLineNumbers
          />
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          The renderer derives the tree at render time by following ID references.
          <strong className="text-foreground"> Root components</strong> are those not referenced as children by any other component.
        </p>
      </section>

      <section className="mt-16">
        <h2 className="font-serif text-2xl font-bold">Data Model &amp; Binding</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Each surface has a <strong className="text-foreground">data model</strong> - a JSON object managed via{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 text-sm">updateDataModel</code> messages. Components bind to data using{" "}
          <strong className="text-foreground">JSON Pointer</strong> paths (RFC 6901).
        </p>
        <div className="mt-4">
          <CodeBlock
            code={`// Set data
{"version": "v0.9", "updateDataModel": {
  "surfaceId": "main",
  "path": "/user",
  "value": {"name": "Alice", "email": "alice@example.com"}
}}

// Bind component to data (one-way)
{"id": "greeting", "component": "Text", "text": {"path": "/user/name"}}

// Two-way binding for inputs
{"id": "name-input", "component": "TextField",
 "label": "Name",
 "value": {"path": "/user/name"}}`}
            language="json"
            title="Data Binding"
            showLineNumbers
          />
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Display components resolve bindings one-way. Input components (TextField, CheckBox, etc.)
          support <strong className="text-foreground">two-way binding</strong> - user changes update the data model immediately.
        </p>
      </section>

      <section className="mt-16">
        <h2 className="font-serif text-2xl font-bold">Message Types (v0.9)</h2>
        <div className="mt-6 space-y-3">
          {[
            { name: "createSurface", desc: "Initialize a new surface with a catalog. Required before any other operations on that surface." },
            { name: "updateComponents", desc: "Add or update components on a surface. Components are upserted by ID - existing components with matching IDs are replaced, new ones are added." },
            { name: "updateDataModel", desc: "Set or delete values in the surface's data model using JSON Pointer paths." },
            { name: "deleteSurface", desc: "Remove a surface and all its components and data." },
          ].map((msg) => (
            <div key={msg.name} className="rounded-xl border bg-card p-5">
              <code className="text-sm font-semibold font-mono text-primary">{msg.name}</code>
              <p className="mt-1.5 text-sm text-muted-foreground">{msg.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-serif text-2xl font-bold">Streaming (JSONL)</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Messages stream as <strong className="text-foreground">JSONL</strong> (JSON Lines) - one JSON object per line.
          This enables progressive rendering: the client can start rendering components as soon as
          the first message arrives, without waiting for the complete response.
        </p>
        <div className="mt-4">
          <CodeBlock
            code={`Content-Type: application/x-ndjson

{"version":"v0.9","createSurface":{"surfaceId":"main","catalogId":"..."}}
{"version":"v0.9","updateComponents":{"surfaceId":"main","components":[...]}}
{"version":"v0.9","updateDataModel":{"surfaceId":"main","path":"/data","value":{...}}}`}
            language="jsonl"
            title="JSONL Stream"
          />
        </div>
      </section>
    </div>
  );
}
