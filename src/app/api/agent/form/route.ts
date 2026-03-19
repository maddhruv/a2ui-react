import { A2UIMessage } from "@/lib/a2ui";
import { createA2UIStream } from "../utils";

const CATALOG_ID = "https://a2ui.org/specification/v0_9/basic_catalog.json";

const formMessages: Array<{ message: A2UIMessage; delay?: number }> = [
  {
    message: {
      version: "v0.9",
      createSurface: { surfaceId: "form-demo", catalogId: CATALOG_ID },
    },
  },
  {
    message: {
      version: "v0.9",
      updateDataModel: {
        surfaceId: "form-demo",
        path: "/form",
        value: { name: "", email: "", date: "", subscribe: false },
      },
    },
  },
  {
    delay: 200,
    message: {
      version: "v0.9",
      updateComponents: {
        surfaceId: "form-demo",
        components: [
          {
            id: "root",
            component: "Card",
            child: "form-content",
            subtitle: "Fill in the details below to book your table",
          },
          {
            id: "form-content",
            component: "Column",
            children: ["form-header-row", "name-row", "email-row", "date-row", "party-size", "subscribe-check", "divider", "actions"],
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
            name: "utensils",
            size: 20,
            color: "#ea580c",
          },
          {
            id: "form-header-text",
            component: "Text",
            text: "Restaurant Reservation",
            variant: "h4",
          },
          {
            id: "name-row",
            component: "Row",
            children: ["name-icon", "name-field"],
            gap: 2,
            align: "end",
          },
          {
            id: "name-icon",
            component: "Icon",
            name: "user",
            size: 16,
            color: "#6b7280",
          },
          {
            id: "name-field",
            component: "TextField",
            label: "Full Name",
            placeholder: "Enter your name",
            value: { path: "/form/name" },
          },
          {
            id: "email-row",
            component: "Row",
            children: ["email-icon", "email-field"],
            gap: 2,
            align: "end",
          },
          {
            id: "email-icon",
            component: "Icon",
            name: "mail",
            size: 16,
            color: "#6b7280",
          },
          {
            id: "email-field",
            component: "TextField",
            label: "Email",
            placeholder: "you@example.com",
            value: { path: "/form/email" },
            variant: "email",
          },
          {
            id: "date-row",
            component: "Row",
            children: ["date-icon", "date-field"],
            gap: 2,
            align: "end",
          },
          {
            id: "date-icon",
            component: "Icon",
            name: "calendar",
            size: 16,
            color: "#6b7280",
          },
          {
            id: "date-field",
            component: "DateTimeInput",
            label: "Reservation Date",
            value: { path: "/form/date" },
            variant: "datetime",
          },
          {
            id: "party-size",
            component: "Slider",
            label: "Party Size",
            value: { path: "/form/partySize" },
            min: 1,
            max: 20,
            step: 1,
          },
          {
            id: "subscribe-check",
            component: "CheckBox",
            label: "Subscribe to newsletter",
            value: { path: "/form/subscribe" },
          },
          { id: "divider", component: "Divider" },
          {
            id: "actions",
            component: "Row",
            children: ["submit-btn", "reset-btn"],
            gap: 2,
            justify: "end",
          },
          {
            id: "submit-btn",
            component: "Button",
            child: "submit-text",
            action: {
              event: {
                name: "submit_reservation",
                context: {
                  name: { path: "/form/name" },
                  email: { path: "/form/email" },
                  date: { path: "/form/date" },
                  partySize: { path: "/form/partySize" },
                },
              },
            },
          },
          { id: "submit-text", component: "Text", text: "Book Table" },
          {
            id: "reset-btn",
            component: "Button",
            child: "reset-text",
            variant: "outline",
            action: { event: { name: "reset_form" } },
          },
          { id: "reset-text", component: "Text", text: "Reset" },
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

  if (event.name === "submit_reservation") {
    const confirmMessages: Array<{ message: A2UIMessage; delay?: number }> = [
      {
        message: {
          version: "v0.9",
          updateComponents: {
            surfaceId: "form-demo",
            components: [
              {
                id: "root",
                component: "Card",
                child: "confirm-content",
                title: "Reservation Confirmed!",
                subtitle: "Your table has been booked",
              },
              {
                id: "confirm-content",
                component: "Column",
                children: ["confirm-text", "confirm-details"],
                gap: 3,
              },
              {
                id: "confirm-text",
                component: "Text",
                text: `Thank you, ${event.context?.name || "Guest"}! Your reservation is confirmed.`,
                variant: "body",
              },
              {
                id: "confirm-details",
                component: "Text",
                text: `Party of ${event.context?.partySize || "?"} on ${event.context?.date || "TBD"}`,
                variant: "caption",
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
