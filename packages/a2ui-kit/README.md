```
        ___    ____  __  ______   __ __ _ __
       /   |  /__ / / / / /  _/  / //_/(_) /_
      / /| | / __/ / / / // /   / ,<  / / __/
     / ___ |/ /__ / /_/ // /   / /| |/ / /_
    /_/  |_|\___/ \____/___/  /_/ |_/_/\__/

    Headless A2UI for React - Zod-first, tree-shakeable
```

# a2ui-kit

Headless React renderer and Zod schemas for [Google's A2UI (Agent-to-User Interface) protocol](https://github.com/google/a2ui).

A2UI lets AI agents generate rich, interactive UIs through declarative JSON instead of executable code. **a2ui-kit** gives you everything you need to render those UIs in React - or to build agents that produce valid A2UI messages - with full runtime validation via Zod.

## Features

- **Zod schemas as source of truth** - runtime validation + TypeScript types from a single definition, zero drift
- **Headless** - no UI opinions, bring your own component implementations (Shadcn, MUI, Chakra, plain HTML)
- **Tree-shakeable subpath exports** - only import what you need
- **Streaming-first** - JSONL parser for progressive rendering from agent responses
- **React 18+** compatible, optional peer dependency - use schemas without React
- **18 component types** - Text, Button, TextField, CheckBox, ChoicePicker, Slider, DateTimeInput, Image, Icon, Row, Column, List, Card, Tabs, Modal, Divider, Video, AudioPlayer

## Install

```bash
npm install a2ui-kit zod react
```

`react` is optional - only needed if you use `a2ui-kit/react`. Agent-side code can use `a2ui-kit/schema` with just `zod`.

## Quick Start

### Rendering A2UI (React)

```tsx
import { A2UIProvider, A2UISurface, useA2UI } from "a2ui-kit/react";
import type { A2UIComponent, A2UIComponentType } from "a2ui-kit/schema";
import type { ComponentRenderer } from "a2ui-kit/react";

// Provide your own component implementations
const components: Partial<Record<A2UIComponentType, ComponentRenderer>> = {
  Text: ({ component }) => <p>{(component as any).text}</p>,
  Button: ({ component }) => <button>{/* render */}</button>,
  Row: ({ component, surfaceId }) => (
    <div style={{ display: "flex" }}>
      {(component as any).children?.map((id: string) => (
        <A2UIComponentRenderer key={id} componentId={id} surfaceId={surfaceId} />
      ))}
    </div>
  ),
};

function App() {
  return (
    <A2UIProvider
      registryOverrides={components}
      onAction={async (event) => {
        // Send action to your agent, return Response for streaming A2UI back
        return fetch("/api/agent", {
          method: "POST",
          body: JSON.stringify(event),
        });
      }}
    >
      <AgentUI />
    </A2UIProvider>
  );
}

function AgentUI() {
  const { surfaceIds, connect } = useA2UI();

  useEffect(() => {
    connect("/api/agent/start");
  }, [connect]);

  return (
    <>
      {surfaceIds.map((id) => (
        <A2UISurface key={id} surfaceId={id} />
      ))}
    </>
  );
}
```

### Validating A2UI messages (Agent-side)

```typescript
import { A2UIMessageSchema } from "a2ui-kit/schema";

// Validate an incoming message
const result = A2UIMessageSchema.safeParse(json);
if (result.success) {
  console.log("Valid A2UI message:", result.data);
} else {
  console.error("Invalid:", result.error.issues);
}

// Type-safe message construction
import type { A2UIMessage } from "a2ui-kit/schema";

const message: A2UIMessage = {
  version: "v0.9",
  updateComponents: {
    surfaceId: "main",
    components: [
      { id: "t1", component: "Text", text: "Hello from the agent" },
      { id: "b1", component: "Button", child: "t1", action: { event: { name: "click" } } },
    ],
  },
};
```

## Subpath Exports

| Import | What you get | Peer deps |
|--------|-------------|-----------|
| `a2ui-kit/schema` | Zod schemas + inferred TypeScript types for all components, messages, actions, data model | `zod` |
| `a2ui-kit/core` | `DataStore`, `SurfaceManager`, `MessageProcessor`, `jsonPointer`, `getChildIds` | none |
| `a2ui-kit/react` | `A2UIProvider`, hooks (`useA2UI`, `useSurface`, `useDataBinding`, `useAction`), `A2UISurface`, `A2UIComponentRenderer`, `createRegistry` | `react` |
| `a2ui-kit/stream` | `parseJSONLStream()` async generator for streaming JSONL responses | none |
| `a2ui-kit` | Re-exports everything above | `zod`, `react` |

Use the specific subpath for tree-shaking. `a2ui-kit/schema` and `a2ui-kit/core` have zero React dependency.

## Schemas

All TypeScript types are inferred from Zod schemas - single source of truth, no drift.

### Components

```typescript
import {
  A2UIComponentSchema,  // discriminated union of all 18
  TextComponentSchema,
  ButtonComponentSchema,
  // ... all 18 component schemas
} from "a2ui-kit/schema";

// Validate a component
const parsed = A2UIComponentSchema.parse({
  id: "greeting",
  component: "Text",
  text: "Hello",
  variant: "h2",
});

// TypeScript type (inferred from schema)
import type { A2UIComponent, TextComponent, ButtonComponent } from "a2ui-kit/schema";
```

### Messages

```typescript
import {
  A2UIMessageSchema,
  CreateSurfacePayloadSchema,
  UpdateComponentsPayloadSchema,
  UpdateDataModelPayloadSchema,
} from "a2ui-kit/schema";
```

### Dynamic Values

Components support data binding via JSON Pointer paths (RFC 6901):

```typescript
import { DynamicStringSchema } from "a2ui-kit/schema";

DynamicStringSchema.parse("static text");       // ok
DynamicStringSchema.parse({ path: "/user/name" }); // ok - resolved at runtime
```

### Actions

```typescript
import { ActionDefinitionSchema, ResolvedActionEventSchema } from "a2ui-kit/schema";
```

## Core

Framework-agnostic utilities for managing A2UI state.

```typescript
import { DataStore, SurfaceManager, MessageProcessor, jsonPointer } from "a2ui-kit/core";

// DataStore - reactive per-surface state with JSON Pointer operations
const store = new DataStore();
store.createSurface("main");
store.applyUpdate("main", "/user/name", "Alice");
store.getValue("main", "/user/name"); // "Alice"

// SurfaceManager - component lifecycle and tree traversal
const surfaces = new SurfaceManager();
surfaces.createSurface("main", "catalog-id");
surfaces.updateComponents("main", [
  { id: "root", component: "Column", children: ["t1"] },
  { id: "t1", component: "Text", text: "Hello" },
]);
surfaces.getSurface("main")?.roots; // ["root"]

// MessageProcessor - orchestrates DataStore + SurfaceManager
const processor = new MessageProcessor(surfaces, store);
processor.process({
  version: "v0.9",
  updateDataModel: { surfaceId: "main", path: "/count", value: 42 },
});
```

## Streaming

Parse JSONL streams from agent responses:

```typescript
import { parseJSONLStream } from "a2ui-kit/stream";

const response = await fetch("/api/agent");
const reader = response.body!.getReader();

for await (const message of parseJSONLStream(reader)) {
  processor.process(message);
}
```

## React Hooks

### `useA2UI()`

Top-level hook for surface management.

```typescript
const { surfaceIds, connect, processMessages, dispatchAction } = useA2UI();
```

### `useSurface(surfaceId)`

Access a specific surface's components and state.

```typescript
const { exists, roots, getComponent, theme } = useSurface("main");
```

### `useDataBinding(surfaceId, binding)`

Two-way data binding for input components.

```typescript
const [value, setValue] = useDataBinding<string>(surfaceId, component.value);
```

### `useAction(surfaceId)`

Dispatch actions with resolved context from the data model.

```typescript
const { dispatch } = useAction(surfaceId);
dispatch(component.action); // resolves { path } references, fires onAction
```

## A2UI Message Format (v0.9)

Messages stream as JSONL (one JSON object per line):

```jsonl
{"version":"v0.9","createSurface":{"surfaceId":"main","catalogId":"https://a2ui.org/v0_9/basic_catalog.json"}}
{"version":"v0.9","updateDataModel":{"surfaceId":"main","path":"/form","value":{"name":""}}}
{"version":"v0.9","updateComponents":{"surfaceId":"main","components":[{"id":"root","component":"Column","children":["title","input"]},{"id":"title","component":"Text","text":"Hello","variant":"h2"},{"id":"input","component":"TextField","label":"Name","value":{"path":"/form/name"}}]}}
```

Components use a **flat adjacency list** - each component references children by ID, not nesting. This is optimized for LLM generation.

## Supported Components

| Component | Category | Key Props |
|-----------|----------|-----------|
| Text | Display | `text`, `variant` (h1-h5, body, caption) |
| Image | Display | `src`, `alt`, `fit`, `width`, `height` |
| Icon | Display | `name`, `size`, `color` |
| Divider | Display | `orientation` |
| Button | Action | `child`, `action`, `variant`, `disabled` |
| TextField | Input | `value` (bound), `label`, `variant`, `placeholder` |
| CheckBox | Input | `value` (bound), `label`, `disabled` |
| ChoicePicker | Input | `value` (bound), `options`, `variant` (dropdown/radio) |
| Slider | Input | `value` (bound), `min`, `max`, `step` |
| DateTimeInput | Input | `value` (bound), `variant` (date/time/datetime) |
| Row | Layout | `children`, `justify`, `align`, `gap`, `wrap` |
| Column | Layout | `children`, `justify`, `align`, `gap` |
| List | Layout | `children`, `template`, `direction`, `gap` |
| Card | Container | `child`, `title`, `subtitle` |
| Tabs | Container | `tabs` (label + child), `defaultTab` |
| Modal | Container | `trigger`, `content`, `title`, `description` |
| Video | Media | `src`, `poster`, `autoplay`, `controls` |
| AudioPlayer | Media | `src`, `autoplay`, `controls` |

## License

MIT
