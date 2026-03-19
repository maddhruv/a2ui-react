import { A2UIMessage } from "@/lib/a2ui";
import { createA2UIStream } from "../utils";

const CATALOG_ID = "https://a2ui.org/specification/v0_9/basic_catalog.json";

export async function GET() {
  const messages: Array<{ message: A2UIMessage; delay?: number }> = [
    {
      message: {
        version: "v0.9",
        createSurface: { surfaceId: "dashboard-demo", catalogId: CATALOG_ID },
      },
    },
    {
      message: {
        version: "v0.9",
        updateDataModel: {
          surfaceId: "dashboard-demo",
          path: "/stats",
          value: {
            revenue: "$48,250",
            revenueChange: "+12.5%",
            users: "2,847",
            usersChange: "+8.2%",
            orders: "1,234",
            ordersChange: "+3.1%",
            conversion: "4.3%",
            conversionChange: "-0.4%",
          },
        },
      },
    },
    // Phase 1: Title + KPI cards
    {
      delay: 200,
      message: {
        version: "v0.9",
        updateComponents: {
          surfaceId: "dashboard-demo",
          components: [
            {
              id: "root",
              component: "Column",
              children: ["header", "kpi-row", "status-text"],
              gap: 4,
            },
            {
              id: "header",
              component: "Row",
              children: ["dash-title", "date-range"],
              justify: "between",
              align: "center",
            },
            { id: "dash-title", component: "Text", text: "Analytics Dashboard", variant: "h3" },
            { id: "date-range", component: "Text", text: "Last 30 days", variant: "caption" },
            {
              id: "kpi-row",
              component: "Row",
              children: ["kpi-revenue", "kpi-users", "kpi-orders", "kpi-conversion"],
              gap: 3,
              wrap: true,
            },
            {
              id: "kpi-revenue",
              component: "Card",
              child: "kpi-revenue-content",
            },
            {
              id: "kpi-revenue-content",
              component: "Column",
              children: ["kpi-revenue-header", "kpi-revenue-value", "kpi-revenue-change"],
              gap: 1,
            },
            {
              id: "kpi-revenue-header",
              component: "Row",
              children: ["kpi-revenue-icon", "kpi-revenue-title"],
              gap: 2,
              align: "center",
            },
            { id: "kpi-revenue-icon", component: "Icon", name: "dollar-sign", color: "#16a34a", size: 18 },
            { id: "kpi-revenue-title", component: "Text", text: "Revenue", variant: "h5" },
            { id: "kpi-revenue-value", component: "Text", text: { path: "/stats/revenue" }, variant: "h2" },
            { id: "kpi-revenue-change", component: "Text", text: { path: "/stats/revenueChange" }, variant: "caption" },

            {
              id: "kpi-users",
              component: "Card",
              child: "kpi-users-content",
            },
            {
              id: "kpi-users-content",
              component: "Column",
              children: ["kpi-users-header", "kpi-users-value", "kpi-users-change"],
              gap: 1,
            },
            {
              id: "kpi-users-header",
              component: "Row",
              children: ["kpi-users-icon", "kpi-users-title"],
              gap: 2,
              align: "center",
            },
            { id: "kpi-users-icon", component: "Icon", name: "users", color: "#2563eb", size: 18 },
            { id: "kpi-users-title", component: "Text", text: "Active Users", variant: "h5" },
            { id: "kpi-users-value", component: "Text", text: { path: "/stats/users" }, variant: "h2" },
            { id: "kpi-users-change", component: "Text", text: { path: "/stats/usersChange" }, variant: "caption" },

            {
              id: "kpi-orders",
              component: "Card",
              child: "kpi-orders-content",
            },
            {
              id: "kpi-orders-content",
              component: "Column",
              children: ["kpi-orders-header", "kpi-orders-value", "kpi-orders-change"],
              gap: 1,
            },
            {
              id: "kpi-orders-header",
              component: "Row",
              children: ["kpi-orders-icon", "kpi-orders-title"],
              gap: 2,
              align: "center",
            },
            { id: "kpi-orders-icon", component: "Icon", name: "shopping-bag", color: "#ea580c", size: 18 },
            { id: "kpi-orders-title", component: "Text", text: "Orders", variant: "h5" },
            { id: "kpi-orders-value", component: "Text", text: { path: "/stats/orders" }, variant: "h2" },
            { id: "kpi-orders-change", component: "Text", text: { path: "/stats/ordersChange" }, variant: "caption" },

            {
              id: "kpi-conversion",
              component: "Card",
              child: "kpi-conversion-content",
            },
            {
              id: "kpi-conversion-content",
              component: "Column",
              children: ["kpi-conversion-header", "kpi-conversion-value", "kpi-conversion-change"],
              gap: 1,
            },
            {
              id: "kpi-conversion-header",
              component: "Row",
              children: ["kpi-conversion-icon", "kpi-conversion-title"],
              gap: 2,
              align: "center",
            },
            { id: "kpi-conversion-icon", component: "Icon", name: "trending-up", color: "#9333ea", size: 18 },
            { id: "kpi-conversion-title", component: "Text", text: "Conversion", variant: "h5" },
            { id: "kpi-conversion-value", component: "Text", text: { path: "/stats/conversion" }, variant: "h2" },
            { id: "kpi-conversion-change", component: "Text", text: { path: "/stats/conversionChange" }, variant: "caption" },

            { id: "status-text", component: "Text", text: "Loading details...", variant: "caption" },
          ],
        },
      },
    },
    // Phase 2: Add tabs section with recent activity
    {
      delay: 600,
      message: {
        version: "v0.9",
        updateComponents: {
          surfaceId: "dashboard-demo",
          components: [
            {
              id: "root",
              component: "Column",
              children: ["header", "kpi-row", "detail-tabs"],
              gap: 4,
            },
            {
              id: "detail-tabs",
              component: "Tabs",
              tabs: [
                { label: "Recent Orders", child: "orders-tab" },
                { label: "Top Products", child: "products-tab" },
                { label: "Settings", child: "settings-tab" },
              ],
              defaultTab: 0,
            },
            {
              id: "orders-tab",
              component: "Column",
              children: ["order-1", "order-2", "order-3", "order-4"],
              gap: 2,
            },
            { id: "order-1", component: "Card", child: "order-1-content", title: "Order #1247" },
            { id: "order-1-content", component: "Row", children: ["order-1-name-row", "order-1-amount"], justify: "between", align: "center" },
            { id: "order-1-name-row", component: "Row", children: ["order-1-status-icon", "order-1-name"], gap: 2, align: "center" },
            { id: "order-1-status-icon", component: "Icon", name: "check-circle", color: "#16a34a", size: 16 },
            { id: "order-1-name", component: "Text", text: "Sarah Wilson - Premium Plan" },
            { id: "order-1-amount", component: "Text", text: "$299.00", variant: "h5" },

            { id: "order-2", component: "Card", child: "order-2-content", title: "Order #1246" },
            { id: "order-2-content", component: "Row", children: ["order-2-name-row", "order-2-amount"], justify: "between", align: "center" },
            { id: "order-2-name-row", component: "Row", children: ["order-2-status-icon", "order-2-name"], gap: 2, align: "center" },
            { id: "order-2-status-icon", component: "Icon", name: "clock", color: "#d97706", size: 16 },
            { id: "order-2-name", component: "Text", text: "Mike Johnson - Starter Plan" },
            { id: "order-2-amount", component: "Text", text: "$49.00", variant: "h5" },

            { id: "order-3", component: "Card", child: "order-3-content", title: "Order #1245" },
            { id: "order-3-content", component: "Row", children: ["order-3-name-row", "order-3-amount"], justify: "between", align: "center" },
            { id: "order-3-name-row", component: "Row", children: ["order-3-status-icon", "order-3-name"], gap: 2, align: "center" },
            { id: "order-3-status-icon", component: "Icon", name: "check-circle", color: "#16a34a", size: 16 },
            { id: "order-3-name", component: "Text", text: "Lisa Chen - Enterprise" },
            { id: "order-3-amount", component: "Text", text: "$1,299.00", variant: "h5" },

            { id: "order-4", component: "Card", child: "order-4-content", title: "Order #1244" },
            { id: "order-4-content", component: "Row", children: ["order-4-name-row", "order-4-amount"], justify: "between", align: "center" },
            { id: "order-4-name-row", component: "Row", children: ["order-4-status-icon", "order-4-name"], gap: 2, align: "center" },
            { id: "order-4-status-icon", component: "Icon", name: "clock", color: "#d97706", size: 16 },
            { id: "order-4-name", component: "Text", text: "Tom Brown - Premium Plan" },
            { id: "order-4-amount", component: "Text", text: "$299.00", variant: "h5" },

            {
              id: "products-tab",
              component: "Column",
              children: ["prod-1", "prod-2", "prod-3"],
              gap: 2,
            },
            { id: "prod-1", component: "Card", child: "prod-1-row", title: "Premium Plan" },
            { id: "prod-1-row", component: "Row", children: ["prod-1-title-row", "prod-1-rev"], justify: "between", align: "center" },
            { id: "prod-1-title-row", component: "Row", children: ["prod-1-rank", "prod-1-units"], gap: 2 },
            { id: "prod-1-rank", component: "Text", text: "#1", variant: "caption" },
            { id: "prod-1-units", component: "Text", text: "847 subscriptions", variant: "caption" },
            { id: "prod-1-rev", component: "Text", text: "$253,253", variant: "h5" },

            { id: "prod-2", component: "Card", child: "prod-2-row", title: "Starter Plan" },
            { id: "prod-2-row", component: "Row", children: ["prod-2-title-row", "prod-2-rev"], justify: "between", align: "center" },
            { id: "prod-2-title-row", component: "Row", children: ["prod-2-rank", "prod-2-units"], gap: 2 },
            { id: "prod-2-rank", component: "Text", text: "#2", variant: "caption" },
            { id: "prod-2-units", component: "Text", text: "1,432 subscriptions", variant: "caption" },
            { id: "prod-2-rev", component: "Text", text: "$70,168", variant: "h5" },

            { id: "prod-3", component: "Card", child: "prod-3-row", title: "Enterprise" },
            { id: "prod-3-row", component: "Row", children: ["prod-3-title-row", "prod-3-rev"], justify: "between", align: "center" },
            { id: "prod-3-title-row", component: "Row", children: ["prod-3-rank", "prod-3-units"], gap: 2 },
            { id: "prod-3-rank", component: "Text", text: "#3", variant: "caption" },
            { id: "prod-3-units", component: "Text", text: "23 contracts", variant: "caption" },
            { id: "prod-3-rev", component: "Text", text: "$29,877", variant: "h5" },

            {
              id: "settings-tab",
              component: "Column",
              children: ["settings-notify", "settings-range", "settings-save"],
              gap: 3,
            },
            {
              id: "settings-notify",
              component: "CheckBox",
              label: "Email notifications for new orders",
              value: { path: "/settings/notifications" },
            },
            {
              id: "settings-range",
              component: "Slider",
              label: "Data refresh interval (seconds)",
              value: { path: "/settings/refreshInterval" },
              min: 5,
              max: 120,
              step: 5,
            },
            {
              id: "settings-save",
              component: "Button",
              child: "settings-save-text",
              action: { event: { name: "save_settings", context: { notifications: { path: "/settings/notifications" }, refreshInterval: { path: "/settings/refreshInterval" } } } },
            },
            { id: "settings-save-text", component: "Text", text: "Save Settings" },
          ],
        },
      },
    },
    {
      delay: 100,
      message: {
        version: "v0.9",
        updateDataModel: {
          surfaceId: "dashboard-demo",
          path: "/settings",
          value: { notifications: true, refreshInterval: 30 },
        },
      },
    },
  ];

  return createA2UIStream(messages);
}
