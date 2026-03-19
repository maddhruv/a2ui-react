import { A2UIMessage } from "@/lib/a2ui";
import { createA2UIStream } from "../utils";

const CATALOG_ID = "https://a2ui.org/specification/v0_9/basic_catalog.json";

export async function GET() {
  const messages: Array<{ message: A2UIMessage; delay?: number }> = [
    {
      message: {
        version: "v0.9",
        createSurface: { surfaceId: "streaming-demo", catalogId: CATALOG_ID },
      },
    },
    // Phase 1: Loading state
    {
      delay: 100,
      message: {
        version: "v0.9",
        updateComponents: {
          surfaceId: "streaming-demo",
          components: [
            {
              id: "root",
              component: "Column",
              children: ["status"],
              gap: 3,
            },
            {
              id: "status",
              component: "Text",
              text: "Analyzing your request...",
              variant: "caption",
            },
          ],
        },
      },
    },
    // Phase 2: Title appears
    {
      delay: 800,
      message: {
        version: "v0.9",
        updateComponents: {
          surfaceId: "streaming-demo",
          components: [
            {
              id: "root",
              component: "Column",
              children: ["title", "status"],
              gap: 3,
            },
            {
              id: "title",
              component: "Text",
              text: "Weather Report - San Francisco",
              variant: "h3",
            },
            { id: "status", component: "Text", text: "Fetching weather data...", variant: "caption" },
          ],
        },
      },
    },
    // Phase 3: Current weather card
    {
      delay: 600,
      message: {
        version: "v0.9",
        updateComponents: {
          surfaceId: "streaming-demo",
          components: [
            {
              id: "root",
              component: "Column",
              children: ["title", "current-card", "status"],
              gap: 3,
            },
            {
              id: "current-card",
              component: "Card",
              child: "current-content",
              title: "Current Conditions",
            },
            {
              id: "current-content",
              component: "Column",
              children: ["temp-row", "conditions-text", "humidity-row", "wind-row"],
              gap: 2,
            },
            {
              id: "temp-row",
              component: "Row",
              children: ["weather-icon", "thermometer-icon", "temp-text"],
              align: "center",
              gap: 2,
            },
            { id: "weather-icon", component: "Icon", name: "cloud-sun", size: 32, color: "#f59e0b" },
            { id: "thermometer-icon", component: "Icon", name: "thermometer", size: 16 },
            { id: "temp-text", component: "Text", text: "64F", variant: "h2" },
            { id: "conditions-text", component: "Text", text: "Partly Cloudy", variant: "body" },
            {
              id: "humidity-row",
              component: "Row",
              children: ["humidity-icon", "humidity-text"],
              align: "center",
              gap: 2,
            },
            { id: "humidity-icon", component: "Icon", name: "droplets", size: 16, color: "#3b82f6" },
            { id: "humidity-text", component: "Text", text: "Humidity: 72%", variant: "body" },
            {
              id: "wind-row",
              component: "Row",
              children: ["wind-icon", "wind-text"],
              align: "center",
              gap: 2,
            },
            { id: "wind-icon", component: "Icon", name: "wind", size: 16, color: "#6b7280" },
            { id: "wind-text", component: "Text", text: "Wind: 12 mph NW", variant: "body" },
            { id: "status", component: "Text", text: "Loading forecast...", variant: "caption" },
          ],
        },
      },
    },
    // Phase 4: Forecast cards
    {
      delay: 500,
      message: {
        version: "v0.9",
        updateComponents: {
          surfaceId: "streaming-demo",
          components: [
            {
              id: "root",
              component: "Column",
              children: ["title", "current-card", "forecast-title", "forecast-row", "status"],
              gap: 3,
            },
            { id: "forecast-title", component: "Text", text: "3-Day Forecast", variant: "h4" },
            {
              id: "forecast-row",
              component: "Row",
              children: ["day1", "day2", "day3"],
              gap: 2,
            },
            { id: "day1", component: "Card", child: "day1-col" },
            {
              id: "day1-col",
              component: "Column",
              children: ["day1-name", "day1-icon", "day1-temp", "day1-cond"],
              align: "center",
              gap: 1,
            },
            { id: "day1-name", component: "Text", text: "Tomorrow", variant: "h5" },
            { id: "day1-icon", component: "Icon", name: "sun", size: 20, color: "#f59e0b" },
            { id: "day1-temp", component: "Text", text: "68F", variant: "body" },
            { id: "day1-cond", component: "Text", text: "Sunny", variant: "caption" },
            { id: "day2", component: "Card", child: "day2-col" },
            {
              id: "day2-col",
              component: "Column",
              children: ["day2-name", "day2-icon", "day2-temp", "day2-cond"],
              align: "center",
              gap: 1,
            },
            { id: "day2-name", component: "Text", text: "Wednesday", variant: "h5" },
            { id: "day2-icon", component: "Icon", name: "cloud-fog", size: 20, color: "#9ca3af" },
            { id: "day2-temp", component: "Text", text: "61F", variant: "body" },
            { id: "day2-cond", component: "Text", text: "Foggy", variant: "caption" },
            { id: "day3", component: "Card", child: "day3-col" },
            {
              id: "day3-col",
              component: "Column",
              children: ["day3-name", "day3-icon", "day3-temp", "day3-cond"],
              align: "center",
              gap: 1,
            },
            { id: "day3-name", component: "Text", text: "Thursday", variant: "h5" },
            { id: "day3-icon", component: "Icon", name: "sun", size: 20, color: "#f59e0b" },
            { id: "day3-temp", component: "Text", text: "65F", variant: "body" },
            { id: "day3-cond", component: "Text", text: "Clear", variant: "caption" },
            { id: "status", component: "Text", text: "Report complete.", variant: "caption" },
          ],
        },
      },
    },
  ];

  return createA2UIStream(messages);
}
