"use client";

import React from "react";
import { Separator } from "@/components/ui/separator";
import { A2UIComponent, DividerComponent } from "a2ui-kit/schema";

export function A2UIDivider({
  component,
}: {
  component: A2UIComponent;
  surfaceId: string;
}) {
  const divider = component as DividerComponent;
  return <Separator orientation={divider.orientation ?? "horizontal"} className="my-4" />;
}
