import { vi } from "vitest";
import { installChromeUserDataDirHooks } from "./chrome-user-data-dir.test-harness.js";

const chromeUserDataDir = { dir: "/tmp/entitytron" };
installChromeUserDataDirHooks(chromeUserDataDir);

vi.mock("./chrome.js", () => ({
  isChromeCdpReady: vi.fn(async () => true),
  isChromeReachable: vi.fn(async () => true),
  launchEntityTronChrome: vi.fn(async () => {
    throw new Error("unexpected launch");
  }),
  resolveEntityTronUserDataDir: vi.fn(() => chromeUserDataDir.dir),
  stopEntityTronChrome: vi.fn(async () => {}),
}));
