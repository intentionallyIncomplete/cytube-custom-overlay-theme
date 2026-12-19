/**
 * MOTD panel domain (#269).
 *
 * Owns everything MOTD: structure normalization, content detection, socket
 * re-sanitization, and presentation into whatever host the shell gives it.
 * It no longer builds a stack group — the panel is hosted by
 * feature-chat-panels.js inside the chat-column popover, and the element is
 * moved into that host once (never re-parented per open).
 */

import { sanitizeHtml } from "../../lib/escape-html.js";

/** Shell callbacks the MOTD panel needs. */
export interface MotdPanelContext {
  /** Called when the MOTD text changes, so the shell can refresh its badge. */
  onChange?: () => void;
}

/** Refs survived from the stack era; the panel no longer needs them. */
export interface StackRefs {
  list: HTMLElement | null;
  footer: Element | null;
}

export interface MotdPanelDomain {
  isMotdHtmlEmpty(html?: string): boolean;
  hasMotdContent(doc?: Document): boolean;
  resolveMotdHost(doc?: Document): HTMLElement | null;
  normalizeMotdStructure(force?: boolean): { motdwrap: HTMLElement; motd: HTMLElement } | null;
  /** Normalizes the structure and adopts #motdwrap into `hostEl` once. */
  mount(hostEl: HTMLElement | null): boolean;
  /** Toggles the empty/hidden state; returns whether there is content. */
  syncVisibility(): boolean;
  wireObservers(): void;
  wireSocket(): void;
  applyMotdUpdate(html: string): void;
}

// Regex-based tag strip, deliberately not `probe.innerHTML = raw` + read `.textContent`.
// MOTD content is admin-authored HTML, and setting innerHTML on a live-document element
// still triggers resource-loading event handlers like `<img src=x onerror=...>` even when
// that element is never attached to the visible DOM — "detached" is not the same as "inert".
// This is a same-behavior, environment-independent replacement (previously branched on
// `typeof document`); the entity handling here mirrors tests/unit/motd-stack.test.js.
function isMotdHtmlEmpty(html = ""): boolean {
  const raw = String(html || "").trim();
  if (!raw) return true;
  const text = raw
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return !text;
}

function hasMotdContent(doc: Document = document): boolean {
  if (!doc || typeof doc.querySelector !== "function") return false;
  const motd = resolveMotdHost(doc);
  if (!motd) return false;
  return !isMotdHtmlEmpty(motd.innerHTML || "");
}

function resolveMotdHost(doc: Document = document): HTMLElement | null {
  if (!doc || typeof doc.getElementById !== "function") return null;
  const motdwrap = doc.getElementById("motdwrap");
  if (!motdwrap) return doc.getElementById("motd");
  const direct = motdwrap.querySelector<HTMLElement>(":scope > #motd");
  if (direct) return direct;
  return motdwrap.querySelector<HTMLElement>("#motd") || doc.getElementById("motd");
}

function normalizeMotdStructure(force = false): { motdwrap: HTMLElement; motd: HTMLElement } | null {
  const motdwrap = document.getElementById("motdwrap");
  if (!motdwrap) return null;
  if (!force && motdwrap.dataset.btfwMotdNormalized === "1") {
    const motd = motdwrap.querySelector<HTMLElement>(":scope > #motd");
    return motd ? { motdwrap, motd } : null;
  }

  const toggle = document.getElementById("togglemotd");
  if (toggle && toggle.closest("#motd")) {
    motdwrap.insertBefore(toggle, motdwrap.firstChild);
  }

  const extraParts: string[] = [];
  motdwrap.querySelectorAll(".btfw-motd-editrow").forEach((row) => {
    const text = (row.textContent || "").trim();
    if (text) extraParts.push(`<p>${text}</p>`);
    row.remove();
  });

  motdwrap.querySelectorAll(".col-lg-12, .col-md-12, .clear").forEach((el) => {
    if (el.contains(motdwrap) || el === motdwrap) return;
    if (el.querySelector("#motd") || el.classList.contains("btfw-motd-editrow")) {
      el.querySelectorAll<HTMLElement>("#motd").forEach((inner) => {
        if ((inner.innerHTML || "").trim()) extraParts.push(inner.innerHTML);
      });
    }
    el.remove();
  });

  let motd = motdwrap.querySelector<HTMLElement>(":scope > #motd");
  if (!motd) {
    motd = document.createElement("div");
    motd.id = "motd";
    motdwrap.appendChild(motd);
  }

  motdwrap.querySelectorAll<HTMLElement>("#motd").forEach((node) => {
    if (node === motd) return;
    if ((node.innerHTML || "").trim()) extraParts.push(node.innerHTML);
    node.remove();
  });

  motd.querySelectorAll("#togglemotd, .clear, .col-lg-12, .col-md-12, .btfw-motd-editrow").forEach((el) => {
    el.remove();
  });
  motd.querySelectorAll<HTMLElement>("#motd").forEach((inner) => {
    if ((inner.innerHTML || "").trim()) extraParts.push(inner.innerHTML);
    inner.remove();
  });

  document.querySelectorAll("#togglemotd").forEach((btn, index) => {
    if (index === 0) return;
    btn.remove();
  });

  if (extraParts.length) {
    const merged = extraParts.join("").trim();
    if (merged && isMotdHtmlEmpty(motd.innerHTML)) {
      motd.innerHTML = sanitizeHtml(merged);
    } else if (merged) {
      motd.innerHTML += sanitizeHtml(merged);
    }
  }

  motdwrap.dataset.btfwMotdNormalized = "1";
  return { motdwrap, motd };
}

export function createMotdPanel(ctx: MotdPanelContext = {}): MotdPanelDomain {
  let motdSyncTimer: ReturnType<typeof setTimeout> | null = null;
  let motdObserverWired = false;
  let motdSocketWired = false;

  function mount(hostEl: HTMLElement | null): boolean {
    normalizeMotdStructure();
    const motdwrap = document.getElementById("motdwrap");
    if (motdwrap && hostEl && motdwrap.parentElement !== hostEl) {
      hostEl.appendChild(motdwrap);
    }
    return syncVisibility();
  }

  function syncVisibility(): boolean {
    const motdwrap = document.getElementById("motdwrap");
    if (!motdwrap) return false;

    const hasContent = hasMotdContent();
    motdwrap.classList.toggle("btfw-motd-empty", !hasContent);
    motdwrap.toggleAttribute("hidden", !hasContent);
    motdwrap.setAttribute("aria-hidden", hasContent ? "false" : "true");

    if (hasContent) {
      motdwrap.style.removeProperty("display");
      const motd = resolveMotdHost();
      if (motd) motd.style.removeProperty("display");
    }
    return hasContent;
  }

  function scheduleSync(): void {
    if (ctx.onChange) {
      if (motdSyncTimer) clearTimeout(motdSyncTimer);
      motdSyncTimer = setTimeout(() => {
        motdSyncTimer = null;
        syncVisibility();
        ctx.onChange?.();
      }, 50);
    } else {
      syncVisibility();
    }
  }

  function wireObservers(): void {
    const motd = resolveMotdHost();
    if (!motd || motdObserverWired) return;
    motdObserverWired = true;
    const observer = new MutationObserver(() => scheduleSync());
    observer.observe(motd, { childList: true, subtree: true, characterData: true });
  }

  function wireSocket(): void {
    if (motdSocketWired || !window.socket || !window.socket.on) return;
    motdSocketWired = true;
    // CyTube's callbacks.js `setMotd` does `$("#motd").html(motd)` with the raw
    // server payload. Theme socket handlers typically register after CyTube's, so
    // by the time this runs live `#motd` already holds unsanitized HTML. Re-sanitize
    // the painted markup so viewers are not left with the raw XSS payload.
    window.socket.on("setMotd", (payload) => {
      const html =
        typeof payload === "string"
          ? payload
          : payload && typeof payload === "object" && typeof (payload as { motd?: unknown }).motd === "string"
            ? (payload as { motd: string }).motd
            : null;
      const motd = resolveMotdHost();
      if (motd) {
        const source = html !== null ? html : motd.innerHTML;
        const cleaned = sanitizeHtml(source);
        if (motd.innerHTML !== cleaned) motd.innerHTML = cleaned;
      }
      scheduleSync();
    });
  }

  function applyMotdUpdate(html: string): void {
    const motdwrap = document.getElementById("motdwrap");
    if (motdwrap) delete motdwrap.dataset.btfwMotdNormalized;
    const resolved = normalizeMotdStructure(true);
    const motd = resolved?.motd || resolveMotdHost();
    if (motd && typeof html === "string") {
      motd.innerHTML = sanitizeHtml(html);
    }
    const csMotd = document.getElementById("cs-motdtext") as HTMLTextAreaElement | null;
    if (csMotd && typeof html === "string") csMotd.value = html;
    scheduleSync();
  }

  return {
    isMotdHtmlEmpty,
    hasMotdContent,
    resolveMotdHost,
    normalizeMotdStructure,
    mount,
    syncVisibility,
    wireObservers,
    wireSocket,
    applyMotdUpdate
  };
}
