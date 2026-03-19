/**
 * Per-surface reactive data store with JSON Pointer-based access.
 * Integrates with React via useSyncExternalStore pattern.
 */

import { isDynamic } from "../schema";
import * as pointer from "./json-pointer";

export class DataStore {
  private surfaces: Map<string, Record<string, unknown>> = new Map();
  private version = 0;
  private listeners: Set<() => void> = new Set();

  createSurface(surfaceId: string): void {
    this.surfaces.set(surfaceId, {});
    this.notify();
  }

  deleteSurface(surfaceId: string): void {
    this.surfaces.delete(surfaceId);
    this.notify();
  }

  applyUpdate(surfaceId: string, path: string, value: unknown): void {
    const data = this.surfaces.get(surfaceId) ?? {};
    const updated = pointer.set(data, path, value) as Record<string, unknown>;
    this.surfaces.set(surfaceId, updated);
    this.notify();
  }

  applyDelete(surfaceId: string, path: string): void {
    const data = this.surfaces.get(surfaceId);
    if (!data) return;
    const updated = pointer.remove(data, path) as Record<string, unknown>;
    this.surfaces.set(surfaceId, updated);
    this.notify();
  }

  getData(surfaceId: string): Record<string, unknown> {
    return this.surfaces.get(surfaceId) ?? {};
  }

  getValue(surfaceId: string, path: string): unknown {
    const data = this.surfaces.get(surfaceId);
    if (!data) return undefined;
    return pointer.get(data, path);
  }

  resolve<T>(surfaceId: string, binding: T | { path: string }): T {
    if (isDynamic(binding)) {
      return this.getValue(surfaceId, binding.path) as T;
    }
    return binding;
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  getSnapshot(): number {
    return this.version;
  }

  private notify(): void {
    this.version++;
    for (const listener of this.listeners) {
      listener();
    }
  }
}
