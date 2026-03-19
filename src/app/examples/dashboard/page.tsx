"use client";

import { ExampleViewer } from "@/components/example-viewer";

const JSON_PREVIEW = `{"version":"v0.9","createSurface":{"surfaceId":"dashboard-demo","catalogId":"..."}}
{"version":"v0.9","updateDataModel":{"surfaceId":"dashboard-demo","path":"/stats","value":{
  "revenue":"$48,250","revenueChange":"+12.5%",
  "users":"2,847","usersChange":"+8.2%",
  "orders":"1,234","ordersChange":"+3.1%"
}}}
{"version":"v0.9","updateComponents":{"surfaceId":"dashboard-demo","components":[
  {"id":"root","component":"Column","children":["header","kpi-row","detail-tabs"],"gap":4},
  {"id":"kpi-row","component":"Row","children":["kpi-revenue","kpi-users","kpi-orders","kpi-conversion"],"gap":3,"wrap":true},
  {"id":"kpi-revenue","component":"Card","child":"kpi-revenue-content","title":"Revenue"},
  {"id":"kpi-revenue-content","component":"Column","children":["kpi-revenue-value","kpi-revenue-change"]},
  {"id":"kpi-revenue-value","component":"Text","text":{"path":"/stats/revenue"},"variant":"h2"},
  {"id":"kpi-revenue-change","component":"Text","text":{"path":"/stats/revenueChange"},"variant":"caption"},
  {"id":"detail-tabs","component":"Tabs","tabs":[
    {"label":"Recent Orders","child":"orders-tab"},
    {"label":"Top Products","child":"products-tab"},
    {"label":"Settings","child":"settings-tab"}
  ]}
]}}`;

export default function DashboardExamplePage() {
  return (
    <div className="px-6 py-10">
      <ExampleViewer
        endpoint="/api/agent/dashboard"
        title="Analytics Dashboard"
        description="A two-phase streaming dashboard. First, KPI cards appear with data-bound values from the data model. Then, a tabbed section loads with recent orders, top products, and interactive settings. Demonstrates Cards, Tabs, data binding, Sliders, and CheckBoxes working together."
        jsonPreview={JSON_PREVIEW}
      />
    </div>
  );
}
