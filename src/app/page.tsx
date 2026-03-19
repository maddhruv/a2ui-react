import Link from "next/link";
import { ArrowRight, Play, LayoutGrid, BookOpen, Braces, Shield, Radio } from "lucide-react";
import { CodeBlock } from "@/components/code-block";

const QUICK_START_CODE = `import { A2UIProvider, A2UISurface, useA2UI } from "@/lib/a2ui";

function App() {
  return (
    <A2UIProvider onAction={handleAction}>
      <AgentUI />
    </A2UIProvider>
  );
}

function AgentUI() {
  const { surfaceIds, connect } = useA2UI();

  useEffect(() => {
    connect("/api/agent/form");
  }, [connect]);

  return (
    <>
      {surfaceIds.map((id) => (
        <A2UISurface key={id} surfaceId={id} />
      ))}
    </>
  );
}`;

const JSONL_EXAMPLE = `{"version":"v0.9","createSurface":{"surfaceId":"main","catalogId":"https://a2ui.org/specification/v0_9/basic_catalog.json"}}
{"version":"v0.9","updateDataModel":{"surfaceId":"main","path":"/form","value":{"name":"","email":""}}}
{"version":"v0.9","updateComponents":{"surfaceId":"main","components":[
  {"id":"root","component":"Column","children":["title","name-field","email-field","submit-btn"],"gap":4},
  {"id":"title","component":"Text","text":"Contact Form","variant":"h2"},
  {"id":"name-field","component":"TextField","label":"Name","value":{"path":"/form/name"}},
  {"id":"email-field","component":"TextField","label":"Email","value":{"path":"/form/email"},"variant":"email"},
  {"id":"submit-btn","component":"Button","child":"btn-text","action":{"event":{"name":"submit","context":{"name":{"path":"/form/name"},"email":{"path":"/form/email"}}}}},
  {"id":"btn-text","component":"Text","text":"Submit"}
]}}`;

const features = [
  {
    icon: Braces,
    title: "Declarative JSON",
    description:
      "Agents describe UI intent using JSON - no executable code. Components use a flat adjacency list with ID references, optimized for LLM generation.",
  },
  {
    icon: Shield,
    title: "Safe by Design",
    description:
      "Agents can only use pre-approved components from a catalog. The client renders them natively - no arbitrary code execution across trust boundaries.",
  },
  {
    icon: Radio,
    title: "Streaming-First",
    description:
      "Messages stream as JSONL (one JSON per line). Components appear progressively as the agent generates them - perfect for real-time AI interactions.",
  },
];

const exploreLinks = [
  {
    href: "/playground",
    icon: Play,
    title: "Playground",
    description: "Write A2UI JSON and see it render live",
  },
  {
    href: "/examples",
    icon: LayoutGrid,
    title: "Examples",
    description: "Forms, tables, dashboards, streaming, and more",
  },
  {
    href: "/docs",
    icon: BookOpen,
    title: "Documentation",
    description: "Concepts, component catalog, action system",
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      {/* Hero */}
      <section className="pb-20 pt-24 text-center">
        <div className="inline-flex items-center rounded-full border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground">
          A2UI v0.9 Spec
          <span className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
        </div>
        <h1 className="mt-6 font-serif text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
          Agent-to-User
          <br />
          <span className="text-primary">Interface</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
          A React renderer for{" "}
          <a
            href="https://github.com/google/a2ui"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground underline underline-offset-4 decoration-primary/40 hover:decoration-primary"
          >
            Google&apos;s A2UI protocol
          </a>
          . Enable AI agents to generate rich, interactive UIs through declarative JSON.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <Link
            href="/playground"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:brightness-110 active:scale-[0.98]"
          >
            <Play size={15} />
            Try Playground
          </Link>
          <Link
            href="/examples"
            className="inline-flex items-center gap-2 rounded-lg border bg-background px-5 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
          >
            View Examples
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* What is A2UI */}
      <section className="border-t py-20">
        <div className="text-center">
          <h2 className="font-serif text-3xl font-bold tracking-tight">How it works</h2>
          <p className="mt-2 text-muted-foreground">
            Safe, streaming, declarative UI generation from any AI agent.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-xl border bg-card p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <feature.icon size={20} />
              </div>
              <h3 className="mt-4 font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture */}
      <section className="border-t py-20">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl font-bold tracking-tight">Architecture</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              The agent generates A2UI v0.9 JSONL messages. The React renderer parses
              the stream, builds the component tree from the flat adjacency list, and
              renders with Shadcn/UI. Actions flow back to the agent with resolved data.
            </p>
            <div className="mt-8 space-y-4">
              <div className="rounded-xl border bg-card p-5">
                <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Agent (Server)</div>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Generates A2UI messages as JSONL stream. Creates surfaces, updates
                  components, manages data model. Can be any LLM - Gemini, Claude, GPT, etc.
                </p>
              </div>
              <div className="flex justify-center">
                <div className="flex h-8 items-center text-xs text-muted-foreground">
                  <span className="rounded-full border px-2 py-0.5">JSONL Stream</span>
                  <span className="mx-2">&#8644;</span>
                  <span className="rounded-full border px-2 py-0.5">Action Events</span>
                </div>
              </div>
              <div className="rounded-xl border bg-card p-5">
                <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Renderer (Client)</div>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Parses stream, manages surface state, resolves component tree from
                  adjacency list, renders with Shadcn/UI. Handles data binding and actions.
                </p>
              </div>
            </div>
          </div>
          <div>
            <CodeBlock
              code={JSONL_EXAMPLE}
              language="jsonl"
              title="Agent JSONL Output"
              showLineNumbers
            />
          </div>
        </div>
      </section>

      {/* Quick Start */}
      <section className="border-t py-20">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl font-bold tracking-tight">Quick Start</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Render A2UI messages in your React app with a provider, a hook, and a surface component. The library handles streaming, state management, data binding, and component resolution.
            </p>
            <div className="mt-8 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">1</span>
                <div>
                  <p className="font-medium">Wrap with A2UIProvider</p>
                  <p className="text-muted-foreground">Pass an onAction callback to handle agent events</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">2</span>
                <div>
                  <p className="font-medium">Connect to an agent stream</p>
                  <p className="text-muted-foreground">Call connect() with any URL that returns A2UI JSONL</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">3</span>
                <div>
                  <p className="font-medium">Render surfaces</p>
                  <p className="text-muted-foreground">A2UISurface handles the component tree automatically</p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <CodeBlock
              code={QUICK_START_CODE}
              language="tsx"
              title="app.tsx"
              showLineNumbers
            />
          </div>
        </div>
      </section>

      {/* Explore Links */}
      <section className="border-t py-20">
        <h2 className="text-center font-serif text-3xl font-bold tracking-tight">Explore</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {exploreLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group rounded-xl border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <link.icon size={20} />
              </div>
              <h3 className="mt-4 font-semibold">{link.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{link.description}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                Explore
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
