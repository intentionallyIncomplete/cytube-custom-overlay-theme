// BTFW — feature:chat-notices
// Hides the "Connected" / "Disconnected from server." lines CyTube writes into
// #messagebuffer (plus join/part notices some servers render there) when the
// user turns on Theme settings › Notifications › "Hide connection notices".
import { EVENTS, SELECTORS } from "../lib/btfw-constants.js";
import {
  classifyConnectionNotice,
  isHideNoticesEnabled
} from "../lib/chat-notices.js";

BTFW.define("feature:chat-notices", [], async () => {
  const HIDDEN_ATTR = "data-btfw-conn-notice";
  const HIDDEN_CLASS = "btfw-conn-notice-hidden";
  const OBSERVED_FLAG = "btfwConnNoticeObs";

  let hiding = false;
  try {
    hiding = isHideNoticesEnabled(window.localStorage);
  } catch (_) {}

  function getBuffer() {
    return document.querySelector(SELECTORS.messagebuffer);
  }

  function rowKind(el) {
    if (!el || el.nodeType !== 1) return null;
    const className =
      typeof el.className === "string" ? el.className : el.getAttribute?.("class") || "";
    return classifyConnectionNotice({
      className,
      text: el.textContent || "",
      hasUsername: !!el.querySelector?.(".username")
    });
  }

  function hideRow(el) {
    if (!el || el.hasAttribute?.(HIDDEN_ATTR)) return;
    el.setAttribute(HIDDEN_ATTR, "1");
    el.classList?.add(HIDDEN_CLASS);
  }

  function showRow(el) {
    el.removeAttribute?.(HIDDEN_ATTR);
    el.classList?.remove(HIDDEN_CLASS);
  }

  /** Apply the current preference to every notice already in the buffer. */
  function sweep() {
    const buf = getBuffer();
    if (!buf) return;
    if (hiding) {
      if (rowKind(buf)) hideRow(buf);
      buf.querySelectorAll("div").forEach((el) => {
        if (rowKind(el)) hideRow(el);
      });
      return;
    }
    if (buf.hasAttribute?.(HIDDEN_ATTR)) showRow(buf);
    buf.querySelectorAll(`[${HIDDEN_ATTR}]`).forEach(showRow);
  }

  function watch() {
    const buf = getBuffer();
    if (!buf || buf[OBSERVED_FLAG] === "1") return;
    buf[OBSERVED_FLAG] = "1";

    const observer = new MutationObserver((mutations) => {
      if (!hiding) return;
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (!node || node.nodeType !== 1) continue;
          if (node.id === SELECTORS.messagebuffer.slice(1)) {
            sweep();
            continue;
          }
          if (rowKind(node)) {
            hideRow(node);
            continue;
          }
          node.querySelectorAll?.("div").forEach((el) => {
            if (rowKind(el)) hideRow(el);
          });
        }
      }
    });
    observer.observe(buf, { childList: true, subtree: true });
  }

  function setHiding(next) {
    hiding = !!next;
    sweep();
  }

  document.addEventListener(EVENTS.chatConnectionNoticesChanged, (ev) => {
    if (!ev?.detail || ev.detail.enabled == null) return;
    setHiding(ev.detail.enabled);
  });

  document.addEventListener(EVENTS.themeSettingsApply, (ev) => {
    const value = ev?.detail?.values?.hideConnectionNotices;
    if (value != null) setHiding(value);
  });

  function boot() {
    if (!getBuffer()) {
      // Chat markup is not up yet; try again shortly.
      setTimeout(boot, 250);
      return;
    }
    watch();
    sweep();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }

  return {
    name: "feature:chat-notices",
    isHiding: () => hiding,
    sweep
  };
});
