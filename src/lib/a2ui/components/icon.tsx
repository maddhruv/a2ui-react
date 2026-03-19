"use client";

import React from "react";
import * as LucideIcons from "lucide-react";
import { A2UIComponent, IconComponent } from "a2ui-kit/schema";
import { useDataBinding } from "a2ui-kit/react";

// Convert kebab-case or snake_case to PascalCase for Lucide icon lookup
function toIconName(name: string): string {
  return name
    .split(/[-_]/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join("");
}

export function A2UIIcon({
  component,
  surfaceId,
}: {
  component: A2UIComponent;
  surfaceId: string;
}) {
  const icon = component as IconComponent;
  const [size] = useDataBinding<number>(surfaceId, icon.size ?? 24);
  const [color] = useDataBinding<string>(surfaceId, icon.color ?? "currentColor");

  const iconName = toIconName(icon.name);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const IconComp = (LucideIcons as unknown as Record<string, React.ComponentType<any>>)[iconName];

  if (!IconComp) {
    return <span title={`Icon not found: ${icon.name}`}>?</span>;
  }

  return (
    <span className="inline-flex shrink-0 items-center justify-center">
      <IconComp size={size} color={color} />
    </span>
  );
}
