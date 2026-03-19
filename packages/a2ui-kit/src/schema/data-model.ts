/**
 * Dynamic value Zod schemas - values that can be static or data-bound via JSON Pointer.
 * When an object with `path` is provided, the value is resolved from the data model
 * at runtime using RFC 6901 JSON Pointer syntax.
 */

import { z } from "zod";

const DynamicBindingSchema = z.object({ path: z.string() });

export const DynamicStringSchema = z.union([z.string(), DynamicBindingSchema]);
export type DynamicString = z.infer<typeof DynamicStringSchema>;

export const DynamicNumberSchema = z.union([z.number(), DynamicBindingSchema]);
export type DynamicNumber = z.infer<typeof DynamicNumberSchema>;

export const DynamicBooleanSchema = z.union([
  z.boolean(),
  DynamicBindingSchema,
]);
export type DynamicBoolean = z.infer<typeof DynamicBooleanSchema>;

export function isDynamic(value: unknown): value is { path: string } {
  return typeof value === "object" && value !== null && "path" in value;
}
