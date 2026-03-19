/**
 * A2UI v0.9 message Zod schemas.
 * Messages are sent as JSONL (one JSON object per line) for streaming support.
 */

import { z } from "zod";
import { A2UIComponentSchema } from "./components";

export const CreateSurfacePayloadSchema = z.object({
  surfaceId: z.string(),
  catalogId: z.string(),
  theme: z
    .object({
      primaryColor: z.string().optional(),
      backgroundColor: z.string().optional(),
      fontFamily: z.string().optional(),
    })
    .optional(),
  sendDataModel: z.boolean().optional(),
});
export type CreateSurfacePayload = z.infer<typeof CreateSurfacePayloadSchema>;

export const UpdateComponentsPayloadSchema = z.object({
  surfaceId: z.string(),
  components: z.array(A2UIComponentSchema),
});
export type UpdateComponentsPayload = z.infer<
  typeof UpdateComponentsPayloadSchema
>;

export const UpdateDataModelPayloadSchema = z.object({
  surfaceId: z.string(),
  path: z.string(),
  value: z.unknown().optional(),
  delete: z.boolean().optional(),
});
export type UpdateDataModelPayload = z.infer<
  typeof UpdateDataModelPayloadSchema
>;

export const DeleteSurfacePayloadSchema = z.object({
  surfaceId: z.string(),
});
export type DeleteSurfacePayload = z.infer<typeof DeleteSurfacePayloadSchema>;

export const A2UIMessageSchema = z.object({
  version: z.literal("v0.9"),
  createSurface: CreateSurfacePayloadSchema.optional(),
  updateComponents: UpdateComponentsPayloadSchema.optional(),
  updateDataModel: UpdateDataModelPayloadSchema.optional(),
  deleteSurface: DeleteSurfacePayloadSchema.optional(),
});
export type A2UIMessage = z.infer<typeof A2UIMessageSchema>;
