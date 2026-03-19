"use client";

import { ExampleViewer } from "@/components/example-viewer";

const JSON_PREVIEW = `{"version":"v0.9","createSurface":{"surfaceId":"adv-form-demo","catalogId":"..."}}
{"version":"v0.9","updateDataModel":{"surfaceId":"adv-form-demo","path":"/profile","value":{
  "firstName":"","lastName":"","email":"","bio":"",
  "role":"","experience":3,"notifications":true,"newsletter":false
}}}
{"version":"v0.9","updateComponents":{"surfaceId":"adv-form-demo","components":[
  {"id":"root","component":"Card","child":"form-layout","title":"Create Profile","subtitle":"Fill in your details..."},
  {"id":"name-row","component":"Row","children":["first-name","last-name"],"gap":3},
  {"id":"first-name","component":"TextField","label":"First Name","value":{"path":"/profile/firstName"}},
  {"id":"last-name","component":"TextField","label":"Last Name","value":{"path":"/profile/lastName"}},
  {"id":"role-picker","component":"ChoicePicker","label":"Primary Role","value":{"path":"/profile/role"},"options":[
    {"label":"Frontend Engineer","value":"frontend"},
    {"label":"Backend Engineer","value":"backend"},
    {"label":"Full Stack","value":"fullstack"}
  ]},
  {"id":"experience-slider","component":"Slider","label":"Years of Experience","value":{"path":"/profile/experience"},"min":0,"max":20},
  {"id":"bio-field","component":"TextField","label":"Bio","value":{"path":"/profile/bio"},"variant":"multiline"},
  {"id":"submit-btn","component":"Button","child":"submit-text","action":{
    "event":{"name":"create_profile","context":{"firstName":{"path":"/profile/firstName"},"email":{"path":"/profile/email"}}}
  }}
]}}`;

export default function AdvancedFormExamplePage() {
  return (
    <div className="px-6 py-10">
      <ExampleViewer
        endpoint="/api/agent/advanced-form"
        title="Advanced Form"
        description="A multi-field profile creation form showcasing all interactive A2UI components: TextField (text, email, multiline), ChoicePicker for role selection, Slider for experience, and CheckBoxes for preferences. The submit action resolves all form fields from the data model and the agent responds with a personalized confirmation."
        jsonPreview={JSON_PREVIEW}
      />
    </div>
  );
}
