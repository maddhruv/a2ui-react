"use client";

import { ExampleViewer } from "@/components/example-viewer";

export default function CareersExamplePage() {
  return (
    <div className="px-6 py-10">
      <ExampleViewer
        endpoint="/api/agent/careers"
        title="Careers"
        description="A job listings page with department filters. Job cards stream in progressively, each with location, description, and an apply button. Demonstrates ChoicePicker filtering and progressive Card rendering."
      />
    </div>
  );
}
