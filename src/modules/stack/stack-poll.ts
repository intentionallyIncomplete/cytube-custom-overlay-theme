/**
 * Poll panel domain (#269).
 *
 * Owns everything poll: decoupling #pollwrap from the playlist DOM, poll
 * button relocation, visibility sync, the debounced sync scheduler, DOM
 * observers, and the newPoll/closePoll socket handlers. It no longer builds a
 * stack group — feature-chat-panels.js hosts the panel in the chat-column
 * popover and mounts #pollwrap into that host once.
 */

import { hasPollContent } from "../../lib/stack-poll-visibility.js";

/** Shell callbacks the poll panel needs. */
export interface PollPanelContext {
  /** Fired for every poll change so the shell can refresh its button state. */
  onChange?: (opts: { forceOpen: boolean }) => void;
}

export interface PollPanelDomain {
  detachPollWrapFromPlaylist(): HTMLElement | null;
  movePollButton(): void;
  /** Adopts #pollwrap into `hostEl` once and syncs its idle state. */
  mount(hostEl: HTMLElement | null): void;
  syncVisibility(): void;
  wireObservers(): void;
  wireSocket(): void;
  /** Total votes reported by the poll wrap, when it exposes a number. */
  liveVoteCount(): number | null;
}

export function createPollPanel(ctx: PollPanelContext = {}): PollPanelDomain {
  let pollSyncTimer: ReturnType<typeof setTimeout> | null = null;
  let pollObserverWired = false;
  let pollSocketWired = false;

  function detachPollWrapFromPlaylist(): HTMLElement | null {
    const pollWrap = document.getElementById("pollwrap");
    if (!pollWrap) return null;

    const insidePlaylist = pollWrap.closest(
      "#playlistrow, #playlistwrap, #queuecontainer, [data-bind=\"playlist-group\"]"
    );
    if (!insidePlaylist) return pollWrap;

    let parking = document.getElementById("btfw-poll-parking");
    if (!parking) {
      parking = document.createElement("div");
      parking.id = "btfw-poll-parking";
      parking.hidden = true;
      parking.setAttribute("aria-hidden", "true");
      document.body.appendChild(parking);
    }
    parking.appendChild(pollWrap);
    return pollWrap;
  }

  function mount(hostEl: HTMLElement | null): void {
    const pollWrap = detachPollWrapFromPlaylist();
    if (pollWrap && hostEl && pollWrap.parentElement !== hostEl) {
      hostEl.appendChild(pollWrap);
    }
    movePollButton();
    syncVisibility();
  }

  function syncVisibility(): void {
    const pollWrap = document.getElementById("pollwrap");
    if (!pollWrap) return;
    const idle = !hasPollContent();
    pollWrap.classList.toggle("btfw-poll-idle", idle);
    pollWrap.toggleAttribute("hidden", idle);
    pollWrap.setAttribute("aria-hidden", idle ? "true" : "false");
  }

  function scheduleSync(opts: { forceOpen: boolean } = { forceOpen: false }): void {
    if (pollSyncTimer) clearTimeout(pollSyncTimer);
    pollSyncTimer = setTimeout(() => {
      pollSyncTimer = null;
      syncVisibility();
      ctx.onChange?.(opts);
    }, 50);
  }

  function liveVoteCount(): number | null {
    const wrap = document.getElementById("pollwrap");
    if (!wrap || !hasPollContent()) return null;

    // Prefer an explicit total if a theme/plugin exposes one, then fall back to
    // summing per-option counters. CyTube's own markup has changed shape over
    // versions, so every read is guarded and a miss simply returns null
    // (the badge then shows a dot without a number).
    const total = wrap.querySelector("[data-poll-total], .btfw-poll-total, #polltotal");
    if (total) {
      const n = parseInt((total.getAttribute("data-poll-total") || total.textContent || "").trim(), 10);
      if (Number.isFinite(n)) return n;
    }

    const counters = wrap.querySelectorAll("[data-votes], .poll-votecount, .poll-votes");
    if (!counters.length) return null;
    let sum = 0;
    let seen = false;
    counters.forEach((el) => {
      const raw = (el.getAttribute("data-votes") || el.textContent || "").trim();
      const n = parseInt(raw, 10);
      if (Number.isFinite(n)) {
        sum += n;
        seen = true;
      }
    });
    return seen ? sum : null;
  }

  function wireObservers(): void {
    if (pollObserverWired) return;
    const pollWrap = document.getElementById("pollwrap");
    if (!pollWrap) return;
    pollObserverWired = true;

    const observer = new MutationObserver(() => {
      scheduleSync({ forceOpen: hasPollContent() });
    });
    observer.observe(pollWrap, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });

    const newPollBtn = document.getElementById("newpollbtn");
    if (newPollBtn && !newPollBtn.dataset.btfwPollSync) {
      newPollBtn.dataset.btfwPollSync = "1";
      newPollBtn.addEventListener("click", () => {
        scheduleSync({ forceOpen: true });
      });
    }
  }

  function wireSocket(): void {
    if (pollSocketWired || !window.socket || !window.socket.on) return;
    pollSocketWired = true;
    window.socket.on("newPoll", () => scheduleSync({ forceOpen: true }));
    window.socket.on("closePoll", () => scheduleSync({ forceOpen: false }));
  }

  function movePollButton(): void {
    // Move poll button from leftcontrols to pollwrap
    const leftControls = document.getElementById("leftcontrols");
    const pollWrap = document.getElementById("pollwrap");

    if (leftControls && pollWrap) {
      // Find poll-related buttons
      const pollButtons = leftControls.querySelectorAll('button[onclick*="poll"], button[title*="poll"], .poll-btn, #newpollbtn');

      pollButtons.forEach(btn => {
        // Create a container if pollwrap doesn't have one
        let btnContainer = pollWrap.querySelector('.poll-controls');
        if (!btnContainer) {
          btnContainer = document.createElement('div');
          btnContainer.className = 'poll-controls';
          pollWrap.insertBefore(btnContainer, pollWrap.firstChild);
        }

        if (btn.parentElement !== btnContainer) btnContainer.appendChild(btn);
      });

      // Remove leftcontrols if it's empty
      if (leftControls.children.length === 0) {
        leftControls.remove();
      }
    }
  }

  return {
    detachPollWrapFromPlaylist,
    movePollButton,
    mount,
    syncVisibility,
    wireObservers,
    wireSocket,
    liveVoteCount
  };
}
