"use client";

import React from "react";
import { useA2UIContext } from "../context/a2ui-context";
import { useSurface } from "../hooks/use-surface";

interface A2UIComponentRendererProps {
  componentId: string;
  surfaceId: string;
}

export function A2UIComponentRenderer({
  componentId,
  surfaceId,
}: A2UIComponentRendererProps) {
  const { registry } = useA2UIContext();
  const { getComponent } = useSurface(surfaceId);

  const component = getComponent(componentId);
  if (!component) return null;

  const Renderer = registry.get(component.component);
  if (!Renderer) {
    if (process.env.NODE_ENV === "development") {
      console.warn(
        `[a2ui-kit] No renderer registered for component type: "${component.component}". ` +
          "Provide it via registryOverrides on A2UIProvider."
      );
    }
    return null;
  }

  return <Renderer component={component} surfaceId={surfaceId} />;
}
