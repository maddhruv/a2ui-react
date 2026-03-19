"use client";

import { useCallback } from "react";
import { useA2UIContext } from "../context/a2ui-context";
import { isDynamic } from "../../schema";
import type { ActionDefinition, ResolvedActionEvent } from "../../schema";

export function useAction(surfaceId: string) {
  const { dataStore, dispatchAction } = useA2UIContext();

  const dispatch = useCallback(
    (action: ActionDefinition) => {
      const resolvedContext: Record<string, unknown> = {};

      if (action.event.context) {
        for (const [key, binding] of Object.entries(action.event.context)) {
          if (isDynamic(binding)) {
            resolvedContext[key] = dataStore.getValue(
              surfaceId,
              binding.path
            );
          } else {
            resolvedContext[key] = binding;
          }
        }
      }

      const resolved: ResolvedActionEvent = {
        name: action.event.name,
        surfaceId,
        context: resolvedContext,
      };

      dispatchAction(resolved);
    },
    [dataStore, surfaceId, dispatchAction]
  );

  return { dispatch };
}
