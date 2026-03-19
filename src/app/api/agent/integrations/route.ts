import { A2UIMessage } from "@/lib/a2ui";
import { createA2UIStream } from "../utils";

const CATALOG_ID = "https://a2ui.org/specification/v0_9/basic_catalog.json";

type Integration = {
  id: string;
  name: string;
  description: string;
  connected: boolean;
};

const integrations: Integration[] = [
  {
    id: "int-slack",
    name: "Slack",
    description: "Send notifications and updates directly to your Slack channels. Stay in sync with your team without leaving your workflow.",
    connected: true,
  },
  {
    id: "int-github",
    name: "GitHub",
    description: "Link pull requests, issues, and commits to your projects. Automate deployments and track code changes in real time.",
    connected: true,
  },
  {
    id: "int-jira",
    name: "Jira",
    description: "Sync tasks and sprints with Jira. Create issues from within the app and keep your backlog up to date automatically.",
    connected: false,
  },
  {
    id: "int-figma",
    name: "Figma",
    description: "Embed Figma designs directly in your workspace. Review and comment on designs without switching context.",
    connected: false,
  },
  {
    id: "int-linear",
    name: "Linear",
    description: "Manage engineering roadmaps and track issues with Linear. Keep your product and engineering teams aligned.",
    connected: true,
  },
];

function buildIntegrationComponents(list: Integration[]) {
  return [
    {
      id: "root",
      component: "Column" as const,
      children: ["page-title", "page-subtitle", "integrations-list"],
      gap: 4,
    },
    {
      id: "page-title",
      component: "Text" as const,
      text: "Integrations",
      variant: "h2" as const,
    },
    {
      id: "page-subtitle",
      component: "Text" as const,
      text: "Connect your favourite tools to supercharge your workflow.",
      variant: "body" as const,
    },
    {
      id: "integrations-list",
      component: "Column" as const,
      children: list.map((i) => i.id),
      gap: 3,
    },
    ...list.flatMap((intg) => {
      const brandIconMap: Record<string, { name: string; color: string }> = {
        "int-slack": { name: "message-square", color: "#e01e5a" },
        "int-github": { name: "github", color: "#333333" },
        "int-jira": { name: "ticket", color: "#0052cc" },
        "int-figma": { name: "pen-tool", color: "#a259ff" },
        "int-linear": { name: "layers", color: "#5e6ad2" },
      };
      const brandIcon = brandIconMap[intg.id] ?? { name: "plug", color: "#6b7280" };

      return [
        {
          id: intg.id,
          component: "Card" as const,
          child: `${intg.id}-body`,
        },
        {
          id: `${intg.id}-body`,
          component: "Column" as const,
          children: [`${intg.id}-header-row`, `${intg.id}-status-row`, `${intg.id}-desc`, `${intg.id}-btn`],
          gap: 2,
        },
        {
          id: `${intg.id}-header-row`,
          component: "Row" as const,
          children: [`${intg.id}-brand-icon`, `${intg.id}-name-text`],
          align: "center" as const,
          gap: 2,
        },
        {
          id: `${intg.id}-brand-icon`,
          component: "Icon" as const,
          name: brandIcon.name,
          size: 18,
          color: brandIcon.color,
        },
        {
          id: `${intg.id}-name-text`,
          component: "Text" as const,
          text: intg.name,
          variant: "h4" as const,
        },
        {
          id: `${intg.id}-status-row`,
          component: "Row" as const,
          children: [`${intg.id}-status-icon`, `${intg.id}-status-text`],
          align: "center" as const,
          gap: 1,
        },
        {
          id: `${intg.id}-status-icon`,
          component: "Icon" as const,
          name: intg.connected ? "check-circle" : "circle",
          size: 14,
          color: intg.connected ? "#16a34a" : "#d1d5db",
        },
        {
          id: `${intg.id}-status-text`,
          component: "Text" as const,
          text: intg.connected ? "Connected" : "Not connected",
          variant: "caption" as const,
        },
        {
          id: `${intg.id}-desc`,
          component: "Text" as const,
          text: intg.description,
          variant: "body" as const,
        },
        {
          id: `${intg.id}-btn`,
          component: "Button" as const,
          child: `${intg.id}-btn-text`,
          variant: intg.connected ? ("outline" as const) : (undefined as unknown as "outline"),
          action: {
            event: {
              name: "toggle_integration",
              context: { integrationId: intg.id, integrationName: intg.name, currentlyConnected: intg.connected },
            },
          },
        },
        {
          id: `${intg.id}-btn-text`,
          component: "Text" as const,
          text: intg.connected ? "Disconnect" : "Connect",
        },
      ];
    }),
  ];
}

export async function GET() {
  const messages: Array<{ message: A2UIMessage; delay?: number }> = [
    {
      message: {
        version: "v0.9",
        createSurface: { surfaceId: "integrations-demo", catalogId: CATALOG_ID },
      },
    },
    {
      delay: 150,
      message: {
        version: "v0.9",
        updateComponents: {
          surfaceId: "integrations-demo",
          components: buildIntegrationComponents(integrations),
        },
      },
    },
  ];

  return createA2UIStream(messages);
}

export async function POST(request: Request) {
  const event = await request.json();

  if (event.name === "toggle_integration") {
    const { integrationId, integrationName, currentlyConnected } = event.context ?? {};

    const updatedIntegrations = integrations.map((i) =>
      i.id === integrationId ? { ...i, connected: !currentlyConnected } : i
    );

    const willBeConnected = !currentlyConnected;

    const responseMessages: Array<{ message: A2UIMessage; delay?: number }> = [
      {
        message: {
          version: "v0.9",
          updateComponents: {
            surfaceId: "integrations-demo",
            components: buildIntegrationComponents(updatedIntegrations),
          },
        },
      },
      {
        delay: 100,
        message: {
          version: "v0.9",
          updateComponents: {
            surfaceId: "integrations-demo",
            components: [
              {
                id: "root",
                component: "Column",
                children: ["toast-msg", "page-title", "page-subtitle", "integrations-list"],
                gap: 4,
              },
              {
                id: "toast-msg",
                component: "Card",
                title: willBeConnected ? `${integrationName} connected` : `${integrationName} disconnected`,
                child: "toast-text",
              },
              {
                id: "toast-text",
                component: "Text",
                text: willBeConnected
                  ? `${integrationName} has been successfully connected to your workspace.`
                  : `${integrationName} has been disconnected. You can reconnect at any time.`,
                variant: "body",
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
