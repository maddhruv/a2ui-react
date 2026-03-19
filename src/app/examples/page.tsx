import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { examples, categories } from "@/lib/examples";

export default function ExamplesPage() {
  return (
    <div className="px-8 py-12">
      <div className="max-w-2xl">
        <h1 className="font-serif text-2xl font-bold tracking-tight">Examples</h1>
        <p className="mt-2 text-muted-foreground">
          Interactive examples demonstrating common A2UI patterns.
          Each example streams from a mock agent API route.
        </p>
      </div>

      <div className="mt-10 space-y-12">
        {categories.map((category) => (
          <section key={category}>
            <h2 className="mb-4 flex items-center gap-2 border-b pb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground/70">
              {category}
              <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium tabular-nums text-muted-foreground">
                {examples.filter((e) => e.category === category).length}
              </span>
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {examples
                .filter((e) => e.category === category)
                .map((example) => (
                  <Link
                    key={example.slug}
                    href={`/examples/${example.slug}`}
                    className="group flex flex-col rounded-xl border bg-card p-6 transition-all duration-200 hover:border-primary/20 hover:shadow-md"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <example.icon size={18} />
                      </div>
                      <h3 className="font-semibold">{example.title}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {example.description}
                    </p>
                    <div className="mt-auto flex justify-end pt-3">
                      <ChevronRight size={16} className="text-muted-foreground/0 transition-all group-hover:translate-x-0.5 group-hover:text-muted-foreground" />
                    </div>
                  </Link>
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
