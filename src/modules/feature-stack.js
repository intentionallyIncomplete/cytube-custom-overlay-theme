import * as stackTpl from "../lib/templates/stack.js";
import { waitForElement } from "../lib/dom-wait.js";
import { createStackPlaylist } from "./stack/stack-playlist.js"; // resolves to stack-playlist.ts
import { GROUPS, SKIP_SELECTORS, dispatchStackVisibility } from "../lib/stack-core.js"; // resolves to stack-core.ts (see scripts/build.js)

/**
 * The stack is the playlist now (#269).
 *
 * MOTD and Poll moved to the chat action row as panel popovers
 * (feature-chat-panels.js), so this module only owns the queue column below
 * the video: one flat section holding the merged playlist controls bar and the
 * queue, plus the page-footer parking slot.
 */
BTFW.define("feature:stack", ["feature:layout"], async () => {

  let populateActive = false;
  let populateTimer = null;
  let bootWired = false;

  const PLAYLIST_GROUP = GROUPS.find((group) => group.id === "playlist-group");

  // Playlist sub-domain (#228 Phase 2): merged controls bar and add-media panel
  // now live in ./stack/stack-playlist.ts.
  const playlist = createStackPlaylist({
    tpl: stackTpl
  });

  function ensureStack(){
    const left=document.getElementById("btfw-leftpad");
    if(!left) return null;
    let stack=document.getElementById("btfw-stack");
    if(!stack){
      stack=document.createElement("div");
      stack.id="btfw-stack";
      stack.className="btfw-stack";
      const v=document.getElementById("videowrap");
      const overlay=document.getElementById("btfw-video-overlay");
      const anchor=(overlay && v && overlay.parentElement===v.parentElement) ? overlay : v;
      if(anchor && anchor.parentElement) {
        if(anchor.nextSibling) anchor.parentNode.insertBefore(stack, anchor.nextSibling);
        else anchor.parentNode.appendChild(stack);
      } else left.appendChild(stack);

      const list=document.createElement("div");
      list.className="btfw-stack-list";
      stack.appendChild(list);
      const footer=document.createElement("div");
      footer.id="btfw-stack-footer";
      footer.className="btfw-stack-footer";
      stack.appendChild(footer);
    }
    return {
      list:stack.querySelector(".btfw-stack-list"),
      footer:stack.querySelector("#btfw-stack-footer")
    };
  }

  function createPlaylistItem(elements) {
    if (!elements.length) return null;

    playlist.mergePlaylistControls();

    // Re-get elements after merging, and never absorb the poll UI into the queue.
    const stackList = document.querySelector("#btfw-stack .btfw-stack-list");
    const targets = elements
      .filter((el) => el && el.id !== "rightcontrols" && el.id !== "pollwrap")
      .filter((el) => !el.querySelector || !el.querySelector("#pollwrap"))
      .filter((el) => !stackList || (!stackList.contains(el) && !el.contains(stackList)));

    if (!targets.length) return null;

    const wrapper = document.createElement("section");
    wrapper.className = "btfw-stack-item btfw-group-item";
    wrapper.dataset.bind = "playlist-group";
    wrapper.dataset.group = "true";

    const body = document.createElement("div");
    body.className = "btfw-stack-item__body btfw-group-body";

    targets.forEach(el => {
      if (el && el.parentElement !== body && !body.contains(el) && !el.contains(body)) {
        try {
          body.appendChild(el);
        } catch (error) {
          console.warn('[stack] Failed to move element:', el.id || el.className, error);
        }
      }
    });

    wrapper.appendChild(body);
    return wrapper;
  }

  function isModalScopedFooter(el){
    return !!el.closest('.modal, [role="dialog"]');
  }

  function attachFooter(footer){
    if (!footer) return;
    if (footer.querySelector("#btfw-footer")) return;

    const themed = document.getElementById("btfw-footer");
    if (themed && themed !== footer && !footer.contains(themed)) {
      footer.innerHTML = "";
      footer.appendChild(themed);
      return;
    }

    // Only adopt the real page footer here. A bare `footer` tag selector
    // would otherwise match modal footers (e.g. Theme Settings, MOTD editor)
    // and silently relocate their Apply/Close buttons into this hidden
    // stack footer — see feature-theme-settings.js Apply button reveal bug.
    const real = document.getElementById("footer")
      || Array.from(document.querySelectorAll("footer")).find((el) => !isModalScopedFooter(el));
    if(real && !footer.contains(real)){
      real.classList.add("btfw-footer");
      footer.innerHTML="";
      footer.appendChild(real);
    }
  }

  function collectPlaylistElements(list) {
    if (!PLAYLIST_GROUP) return [];
    return PLAYLIST_GROUP.selectors
      .filter((sel) => !SKIP_SELECTORS.includes(sel))
      .map((sel) => document.querySelector(sel))
      .filter((el) => {
        if (!el) return false;
        if (list.contains(el) || el.contains(list)) return false;
        return !(el.querySelector && el.querySelector("#pollwrap"));
      });
  }

  function populate(refs){
    if (populateActive) return;
    populateActive = true;
    try {
      const list = refs.list;
      if (!list) return;

      if (!list.querySelector('[data-bind="playlist-group"]')) {
        const item = createPlaylistItem(collectPlaylistElements(list));
        if (item && !list.contains(item)) {
          list.appendChild(item);
        }
      }

      // The toolbar and add-media panel always sit above the queue, wherever
      // CyTube rendered the container they were merged into (#269 follow-up).
      // The panel was created inside #playlistrow, which stays behind when the
      // queue is relocated into the stack body, so re-pin it next to the bar.
      const body = list.querySelector('[data-bind="playlist-group"] .btfw-stack-item__body');
      const bar = document.getElementById("btfw-plbar");
      if (body && bar && body.firstElementChild !== bar) {
        body.insertBefore(bar, body.firstElementChild);
      }
      const panel = document.getElementById("btfw-addmedia-panel");
      if (body && panel) {
        const barInBody = bar && bar.parentElement === body ? bar : null;
        const anchor = barInBody ? barInBody.nextSibling : body.firstElementChild;
        if (panel.parentElement !== body || panel.previousElementSibling !== barInBody) {
          body.insertBefore(panel, anchor);
        }
      }

      attachFooter(refs.footer);
      dispatchStackVisibility();
    } finally {
      populateActive = false;
    }
  }

  function boot(){
    const refs = ensureStack();
    if(!refs) return;
    populate(refs);
    if (bootWired) return;
    bootWired = true;

    const observer = new MutationObserver(() => {
      if (populateTimer) return;
      populateTimer = requestAnimationFrame(() => {
        populateTimer = null;
        populate(refs);
      });
    });
    const leftpad = document.getElementById('btfw-leftpad');
    const main = document.getElementById('main');
    if (leftpad) observer.observe(leftpad, {childList:true, subtree:false});
    if (main) observer.observe(main, {childList:true, subtree:false});

    // #203: drive the settle pass off the stack DOM actually being present
    // (waitForElement) instead of a fixed timeout — the rAF-throttled
    // MutationObserver above owns every populate from here on.
    waitForElement('#btfw-stack .btfw-stack-list', { root: document })
      .then(() => populate(refs))
      .catch(() => {
        /* stack markup never mounted; nothing to settle */
      });
  }

  document.addEventListener("btfw:layoutReady", boot);
  setTimeout(boot, 1200);

  document.addEventListener("btfw:channelThemeTint", () => {
    const refs = ensureStack();
    if (refs) setTimeout(() => populate(refs), 100);
  });

  return {
    name: "feature:stack"
  };
});
