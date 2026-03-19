import React from "react";
import { Github, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          Open-source React renderer for{" "}
          <a
            href="https://github.com/google/a2ui"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-foreground underline-offset-4 hover:underline"
          >
            Google&apos;s A2UI Protocol
            <ExternalLink size={12} />
          </a>
        </p>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/maddhruv/a2ui-react"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <Github size={14} />
            Source
          </a>
        </div>
      </div>
    </footer>
  );
}
