import { describe, it, expect } from "vitest";
import {
  DynamicStringSchema,
  DynamicNumberSchema,
  DynamicBooleanSchema,
  A2UIComponentSchema,
  A2UIMessageSchema,
  ActionDefinitionSchema,
} from "../src/schema";

describe("DynamicValue schemas", () => {
  it("accepts static string", () => {
    expect(DynamicStringSchema.parse("hello")).toBe("hello");
  });

  it("accepts data-bound string", () => {
    expect(DynamicStringSchema.parse({ path: "/foo" })).toEqual({
      path: "/foo",
    });
  });

  it("rejects invalid dynamic string", () => {
    expect(() => DynamicStringSchema.parse(42)).toThrow();
    expect(() => DynamicStringSchema.parse({ path: 42 })).toThrow();
  });

  it("accepts static number and data-bound number", () => {
    expect(DynamicNumberSchema.parse(42)).toBe(42);
    expect(DynamicNumberSchema.parse({ path: "/n" })).toEqual({ path: "/n" });
  });

  it("accepts static boolean and data-bound boolean", () => {
    expect(DynamicBooleanSchema.parse(true)).toBe(true);
    expect(DynamicBooleanSchema.parse({ path: "/b" })).toEqual({ path: "/b" });
  });
});

describe("A2UIComponent schema", () => {
  it("validates a Text component", () => {
    const text = { id: "t1", component: "Text", text: "Hello" };
    expect(A2UIComponentSchema.parse(text)).toEqual(text);
  });

  it("validates a Button component", () => {
    const btn = {
      id: "b1",
      component: "Button",
      child: "btn-text",
      action: { event: { name: "click" } },
      variant: "destructive",
    };
    expect(A2UIComponentSchema.parse(btn)).toEqual(btn);
  });

  it("validates a TextField with data binding", () => {
    const field = {
      id: "f1",
      component: "TextField",
      label: "Name",
      value: { path: "/form/name" },
      variant: "text",
    };
    expect(A2UIComponentSchema.parse(field)).toEqual(field);
  });

  it("validates a Row with children", () => {
    const row = {
      id: "r1",
      component: "Row",
      children: ["a", "b", "c"],
      gap: 8,
      justify: "between",
    };
    expect(A2UIComponentSchema.parse(row)).toEqual(row);
  });

  it("validates a Tabs component", () => {
    const tabs = {
      id: "tabs1",
      component: "Tabs",
      tabs: [
        { label: "Tab 1", child: "content1" },
        { label: { path: "/tab2label" }, child: "content2" },
      ],
    };
    expect(A2UIComponentSchema.parse(tabs)).toEqual(tabs);
  });

  it("validates a List with template", () => {
    const list = {
      id: "list1",
      component: "List",
      template: { dataBinding: "/items", componentId: "item-tpl" },
      direction: "vertical",
    };
    expect(A2UIComponentSchema.parse(list)).toEqual(list);
  });

  it("rejects unknown component type", () => {
    expect(() =>
      A2UIComponentSchema.parse({ id: "x", component: "Unknown", text: "hi" })
    ).toThrow();
  });

  it("rejects component missing required fields", () => {
    expect(() =>
      A2UIComponentSchema.parse({ id: "x", component: "Text" })
    ).toThrow();
  });
});

describe("ActionDefinition schema", () => {
  it("validates action with context", () => {
    const action = {
      event: {
        name: "submit",
        context: { name: { path: "/form/name" } },
      },
    };
    expect(ActionDefinitionSchema.parse(action)).toEqual(action);
  });
});

describe("A2UIMessage schema", () => {
  it("validates a createSurface message", () => {
    const msg = {
      version: "v0.9",
      createSurface: {
        surfaceId: "main",
        catalogId: "https://a2ui.org/basic_catalog.json",
      },
    };
    expect(A2UIMessageSchema.parse(msg)).toEqual(msg);
  });

  it("validates an updateComponents message", () => {
    const msg = {
      version: "v0.9",
      updateComponents: {
        surfaceId: "main",
        components: [
          { id: "t1", component: "Text", text: "Hello" },
          {
            id: "r1",
            component: "Row",
            children: ["t1"],
          },
        ],
      },
    };
    expect(A2UIMessageSchema.parse(msg)).toEqual(msg);
  });

  it("validates an updateDataModel message", () => {
    const msg = {
      version: "v0.9",
      updateDataModel: {
        surfaceId: "main",
        path: "/form/name",
        value: "John",
      },
    };
    expect(A2UIMessageSchema.parse(msg)).toEqual(msg);
  });

  it("validates a createSurface with theme", () => {
    const msg = {
      version: "v0.9",
      createSurface: {
        surfaceId: "main",
        catalogId: "https://a2ui.org/basic_catalog.json",
        theme: { primaryColor: "#007bff", fontFamily: "Inter" },
        sendDataModel: true,
      },
    };
    expect(A2UIMessageSchema.parse(msg)).toEqual(msg);
  });

  it("rejects wrong version", () => {
    expect(() =>
      A2UIMessageSchema.parse({ version: "v1.0" })
    ).toThrow();
  });
});
