import type { PluginRuntime } from "entitytron/plugin-sdk/core";
import { createPluginRuntimeStore } from "entitytron/plugin-sdk/runtime-store";

const { setRuntime: setDiscordRuntime, getRuntime: getDiscordRuntime } =
  createPluginRuntimeStore<PluginRuntime>("Discord runtime not initialized");
export { getDiscordRuntime, setDiscordRuntime };
