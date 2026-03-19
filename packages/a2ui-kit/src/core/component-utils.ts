/**
 * Utility functions for working with A2UI components.
 */

import type { A2UIComponent } from "../schema";

// Helper to get child/children IDs from any component
export function getChildIds(component: A2UIComponent): string[] {
  if ("children" in component && Array.isArray(component.children)) {
    return component.children;
  }
  if ("child" in component && typeof component.child === "string") {
    return [component.child];
  }
  if ("tabs" in component && Array.isArray(component.tabs)) {
    return component.tabs.map((t) => t.child);
  }
  if ("trigger" in component && "content" in component) {
    return [component.trigger as string, component.content as string];
  }
  if ("template" in component && component.template) {
    return [component.template.componentId];
  }
  return [];
}
