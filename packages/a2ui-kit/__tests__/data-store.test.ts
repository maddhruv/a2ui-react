import { describe, it, expect, vi } from "vitest";
import { DataStore } from "../src/core/data-store";

describe("DataStore", () => {
  it("creates and retrieves surface data", () => {
    const store = new DataStore();
    store.createSurface("test");
    expect(store.getData("test")).toEqual({});
  });

  it("applies updates via JSON Pointer", () => {
    const store = new DataStore();
    store.createSurface("test");
    store.applyUpdate("test", "/name", "Alice");
    expect(store.getValue("test", "/name")).toBe("Alice");
  });

  it("applies nested updates", () => {
    const store = new DataStore();
    store.createSurface("test");
    store.applyUpdate("test", "/form", { name: "", email: "" });
    store.applyUpdate("test", "/form/name", "Bob");
    expect(store.getValue("test", "/form/name")).toBe("Bob");
    expect(store.getValue("test", "/form/email")).toBe("");
  });

  it("deletes values", () => {
    const store = new DataStore();
    store.createSurface("test");
    store.applyUpdate("test", "/a", 1);
    store.applyUpdate("test", "/b", 2);
    store.applyDelete("test", "/a");
    expect(store.getValue("test", "/a")).toBeUndefined();
    expect(store.getValue("test", "/b")).toBe(2);
  });

  it("resolves static values", () => {
    const store = new DataStore();
    store.createSurface("test");
    expect(store.resolve("test", "hello")).toBe("hello");
    expect(store.resolve("test", 42)).toBe(42);
  });

  it("resolves dynamic bindings", () => {
    const store = new DataStore();
    store.createSurface("test");
    store.applyUpdate("test", "/name", "Alice");
    expect(store.resolve("test", { path: "/name" })).toBe("Alice");
  });

  it("notifies listeners on changes", () => {
    const store = new DataStore();
    const listener = vi.fn();
    store.subscribe(listener);
    store.createSurface("test");
    expect(listener).toHaveBeenCalledTimes(1);
    store.applyUpdate("test", "/x", 1);
    expect(listener).toHaveBeenCalledTimes(2);
  });

  it("unsubscribes correctly", () => {
    const store = new DataStore();
    const listener = vi.fn();
    const unsub = store.subscribe(listener);
    unsub();
    store.createSurface("test");
    expect(listener).not.toHaveBeenCalled();
  });

  it("increments snapshot version", () => {
    const store = new DataStore();
    const v1 = store.getSnapshot();
    store.createSurface("test");
    const v2 = store.getSnapshot();
    expect(v2).toBeGreaterThan(v1);
  });

  it("deletes surface data", () => {
    const store = new DataStore();
    store.createSurface("test");
    store.applyUpdate("test", "/x", 1);
    store.deleteSurface("test");
    expect(store.getData("test")).toEqual({});
  });
});
