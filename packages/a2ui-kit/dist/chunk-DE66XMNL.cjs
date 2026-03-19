'use strict';

var chunkXS3JDZC3_cjs = require('./chunk-XS3JDZC3.cjs');
var chunk5LPGPFGG_cjs = require('./chunk-5LPGPFGG.cjs');
var react = require('react');
var jsxRuntime = require('react/jsx-runtime');

// src/react/component-registry.tsx
function createRegistry(components) {
  const registry = /* @__PURE__ */ new Map();
  if (components) {
    for (const [type, renderer] of Object.entries(components)) {
      if (renderer) {
        registry.set(type, renderer);
      }
    }
  }
  return registry;
}
var A2UIContext = react.createContext(null);
function A2UIProvider({
  children,
  onAction,
  registryOverrides
}) {
  const surfaceManagerRef = react.useRef(new chunkXS3JDZC3_cjs.SurfaceManager());
  const dataStoreRef = react.useRef(new chunkXS3JDZC3_cjs.DataStore());
  const processorRef = react.useRef(
    new chunkXS3JDZC3_cjs.MessageProcessor(surfaceManagerRef.current, dataStoreRef.current)
  );
  const registryRef = react.useRef(createRegistry(registryOverrides));
  const dispatchAction = react.useCallback(
    async (event) => {
      if (!onAction) return;
      const response = await onAction(event);
      if (response instanceof Response) {
        await processorRef.current.processStream(response);
      }
    },
    [onAction]
  );
  const connect = react.useCallback(async (url, options) => {
    const response = await fetch(url, options);
    await processorRef.current.processStream(response);
  }, []);
  const processMessages = react.useCallback((messages) => {
    processorRef.current.processAll(messages);
  }, []);
  const value = react.useMemo(
    () => ({
      surfaceManager: surfaceManagerRef.current,
      dataStore: dataStoreRef.current,
      processor: processorRef.current,
      registry: registryRef.current,
      dispatchAction,
      connect,
      processMessages
    }),
    [dispatchAction, connect, processMessages]
  );
  return /* @__PURE__ */ jsxRuntime.jsx(A2UIContext.Provider, { value, children });
}
function useA2UIContext() {
  const context = react.useContext(A2UIContext);
  if (!context) {
    throw new Error("useA2UIContext must be used within an A2UIProvider");
  }
  return context;
}
function useA2UI() {
  const { surfaceManager, connect, processMessages, dispatchAction } = useA2UIContext();
  react.useSyncExternalStore(
    (cb) => surfaceManager.subscribe(cb),
    () => surfaceManager.getSnapshot(),
    () => surfaceManager.getSnapshot()
  );
  return {
    surfaceIds: surfaceManager.getSurfaceIds(),
    connect,
    processMessages,
    dispatchAction
  };
}
function useSurface(surfaceId) {
  var _a;
  const { surfaceManager } = useA2UIContext();
  react.useSyncExternalStore(
    (cb) => surfaceManager.subscribe(cb),
    () => surfaceManager.getSnapshot(),
    () => surfaceManager.getSnapshot()
  );
  const surface = surfaceManager.getSurface(surfaceId);
  return {
    exists: !!surface,
    roots: (_a = surface == null ? void 0 : surface.roots) != null ? _a : [],
    getComponent: (id) => surfaceManager.getComponent(surfaceId, id),
    theme: surface == null ? void 0 : surface.theme
  };
}
function useDataBinding(surfaceId, binding) {
  const { dataStore } = useA2UIContext();
  react.useSyncExternalStore(
    (cb) => dataStore.subscribe(cb),
    () => dataStore.getSnapshot(),
    () => dataStore.getSnapshot()
  );
  const value = dataStore.resolve(surfaceId, binding);
  const setValue = react.useCallback(
    (newValue) => {
      if (chunk5LPGPFGG_cjs.isDynamic(binding)) {
        dataStore.applyUpdate(surfaceId, binding.path, newValue);
      }
    },
    [dataStore, surfaceId, binding]
  );
  return [value, setValue];
}
function useAction(surfaceId) {
  const { dataStore, dispatchAction } = useA2UIContext();
  const dispatch = react.useCallback(
    (action) => {
      const resolvedContext = {};
      if (action.event.context) {
        for (const [key, binding] of Object.entries(action.event.context)) {
          if (chunk5LPGPFGG_cjs.isDynamic(binding)) {
            resolvedContext[key] = dataStore.getValue(
              surfaceId,
              binding.path
            );
          } else {
            resolvedContext[key] = binding;
          }
        }
      }
      const resolved = {
        name: action.event.name,
        surfaceId,
        context: resolvedContext
      };
      dispatchAction(resolved);
    },
    [dataStore, surfaceId, dispatchAction]
  );
  return { dispatch };
}
function A2UIComponentRenderer({
  componentId,
  surfaceId
}) {
  const { registry } = useA2UIContext();
  const { getComponent } = useSurface(surfaceId);
  const component = getComponent(componentId);
  if (!component) return null;
  const Renderer = registry.get(component.component);
  if (!Renderer) {
    if (process.env.NODE_ENV === "development") {
      console.warn(
        `[a2ui-kit] No renderer registered for component type: "${component.component}". Provide it via registryOverrides on A2UIProvider.`
      );
    }
    return null;
  }
  return /* @__PURE__ */ jsxRuntime.jsx(Renderer, { component, surfaceId });
}
function A2UISurface({ surfaceId, className }) {
  const { exists, roots } = useSurface(surfaceId);
  if (!exists) {
    return null;
  }
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className, "data-surface-id": surfaceId, children: roots.map((rootId) => /* @__PURE__ */ jsxRuntime.jsx(
    A2UIComponentRenderer,
    {
      componentId: rootId,
      surfaceId
    },
    rootId
  )) });
}

exports.A2UIComponentRenderer = A2UIComponentRenderer;
exports.A2UIProvider = A2UIProvider;
exports.A2UISurface = A2UISurface;
exports.createRegistry = createRegistry;
exports.useA2UI = useA2UI;
exports.useA2UIContext = useA2UIContext;
exports.useAction = useAction;
exports.useDataBinding = useDataBinding;
exports.useSurface = useSurface;
