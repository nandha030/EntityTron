import { buildChannelConfigSchema, SignalConfigSchema } from "entitytron/plugin-sdk/signal-core";

export const SignalChannelConfigSchema = buildChannelConfigSchema(SignalConfigSchema);
