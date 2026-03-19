import { z } from 'zod';

// src/schema/data-model.ts
var DynamicBindingSchema = z.object({ path: z.string() });
var DynamicStringSchema = z.union([z.string(), DynamicBindingSchema]);
var DynamicNumberSchema = z.union([z.number(), DynamicBindingSchema]);
var DynamicBooleanSchema = z.union([
  z.boolean(),
  DynamicBindingSchema
]);
function isDynamic(value) {
  return typeof value === "object" && value !== null && "path" in value;
}
var ActionEventSchema = z.object({
  name: z.string(),
  context: z.record(z.string(), z.unknown()).optional()
});
var ActionDefinitionSchema = z.object({
  event: ActionEventSchema
});
var ResolvedActionEventSchema = z.object({
  name: z.string(),
  surfaceId: z.string(),
  context: z.record(z.string(), z.unknown()).optional()
});
var DataBindingPathSchema = z.object({ path: z.string() });
var TextComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Text"),
  text: DynamicStringSchema,
  variant: z.enum(["h1", "h2", "h3", "h4", "h5", "caption", "body"]).optional()
});
var ImageComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Image"),
  src: DynamicStringSchema,
  alt: DynamicStringSchema.optional(),
  fit: z.enum(["cover", "contain", "fill", "none"]).optional(),
  width: DynamicNumberSchema.optional(),
  height: DynamicNumberSchema.optional()
});
var IconComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Icon"),
  name: z.string(),
  size: DynamicNumberSchema.optional(),
  color: DynamicStringSchema.optional()
});
var DividerComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Divider"),
  orientation: z.enum(["horizontal", "vertical"]).optional()
});
var ButtonComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Button"),
  child: z.string(),
  action: ActionDefinitionSchema.optional(),
  variant: z.enum(["default", "destructive", "outline", "secondary", "ghost", "link"]).optional(),
  disabled: DynamicBooleanSchema.optional()
});
var TextFieldComponentSchema = z.object({
  id: z.string(),
  component: z.literal("TextField"),
  label: DynamicStringSchema.optional(),
  placeholder: DynamicStringSchema.optional(),
  value: DataBindingPathSchema,
  variant: z.enum(["text", "email", "password", "number", "tel", "url", "multiline"]).optional(),
  disabled: DynamicBooleanSchema.optional(),
  required: DynamicBooleanSchema.optional()
});
var CheckBoxComponentSchema = z.object({
  id: z.string(),
  component: z.literal("CheckBox"),
  label: DynamicStringSchema.optional(),
  value: DataBindingPathSchema,
  disabled: DynamicBooleanSchema.optional()
});
var ChoicePickerComponentSchema = z.object({
  id: z.string(),
  component: z.literal("ChoicePicker"),
  label: DynamicStringSchema.optional(),
  value: DataBindingPathSchema,
  options: z.array(
    z.object({
      label: DynamicStringSchema,
      value: z.string()
    })
  ),
  variant: z.enum(["dropdown", "radio"]).optional(),
  disabled: DynamicBooleanSchema.optional()
});
var SliderComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Slider"),
  label: DynamicStringSchema.optional(),
  value: DataBindingPathSchema,
  min: z.number().optional(),
  max: z.number().optional(),
  step: z.number().optional(),
  disabled: DynamicBooleanSchema.optional()
});
var DateTimeInputComponentSchema = z.object({
  id: z.string(),
  component: z.literal("DateTimeInput"),
  label: DynamicStringSchema.optional(),
  value: DataBindingPathSchema,
  variant: z.enum(["date", "time", "datetime"]).optional(),
  disabled: DynamicBooleanSchema.optional()
});
var JustifySchema = z.enum([
  "start",
  "center",
  "end",
  "between",
  "around",
  "evenly"
]);
var AlignSchema = z.enum([
  "start",
  "center",
  "end",
  "stretch",
  "baseline"
]);
var RowComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Row"),
  children: z.array(z.string()),
  justify: JustifySchema.optional(),
  align: AlignSchema.optional(),
  gap: z.number().optional(),
  wrap: z.boolean().optional()
});
var ColumnComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Column"),
  children: z.array(z.string()),
  justify: JustifySchema.optional(),
  align: AlignSchema.optional(),
  gap: z.number().optional()
});
var ListComponentSchema = z.object({
  id: z.string(),
  component: z.literal("List"),
  children: z.array(z.string()).optional(),
  direction: z.enum(["vertical", "horizontal"]).optional(),
  gap: z.number().optional(),
  template: z.object({
    dataBinding: z.string(),
    componentId: z.string()
  }).optional()
});
var CardComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Card"),
  child: z.string(),
  title: DynamicStringSchema.optional(),
  subtitle: DynamicStringSchema.optional()
});
var TabsComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Tabs"),
  tabs: z.array(
    z.object({
      label: DynamicStringSchema,
      child: z.string()
    })
  ),
  defaultTab: z.number().optional()
});
var ModalComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Modal"),
  trigger: z.string(),
  content: z.string(),
  title: DynamicStringSchema.optional(),
  description: DynamicStringSchema.optional()
});
var VideoComponentSchema = z.object({
  id: z.string(),
  component: z.literal("Video"),
  src: DynamicStringSchema,
  poster: DynamicStringSchema.optional(),
  autoplay: z.boolean().optional(),
  controls: z.boolean().optional(),
  width: DynamicNumberSchema.optional(),
  height: DynamicNumberSchema.optional()
});
var AudioPlayerComponentSchema = z.object({
  id: z.string(),
  component: z.literal("AudioPlayer"),
  src: DynamicStringSchema,
  autoplay: z.boolean().optional(),
  controls: z.boolean().optional()
});
var A2UIComponentSchema = z.discriminatedUnion("component", [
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
  AudioPlayerComponentSchema
]);
var CreateSurfacePayloadSchema = z.object({
  surfaceId: z.string(),
  catalogId: z.string(),
  theme: z.object({
    primaryColor: z.string().optional(),
    backgroundColor: z.string().optional(),
    fontFamily: z.string().optional()
  }).optional(),
  sendDataModel: z.boolean().optional()
});
var UpdateComponentsPayloadSchema = z.object({
  surfaceId: z.string(),
  components: z.array(A2UIComponentSchema)
});
var UpdateDataModelPayloadSchema = z.object({
  surfaceId: z.string(),
  path: z.string(),
  value: z.unknown().optional(),
  delete: z.boolean().optional()
});
var DeleteSurfacePayloadSchema = z.object({
  surfaceId: z.string()
});
var A2UIMessageSchema = z.object({
  version: z.literal("v0.9"),
  createSurface: CreateSurfacePayloadSchema.optional(),
  updateComponents: UpdateComponentsPayloadSchema.optional(),
  updateDataModel: UpdateDataModelPayloadSchema.optional(),
  deleteSurface: DeleteSurfacePayloadSchema.optional()
});

export { A2UIComponentSchema, A2UIMessageSchema, ActionDefinitionSchema, ActionEventSchema, AudioPlayerComponentSchema, ButtonComponentSchema, CardComponentSchema, CheckBoxComponentSchema, ChoicePickerComponentSchema, ColumnComponentSchema, CreateSurfacePayloadSchema, DateTimeInputComponentSchema, DeleteSurfacePayloadSchema, DividerComponentSchema, DynamicBooleanSchema, DynamicNumberSchema, DynamicStringSchema, IconComponentSchema, ImageComponentSchema, ListComponentSchema, ModalComponentSchema, ResolvedActionEventSchema, RowComponentSchema, SliderComponentSchema, TabsComponentSchema, TextComponentSchema, TextFieldComponentSchema, UpdateComponentsPayloadSchema, UpdateDataModelPayloadSchema, VideoComponentSchema, isDynamic };
