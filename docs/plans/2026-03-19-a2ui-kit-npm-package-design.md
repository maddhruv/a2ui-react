# a2ui-kit NPM Package Design

## Context

The `a2ui-react` repo contains a well-architected A2UI v0.9 React renderer at `src/lib/a2ui/` with 20 component types, reactive data binding, JSONL streaming, and a pluggable component registry. The library code is already cleanly separated from the Next.js demo app - zero framework imports in the lib.

**Problem:** The library is locked inside a Next.js app. React developers who want to render A2UI and agent developers who want to produce valid A2UI JSON can't use it without copying code. There are no runtime validation schemas - only TypeScript interfaces that vanish at runtime. The 18 component implementations are tightly coupled to shadcn/ui path aliases.

**Goal:** Extract the library into a publishable npm package called `a2ui-kit` that serves both audiences:
- **Renderer consumers** - React developers rendering A2UI from AI agents
- **Agent producers** - developers building agents that generate A2UI JSON (need Zod schemas for validation)

---

## Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Package name | `a2ui-kit` | Available on npm. Suggests toolkit - fits both renderer + producer scope |
| Audience | Both renderer + producer | Single package, no org scope needed |
| Component strategy | Headless (no default UI) | Ship core + hooks + types + streaming. Consumers provide their own component implementations. Maximum flexibility |
| Zod schemas | Full coverage, all 20 components + messages + actions + data model | Both consumers and producers benefit from runtime validation |
| Type source of truth | Zod schemas (TS types inferred via `z.infer<>`) | Single source of truth, zero drift |
| Repo structure | Monorepo (npm workspaces) in same repo | `packages/a2ui-kit/` for the package, demo app stays at root |
| Export structure | Subpath exports | `a2ui-kit/schema`, `a2ui-kit/core`, `a2ui-kit/react`, `a2ui-kit/stream` |
| Build tool | tsup | Standard for TS library publishing, ESM + CJS dual output |

---

## Architecture

### Monorepo Layout

```
a2ui-react/                         # repo root
├── packages/
│   └── a2ui-kit/                   # npm package
│       ├── package.json
│       ├── tsup.config.ts
│       ├── tsconfig.json
│       ├── src/
│       │   ├── schema/             # Zod schemas (source of truth)
│       │   │   ├── data-model.ts   # DynamicString/Number/Boolean schemas
│       │   │   ├── components.ts   # All 20 component Zod schemas
│       │   │   ├── messages.ts     # A2UIMessage, payloads
│       │   │   ├── actions.ts      # ActionDefinition, ActionEvent
│       │   │   └── index.ts        # Barrel export
│       │   ├── core/               # Framework-agnostic core logic
│       │   │   ├── json-pointer.ts
│       │   │   ├── data-store.ts
│       │   │   ├── surface-manager.ts
│       │   │   ├── message-processor.ts
│       │   │   ├── component-utils.ts  # getChildIds() helper (from types/components.ts)
│       │   │   └── index.ts
│       │   ├── react/              # React integration (headless)
│       │   │   ├── context/
│       │   │   │   └── a2ui-context.tsx
│       │   │   ├── hooks/
│       │   │   │   ├── use-a2ui.ts
│       │   │   │   ├── use-surface.ts
│       │   │   │   ├── use-data-binding.ts
│       │   │   │   └── use-action.ts
│       │   │   ├── components/
│       │   │   │   ├── a2ui-surface.tsx
│       │   │   │   └── a2ui-component.tsx
│       │   │   ├── component-registry.tsx  # Moved here (has React.ComponentType dep)
│       │   │   └── index.ts
│       │   ├── stream/
│       │   │   ├── jsonl-reader.ts
│       │   │   └── index.ts
│       │   └── index.ts            # Re-exports everything
│       └── __tests__/              # Tests (moved from root)
│           ├── json-pointer.test.ts
│           ├── data-store.test.ts
│           ├── surface-manager.test.ts
│           ├── message-processor.test.ts
│           └── schema.test.ts      # NEW: Zod schema tests
├── src/                            # Demo app (Next.js)
│   ├── app/                        # Pages, API routes
│   ├── components/                 # Shadcn/UI components
│   └── lib/
│       └── a2ui/                   # Thin wrapper: imports from a2ui-kit
│           ├── index.ts            # Re-exports + registers shadcn components
│           └── components/         # Shadcn component implementations
├── package.json                    # Root workspace config
└── ...
```

### Subpath Exports

| Import path | Contents | Dependencies |
|---|---|---|
| `a2ui-kit/schema` | Zod schemas + inferred TS types for messages, components, actions, data model | `zod` (peer) |
| `a2ui-kit/core` | DataStore, SurfaceManager, MessageProcessor, JsonPointer, getChildIds | none |
| `a2ui-kit/react` | A2UIProvider, useA2UI, useSurface, useDataBinding, useAction, A2UISurface, A2UIComponentRenderer, ComponentRegistry, createRegistry | `react` (peer) |
| `a2ui-kit/stream` | `parseJSONLStream()` async generator | none |
| `a2ui-kit` | Re-exports all of the above | all of the above |

**Key property:** `a2ui-kit/schema` has zero React dependency. Agent developers in any JS/TS environment can use it for type-safe message construction and validation.

### package.json (a2ui-kit)

```json
{
  "name": "a2ui-kit",
  "version": "0.1.0",
  "description": "Headless React renderer and Zod schemas for Google's A2UI protocol",
  "license": "MIT",
  "author": "Dhruv Jain",
  "repository": { "type": "git", "url": "https://github.com/maddhruv/a2ui-react" },
  "sideEffects": false,
  "exports": {
    ".": { "import": "./dist/index.mjs", "require": "./dist/index.cjs", "types": "./dist/index.d.ts" },
    "./schema": { "import": "./dist/schema.mjs", "require": "./dist/schema.cjs", "types": "./dist/schema.d.ts" },
    "./core": { "import": "./dist/core.mjs", "require": "./dist/core.cjs", "types": "./dist/core.d.ts" },
    "./react": { "import": "./dist/react.mjs", "require": "./dist/react.cjs", "types": "./dist/react.d.ts" },
    "./stream": { "import": "./dist/stream.mjs", "require": "./dist/stream.cjs", "types": "./dist/stream.d.ts" }
  },
  "files": ["dist"],
  "scripts": {
    "build": "tsup",
    "test": "vitest run",
    "test:watch": "vitest",
    "typecheck": "tsc --noEmit"
  },
  "peerDependencies": {
    "react": ">=18",
    "zod": ">=3.20"
  },
  "peerDependenciesMeta": {
    "react": { "optional": true }
  },
  "devDependencies": {
    "react": "^19.0.0",
    "tsup": "^8.0.0",
    "typescript": "^5.0.0",
    "vitest": "^4.0.0",
    "zod": "^3.24.0"
  }
}
```

Note: `react` is optional peer dep - only needed if you import `a2ui-kit/react`. Schema/core/stream work without React.

---

## Zod Schema Design

### Source of truth pattern

All TypeScript types are inferred from Zod schemas:

```typescript
// schema/data-model.ts
import { z } from "zod";

export const DynamicStringSchema = z.union([
  z.string(),
  z.object({ path: z.string() }),
]);
export type DynamicString = z.infer<typeof DynamicStringSchema>;

export const DynamicNumberSchema = z.union([
  z.number(),
  z.object({ path: z.string() }),
]);
export type DynamicNumber = z.infer<typeof DynamicNumberSchema>;

export const DynamicBooleanSchema = z.union([
  z.boolean(),
  z.object({ path: z.string() }),
]);
export type DynamicBoolean = z.infer<typeof DynamicBooleanSchema>;
```

### Component schemas (discriminated union)

```typescript
// schema/components.ts
export const TextComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Text"),
  text: DynamicStringSchema,
  variant: z.enum(["h1", "h2", "h3", "h4", "h5", "body", "caption"]).optional(),
});

export const ButtonComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Button"),
  child: z.string(),
  action: ActionDefinitionSchema.optional(),
  disabled: DynamicBooleanSchema.optional(),
});

// ... all 20 component schemas

// All 18 component schemas in discriminated union
export const A2UIComponentSchema = z.discriminatedUnion("component", [
  TextComponentSchema,        // display
  ImageComponentSchema,       // display
  IconComponentSchema,        // display
  ButtonComponentSchema,      // action
  TextFieldComponentSchema,   // input
  CheckBoxComponentSchema,    // input
  ChoicePickerComponentSchema,// input
  SliderComponentSchema,      // input
  DateTimeInputComponentSchema,// input
  RowComponentSchema,         // layout
  ColumnComponentSchema,      // layout
  ListComponentSchema,        // layout
  CardComponentSchema,        // container
  TabsComponentSchema,        // container
  ModalComponentSchema,       // container
  DividerComponentSchema,     // display
  VideoComponentSchema,       // media
  AudioPlayerComponentSchema, // media
]);

export type A2UIComponent = z.infer<typeof A2UIComponentSchema>;
```

### Message schemas

```typescript
// schema/messages.ts
export const CreateSurfacePayloadSchema = z.object({
  surfaceId: z.string(),
  catalogId: z.string(),
  theme: z.object({
    primaryColor: z.string().optional(),
    backgroundColor: z.string().optional(),
    fontFamily: z.string().optional(),
  }).optional(),
  sendDataModel: z.boolean().optional(),
});

export const UpdateComponentsPayloadSchema = z.object({
  surfaceId: z.string(),
  components: z.array(A2UIComponentSchema),
});

export const UpdateDataModelPayloadSchema = z.object({
  surfaceId: z.string(),
  path: z.string(),
  value: z.unknown().optional(),
  delete: z.boolean().optional(),
});

export const DeleteSurfacePayloadSchema = z.object({
  surfaceId: z.string(),
});

export const A2UIMessageSchema = z.object({
  version: z.literal("v0.9"),
  createSurface: CreateSurfacePayloadSchema.optional(),
  updateComponents: UpdateComponentsPayloadSchema.optional(),
  updateDataModel: UpdateDataModelPayloadSchema.optional(),
  deleteSurface: DeleteSurfacePayloadSchema.optional(),
});

export type A2UIMessage = z.infer<typeof A2UIMessageSchema>;
```

---

## Headless Component System

The package ships `A2UISurface` and `A2UIComponentRenderer` but NO visual implementations:

```tsx
// Consumer usage
import { A2UIProvider, A2UISurface, useA2UI } from 'a2ui-kit/react';

const myComponents = {
  Text: ({ component }) => <p className="my-text">{/* render */}</p>,
  Button: ({ component }) => <button>{/* render */}</button>,
  TextField: ({ component, surfaceId }) => {
    const [value, setValue] = useDataBinding(surfaceId, component.value);
    return <input value={value} onChange={e => setValue(e.target.value)} />;
  },
  // ... provide implementations for components you need
};

function App() {
  return (
    <A2UIProvider registryOverrides={myComponents} onAction={handleAction}>
      <AgentUI />
    </A2UIProvider>
  );
}
```

The demo app in this repo becomes the "reference implementation" showing a full shadcn/ui-based renderer.

### Side Effects & Registry Pattern Change

The current codebase uses `registerDefault()` calls at import time to populate a global default registry. This is a side effect that won't work in a headless package (`"sideEffects": false`).

**New pattern:** No global default registry. The `ComponentRegistry` and `createRegistry()` move to `a2ui-kit/react`. Consumers must explicitly pass their component map to `A2UIProvider` via `registryOverrides` (which becomes the primary - not override - registry). Internally, `A2UIProvider` calls `createRegistry(components)` to build the map.

If no components are provided, `A2UISurface` renders nothing (or a dev-mode warning). This is the correct behavior for a headless library.

### component-registry.ts React Dependency

The `ComponentRegistry` type references `React.ComponentType<...>`, making it a React-specific module. It moves from `core/` to `react/` to keep the `a2ui-kit/core` subpath free of React imports. The `core/` subpath exports only framework-agnostic utilities.

---

## Migration Path

### Step 1: Set up monorepo
- Add `"workspaces": ["packages/*"]` to root `package.json`
- Create `packages/a2ui-kit/` with package.json, tsconfig.json, tsup.config.ts
- Install zod as dev dependency in the package

### Step 2: Create Zod schemas
- Write all Zod schemas in `packages/a2ui-kit/src/schema/` derived from existing TS interfaces
- Export inferred types alongside schemas
- Add schema validation tests

### Step 3: Move core logic
- Copy `src/lib/a2ui/core/` to `packages/a2ui-kit/src/core/`
- Update imports to use Zod-inferred types from `../schema`
- Copy stream parser to `packages/a2ui-kit/src/stream/`

### Step 4: Move React integration
- Copy hooks, context, and headless components (A2UISurface, A2UIComponentRenderer) to `packages/a2ui-kit/src/react/`
- Remove all shadcn component implementations from the package (they stay in the demo app)
- Update imports

### Step 5: Move tests
- Move `__tests__/lib/a2ui/` to `packages/a2ui-kit/__tests__/`
- Update imports to use package paths
- Add new tests for Zod schema validation

### Step 6: Update demo app
- Replace `src/lib/a2ui/` with thin wrapper that imports from `a2ui-kit`
- Register shadcn component implementations via `registryOverrides`
- Verify all pages still work (playground, examples, docs)

### Step 7: Build & verify
- Run `tsup` build, verify all subpath exports resolve
- Run all tests in package and demo app
- Verify `npm pack` produces clean tarball

---

## Testing Strategy

### Package tests (`packages/a2ui-kit/__tests__/`)
- **Existing tests** (migrated): json-pointer, data-store, surface-manager, message-processor
- **New schema tests**: Validate that Zod schemas accept valid A2UI JSON and reject invalid input
- **New core integration tests**: MessageProcessor + DataStore + SurfaceManager working together
- **Type tests**: Verify `z.infer<>` types match expected shapes (tsd or expect-type)

### Demo app verification
- All existing pages render correctly after migration
- Playground still works with live JSON editing
- Examples still demonstrate all component types
- API routes still produce valid A2UI messages (can validate with Zod schemas now)

---

## Verification Checklist

1. `cd packages/a2ui-kit && npm run build` - tsup produces dist/ with all subpath chunks
2. `cd packages/a2ui-kit && npm test` - all unit tests pass
3. `cd packages/a2ui-kit && npm run typecheck` - no type errors
4. `npm run dev` (root) - demo app starts and all pages work
5. `npm run build` (root) - Next.js build succeeds
6. `cd packages/a2ui-kit && npm pack` - tarball contains only dist/ and package.json
7. Import test: `import { A2UIMessageSchema } from 'a2ui-kit/schema'` resolves
8. Import test: `import { A2UIProvider } from 'a2ui-kit/react'` resolves
9. Import test: `import { DataStore } from 'a2ui-kit/core'` resolves
