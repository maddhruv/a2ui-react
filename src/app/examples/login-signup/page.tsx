"use client";

import { ExampleViewer } from "@/components/example-viewer";

export default function LoginSignupExamplePage() {
  return (
    <div className="px-6 py-10">
      <ExampleViewer
        endpoint="/api/agent/login-signup"
        title="Login / Signup"
        description="A Login and Signup tabbed form using the Tabs component. Each tab has its own set of form fields. Submitting either form triggers an action event that the agent responds to with a success confirmation."
      />
    </div>
  );
}
