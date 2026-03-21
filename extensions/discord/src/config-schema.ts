import { buildChannelConfigSchema, DiscordConfigSchema } from "entitytron/plugin-sdk/discord-core";

export const DiscordChannelConfigSchema = buildChannelConfigSchema(DiscordConfigSchema);
