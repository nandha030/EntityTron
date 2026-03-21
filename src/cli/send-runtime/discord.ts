import { sendMessageDiscord as sendMessageDiscordImpl } from "entitytron/plugin-sdk/discord";

type RuntimeSend = {
  sendMessage: typeof import("entitytron/plugin-sdk/discord").sendMessageDiscord;
};

export const runtimeSend = {
  sendMessage: sendMessageDiscordImpl,
} satisfies RuntimeSend;
