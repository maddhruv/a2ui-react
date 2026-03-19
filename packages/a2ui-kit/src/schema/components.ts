/**
 * A2UI v0.9 Basic Catalog component Zod schemas.
 * Each component uses the flat adjacency list model with ID references.
 */

import { z } from "zod";
import {
  DynamicBooleanSchema,
  DynamicNumberSchema,
  DynamicStringSchema,
} from "./data-model";
import { ActionDefinitionSchema } from "./actions";

// Data-bound path reference (always requires binding for two-way inputs)
const DataBindingPathSchema = z.object({ path: z.string() });

// --- Display Components ---

export const TextComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Text"),
  text: DynamicStringSchema,
  variant: z
    .enum(["h1", "h2", "h3", "h4", "h5", "caption", "body"])
    .optional(),
});
export type TextComponent = z.infer<typeof TextComponentSchema>;

export const ImageComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Image"),
  src: DynamicStringSchema,
  alt: DynamicStringSchema.optional(),
  fit: z.enum(["cover", "contain", "fill", "none"]).optional(),
  width: DynamicNumberSchema.optional(),
  height: DynamicNumberSchema.optional(),
});
export type ImageComponent = z.infer<typeof ImageComponentSchema>;

export const IconComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Icon"),
  name: z.string(),
  size: DynamicNumberSchema.optional(),
  color: DynamicStringSchema.optional(),
});
export type IconComponent = z.infer<typeof IconComponentSchema>;

export const DividerComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Divider"),
  orientation: z.enum(["horizontal", "vertical"]).optional(),
});
export type DividerComponent = z.infer<typeof DividerComponentSchema>;

// --- Action Components ---

export const ButtonComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Button"),
  child: z.string(),
  action: ActionDefinitionSchema.optional(),
  variant: z
    .enum(["default", "destructive", "outline", "secondary", "ghost", "link"])
    .optional(),
  disabled: DynamicBooleanSchema.optional(),
});
export type ButtonComponent = z.infer<typeof ButtonComponentSchema>;

// --- Input Components ---

export const TextFieldComponentSchema = z.object({
  id: z.string(),
  component: z.literal("TextField"),
  label: DynamicStringSchema.optional(),
  placeholder: DynamicStringSchema.optional(),
  value: DataBindingPathSchema,
  variant: z
    .enum(["text", "email", "password", "number", "tel", "url", "multiline"])
    .optional(),
  disabled: DynamicBooleanSchema.optional(),
  required: DynamicBooleanSchema.optional(),
});
export type TextFieldComponent = z.infer<typeof TextFieldComponentSchema>;

export const CheckBoxComponentSchema = z.object({
  id: z.string(),
  component: z.literal("CheckBox"),
  label: DynamicStringSchema.optional(),
  value: DataBindingPathSchema,
  disabled: DynamicBooleanSchema.optional(),
});
export type CheckBoxComponent = z.infer<typeof CheckBoxComponentSchema>;

export const ChoicePickerComponentSchema = z.object({
  id: z.string(),
  component: z.literal("ChoicePicker"),
  label: DynamicStringSchema.optional(),
  value: DataBindingPathSchema,
  options: z.array(
    z.object({
      label: DynamicStringSchema,
      value: z.string(),
    })
  ),
  variant: z.enum(["dropdown", "radio"]).optional(),
  disabled: DynamicBooleanSchema.optional(),
});
export type ChoicePickerComponent = z.infer<typeof ChoicePickerComponentSchema>;

export const SliderComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Slider"),
  label: DynamicStringSchema.optional(),
  value: DataBindingPathSchema,
  min: z.number().optional(),
  max: z.number().optional(),
  step: z.number().optional(),
  disabled: DynamicBooleanSchema.optional(),
});
export type SliderComponent = z.infer<typeof SliderComponentSchema>;

export const DateTimeInputComponentSchema = z.object({
  id: z.string(),
  component: z.literal("DateTimeInput"),
  label: DynamicStringSchema.optional(),
  value: DataBindingPathSchema,
  variant: z.enum(["date", "time", "datetime"]).optional(),
  disabled: DynamicBooleanSchema.optional(),
});
export type DateTimeInputComponent = z.infer<
  typeof DateTimeInputComponentSchema
>;

// --- Layout Components ---

const JustifySchema = z.enum([
  "start",
  "center",
  "end",
  "between",
  "around",
  "evenly",
]);
const AlignSchema = z.enum([
  "start",
  "center",
  "end",
  "stretch",
  "baseline",
]);

export const RowComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Row"),
  children: z.array(z.string()),
  justify: JustifySchema.optional(),
  align: AlignSchema.optional(),
  gap: z.number().optional(),
  wrap: z.boolean().optional(),
});
export type RowComponent = z.infer<typeof RowComponentSchema>;

export const ColumnComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Column"),
  children: z.array(z.string()),
  justify: JustifySchema.optional(),
  align: AlignSchema.optional(),
  gap: z.number().optional(),
});
export type ColumnComponent = z.infer<typeof ColumnComponentSchema>;

export const ListComponentSchema = z.object({
  id: z.string(),
  component: z.literal("List"),
  children: z.array(z.string()).optional(),
  direction: z.enum(["vertical", "horizontal"]).optional(),
  gap: z.number().optional(),
  template: z
    .object({
      dataBinding: z.string(),
      componentId: z.string(),
    })
    .optional(),
});
export type ListComponent = z.infer<typeof ListComponentSchema>;

// --- Container Components ---

export const CardComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Card"),
  child: z.string(),
  title: DynamicStringSchema.optional(),
  subtitle: DynamicStringSchema.optional(),
});
export type CardComponent = z.infer<typeof CardComponentSchema>;

export const TabsComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Tabs"),
  tabs: z.array(
    z.object({
      label: DynamicStringSchema,
      child: z.string(),
    })
  ),
  defaultTab: z.number().optional(),
});
export type TabsComponent = z.infer<typeof TabsComponentSchema>;

export const ModalComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Modal"),
  trigger: z.string(),
  content: z.string(),
  title: DynamicStringSchema.optional(),
  description: DynamicStringSchema.optional(),
});
export type ModalComponent = z.infer<typeof ModalComponentSchema>;

// --- Media Components ---

export const VideoComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Video"),
  src: DynamicStringSchema,
  poster: DynamicStringSchema.optional(),
  autoplay: z.boolean().optional(),
  controls: z.boolean().optional(),
  width: DynamicNumberSchema.optional(),
  height: DynamicNumberSchema.optional(),
});
export type VideoComponent = z.infer<typeof VideoComponentSchema>;

export const AudioPlayerComponentSchema = z.object({
  id: z.string(),
  component: z.literal("AudioPlayer"),
  src: DynamicStringSchema,
  autoplay: z.boolean().optional(),
  controls: z.boolean().optional(),
});
export type AudioPlayerComponent = z.infer<typeof AudioPlayerComponentSchema>;

// --- Union type ---

export const A2UIComponentSchema = z.discriminatedUnion("component", [
  TextComponentSchema,
  ImageComponentSchema,
  IconComponentSchema,
  ButtonComponentSchema,
  TextFieldComponentSchema,
  CheckBoxComponentSchema,
  ChoicePickerComponentSchema,
  SliderComponentSchema,
  DateTimeInputComponentSchema,
  RowComponentSchema,
  ColumnComponentSchema,
  ListComponentSchema,
  CardComponentSchema,
  TabsComponentSchema,
  ModalComponentSchema,
  DividerComponentSchema,
  VideoComponentSchema,
  AudioPlayerComponentSchema,
]);
export type A2UIComponent = z.infer<typeof A2UIComponentSchema>;

export type A2UIComponentType = A2UIComponent["component"];
