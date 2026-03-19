"use client";

import React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { A2UIComponent, CheckBoxComponent } from "a2ui-kit/schema";
import { useDataBinding } from "a2ui-kit/react";

export function A2UICheckBox({
  component,
  surfaceId,
}: {
  component: A2UIComponent;
  surfaceId: string;
}) {
  const cb = component as CheckBoxComponent;
  const [value, setValue] = useDataBinding<boolean>(surfaceId, cb.value);
  const [label] = useDataBinding<string>(surfaceId, cb.label ?? "");
  const [disabled] = useDataBinding<boolean>(surfaceId, cb.disabled ?? false);

  return (
    <div className="flex items-center gap-3 py-0.5">
      <Checkbox
        id={cb.id}
        checked={value ?? false}
        onCheckedChange={(checked) => setValue(checked === true)}
        disabled={disabled}
      />
      {label && (
        <Label htmlFor={cb.id} className="cursor-pointer select-none">
          {label}
        </Label>
      )}
    </div>
  );
}
