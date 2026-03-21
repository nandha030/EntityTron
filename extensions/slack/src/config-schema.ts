import { buildChannelConfigSchema, SlackConfigSchema } from "entitytron/plugin-sdk/slack-core";

export const SlackChannelConfigSchema = buildChannelConfigSchema(SlackConfigSchema);
