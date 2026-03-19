import { A2UIMessage } from "@/lib/a2ui";
import { createA2UIStream } from "../utils";

const CATALOG_ID = "https://a2ui.org/specification/v0_9/basic_catalog.json";

const products = [
  { name: "Wireless Headphones", price: "$79.99", desc: "Premium noise-cancelling", category: "Audio" },
  { name: "Mechanical Keyboard", price: "$129.99", desc: "Cherry MX switches", category: "Peripherals" },
  { name: "USB-C Hub", price: "$49.99", desc: "7-in-1 multiport adapter", category: "Accessories" },
  { name: "Webcam Pro", price: "$89.99", desc: "4K with autofocus", category: "Electronics" },
  { name: "Desk Lamp", price: "$39.99", desc: "LED with 5 brightness levels", category: "Home Office" },
];

export async function GET() {
  const messages: Array<{ message: A2UIMessage; delay?: number }> = [
    {
      message: {
        version: "v0.9",
        createSurface: { surfaceId: "cards-demo", catalogId: CATALOG_ID },
      },
    },
    {
      delay: 100,
      message: {
        version: "v0.9",
        updateComponents: {
          surfaceId: "cards-demo",
          components: [
            { id: "title", component: "Text", text: "Product Catalog", variant: "h2" },
            {
              id: "product-list",
              component: "Column",
              children: ["title", ...products.map((_, i) => `card-${i}`)],
              gap: 3,
            },
          ],
        },
      },
    },
  ];

  // Stream each card with a delay to demonstrate progressive rendering
  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    messages.push({
      delay: 300,
      message: {
        version: "v0.9",
        updateComponents: {
          surfaceId: "cards-demo",
          components: [
            {
              id: `card-${i}`,
              component: "Card",
              child: `card-${i}-body`,
            },
            {
              id: `card-${i}-body`,
              component: "Column",
              children: [
                `card-${i}-img`,
                `card-${i}-category`,
                `card-${i}-name`,
                `card-${i}-stars`,
                `card-${i}-content`,
              ],
              gap: 2,
            },
            {
              id: `card-${i}-img`,
              component: "Image",
              src: `https://picsum.photos/seed/product-${i}/400/200`,
              width: 400,
              height: 200,
            },
            {
              id: `card-${i}-category`,
              component: "Text",
              text: p.category,
              variant: "caption",
            },
            {
              id: `card-${i}-name`,
              component: "Text",
              text: p.name,
              variant: "h4",
            },
            {
              id: `card-${i}-stars`,
              component: "Row",
              children: Array.from({ length: 5 }, (_, j) => `card-${i}-star-${j}`),
              gap: 1,
              align: "center",
            },
            ...Array.from({ length: 5 }, (_, j) => ({
              id: `card-${i}-star-${j}`,
              component: "Icon" as const,
              name: "star",
              size: 14,
              color: "#eab308",
            })),
            {
              id: `card-${i}-content`,
              component: "Row",
              children: [`card-${i}-price`, `card-${i}-btn`],
              justify: "between",
              align: "center",
            },
            {
              id: `card-${i}-price`,
              component: "Text",
              text: p.price,
              variant: "h4",
            },
            {
              id: `card-${i}-btn`,
              component: "Button",
              child: `card-${i}-btn-text`,
              variant: "outline",
              action: {
                event: { name: "add_to_cart", context: { product: p.name, price: p.price } },
              },
            },
            { id: `card-${i}-btn-text`, component: "Text", text: "Add to Cart" },
          ],
        },
      },
    });
  }

  return createA2UIStream(messages);
}
