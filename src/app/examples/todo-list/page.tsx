"use client";

import { ExampleViewer } from "@/components/example-viewer";

export default function TodoListExamplePage() {
  return (
    <div className="px-6 py-10">
      <ExampleViewer
        endpoint="/api/agent/todo-list"
        title="Todo List"
        description="A todo list with add, check, and delete actions. Demonstrates CheckBox components bound to a data model, TextField for input, and action events for adding and removing items."
      />
    </div>
  );
}
