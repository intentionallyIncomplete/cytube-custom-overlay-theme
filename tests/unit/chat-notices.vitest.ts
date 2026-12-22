import { describe, expect, it } from "vitest";

import { EVENTS, LS_KEYS } from "../../src/lib/btfw-constants.js";
import {
  classifyConnectionNotice,
  isHideNoticesEnabled,
  setHideNoticesEnabled,
  type PrefStorage
} from "../../src/lib/chat-notices.js";

function memoryStorage(seed: Record<string, string> = {}): PrefStorage {
  const map = new Map(Object.entries(seed));
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    }
  };
}

describe("classifyConnectionNotice", () => {
  it("recognises CyTube's Connected line by class and by text", () => {
    expect(classifyConnectionNotice({ className: "server-msg-reconnect", text: "Connected" })).toBe("connect");
    expect(classifyConnectionNotice({ className: "", text: "  Connected " })).toBe("connect");
  });

  it("recognises the Disconnected and Unable to connect lines", () => {
    expect(
      classifyConnectionNotice({ className: "server-msg-disconnect", text: "Disconnected from server." })
    ).toBe("disconnect");
    expect(classifyConnectionNotice({ className: "", text: "Disconnected" })).toBe("disconnect");
    expect(classifyConnectionNotice({ className: "", text: "Unable to connect: timeout" })).toBe("disconnect");
  });

  it("leaves kick and flood warnings alone even though they share the class", () => {
    expect(
      classifyConnectionNotice({ className: "server-msg-disconnect", text: "Kicked: spam" })
    ).toBeNull();
    expect(
      classifyConnectionNotice({ className: "server-msg-disconnect", text: "Message blocked: too fast" })
    ).toBeNull();
  });

  it("flags join and part lines that carry no username", () => {
    expect(classifyConnectionNotice({ text: "Alice has joined" })).toBe("join");
    expect(classifyConnectionNotice({ text: "Bob has left" })).toBe("part");
    expect(classifyConnectionNotice({ className: "server-msg-join", text: "Al joined" })).toBe("join");
  });

  it("never hides a real user message that happens to end the same way", () => {
    expect(classifyConnectionNotice({ text: "my whole team has joined", hasUsername: true })).toBeNull();
    expect(classifyConnectionNotice({ text: "Connected", hasUsername: true })).toBeNull();
  });

  it("ignores ordinary chat and system lines", () => {
    expect(classifyConnectionNotice({ text: "hello everyone" })).toBeNull();
    expect(classifyConnectionNotice({ className: "server-msg", text: "The playlist is locked" })).toBeNull();
    expect(classifyConnectionNotice({})).toBeNull();
    expect(classifyConnectionNotice(null)).toBeNull();
  });
});

describe("hide-connection-notices preference", () => {
  it("defaults to off", () => {
    expect(isHideNoticesEnabled(memoryStorage())).toBe(false);
    expect(isHideNoticesEnabled(null)).toBe(false);
  });

  it("reads and writes the stored flag", () => {
    const storage = memoryStorage();
    setHideNoticesEnabled(true, { storage, target: new EventTarget() });
    expect(storage.getItem(LS_KEYS.chatHideConnectionNotices)).toBe("1");
    expect(isHideNoticesEnabled(storage)).toBe(true);

    setHideNoticesEnabled(false, { storage, target: new EventTarget() });
    expect(storage.getItem(LS_KEYS.chatHideConnectionNotices)).toBe("0");
    expect(isHideNoticesEnabled(storage)).toBe(false);
  });

  it("announces the change so chat can update without a reload", () => {
    const target = new EventTarget();
    const seen: boolean[] = [];
    target.addEventListener(EVENTS.chatConnectionNoticesChanged, (ev) => {
      seen.push(!!(ev as CustomEvent<{ enabled: boolean }>).detail.enabled);
    });

    setHideNoticesEnabled(true, { storage: memoryStorage(), target });
    setHideNoticesEnabled(false, { storage: memoryStorage(), target });

    expect(seen).toEqual([true, false]);
  });
});
