"use client";

import React from "react";
import { useSurface } from "../hooks/use-surface";
import { A2UIComponentRenderer } from "./a2ui-component";

interface A2UISurfaceProps {
  surfaceId: string;
  className?: string;
}

export function A2UISurface({ surfaceId, className }: A2UISurfaceProps) {
  const { exists, roots } = useSurface(surfaceId);

  if (!exists) {
    return null;
  }

  return (
    <div className={className} data-surface-id={surfaceId}>
      {roots.map((rootId) => (
        <A2UIComponentRenderer
          key={rootId}
          componentId={rootId}
          surfaceId={surfaceId}
        />
      ))}
    </div>
  );
}
