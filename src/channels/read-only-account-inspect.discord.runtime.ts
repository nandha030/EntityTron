import { inspectDiscordAccount as inspectDiscordAccountImpl } from "entitytron/plugin-sdk/discord";

export type { InspectedDiscordAccount } from "entitytron/plugin-sdk/discord";

type InspectDiscordAccount = typeof import("entitytron/plugin-sdk/discord").inspectDiscordAccount;

export function inspectDiscordAccount(
  ...args: Parameters<InspectDiscordAccount>
): ReturnType<InspectDiscordAccount> {
  return inspectDiscordAccountImpl(...args);
}
