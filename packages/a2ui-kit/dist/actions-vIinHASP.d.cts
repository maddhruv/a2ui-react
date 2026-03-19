import { z } from 'zod';

/**
 * A2UI Action Zod schemas - events sent from client to agent.
 * Actions are triggered by user interactions (button clicks, etc.)
 * and include context data resolved from the data model.
 */

declare const ActionEventSchema: z.ZodObject<{
    name: z.ZodString;
    context: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, "strip", z.ZodTypeAny, {
    name: string;
    context?: Record<string, unknown> | undefined;
}, {
    name: string;
    context?: Record<string, unknown> | undefined;
}>;
type ActionEvent = z.infer<typeof ActionEventSchema>;
declare const ActionDefinitionSchema: z.ZodObject<{
    event: z.ZodObject<{
        name: z.ZodString;
        context: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        context?: Record<string, unknown> | undefined;
    }, {
        name: string;
        context?: Record<string, unknown> | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    event: {
        name: string;
        context?: Record<string, unknown> | undefined;
    };
}, {
    event: {
        name: string;
        context?: Record<string, unknown> | undefined;
    };
}>;
type ActionDefinition = z.infer<typeof ActionDefinitionSchema>;
declare const ResolvedActionEventSchema: z.ZodObject<{
    name: z.ZodString;
    surfaceId: z.ZodString;
    context: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, "strip", z.ZodTypeAny, {
    name: string;
    surfaceId: string;
    context?: Record<string, unknown> | undefined;
}, {
    name: string;
    surfaceId: string;
    context?: Record<string, unknown> | undefined;
}>;
type ResolvedActionEvent = z.infer<typeof ResolvedActionEventSchema>;

export { type ActionDefinition as A, type ResolvedActionEvent as R, ActionDefinitionSchema as a, type ActionEvent as b, ActionEventSchema as c, ResolvedActionEventSchema as d };
