import { transcribeFirstAudio as transcribeFirstAudioImpl } from "entitytron/plugin-sdk/media-runtime";

type TranscribeFirstAudio = typeof import("entitytron/plugin-sdk/media-runtime").transcribeFirstAudio;

export async function transcribeFirstAudio(
  ...args: Parameters<TranscribeFirstAudio>
): ReturnType<TranscribeFirstAudio> {
  return await transcribeFirstAudioImpl(...args);
}
