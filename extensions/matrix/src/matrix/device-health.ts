export type MatrixManagedDeviceInfo = {
  deviceId: string;
  displayName: string | null;
  current: boolean;
};

export type MatrixDeviceHealthSummary = {
  currentDeviceId: string | null;
  staleEntityTronDevices: MatrixManagedDeviceInfo[];
  currentEntityTronDevices: MatrixManagedDeviceInfo[];
};

const ENTITYTRON_DEVICE_NAME_PREFIX = "EntityTron ";

export function isEntityTronManagedMatrixDevice(displayName: string | null | undefined): boolean {
  return displayName?.startsWith(ENTITYTRON_DEVICE_NAME_PREFIX) === true;
}

export function summarizeMatrixDeviceHealth(
  devices: MatrixManagedDeviceInfo[],
): MatrixDeviceHealthSummary {
  const currentDeviceId = devices.find((device) => device.current)?.deviceId ?? null;
  const openClawDevices = devices.filter((device) =>
    isEntityTronManagedMatrixDevice(device.displayName),
  );
  return {
    currentDeviceId,
    staleEntityTronDevices: openClawDevices.filter((device) => !device.current),
    currentEntityTronDevices: openClawDevices.filter((device) => device.current),
  };
}
