/**
 * Component registry that maps A2UI component type names to React components.
 * Headless - consumers must provide their own component implementations.
 */

import React from "react";
import type { A2UIComponent, A2UIComponentType } from "../schema";

export type ComponentRenderer = React.ComponentType<{
  component: A2UIComponent;
  surfaceId: string;
}>;

export type ComponentRegistry = Map<string, ComponentRenderer>;

export function createRegistry(
  components?: Partial<Record<A2UIComponentType, ComponentRenderer>>
): ComponentRegistry {
  const registry = new Map<string, ComponentRenderer>();
  if (components) {
    for (const [type, renderer] of Object.entries(components)) {
      if (renderer) {
        registry.set(type, renderer);
      }
    }
  }
  return registry;
}
