"use client";

import { useSyncExternalStore } from "react";
import { useA2UIContext } from "../context/a2ui-context";
import type { A2UIComponent } from "../../schema";

export function useSurface(surfaceId: string) {
  const { surfaceManager } = useA2UIContext();

  useSyncExternalStore(
    (cb) => surfaceManager.subscribe(cb),
    () => surfaceManager.getSnapshot(),
    () => surfaceManager.getSnapshot()
  );

  const surface = surfaceManager.getSurface(surfaceId);

  return {
    exists: !!surface,
    roots: surface?.roots ?? [],
    getComponent: (id: string): A2UIComponent | undefined =>
      surfaceManager.getComponent(surfaceId, id),
    theme: surface?.theme,
  };
}
