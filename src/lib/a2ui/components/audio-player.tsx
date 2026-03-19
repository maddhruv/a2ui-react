"use client";

import React from "react";
import { A2UIComponent, AudioPlayerComponent } from "a2ui-kit/schema";
import { useDataBinding } from "a2ui-kit/react";

export function A2UIAudioPlayer({
  component,
  surfaceId,
}: {
  component: A2UIComponent;
  surfaceId: string;
}) {
  const audio = component as AudioPlayerComponent;
  const [src] = useDataBinding<string>(surfaceId, audio.src);

  return (
    <audio
      src={src}
      autoPlay={audio.autoplay}
      controls={audio.controls ?? true}
      className="w-full"
    />
  );
}
