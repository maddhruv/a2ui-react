"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { A2UIComponent, RowComponent } from "a2ui-kit/schema";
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

export function A2UIRow({
  component,
  surfaceId,
}: {
  component: A2UIComponent;
  surfaceId: string;
}) {
  const row = component as RowComponent;

  return (
    <div
      className={cn(
        "flex flex-row",
        justifyMap[row.justify ?? "start"],
        alignMap[row.align ?? "start"],
        row.wrap && "flex-wrap"
      )}
      style={{ gap: row.gap ? `${row.gap * 4}px` : undefined }}
    >
      {row.children.map((childId) => (
        <A2UIComponentRenderer key={childId} componentId={childId} surfaceId={surfaceId} />
      ))}
    </div>
  );
}
