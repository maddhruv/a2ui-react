"use client";

import React from "react";
import { A2UIComponent, VideoComponent } from "a2ui-kit/schema";
import { useDataBinding } from "a2ui-kit/react";

export function A2UIVideo({
  component,
  surfaceId,
}: {
  component: A2UIComponent;
  surfaceId: string;
}) {
  const video = component as VideoComponent;
  const [src] = useDataBinding<string>(surfaceId, video.src);
  const [poster] = useDataBinding<string>(surfaceId, video.poster ?? "");
  const [width] = useDataBinding<number>(surfaceId, video.width ?? 0);
  const [height] = useDataBinding<number>(surfaceId, video.height ?? 0);

  return (
    <video
      src={src}
      poster={poster || undefined}
      autoPlay={video.autoplay}
      controls={video.controls ?? true}
      style={{
        width: width || "100%",
        height: height || undefined,
      }}
      className="rounded"
    />
  );
}
