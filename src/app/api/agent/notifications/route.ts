import { A2UIComponent, A2UIMessage } from "@/lib/a2ui";
import { createA2UIStream } from "../utils";

const CATALOG_ID = "https://a2ui.org/specification/v0_9/basic_catalog.json";

const notifications = [
  { id: "notif-1", title: "New message from Alice", description: "Hey, are you free for a quick call later today?", time: "2 minutes ago", unread: true, icon: "message-circle", iconColor: "#3b82f6" },
  { id: "notif-2", title: "Your order has shipped", description: "Order #1234 is on its way. Expected delivery: Thursday.", time: "1 hour ago", unread: true, icon: "truck", iconColor: "#16a34a" },
  { id: "notif-3", title: "Weekly summary ready", description: "Your weekly activity report is now available to view.", time: "3 hours ago", unread: false, icon: "file-text", iconColor: "#9333ea" },
  { id: "notif-4", title: "Security alert", description: "A new sign-in was detected from an unrecognized device.", time: "Yesterday", unread: true, icon: "shield-alert", iconColor: "#dc2626" },
  { id: "notif-5", title: "Team meeting reminder", description: "You have a standup meeting in 30 minutes.", time: "Yesterday", unread: false, icon: "calendar", iconColor: "#ea580c" },
  { id: "notif-6", title: "Account updated", description: "Your profile information was updated successfully.", time: "2 days ago", unread: false, icon: "user-check", iconColor: "#16a34a" },
];

function buildNotificationComponents(items: typeof notifications): A2UIComponent[] {
  return items.flatMap((notif): A2UIComponent[] => {
    const bodyChildren = [
      `${notif.id}-category-icon`,
      `${notif.id}-text-col`,
      ...(notif.unread ? [`${notif.id}-unread-dot`] : []),
    ];

    const components: A2UIComponent[] = [
      {
        id: notif.id,
        component: "Card" as const,
        title: notif.title,
        child: `${notif.id}-body`,
      },
      {
        id: `${notif.id}-body`,
        component: "Row" as const,
        children: bodyChildren,
        gap: 3,
        align: "start" as const,
      },
      {
        id: `${notif.id}-category-icon`,
        component: "Icon" as const,
        name: notif.icon,
        size: 18,
        color: notif.iconColor,
      },
      {
        id: `${notif.id}-text-col`,
        component: "Column" as const,
        children: [`${notif.id}-desc`, `${notif.id}-time`],
        gap: 1,
      },
      {
        id: `${notif.id}-desc`,
        component: "Text" as const,
        text: notif.description,
        variant: "body" as const,
      },
      {
        id: `${notif.id}-time`,
        component: "Text" as const,
        text: notif.time,
        variant: "caption" as const,
      },
    ];

    if (notif.unread) {
      components.push({
        id: `${notif.id}-unread-dot`,
        component: "Icon" as const,
        name: "circle",
        size: 8,
        color: "#3b82f6",
      });
    }

    return components;
  });
}

const getMessages = (): Array<{ message: A2UIMessage; delay?: number }> => [
  {
    message: {
      version: "v0.9",
      createSurface: { surfaceId: "notifs-demo", catalogId: CATALOG_ID },
    },
  },
  {
    delay: 150,
    message: {
      version: "v0.9",
      updateComponents: {
        surfaceId: "notifs-demo",
        components: [
          {
            id: "root",
            component: "Column",
            children: [
              "notifs-header",
              "notifs-divider",
              ...notifications.map((n) => n.id),
            ],
            gap: 3,
          },
          {
            id: "notifs-header",
            component: "Row",
            children: ["notifs-title", "mark-all-btn"],
            justify: "between",
            align: "center",
          },
          {
            id: "notifs-title",
            component: "Text",
            text: "Notifications",
            variant: "h1",
          },
          {
            id: "mark-all-btn",
            component: "Button",
            child: "mark-all-btn-text",
            variant: "outline",
            action: { event: { name: "mark_all_read" } },
          },
          {
            id: "mark-all-btn-text",
            component: "Text",
            text: "Mark All Read",
          },
          {
            id: "notifs-divider",
            component: "Divider",
          },
          ...buildNotificationComponents(notifications),
        ],
      },
    },
  },
];

export async function GET() {
  return createA2UIStream(getMessages());
}

export async function POST(request: Request) {
  const event = await request.json();

  if (event.name === "mark_all_read") {
    // Update all notification cards to remove the "Unread" subtitle
    const updatedCards: A2UIComponent[] = notifications.map((notif) => ({
      id: notif.id,
      component: "Card" as const,
      title: notif.title,
      child: `${notif.id}-body`,
    }));

    const markReadMessages: Array<{ message: A2UIMessage; delay?: number }> = [
      {
        message: {
          version: "v0.9",
          updateComponents: {
            surfaceId: "notifs-demo",
            components: [
              ...updatedCards,
              {
                id: "mark-all-btn-text",
                component: "Text",
                text: "All Read",
              },
            ],
          },
        },
      },
    ];
    return createA2UIStream(markReadMessages);
  }

  return new Response("OK");
}
