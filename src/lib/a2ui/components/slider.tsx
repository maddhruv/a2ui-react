"use client";

import React from "react";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { A2UIComponent, SliderComponent } from "a2ui-kit/schema";
import { useDataBinding } from "a2ui-kit/react";

export function A2UISlider({
  component,
  surfaceId,
}: {
  component: A2UIComponent;
  surfaceId: string;
}) {
  const slider = component as SliderComponent;
  const [value, setValue] = useDataBinding<number>(surfaceId, slider.value);
  const [label] = useDataBinding<string>(surfaceId, slider.label ?? "");
  const [disabled] = useDataBinding<boolean>(surfaceId, slider.disabled ?? false);

  return (
    <div className="grid gap-3">
      {label && (
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium text-foreground">{label}</Label>
          <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-semibold tabular-nums text-foreground">
            {value ?? slider.min ?? 0}
          </span>
        </div>
      )}
      <Slider
        value={[value ?? slider.min ?? 0]}
        onValueChange={(v) => setValue(Array.isArray(v) ? v[0] : v)}
        min={slider.min ?? 0}
        max={slider.max ?? 100}
        step={slider.step ?? 1}
        disabled={disabled}
      />
    </div>
  );
}
