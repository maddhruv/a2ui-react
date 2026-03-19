import { CodeBlock } from "@/components/code-block";

interface ComponentDoc {
  name: string;
  description: string;
  props: string;
  example: string;
  category: "content" | "input" | "layout" | "container" | "media";
}

const components: ComponentDoc[] = [
  // Content
  { name: "Text", category: "content", description: "Display text content with optional variant styling.", props: 'text: DynamicString, variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "caption" | "body"', example: '{"id": "t1", "component": "Text", "text": "Hello World", "variant": "h2"}' },
  { name: "Icon", category: "content", description: "Lucide icon by name.", props: "name: string, size?: DynamicNumber, color?: DynamicString", example: '{"id": "ic1", "component": "Icon", "name": "heart", "size": 24}' },
  { name: "Divider", category: "content", description: "Visual separator line.", props: '"horizontal" | "vertical"', example: '{"id": "d1", "component": "Divider"}' },
  // Input
  { name: "Button", category: "input", description: "Clickable button with action dispatch. Renders a child component as its label.", props: 'child: string, action?: ActionDefinition, variant?: "default" | "outline" | "secondary" | "destructive" | "ghost" | "link"', example: '{"id": "b1", "component": "Button", "child": "b1-text", "action": {"event": {"name": "click"}}}' },
  { name: "TextField", category: "input", description: "Text input with two-way data binding.", props: 'value: {path}, label?, placeholder?, variant?: "text" | "email" | "password" | "number" | "multiline"', example: '{"id": "tf1", "component": "TextField", "label": "Name", "value": {"path": "/form/name"}}' },
  { name: "CheckBox", category: "input", description: "Toggle checkbox with two-way data binding.", props: "value: {path}, label?: DynamicString, disabled?: DynamicBoolean", example: '{"id": "cb1", "component": "CheckBox", "label": "Agree", "value": {"path": "/form/agree"}}' },
  { name: "ChoicePicker", category: "input", description: "Dropdown select with options.", props: "value: {path}, options: Array<{label, value}>, variant?: \"dropdown\" | \"radio\"", example: '{"id": "cp1", "component": "ChoicePicker", "value": {"path": "/color"}, "options": [{"label": "Red", "value": "red"}]}' },
  { name: "Slider", category: "input", description: "Range slider with min/max/step.", props: "value: {path}, min?: number, max?: number, step?: number", example: '{"id": "s1", "component": "Slider", "label": "Volume", "value": {"path": "/vol"}, "min": 0, "max": 100}' },
  { name: "DateTimeInput", category: "input", description: "Date/time picker input.", props: 'value: {path}, variant?: "date" | "time" | "datetime"', example: '{"id": "dt1", "component": "DateTimeInput", "label": "Date", "value": {"path": "/date"}}' },
  // Layout
  { name: "Row", category: "layout", description: "Horizontal flex container.", props: 'children: string[], justify?, align?, gap?: number, wrap?: boolean', example: '{"id": "r1", "component": "Row", "children": ["a", "b"], "gap": 2, "justify": "between"}' },
  { name: "Column", category: "layout", description: "Vertical flex container.", props: 'children: string[], justify?, align?, gap?: number', example: '{"id": "c1", "component": "Column", "children": ["a", "b"], "gap": 3}' },
  { name: "List", category: "layout", description: "List container with optional template-based rendering.", props: "children?: string[], direction?, template?: {dataBinding, componentId}", example: '{"id": "l1", "component": "List", "children": ["item1", "item2"], "direction": "vertical"}' },
  // Container
  { name: "Card", category: "container", description: "Card container with optional title and subtitle.", props: "child: string, title?: DynamicString, subtitle?: DynamicString", example: '{"id": "card1", "component": "Card", "child": "content", "title": "My Card"}' },
  { name: "Tabs", category: "container", description: "Tabbed interface with multiple panels.", props: "tabs: Array<{label, child}>, defaultTab?: number", example: '{"id": "tabs1", "component": "Tabs", "tabs": [{"label": "Tab 1", "child": "panel1"}]}' },
  { name: "Modal", category: "container", description: "Dialog with trigger component and content.", props: "trigger: string, content: string, title?, description?", example: '{"id": "m1", "component": "Modal", "trigger": "btn", "content": "form", "title": "Edit"}' },
  // Media
  { name: "Image", category: "media", description: "Display an image with optional sizing.", props: "src: DynamicString, alt?, fit?: \"cover\" | \"contain\" | \"fill\", width?, height?", example: '{"id": "img1", "component": "Image", "src": "https://example.com/photo.jpg", "alt": "Photo"}' },
  { name: "Video", category: "media", description: "Video player element.", props: "src: DynamicString, poster?, autoplay?, controls?", example: '{"id": "v1", "component": "Video", "src": "https://example.com/video.mp4", "controls": true}' },
  { name: "AudioPlayer", category: "media", description: "Audio player element.", props: "src: DynamicString, autoplay?, controls?", example: '{"id": "a1", "component": "AudioPlayer", "src": "https://example.com/audio.mp3"}' },
];

const categoryLabels: Record<string, string> = {
  content: "Content",
  input: "Interactive / Input",
  layout: "Layout",
  container: "Container",
  media: "Media",
};

const categoryOrder = ["content", "input", "layout", "container", "media"];

export default function ComponentsDocsPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="font-serif text-4xl font-bold tracking-tight">Component Catalog</h1>
      <p className="mt-3 text-lg text-muted-foreground">
        All 18 Basic Catalog components supported by this renderer,
        each mapped to a Shadcn/UI React component.
      </p>

      {categoryOrder.map((cat) => (
        <section key={cat} className="mt-16">
          <h2 className="font-serif text-2xl font-bold">{categoryLabels[cat]}</h2>
          <div className="mt-6 space-y-6">
            {components
              .filter((c) => c.category === cat)
              .map((comp) => (
                <div key={comp.name} className="rounded-xl border bg-card p-6">
                  <div className="flex items-center gap-3">
                    <code className="text-lg font-semibold font-mono text-primary">{comp.name}</code>
                    <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                      {comp.category}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{comp.description}</p>
                  <div className="mt-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Properties</h4>
                    <p className="mt-1.5 font-mono text-sm text-muted-foreground">{comp.props}</p>
                  </div>
                  <div className="mt-4">
                    <CodeBlock code={comp.example} language="json" title="Example" />
                  </div>
                </div>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
