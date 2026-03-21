import { sendMessageSlack as sendMessageSlackImpl } from "entitytron/plugin-sdk/slack";

type RuntimeSend = {
  sendMessage: typeof import("entitytron/plugin-sdk/slack").sendMessageSlack;
};

export const runtimeSend = {
  sendMessage: sendMessageSlackImpl,
} satisfies RuntimeSend;
