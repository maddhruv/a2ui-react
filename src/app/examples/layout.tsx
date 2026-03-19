"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";
import { examples, categories } from "@/lib/examples";

export default function ExamplesLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="mx-auto flex max-w-7xl">
      {/* Sidebar */}
      <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 overflow-y-auto border-r bg-muted/20 px-4 py-8 [scrollbar-width:none] md:block [&::-webkit-scrollbar]:hidden">
        <Link
          href="/examples"
          className={cn(
            "mb-6 flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold tracking-tight transition-all duration-150",
            pathname === "/examples"
              ? "bg-primary/10 text-primary"
              : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
          )}
        >
          <LayoutGrid size={14} />
          All Examples
        </Link>
        <nav>
          {categories.map((category, index) => (
            <div key={category} className="mb-6">
              {index > 0 && <div className="mb-4 border-t" />}
              <h4 className="mb-2 flex items-center justify-between px-1 py-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
                {category}
                <span className="rounded-full bg-muted px-1.5 py-0.5 text-[10px] tabular-nums">
                  {examples.filter((e) => e.category === category).length}
                </span>
              </h4>
              <ul className="space-y-0.5">
                {examples
                  .filter((e) => e.category === category)
                  .map((example) => {
                    const href = `/examples/${example.slug}`;
                    const isActive = pathname === href;
                    return (
                      <li key={example.slug}>
                        <Link
                          href={href}
                          className={cn(
                            "flex items-center gap-2 rounded-md border-l-2 px-3 py-2 text-sm transition-all duration-150",
                            isActive
                              ? "border-primary bg-primary/10 font-medium text-primary"
                              : "border-transparent text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                          )}
                        >
                          <example.icon size={14} />
                          {example.title}
                        </Link>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>

      {/* Content */}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
