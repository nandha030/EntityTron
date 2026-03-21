import { buildChannelConfigSchema, IMessageConfigSchema } from "entitytron/plugin-sdk/imessage-core";

export const IMessageChannelConfigSchema = buildChannelConfigSchema(IMessageConfigSchema);
