import { A2UIMessage } from "@/lib/a2ui";
import { createA2UIStream } from "../utils";

const CATALOG_ID = "https://a2ui.org/specification/v0_9/basic_catalog.json";

const getMessages = (): Array<{ message: A2UIMessage; delay?: number }> => [
  {
    message: {
      version: "v0.9",
      createSurface: { surfaceId: "settings-demo", catalogId: CATALOG_ID },
    },
  },
  {
    message: {
      version: "v0.9",
      updateDataModel: {
        surfaceId: "settings-demo",
        path: "/settings",
        value: {
          profile: { name: "Dhruv Jain", email: "dhruv@example.com" },
          notifications: { email: true, push: false, sms: false },
          appearance: { theme: "System", fontSize: 16 },
        },
      },
    },
  },
  {
    delay: 150,
    message: {
      version: "v0.9",
      updateComponents: {
        surfaceId: "settings-demo",
        components: [
          {
            id: "root",
            component: "Column",
            children: ["page-title", "profile-card", "notifications-card", "appearance-card", "save-btn"],
            gap: 4,
          },
          {
            id: "page-title",
            component: "Text",
            text: "Settings",
            variant: "h1",
          },

          // Profile section
          {
            id: "profile-card",
            component: "Card",
            subtitle: "Manage your personal information",
            child: "profile-col",
          },
          {
            id: "profile-col",
            component: "Column",
            children: ["profile-header-row", "profile-fields"],
            gap: 3,
          },
          {
            id: "profile-header-row",
            component: "Row",
            children: ["profile-header-icon", "profile-header-text"],
            gap: 2,
            align: "center",
          },
          {
            id: "profile-header-icon",
            component: "Icon",
            name: "user",
            size: 18,
            color: "#2563eb",
          },
          {
            id: "profile-header-text",
            component: "Text",
            text: "Profile",
            variant: "h4",
          },
          {
            id: "profile-fields",
            component: "Column",
            children: ["profile-name", "profile-email"],
            gap: 3,
          },
          {
            id: "profile-name",
            component: "TextField",
            label: "Full Name",
            placeholder: "Enter your name",
            value: { path: "/settings/profile/name" },
          },
          {
            id: "profile-email",
            component: "TextField",
            label: "Email Address",
            placeholder: "you@example.com",
            value: { path: "/settings/profile/email" },
            variant: "email",
          },

          // Notifications section
          {
            id: "notifications-card",
            component: "Card",
            subtitle: "Choose how you want to be notified",
            child: "notifications-col",
          },
          {
            id: "notifications-col",
            component: "Column",
            children: ["notifications-header-row", "notifications-fields"],
            gap: 3,
          },
          {
            id: "notifications-header-row",
            component: "Row",
            children: ["notifications-header-icon", "notifications-header-text"],
            gap: 2,
            align: "center",
          },
          {
            id: "notifications-header-icon",
            component: "Icon",
            name: "bell",
            size: 18,
            color: "#f59e0b",
          },
          {
            id: "notifications-header-text",
            component: "Text",
            text: "Notifications",
            variant: "h4",
          },
          {
            id: "notifications-fields",
            component: "Column",
            children: ["notif-email", "notif-push", "notif-sms"],
            gap: 2,
          },
          {
            id: "notif-email",
            component: "CheckBox",
            label: "Email notifications",
            value: { path: "/settings/notifications/email" },
          },
          {
            id: "notif-push",
            component: "CheckBox",
            label: "Push notifications",
            value: { path: "/settings/notifications/push" },
          },
          {
            id: "notif-sms",
            component: "CheckBox",
            label: "SMS notifications",
            value: { path: "/settings/notifications/sms" },
          },

          // Appearance section
          {
            id: "appearance-card",
            component: "Card",
            subtitle: "Customize the look and feel",
            child: "appearance-col",
          },
          {
            id: "appearance-col",
            component: "Column",
            children: ["appearance-header-row", "appearance-fields"],
            gap: 3,
          },
          {
            id: "appearance-header-row",
            component: "Row",
            children: ["appearance-header-icon", "appearance-header-text"],
            gap: 2,
            align: "center",
          },
          {
            id: "appearance-header-icon",
            component: "Icon",
            name: "palette",
            size: 18,
            color: "#9333ea",
          },
          {
            id: "appearance-header-text",
            component: "Text",
            text: "Appearance",
            variant: "h4",
          },
          {
            id: "appearance-fields",
            component: "Column",
            children: ["theme-picker", "font-size-slider"],
            gap: 3,
          },
          {
            id: "theme-picker",
            component: "ChoicePicker",
            label: "Theme",
            value: { path: "/settings/appearance/theme" },
            options: [
              { label: "Light", value: "light" },
              { label: "Dark", value: "dark" },
              { label: "System", value: "system" },
            ],
          },
          {
            id: "font-size-slider",
            component: "Slider",
            label: "Font Size",
            value: { path: "/settings/appearance/fontSize" },
            min: 12,
            max: 24,
            step: 1,
          },

          // Save button
          {
            id: "save-btn",
            component: "Button",
            child: "save-btn-text",
            action: {
              event: {
                name: "save_settings",
                context: {
                  profile: { path: "/settings/profile" },
                  notifications: { path: "/settings/notifications" },
                  appearance: { path: "/settings/appearance" },
                },
              },
            },
          },
          {
            id: "save-btn-text",
            component: "Text",
            text: "Save Settings",
          },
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

  if (event.name === "save_settings") {
    const confirmMessages: Array<{ message: A2UIMessage; delay?: number }> = [
      {
        message: {
          version: "v0.9",
          updateComponents: {
            surfaceId: "settings-demo",
            components: [
              {
                id: "save-btn-text",
                component: "Text",
                text: "Settings Saved!",
              },
            ],
          },
        },
      },
      {
        delay: 2000,
        message: {
          version: "v0.9",
          updateComponents: {
            surfaceId: "settings-demo",
            components: [
              {
                id: "save-btn-text",
                component: "Text",
                text: "Save Settings",
              },
            ],
          },
        },
      },
    ];
    return createA2UIStream(confirmMessages);
  }

  return new Response("OK");
}
