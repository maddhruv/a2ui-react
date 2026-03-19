import { A2UIMessage } from "@/lib/a2ui";
import { createA2UIStream } from "../utils";

const CATALOG_ID = "https://a2ui.org/specification/v0_9/basic_catalog.json";

const products = [
  { name: "Laptop", price: "$999", desc: "High-performance laptop for work and play", category: "Electronics", stock: "in" },
  { name: "Headphones", price: "$199", desc: "Premium noise-cancelling wireless headphones", category: "Electronics", stock: "in" },
  { name: "Keyboard", price: "$79", desc: "Mechanical keyboard with RGB backlighting", category: "Peripherals", stock: "in" },
  { name: "Mouse", price: "$49", desc: "Ergonomic wireless mouse with long battery life", category: "Peripherals", stock: "in" },
  { name: "Monitor", price: "$549", desc: "27-inch 4K IPS display with HDR support", category: "Electronics", stock: "in" },
  { name: "Webcam", price: "$89", desc: "1080p HD webcam with built-in microphone", category: "Accessories", stock: "low" },
];

export async function GET() {
  const messages: Array<{ message: A2UIMessage; delay?: number }> = [
    {
      message: {
        version: "v0.9",
        createSurface: { surfaceId: "products-demo", catalogId: CATALOG_ID },
      },
    },
    {
      message: {
        version: "v0.9",
        updateDataModel: {
          surfaceId: "products-demo",
          path: "/filters",
          value: { search: "", category: "All" },
        },
      },
    },
    {
      delay: 150,
      message: {
        version: "v0.9",
        updateComponents: {
          surfaceId: "products-demo",
          components: [
            {
              id: "root",
              component: "Column",
              children: ["page-title", "filters-row", "product-grid"],
              gap: 4,
            },
            {
              id: "page-title",
              component: "Text",
              text: "Product Catalog",
              variant: "h1",
            },
            {
              id: "filters-row",
              component: "Row",
              children: ["search-field", "category-picker"],
              gap: 3,
              align: "center",
            },
            {
              id: "search-field",
              component: "TextField",
              label: "Search",
              placeholder: "Search products...",
              value: { path: "/filters/search" },
            },
            {
              id: "category-picker",
              component: "ChoicePicker",
              label: "Category",
              value: { path: "/filters/category" },
              options: [
                { label: "All", value: "all" },
                { label: "Electronics", value: "electronics" },
                { label: "Peripherals", value: "peripherals" },
                { label: "Accessories", value: "accessories" },
              ],
            },
            {
              id: "product-grid",
              component: "Column",
              children: products.map((_, i) => `product-card-${i}`),
              gap: 3,
            },
          ],
        },
      },
    },
  ];

  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    messages.push({
      delay: 200,
      message: {
        version: "v0.9",
        updateComponents: {
          surfaceId: "products-demo",
          components: [
            {
              id: `product-card-${i}`,
              component: "Card",
              title: p.name,
              subtitle: p.category,
              child: `product-card-${i}-body`,
            },
            {
              id: `product-card-${i}-body`,
              component: "Column",
              children: [
                `product-card-${i}-img`,
                `product-card-${i}-desc`,
                `product-card-${i}-stars`,
                `product-card-${i}-stock`,
                `product-card-${i}-footer`,
              ],
              gap: 3,
            },
            {
              id: `product-card-${i}-img`,
              component: "Image",
              src: `https://picsum.photos/seed/prod-${i}/400/200`,
              width: 400,
              height: 200,
            },
            {
              id: `product-card-${i}-desc`,
              component: "Text",
              text: p.desc,
              variant: "body",
            },
            {
              id: `product-card-${i}-stars`,
              component: "Row",
              children: [0, 1, 2, 3, 4].map((j) => `product-card-${i}-star-${j}`),
              gap: 1,
              align: "center",
            },
            ...[0, 1, 2, 3, 4].map((j) => ({
              id: `product-card-${i}-star-${j}`,
              component: "Icon" as const,
              name: "star",
              size: 14,
              color: "#eab308",
            })),
            {
              id: `product-card-${i}-stock`,
              component: "Row",
              children: [`product-card-${i}-stock-icon`, `product-card-${i}-stock-text`],
              gap: 1,
              align: "center",
            },
            {
              id: `product-card-${i}-stock-icon`,
              component: "Icon",
              name: p.stock === "low" ? "alert-triangle" : "check-circle",
              size: 14,
              color: p.stock === "low" ? "#d97706" : "#16a34a",
            },
            {
              id: `product-card-${i}-stock-text`,
              component: "Text",
              text: p.stock === "low" ? "Low Stock" : "In Stock",
              variant: "caption",
            },
            {
              id: `product-card-${i}-footer`,
              component: "Row",
              children: [`product-card-${i}-price`, `product-card-${i}-btn`],
              justify: "between",
              align: "center",
            },
            {
              id: `product-card-${i}-price`,
              component: "Text",
              text: p.price,
              variant: "h4",
            },
            {
              id: `product-card-${i}-btn`,
              component: "Button",
              child: `product-card-${i}-btn-text`,
              action: {
                event: { name: "add_to_cart", context: { product: p.name, price: p.price } },
              },
            },
            {
              id: `product-card-${i}-btn-text`,
              component: "Text",
              text: "Add to Cart",
            },
          ],
        },
      },
    });
  }

  return createA2UIStream(messages);
}
