"use client";

import { useCallback, useSyncExternalStore } from "react";
import { useA2UIContext } from "../context/a2ui-context";
import { isDynamic } from "../../schema";

export function useDataBinding<T>(
  surfaceId: string,
  binding: T | { path: string }
): [T, (value: T) => void] {
  const { dataStore } = useA2UIContext();

  useSyncExternalStore(
    (cb) => dataStore.subscribe(cb),
    () => dataStore.getSnapshot(),
    () => dataStore.getSnapshot()
  );

  const value = dataStore.resolve<T>(surfaceId, binding);

  const setValue = useCallback(
    (newValue: T) => {
      if (isDynamic(binding)) {
        dataStore.applyUpdate(surfaceId, binding.path, newValue);
      }
    },
    [dataStore, surfaceId, binding]
  );

  return [value, setValue];
}
