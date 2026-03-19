'use strict';

var chunk5LPGPFGG_cjs = require('./chunk-5LPGPFGG.cjs');
var chunkC4CJQNAJ_cjs = require('./chunk-C4CJQNAJ.cjs');
var chunkATFTZLXK_cjs = require('./chunk-ATFTZLXK.cjs');

// src/core/json-pointer.ts
var json_pointer_exports = {};
chunkATFTZLXK_cjs.__export(json_pointer_exports, {
  get: () => get,
  remove: () => remove,
  set: () => set
});
function decode(token) {
  return token.replace(/~1/g, "/").replace(/~0/g, "~");
}
function parsePointer(pointer) {
  if (pointer === "" || pointer === "/") return [];
  if (!pointer.startsWith("/")) {
    throw new Error(`Invalid JSON Pointer: "${pointer}" must start with "/"`);
  }
  return pointer.slice(1).split("/").map(decode);
}
function get(obj, pointer) {
  if (pointer === "") return obj;
  const tokens = parsePointer(pointer);
  let current = obj;
  for (const token of tokens) {
    if (current === null || current === void 0) return void 0;
    if (typeof current === "object") {
      current = current[token];
    } else {
      return void 0;
    }
  }
  return current;
}
function set(obj, pointer, value) {
  if (pointer === "") return value;
  const tokens = parsePointer(pointer);
  return setRecursive(obj != null ? obj : {}, tokens, 0, value);
}
function setRecursive(current, tokens, index, value) {
  if (index === tokens.length) return value;
  const token = tokens[index];
  const currentObj = typeof current === "object" && current !== null ? current : {};
  const next = currentObj[token];
  const updated = setRecursive(next, tokens, index + 1, value);
  if (Array.isArray(currentObj)) {
    const copy = [...currentObj];
    copy[Number(token)] = updated;
    return copy;
  }
  return chunkATFTZLXK_cjs.__spreadProps(chunkATFTZLXK_cjs.__spreadValues({}, currentObj), { [token]: updated });
}
function remove(obj, pointer) {
  if (pointer === "") return void 0;
  const tokens = parsePointer(pointer);
  return removeRecursive(obj, tokens, 0);
}
function removeRecursive(current, tokens, index) {
  if (current === null || current === void 0 || typeof current !== "object") {
    return current;
  }
  const token = tokens[index];
  if (index === tokens.length - 1) {
    if (Array.isArray(current)) {
      const copy = [...current];
      copy.splice(Number(token), 1);
      return copy;
    }
    const _a = current, { [token]: _ } = _a, rest = chunkATFTZLXK_cjs.__objRest(_a, [chunkATFTZLXK_cjs.__restKey(token)]);
    return rest;
  }
  const next = current[token];
  const updated = removeRecursive(next, tokens, index + 1);
  if (Array.isArray(current)) {
    const copy = [...current];
    copy[Number(token)] = updated;
    return copy;
  }
  return chunkATFTZLXK_cjs.__spreadProps(chunkATFTZLXK_cjs.__spreadValues({}, current), { [token]: updated });
}

// src/core/data-store.ts
var DataStore = class {
  constructor() {
    this.surfaces = /* @__PURE__ */ new Map();
    this.version = 0;
    this.listeners = /* @__PURE__ */ new Set();
  }
  createSurface(surfaceId) {
    this.surfaces.set(surfaceId, {});
    this.notify();
  }
  deleteSurface(surfaceId) {
    this.surfaces.delete(surfaceId);
    this.notify();
  }
  applyUpdate(surfaceId, path, value) {
    var _a;
    const data = (_a = this.surfaces.get(surfaceId)) != null ? _a : {};
    const updated = set(data, path, value);
    this.surfaces.set(surfaceId, updated);
    this.notify();
  }
  applyDelete(surfaceId, path) {
    const data = this.surfaces.get(surfaceId);
    if (!data) return;
    const updated = remove(data, path);
    this.surfaces.set(surfaceId, updated);
    this.notify();
  }
  getData(surfaceId) {
    var _a;
    return (_a = this.surfaces.get(surfaceId)) != null ? _a : {};
  }
  getValue(surfaceId, path) {
    const data = this.surfaces.get(surfaceId);
    if (!data) return void 0;
    return get(data, path);
  }
  resolve(surfaceId, binding) {
    if (chunk5LPGPFGG_cjs.isDynamic(binding)) {
      return this.getValue(surfaceId, binding.path);
    }
    return binding;
  }
  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  getSnapshot() {
    return this.version;
  }
  notify() {
    this.version++;
    for (const listener of this.listeners) {
      listener();
    }
  }
};

// src/core/component-utils.ts
function getChildIds(component) {
  if ("children" in component && Array.isArray(component.children)) {
    return component.children;
  }
  if ("child" in component && typeof component.child === "string") {
    return [component.child];
  }
  if ("tabs" in component && Array.isArray(component.tabs)) {
    return component.tabs.map((t) => t.child);
  }
  if ("trigger" in component && "content" in component) {
    return [component.trigger, component.content];
  }
  if ("template" in component && component.template) {
    return [component.template.componentId];
  }
  return [];
}

// src/core/surface-manager.ts
var SurfaceManager = class {
  constructor() {
    this.surfaces = /* @__PURE__ */ new Map();
    this.version = 0;
    this.listeners = /* @__PURE__ */ new Set();
  }
  createSurface(payload) {
    this.surfaces.set(payload.surfaceId, {
      surfaceId: payload.surfaceId,
      catalogId: payload.catalogId,
      components: /* @__PURE__ */ new Map(),
      roots: [],
      theme: payload.theme
    });
    this.notify();
  }
  deleteSurface(surfaceId) {
    this.surfaces.delete(surfaceId);
    this.notify();
  }
  updateComponents(surfaceId, components) {
    const surface = this.surfaces.get(surfaceId);
    if (!surface) return;
    for (const component of components) {
      surface.components.set(component.id, component);
    }
    const referenced = /* @__PURE__ */ new Set();
    for (const comp of surface.components.values()) {
      for (const childId of getChildIds(comp)) {
        referenced.add(childId);
      }
    }
    surface.roots = [];
    for (const id of surface.components.keys()) {
      if (!referenced.has(id)) {
        surface.roots.push(id);
      }
    }
    this.notify();
  }
  getSurface(surfaceId) {
    return this.surfaces.get(surfaceId);
  }
  getComponent(surfaceId, componentId) {
    var _a;
    return (_a = this.surfaces.get(surfaceId)) == null ? void 0 : _a.components.get(componentId);
  }
  getSurfaceIds() {
    return Array.from(this.surfaces.keys());
  }
  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  getSnapshot() {
    return this.version;
  }
  notify() {
    this.version++;
    for (const listener of this.listeners) {
      listener();
    }
  }
};

// src/core/message-processor.ts
var MessageProcessor = class {
  constructor(surfaceManager, dataStore) {
    this.surfaceManager = surfaceManager;
    this.dataStore = dataStore;
  }
  process(message) {
    if (message.createSurface) {
      this.surfaceManager.createSurface(message.createSurface);
      this.dataStore.createSurface(message.createSurface.surfaceId);
    }
    if (message.updateComponents) {
      this.surfaceManager.updateComponents(
        message.updateComponents.surfaceId,
        message.updateComponents.components
      );
    }
    if (message.updateDataModel) {
      const { surfaceId, path, value } = message.updateDataModel;
      if (message.updateDataModel.delete) {
        this.dataStore.applyDelete(surfaceId, path);
      } else {
        this.dataStore.applyUpdate(surfaceId, path, value);
      }
    }
    if (message.deleteSurface) {
      this.surfaceManager.deleteSurface(message.deleteSurface.surfaceId);
      this.dataStore.deleteSurface(message.deleteSurface.surfaceId);
    }
  }
  processAll(messages) {
    for (const message of messages) {
      this.process(message);
    }
  }
  async processStream(response) {
    if (!response.body) {
      throw new Error("Response has no body to stream");
    }
    const reader = response.body.getReader();
    try {
      for (var iter = chunkATFTZLXK_cjs.__forAwait(chunkC4CJQNAJ_cjs.parseJSONLStream(reader)), more, temp, error; more = !(temp = await iter.next()).done; more = false) {
        const message = temp.value;
        this.process(message);
      }
    } catch (temp) {
      error = [temp];
    } finally {
      try {
        more && (temp = iter.return) && await temp.call(iter);
      } finally {
        if (error)
          throw error[0];
      }
    }
  }
};

exports.DataStore = DataStore;
exports.MessageProcessor = MessageProcessor;
exports.SurfaceManager = SurfaceManager;
exports.getChildIds = getChildIds;
exports.json_pointer_exports = json_pointer_exports;
