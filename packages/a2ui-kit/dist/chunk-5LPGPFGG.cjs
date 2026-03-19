'use strict';

var zod = require('zod');

// src/schema/data-model.ts
var DynamicBindingSchema = zod.z.object({ path: zod.z.string() });
var DynamicStringSchema = zod.z.union([zod.z.string(), DynamicBindingSchema]);
var DynamicNumberSchema = zod.z.union([zod.z.number(), DynamicBindingSchema]);
var DynamicBooleanSchema = zod.z.union([
  zod.z.boolean(),
  DynamicBindingSchema
]);
function isDynamic(value) {
  return typeof value === "object" && value !== null && "path" in value;
}
var ActionEventSchema = zod.z.object({
  name: zod.z.string(),
  context: zod.z.record(zod.z.string(), zod.z.unknown()).optional()
});
var ActionDefinitionSchema = zod.z.object({
  event: ActionEventSchema
});
var ResolvedActionEventSchema = zod.z.object({
  name: zod.z.string(),
  surfaceId: zod.z.string(),
  context: zod.z.record(zod.z.string(), zod.z.unknown()).optional()
});
var DataBindingPathSchema = zod.z.object({ path: zod.z.string() });
var TextComponentSchema = zod.z.object({
  id: zod.z.string(),
  component: zod.z.literal("Text"),
  text: DynamicStringSchema,
  variant: zod.z.enum(["h1", "h2", "h3", "h4", "h5", "caption", "body"]).optional()
});
var ImageComponentSchema = zod.z.object({
  id: zod.z.string(),
  component: zod.z.literal("Image"),
  src: DynamicStringSchema,
  alt: DynamicStringSchema.optional(),
  fit: zod.z.enum(["cover", "contain", "fill", "none"]).optional(),
  width: DynamicNumberSchema.optional(),
  height: DynamicNumberSchema.optional()
});
var IconComponentSchema = zod.z.object({
  id: zod.z.string(),
  component: zod.z.literal("Icon"),
  name: zod.z.string(),
  size: DynamicNumberSchema.optional(),
  color: DynamicStringSchema.optional()
});
var DividerComponentSchema = zod.z.object({
  id: zod.z.string(),
  component: zod.z.literal("Divider"),
  orientation: zod.z.enum(["horizontal", "vertical"]).optional()
});
var ButtonComponentSchema = zod.z.object({
  id: zod.z.string(),
  component: zod.z.literal("Button"),
  child: zod.z.string(),
  action: ActionDefinitionSchema.optional(),
  variant: zod.z.enum(["default", "destructive", "outline", "secondary", "ghost", "link"]).optional(),
  disabled: DynamicBooleanSchema.optional()
});
var TextFieldComponentSchema = zod.z.object({
  id: zod.z.string(),
  component: zod.z.literal("TextField"),
  label: DynamicStringSchema.optional(),
  placeholder: DynamicStringSchema.optional(),
  value: DataBindingPathSchema,
  variant: zod.z.enum(["text", "email", "password", "number", "tel", "url", "multiline"]).optional(),
  disabled: DynamicBooleanSchema.optional(),
  required: DynamicBooleanSchema.optional()
});
var CheckBoxComponentSchema = zod.z.object({
  id: zod.z.string(),
  component: zod.z.literal("CheckBox"),
  label: DynamicStringSchema.optional(),
  value: DataBindingPathSchema,
  disabled: DynamicBooleanSchema.optional()
});
var ChoicePickerComponentSchema = zod.z.object({
  id: zod.z.string(),
  component: zod.z.literal("ChoicePicker"),
  label: DynamicStringSchema.optional(),
  value: DataBindingPathSchema,
  options: zod.z.array(
    zod.z.object({
      label: DynamicStringSchema,
      value: zod.z.string()
    })
  ),
  variant: zod.z.enum(["dropdown", "radio"]).optional(),
  disabled: DynamicBooleanSchema.optional()
});
var SliderComponentSchema = zod.z.object({
  id: zod.z.string(),
  component: zod.z.literal("Slider"),
  label: DynamicStringSchema.optional(),
  value: DataBindingPathSchema,
  min: zod.z.number().optional(),
  max: zod.z.number().optional(),
  step: zod.z.number().optional(),
  disabled: DynamicBooleanSchema.optional()
});
var DateTimeInputComponentSchema = zod.z.object({
  id: zod.z.string(),
  component: zod.z.literal("DateTimeInput"),
  label: DynamicStringSchema.optional(),
  value: DataBindingPathSchema,
  variant: zod.z.enum(["date", "time", "datetime"]).optional(),
  disabled: DynamicBooleanSchema.optional()
});
var JustifySchema = zod.z.enum([
  "start",
  "center",
  "end",
  "between",
  "around",
  "evenly"
]);
var AlignSchema = zod.z.enum([
  "start",
  "center",
  "end",
  "stretch",
  "baseline"
]);
var RowComponentSchema = zod.z.object({
  id: zod.z.string(),
  component: zod.z.literal("Row"),
  children: zod.z.array(zod.z.string()),
  justify: JustifySchema.optional(),
  align: AlignSchema.optional(),
  gap: zod.z.number().optional(),
  wrap: zod.z.boolean().optional()
});
var ColumnComponentSchema = zod.z.object({
  id: zod.z.string(),
  component: zod.z.literal("Column"),
  children: zod.z.array(zod.z.string()),
  justify: JustifySchema.optional(),
  align: AlignSchema.optional(),
  gap: zod.z.number().optional()
});
var ListComponentSchema = zod.z.object({
  id: zod.z.string(),
  component: zod.z.literal("List"),
  children: zod.z.array(zod.z.string()).optional(),
  direction: zod.z.enum(["vertical", "horizontal"]).optional(),
  gap: zod.z.number().optional(),
  template: zod.z.object({
    dataBinding: zod.z.string(),
    componentId: zod.z.string()
  }).optional()
});
var CardComponentSchema = zod.z.object({
  id: zod.z.string(),
  component: zod.z.literal("Card"),
  child: zod.z.string(),
  title: DynamicStringSchema.optional(),
  subtitle: DynamicStringSchema.optional()
});
var TabsComponentSchema = zod.z.object({
  id: zod.z.string(),
  component: zod.z.literal("Tabs"),
  tabs: zod.z.array(
    zod.z.object({
      label: DynamicStringSchema,
      child: zod.z.string()
    })
  ),
  defaultTab: zod.z.number().optional()
});
var ModalComponentSchema = zod.z.object({
  id: zod.z.string(),
  component: zod.z.literal("Modal"),
  trigger: zod.z.string(),
  content: zod.z.string(),
  title: DynamicStringSchema.optional(),
  description: DynamicStringSchema.optional()
});
var VideoComponentSchema = zod.z.object({
  id: zod.z.string(),
  component: zod.z.literal("Video"),
  src: DynamicStringSchema,
  poster: DynamicStringSchema.optional(),
  autoplay: zod.z.boolean().optional(),
  controls: zod.z.boolean().optional(),
  width: DynamicNumberSchema.optional(),
  height: DynamicNumberSchema.optional()
});
var AudioPlayerComponentSchema = zod.z.object({
  id: zod.z.string(),
  component: zod.z.literal("AudioPlayer"),
  src: DynamicStringSchema,
  autoplay: zod.z.boolean().optional(),
  controls: zod.z.boolean().optional()
});
var A2UIComponentSchema = zod.z.discriminatedUnion("component", [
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
var CreateSurfacePayloadSchema = zod.z.object({
  surfaceId: zod.z.string(),
  catalogId: zod.z.string(),
  theme: zod.z.object({
    primaryColor: zod.z.string().optional(),
    backgroundColor: zod.z.string().optional(),
    fontFamily: zod.z.string().optional()
  }).optional(),
  sendDataModel: zod.z.boolean().optional()
});
var UpdateComponentsPayloadSchema = zod.z.object({
  surfaceId: zod.z.string(),
  components: zod.z.array(A2UIComponentSchema)
});
var UpdateDataModelPayloadSchema = zod.z.object({
  surfaceId: zod.z.string(),
  path: zod.z.string(),
  value: zod.z.unknown().optional(),
  delete: zod.z.boolean().optional()
});
var DeleteSurfacePayloadSchema = zod.z.object({
  surfaceId: zod.z.string()
});
var A2UIMessageSchema = zod.z.object({
  version: zod.z.literal("v0.9"),
  createSurface: CreateSurfacePayloadSchema.optional(),
  updateComponents: UpdateComponentsPayloadSchema.optional(),
  updateDataModel: UpdateDataModelPayloadSchema.optional(),
  deleteSurface: DeleteSurfacePayloadSchema.optional()
});

exports.A2UIComponentSchema = A2UIComponentSchema;
exports.A2UIMessageSchema = A2UIMessageSchema;
exports.ActionDefinitionSchema = ActionDefinitionSchema;
exports.ActionEventSchema = ActionEventSchema;
exports.AudioPlayerComponentSchema = AudioPlayerComponentSchema;
exports.ButtonComponentSchema = ButtonComponentSchema;
exports.CardComponentSchema = CardComponentSchema;
exports.CheckBoxComponentSchema = CheckBoxComponentSchema;
exports.ChoicePickerComponentSchema = ChoicePickerComponentSchema;
exports.ColumnComponentSchema = ColumnComponentSchema;
exports.CreateSurfacePayloadSchema = CreateSurfacePayloadSchema;
exports.DateTimeInputComponentSchema = DateTimeInputComponentSchema;
exports.DeleteSurfacePayloadSchema = DeleteSurfacePayloadSchema;
exports.DividerComponentSchema = DividerComponentSchema;
exports.DynamicBooleanSchema = DynamicBooleanSchema;
exports.DynamicNumberSchema = DynamicNumberSchema;
exports.DynamicStringSchema = DynamicStringSchema;
exports.IconComponentSchema = IconComponentSchema;
exports.ImageComponentSchema = ImageComponentSchema;
exports.ListComponentSchema = ListComponentSchema;
exports.ModalComponentSchema = ModalComponentSchema;
exports.ResolvedActionEventSchema = ResolvedActionEventSchema;
exports.RowComponentSchema = RowComponentSchema;
exports.SliderComponentSchema = SliderComponentSchema;
exports.TabsComponentSchema = TabsComponentSchema;
exports.TextComponentSchema = TextComponentSchema;
exports.TextFieldComponentSchema = TextFieldComponentSchema;
exports.UpdateComponentsPayloadSchema = UpdateComponentsPayloadSchema;
exports.UpdateDataModelPayloadSchema = UpdateDataModelPayloadSchema;
exports.VideoComponentSchema = VideoComponentSchema;
exports.isDynamic = isDynamic;
