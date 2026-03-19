"use client";

import { ExampleViewer } from "@/components/example-viewer";

export default function OnboardingExamplePage() {
  return (
    <div className="px-6 py-10">
      <ExampleViewer
        endpoint="/api/agent/onboarding"
        title="Onboarding"
        description="A multi-step onboarding wizard. Starts with a welcome screen, progresses through preference selection, and ends with a completion screen. The agent swaps the UI on each step via POST responses."
      />
    </div>
  );
}
