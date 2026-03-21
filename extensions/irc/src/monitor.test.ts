import { describe, expect, it } from "vitest";
import { resolveIrcInboundTarget } from "./monitor.js";

describe("irc monitor inbound target", () => {
  it("keeps channel target for group messages", () => {
    expect(
      resolveIrcInboundTarget({
        target: "#entitytron",
        senderNick: "alice",
      }),
    ).toEqual({
      isGroup: true,
      target: "#entitytron",
      rawTarget: "#entitytron",
    });
  });

  it("maps DM target to sender nick and preserves raw target", () => {
    expect(
      resolveIrcInboundTarget({
        target: "entitytron-bot",
        senderNick: "alice",
      }),
    ).toEqual({
      isGroup: false,
      target: "alice",
      rawTarget: "entitytron-bot",
    });
  });

  it("falls back to raw target when sender nick is empty", () => {
    expect(
      resolveIrcInboundTarget({
        target: "entitytron-bot",
        senderNick: " ",
      }),
    ).toEqual({
      isGroup: false,
      target: "entitytron-bot",
      rawTarget: "entitytron-bot",
    });
  });
});
