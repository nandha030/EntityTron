import { resolveChannelGroupRequireMention } from "entitytron/plugin-sdk/channel-policy";
import type { EntityTronConfig } from "entitytron/plugin-sdk/core";

type GoogleChatGroupContext = {
  cfg: EntityTronConfig;
  accountId?: string | null;
  groupId?: string | null;
};

export function resolveGoogleChatGroupRequireMention(params: GoogleChatGroupContext): boolean {
  return resolveChannelGroupRequireMention({
    cfg: params.cfg,
    channel: "googlechat",
    groupId: params.groupId,
    accountId: params.accountId,
  });
}
