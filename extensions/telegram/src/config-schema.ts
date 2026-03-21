import { buildChannelConfigSchema, TelegramConfigSchema } from "entitytron/plugin-sdk/telegram-core";

export const TelegramChannelConfigSchema = buildChannelConfigSchema(TelegramConfigSchema);
