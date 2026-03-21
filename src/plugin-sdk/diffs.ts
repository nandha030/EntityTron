// Narrow plugin-sdk surface for the bundled diffs plugin.
// Keep this list additive and scoped to symbols used under extensions/diffs.

export { definePluginEntry } from "./core.js";
export type { EntityTronConfig } from "../config/config.js";
export { resolvePreferredEntityTronTmpDir } from "../infra/tmp-entitytron-dir.js";
export type {
  AnyAgentTool,
  EntityTronPluginApi,
  EntityTronPluginConfigSchema,
  EntityTronPluginToolContext,
  PluginLogger,
} from "../plugins/types.js";
