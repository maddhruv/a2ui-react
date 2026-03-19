/**
 * Manages surface lifecycle and component state.
 * Components are stored flat (adjacency list model) and roots are derived.
 */

import type { A2UIComponent, CreateSurfacePayload } from "../schema";
import { getChildIds } from "./component-utils";

export interface SurfaceState {
  surfaceId: string;
  catalogId: string;
  components: Map<string, A2UIComponent>;
  roots: string[]; // Component IDs not referenced as children
  theme?: CreateSurfacePayload["theme"];
}

export class SurfaceManager {
  private surfaces: Map<string, SurfaceState> = new Map();
  private version = 0;
  private listeners: Set<() => void> = new Set();

  createSurface(payload: CreateSurfacePayload): void {
    this.surfaces.set(payload.surfaceId, {
      surfaceId: payload.surfaceId,
      catalogId: payload.catalogId,
      components: new Map(),
      roots: [],
      theme: payload.theme,
    });
    this.notify();
  }

  deleteSurface(surfaceId: string): void {
    this.surfaces.delete(surfaceId);
    this.notify();
  }

  updateComponents(surfaceId: string, components: A2UIComponent[]): void {
    const surface = this.surfaces.get(surfaceId);
    if (!surface) return;

    // Upsert components by ID
    for (const component of components) {
      surface.components.set(component.id, component);
    }

    // Recompute roots: components not referenced as children by any other component
    const referenced = new Set<string>();
    for (const comp of surface.components.values()) {
      for (const childId of getChildIds(comp)) {
        referenced.add(childId);
      }
    }

    surface.roots = [];
    for (const id of surface.components.keys()) {
      if (!referenced.has(id)) {
        surface.roots.push(id);
      }
    }

    this.notify();
  }

  getSurface(surfaceId: string): SurfaceState | undefined {
    return this.surfaces.get(surfaceId);
  }

  getComponent(surfaceId: string, componentId: string): A2UIComponent | undefined {
    return this.surfaces.get(surfaceId)?.components.get(componentId);
  }

  getSurfaceIds(): string[] {
    return Array.from(this.surfaces.keys());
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
