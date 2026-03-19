import { z } from 'zod';

/**
 * A2UI v0.9 message Zod schemas.
 * Messages are sent as JSONL (one JSON object per line) for streaming support.
 */

declare const CreateSurfacePayloadSchema: z.ZodObject<{
    surfaceId: z.ZodString;
    catalogId: z.ZodString;
    theme: z.ZodOptional<z.ZodObject<{
        primaryColor: z.ZodOptional<z.ZodString>;
        backgroundColor: z.ZodOptional<z.ZodString>;
        fontFamily: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        primaryColor?: string | undefined;
        backgroundColor?: string | undefined;
        fontFamily?: string | undefined;
    }, {
        primaryColor?: string | undefined;
        backgroundColor?: string | undefined;
        fontFamily?: string | undefined;
    }>>;
    sendDataModel: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    surfaceId: string;
    catalogId: string;
    theme?: {
        primaryColor?: string | undefined;
        backgroundColor?: string | undefined;
        fontFamily?: string | undefined;
    } | undefined;
    sendDataModel?: boolean | undefined;
}, {
    surfaceId: string;
    catalogId: string;
    theme?: {
        primaryColor?: string | undefined;
        backgroundColor?: string | undefined;
        fontFamily?: string | undefined;
    } | undefined;
    sendDataModel?: boolean | undefined;
}>;
type CreateSurfacePayload = z.infer<typeof CreateSurfacePayloadSchema>;
declare const UpdateComponentsPayloadSchema: z.ZodObject<{
    surfaceId: z.ZodString;
    components: z.ZodArray<z.ZodDiscriminatedUnion<"component", [z.ZodObject<{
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
    }>]>, "many">;
}, "strip", z.ZodTypeAny, {
    surfaceId: string;
    components: ({
        id: string;
        component: "Text";
        text: string | {
            path: string;
        };
        variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "caption" | "body" | undefined;
    } | {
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
    } | {
        name: string;
        id: string;
        component: "Icon";
        size?: number | {
            path: string;
        } | undefined;
        color?: string | {
            path: string;
        } | undefined;
    } | {
        id: string;
        component: "Divider";
        orientation?: "horizontal" | "vertical" | undefined;
    } | {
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
    } | {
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
    } | {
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
    } | {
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
    } | {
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
    } | {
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
    } | {
        id: string;
        component: "Row";
        children: string[];
        justify?: "start" | "center" | "end" | "between" | "around" | "evenly" | undefined;
        align?: "start" | "center" | "end" | "stretch" | "baseline" | undefined;
        gap?: number | undefined;
        wrap?: boolean | undefined;
    } | {
        id: string;
        component: "Column";
        children: string[];
        justify?: "start" | "center" | "end" | "between" | "around" | "evenly" | undefined;
        align?: "start" | "center" | "end" | "stretch" | "baseline" | undefined;
        gap?: number | undefined;
    } | {
        id: string;
        component: "List";
        children?: string[] | undefined;
        gap?: number | undefined;
        direction?: "horizontal" | "vertical" | undefined;
        template?: {
            dataBinding: string;
            componentId: string;
        } | undefined;
    } | {
        id: string;
        component: "Card";
        child: string;
        title?: string | {
            path: string;
        } | undefined;
        subtitle?: string | {
            path: string;
        } | undefined;
    } | {
        id: string;
        component: "Tabs";
        tabs: {
            child: string;
            label: string | {
                path: string;
            };
        }[];
        defaultTab?: number | undefined;
    } | {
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
    } | {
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
    } | {
        id: string;
        component: "AudioPlayer";
        src: string | {
            path: string;
        };
        autoplay?: boolean | undefined;
        controls?: boolean | undefined;
    })[];
}, {
    surfaceId: string;
    components: ({
        id: string;
        component: "Text";
        text: string | {
            path: string;
        };
        variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "caption" | "body" | undefined;
    } | {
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
    } | {
        name: string;
        id: string;
        component: "Icon";
        size?: number | {
            path: string;
        } | undefined;
        color?: string | {
            path: string;
        } | undefined;
    } | {
        id: string;
        component: "Divider";
        orientation?: "horizontal" | "vertical" | undefined;
    } | {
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
    } | {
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
    } | {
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
    } | {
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
    } | {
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
    } | {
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
    } | {
        id: string;
        component: "Row";
        children: string[];
        justify?: "start" | "center" | "end" | "between" | "around" | "evenly" | undefined;
        align?: "start" | "center" | "end" | "stretch" | "baseline" | undefined;
        gap?: number | undefined;
        wrap?: boolean | undefined;
    } | {
        id: string;
        component: "Column";
        children: string[];
        justify?: "start" | "center" | "end" | "between" | "around" | "evenly" | undefined;
        align?: "start" | "center" | "end" | "stretch" | "baseline" | undefined;
        gap?: number | undefined;
    } | {
        id: string;
        component: "List";
        children?: string[] | undefined;
        gap?: number | undefined;
        direction?: "horizontal" | "vertical" | undefined;
        template?: {
            dataBinding: string;
            componentId: string;
        } | undefined;
    } | {
        id: string;
        component: "Card";
        child: string;
        title?: string | {
            path: string;
        } | undefined;
        subtitle?: string | {
            path: string;
        } | undefined;
    } | {
        id: string;
        component: "Tabs";
        tabs: {
            child: string;
            label: string | {
                path: string;
            };
        }[];
        defaultTab?: number | undefined;
    } | {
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
    } | {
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
    } | {
        id: string;
        component: "AudioPlayer";
        src: string | {
            path: string;
        };
        autoplay?: boolean | undefined;
        controls?: boolean | undefined;
    })[];
}>;
type UpdateComponentsPayload = z.infer<typeof UpdateComponentsPayloadSchema>;
declare const UpdateDataModelPayloadSchema: z.ZodObject<{
    surfaceId: z.ZodString;
    path: z.ZodString;
    value: z.ZodOptional<z.ZodUnknown>;
    delete: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    path: string;
    surfaceId: string;
    value?: unknown;
    delete?: boolean | undefined;
}, {
    path: string;
    surfaceId: string;
    value?: unknown;
    delete?: boolean | undefined;
}>;
type UpdateDataModelPayload = z.infer<typeof UpdateDataModelPayloadSchema>;
declare const DeleteSurfacePayloadSchema: z.ZodObject<{
    surfaceId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    surfaceId: string;
}, {
    surfaceId: string;
}>;
type DeleteSurfacePayload = z.infer<typeof DeleteSurfacePayloadSchema>;
declare const A2UIMessageSchema: z.ZodObject<{
    version: z.ZodLiteral<"v0.9">;
    createSurface: z.ZodOptional<z.ZodObject<{
        surfaceId: z.ZodString;
        catalogId: z.ZodString;
        theme: z.ZodOptional<z.ZodObject<{
            primaryColor: z.ZodOptional<z.ZodString>;
            backgroundColor: z.ZodOptional<z.ZodString>;
            fontFamily: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            primaryColor?: string | undefined;
            backgroundColor?: string | undefined;
            fontFamily?: string | undefined;
        }, {
            primaryColor?: string | undefined;
            backgroundColor?: string | undefined;
            fontFamily?: string | undefined;
        }>>;
        sendDataModel: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        surfaceId: string;
        catalogId: string;
        theme?: {
            primaryColor?: string | undefined;
            backgroundColor?: string | undefined;
            fontFamily?: string | undefined;
        } | undefined;
        sendDataModel?: boolean | undefined;
    }, {
        surfaceId: string;
        catalogId: string;
        theme?: {
            primaryColor?: string | undefined;
            backgroundColor?: string | undefined;
            fontFamily?: string | undefined;
        } | undefined;
        sendDataModel?: boolean | undefined;
    }>>;
    updateComponents: z.ZodOptional<z.ZodObject<{
        surfaceId: z.ZodString;
        components: z.ZodArray<z.ZodDiscriminatedUnion<"component", [z.ZodObject<{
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
        }>]>, "many">;
    }, "strip", z.ZodTypeAny, {
        surfaceId: string;
        components: ({
            id: string;
            component: "Text";
            text: string | {
                path: string;
            };
            variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "caption" | "body" | undefined;
        } | {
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
        } | {
            name: string;
            id: string;
            component: "Icon";
            size?: number | {
                path: string;
            } | undefined;
            color?: string | {
                path: string;
            } | undefined;
        } | {
            id: string;
            component: "Divider";
            orientation?: "horizontal" | "vertical" | undefined;
        } | {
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
        } | {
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
        } | {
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
        } | {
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
        } | {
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
        } | {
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
        } | {
            id: string;
            component: "Row";
            children: string[];
            justify?: "start" | "center" | "end" | "between" | "around" | "evenly" | undefined;
            align?: "start" | "center" | "end" | "stretch" | "baseline" | undefined;
            gap?: number | undefined;
            wrap?: boolean | undefined;
        } | {
            id: string;
            component: "Column";
            children: string[];
            justify?: "start" | "center" | "end" | "between" | "around" | "evenly" | undefined;
            align?: "start" | "center" | "end" | "stretch" | "baseline" | undefined;
            gap?: number | undefined;
        } | {
            id: string;
            component: "List";
            children?: string[] | undefined;
            gap?: number | undefined;
            direction?: "horizontal" | "vertical" | undefined;
            template?: {
                dataBinding: string;
                componentId: string;
            } | undefined;
        } | {
            id: string;
            component: "Card";
            child: string;
            title?: string | {
                path: string;
            } | undefined;
            subtitle?: string | {
                path: string;
            } | undefined;
        } | {
            id: string;
            component: "Tabs";
            tabs: {
                child: string;
                label: string | {
                    path: string;
                };
            }[];
            defaultTab?: number | undefined;
        } | {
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
        } | {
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
        } | {
            id: string;
            component: "AudioPlayer";
            src: string | {
                path: string;
            };
            autoplay?: boolean | undefined;
            controls?: boolean | undefined;
        })[];
    }, {
        surfaceId: string;
        components: ({
            id: string;
            component: "Text";
            text: string | {
                path: string;
            };
            variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "caption" | "body" | undefined;
        } | {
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
        } | {
            name: string;
            id: string;
            component: "Icon";
            size?: number | {
                path: string;
            } | undefined;
            color?: string | {
                path: string;
            } | undefined;
        } | {
            id: string;
            component: "Divider";
            orientation?: "horizontal" | "vertical" | undefined;
        } | {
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
        } | {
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
        } | {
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
        } | {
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
        } | {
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
        } | {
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
        } | {
            id: string;
            component: "Row";
            children: string[];
            justify?: "start" | "center" | "end" | "between" | "around" | "evenly" | undefined;
            align?: "start" | "center" | "end" | "stretch" | "baseline" | undefined;
            gap?: number | undefined;
            wrap?: boolean | undefined;
        } | {
            id: string;
            component: "Column";
            children: string[];
            justify?: "start" | "center" | "end" | "between" | "around" | "evenly" | undefined;
            align?: "start" | "center" | "end" | "stretch" | "baseline" | undefined;
            gap?: number | undefined;
        } | {
            id: string;
            component: "List";
            children?: string[] | undefined;
            gap?: number | undefined;
            direction?: "horizontal" | "vertical" | undefined;
            template?: {
                dataBinding: string;
                componentId: string;
            } | undefined;
        } | {
            id: string;
            component: "Card";
            child: string;
            title?: string | {
                path: string;
            } | undefined;
            subtitle?: string | {
                path: string;
            } | undefined;
        } | {
            id: string;
            component: "Tabs";
            tabs: {
                child: string;
                label: string | {
                    path: string;
                };
            }[];
            defaultTab?: number | undefined;
        } | {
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
        } | {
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
        } | {
            id: string;
            component: "AudioPlayer";
            src: string | {
                path: string;
            };
            autoplay?: boolean | undefined;
            controls?: boolean | undefined;
        })[];
    }>>;
    updateDataModel: z.ZodOptional<z.ZodObject<{
        surfaceId: z.ZodString;
        path: z.ZodString;
        value: z.ZodOptional<z.ZodUnknown>;
        delete: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        path: string;
        surfaceId: string;
        value?: unknown;
        delete?: boolean | undefined;
    }, {
        path: string;
        surfaceId: string;
        value?: unknown;
        delete?: boolean | undefined;
    }>>;
    deleteSurface: z.ZodOptional<z.ZodObject<{
        surfaceId: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        surfaceId: string;
    }, {
        surfaceId: string;
    }>>;
}, "strip", z.ZodTypeAny, {
    version: "v0.9";
    createSurface?: {
        surfaceId: string;
        catalogId: string;
        theme?: {
            primaryColor?: string | undefined;
            backgroundColor?: string | undefined;
            fontFamily?: string | undefined;
        } | undefined;
        sendDataModel?: boolean | undefined;
    } | undefined;
    updateComponents?: {
        surfaceId: string;
        components: ({
            id: string;
            component: "Text";
            text: string | {
                path: string;
            };
            variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "caption" | "body" | undefined;
        } | {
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
        } | {
            name: string;
            id: string;
            component: "Icon";
            size?: number | {
                path: string;
            } | undefined;
            color?: string | {
                path: string;
            } | undefined;
        } | {
            id: string;
            component: "Divider";
            orientation?: "horizontal" | "vertical" | undefined;
        } | {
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
        } | {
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
        } | {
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
        } | {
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
        } | {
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
        } | {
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
        } | {
            id: string;
            component: "Row";
            children: string[];
            justify?: "start" | "center" | "end" | "between" | "around" | "evenly" | undefined;
            align?: "start" | "center" | "end" | "stretch" | "baseline" | undefined;
            gap?: number | undefined;
            wrap?: boolean | undefined;
        } | {
            id: string;
            component: "Column";
            children: string[];
            justify?: "start" | "center" | "end" | "between" | "around" | "evenly" | undefined;
            align?: "start" | "center" | "end" | "stretch" | "baseline" | undefined;
            gap?: number | undefined;
        } | {
            id: string;
            component: "List";
            children?: string[] | undefined;
            gap?: number | undefined;
            direction?: "horizontal" | "vertical" | undefined;
            template?: {
                dataBinding: string;
                componentId: string;
            } | undefined;
        } | {
            id: string;
            component: "Card";
            child: string;
            title?: string | {
                path: string;
            } | undefined;
            subtitle?: string | {
                path: string;
            } | undefined;
        } | {
            id: string;
            component: "Tabs";
            tabs: {
                child: string;
                label: string | {
                    path: string;
                };
            }[];
            defaultTab?: number | undefined;
        } | {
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
        } | {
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
        } | {
            id: string;
            component: "AudioPlayer";
            src: string | {
                path: string;
            };
            autoplay?: boolean | undefined;
            controls?: boolean | undefined;
        })[];
    } | undefined;
    updateDataModel?: {
        path: string;
        surfaceId: string;
        value?: unknown;
        delete?: boolean | undefined;
    } | undefined;
    deleteSurface?: {
        surfaceId: string;
    } | undefined;
}, {
    version: "v0.9";
    createSurface?: {
        surfaceId: string;
        catalogId: string;
        theme?: {
            primaryColor?: string | undefined;
            backgroundColor?: string | undefined;
            fontFamily?: string | undefined;
        } | undefined;
        sendDataModel?: boolean | undefined;
    } | undefined;
    updateComponents?: {
        surfaceId: string;
        components: ({
            id: string;
            component: "Text";
            text: string | {
                path: string;
            };
            variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "caption" | "body" | undefined;
        } | {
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
        } | {
            name: string;
            id: string;
            component: "Icon";
            size?: number | {
                path: string;
            } | undefined;
            color?: string | {
                path: string;
            } | undefined;
        } | {
            id: string;
            component: "Divider";
            orientation?: "horizontal" | "vertical" | undefined;
        } | {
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
        } | {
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
        } | {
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
        } | {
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
        } | {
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
        } | {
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
        } | {
            id: string;
            component: "Row";
            children: string[];
            justify?: "start" | "center" | "end" | "between" | "around" | "evenly" | undefined;
            align?: "start" | "center" | "end" | "stretch" | "baseline" | undefined;
            gap?: number | undefined;
            wrap?: boolean | undefined;
        } | {
            id: string;
            component: "Column";
            children: string[];
            justify?: "start" | "center" | "end" | "between" | "around" | "evenly" | undefined;
            align?: "start" | "center" | "end" | "stretch" | "baseline" | undefined;
            gap?: number | undefined;
        } | {
            id: string;
            component: "List";
            children?: string[] | undefined;
            gap?: number | undefined;
            direction?: "horizontal" | "vertical" | undefined;
            template?: {
                dataBinding: string;
                componentId: string;
            } | undefined;
        } | {
            id: string;
            component: "Card";
            child: string;
            title?: string | {
                path: string;
            } | undefined;
            subtitle?: string | {
                path: string;
            } | undefined;
        } | {
            id: string;
            component: "Tabs";
            tabs: {
                child: string;
                label: string | {
                    path: string;
                };
            }[];
            defaultTab?: number | undefined;
        } | {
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
        } | {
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
        } | {
            id: string;
            component: "AudioPlayer";
            src: string | {
                path: string;
            };
            autoplay?: boolean | undefined;
            controls?: boolean | undefined;
        })[];
    } | undefined;
    updateDataModel?: {
        path: string;
        surfaceId: string;
        value?: unknown;
        delete?: boolean | undefined;
    } | undefined;
    deleteSurface?: {
        surfaceId: string;
    } | undefined;
}>;
type A2UIMessage = z.infer<typeof A2UIMessageSchema>;

export { type A2UIMessage as A, type CreateSurfacePayload as C, type DeleteSurfacePayload as D, type UpdateComponentsPayload as U, A2UIMessageSchema as a, CreateSurfacePayloadSchema as b, DeleteSurfacePayloadSchema as c, UpdateComponentsPayloadSchema as d, type UpdateDataModelPayload as e, UpdateDataModelPayloadSchema as f };
