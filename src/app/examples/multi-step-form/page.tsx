"use client";

import { ExampleViewer } from "@/components/example-viewer";

export default function MultiStepFormExamplePage() {
  return (
    <div className="px-6 py-10">
      <ExampleViewer
        endpoint="/api/agent/multi-step-form"
        title="Multi-Step Form"
        description="A multi-step wizard form with next/back navigation. The agent swaps the entire component tree on each step, demonstrating how A2UI handles dynamic UI transitions via POST action responses."
      />
    </div>
  );
}
