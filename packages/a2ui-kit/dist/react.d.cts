import * as react_jsx_runtime from 'react/jsx-runtime';
import React from 'react';
import { S as SurfaceManager, D as DataStore, M as MessageProcessor } from './message-processor-Bx64EkoW.cjs';
import { A as A2UIComponent, b as A2UIComponentType } from './components-DjST3f4L.cjs';
import { R as ResolvedActionEvent, A as ActionDefinition } from './actions-vIinHASP.cjs';
import { A as A2UIMessage } from './messages-aKhel_EY.cjs';
import 'zod';

/**
 * Component registry that maps A2UI component type names to React components.
 * Headless - consumers must provide their own component implementations.
 */

type ComponentRenderer = React.ComponentType<{
    component: A2UIComponent;
    surfaceId: string;
}>;
type ComponentRegistry = Map<string, ComponentRenderer>;
declare function createRegistry(components?: Partial<Record<A2UIComponentType, ComponentRenderer>>): ComponentRegistry;

interface A2UIContextValue {
    surfaceManager: SurfaceManager;
    dataStore: DataStore;
    processor: MessageProcessor;
    registry: ComponentRegistry;
    dispatchAction: (event: ResolvedActionEvent) => void;
    connect: (url: string, options?: RequestInit) => Promise<void>;
    processMessages: (messages: A2UIMessage[]) => void;
}
interface A2UIProviderProps {
    children: React.ReactNode;
    onAction?: (event: ResolvedActionEvent) => Promise<Response | void> | void;
    registryOverrides?: Partial<Record<A2UIComponentType, ComponentRenderer>>;
}
declare function A2UIProvider({ children, onAction, registryOverrides, }: A2UIProviderProps): react_jsx_runtime.JSX.Element;
declare function useA2UIContext(): A2UIContextValue;

declare function useA2UI(): {
    surfaceIds: string[];
    connect: (url: string, options?: RequestInit) => Promise<void>;
    processMessages: (messages: A2UIMessage[]) => void;
    dispatchAction: (event: ResolvedActionEvent) => void;
};

declare function useSurface(surfaceId: string): {
    exists: boolean;
    roots: string[];
    getComponent: (id: string) => A2UIComponent | undefined;
    theme: {
        primaryColor?: string | undefined;
        backgroundColor?: string | undefined;
        fontFamily?: string | undefined;
    } | undefined;
};

declare function useDataBinding<T>(surfaceId: string, binding: T | {
    path: string;
}): [T, (value: T) => void];

declare function useAction(surfaceId: string): {
    dispatch: (action: ActionDefinition) => void;
};

interface A2UISurfaceProps {
    surfaceId: string;
    className?: string;
}
declare function A2UISurface({ surfaceId, className }: A2UISurfaceProps): react_jsx_runtime.JSX.Element | null;

interface A2UIComponentRendererProps {
    componentId: string;
    surfaceId: string;
}
declare function A2UIComponentRenderer({ componentId, surfaceId, }: A2UIComponentRendererProps): react_jsx_runtime.JSX.Element | null;

export { A2UIComponentRenderer, A2UIProvider, A2UISurface, type ComponentRegistry, type ComponentRenderer, createRegistry, useA2UI, useA2UIContext, useAction, useDataBinding, useSurface };
