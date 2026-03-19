# Contributing to A2UI React

Thanks for your interest in contributing! This guide will help you get started.

## Setup

```bash
git clone https://github.com/maddhruv/a2ui-react.git
cd a2ui-react
npm install
npm run dev
```

## Development

```bash
npm run dev        # Start dev server at http://localhost:3000
npm test           # Run tests
npm run build      # Production build
npm run lint       # ESLint
```

## Project Structure

- `src/lib/a2ui/` - The A2UI renderer library (types, core, hooks, components)
- `src/app/` - Next.js demo app (pages, API routes)
- `src/components/` - Shared UI components (Shadcn/UI, layout)
- `__tests__/` - Unit tests (Vitest)

## Adding a New Component

1. Define the component type in `src/lib/a2ui/types/components.ts`
2. Add it to the `A2UIComponent` union type
3. Update `getChildIds()` if it has child references
4. Create the React implementation in `src/lib/a2ui/components/`
5. Register it in `src/lib/a2ui/index.ts`
6. Add to the component catalog docs at `src/app/docs/components/page.tsx`

## Guidelines

- Write TypeScript with strict types
- Use Shadcn/UI components where possible
- Follow the existing patterns for hooks and data binding
- Add tests for core logic changes
- Keep components as "use client" since they use React hooks

## Pull Requests

- Keep PRs focused on a single change
- Include a description of what changed and why
- Make sure tests pass (`npm test`) and build succeeds (`npm run build`)
