/**
 * Shared stack core (#228 Phase 1, trimmed by #269).
 *
 * The stack holds one group now — the playlist — so this module is the group
 * registry, the skipped-selector list, and the layout-visibility dispatcher.
 * Order and per-group open-state persistence went away with the panel cards.
 */

export type StackGroupId = "playlist-group";

export interface StackGroup {
  id: StackGroupId;
  title: string;
  selectors: string[];
  priority: number;
}

export const GROUPS: StackGroup[] = [
  {
    id: "playlist-group",
    title: "Playlist",
    selectors: ["#playlistrow", "#playlistwrap", "#queuecontainer", "#queue"],
    priority: 1
  }
];

// Skip these - they're either empty or handled elsewhere
export const SKIP_SELECTORS: string[] = ["#main", "#mainpage", "#mainpane"];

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
