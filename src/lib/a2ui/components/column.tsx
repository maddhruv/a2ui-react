"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { A2UIComponent, ColumnComponent } from "a2ui-kit/schema";
import { A2UIComponentRenderer } from "a2ui-kit/react";

const justifyMap: Record<string, string> = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
  around: "justify-around",
  evenly: "justify-evenly",
};

const alignMap: Record<string, string> = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
  baseline: "items-baseline",
};

export function A2UIColumn({
  component,
  surfaceId,
}: {
  component: A2UIComponent;
  surfaceId: string;
}) {
  const col = component as ColumnComponent;

  return (
    <div
      className={cn(
        "flex flex-col",
        justifyMap[col.justify ?? "start"],
        alignMap[col.align ?? "stretch"]
      )}
      style={{ gap: col.gap ? `${col.gap * 4}px` : undefined }}
    >
      {col.children.map((childId) => (
        <A2UIComponentRenderer key={childId} componentId={childId} surfaceId={surfaceId} />
      ))}
    </div>
  );
}
