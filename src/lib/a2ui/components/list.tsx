"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { A2UIComponent, ListComponent } from "a2ui-kit/schema";
import { useDataBinding, A2UIComponentRenderer } from "a2ui-kit/react";

export function A2UIList({
  component,
  surfaceId,
}: {
  component: A2UIComponent;
  surfaceId: string;
}) {
  const list = component as ListComponent;
  const isHorizontal = list.direction === "horizontal";

  // For template-based lists, we render the template component for each item
  // The data binding provides the array data
  const [templateData] = useDataBinding<unknown[]>(
    surfaceId,
    list.template ? { path: list.template.dataBinding } : ([] as unknown[])
  );

  return (
    <div
      className={cn("flex", isHorizontal ? "flex-row" : "flex-col")}
      style={{ gap: list.gap ? `${list.gap * 4}px` : undefined }}
    >
      {list.children?.map((childId) => (
        <A2UIComponentRenderer key={childId} componentId={childId} surfaceId={surfaceId} />
      ))}
      {list.template &&
        Array.isArray(templateData) &&
        templateData.map((_, index) => (
          <A2UIComponentRenderer
            key={`${list.template!.componentId}-${index}`}
            componentId={list.template!.componentId}
            surfaceId={surfaceId}
          />
        ))}
    </div>
  );
}
