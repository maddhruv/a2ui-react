import { A2UIMessage } from "@/lib/a2ui";
import { createA2UIStream } from "../utils";

const CATALOG_ID = "https://a2ui.org/specification/v0_9/basic_catalog.json";

function step1Messages(): Array<{ message: A2UIMessage; delay?: number }> {
  return [
    {
      message: {
        version: "v0.9",
        createSurface: { surfaceId: "onboard-demo", catalogId: CATALOG_ID },
      },
    },
    {
      message: {
        version: "v0.9",
        updateDataModel: {
          surfaceId: "onboard-demo",
          path: "/prefs",
          value: { role: "Developer", newsletter: false, notificationFrequency: 5 },
        },
      },
    },
    {
      delay: 150,
      message: {
        version: "v0.9",
        updateComponents: {
          surfaceId: "onboard-demo",
          components: [
            {
              id: "root",
              component: "Column",
              children: ["step-ind-row", "step-card"],
              gap: 4,
            },
            {
              id: "step-ind-row",
              component: "Row",
              children: ["step-ind-1", "step-ind-2", "step-ind-3"],
              align: "center",
              gap: 2,
            },
            {
              id: "step-ind-1",
              component: "Icon",
              name: "circle-dot",
              size: 16,
              color: "#2563eb",
            },
            {
              id: "step-ind-2",
              component: "Icon",
              name: "circle",
              size: 16,
              color: "#d1d5db",
            },
            {
              id: "step-ind-3",
              component: "Icon",
              name: "circle",
              size: 16,
              color: "#d1d5db",
            },
            {
              id: "step-card",
              component: "Card",
              subtitle: "We are excited to have you on board",
              child: "step1-content",
            },
            {
              id: "step1-content",
              component: "Column",
              children: ["step-header-row", "step1-desc", "step1-btn"],
              gap: 4,
            },
            {
              id: "step-header-row",
              component: "Row",
              children: ["step-header-icon", "step-header-text"],
              align: "center",
              gap: 2,
            },
            {
              id: "step-header-icon",
              component: "Icon",
              name: "rocket",
              size: 20,
              color: "#2563eb",
            },
            {
              id: "step-header-text",
              component: "Text",
              text: "Welcome to the Platform",
              variant: "h3",
            },
            {
              id: "step1-desc",
              component: "Text",
              text: "This quick setup wizard will help you personalise your experience. It only takes a couple of minutes and you can always update your preferences later in Settings.",
              variant: "body",
            },
            {
              id: "step1-btn",
              component: "Button",
              child: "step1-btn-text",
              action: { event: { name: "next_step", context: { step: 1 } } },
            },
            { id: "step1-btn-text", component: "Text", text: "Get Started" },
          ],
        },
      },
    },
  ];
}

function step2Components(): Array<{ message: A2UIMessage; delay?: number }> {
  return [
    {
      message: {
        version: "v0.9",
        updateComponents: {
          surfaceId: "onboard-demo",
          components: [
            {
              id: "root",
              component: "Column",
              children: ["step-ind-row", "step-card"],
              gap: 4,
            },
            {
              id: "step-ind-row",
              component: "Row",
              children: ["step-ind-1", "step-ind-2", "step-ind-3"],
              align: "center",
              gap: 2,
            },
            {
              id: "step-ind-1",
              component: "Icon",
              name: "check-circle",
              size: 16,
              color: "#16a34a",
            },
            {
              id: "step-ind-2",
              component: "Icon",
              name: "circle-dot",
              size: 16,
              color: "#2563eb",
            },
            {
              id: "step-ind-3",
              component: "Icon",
              name: "circle",
              size: 16,
              color: "#d1d5db",
            },
            {
              id: "step-card",
              component: "Card",
              subtitle: "Tell us a bit about yourself",
              child: "step2-content",
            },
            {
              id: "step2-content",
              component: "Column",
              children: ["step-header-row", "role-picker", "newsletter-check", "notif-slider", "step2-btn"],
              gap: 4,
            },
            {
              id: "step-header-row",
              component: "Row",
              children: ["step-header-icon", "step-header-text"],
              align: "center",
              gap: 2,
            },
            {
              id: "step-header-icon",
              component: "Icon",
              name: "settings",
              size: 20,
              color: "#2563eb",
            },
            {
              id: "step-header-text",
              component: "Text",
              text: "Set Your Preferences",
              variant: "h3",
            },
            {
              id: "role-picker",
              component: "ChoicePicker",
              label: "What best describes your role?",
              value: { path: "/prefs/role" },
              options: [
                { label: "Developer", value: "developer" },
                { label: "Designer", value: "designer" },
                { label: "Manager", value: "manager" },
                { label: "Other", value: "other" },
              ],
            },
            {
              id: "newsletter-check",
              component: "CheckBox",
              label: "Subscribe to product updates and newsletter",
              value: { path: "/prefs/newsletter" },
            },
            {
              id: "notif-slider",
              component: "Slider",
              label: "Notification frequency (1 = minimal, 10 = all)",
              value: { path: "/prefs/notificationFrequency" },
              min: 1,
              max: 10,
              step: 1,
            },
            {
              id: "step2-btn",
              component: "Button",
              child: "step2-btn-text",
              action: {
                event: {
                  name: "next_step",
                  context: {
                    step: 2,
                    role: { path: "/prefs/role" },
                    newsletter: { path: "/prefs/newsletter" },
                    notificationFrequency: { path: "/prefs/notificationFrequency" },
                  },
                },
              },
            },
            { id: "step2-btn-text", component: "Text", text: "Continue" },
          ],
        },
      },
    },
  ];
}

function step3Components(): Array<{ message: A2UIMessage; delay?: number }> {
  return [
    {
      message: {
        version: "v0.9",
        updateComponents: {
          surfaceId: "onboard-demo",
          components: [
            {
              id: "root",
              component: "Column",
              children: ["step-ind-row", "step-card"],
              gap: 4,
            },
            {
              id: "step-ind-row",
              component: "Row",
              children: ["step-ind-1", "step-ind-2", "step-ind-3"],
              align: "center",
              gap: 2,
            },
            {
              id: "step-ind-1",
              component: "Icon",
              name: "check-circle",
              size: 16,
              color: "#16a34a",
            },
            {
              id: "step-ind-2",
              component: "Icon",
              name: "check-circle",
              size: 16,
              color: "#16a34a",
            },
            {
              id: "step-ind-3",
              component: "Icon",
              name: "circle-dot",
              size: 16,
              color: "#2563eb",
            },
            {
              id: "step-card",
              component: "Card",
              subtitle: "Your account is ready to use",
              child: "step3-content",
            },
            {
              id: "step3-content",
              component: "Column",
              children: ["step-header-row", "step3-desc", "step3-btn"],
              gap: 4,
            },
            {
              id: "step-header-row",
              component: "Row",
              children: ["step-header-icon", "step-header-text"],
              align: "center",
              gap: 2,
            },
            {
              id: "step-header-icon",
              component: "Icon",
              name: "party-popper",
              size: 20,
              color: "#16a34a",
            },
            {
              id: "step-header-text",
              component: "Text",
              text: "You are all set!",
              variant: "h3",
            },
            {
              id: "step3-desc",
              component: "Text",
              text: "Congratulations! Your preferences have been saved. You can explore all features from your dashboard. Welcome aboard - we hope you enjoy the experience!",
              variant: "body",
            },
            {
              id: "step3-btn",
              component: "Button",
              child: "step3-btn-text",
              action: { event: { name: "complete", context: {} } },
            },
            { id: "step3-btn-text", component: "Text", text: "Go to Dashboard" },
          ],
        },
      },
    },
  ];
}

export async function GET() {
  return createA2UIStream(step1Messages());
}

export async function POST(request: Request) {
  const event = await request.json();

  if (event.name === "next_step") {
    const step = event.context?.step as number;
    if (step === 1) {
      return createA2UIStream(step2Components());
    }
    if (step === 2) {
      return createA2UIStream(step3Components());
    }
  }

  if (event.name === "complete") {
    const doneMessages: Array<{ message: A2UIMessage; delay?: number }> = [
      {
        message: {
          version: "v0.9",
          updateComponents: {
            surfaceId: "onboard-demo",
            components: [
              {
                id: "root",
                component: "Column",
                children: ["done-card"],
                gap: 4,
              },
              {
                id: "done-card",
                component: "Card",
                title: "Welcome to the Dashboard",
                subtitle: "Setup complete",
                child: "done-text",
              },
              {
                id: "done-text",
                component: "Text",
                text: "Redirecting you to the main dashboard...",
                variant: "body",
              },
            ],
          },
        },
      },
    ];
    return createA2UIStream(doneMessages);
  }

  return new Response("OK");
}
