import { describe, expect, it } from "vitest";
import {
  ensureEntityTronExecMarkerOnProcess,
  markEntityTronExecEnv,
  ENTITYTRON_CLI_ENV_VALUE,
  ENTITYTRON_CLI_ENV_VAR,
} from "./entitytron-exec-env.js";

describe("markEntityTronExecEnv", () => {
  it("returns a cloned env object with the exec marker set", () => {
    const env = { PATH: "/usr/bin", ENTITYTRON_CLI: "0" };
    const marked = markEntityTronExecEnv(env);

    expect(marked).toEqual({
      PATH: "/usr/bin",
      ENTITYTRON_CLI: ENTITYTRON_CLI_ENV_VALUE,
    });
    expect(marked).not.toBe(env);
    expect(env.ENTITYTRON_CLI).toBe("0");
  });
});

describe("ensureEntityTronExecMarkerOnProcess", () => {
  it("mutates and returns the provided process env", () => {
    const env: NodeJS.ProcessEnv = { PATH: "/usr/bin" };

    expect(ensureEntityTronExecMarkerOnProcess(env)).toBe(env);
    expect(env[ENTITYTRON_CLI_ENV_VAR]).toBe(ENTITYTRON_CLI_ENV_VALUE);
  });

  it("defaults to mutating process.env when no env object is provided", () => {
    const previous = process.env[ENTITYTRON_CLI_ENV_VAR];
    delete process.env[ENTITYTRON_CLI_ENV_VAR];

    try {
      expect(ensureEntityTronExecMarkerOnProcess()).toBe(process.env);
      expect(process.env[ENTITYTRON_CLI_ENV_VAR]).toBe(ENTITYTRON_CLI_ENV_VALUE);
    } finally {
      if (previous === undefined) {
        delete process.env[ENTITYTRON_CLI_ENV_VAR];
      } else {
        process.env[ENTITYTRON_CLI_ENV_VAR] = previous;
      }
    }
  });
});
