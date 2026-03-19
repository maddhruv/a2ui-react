"use client";

import React, {
  createContext,
  useContext,
  useMemo,
  useRef,
  useCallback,
} from "react";
import { DataStore } from "../../core/data-store";
import { SurfaceManager } from "../../core/surface-manager";
import { MessageProcessor } from "../../core/message-processor";
import {
  ComponentRegistry,
  ComponentRenderer,
  createRegistry,
} from "../component-registry";
import type { A2UIMessage, A2UIComponentType, ResolvedActionEvent } from "../../schema";

interface A2UIContextValue {
  surfaceManager: SurfaceManager;
  dataStore: DataStore;
  processor: MessageProcessor;
  registry: ComponentRegistry;
  dispatchAction: (event: ResolvedActionEvent) => void;
  connect: (url: string, options?: RequestInit) => Promise<void>;
  processMessages: (messages: A2UIMessage[]) => void;
}

const A2UIContext = createContext<A2UIContextValue | null>(null);

interface A2UIProviderProps {
  children: React.ReactNode;
  onAction?: (event: ResolvedActionEvent) => Promise<Response | void> | void;
  registryOverrides?: Partial<Record<A2UIComponentType, ComponentRenderer>>;
}

export function A2UIProvider({
  children,
  onAction,
  registryOverrides,
}: A2UIProviderProps) {
  const surfaceManagerRef = useRef(new SurfaceManager());
  const dataStoreRef = useRef(new DataStore());
  const processorRef = useRef(
    new MessageProcessor(surfaceManagerRef.current, dataStoreRef.current)
  );
  const registryRef = useRef(createRegistry(registryOverrides));

  const dispatchAction = useCallback(
    async (event: ResolvedActionEvent) => {
      if (!onAction) return;
      const response = await onAction(event);
      if (response instanceof Response) {
        await processorRef.current.processStream(response);
      }
    },
    [onAction]
  );

  const connect = useCallback(async (url: string, options?: RequestInit) => {
    const response = await fetch(url, options);
    await processorRef.current.processStream(response);
  }, []);

  const processMessages = useCallback((messages: A2UIMessage[]) => {
    processorRef.current.processAll(messages);
  }, []);

  const value = useMemo<A2UIContextValue>(
    () => ({
      surfaceManager: surfaceManagerRef.current,
      dataStore: dataStoreRef.current,
      processor: processorRef.current,
      registry: registryRef.current,
      dispatchAction,
      connect,
      processMessages,
    }),
    [dispatchAction, connect, processMessages]
  );

  return (
    <A2UIContext.Provider value={value}>{children}</A2UIContext.Provider>
  );
}

export function useA2UIContext(): A2UIContextValue {
  const context = useContext(A2UIContext);
  if (!context) {
    throw new Error("useA2UIContext must be used within an A2UIProvider");
  }
  return context;
}
