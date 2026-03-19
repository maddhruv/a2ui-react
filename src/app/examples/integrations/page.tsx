"use client";

import { ExampleViewer } from "@/components/example-viewer";

export default function IntegrationsExamplePage() {
  return (
    <div className="px-6 py-10">
      <ExampleViewer
        endpoint="/api/agent/integrations"
        title="Integrations"
        description="An integrations settings page with connect and disconnect toggles. Each integration card shows its status and a contextual action button. Toggling triggers a POST that rebuilds the card with updated state."
      />
    </div>
  );
}
