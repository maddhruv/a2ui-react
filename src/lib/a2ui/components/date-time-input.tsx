"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { A2UIComponent, DateTimeInputComponent } from "a2ui-kit/schema";
import { useDataBinding } from "a2ui-kit/react";

const variantToInputType: Record<string, string> = {
  date: "date",
  time: "time",
  datetime: "datetime-local",
};

export function A2UIDateTimeInput({
  component,
  surfaceId,
}: {
  component: A2UIComponent;
  surfaceId: string;
}) {
  const dt = component as DateTimeInputComponent;
  const [value, setValue] = useDataBinding<string>(surfaceId, dt.value);
  const [label] = useDataBinding<string>(surfaceId, dt.label ?? "");
  const [disabled] = useDataBinding<boolean>(surfaceId, dt.disabled ?? false);

  return (
    <div className="space-y-2">
      {label && <Label htmlFor={dt.id}>{label}</Label>}
      <Input
        id={dt.id}
        type={variantToInputType[dt.variant ?? "date"] ?? "date"}
        value={value ?? ""}
        onChange={(e) => setValue(e.target.value)}
        disabled={disabled}
      />
    </div>
  );
}
