"use client";

import { ExampleViewer } from "@/components/example-viewer";

export default function ProductListExamplePage() {
  return (
    <div className="px-6 py-10">
      <ExampleViewer
        endpoint="/api/agent/product-list"
        title="Product List"
        description="A product grid with category filters and search. Products stream in progressively with delays, demonstrating how A2UI can render items incrementally as the agent generates them."
      />
    </div>
  );
}
