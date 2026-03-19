"use client";

import { ExampleViewer } from "@/components/example-viewer";

const JSON_PREVIEW = `{"version":"v0.9","createSurface":{"surfaceId":"table-demo","catalogId":"..."}}
{"version":"v0.9","updateDataModel":{"surfaceId":"table-demo","path":"/filter","value":{"search":"","department":""}}}
{"version":"v0.9","updateComponents":{"surfaceId":"table-demo","components":[
  {"id":"root","component":"Column","children":["header-section","filter-section","divider","table-header","row-0","row-1","..."]},
  {"id":"header-section","component":"Row","children":["table-title","add-btn"],"justify":"between"},
  {"id":"table-title","component":"Text","text":"Team Directory","variant":"h3"},
  {"id":"search-field","component":"TextField","label":"Search","value":{"path":"/filter/search"}},
  {"id":"dept-filter","component":"ChoicePicker","label":"Department","value":{"path":"/filter/department"},"options":[
    {"label":"All","value":"all"},{"label":"Platform","value":"platform"},{"label":"Design","value":"design"}
  ]},
  {"id":"row-0","component":"Row","children":["name-0","role-0","dept-0","status-0","salary-0"]},
  {"id":"name-0","component":"Text","text":"Alice Chen"},
  {"id":"salary-0","component":"Text","text":"$185,000"}
]}}`;

export default function TableExamplePage() {
  return (
    <div className="px-6 py-10">
      <ExampleViewer
        endpoint="/api/agent/table"
        title="Data Table"
        description="A team directory table built entirely from A2UI components. Uses Row components for table rows, Text for cells, TextField for search, and ChoicePicker for department filtering. Demonstrates how tabular data can be represented with the basic component catalog."
        jsonPreview={JSON_PREVIEW}
      />
    </div>
  );
}
