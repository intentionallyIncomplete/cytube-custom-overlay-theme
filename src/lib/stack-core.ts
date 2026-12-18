/**
 * Shared stack core for the feature-stack module family (#228 Phase 1).
 *
 * Pure move out of src/modules/feature-stack.js: group registry, storage keys,
 * and the localStorage persistence / panel-state helpers used by the stack
 * panels. No behavior changes — see the Phase 0 characterization suite
 * (tests/e2e/smoke/stack-sync.spec.js).
 */

export type StackGroupId = "motd-group" | "playlist-group" | "poll-group";

export interface StackGroup {
  id: StackGroupId;
  title: string;
  selectors: string[];
  priority: number;
}

/** One serialized entry of the saved stack order. */
export interface StackOrderEntry {
  id?: string | undefined;
  isGroup: boolean;
}

/** A stack group wrapper element with the open-state hook wired by the shell. */
export interface StackPanelElement extends HTMLElement {
  _btfwSetOpenState?: (open: boolean, opts?: { persist?: boolean }) => void;
}

export type GetDefaultOpen = (stored: boolean | null) => boolean;

export const SKEY = "btfw-stack-order";
export const MOTD_VISIBILITY_KEY = "btfw-stack-motd-open";
export const PLAYLIST_VISIBILITY_KEY = "btfw-stack-playlist-open";
export const POLL_VISIBILITY_KEY = "btfw-stack-poll-open";

export const GROUP_LABELS: Record<StackGroupId, { short: string; title: string }> = {
  "motd-group": { short: "MOTD", title: "Message of the Day" },
  "playlist-group": { short: "PL", title: "Playlist" },
  "poll-group": { short: "Poll", title: "Polls & Voting" }
};

export const GROUPS: StackGroup[] = [
  {
    id: "motd-group",
    title: "Message of the Day",
    selectors: ["#motdwrap", "#motdrow", "#motd", "#announcements"],
    priority: 1
  },
  {
    id: "playlist-group",
    title: "Playlist",
    selectors: ["#playlistrow", "#playlistwrap", "#queuecontainer", "#queue"],
    priority: 2
  },
  {
    id: "poll-group",
    title: "Polls & Voting",
    selectors: ["#pollwrap", "#btfw-poll-parking", "#btfw-poll-history"],
    priority: 3
  }
];

// Skip these - they're either empty or handled elsewhere
export const SKIP_SELECTORS: string[] = ["#main", "#mainpage", "#mainpane"];

export function saveStackOrder(list: HTMLElement): void {
  try {
    const items: StackOrderEntry[] = (Array.from(list.children) as HTMLElement[]).map((n) => ({
      id: n.dataset.bind,
      isGroup: n.dataset.group === "true"
    }));
    localStorage.setItem(SKEY, JSON.stringify(items));
  } catch {
    // storage unavailable (private mode / quota) — stack order simply not persisted
  }
}

export function loadStackOrder(): StackOrderEntry[] {
  try {
    return JSON.parse(localStorage.getItem(SKEY) || "[]") as StackOrderEntry[];
  } catch {
    return [];
  }
}

export function getStoredVisibility(key: string): boolean | null {
  try {
    const stored = localStorage.getItem(key);
    if (stored === null) return null;
    return stored === "true";
  } catch {
    return null;
  }
}

export function storeVisibility(key: string, isOpen: boolean): void {
  try {
    localStorage.setItem(key, isOpen ? "true" : "false");
  } catch {
    // storage unavailable — visibility preference simply not persisted
  }
}

export function applyStoredPanelOpenState(
  wrapper?: StackPanelElement | null,
  storageKey?: string,
  getDefaultOpen?: GetDefaultOpen
): void {
  if (!wrapper) return;
  const stored = getStoredVisibility(storageKey ?? "");
  const shouldOpen = typeof getDefaultOpen === "function"
    ? getDefaultOpen(stored)
    : (stored !== null ? !!stored : true);
  if (wrapper._btfwSetOpenState) {
    wrapper._btfwSetOpenState(shouldOpen, { persist: false });
  } else {
    wrapper.dataset.open = shouldOpen ? "true" : "false";
    wrapper.classList.toggle("is-open", shouldOpen);
  }
}

export function dispatchStackVisibility(): void {
  const items = Array.from(
    document.querySelectorAll<HTMLElement>("#btfw-stack .btfw-stack-item[data-group='true']")
  );
  const visibleCount = items.filter((el) => el.dataset.open !== "false").length;
  const allHidden = items.length > 0 && visibleCount === 0;
  const stack = document.getElementById("btfw-stack");
  const leftpad = document.getElementById("btfw-leftpad");
  const grid = document.getElementById("btfw-grid");
  if (stack) stack.classList.toggle("btfw-stack--all-hidden", allHidden);
  if (leftpad) leftpad.classList.toggle("btfw-leftpad--stack-hidden", allHidden);
  if (grid) grid.classList.toggle("btfw-grid--stack-hidden", allHidden);
  document.dispatchEvent(new CustomEvent("btfw:layout:stackVisibility", {
    detail: {
      allHidden,
      visibleCount,
      totalCount: items.length
    }
  }));
}
