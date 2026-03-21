import { definePluginEntry } from "entitytron/plugin-sdk/core";
import { buildElevenLabsSpeechProvider } from "entitytron/plugin-sdk/speech";

export default definePluginEntry({
  id: "elevenlabs",
  name: "ElevenLabs Speech",
  description: "Bundled ElevenLabs speech provider",
  register(api) {
    api.registerSpeechProvider(buildElevenLabsSpeechProvider());
  },
});
