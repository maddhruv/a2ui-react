/**
 * A2UI Action Zod schemas - events sent from client to agent.
 * Actions are triggered by user interactions (button clicks, etc.)
 * and include context data resolved from the data model.
 */

import { z } from "zod";

export const ActionEventSchema = z.object({
  name: z.string(),
  context: z.record(z.string(), z.unknown()).optional(),
});
export type ActionEvent = z.infer<typeof ActionEventSchema>;

export const ActionDefinitionSchema = z.object({
  event: ActionEventSchema,
});
export type ActionDefinition = z.infer<typeof ActionDefinitionSchema>;

export const ResolvedActionEventSchema = z.object({
  name: z.string(),
  surfaceId: z.string(),
  context: z.record(z.string(), z.unknown()).optional(),
});
export type ResolvedActionEvent = z.infer<typeof ResolvedActionEventSchema>;
