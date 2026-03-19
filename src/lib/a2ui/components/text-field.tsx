"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { A2UIComponent, TextFieldComponent } from "a2ui-kit/schema";
import { useDataBinding } from "a2ui-kit/react";

const variantToInputType: Record<string, string> = {
  text: "text",
  email: "email",
  password: "password",
  number: "number",
  tel: "tel",
  url: "url",
};

export function A2UITextField({
  component,
  surfaceId,
}: {
  component: A2UIComponent;
  surfaceId: string;
}) {
  const field = component as TextFieldComponent;
  const [value, setValue] = useDataBinding<string>(surfaceId, field.value);
  const [label] = useDataBinding<string>(surfaceId, field.label ?? "");
  const [placeholder] = useDataBinding<string>(surfaceId, field.placeholder ?? "");
  const [disabled] = useDataBinding<boolean>(surfaceId, field.disabled ?? false);

  const isMultiline = field.variant === "multiline";

  return (
    <div className="grid gap-1.5">
      {label && (
        <Label htmlFor={field.id} className="text-sm font-medium text-foreground">
          {label}
        </Label>
      )}
      {isMultiline ? (
        <Textarea
          id={field.id}
          value={value ?? ""}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
        />
      ) : (
        <Input
          id={field.id}
          type={variantToInputType[field.variant ?? "text"] ?? "text"}
          value={value ?? ""}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
        />
      )}
    </div>
  );
}
