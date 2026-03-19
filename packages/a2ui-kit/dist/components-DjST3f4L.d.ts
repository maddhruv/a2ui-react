import { z } from 'zod';

/**
 * A2UI v0.9 Basic Catalog component Zod schemas.
 * Each component uses the flat adjacency list model with ID references.
 */

declare const TextComponentSchema: z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"Text">;
    text: z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>;
    variant: z.ZodOptional<z.ZodEnum<["h1", "h2", "h3", "h4", "h5", "caption", "body"]>>;
}, "strip", z.ZodTypeAny, {
    id: string;
    component: "Text";
    text: string | {
        path: string;
    };
    variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "caption" | "body" | undefined;
}, {
    id: string;
    component: "Text";
    text: string | {
        path: string;
    };
    variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "caption" | "body" | undefined;
}>;
type TextComponent = z.infer<typeof TextComponentSchema>;
declare const ImageComponentSchema: z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"Image">;
    src: z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>;
    alt: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    fit: z.ZodOptional<z.ZodEnum<["cover", "contain", "fill", "none"]>>;
    width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
}, "strip", z.ZodTypeAny, {
    id: string;
    component: "Image";
    src: string | {
        path: string;
    };
    alt?: string | {
        path: string;
    } | undefined;
    fit?: "fill" | "cover" | "contain" | "none" | undefined;
    width?: number | {
        path: string;
    } | undefined;
    height?: number | {
        path: string;
    } | undefined;
}, {
    id: string;
    component: "Image";
    src: string | {
        path: string;
    };
    alt?: string | {
        path: string;
    } | undefined;
    fit?: "fill" | "cover" | "contain" | "none" | undefined;
    width?: number | {
        path: string;
    } | undefined;
    height?: number | {
        path: string;
    } | undefined;
}>;
type ImageComponent = z.infer<typeof ImageComponentSchema>;
declare const IconComponentSchema: z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"Icon">;
    name: z.ZodString;
    size: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    color: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
}, "strip", z.ZodTypeAny, {
    name: string;
    id: string;
    component: "Icon";
    size?: number | {
        path: string;
    } | undefined;
    color?: string | {
        path: string;
    } | undefined;
}, {
    name: string;
    id: string;
    component: "Icon";
    size?: number | {
        path: string;
    } | undefined;
    color?: string | {
        path: string;
    } | undefined;
}>;
type IconComponent = z.infer<typeof IconComponentSchema>;
declare const DividerComponentSchema: z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"Divider">;
    orientation: z.ZodOptional<z.ZodEnum<["horizontal", "vertical"]>>;
}, "strip", z.ZodTypeAny, {
    id: string;
    component: "Divider";
    orientation?: "horizontal" | "vertical" | undefined;
}, {
    id: string;
    component: "Divider";
    orientation?: "horizontal" | "vertical" | undefined;
}>;
type DividerComponent = z.infer<typeof DividerComponentSchema>;
declare const ButtonComponentSchema: z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"Button">;
    child: z.ZodString;
    action: z.ZodOptional<z.ZodObject<{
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
    }>>;
    variant: z.ZodOptional<z.ZodEnum<["default", "destructive", "outline", "secondary", "ghost", "link"]>>;
    disabled: z.ZodOptional<z.ZodUnion<[z.ZodBoolean, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
}, "strip", z.ZodTypeAny, {
    id: string;
    component: "Button";
    child: string;
    variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link" | undefined;
    action?: {
        event: {
            name: string;
            context?: Record<string, unknown> | undefined;
        };
    } | undefined;
    disabled?: boolean | {
        path: string;
    } | undefined;
}, {
    id: string;
    component: "Button";
    child: string;
    variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link" | undefined;
    action?: {
        event: {
            name: string;
            context?: Record<string, unknown> | undefined;
        };
    } | undefined;
    disabled?: boolean | {
        path: string;
    } | undefined;
}>;
type ButtonComponent = z.infer<typeof ButtonComponentSchema>;
declare const TextFieldComponentSchema: z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"TextField">;
    label: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    placeholder: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    value: z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>;
    variant: z.ZodOptional<z.ZodEnum<["text", "email", "password", "number", "tel", "url", "multiline"]>>;
    disabled: z.ZodOptional<z.ZodUnion<[z.ZodBoolean, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    required: z.ZodOptional<z.ZodUnion<[z.ZodBoolean, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
}, "strip", z.ZodTypeAny, {
    value: {
        path: string;
    };
    id: string;
    component: "TextField";
    variant?: "number" | "text" | "email" | "password" | "tel" | "url" | "multiline" | undefined;
    disabled?: boolean | {
        path: string;
    } | undefined;
    label?: string | {
        path: string;
    } | undefined;
    placeholder?: string | {
        path: string;
    } | undefined;
    required?: boolean | {
        path: string;
    } | undefined;
}, {
    value: {
        path: string;
    };
    id: string;
    component: "TextField";
    variant?: "number" | "text" | "email" | "password" | "tel" | "url" | "multiline" | undefined;
    disabled?: boolean | {
        path: string;
    } | undefined;
    label?: string | {
        path: string;
    } | undefined;
    placeholder?: string | {
        path: string;
    } | undefined;
    required?: boolean | {
        path: string;
    } | undefined;
}>;
type TextFieldComponent = z.infer<typeof TextFieldComponentSchema>;
declare const CheckBoxComponentSchema: z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"CheckBox">;
    label: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    value: z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>;
    disabled: z.ZodOptional<z.ZodUnion<[z.ZodBoolean, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
}, "strip", z.ZodTypeAny, {
    value: {
        path: string;
    };
    id: string;
    component: "CheckBox";
    disabled?: boolean | {
        path: string;
    } | undefined;
    label?: string | {
        path: string;
    } | undefined;
}, {
    value: {
        path: string;
    };
    id: string;
    component: "CheckBox";
    disabled?: boolean | {
        path: string;
    } | undefined;
    label?: string | {
        path: string;
    } | undefined;
}>;
type CheckBoxComponent = z.infer<typeof CheckBoxComponentSchema>;
declare const ChoicePickerComponentSchema: z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"ChoicePicker">;
    label: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    value: z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>;
    options: z.ZodArray<z.ZodObject<{
        label: z.ZodUnion<[z.ZodString, z.ZodObject<{
            path: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            path: string;
        }, {
            path: string;
        }>]>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        label: string | {
            path: string;
        };
    }, {
        value: string;
        label: string | {
            path: string;
        };
    }>, "many">;
    variant: z.ZodOptional<z.ZodEnum<["dropdown", "radio"]>>;
    disabled: z.ZodOptional<z.ZodUnion<[z.ZodBoolean, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
}, "strip", z.ZodTypeAny, {
    value: {
        path: string;
    };
    options: {
        value: string;
        label: string | {
            path: string;
        };
    }[];
    id: string;
    component: "ChoicePicker";
    variant?: "dropdown" | "radio" | undefined;
    disabled?: boolean | {
        path: string;
    } | undefined;
    label?: string | {
        path: string;
    } | undefined;
}, {
    value: {
        path: string;
    };
    options: {
        value: string;
        label: string | {
            path: string;
        };
    }[];
    id: string;
    component: "ChoicePicker";
    variant?: "dropdown" | "radio" | undefined;
    disabled?: boolean | {
        path: string;
    } | undefined;
    label?: string | {
        path: string;
    } | undefined;
}>;
type ChoicePickerComponent = z.infer<typeof ChoicePickerComponentSchema>;
declare const SliderComponentSchema: z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"Slider">;
    label: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    value: z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>;
    min: z.ZodOptional<z.ZodNumber>;
    max: z.ZodOptional<z.ZodNumber>;
    step: z.ZodOptional<z.ZodNumber>;
    disabled: z.ZodOptional<z.ZodUnion<[z.ZodBoolean, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
}, "strip", z.ZodTypeAny, {
    value: {
        path: string;
    };
    id: string;
    component: "Slider";
    disabled?: boolean | {
        path: string;
    } | undefined;
    label?: string | {
        path: string;
    } | undefined;
    min?: number | undefined;
    max?: number | undefined;
    step?: number | undefined;
}, {
    value: {
        path: string;
    };
    id: string;
    component: "Slider";
    disabled?: boolean | {
        path: string;
    } | undefined;
    label?: string | {
        path: string;
    } | undefined;
    min?: number | undefined;
    max?: number | undefined;
    step?: number | undefined;
}>;
type SliderComponent = z.infer<typeof SliderComponentSchema>;
declare const DateTimeInputComponentSchema: z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"DateTimeInput">;
    label: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    value: z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>;
    variant: z.ZodOptional<z.ZodEnum<["date", "time", "datetime"]>>;
    disabled: z.ZodOptional<z.ZodUnion<[z.ZodBoolean, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
}, "strip", z.ZodTypeAny, {
    value: {
        path: string;
    };
    id: string;
    component: "DateTimeInput";
    variant?: "date" | "time" | "datetime" | undefined;
    disabled?: boolean | {
        path: string;
    } | undefined;
    label?: string | {
        path: string;
    } | undefined;
}, {
    value: {
        path: string;
    };
    id: string;
    component: "DateTimeInput";
    variant?: "date" | "time" | "datetime" | undefined;
    disabled?: boolean | {
        path: string;
    } | undefined;
    label?: string | {
        path: string;
    } | undefined;
}>;
type DateTimeInputComponent = z.infer<typeof DateTimeInputComponentSchema>;
declare const RowComponentSchema: z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"Row">;
    children: z.ZodArray<z.ZodString, "many">;
    justify: z.ZodOptional<z.ZodEnum<["start", "center", "end", "between", "around", "evenly"]>>;
    align: z.ZodOptional<z.ZodEnum<["start", "center", "end", "stretch", "baseline"]>>;
    gap: z.ZodOptional<z.ZodNumber>;
    wrap: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    id: string;
    component: "Row";
    children: string[];
    justify?: "start" | "center" | "end" | "between" | "around" | "evenly" | undefined;
    align?: "start" | "center" | "end" | "stretch" | "baseline" | undefined;
    gap?: number | undefined;
    wrap?: boolean | undefined;
}, {
    id: string;
    component: "Row";
    children: string[];
    justify?: "start" | "center" | "end" | "between" | "around" | "evenly" | undefined;
    align?: "start" | "center" | "end" | "stretch" | "baseline" | undefined;
    gap?: number | undefined;
    wrap?: boolean | undefined;
}>;
type RowComponent = z.infer<typeof RowComponentSchema>;
declare const ColumnComponentSchema: z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"Column">;
    children: z.ZodArray<z.ZodString, "many">;
    justify: z.ZodOptional<z.ZodEnum<["start", "center", "end", "between", "around", "evenly"]>>;
    align: z.ZodOptional<z.ZodEnum<["start", "center", "end", "stretch", "baseline"]>>;
    gap: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    id: string;
    component: "Column";
    children: string[];
    justify?: "start" | "center" | "end" | "between" | "around" | "evenly" | undefined;
    align?: "start" | "center" | "end" | "stretch" | "baseline" | undefined;
    gap?: number | undefined;
}, {
    id: string;
    component: "Column";
    children: string[];
    justify?: "start" | "center" | "end" | "between" | "around" | "evenly" | undefined;
    align?: "start" | "center" | "end" | "stretch" | "baseline" | undefined;
    gap?: number | undefined;
}>;
type ColumnComponent = z.infer<typeof ColumnComponentSchema>;
declare const ListComponentSchema: z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"List">;
    children: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    direction: z.ZodOptional<z.ZodEnum<["vertical", "horizontal"]>>;
    gap: z.ZodOptional<z.ZodNumber>;
    template: z.ZodOptional<z.ZodObject<{
        dataBinding: z.ZodString;
        componentId: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        dataBinding: string;
        componentId: string;
    }, {
        dataBinding: string;
        componentId: string;
    }>>;
}, "strip", z.ZodTypeAny, {
    id: string;
    component: "List";
    children?: string[] | undefined;
    gap?: number | undefined;
    direction?: "horizontal" | "vertical" | undefined;
    template?: {
        dataBinding: string;
        componentId: string;
    } | undefined;
}, {
    id: string;
    component: "List";
    children?: string[] | undefined;
    gap?: number | undefined;
    direction?: "horizontal" | "vertical" | undefined;
    template?: {
        dataBinding: string;
        componentId: string;
    } | undefined;
}>;
type ListComponent = z.infer<typeof ListComponentSchema>;
declare const CardComponentSchema: z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"Card">;
    child: z.ZodString;
    title: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    subtitle: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
}, "strip", z.ZodTypeAny, {
    id: string;
    component: "Card";
    child: string;
    title?: string | {
        path: string;
    } | undefined;
    subtitle?: string | {
        path: string;
    } | undefined;
}, {
    id: string;
    component: "Card";
    child: string;
    title?: string | {
        path: string;
    } | undefined;
    subtitle?: string | {
        path: string;
    } | undefined;
}>;
type CardComponent = z.infer<typeof CardComponentSchema>;
declare const TabsComponentSchema: z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"Tabs">;
    tabs: z.ZodArray<z.ZodObject<{
        label: z.ZodUnion<[z.ZodString, z.ZodObject<{
            path: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            path: string;
        }, {
            path: string;
        }>]>;
        child: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        child: string;
        label: string | {
            path: string;
        };
    }, {
        child: string;
        label: string | {
            path: string;
        };
    }>, "many">;
    defaultTab: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    id: string;
    component: "Tabs";
    tabs: {
        child: string;
        label: string | {
            path: string;
        };
    }[];
    defaultTab?: number | undefined;
}, {
    id: string;
    component: "Tabs";
    tabs: {
        child: string;
        label: string | {
            path: string;
        };
    }[];
    defaultTab?: number | undefined;
}>;
type TabsComponent = z.infer<typeof TabsComponentSchema>;
declare const ModalComponentSchema: z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"Modal">;
    trigger: z.ZodString;
    content: z.ZodString;
    title: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    description: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
}, "strip", z.ZodTypeAny, {
    id: string;
    component: "Modal";
    trigger: string;
    content: string;
    title?: string | {
        path: string;
    } | undefined;
    description?: string | {
        path: string;
    } | undefined;
}, {
    id: string;
    component: "Modal";
    trigger: string;
    content: string;
    title?: string | {
        path: string;
    } | undefined;
    description?: string | {
        path: string;
    } | undefined;
}>;
type ModalComponent = z.infer<typeof ModalComponentSchema>;
declare const VideoComponentSchema: z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"Video">;
    src: z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>;
    poster: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    autoplay: z.ZodOptional<z.ZodBoolean>;
    controls: z.ZodOptional<z.ZodBoolean>;
    width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
}, "strip", z.ZodTypeAny, {
    id: string;
    component: "Video";
    src: string | {
        path: string;
    };
    width?: number | {
        path: string;
    } | undefined;
    height?: number | {
        path: string;
    } | undefined;
    poster?: string | {
        path: string;
    } | undefined;
    autoplay?: boolean | undefined;
    controls?: boolean | undefined;
}, {
    id: string;
    component: "Video";
    src: string | {
        path: string;
    };
    width?: number | {
        path: string;
    } | undefined;
    height?: number | {
        path: string;
    } | undefined;
    poster?: string | {
        path: string;
    } | undefined;
    autoplay?: boolean | undefined;
    controls?: boolean | undefined;
}>;
type VideoComponent = z.infer<typeof VideoComponentSchema>;
declare const AudioPlayerComponentSchema: z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"AudioPlayer">;
    src: z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>;
    autoplay: z.ZodOptional<z.ZodBoolean>;
    controls: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    id: string;
    component: "AudioPlayer";
    src: string | {
        path: string;
    };
    autoplay?: boolean | undefined;
    controls?: boolean | undefined;
}, {
    id: string;
    component: "AudioPlayer";
    src: string | {
        path: string;
    };
    autoplay?: boolean | undefined;
    controls?: boolean | undefined;
}>;
type AudioPlayerComponent = z.infer<typeof AudioPlayerComponentSchema>;
declare const A2UIComponentSchema: z.ZodDiscriminatedUnion<"component", [z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"Text">;
    text: z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>;
    variant: z.ZodOptional<z.ZodEnum<["h1", "h2", "h3", "h4", "h5", "caption", "body"]>>;
}, "strip", z.ZodTypeAny, {
    id: string;
    component: "Text";
    text: string | {
        path: string;
    };
    variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "caption" | "body" | undefined;
}, {
    id: string;
    component: "Text";
    text: string | {
        path: string;
    };
    variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "caption" | "body" | undefined;
}>, z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"Image">;
    src: z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>;
    alt: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    fit: z.ZodOptional<z.ZodEnum<["cover", "contain", "fill", "none"]>>;
    width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
}, "strip", z.ZodTypeAny, {
    id: string;
    component: "Image";
    src: string | {
        path: string;
    };
    alt?: string | {
        path: string;
    } | undefined;
    fit?: "fill" | "cover" | "contain" | "none" | undefined;
    width?: number | {
        path: string;
    } | undefined;
    height?: number | {
        path: string;
    } | undefined;
}, {
    id: string;
    component: "Image";
    src: string | {
        path: string;
    };
    alt?: string | {
        path: string;
    } | undefined;
    fit?: "fill" | "cover" | "contain" | "none" | undefined;
    width?: number | {
        path: string;
    } | undefined;
    height?: number | {
        path: string;
    } | undefined;
}>, z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"Icon">;
    name: z.ZodString;
    size: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    color: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
}, "strip", z.ZodTypeAny, {
    name: string;
    id: string;
    component: "Icon";
    size?: number | {
        path: string;
    } | undefined;
    color?: string | {
        path: string;
    } | undefined;
}, {
    name: string;
    id: string;
    component: "Icon";
    size?: number | {
        path: string;
    } | undefined;
    color?: string | {
        path: string;
    } | undefined;
}>, z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"Button">;
    child: z.ZodString;
    action: z.ZodOptional<z.ZodObject<{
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
    }>>;
    variant: z.ZodOptional<z.ZodEnum<["default", "destructive", "outline", "secondary", "ghost", "link"]>>;
    disabled: z.ZodOptional<z.ZodUnion<[z.ZodBoolean, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
}, "strip", z.ZodTypeAny, {
    id: string;
    component: "Button";
    child: string;
    variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link" | undefined;
    action?: {
        event: {
            name: string;
            context?: Record<string, unknown> | undefined;
        };
    } | undefined;
    disabled?: boolean | {
        path: string;
    } | undefined;
}, {
    id: string;
    component: "Button";
    child: string;
    variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link" | undefined;
    action?: {
        event: {
            name: string;
            context?: Record<string, unknown> | undefined;
        };
    } | undefined;
    disabled?: boolean | {
        path: string;
    } | undefined;
}>, z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"TextField">;
    label: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    placeholder: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    value: z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>;
    variant: z.ZodOptional<z.ZodEnum<["text", "email", "password", "number", "tel", "url", "multiline"]>>;
    disabled: z.ZodOptional<z.ZodUnion<[z.ZodBoolean, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    required: z.ZodOptional<z.ZodUnion<[z.ZodBoolean, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
}, "strip", z.ZodTypeAny, {
    value: {
        path: string;
    };
    id: string;
    component: "TextField";
    variant?: "number" | "text" | "email" | "password" | "tel" | "url" | "multiline" | undefined;
    disabled?: boolean | {
        path: string;
    } | undefined;
    label?: string | {
        path: string;
    } | undefined;
    placeholder?: string | {
        path: string;
    } | undefined;
    required?: boolean | {
        path: string;
    } | undefined;
}, {
    value: {
        path: string;
    };
    id: string;
    component: "TextField";
    variant?: "number" | "text" | "email" | "password" | "tel" | "url" | "multiline" | undefined;
    disabled?: boolean | {
        path: string;
    } | undefined;
    label?: string | {
        path: string;
    } | undefined;
    placeholder?: string | {
        path: string;
    } | undefined;
    required?: boolean | {
        path: string;
    } | undefined;
}>, z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"CheckBox">;
    label: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    value: z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>;
    disabled: z.ZodOptional<z.ZodUnion<[z.ZodBoolean, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
}, "strip", z.ZodTypeAny, {
    value: {
        path: string;
    };
    id: string;
    component: "CheckBox";
    disabled?: boolean | {
        path: string;
    } | undefined;
    label?: string | {
        path: string;
    } | undefined;
}, {
    value: {
        path: string;
    };
    id: string;
    component: "CheckBox";
    disabled?: boolean | {
        path: string;
    } | undefined;
    label?: string | {
        path: string;
    } | undefined;
}>, z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"ChoicePicker">;
    label: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    value: z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>;
    options: z.ZodArray<z.ZodObject<{
        label: z.ZodUnion<[z.ZodString, z.ZodObject<{
            path: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            path: string;
        }, {
            path: string;
        }>]>;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        label: string | {
            path: string;
        };
    }, {
        value: string;
        label: string | {
            path: string;
        };
    }>, "many">;
    variant: z.ZodOptional<z.ZodEnum<["dropdown", "radio"]>>;
    disabled: z.ZodOptional<z.ZodUnion<[z.ZodBoolean, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
}, "strip", z.ZodTypeAny, {
    value: {
        path: string;
    };
    options: {
        value: string;
        label: string | {
            path: string;
        };
    }[];
    id: string;
    component: "ChoicePicker";
    variant?: "dropdown" | "radio" | undefined;
    disabled?: boolean | {
        path: string;
    } | undefined;
    label?: string | {
        path: string;
    } | undefined;
}, {
    value: {
        path: string;
    };
    options: {
        value: string;
        label: string | {
            path: string;
        };
    }[];
    id: string;
    component: "ChoicePicker";
    variant?: "dropdown" | "radio" | undefined;
    disabled?: boolean | {
        path: string;
    } | undefined;
    label?: string | {
        path: string;
    } | undefined;
}>, z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"Slider">;
    label: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    value: z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>;
    min: z.ZodOptional<z.ZodNumber>;
    max: z.ZodOptional<z.ZodNumber>;
    step: z.ZodOptional<z.ZodNumber>;
    disabled: z.ZodOptional<z.ZodUnion<[z.ZodBoolean, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
}, "strip", z.ZodTypeAny, {
    value: {
        path: string;
    };
    id: string;
    component: "Slider";
    disabled?: boolean | {
        path: string;
    } | undefined;
    label?: string | {
        path: string;
    } | undefined;
    min?: number | undefined;
    max?: number | undefined;
    step?: number | undefined;
}, {
    value: {
        path: string;
    };
    id: string;
    component: "Slider";
    disabled?: boolean | {
        path: string;
    } | undefined;
    label?: string | {
        path: string;
    } | undefined;
    min?: number | undefined;
    max?: number | undefined;
    step?: number | undefined;
}>, z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"DateTimeInput">;
    label: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    value: z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>;
    variant: z.ZodOptional<z.ZodEnum<["date", "time", "datetime"]>>;
    disabled: z.ZodOptional<z.ZodUnion<[z.ZodBoolean, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
}, "strip", z.ZodTypeAny, {
    value: {
        path: string;
    };
    id: string;
    component: "DateTimeInput";
    variant?: "date" | "time" | "datetime" | undefined;
    disabled?: boolean | {
        path: string;
    } | undefined;
    label?: string | {
        path: string;
    } | undefined;
}, {
    value: {
        path: string;
    };
    id: string;
    component: "DateTimeInput";
    variant?: "date" | "time" | "datetime" | undefined;
    disabled?: boolean | {
        path: string;
    } | undefined;
    label?: string | {
        path: string;
    } | undefined;
}>, z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"Row">;
    children: z.ZodArray<z.ZodString, "many">;
    justify: z.ZodOptional<z.ZodEnum<["start", "center", "end", "between", "around", "evenly"]>>;
    align: z.ZodOptional<z.ZodEnum<["start", "center", "end", "stretch", "baseline"]>>;
    gap: z.ZodOptional<z.ZodNumber>;
    wrap: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    id: string;
    component: "Row";
    children: string[];
    justify?: "start" | "center" | "end" | "between" | "around" | "evenly" | undefined;
    align?: "start" | "center" | "end" | "stretch" | "baseline" | undefined;
    gap?: number | undefined;
    wrap?: boolean | undefined;
}, {
    id: string;
    component: "Row";
    children: string[];
    justify?: "start" | "center" | "end" | "between" | "around" | "evenly" | undefined;
    align?: "start" | "center" | "end" | "stretch" | "baseline" | undefined;
    gap?: number | undefined;
    wrap?: boolean | undefined;
}>, z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"Column">;
    children: z.ZodArray<z.ZodString, "many">;
    justify: z.ZodOptional<z.ZodEnum<["start", "center", "end", "between", "around", "evenly"]>>;
    align: z.ZodOptional<z.ZodEnum<["start", "center", "end", "stretch", "baseline"]>>;
    gap: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    id: string;
    component: "Column";
    children: string[];
    justify?: "start" | "center" | "end" | "between" | "around" | "evenly" | undefined;
    align?: "start" | "center" | "end" | "stretch" | "baseline" | undefined;
    gap?: number | undefined;
}, {
    id: string;
    component: "Column";
    children: string[];
    justify?: "start" | "center" | "end" | "between" | "around" | "evenly" | undefined;
    align?: "start" | "center" | "end" | "stretch" | "baseline" | undefined;
    gap?: number | undefined;
}>, z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"List">;
    children: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    direction: z.ZodOptional<z.ZodEnum<["vertical", "horizontal"]>>;
    gap: z.ZodOptional<z.ZodNumber>;
    template: z.ZodOptional<z.ZodObject<{
        dataBinding: z.ZodString;
        componentId: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        dataBinding: string;
        componentId: string;
    }, {
        dataBinding: string;
        componentId: string;
    }>>;
}, "strip", z.ZodTypeAny, {
    id: string;
    component: "List";
    children?: string[] | undefined;
    gap?: number | undefined;
    direction?: "horizontal" | "vertical" | undefined;
    template?: {
        dataBinding: string;
        componentId: string;
    } | undefined;
}, {
    id: string;
    component: "List";
    children?: string[] | undefined;
    gap?: number | undefined;
    direction?: "horizontal" | "vertical" | undefined;
    template?: {
        dataBinding: string;
        componentId: string;
    } | undefined;
}>, z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"Card">;
    child: z.ZodString;
    title: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    subtitle: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
}, "strip", z.ZodTypeAny, {
    id: string;
    component: "Card";
    child: string;
    title?: string | {
        path: string;
    } | undefined;
    subtitle?: string | {
        path: string;
    } | undefined;
}, {
    id: string;
    component: "Card";
    child: string;
    title?: string | {
        path: string;
    } | undefined;
    subtitle?: string | {
        path: string;
    } | undefined;
}>, z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"Tabs">;
    tabs: z.ZodArray<z.ZodObject<{
        label: z.ZodUnion<[z.ZodString, z.ZodObject<{
            path: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            path: string;
        }, {
            path: string;
        }>]>;
        child: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        child: string;
        label: string | {
            path: string;
        };
    }, {
        child: string;
        label: string | {
            path: string;
        };
    }>, "many">;
    defaultTab: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    id: string;
    component: "Tabs";
    tabs: {
        child: string;
        label: string | {
            path: string;
        };
    }[];
    defaultTab?: number | undefined;
}, {
    id: string;
    component: "Tabs";
    tabs: {
        child: string;
        label: string | {
            path: string;
        };
    }[];
    defaultTab?: number | undefined;
}>, z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"Modal">;
    trigger: z.ZodString;
    content: z.ZodString;
    title: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    description: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
}, "strip", z.ZodTypeAny, {
    id: string;
    component: "Modal";
    trigger: string;
    content: string;
    title?: string | {
        path: string;
    } | undefined;
    description?: string | {
        path: string;
    } | undefined;
}, {
    id: string;
    component: "Modal";
    trigger: string;
    content: string;
    title?: string | {
        path: string;
    } | undefined;
    description?: string | {
        path: string;
    } | undefined;
}>, z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"Divider">;
    orientation: z.ZodOptional<z.ZodEnum<["horizontal", "vertical"]>>;
}, "strip", z.ZodTypeAny, {
    id: string;
    component: "Divider";
    orientation?: "horizontal" | "vertical" | undefined;
}, {
    id: string;
    component: "Divider";
    orientation?: "horizontal" | "vertical" | undefined;
}>, z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"Video">;
    src: z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>;
    poster: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    autoplay: z.ZodOptional<z.ZodBoolean>;
    controls: z.ZodOptional<z.ZodBoolean>;
    width: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
    height: z.ZodOptional<z.ZodUnion<[z.ZodNumber, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>>;
}, "strip", z.ZodTypeAny, {
    id: string;
    component: "Video";
    src: string | {
        path: string;
    };
    width?: number | {
        path: string;
    } | undefined;
    height?: number | {
        path: string;
    } | undefined;
    poster?: string | {
        path: string;
    } | undefined;
    autoplay?: boolean | undefined;
    controls?: boolean | undefined;
}, {
    id: string;
    component: "Video";
    src: string | {
        path: string;
    };
    width?: number | {
        path: string;
    } | undefined;
    height?: number | {
        path: string;
    } | undefined;
    poster?: string | {
        path: string;
    } | undefined;
    autoplay?: boolean | undefined;
    controls?: boolean | undefined;
}>, z.ZodObject<{
    id: z.ZodString;
    component: z.ZodLiteral<"AudioPlayer">;
    src: z.ZodUnion<[z.ZodString, z.ZodObject<{
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
    }, {
        path: string;
    }>]>;
    autoplay: z.ZodOptional<z.ZodBoolean>;
    controls: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    id: string;
    component: "AudioPlayer";
    src: string | {
        path: string;
    };
    autoplay?: boolean | undefined;
    controls?: boolean | undefined;
}, {
    id: string;
    component: "AudioPlayer";
    src: string | {
        path: string;
    };
    autoplay?: boolean | undefined;
    controls?: boolean | undefined;
}>]>;
type A2UIComponent = z.infer<typeof A2UIComponentSchema>;
type A2UIComponentType = A2UIComponent["component"];

export { type A2UIComponent as A, type ButtonComponent as B, type CardComponent as C, type DateTimeInputComponent as D, TextFieldComponentSchema as E, VideoComponentSchema as F, type IconComponent as I, type ListComponent as L, type ModalComponent as M, type RowComponent as R, type SliderComponent as S, type TabsComponent as T, type VideoComponent as V, A2UIComponentSchema as a, type A2UIComponentType as b, type AudioPlayerComponent as c, AudioPlayerComponentSchema as d, ButtonComponentSchema as e, CardComponentSchema as f, type CheckBoxComponent as g, CheckBoxComponentSchema as h, type ChoicePickerComponent as i, ChoicePickerComponentSchema as j, type ColumnComponent as k, ColumnComponentSchema as l, DateTimeInputComponentSchema as m, type DividerComponent as n, DividerComponentSchema as o, IconComponentSchema as p, type ImageComponent as q, ImageComponentSchema as r, ListComponentSchema as s, ModalComponentSchema as t, RowComponentSchema as u, SliderComponentSchema as v, TabsComponentSchema as w, type TextComponent as x, TextComponentSchema as y, type TextFieldComponent as z };
