import { buildChannelConfigSchema, WhatsAppConfigSchema } from "entitytron/plugin-sdk/whatsapp-core";

export const WhatsAppChannelConfigSchema = buildChannelConfigSchema(WhatsAppConfigSchema);
