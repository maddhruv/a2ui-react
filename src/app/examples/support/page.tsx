"use client";

import { ExampleViewer } from "@/components/example-viewer";

export default function SupportExamplePage() {
  return (
    <div className="px-6 py-10">
      <ExampleViewer
        endpoint="/api/agent/support"
        title="Support / FAQ"
        description="An FAQ page with expandable question cards and a contact support button. Each Card represents a question with its answer displayed as the card content."
      />
    </div>
  );
}
