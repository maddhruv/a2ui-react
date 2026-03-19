import { describe, it, expect } from "vitest";
import { get, set, remove } from "../src/core/json-pointer";

describe("json-pointer", () => {
  describe("get", () => {
    const data = { a: { b: { c: 42 } }, arr: [1, 2, 3], name: "test" };

    it("returns whole object for empty pointer", () => {
      expect(get(data, "")).toEqual(data);
    });

    it("resolves top-level property", () => {
      expect(get(data, "/name")).toBe("test");
    });

    it("resolves nested property", () => {
      expect(get(data, "/a/b/c")).toBe(42);
    });

    it("resolves array element", () => {
      expect(get(data, "/arr/1")).toBe(2);
    });

    it("returns undefined for missing path", () => {
      expect(get(data, "/a/x/y")).toBeUndefined();
    });

    it("returns undefined for null input", () => {
      expect(get(null, "/a")).toBeUndefined();
    });
  });

  describe("set", () => {
    it("sets top-level property", () => {
      const result = set({}, "/name", "Alice");
      expect(result).toEqual({ name: "Alice" });
    });

    it("sets nested property creating intermediate objects", () => {
      const result = set({}, "/a/b/c", 42);
      expect(result).toEqual({ a: { b: { c: 42 } } });
    });

    it("returns value for empty pointer", () => {
      expect(set({ old: true }, "", { new: true })).toEqual({ new: true });
    });

    it("preserves existing properties", () => {
      const result = set({ a: 1, b: 2 }, "/c", 3);
      expect(result).toEqual({ a: 1, b: 2, c: 3 });
    });

    it("creates immutable updates", () => {
      const original = { a: { b: 1 } };
      const updated = set(original, "/a/b", 2);
      expect(original.a.b).toBe(1);
      expect((updated as Record<string, Record<string, number>>).a.b).toBe(2);
    });
  });

  describe("remove", () => {
    it("removes top-level property", () => {
      const result = remove({ a: 1, b: 2 }, "/a");
      expect(result).toEqual({ b: 2 });
    });

    it("removes nested property", () => {
      const result = remove({ a: { b: 1, c: 2 } }, "/a/b");
      expect(result).toEqual({ a: { c: 2 } });
    });

    it("returns undefined for empty pointer", () => {
      expect(remove({ a: 1 }, "")).toBeUndefined();
    });

    it("handles array element removal", () => {
      const result = remove({ arr: [1, 2, 3] }, "/arr/1");
      expect(result).toEqual({ arr: [1, 3] });
    });
  });
});
