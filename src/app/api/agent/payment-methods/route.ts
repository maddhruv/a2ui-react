import { A2UIMessage } from "@/lib/a2ui";
import { createA2UIStream } from "../utils";

const CATALOG_ID = "https://a2ui.org/specification/v0_9/basic_catalog.json";

const paymentCards = [
  { id: "card-visa", type: "Visa", last4: "4242", expiry: "08/26", isDefault: true },
  { id: "card-mc", type: "Mastercard", last4: "8888", expiry: "03/27", isDefault: false },
  { id: "card-amex", type: "Amex", last4: "1234", expiry: "11/25", isDefault: false },
];

function buildMessages(): Array<{ message: A2UIMessage; delay?: number }> {
  return [
    {
      message: {
        version: "v0.9",
        createSurface: { surfaceId: "payments-demo", catalogId: CATALOG_ID },
      },
    },
    {
      delay: 150,
      message: {
        version: "v0.9",
        updateComponents: {
          surfaceId: "payments-demo",
          components: [
            {
              id: "root",
              component: "Column",
              children: ["header-row", "cards-list"],
              gap: 4,
            },
            {
              id: "header-row",
              component: "Row",
              children: ["title-row", "add-btn"],
              justify: "between",
              align: "center",
            },
            {
              id: "title-row",
              component: "Row",
              children: ["title-icon", "title-text"],
              align: "center",
              gap: 2,
            },
            {
              id: "title-icon",
              component: "Icon",
              name: "wallet",
              size: 22,
              color: "#2563eb",
            },
            {
              id: "title-text",
              component: "Text",
              text: "Saved Payment Methods",
              variant: "h2",
            },
            {
              id: "add-btn",
              component: "Button",
              child: "add-btn-text",
              action: { event: { name: "add_card" } },
            },
            { id: "add-btn-text", component: "Text", text: "Add Payment Method" },
            {
              id: "cards-list",
              component: "Column",
              children: paymentCards.map((c) => c.id),
              gap: 3,
            },
            ...paymentCards.flatMap((card) => [
              {
                id: card.id,
                component: "Card" as const,
                subtitle: `Expires ${card.expiry}`,
                child: `${card.id}-card-body`,
              },
              {
                id: `${card.id}-card-body`,
                component: "Column" as const,
                children: [`${card.id}-header-row`, ...(card.isDefault ? [`${card.id}-default-text`] : []), `${card.id}-actions`],
                gap: 2,
              },
              {
                id: `${card.id}-header-row`,
                component: "Row" as const,
                children: [`${card.id}-header-icon`, `${card.id}-header-text`],
                align: "center" as const,
                gap: 2,
              },
              {
                id: `${card.id}-header-icon`,
                component: "Icon" as const,
                name: "credit-card",
                size: 18,
                color: "#2563eb",
              },
              {
                id: `${card.id}-header-text`,
                component: "Text" as const,
                text: `${card.type} **** **** **** ${card.last4}`,
              },
              ...(card.isDefault
                ? [
                    {
                      id: `${card.id}-default-text`,
                      component: "Text" as const,
                      text: "Default",
                      variant: "caption" as const,
                    },
                  ]
                : []),
              {
                id: `${card.id}-actions`,
                component: "Row" as const,
                children: [`${card.id}-expiry-text`, `${card.id}-remove-btn`],
                justify: "between" as const,
                align: "center" as const,
              },
              {
                id: `${card.id}-expiry-text`,
                component: "Text" as const,
                text: card.isDefault ? "Default payment method" : "Click Remove to delete this card",
                variant: "caption" as const,
              },
              {
                id: `${card.id}-remove-btn`,
                component: "Button" as const,
                child: `${card.id}-remove-text`,
                variant: "outline" as const,
                action: {
                  event: {
                    name: "remove_card",
                    context: { cardId: card.id, cardType: card.type, last4: card.last4 },
                  },
                },
              },
              {
                id: `${card.id}-remove-text`,
                component: "Text" as const,
                text: "Remove",
              },
            ]),
          ],
        },
      },
    },
  ];
}

export async function GET() {
  return createA2UIStream(buildMessages());
}

export async function POST(request: Request) {
  const event = await request.json();

  if (event.name === "remove_card") {
    const { cardType, last4 } = event.context ?? {};
    const confirmMessages: Array<{ message: A2UIMessage; delay?: number }> = [
      {
        message: {
          version: "v0.9",
          updateComponents: {
            surfaceId: "payments-demo",
            components: [
              {
                id: "root",
                component: "Column",
                children: ["header-row", "remove-confirmation"],
                gap: 4,
              },
              {
                id: "remove-confirmation",
                component: "Card",
                title: "Card Removed",
                child: "remove-confirm-text",
              },
              {
                id: "remove-confirm-text",
                component: "Text",
                text: `Your ${cardType ?? "card"} ending in ${last4 ?? "****"} has been removed successfully.`,
                variant: "body",
              },
            ],
          },
        },
      },
    ];
    return createA2UIStream(confirmMessages);
  }

  if (event.name === "add_card") {
    const addMessages: Array<{ message: A2UIMessage; delay?: number }> = [
      {
        message: {
          version: "v0.9",
          updateComponents: {
            surfaceId: "payments-demo",
            components: [
              {
                id: "root",
                component: "Column",
                children: ["header-row", "add-card-form"],
                gap: 4,
              },
              {
                id: "add-card-form",
                component: "Card",
                title: "Add New Payment Method",
                subtitle: "Enter your card details below",
                child: "add-card-fields",
              },
              {
                id: "add-card-fields",
                component: "Column",
                children: ["card-number-field", "card-expiry-field", "card-cvv-field", "add-card-btn"],
                gap: 3,
              },
              {
                id: "card-number-field",
                component: "TextField",
                label: "Card Number",
                placeholder: "1234 5678 9012 3456",
                value: { path: "/newCard/number" },
              },
              {
                id: "card-expiry-field",
                component: "TextField",
                label: "Expiry Date",
                placeholder: "MM/YY",
                value: { path: "/newCard/expiry" },
              },
              {
                id: "card-cvv-field",
                component: "TextField",
                label: "CVV",
                placeholder: "123",
                value: { path: "/newCard/cvv" },
              },
              {
                id: "add-card-btn",
                component: "Button",
                child: "add-card-btn-text",
                action: { event: { name: "save_card", context: { number: { path: "/newCard/number" }, expiry: { path: "/newCard/expiry" } } } },
              },
              { id: "add-card-btn-text", component: "Text", text: "Save Card" },
            ],
          },
        },
      },
    ];
    return createA2UIStream(addMessages);
  }

  return new Response("OK");
}
