import path from "node:path";
import { describe, expect, it } from "vitest";
import { formatCliCommand } from "./command-format.js";
import { applyCliProfileEnv, parseCliProfileArgs } from "./profile.js";

describe("parseCliProfileArgs", () => {
  it("leaves gateway --dev for subcommands", () => {
    const res = parseCliProfileArgs([
      "node",
      "entitytron",
      "gateway",
      "--dev",
      "--allow-unconfigured",
    ]);
    if (!res.ok) {
      throw new Error(res.error);
    }
    expect(res.profile).toBeNull();
    expect(res.argv).toEqual(["node", "entitytron", "gateway", "--dev", "--allow-unconfigured"]);
  });

  it("still accepts global --dev before subcommand", () => {
    const res = parseCliProfileArgs(["node", "entitytron", "--dev", "gateway"]);
    if (!res.ok) {
      throw new Error(res.error);
    }
    expect(res.profile).toBe("dev");
    expect(res.argv).toEqual(["node", "entitytron", "gateway"]);
  });

  it("parses --profile value and strips it", () => {
    const res = parseCliProfileArgs(["node", "entitytron", "--profile", "work", "status"]);
    if (!res.ok) {
      throw new Error(res.error);
    }
    expect(res.profile).toBe("work");
    expect(res.argv).toEqual(["node", "entitytron", "status"]);
  });

  it("rejects missing profile value", () => {
    const res = parseCliProfileArgs(["node", "entitytron", "--profile"]);
    expect(res.ok).toBe(false);
  });

  it.each([
    ["--dev first", ["node", "entitytron", "--dev", "--profile", "work", "status"]],
    ["--profile first", ["node", "entitytron", "--profile", "work", "--dev", "status"]],
  ])("rejects combining --dev with --profile (%s)", (_name, argv) => {
    const res = parseCliProfileArgs(argv);
    expect(res.ok).toBe(false);
  });
});

describe("applyCliProfileEnv", () => {
  it("fills env defaults for dev profile", () => {
    const env: Record<string, string | undefined> = {};
    applyCliProfileEnv({
      profile: "dev",
      env,
      homedir: () => "/home/peter",
    });
    const expectedStateDir = path.join(path.resolve("/home/peter"), ".entitytron-dev");
    expect(env.ENTITYTRON_PROFILE).toBe("dev");
    expect(env.ENTITYTRON_STATE_DIR).toBe(expectedStateDir);
    expect(env.ENTITYTRON_CONFIG_PATH).toBe(path.join(expectedStateDir, "entitytron.json"));
    expect(env.ENTITYTRON_GATEWAY_PORT).toBe("19001");
  });

  it("does not override explicit env values", () => {
    const env: Record<string, string | undefined> = {
      ENTITYTRON_STATE_DIR: "/custom",
      ENTITYTRON_GATEWAY_PORT: "19099",
    };
    applyCliProfileEnv({
      profile: "dev",
      env,
      homedir: () => "/home/peter",
    });
    expect(env.ENTITYTRON_STATE_DIR).toBe("/custom");
    expect(env.ENTITYTRON_GATEWAY_PORT).toBe("19099");
    expect(env.ENTITYTRON_CONFIG_PATH).toBe(path.join("/custom", "entitytron.json"));
  });

  it("uses ENTITYTRON_HOME when deriving profile state dir", () => {
    const env: Record<string, string | undefined> = {
      ENTITYTRON_HOME: "/srv/entitytron-home",
      HOME: "/home/other",
    };
    applyCliProfileEnv({
      profile: "work",
      env,
      homedir: () => "/home/fallback",
    });

    const resolvedHome = path.resolve("/srv/entitytron-home");
    expect(env.ENTITYTRON_STATE_DIR).toBe(path.join(resolvedHome, ".entitytron-work"));
    expect(env.ENTITYTRON_CONFIG_PATH).toBe(
      path.join(resolvedHome, ".entitytron-work", "entitytron.json"),
    );
  });
});

describe("formatCliCommand", () => {
  it.each([
    {
      name: "no profile is set",
      cmd: "entitytron doctor --fix",
      env: {},
      expected: "entitytron doctor --fix",
    },
    {
      name: "profile is default",
      cmd: "entitytron doctor --fix",
      env: { ENTITYTRON_PROFILE: "default" },
      expected: "entitytron doctor --fix",
    },
    {
      name: "profile is Default (case-insensitive)",
      cmd: "entitytron doctor --fix",
      env: { ENTITYTRON_PROFILE: "Default" },
      expected: "entitytron doctor --fix",
    },
    {
      name: "profile is invalid",
      cmd: "entitytron doctor --fix",
      env: { ENTITYTRON_PROFILE: "bad profile" },
      expected: "entitytron doctor --fix",
    },
    {
      name: "--profile is already present",
      cmd: "entitytron --profile work doctor --fix",
      env: { ENTITYTRON_PROFILE: "work" },
      expected: "entitytron --profile work doctor --fix",
    },
    {
      name: "--dev is already present",
      cmd: "entitytron --dev doctor",
      env: { ENTITYTRON_PROFILE: "dev" },
      expected: "entitytron --dev doctor",
    },
  ])("returns command unchanged when $name", ({ cmd, env, expected }) => {
    expect(formatCliCommand(cmd, env)).toBe(expected);
  });

  it("inserts --profile flag when profile is set", () => {
    expect(formatCliCommand("entitytron doctor --fix", { ENTITYTRON_PROFILE: "work" })).toBe(
      "entitytron --profile work doctor --fix",
    );
  });

  it("trims whitespace from profile", () => {
    expect(formatCliCommand("entitytron doctor --fix", { ENTITYTRON_PROFILE: "  jbentitytron  " })).toBe(
      "entitytron --profile jbentitytron doctor --fix",
    );
  });

  it("handles command with no args after entitytron", () => {
    expect(formatCliCommand("entitytron", { ENTITYTRON_PROFILE: "test" })).toBe(
      "entitytron --profile test",
    );
  });

  it("handles pnpm wrapper", () => {
    expect(formatCliCommand("pnpm entitytron doctor", { ENTITYTRON_PROFILE: "work" })).toBe(
      "pnpm entitytron --profile work doctor",
    );
  });
});
