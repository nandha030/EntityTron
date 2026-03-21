import type { PluginRuntime } from "entitytron/plugin-sdk/core";
import { createPluginRuntimeStore } from "entitytron/plugin-sdk/runtime-store";

const { setRuntime: setSignalRuntime, getRuntime: getSignalRuntime } =
  createPluginRuntimeStore<PluginRuntime>("Signal runtime not initialized");
export { getSignalRuntime, setSignalRuntime };
