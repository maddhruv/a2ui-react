"use client";

import { ExampleViewer } from "@/components/example-viewer";

const JSON_PREVIEW = `{"version":"v0.9","createSurface":{"surfaceId":"form-demo","catalogId":"..."}}
{"version":"v0.9","updateDataModel":{"surfaceId":"form-demo","path":"/form","value":{"name":"","email":"","date":"","subscribe":false}}}
{"version":"v0.9","updateComponents":{"surfaceId":"form-demo","components":[
  {"id":"root","component":"Card","child":"form-content","title":"Restaurant Reservation"},
  {"id":"name-field","component":"TextField","label":"Full Name","value":{"path":"/form/name"}},
  {"id":"email-field","component":"TextField","label":"Email","value":{"path":"/form/email"},"variant":"email"},
  {"id":"date-field","component":"DateTimeInput","label":"Date","value":{"path":"/form/date"}},
  {"id":"party-size","component":"Slider","label":"Party Size","value":{"path":"/form/partySize"},"min":1,"max":20},
  {"id":"submit-btn","component":"Button","child":"submit-text","action":{
    "event":{"name":"submit_reservation","context":{"name":{"path":"/form/name"},"date":{"path":"/form/date"}}}
  }}
]}}`;

export default function FormExamplePage() {
  return (
    <div className="px-6 py-10">
      <ExampleViewer
        endpoint="/api/agent/form"
        title="Simple Form"
        description="A restaurant reservation form demonstrating two-way data binding. TextField, Slider, CheckBox, and DateTimeInput all bind to the data model. Click 'Book Table' to fire an action event - the agent responds with a confirmation UI."
        jsonPreview={JSON_PREVIEW}
      />
    </div>
  );
}
