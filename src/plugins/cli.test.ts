import { Command } from "commander";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { EntityTronConfig } from "../config/config.js";

const mocks = vi.hoisted(() => ({
  memoryRegister: vi.fn(),
  otherRegister: vi.fn(),
  loadEntityTronPlugins: vi.fn(),
}));

vi.mock("./loader.js", () => ({
  loadEntityTronPlugins: (...args: unknown[]) => mocks.loadEntityTronPlugins(...args),
}));

import { registerPluginCliCommands } from "./cli.js";

describe("registerPluginCliCommands", () => {
  beforeEach(() => {
    mocks.memoryRegister.mockClear();
    mocks.otherRegister.mockClear();
    mocks.loadEntityTronPlugins.mockReset();
    mocks.loadEntityTronPlugins.mockReturnValue({
      cliRegistrars: [
        {
          pluginId: "memory-core",
          register: mocks.memoryRegister,
          commands: ["memory"],
          source: "bundled",
        },
        {
          pluginId: "other",
          register: mocks.otherRegister,
          commands: ["other"],
          source: "bundled",
        },
      ],
    });
  });

  it("skips plugin CLI registrars when commands already exist", () => {
    const program = new Command();
    program.command("memory");

    // oxlint-disable-next-line typescript/no-explicit-any
    registerPluginCliCommands(program, {} as any);

    expect(mocks.memoryRegister).not.toHaveBeenCalled();
    expect(mocks.otherRegister).toHaveBeenCalledTimes(1);
  });

  it("forwards an explicit env to plugin loading", () => {
    const program = new Command();
    const env = { ENTITYTRON_HOME: "/srv/entitytron-home" } as NodeJS.ProcessEnv;

    registerPluginCliCommands(program, {} as EntityTronConfig, env);

    expect(mocks.loadEntityTronPlugins).toHaveBeenCalledWith(
      expect.objectContaining({
        env,
      }),
    );
  });
});
