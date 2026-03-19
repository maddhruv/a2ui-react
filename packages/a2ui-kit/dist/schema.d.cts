import { z } from 'zod';
export { A as ActionDefinition, a as ActionDefinitionSchema, b as ActionEvent, c as ActionEventSchema, R as ResolvedActionEvent, d as ResolvedActionEventSchema } from './actions-vIinHASP.cjs';
export { A as A2UIComponent, a as A2UIComponentSchema, b as A2UIComponentType, c as AudioPlayerComponent, d as AudioPlayerComponentSchema, B as ButtonComponent, e as ButtonComponentSchema, C as CardComponent, f as CardComponentSchema, g as CheckBoxComponent, h as CheckBoxComponentSchema, i as ChoicePickerComponent, j as ChoicePickerComponentSchema, k as ColumnComponent, l as ColumnComponentSchema, D as DateTimeInputComponent, m as DateTimeInputComponentSchema, n as DividerComponent, o as DividerComponentSchema, I as IconComponent, p as IconComponentSchema, q as ImageComponent, r as ImageComponentSchema, L as ListComponent, s as ListComponentSchema, M as ModalComponent, t as ModalComponentSchema, R as RowComponent, u as RowComponentSchema, S as SliderComponent, v as SliderComponentSchema, T as TabsComponent, w as TabsComponentSchema, x as TextComponent, y as TextComponentSchema, z as TextFieldComponent, E as TextFieldComponentSchema, V as VideoComponent, F as VideoComponentSchema } from './components-DjST3f4L.cjs';
export { A as A2UIMessage, a as A2UIMessageSchema, C as CreateSurfacePayload, b as CreateSurfacePayloadSchema, D as DeleteSurfacePayload, c as DeleteSurfacePayloadSchema, U as UpdateComponentsPayload, d as UpdateComponentsPayloadSchema, e as UpdateDataModelPayload, f as UpdateDataModelPayloadSchema } from './messages-aKhel_EY.cjs';

/**
 * Dynamic value Zod schemas - values that can be static or data-bound via JSON Pointer.
 * When an object with `path` is provided, the value is resolved from the data model
 * at runtime using RFC 6901 JSON Pointer syntax.
 */

declare const DynamicStringSchema: z.ZodUnion<[z.ZodString, z.ZodObject<{
    path: z.ZodString;
}, "strip", z.ZodTypeAny, {
    path: string;
}, {
    path: string;
}>]>;
type DynamicString = z.infer<typeof DynamicStringSchema>;
declare const DynamicNumberSchema: z.ZodUnion<[z.ZodNumber, z.ZodObject<{
    path: z.ZodString;
}, "strip", z.ZodTypeAny, {
    path: string;
}, {
    path: string;
}>]>;
type DynamicNumber = z.infer<typeof DynamicNumberSchema>;
declare const DynamicBooleanSchema: z.ZodUnion<[z.ZodBoolean, z.ZodObject<{
    path: z.ZodString;
}, "strip", z.ZodTypeAny, {
    path: string;
}, {
    path: string;
}>]>;
type DynamicBoolean = z.infer<typeof DynamicBooleanSchema>;
declare function isDynamic(value: unknown): value is {
    path: string;
};

export { type DynamicBoolean, DynamicBooleanSchema, type DynamicNumber, DynamicNumberSchema, type DynamicString, DynamicStringSchema, isDynamic };
