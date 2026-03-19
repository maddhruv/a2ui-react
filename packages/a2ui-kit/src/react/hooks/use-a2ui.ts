"use client";

import { useSyncExternalStore } from "react";
import { useA2UIContext } from "../context/a2ui-context";

export function useA2UI() {
  const { surfaceManager, connect, processMessages, dispatchAction } =
    useA2UIContext();

  useSyncExternalStore(
    (cb) => surfaceManager.subscribe(cb),
    () => surfaceManager.getSnapshot(),
    () => surfaceManager.getSnapshot()
  );

  return {
    surfaceIds: surfaceManager.getSurfaceIds(),
    connect,
    processMessages,
    dispatchAction,
  };
}
