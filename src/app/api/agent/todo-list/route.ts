import { A2UIMessage } from "@/lib/a2ui";
import { createA2UIStream } from "../utils";

const CATALOG_ID = "https://a2ui.org/specification/v0_9/basic_catalog.json";

const todoMessages: Array<{ message: A2UIMessage; delay?: number }> = [
  {
    message: {
      version: "v0.9",
      createSurface: { surfaceId: "todo-demo", catalogId: CATALOG_ID },
    },
  },
  {
    message: {
      version: "v0.9",
      updateDataModel: {
        surfaceId: "todo-demo",
        path: "/todos",
        value: {
          newTask: "",
          items: [
            { id: "1", label: "Buy groceries", checked: true },
            { id: "2", label: "Read book", checked: false },
            { id: "3", label: "Go for a run", checked: false },
          ],
        },
      },
    },
  },
  {
    delay: 200,
    message: {
      version: "v0.9",
      updateComponents: {
        surfaceId: "todo-demo",
        components: [
          {
            id: "root",
            component: "Card",
            child: "todo-layout",
            subtitle: "Track your tasks",
          },
          {
            id: "todo-layout",
            component: "Column",
            children: ["todo-header-row", "add-row", "divider-top", "todo-item-1", "todo-item-2", "todo-item-3", "completion-count"],
            gap: 3,
          },
          {
            id: "todo-header-row",
            component: "Row",
            children: ["todo-header-icon", "todo-header-text"],
            gap: 2,
            align: "center",
          },
          {
            id: "todo-header-icon",
            component: "Icon",
            name: "list-checks",
            size: 20,
            color: "#2563eb",
          },
          {
            id: "todo-header-text",
            component: "Text",
            text: "Todo List",
            variant: "h4",
          },
          {
            id: "add-row",
            component: "Row",
            children: ["new-task-field", "add-btn"],
            gap: 2,
            align: "end",
          },
          {
            id: "new-task-field",
            component: "TextField",
            label: "New Task",
            placeholder: "Enter a new task...",
            value: { path: "/todos/newTask" },
          },
          {
            id: "add-btn",
            component: "Button",
            child: "add-btn-text",
            action: {
              event: {
                name: "add_task",
                context: {
                  label: { path: "/todos/newTask" },
                },
              },
            },
          },
          { id: "add-btn-text", component: "Text", text: "Add Task" },
          { id: "divider-top", component: "Divider" },
          {
            id: "todo-item-1",
            component: "Row",
            children: ["flag-1", "check-col-1", "delete-1"],
            gap: 2,
            align: "center",
            justify: "between",
          },
          {
            id: "flag-1",
            component: "Icon",
            name: "flag",
            size: 14,
            color: "#6b7280",
          },
          {
            id: "check-col-1",
            component: "Column",
            children: ["check-1", "due-1"],
            gap: 1,
          },
          {
            id: "check-1",
            component: "CheckBox",
            label: "Buy groceries",
            value: { path: "/todos/items/0/checked" },
          },
          {
            id: "due-1",
            component: "Text",
            text: "Due: Today",
            variant: "caption",
          },
          {
            id: "delete-1",
            component: "Button",
            child: "delete-1-text",
            variant: "outline",
            action: { event: { name: "delete_task", context: { id: "1" } } },
          },
          { id: "delete-1-text", component: "Text", text: "Delete" },
          {
            id: "todo-item-2",
            component: "Row",
            children: ["flag-2", "check-col-2", "delete-2"],
            gap: 2,
            align: "center",
            justify: "between",
          },
          {
            id: "flag-2",
            component: "Icon",
            name: "flag",
            size: 14,
            color: "#d97706",
          },
          {
            id: "check-col-2",
            component: "Column",
            children: ["check-2", "due-2"],
            gap: 1,
          },
          {
            id: "check-2",
            component: "CheckBox",
            label: "Read book",
            value: { path: "/todos/items/1/checked" },
          },
          {
            id: "due-2",
            component: "Text",
            text: "Due: Tomorrow",
            variant: "caption",
          },
          {
            id: "delete-2",
            component: "Button",
            child: "delete-2-text",
            variant: "outline",
            action: { event: { name: "delete_task", context: { id: "2" } } },
          },
          { id: "delete-2-text", component: "Text", text: "Delete" },
          {
            id: "todo-item-3",
            component: "Row",
            children: ["flag-3", "check-col-3", "delete-3"],
            gap: 2,
            align: "center",
            justify: "between",
          },
          {
            id: "flag-3",
            component: "Icon",
            name: "flag",
            size: 14,
            color: "#dc2626",
          },
          {
            id: "check-col-3",
            component: "Column",
            children: ["check-3", "due-3"],
            gap: 1,
          },
          {
            id: "check-3",
            component: "CheckBox",
            label: "Go for a run",
            value: { path: "/todos/items/2/checked" },
          },
          {
            id: "due-3",
            component: "Text",
            text: "Due: Friday",
            variant: "caption",
          },
          {
            id: "delete-3",
            component: "Button",
            child: "delete-3-text",
            variant: "outline",
            action: { event: { name: "delete_task", context: { id: "3" } } },
          },
          { id: "delete-3-text", component: "Text", text: "Delete" },
          {
            id: "completion-count",
            component: "Text",
            text: "1 of 3 tasks completed",
            variant: "caption",
          },
        ],
      },
    },
  },
];

export async function GET() {
  return createA2UIStream(todoMessages);
}

export async function POST(request: Request) {
  const event = await request.json();

  if (event.name === "add_task") {
    const label = (event.context?.label as string) || "New Task";
    const newId = Date.now().toString();
    const responseMessages: Array<{ message: A2UIMessage; delay?: number }> = [
      {
        message: {
          version: "v0.9",
          updateDataModel: {
            surfaceId: "todo-demo",
            path: "/todos/newTask",
            value: "",
          },
        },
      },
      {
        message: {
          version: "v0.9",
          updateDataModel: {
            surfaceId: "todo-demo",
            path: `/todos/new_${newId}`,
            value: false,
          },
        },
      },
      {
        message: {
          version: "v0.9",
          updateComponents: {
            surfaceId: "todo-demo",
            components: [
              {
                id: `todo-item-${newId}`,
                component: "Row",
                children: [`check-${newId}`, `delete-${newId}`],
                gap: 2,
                align: "center",
                justify: "between",
              },
              {
                id: `check-${newId}`,
                component: "CheckBox",
                label,
                value: { path: `/todos/new_${newId}` },
              },
              {
                id: `delete-${newId}`,
                component: "Button",
                child: `delete-${newId}-text`,
                variant: "outline",
                action: { event: { name: "delete_task", context: { id: newId } } },
              },
              { id: `delete-${newId}-text`, component: "Text", text: "Delete" },
            ],
          },
        },
      },
    ];
    return createA2UIStream(responseMessages);
  }

  if (event.name === "delete_task") {
    const id = event.context?.id as string;
    const responseMessages: Array<{ message: A2UIMessage; delay?: number }> = [
      {
        message: {
          version: "v0.9",
          updateComponents: {
            surfaceId: "todo-demo",
            components: [
              {
                id: `todo-item-${id}`,
                component: "Row",
                children: [],
                gap: 0,
              },
            ],
          },
        },
      },
    ];
    return createA2UIStream(responseMessages);
  }

  return new Response("OK");
}
