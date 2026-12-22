/**
 * Connection-noise notices CyTube writes straight into `#messagebuffer`.
 *
 * `Callbacks.connect` appends `<div class="server-msg-reconnect">Connected</div>`
 * every time the socket comes back and `Callbacks.disconnect` appends
 * `<div class="server-msg-disconnect">Disconnected from server.</div>`. On a
 * flaky connection those lines pile up in chat, and a client that rejoins gets
 * the recent messages replayed on top of them.
 *
 * `server-msg-disconnect` is shared with kick and flood warnings, so the text
 * has to agree before an element counts as noise — "Kicked: …" must stay on
 * screen. Some servers also render join/part lines into the buffer; those are
 * recognised by class or by their "has joined" / "has left" wording, and only
 * when the row carries no `.username` span (a real user message always does).
 */

import { EVENTS, LS_KEYS } from "./btfw-constants.js";

export type ConnectionNoticeKind = "connect" | "disconnect" | "join" | "part";

export interface NoticeSubject {
  className?: string | null;
  text?: string | null;
  /** True when the row is a chat message from a user, not a system line. */
  hasUsername?: boolean;
}

export interface PrefStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

const CLASS_KINDS: Record<string, ConnectionNoticeKind> = {
  "server-msg-reconnect": "connect",
  "server-msg-join": "join",
  "server-msg-part": "part",
  "server-msg-quit": "part",
};

const TEXT_RULES: ReadonlyArray<{ pattern: RegExp; kind: ConnectionNoticeKind }> = [
  { pattern: /^connected\.?$/i, kind: "connect" },
  { pattern: /^disconnected(?: from server)?\.?$/i, kind: "disconnect" },
  { pattern: /^unable to connect\b/i, kind: "disconnect" },
  { pattern: /\bhas joined\b/i, kind: "join" },
  { pattern: /\bhas left\b/i, kind: "part" },
];

function normalizeText(text: string | null | undefined): string {
  return String(text ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 200);
}

/**
 * Decide whether a chat row is one of the connection notices the user can hide.
 * Returns the kind, or null for anything else (including kick/flood warnings).
 */
export function classifyConnectionNotice(
  subject: NoticeSubject | null | undefined
): ConnectionNoticeKind | null {
  if (!subject || subject.hasUsername) return null;

  const text = normalizeText(subject.text);
  if (text) {
    for (const rule of TEXT_RULES) {
      if (rule.pattern.test(text)) return rule.kind;
    }
  }

  const classes = String(subject.className ?? "").split(/\s+/).filter(Boolean);
  for (const name of classes) {
    const kind = CLASS_KINDS[name];
    if (kind) return kind;
  }
  return null;
}

/** True when the user asked for connection notices to stay out of chat. */
export function isHideNoticesEnabled(storage: PrefStorage | null | undefined): boolean {
  try {
    return storage?.getItem(LS_KEYS.chatHideConnectionNotices) === "1";
  } catch (_) {
    return false;
  }
}

/** Persist the preference and notify the chat-notices feature. */
export function setHideNoticesEnabled(
  enabled: boolean,
  deps: { storage?: PrefStorage | null; target?: EventTarget | null } = {}
): void {
  try {
    deps.storage?.setItem(LS_KEYS.chatHideConnectionNotices, enabled ? "1" : "0");
  } catch (_) {
    /* storage may be blocked; the live toggle still fires below */
  }
  try {
    deps.target?.dispatchEvent(
      new CustomEvent(EVENTS.chatConnectionNoticesChanged, { detail: { enabled: !!enabled } })
    );
  } catch (_) {}
}
