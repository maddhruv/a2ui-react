import { A2UIMessage } from "@/lib/a2ui";
import { createA2UIStream } from "../utils";

const CATALOG_ID = "https://a2ui.org/specification/v0_9/basic_catalog.json";

const formMessages: Array<{ message: A2UIMessage; delay?: number }> = [
  {
    message: {
      version: "v0.9",
      createSurface: { surfaceId: "adv-form-demo", catalogId: CATALOG_ID },
    },
  },
  {
    message: {
      version: "v0.9",
      updateDataModel: {
        surfaceId: "adv-form-demo",
        path: "/profile",
        value: {
          firstName: "",
          lastName: "",
          email: "",
          bio: "",
          role: "",
          experience: 3,
          notifications: true,
          newsletter: false,
        },
      },
    },
  },
  {
    delay: 200,
    message: {
      version: "v0.9",
      updateComponents: {
        surfaceId: "adv-form-demo",
        components: [
          {
            id: "root",
            component: "Card",
            child: "form-layout",
            subtitle: "Fill in your details to set up your developer profile.",
          },
          {
            id: "form-layout",
            component: "Column",
            children: ["form-header-row", "name-row", "email-field", "role-picker", "exp-section-row", "experience-slider", "bio-field", "divider-1", "prefs-section-row", "notify-check", "newsletter-check", "divider-2", "actions-row"],
            gap: 4,
          },
          {
            id: "form-header-row",
            component: "Row",
            children: ["form-header-icon", "form-header-text"],
            gap: 2,
          },
          {
            id: "form-header-icon",
            component: "Icon",
            name: "user-plus",
            size: 20,
            color: "#2563eb",
          },
          {
            id: "form-header-text",
            component: "Text",
            text: "Create Profile",
            variant: "h4",
          },
          {
            id: "name-row",
            component: "Row",
            children: ["first-name", "last-name"],
            gap: 3,
          },
          {
            id: "first-name",
            component: "TextField",
            label: "First Name",
            placeholder: "Alice",
            value: { path: "/profile/firstName" },
          },
          {
            id: "last-name",
            component: "TextField",
            label: "Last Name",
            placeholder: "Chen",
            value: { path: "/profile/lastName" },
          },
          {
            id: "email-field",
            component: "TextField",
            label: "Email Address",
            placeholder: "alice@example.com",
            value: { path: "/profile/email" },
            variant: "email",
          },
          {
            id: "role-picker",
            component: "ChoicePicker",
            label: "Primary Role",
            value: { path: "/profile/role" },
            options: [
              { label: "Frontend Engineer", value: "frontend" },
              { label: "Backend Engineer", value: "backend" },
              { label: "Full Stack Engineer", value: "fullstack" },
              { label: "DevOps / SRE", value: "devops" },
              { label: "Product Manager", value: "pm" },
              { label: "Designer", value: "designer" },
            ],
          },
          {
            id: "exp-section-row",
            component: "Row",
            children: ["exp-section-icon", "exp-section-text"],
            gap: 2,
          },
          {
            id: "exp-section-icon",
            component: "Icon",
            name: "briefcase",
            size: 16,
          },
          {
            id: "exp-section-text",
            component: "Text",
            text: "Experience",
            variant: "h5",
          },
          {
            id: "experience-slider",
            component: "Slider",
            label: "Years of Experience",
            value: { path: "/profile/experience" },
            min: 0,
            max: 20,
            step: 1,
          },
          {
            id: "bio-field",
            component: "TextField",
            label: "Bio",
            placeholder: "Tell us about yourself...",
            value: { path: "/profile/bio" },
            variant: "multiline",
          },
          { id: "divider-1", component: "Divider" },
          {
            id: "prefs-section-row",
            component: "Row",
            children: ["prefs-section-icon", "prefs-section-text"],
            gap: 2,
          },
          {
            id: "prefs-section-icon",
            component: "Icon",
            name: "bell",
            size: 16,
          },
          {
            id: "prefs-section-text",
            component: "Text",
            text: "Preferences",
            variant: "h5",
          },
          {
            id: "notify-check",
            component: "CheckBox",
            label: "Enable email notifications",
            value: { path: "/profile/notifications" },
          },
          {
            id: "newsletter-check",
            component: "CheckBox",
            label: "Subscribe to weekly newsletter",
            value: { path: "/profile/newsletter" },
          },
          { id: "divider-2", component: "Divider" },
          {
            id: "actions-row",
            component: "Row",
            children: ["cancel-btn", "submit-btn"],
            gap: 2,
            justify: "end",
          },
          {
            id: "cancel-btn",
            component: "Button",
            child: "cancel-text",
            variant: "outline",
            action: { event: { name: "cancel" } },
          },
          { id: "cancel-text", component: "Text", text: "Cancel" },
          {
            id: "submit-btn",
            component: "Button",
            child: "submit-text",
            action: {
              event: {
                name: "create_profile",
                context: {
                  firstName: { path: "/profile/firstName" },
                  lastName: { path: "/profile/lastName" },
                  email: { path: "/profile/email" },
                  role: { path: "/profile/role" },
                  experience: { path: "/profile/experience" },
                  bio: { path: "/profile/bio" },
                },
              },
            },
          },
          { id: "submit-text", component: "Text", text: "Create Profile" },
        ],
      },
    },
  },
];

export async function GET() {
  return createA2UIStream(formMessages);
}

export async function POST(request: Request) {
  const event = await request.json();

  if (event.name === "create_profile") {
    const name = [event.context?.firstName, event.context?.lastName].filter(Boolean).join(" ") || "User";
    const confirmMessages: Array<{ message: A2UIMessage; delay?: number }> = [
      {
        message: {
          version: "v0.9",
          updateComponents: {
            surfaceId: "adv-form-demo",
            components: [
              {
                id: "root",
                component: "Card",
                child: "success-layout",
                title: "Profile Created!",
                subtitle: `Welcome aboard, ${name}.`,
              },
              {
                id: "success-layout",
                component: "Column",
                children: ["success-text", "success-detail", "back-btn"],
                gap: 3,
              },
              {
                id: "success-text",
                component: "Text",
                text: `Your ${event.context?.role || "developer"} profile has been set up with ${event.context?.experience || 0} years of experience.`,
                variant: "body",
              },
              {
                id: "success-detail",
                component: "Text",
                text: event.context?.email ? `Confirmation sent to ${event.context.email}` : "Check your email for next steps.",
                variant: "caption",
              },
              {
                id: "back-btn",
                component: "Button",
                child: "back-text",
                variant: "outline",
                action: { event: { name: "go_back" } },
              },
              { id: "back-text", component: "Text", text: "Back to Form" },
            ],
          },
        },
      },
    ];
    return createA2UIStream(confirmMessages);
  }

  return new Response("OK");
}
