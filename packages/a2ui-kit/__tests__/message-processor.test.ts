import { describe, it, expect } from "vitest";
import { MessageProcessor } from "../src/core/message-processor";
import { SurfaceManager } from "../src/core/surface-manager";
import { DataStore } from "../src/core/data-store";
import type { A2UIMessage } from "../src/schema";

describe("MessageProcessor", () => {
  function setup() {
    const surfaceManager = new SurfaceManager();
    const dataStore = new DataStore();
    const processor = new MessageProcessor(surfaceManager, dataStore);
    return { surfaceManager, dataStore, processor };
  }

  it("processes createSurface", () => {
    const { surfaceManager, processor } = setup();
    processor.process({
      version: "v0.9",
      createSurface: { surfaceId: "main", catalogId: "test-catalog" },
    });
    expect(surfaceManager.getSurface("main")).toBeDefined();
    expect(surfaceManager.getSurface("main")?.catalogId).toBe("test-catalog");
  });

  it("processes updateComponents", () => {
    const { surfaceManager, processor } = setup();
    processor.process({
      version: "v0.9",
      createSurface: { surfaceId: "main", catalogId: "test" },
    });
    processor.process({
      version: "v0.9",
      updateComponents: {
        surfaceId: "main",
        components: [
          { id: "t1", component: "Text", text: "Hello" },
        ],
      },
    });
    expect(surfaceManager.getComponent("main", "t1")).toBeDefined();
  });

  it("processes updateDataModel", () => {
    const { dataStore, processor } = setup();
    processor.process({
      version: "v0.9",
      createSurface: { surfaceId: "main", catalogId: "test" },
    });
    processor.process({
      version: "v0.9",
      updateDataModel: { surfaceId: "main", path: "/name", value: "Alice" },
    });
    expect(dataStore.getValue("main", "/name")).toBe("Alice");
  });

  it("processes deleteSurface", () => {
    const { surfaceManager, processor } = setup();
    processor.process({
      version: "v0.9",
      createSurface: { surfaceId: "main", catalogId: "test" },
    });
    processor.process({
      version: "v0.9",
      deleteSurface: { surfaceId: "main" },
    });
    expect(surfaceManager.getSurface("main")).toBeUndefined();
  });

  it("processes multiple messages with processAll", () => {
    const { surfaceManager, dataStore, processor } = setup();
    const messages: A2UIMessage[] = [
      { version: "v0.9", createSurface: { surfaceId: "s1", catalogId: "c1" } },
      { version: "v0.9", updateDataModel: { surfaceId: "s1", path: "/x", value: 42 } },
      {
        version: "v0.9",
        updateComponents: {
          surfaceId: "s1",
          components: [{ id: "t", component: "Text", text: "Hi" }],
        },
      },
    ];
    processor.processAll(messages);
    expect(surfaceManager.getSurface("s1")).toBeDefined();
    expect(dataStore.getValue("s1", "/x")).toBe(42);
    expect(surfaceManager.getComponent("s1", "t")).toBeDefined();
  });
});
