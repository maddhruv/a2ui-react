"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { A2UIComponent, CardComponent } from "a2ui-kit/schema";
import { useDataBinding, A2UIComponentRenderer } from "a2ui-kit/react";

export function A2UICard({
  component,
  surfaceId,
}: {
  component: A2UIComponent;
  surfaceId: string;
}) {
  const card = component as CardComponent;
  const [title] = useDataBinding<string>(surfaceId, card.title ?? "");
  const [subtitle] = useDataBinding<string>(surfaceId, card.subtitle ?? "");

  return (
    <Card className="bg-card transition-all duration-200 hover:shadow-md">
      {(title || subtitle) && (
        <CardHeader className="pb-0">
          {title && <CardTitle>{title}</CardTitle>}
          {subtitle && <CardDescription>{subtitle}</CardDescription>}
        </CardHeader>
      )}
      <CardContent>
        <A2UIComponentRenderer componentId={card.child} surfaceId={surfaceId} />
      </CardContent>
    </Card>
  );
}
