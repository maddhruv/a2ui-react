"use client";

import { ExampleViewer } from "@/components/example-viewer";

export default function CardsExamplePage() {
  return (
    <div className="px-6 py-10">
      <ExampleViewer
        endpoint="/api/agent/cards"
        title="Progressive Card List"
        description="Product cards stream in one at a time with 300ms delays. Watch as each card appears progressively - this demonstrates how A2UI's streaming architecture enables incremental UI updates. The agent sends a new updateComponents message for each card."
      />
    </div>
  );
}
