import { A2UIComponent, A2UIMessage } from "@/lib/a2ui";
import { createA2UIStream } from "../utils";

const CATALOG_ID = "https://a2ui.org/specification/v0_9/basic_catalog.json";

const cartItems = [
  { id: "item-1", name: "Laptop", price: "$999", quantity: 1 },
  { id: "item-2", name: "Headphones", price: "$199", quantity: 2 },
  { id: "item-3", name: "Keyboard", price: "$79", quantity: 1 },
];

const getMessages = (): Array<{ message: A2UIMessage; delay?: number }> => [
  {
    message: {
      version: "v0.9",
      createSurface: { surfaceId: "cart-demo", catalogId: CATALOG_ID },
    },
  },
  {
    message: {
      version: "v0.9",
      updateDataModel: {
        surfaceId: "cart-demo",
        path: "/cart",
        value: {
          subtotal: "$1,277",
          tax: "$102.16",
          total: "$1,379.16",
        },
      },
    },
  },
  {
    delay: 150,
    message: {
      version: "v0.9",
      updateComponents: {
        surfaceId: "cart-demo",
        components: [
          {
            id: "root",
            component: "Column",
            children: [
              "cart-title",
              ...cartItems.map((item) => item.id),
              "cart-divider",
              "cart-summary",
              "checkout-btn",
            ],
            gap: 3,
          },
          {
            id: "cart-title",
            component: "Row",
            children: ["cart-title-icon", "cart-title-text"],
            gap: 2,
            align: "center",
          },
          {
            id: "cart-title-icon",
            component: "Icon",
            name: "shopping-cart",
            size: 24,
            color: "#2563eb",
          },
          {
            id: "cart-title-text",
            component: "Text",
            text: "Shopping Cart",
            variant: "h2",
          },
          ...cartItems.flatMap((item): A2UIComponent[] => [
            {
              id: item.id,
              component: "Card" as const,
              title: item.name,
              child: `${item.id}-body`,
            },
            {
              id: `${item.id}-img`,
              component: "Image" as const,
              src: `https://picsum.photos/seed/cart-${item.id}/80/80`,
              width: 80,
              height: 80,
            },
            {
              id: `${item.id}-body`,
              component: "Row" as const,
              children: [`${item.id}-img`, `${item.id}-price`, `${item.id}-qty`, `${item.id}-remove`],
              justify: "between" as const,
              align: "center" as const,
            },
            {
              id: `${item.id}-price`,
              component: "Text" as const,
              text: item.price,
              variant: "h4" as const,
            },
            {
              id: `${item.id}-qty`,
              component: "Text" as const,
              text: `Qty: ${item.quantity}`,
              variant: "body" as const,
            },
            {
              id: `${item.id}-remove`,
              component: "Button" as const,
              child: `${item.id}-remove-text`,
              variant: "outline" as const,
              action: {
                event: { name: "remove_item", context: { itemId: item.id, product: item.name } },
              },
            },
            {
              id: `${item.id}-remove-text`,
              component: "Text" as const,
              text: "Remove",
            },
          ]),
          {
            id: "cart-divider",
            component: "Divider",
          },
          {
            id: "cart-summary",
            component: "Column",
            children: ["subtotal-row", "tax-row", "summary-divider", "total-row"],
            gap: 2,
          },
          {
            id: "subtotal-row",
            component: "Row",
            children: ["subtotal-label", "subtotal-value"],
            justify: "between",
          },
          {
            id: "subtotal-label",
            component: "Text",
            text: "Subtotal",
            variant: "body",
          },
          {
            id: "subtotal-value",
            component: "Text",
            text: { path: "/cart/subtotal" },
            variant: "body",
          },
          {
            id: "tax-row",
            component: "Row",
            children: ["tax-label", "tax-value"],
            justify: "between",
          },
          {
            id: "tax-label",
            component: "Text",
            text: "Tax",
            variant: "body",
          },
          {
            id: "tax-value",
            component: "Text",
            text: { path: "/cart/tax" },
            variant: "body",
          },
          {
            id: "summary-divider",
            component: "Divider",
          },
          {
            id: "total-row",
            component: "Row",
            children: ["total-label", "total-value"],
            justify: "between",
          },
          {
            id: "total-label",
            component: "Text",
            text: "Total",
            variant: "h3",
          },
          {
            id: "total-value",
            component: "Text",
            text: { path: "/cart/total" },
            variant: "h3",
          },
          {
            id: "checkout-btn",
            component: "Button",
            child: "checkout-btn-text",
            action: { event: { name: "checkout" } },
          },
          {
            id: "checkout-btn-text",
            component: "Text",
            text: "Checkout",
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

  if (event.name === "remove_item") {
    const confirmMessages: Array<{ message: A2UIMessage; delay?: number }> = [
      {
        message: {
          version: "v0.9",
          updateComponents: {
            surfaceId: "cart-demo",
            components: [
              {
                id: event.context?.itemId,
                component: "Card",
                title: `${event.context?.product} - Removed`,
                subtitle: "This item has been removed from your cart",
                child: `${event.context?.itemId}-body`,
              },
            ],
          },
        },
      },
    ];
    return createA2UIStream(confirmMessages);
  }

  if (event.name === "checkout") {
    const checkoutMessages: Array<{ message: A2UIMessage; delay?: number }> = [
      {
        message: {
          version: "v0.9",
          updateComponents: {
            surfaceId: "cart-demo",
            components: [
              {
                id: "root",
                component: "Column",
                children: ["checkout-success"],
                gap: 3,
              },
              {
                id: "checkout-success",
                component: "Card",
                title: "Order Placed!",
                subtitle: "Thank you for your purchase",
                child: "checkout-success-body",
              },
              {
                id: "checkout-success-body",
                component: "Text",
                text: "Your order has been confirmed and will be delivered within 3-5 business days.",
                variant: "body",
              },
            ],
          },
        },
      },
    ];
    return createA2UIStream(checkoutMessages);
  }

  return new Response("OK");
}
