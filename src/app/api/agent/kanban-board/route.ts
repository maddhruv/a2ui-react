import { A2UIMessage } from "@/lib/a2ui";
import { createA2UIStream } from "../utils";

const CATALOG_ID = "https://a2ui.org/specification/v0_9/basic_catalog.json";

const kanbanMessages: Array<{ message: A2UIMessage; delay?: number }> = [
  {
    message: {
      version: "v0.9",
      createSurface: { surfaceId: "kanban-demo", catalogId: CATALOG_ID },
    },
  },
  {
    delay: 200,
    message: {
      version: "v0.9",
      updateComponents: {
        surfaceId: "kanban-demo",
        components: [
          {
            id: "root",
            component: "Column",
            children: ["board-title", "board-row"],
            gap: 4,
          },
          {
            id: "board-title",
            component: "Text",
            text: "Kanban Board",
            variant: "h2",
          },
          {
            id: "board-row",
            component: "Row",
            children: ["col-todo", "col-in-progress", "col-done"],
            gap: 4,
            align: "start",
          },
          // To Do column
          {
            id: "col-todo",
            component: "Card",
            child: "col-todo-items",
            title: "To Do (2)",
          },
          {
            id: "col-todo-items",
            component: "Column",
            children: ["item-design-mockups", "item-setup-cicd"],
            gap: 3,
          },
          {
            id: "item-design-mockups",
            component: "Card",
            child: "item-design-mockups-col",
          },
          {
            id: "item-design-mockups-col",
            component: "Column",
            children: [
              "item-design-mockups-header-row",
              "item-design-mockups-desc",
              "item-design-mockups-assignee",
            ],
            gap: 1,
          },
          {
            id: "item-design-mockups-header-row",
            component: "Row",
            children: ["item-design-mockups-priority", "item-design-mockups-title"],
            gap: 2,
            align: "center",
          },
          {
            id: "item-design-mockups-priority",
            component: "Icon",
            name: "alert-circle",
            size: 14,
            color: "#dc2626",
          },
          {
            id: "item-design-mockups-title",
            component: "Text",
            text: "Design mockups",
            variant: "body",
          },
          {
            id: "item-design-mockups-desc",
            component: "Text",
            text: "Create high-fidelity mockups for the dashboard",
            variant: "body",
          },
          {
            id: "item-design-mockups-assignee",
            component: "Text",
            text: "Alice C.",
            variant: "caption",
          },
          {
            id: "item-setup-cicd",
            component: "Card",
            child: "item-setup-cicd-col",
          },
          {
            id: "item-setup-cicd-col",
            component: "Column",
            children: [
              "item-setup-cicd-header-row",
              "item-setup-cicd-desc",
              "item-setup-cicd-assignee",
            ],
            gap: 1,
          },
          {
            id: "item-setup-cicd-header-row",
            component: "Row",
            children: ["item-setup-cicd-priority", "item-setup-cicd-title"],
            gap: 2,
            align: "center",
          },
          {
            id: "item-setup-cicd-priority",
            component: "Icon",
            name: "minus-circle",
            size: 14,
            color: "#d97706",
          },
          {
            id: "item-setup-cicd-title",
            component: "Text",
            text: "Setup CI/CD",
            variant: "body",
          },
          {
            id: "item-setup-cicd-desc",
            component: "Text",
            text: "Configure GitHub Actions pipeline",
            variant: "body",
          },
          {
            id: "item-setup-cicd-assignee",
            component: "Text",
            text: "Frank L.",
            variant: "caption",
          },
          // In Progress column
          {
            id: "col-in-progress",
            component: "Card",
            child: "col-in-progress-items",
            title: "In Progress (2)",
          },
          {
            id: "col-in-progress-items",
            component: "Column",
            children: ["item-write-api-docs", "item-build-login"],
            gap: 3,
          },
          {
            id: "item-write-api-docs",
            component: "Card",
            child: "item-write-api-docs-col",
          },
          {
            id: "item-write-api-docs-col",
            component: "Column",
            children: [
              "item-write-api-docs-header-row",
              "item-write-api-docs-desc",
              "item-write-api-docs-assignee",
            ],
            gap: 1,
          },
          {
            id: "item-write-api-docs-header-row",
            component: "Row",
            children: ["item-write-api-docs-priority", "item-write-api-docs-title"],
            gap: 2,
            align: "center",
          },
          {
            id: "item-write-api-docs-priority",
            component: "Icon",
            name: "minus-circle",
            size: 14,
            color: "#d97706",
          },
          {
            id: "item-write-api-docs-title",
            component: "Text",
            text: "Write API docs",
            variant: "body",
          },
          {
            id: "item-write-api-docs-desc",
            component: "Text",
            text: "Document REST API endpoints",
            variant: "body",
          },
          {
            id: "item-write-api-docs-assignee",
            component: "Text",
            text: "Bob M.",
            variant: "caption",
          },
          {
            id: "item-build-login",
            component: "Card",
            child: "item-build-login-col",
          },
          {
            id: "item-build-login-col",
            component: "Column",
            children: [
              "item-build-login-header-row",
              "item-build-login-desc",
              "item-build-login-assignee",
            ],
            gap: 1,
          },
          {
            id: "item-build-login-header-row",
            component: "Row",
            children: ["item-build-login-priority", "item-build-login-title"],
            gap: 2,
            align: "center",
          },
          {
            id: "item-build-login-priority",
            component: "Icon",
            name: "alert-circle",
            size: 14,
            color: "#dc2626",
          },
          {
            id: "item-build-login-title",
            component: "Text",
            text: "Build login page",
            variant: "body",
          },
          {
            id: "item-build-login-desc",
            component: "Text",
            text: "Implement OAuth2 login flow",
            variant: "body",
          },
          {
            id: "item-build-login-assignee",
            component: "Text",
            text: "David K.",
            variant: "caption",
          },
          // Done column
          {
            id: "col-done",
            component: "Card",
            child: "col-done-items",
            title: "Done (1)",
          },
          {
            id: "col-done-items",
            component: "Column",
            children: ["item-db-schema"],
            gap: 3,
          },
          {
            id: "item-db-schema",
            component: "Card",
            child: "item-db-schema-col",
          },
          {
            id: "item-db-schema-col",
            component: "Column",
            children: [
              "item-db-schema-header-row",
              "item-db-schema-desc",
              "item-db-schema-assignee",
            ],
            gap: 1,
          },
          {
            id: "item-db-schema-header-row",
            component: "Row",
            children: ["item-db-schema-priority", "item-db-schema-title"],
            gap: 2,
            align: "center",
          },
          {
            id: "item-db-schema-priority",
            component: "Icon",
            name: "arrow-down-circle",
            size: 14,
            color: "#16a34a",
          },
          {
            id: "item-db-schema-title",
            component: "Text",
            text: "Database schema",
            variant: "body",
          },
          {
            id: "item-db-schema-desc",
            component: "Text",
            text: "Define initial PostgreSQL schema",
            variant: "body",
          },
          {
            id: "item-db-schema-assignee",
            component: "Text",
            text: "Eva J.",
            variant: "caption",
          },
        ],
      },
    },
  },
];

export async function GET() {
  return createA2UIStream(kanbanMessages);
}
