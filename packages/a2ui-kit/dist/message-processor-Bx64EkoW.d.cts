import { C as CreateSurfacePayload, A as A2UIMessage } from './messages-aKhel_EY.cjs';
import { A as A2UIComponent } from './components-DjST3f4L.cjs';

/**
 * Per-surface reactive data store with JSON Pointer-based access.
 * Integrates with React via useSyncExternalStore pattern.
 */
declare class DataStore {
    private surfaces;
    private version;
    private listeners;
    createSurface(surfaceId: string): void;
    deleteSurface(surfaceId: string): void;
    applyUpdate(surfaceId: string, path: string, value: unknown): void;
    applyDelete(surfaceId: string, path: string): void;
    getData(surfaceId: string): Record<string, unknown>;
    getValue(surfaceId: string, path: string): unknown;
    resolve<T>(surfaceId: string, binding: T | {
        path: string;
    }): T;
    subscribe(listener: () => void): () => void;
    getSnapshot(): number;
    private notify;
}

/**
 * Manages surface lifecycle and component state.
 * Components are stored flat (adjacency list model) and roots are derived.
 */

interface SurfaceState {
    surfaceId: string;
    catalogId: string;
    components: Map<string, A2UIComponent>;
    roots: string[];
    theme?: CreateSurfacePayload["theme"];
}
declare class SurfaceManager {
    private surfaces;
    private version;
    private listeners;
    createSurface(payload: CreateSurfacePayload): void;
    deleteSurface(surfaceId: string): void;
    updateComponents(surfaceId: string, components: A2UIComponent[]): void;
    getSurface(surfaceId: string): SurfaceState | undefined;
    getComponent(surfaceId: string, componentId: string): A2UIComponent | undefined;
    getSurfaceIds(): string[];
    subscribe(listener: () => void): () => void;
    getSnapshot(): number;
    private notify;
}

/**
 * Orchestrates dispatching parsed A2UI messages to the correct handlers.
 */

declare class MessageProcessor {
    private surfaceManager;
    private dataStore;
    constructor(surfaceManager: SurfaceManager, dataStore: DataStore);
    process(message: A2UIMessage): void;
    processAll(messages: A2UIMessage[]): void;
    processStream(response: Response): Promise<void>;
}

export { DataStore as D, MessageProcessor as M, SurfaceManager as S, type SurfaceState as a };
