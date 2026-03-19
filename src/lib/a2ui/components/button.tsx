"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { A2UIComponent, ButtonComponent } from "a2ui-kit/schema";
import { useDataBinding, useAction, A2UIComponentRenderer } from "a2ui-kit/react";

export function A2UIButton({
  component,
  surfaceId,
}: {
  component: A2UIComponent;
  surfaceId: string;
}) {
  const btn = component as ButtonComponent;
  const [disabled] = useDataBinding<boolean>(surfaceId, btn.disabled ?? false);
  const { dispatch } = useAction(surfaceId);

  const handleClick = () => {
    if (btn.action) {
      dispatch(btn.action);
    }
  };

  return (
    <Button
      variant={btn.variant ?? "default"}
      disabled={disabled}
      onClick={handleClick}
    >
      <A2UIComponentRenderer componentId={btn.child} surfaceId={surfaceId} />
    </Button>
  );
}
