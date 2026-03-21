import type { PluginRuntime } from "entitytron/plugin-sdk/core";
import { createPluginRuntimeStore } from "entitytron/plugin-sdk/runtime-store";

const { setRuntime: setTelegramRuntime, getRuntime: getTelegramRuntime } =
  createPluginRuntimeStore<PluginRuntime>("Telegram runtime not initialized");
export { getTelegramRuntime, setTelegramRuntime };
