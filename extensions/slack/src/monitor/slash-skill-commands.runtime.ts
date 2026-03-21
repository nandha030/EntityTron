import { listSkillCommandsForAgents as listSkillCommandsForAgentsImpl } from "entitytron/plugin-sdk/reply-runtime";

type ListSkillCommandsForAgents =
  typeof import("entitytron/plugin-sdk/reply-runtime").listSkillCommandsForAgents;

export function listSkillCommandsForAgents(
  ...args: Parameters<ListSkillCommandsForAgents>
): ReturnType<ListSkillCommandsForAgents> {
  return listSkillCommandsForAgentsImpl(...args);
}
