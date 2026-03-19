"use client";

import React from "react";
import { A2UIComponent, TextComponent } from "a2ui-kit/schema";
import { useDataBinding } from "a2ui-kit/react";

const variantClassMap: Record<string, string> = {
  h1: "text-3xl font-bold font-serif tracking-tight leading-tight",
  h2: "text-2xl font-semibold tabular-nums tracking-tight leading-tight",
  h3: "text-xl font-semibold leading-snug",
  h4: "text-lg font-semibold leading-snug",
  h5: "text-base font-medium leading-normal",
  caption: "text-sm leading-relaxed text-muted-foreground",
  body: "text-sm leading-relaxed text-foreground/80",
};

const variantTagMap: Record<string, keyof React.JSX.IntrinsicElements> = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  caption: "span",
  body: "p",
};

export function A2UIText({
  component,
  surfaceId,
}: {
  component: A2UIComponent;
  surfaceId: string;
}) {
  const text = component as TextComponent;
  const [resolvedText] = useDataBinding<string>(surfaceId, text.text);
  const variant = text.variant ?? "body";
  const Tag = variantTagMap[variant] ?? "p";
  const className = variantClassMap[variant] ?? "";

  return <Tag className={className}>{resolvedText}</Tag>;
}
