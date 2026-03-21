import { sendMessageTelegram as sendMessageTelegramImpl } from "entitytron/plugin-sdk/telegram";

type RuntimeSend = {
  sendMessage: typeof import("entitytron/plugin-sdk/telegram").sendMessageTelegram;
};

export const runtimeSend = {
  sendMessage: sendMessageTelegramImpl,
} satisfies RuntimeSend;
