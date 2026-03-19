import { A2UIMessage } from "@/lib/a2ui";
import { createA2UIStream } from "../utils";

const CATALOG_ID = "https://a2ui.org/specification/v0_9/basic_catalog.json";

function buildStep1Messages(): Array<{ message: A2UIMessage; delay?: number }> {
  return [
    {
      message: {
        version: "v0.9",
        updateComponents: {
          surfaceId: "wizard-demo",
          components: [
            {
              id: "root",
              component: "Card",
              child: "wizard-layout",
              title: "Create Account",
              subtitle: "Complete all steps to finish setup",
            },
            {
              id: "wizard-layout",
              component: "Column",
              children: ["step-ind-row", "divider-top", "step-content", "divider-bottom", "step-nav"],
              gap: 4,
            },
            {
              id: "step-ind-row",
              component: "Row",
              children: ["step-ind-1", "step-ind-2", "step-ind-3"],
              gap: 2,
            },
            { id: "step-ind-1", component: "Icon", name: "circle-dot", size: 16, color: "#2563eb" },
            { id: "step-ind-2", component: "Icon", name: "circle", size: 16, color: "#d1d5db" },
            { id: "step-ind-3", component: "Icon", name: "circle", size: 16, color: "#d1d5db" },
            { id: "divider-top", component: "Divider" },
            {
              id: "step-content",
              component: "Column",
              children: ["step-title-row", "first-name-field", "last-name-field", "email-field"],
              gap: 3,
            },
            {
              id: "step-title-row",
              component: "Row",
              children: ["step-title-icon", "step-title"],
              gap: 2,
            },
            { id: "step-title-icon", component: "Icon", name: "user", size: 18, color: "#2563eb" },
            {
              id: "step-title",
              component: "Text",
              text: "Personal Information",
              variant: "h4",
            },
            {
              id: "first-name-field",
              component: "TextField",
              label: "First Name",
              placeholder: "Enter your first name",
              value: { path: "/wizard/firstName" },
            },
            {
              id: "last-name-field",
              component: "TextField",
              label: "Last Name",
              placeholder: "Enter your last name",
              value: { path: "/wizard/lastName" },
            },
            {
              id: "email-field",
              component: "TextField",
              label: "Email",
              placeholder: "you@example.com",
              value: { path: "/wizard/email" },
              variant: "email",
            },
            { id: "divider-bottom", component: "Divider" },
            {
              id: "step-nav",
              component: "Row",
              children: ["next-btn"],
              gap: 2,
              justify: "end",
            },
            {
              id: "next-btn",
              component: "Button",
              child: "next-btn-text",
              action: {
                event: {
                  name: "next_step",
                  context: {
                    currentStep: 1,
                    firstName: { path: "/wizard/firstName" },
                    lastName: { path: "/wizard/lastName" },
                    email: { path: "/wizard/email" },
                  },
                },
              },
            },
            { id: "next-btn-text", component: "Text", text: "Next" },
          ],
        },
      },
    },
  ];
}

function buildStep2Messages(): Array<{ message: A2UIMessage; delay?: number }> {
  return [
    {
      message: {
        version: "v0.9",
        updateComponents: {
          surfaceId: "wizard-demo",
          components: [
            {
              id: "root",
              component: "Card",
              child: "wizard-layout",
              title: "Create Account",
              subtitle: "Complete all steps to finish setup",
            },
            {
              id: "wizard-layout",
              component: "Column",
              children: ["step-ind-row", "divider-top", "step-content", "divider-bottom", "step-nav"],
              gap: 4,
            },
            {
              id: "step-ind-row",
              component: "Row",
              children: ["step-ind-1", "step-ind-2", "step-ind-3"],
              gap: 2,
            },
            { id: "step-ind-1", component: "Icon", name: "check-circle", size: 16, color: "#16a34a" },
            { id: "step-ind-2", component: "Icon", name: "circle-dot", size: 16, color: "#2563eb" },
            { id: "step-ind-3", component: "Icon", name: "circle", size: 16, color: "#d1d5db" },
            { id: "divider-top", component: "Divider" },
            {
              id: "step-content",
              component: "Column",
              children: ["step-title-row", "street-field", "city-field", "zip-field"],
              gap: 3,
            },
            {
              id: "step-title-row",
              component: "Row",
              children: ["step-title-icon", "step-title"],
              gap: 2,
            },
            { id: "step-title-icon", component: "Icon", name: "map-pin", size: 18, color: "#2563eb" },
            {
              id: "step-title",
              component: "Text",
              text: "Address",
              variant: "h4",
            },
            {
              id: "street-field",
              component: "TextField",
              label: "Street",
              placeholder: "123 Main St",
              value: { path: "/wizard/street" },
            },
            {
              id: "city-field",
              component: "TextField",
              label: "City",
              placeholder: "San Francisco",
              value: { path: "/wizard/city" },
            },
            {
              id: "zip-field",
              component: "TextField",
              label: "ZIP Code",
              placeholder: "94105",
              value: { path: "/wizard/zip" },
            },
            { id: "divider-bottom", component: "Divider" },
            {
              id: "step-nav",
              component: "Row",
              children: ["back-btn", "next-btn"],
              gap: 2,
              justify: "end",
            },
            {
              id: "back-btn",
              component: "Button",
              child: "back-btn-text",
              variant: "outline",
              action: { event: { name: "prev_step", context: { currentStep: 2 } } },
            },
            { id: "back-btn-text", component: "Text", text: "Back" },
            {
              id: "next-btn",
              component: "Button",
              child: "next-btn-text",
              action: {
                event: {
                  name: "next_step",
                  context: {
                    currentStep: 2,
                    street: { path: "/wizard/street" },
                    city: { path: "/wizard/city" },
                    zip: { path: "/wizard/zip" },
                  },
                },
              },
            },
            { id: "next-btn-text", component: "Text", text: "Next" },
          ],
        },
      },
    },
  ];
}

function buildStep3Messages(): Array<{ message: A2UIMessage; delay?: number }> {
  return [
    {
      message: {
        version: "v0.9",
        updateComponents: {
          surfaceId: "wizard-demo",
          components: [
            {
              id: "root",
              component: "Card",
              child: "wizard-layout",
              title: "Create Account",
              subtitle: "Complete all steps to finish setup",
            },
            {
              id: "wizard-layout",
              component: "Column",
              children: ["step-ind-row", "divider-top", "step-content", "divider-bottom", "step-nav"],
              gap: 4,
            },
            {
              id: "step-ind-row",
              component: "Row",
              children: ["step-ind-1", "step-ind-2", "step-ind-3"],
              gap: 2,
            },
            { id: "step-ind-1", component: "Icon", name: "check-circle", size: 16, color: "#16a34a" },
            { id: "step-ind-2", component: "Icon", name: "check-circle", size: 16, color: "#16a34a" },
            { id: "step-ind-3", component: "Icon", name: "circle-dot", size: 16, color: "#2563eb" },
            { id: "divider-top", component: "Divider" },
            {
              id: "step-content",
              component: "Column",
              children: ["step-title-row", "review-name", "review-email", "review-address"],
              gap: 3,
            },
            {
              id: "step-title-row",
              component: "Row",
              children: ["step-title-icon", "step-title"],
              gap: 2,
            },
            { id: "step-title-icon", component: "Icon", name: "check-square", size: 18, color: "#2563eb" },
            {
              id: "step-title",
              component: "Text",
              text: "Review & Confirm",
              variant: "h4",
            },
            {
              id: "review-name",
              component: "Text",
              text: "Name",
              variant: "h5",
            },
            {
              id: "review-email",
              component: "Text",
              text: "Email",
              variant: "h5",
            },
            {
              id: "review-address",
              component: "Text",
              text: "Address",
              variant: "h5",
            },
            { id: "divider-bottom", component: "Divider" },
            {
              id: "step-nav",
              component: "Row",
              children: ["back-btn", "submit-btn"],
              gap: 2,
              justify: "end",
            },
            {
              id: "back-btn",
              component: "Button",
              child: "back-btn-text",
              variant: "outline",
              action: { event: { name: "prev_step", context: { currentStep: 3 } } },
            },
            { id: "back-btn-text", component: "Text", text: "Back" },
            {
              id: "submit-btn",
              component: "Button",
              child: "submit-btn-text",
              action: {
                event: {
                  name: "submit_wizard",
                  context: {
                    firstName: { path: "/wizard/firstName" },
                    lastName: { path: "/wizard/lastName" },
                    email: { path: "/wizard/email" },
                    street: { path: "/wizard/street" },
                    city: { path: "/wizard/city" },
                    zip: { path: "/wizard/zip" },
                  },
                },
              },
            },
            { id: "submit-btn-text", component: "Text", text: "Submit" },
          ],
        },
      },
    },
  ];
}

const initMessages: Array<{ message: A2UIMessage; delay?: number }> = [
  {
    message: {
      version: "v0.9",
      createSurface: { surfaceId: "wizard-demo", catalogId: CATALOG_ID },
    },
  },
  {
    message: {
      version: "v0.9",
      updateDataModel: {
        surfaceId: "wizard-demo",
        path: "/wizard",
        value: {
          firstName: "",
          lastName: "",
          email: "",
          street: "",
          city: "",
          zip: "",
        },
      },
    },
  },
  { delay: 200, ...buildStep1Messages()[0] },
];

export async function GET() {
  return createA2UIStream(initMessages);
}

export async function POST(request: Request) {
  const event = await request.json();

  if (event.name === "next_step") {
    const currentStep = event.context?.currentStep as number;
    if (currentStep === 1) {
      return createA2UIStream(buildStep2Messages());
    }
    if (currentStep === 2) {
      return createA2UIStream(buildStep3Messages());
    }
  }

  if (event.name === "prev_step") {
    const currentStep = event.context?.currentStep as number;
    if (currentStep === 2) {
      return createA2UIStream(buildStep1Messages());
    }
    if (currentStep === 3) {
      return createA2UIStream(buildStep2Messages());
    }
  }

  if (event.name === "submit_wizard") {
    const firstName = (event.context?.firstName as string) || "";
    const lastName = (event.context?.lastName as string) || "";
    const city = (event.context?.city as string) || "";
    const successMessages: Array<{ message: A2UIMessage; delay?: number }> = [
      {
        message: {
          version: "v0.9",
          updateComponents: {
            surfaceId: "wizard-demo",
            components: [
              {
                id: "root",
                component: "Card",
                child: "success-layout",
                title: "Account Created!",
                subtitle: "Welcome to the platform",
              },
              {
                id: "success-layout",
                component: "Column",
                children: ["success-text", "success-detail"],
                gap: 3,
              },
              {
                id: "success-text",
                component: "Text",
                text: `Thanks, ${[firstName, lastName].filter(Boolean).join(" ") || "there"}! Your account has been created.`,
                variant: "body",
              },
              {
                id: "success-detail",
                component: "Text",
                text: city ? `Welcome from ${city}!` : "Setup complete.",
                variant: "caption",
              },
            ],
          },
        },
      },
    ];
    return createA2UIStream(successMessages);
  }

  return new Response("OK");
}
