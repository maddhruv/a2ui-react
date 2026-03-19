"use client";

import { ExampleViewer } from "@/components/example-viewer";

export default function NotificationsExamplePage() {
  return (
    <div className="px-6 py-10">
      <ExampleViewer
        endpoint="/api/agent/notifications"
        title="Notifications"
        description="A notification list with read and unread states. Unread notifications are visually distinguished. The 'Mark All Read' button triggers an action that updates all notifications via a streamed component update."
      />
    </div>
  );
}
