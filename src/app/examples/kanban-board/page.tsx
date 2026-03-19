"use client";

import { ExampleViewer } from "@/components/example-viewer";

export default function KanbanBoardExamplePage() {
  return (
    <div className="px-6 py-10">
      <ExampleViewer
        endpoint="/api/agent/kanban-board"
        title="Kanban Board"
        description="A Kanban board with To Do, In Progress, and Done columns. Demonstrates Card and Column components arranged in a Row layout to create a multi-column task board."
      />
    </div>
  );
}
