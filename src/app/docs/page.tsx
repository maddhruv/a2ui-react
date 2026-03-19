import Link from "next/link";
import { Layers, Component, Zap } from "lucide-react";

const topics = [
  {
    href: "/docs/concepts",
    icon: Layers,
    title: "Core Concepts",
    description: "Surfaces, component model, data model, and the adjacency list architecture.",
  },
  {
    href: "/docs/components",
    icon: Component,
    title: "Component Catalog",
    description: "All 18 Basic Catalog components with their properties and usage examples.",
  },
  {
    href: "/docs/actions",
    icon: Zap,
    title: "Action System",
    description: "Events, context resolution, and client-to-agent communication.",
  },
];

export default function DocsPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <div className="max-w-2xl">
        <h1 className="font-serif text-4xl font-bold tracking-tight">Documentation</h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Learn how A2UI works and how to use this React renderer.
        </p>
      </div>

      <div className="mt-12 grid gap-4">
        {topics.map((topic) => (
          <Link
            key={topic.href}
            href={topic.href}
            className="group flex items-start gap-4 rounded-xl border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-md"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <topic.icon size={20} />
            </div>
            <div>
              <h3 className="font-semibold">{topic.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{topic.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
