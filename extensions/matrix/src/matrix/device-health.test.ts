import { describe, expect, it } from "vitest";
import { isEntityTronManagedMatrixDevice, summarizeMatrixDeviceHealth } from "./device-health.js";

describe("matrix device health", () => {
  it("detects EntityTron-managed device names", () => {
    expect(isEntityTronManagedMatrixDevice("EntityTron Gateway")).toBe(true);
    expect(isEntityTronManagedMatrixDevice("EntityTron Debug")).toBe(true);
    expect(isEntityTronManagedMatrixDevice("Element iPhone")).toBe(false);
    expect(isEntityTronManagedMatrixDevice(null)).toBe(false);
  });

  it("summarizes stale EntityTron-managed devices separately from the current device", () => {
    const summary = summarizeMatrixDeviceHealth([
      {
        deviceId: "du314Zpw3A",
        displayName: "EntityTron Gateway",
        current: true,
      },
      {
        deviceId: "BritdXC6iL",
        displayName: "EntityTron Gateway",
        current: false,
      },
      {
        deviceId: "G6NJU9cTgs",
        displayName: "EntityTron Debug",
        current: false,
      },
      {
        deviceId: "phone123",
        displayName: "Element iPhone",
        current: false,
      },
    ]);

    expect(summary.currentDeviceId).toBe("du314Zpw3A");
    expect(summary.currentEntityTronDevices).toEqual([
      expect.objectContaining({ deviceId: "du314Zpw3A" }),
    ]);
    expect(summary.staleEntityTronDevices).toEqual([
      expect.objectContaining({ deviceId: "BritdXC6iL" }),
      expect.objectContaining({ deviceId: "G6NJU9cTgs" }),
    ]);
  });
});
