import { describe, it, expect, vi } from "vitest";
import { SurfaceManager } from "../src/core/surface-manager";

describe("SurfaceManager", () => {
  it("creates a surface", () => {
    const mgr = new SurfaceManager();
    mgr.createSurface({ surfaceId: "s1", catalogId: "c1" });
    const surface = mgr.getSurface("s1");
    expect(surface).toBeDefined();
    expect(surface?.catalogId).toBe("c1");
    expect(surface?.roots).toEqual([]);
  });

  it("deletes a surface", () => {
    const mgr = new SurfaceManager();
    mgr.createSurface({ surfaceId: "s1", catalogId: "c1" });
    mgr.deleteSurface("s1");
    expect(mgr.getSurface("s1")).toBeUndefined();
  });

  it("updates components and computes roots", () => {
    const mgr = new SurfaceManager();
    mgr.createSurface({ surfaceId: "s1", catalogId: "c1" });
    mgr.updateComponents("s1", [
      { id: "root", component: "Column", children: ["child1", "child2"] },
      { id: "child1", component: "Text", text: "A" },
      { id: "child2", component: "Text", text: "B" },
    ]);

    const surface = mgr.getSurface("s1");
    expect(surface?.roots).toEqual(["root"]);
  });

  it("upserts components by ID", () => {
    const mgr = new SurfaceManager();
    mgr.createSurface({ surfaceId: "s1", catalogId: "c1" });
    mgr.updateComponents("s1", [
      { id: "t1", component: "Text", text: "Original" },
    ]);
    mgr.updateComponents("s1", [
      { id: "t1", component: "Text", text: "Updated" },
    ]);
    const comp = mgr.getComponent("s1", "t1");
    expect(comp).toBeDefined();
    expect((comp as { text: string }).text).toBe("Updated");
  });

  it("handles Button child references in root computation", () => {
    const mgr = new SurfaceManager();
    mgr.createSurface({ surfaceId: "s1", catalogId: "c1" });
    mgr.updateComponents("s1", [
      { id: "btn", component: "Button", child: "btn-text" },
      { id: "btn-text", component: "Text", text: "Click" },
    ]);
    const surface = mgr.getSurface("s1");
    expect(surface?.roots).toEqual(["btn"]);
  });

  it("lists surface IDs", () => {
    const mgr = new SurfaceManager();
    mgr.createSurface({ surfaceId: "s1", catalogId: "c1" });
    mgr.createSurface({ surfaceId: "s2", catalogId: "c1" });
    expect(mgr.getSurfaceIds()).toEqual(["s1", "s2"]);
  });

  it("notifies listeners", () => {
    const mgr = new SurfaceManager();
    const listener = vi.fn();
    mgr.subscribe(listener);
    mgr.createSurface({ surfaceId: "s1", catalogId: "c1" });
    expect(listener).toHaveBeenCalledTimes(1);
  });
});
