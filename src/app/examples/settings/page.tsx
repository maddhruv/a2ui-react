"use client";

import { ExampleViewer } from "@/components/example-viewer";

export default function SettingsExamplePage() {
  return (
    <div className="px-6 py-10">
      <ExampleViewer
        endpoint="/api/agent/settings"
        title="Settings"
        description="A settings page with sections for profile, notifications, and appearance. Demonstrates multiple input types bound to a shared data model, including CheckBoxes, ChoicePicker, Slider, and TextFields."
      />
    </div>
  );
}
