"use client";

import React from "react";
import { A2UIComponent, ImageComponent } from "a2ui-kit/schema";
import { useDataBinding } from "a2ui-kit/react";

export function A2UIImage({
  component,
  surfaceId,
}: {
  component: A2UIComponent;
  surfaceId: string;
}) {
  const img = component as ImageComponent;
  const [src] = useDataBinding<string>(surfaceId, img.src);
  const [alt] = useDataBinding<string>(surfaceId, img.alt ?? "");
  const [width] = useDataBinding<number>(surfaceId, img.width ?? 0);
  const [height] = useDataBinding<number>(surfaceId, img.height ?? 0);

  return (
    <img
      src={src}
      alt={alt}
      style={{
        objectFit: img.fit ?? "cover",
        width: width || undefined,
        height: height || undefined,
      }}
      className="max-w-full rounded-lg"
    />
  );
}
