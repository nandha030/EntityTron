import { inspectTelegramAccount as inspectTelegramAccountImpl } from "entitytron/plugin-sdk/telegram";

export type { InspectedTelegramAccount } from "entitytron/plugin-sdk/telegram";

type InspectTelegramAccount = typeof import("entitytron/plugin-sdk/telegram").inspectTelegramAccount;

export function inspectTelegramAccount(
  ...args: Parameters<InspectTelegramAccount>
): ReturnType<InspectTelegramAccount> {
  return inspectTelegramAccountImpl(...args);
}
