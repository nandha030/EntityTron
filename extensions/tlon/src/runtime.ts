import type { PluginRuntime } from "entitytron/plugin-sdk/plugin-runtime";
import { createPluginRuntimeStore } from "entitytron/plugin-sdk/runtime-store";

const { setRuntime: setTlonRuntime, getRuntime: getTlonRuntime } =
  createPluginRuntimeStore<PluginRuntime>("Tlon runtime not initialized");
export { getTlonRuntime, setTlonRuntime };
