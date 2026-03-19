export { D as DataStore, M as MessageProcessor, S as SurfaceManager, a as SurfaceState } from './message-processor-Bx64EkoW.cjs';
import { A as A2UIComponent } from './components-DjST3f4L.cjs';
import './messages-aKhel_EY.cjs';
import 'zod';

/**
 * RFC 6901 JSON Pointer implementation.
 * Supports get, set, and remove operations on nested objects.
 */
declare function get(obj: unknown, pointer: string): unknown;
declare function set(obj: unknown, pointer: string, value: unknown): unknown;
declare function remove(obj: unknown, pointer: string): unknown;

declare const jsonPointer_get: typeof get;
declare const jsonPointer_remove: typeof remove;
declare const jsonPointer_set: typeof set;
declare namespace jsonPointer {
  export { jsonPointer_get as get, jsonPointer_remove as remove, jsonPointer_set as set };
}

/**
 * Utility functions for working with A2UI components.
 */

declare function getChildIds(component: A2UIComponent): string[];

export { getChildIds, jsonPointer };
