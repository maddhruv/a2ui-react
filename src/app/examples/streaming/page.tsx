"use client";

import { ExampleViewer } from "@/components/example-viewer";

export default function StreamingExamplePage() {
  return (
    <div className="px-6 py-10">
      <ExampleViewer
        endpoint="/api/agent/streaming"
        title="Streaming Progressive Render"
        description="A weather report that builds in 4 phases: loading message, title, current conditions card, and 3-day forecast row. The agent sends multiple updateComponents messages that add and modify the component tree over time. Each phase replaces the root's children list to grow the UI."
      />
    </div>
  );
}
