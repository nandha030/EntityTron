import { describe, expect, it } from "vitest";
import { buildPlatformRuntimeLogHints, buildPlatformServiceStartHints } from "./runtime-hints.js";

describe("buildPlatformRuntimeLogHints", () => {
  it("renders launchd log hints on darwin", () => {
    expect(
      buildPlatformRuntimeLogHints({
        platform: "darwin",
        env: {
          ENTITYTRON_STATE_DIR: "/tmp/entitytron-state",
          ENTITYTRON_LOG_PREFIX: "gateway",
        },
        systemdServiceName: "entitytron-gateway",
        windowsTaskName: "EntityTron Gateway",
      }),
    ).toEqual([
      "Launchd stdout (if installed): /tmp/entitytron-state/logs/gateway.log",
      "Launchd stderr (if installed): /tmp/entitytron-state/logs/gateway.err.log",
    ]);
  });

  it("renders systemd and windows hints by platform", () => {
    expect(
      buildPlatformRuntimeLogHints({
        platform: "linux",
        systemdServiceName: "entitytron-gateway",
        windowsTaskName: "EntityTron Gateway",
      }),
    ).toEqual(["Logs: journalctl --user -u entitytron-gateway.service -n 200 --no-pager"]);
    expect(
      buildPlatformRuntimeLogHints({
        platform: "win32",
        systemdServiceName: "entitytron-gateway",
        windowsTaskName: "EntityTron Gateway",
      }),
    ).toEqual(['Logs: schtasks /Query /TN "EntityTron Gateway" /V /FO LIST']);
  });
});

describe("buildPlatformServiceStartHints", () => {
  it("builds platform-specific service start hints", () => {
    expect(
      buildPlatformServiceStartHints({
        platform: "darwin",
        installCommand: "entitytron gateway install",
        startCommand: "entitytron gateway",
        launchAgentPlistPath: "~/Library/LaunchAgents/com.entitytron.gateway.plist",
        systemdServiceName: "entitytron-gateway",
        windowsTaskName: "EntityTron Gateway",
      }),
    ).toEqual([
      "entitytron gateway install",
      "entitytron gateway",
      "launchctl bootstrap gui/$UID ~/Library/LaunchAgents/com.entitytron.gateway.plist",
    ]);
    expect(
      buildPlatformServiceStartHints({
        platform: "linux",
        installCommand: "entitytron gateway install",
        startCommand: "entitytron gateway",
        launchAgentPlistPath: "~/Library/LaunchAgents/com.entitytron.gateway.plist",
        systemdServiceName: "entitytron-gateway",
        windowsTaskName: "EntityTron Gateway",
      }),
    ).toEqual([
      "entitytron gateway install",
      "entitytron gateway",
      "systemctl --user start entitytron-gateway.service",
    ]);
  });
});
