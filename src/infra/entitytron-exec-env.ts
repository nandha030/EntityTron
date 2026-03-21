export const ENTITYTRON_CLI_ENV_VAR = "ENTITYTRON_CLI";
export const ENTITYTRON_CLI_ENV_VALUE = "1";

export function markEntityTronExecEnv<T extends Record<string, string | undefined>>(env: T): T {
  return {
    ...env,
    [ENTITYTRON_CLI_ENV_VAR]: ENTITYTRON_CLI_ENV_VALUE,
  };
}

export function ensureEntityTronExecMarkerOnProcess(
  env: NodeJS.ProcessEnv = process.env,
): NodeJS.ProcessEnv {
  env[ENTITYTRON_CLI_ENV_VAR] = ENTITYTRON_CLI_ENV_VALUE;
  return env;
}
