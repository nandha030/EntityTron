import { afterEach, describe, expect, it, vi } from "vitest";

type LoggerModule = typeof import("./logger.js");

const originalGetBuiltinModule = (
  process as NodeJS.Process & { getBuiltinModule?: (id: string) => unknown }
).getBuiltinModule;

async function importBrowserSafeLogger(params?: {
  resolvePreferredEntityTronTmpDir?: ReturnType<typeof vi.fn>;
}): Promise<{
  module: LoggerModule;
  resolvePreferredEntityTronTmpDir: ReturnType<typeof vi.fn>;
}> {
  vi.resetModules();
  const resolvePreferredEntityTronTmpDir =
    params?.resolvePreferredEntityTronTmpDir ??
    vi.fn(() => {
      throw new Error("resolvePreferredEntityTronTmpDir should not run during browser-safe import");
    });

  vi.doMock("../infra/tmp-entitytron-dir.js", async () => {
    const actual = await vi.importActual<typeof import("../infra/tmp-entitytron-dir.js")>(
      "../infra/tmp-entitytron-dir.js",
    );
    return {
      ...actual,
      resolvePreferredEntityTronTmpDir,
    };
  });

  Object.defineProperty(process, "getBuiltinModule", {
    configurable: true,
    value: undefined,
  });

  const module = await import("./logger.js");
  return { module, resolvePreferredEntityTronTmpDir };
}

describe("logging/logger browser-safe import", () => {
  afterEach(() => {
    vi.resetModules();
    vi.doUnmock("../infra/tmp-entitytron-dir.js");
    Object.defineProperty(process, "getBuiltinModule", {
      configurable: true,
      value: originalGetBuiltinModule,
    });
  });

  it("does not resolve the preferred temp dir at import time when node fs is unavailable", async () => {
    const { module, resolvePreferredEntityTronTmpDir } = await importBrowserSafeLogger();

    expect(resolvePreferredEntityTronTmpDir).not.toHaveBeenCalled();
    expect(module.DEFAULT_LOG_DIR).toBe("/tmp/entitytron");
    expect(module.DEFAULT_LOG_FILE).toBe("/tmp/entitytron/entitytron.log");
  });

  it("disables file logging when imported in a browser-like environment", async () => {
    const { module, resolvePreferredEntityTronTmpDir } = await importBrowserSafeLogger();

    expect(module.getResolvedLoggerSettings()).toMatchObject({
      level: "silent",
      file: "/tmp/entitytron/entitytron.log",
    });
    expect(module.isFileLogLevelEnabled("info")).toBe(false);
    expect(() => module.getLogger().info("browser-safe")).not.toThrow();
    expect(resolvePreferredEntityTronTmpDir).not.toHaveBeenCalled();
  });
});
