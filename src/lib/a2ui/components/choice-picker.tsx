"use client";

import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { A2UIComponent, ChoicePickerComponent } from "a2ui-kit/schema";
import { useDataBinding } from "a2ui-kit/react";

export function A2UIChoicePicker({
  component,
  surfaceId,
}: {
  component: A2UIComponent;
  surfaceId: string;
}) {
  const picker = component as ChoicePickerComponent;
  const [value, setValue] = useDataBinding<string>(surfaceId, picker.value);
  const [label] = useDataBinding<string>(surfaceId, picker.label ?? "");
  const [disabled] = useDataBinding<boolean>(surfaceId, picker.disabled ?? false);

  return (
    <div className="grid gap-1.5">
      {label && <Label className="text-sm font-medium text-foreground">{label}</Label>}
      <Select value={value ?? ""} onValueChange={(v) => setValue(v ?? "")} disabled={disabled}>
        <SelectTrigger>
          <SelectValue placeholder="Select an option" />
        </SelectTrigger>
        <SelectContent>
          {picker.options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {typeof option.label === "string" ? option.label : option.value}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
