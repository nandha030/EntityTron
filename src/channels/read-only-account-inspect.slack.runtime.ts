import { inspectSlackAccount as inspectSlackAccountImpl } from "entitytron/plugin-sdk/slack";

export type { InspectedSlackAccount } from "entitytron/plugin-sdk/slack";

type InspectSlackAccount = typeof import("entitytron/plugin-sdk/slack").inspectSlackAccount;

export function inspectSlackAccount(
  ...args: Parameters<InspectSlackAccount>
): ReturnType<InspectSlackAccount> {
  return inspectSlackAccountImpl(...args);
}
