import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createMotdPanel, type MotdPanelContext } from "../../src/modules/stack/stack-motd";

/**
 * Unit tests for the MOTD panel domain (#228 Phase 2, #234, #269).
 *
 * Covers the surface feature-chat-panels relies on: content detection, motd
 * host resolution, adoption into a host (mount), visibility sync, the setMotd
 * socket handler, onChange notifications, and applyMotdUpdate sanitization.
 * Browser globals are stubbed per-test in the repo's hand-rolled-fake style.
 */

// ---- fakes ---------------------------------------------------------------

function installStorageStub(): Map<string, string> {
  const map = new Map<string, string>();
  globalThis.localStorage = {
    getItem: (k: string) => (map.has(k) ? (map.get(k) ?? null) : null),
    setItem: (k: string, v: string) => void map.set(k, String(v)),
    removeItem: (k: string) => void map.delete(k)
  } as unknown as Storage;
  return map;
}

interface FakeEl {
  id: string;
  innerHTML: string;
  textContent: string;
  value: string;
  dataset: Record<string, string | undefined>;
  classTokens: Set<string>;
  attrs: Map<string, string>;
  style: { removeProperty(name: string): void };
  children: FakeEl[];
  parentElement: FakeEl | null;
  querySelector(sel: string): FakeEl | null;
  querySelectorAll(sel: string): FakeEl[];
  classList: {
    toggle(token: string, force?: boolean): void;
    remove(token: string): void;
    add(token: string): void;
    contains(token: string): boolean;
  };
  toggleAttribute(name: string, force?: boolean): void;
  setAttribute(name: string, value: string): void;
  getAttribute(name: string): string | null;
  removeAttribute(name: string): void;
  appendChild(child: FakeEl): void;
  insertBefore(child: FakeEl, ref: FakeEl | null): void;
  remove(): void;
}

function makeEl(id = ""): FakeEl {
  const el: FakeEl = {
    id,
    innerHTML: "",
    textContent: "",
    value: "",
    dataset: {},
    classTokens: new Set(),
    attrs: new Map(),
    style: { removeProperty: () => {} },
    children: [],
    parentElement: null,
    querySelector: () => null,
    querySelectorAll: () => [],
    classList: {
      toggle(token, force) {
        const on = force !== undefined ? force : !el.classTokens.has(token);
        if (on) el.classTokens.add(token);
        else el.classTokens.delete(token);
      },
      remove(token) {
        el.classTokens.delete(token);
      },
      add(token) {
        el.classTokens.add(token);
      },
      contains(token) {
        return el.classTokens.has(token);
      }
    },
    toggleAttribute(name, force) {
      const on = force !== undefined ? force : !el.attrs.has(name);
      if (on) el.attrs.set(name, "");
      else el.attrs.delete(name);
    },
    setAttribute(name, value) {
      el.attrs.set(name, value);
    },
    getAttribute(name) {
      return el.attrs.has(name) ? (el.attrs.get(name) ?? null) : null;
    },
    removeAttribute(name) {
      el.attrs.delete(name);
    },
    appendChild(child) {
      child.parentElement = el;
      el.children.push(child);
    },
    insertBefore(child, ref) {
      child.parentElement = el;
      if (ref === null) {
        el.children.push(child);
        return;
      }
      const idx = el.children.indexOf(ref);
      if (idx >= 0) el.children.splice(idx, 0, child);
      else el.children.push(child);
    },
    remove() {
      // detach from parent children array
      const p = el.parentElement;
      if (p) {
        const idx = p.children.indexOf(el);
        if (idx >= 0) p.children.splice(idx, 1);
        el.parentElement = null;
      }
    }
  };
  return el;
}

interface FakeDoc {
  getElementById(id: string): FakeEl | null;
  querySelector(sel: string): FakeEl | null;
  querySelectorAll(sel: string): FakeEl[];
  body: FakeEl;
}

function makeDoc(
  byId: Record<string, FakeEl | null> = {},
  queryMap: Record<string, FakeEl | null> = {},
  queryAllMap: Record<string, FakeEl[]> = {}
): FakeDoc {
  return {
    getElementById: (id) => (id in byId ? (byId[id] ?? null) : null),
    querySelector: (sel) => (sel in queryMap ? (queryMap[sel] ?? null) : null),
    querySelectorAll: (sel) => (sel in queryAllMap ? (queryAllMap[sel] ?? []) : []),
    body: makeEl("body")
  };
}

function defaultCtx(overrides: Partial<MotdPanelContext> = {}): MotdPanelContext {
  return { ...overrides };
}

// ---- env hooks -----------------------------------------------------------

let doc: FakeDoc;
let savedDocument: Document | undefined;
let savedWindow: (Window & { socket?: unknown }) | undefined;
let savedLocalStorage: Storage | undefined;

beforeEach(() => {
  savedDocument = globalThis.document;
  savedWindow = globalThis.window;
  savedLocalStorage = globalThis.localStorage;
  // Node has no document/window; the modules read them lazily.
  Object.defineProperty(globalThis, "document", { configurable: true, writable: true, value: undefined });
  Object.defineProperty(globalThis, "window", { configurable: true, writable: true, value: undefined });
});

afterEach(() => {
  Object.defineProperty(globalThis, "document", { configurable: true, writable: true, value: savedDocument });
  Object.defineProperty(globalThis, "window", { configurable: true, writable: true, value: savedWindow });
  if (savedLocalStorage === undefined) delete (globalThis as { localStorage?: Storage }).localStorage;
  else globalThis.localStorage = savedLocalStorage;
  vi.useRealTimers();
});

function setGlobalDoc(next: FakeDoc): void {
  doc = next;
  (globalThis as { document?: unknown }).document = next as unknown as Document;
}

function setGlobalWindow(next: unknown): void {
  (globalThis as { window?: unknown }).window = next as Window & { socket?: unknown };
}

// ---- tests ---------------------------------------------------------------

describe("motd panel: content detection", () => {
  it("detects empty MOTD html (whitespace, br, nbsp, bare img)", () => {
    const motd = createMotdPanel();
    expect(motd.isMotdHtmlEmpty("")).toBe(true);
    expect(motd.isMotdHtmlEmpty("   ")).toBe(true);
    expect(motd.isMotdHtmlEmpty("<br>")).toBe(true);
    expect(motd.isMotdHtmlEmpty("<p>&nbsp;</p>")).toBe(true);
    expect(motd.isMotdHtmlEmpty("<img src=x>")).toBe(true);
    expect(motd.isMotdHtmlEmpty("<p>Hello</p>")).toBe(false);
  });

  it("hasMotdContent resolves the motd host and reads its innerHTML", () => {
    const wrap = makeEl("motdwrap");
    const inner = makeEl("motd");
    inner.innerHTML = "<p>Hello</p>";
    wrap.querySelector = (sel: string) => (sel === ":scope > #motd" ? inner : null);
    setGlobalDoc(makeDoc({ motdwrap: wrap }));
    const motd = createMotdPanel();
    expect(motd.hasMotdContent()).toBe(true);
    inner.innerHTML = "";
    expect(motd.hasMotdContent()).toBe(false);
  });

  it("hasMotdContent returns false when no motd host exists", () => {
    setGlobalDoc(makeDoc());
    const motd = createMotdPanel();
    expect(motd.hasMotdContent()).toBe(false);
  });

  it("resolveMotdHost prefers a direct #motd child of motdwrap", () => {
    const wrap = makeEl("motdwrap");
    const direct = makeEl("motd");
    const bare = makeEl("motd");
    wrap.querySelector = (sel: string) => (sel === ":scope > #motd" ? direct : null);
    setGlobalDoc(makeDoc({ motdwrap: wrap, motd: bare }));
    const motd = createMotdPanel();
    expect(motd.resolveMotdHost()).toBe(direct);
  });
});

describe("motd panel: mount", () => {
  it("adopts #motdwrap into the given host once", () => {
    const wrap = makeEl("motdwrap");
    const inner = makeEl("motd");
    inner.innerHTML = "<p>Hello</p>";
    wrap.querySelector = (sel: string) => (sel === ":scope > #motd" ? inner : null);
    wrap.querySelectorAll = () => [];
    setGlobalDoc(makeDoc({ motdwrap: wrap }));
    const motd = createMotdPanel();
    const host = makeEl("host");

    expect(motd.mount(host as unknown as HTMLElement)).toBe(true);
    expect(host.children).toContain(wrap);
    expect(wrap.parentElement).toBe(host);

    // A second mount must not append a duplicate.
    motd.mount(host as unknown as HTMLElement);
    expect(host.children.filter((c) => c === wrap)).toHaveLength(1);
  });

  it("reports no content when the MOTD is empty", () => {
    const wrap = makeEl("motdwrap");
    const inner = makeEl("motd");
    inner.innerHTML = "";
    wrap.querySelector = (sel: string) => (sel === ":scope > #motd" ? inner : null);
    wrap.querySelectorAll = () => [];
    setGlobalDoc(makeDoc({ motdwrap: wrap }));
    const motd = createMotdPanel();
    const host = makeEl("host");
    expect(motd.mount(host as unknown as HTMLElement)).toBe(false);
  });
});

describe("motd panel: visibility sync", () => {
  it("hides motdwrap when empty and restores it with content", () => {
    installStorageStub();
    const motd = createMotdPanel();
    const wrap = makeEl("motdwrap");
    const inner = makeEl("motd");
    inner.innerHTML = "<p>Hello</p>";
    wrap.querySelector = (sel: string) => (sel === ":scope > #motd" ? inner : null);
    setGlobalDoc(makeDoc({ motdwrap: wrap }));

    motd.syncVisibility();
    expect(wrap.attrs.has("hidden")).toBe(false);
    expect(wrap.classTokens.has("btfw-motd-empty")).toBe(false);
    expect(wrap.getAttribute("aria-hidden")).toBe("false");

    inner.innerHTML = "";
    motd.syncVisibility();
    expect(wrap.getAttribute("aria-hidden")).toBe("true");
    expect(wrap.classTokens.has("btfw-motd-empty")).toBe(true);
  });

  it("no-ops without hidden state churn when content is missing", () => {
    installStorageStub();
    const motd = createMotdPanel();
    const wrap = makeEl("motdwrap");
    const inner = makeEl("motd");
    inner.innerHTML = "";
    wrap.querySelector = (sel: string) => (sel === ":scope > #motd" ? inner : null);
    setGlobalDoc(makeDoc({ motdwrap: wrap }));
    expect(motd.syncVisibility()).toBe(false);
  });
});

describe("motd panel: applyMotdUpdate", () => {
  it("sanitizes html into #motd and mirrors it into the editor textarea", () => {
    installStorageStub();
    const motd = createMotdPanel();
    const wrap = makeEl("motdwrap");
    const inner = makeEl("motd");
    wrap.querySelector = (sel: string) => (sel === ":scope > #motd" ? inner : null);
    wrap.querySelectorAll = () => [];
    const textarea = makeEl("cs-motdtext");
    setGlobalDoc(makeDoc({ motdwrap: wrap, "cs-motdtext": textarea }));

    motd.applyMotdUpdate("<p>Hello<script>window.__xss=1</script></p>");
    expect(inner.innerHTML).not.toContain("<script");
    expect(inner.innerHTML).toContain("Hello");
    expect(textarea.value).toBe("<p>Hello<script>window.__xss=1</script></p>");
    expect(wrap.dataset.btfwMotdNormalized).toBe("1");
  });

  it("notifies the shell after an update when onChange is wired", () => {
    installStorageStub();
    vi.useFakeTimers();
    const onChange = vi.fn();
    const motd = createMotdPanel({ onChange });
    const wrap = makeEl("motdwrap");
    const inner = makeEl("motd");
    wrap.querySelector = (sel: string) => (sel === ":scope > #motd" ? inner : null);
    wrap.querySelectorAll = () => [];
    setGlobalDoc(makeDoc({ motdwrap: wrap }));

    motd.applyMotdUpdate("<p>Hello</p>");
    vi.advanceTimersByTime(60);
    expect(onChange).toHaveBeenCalled();
  });
});

describe("motd panel: setMotd socket handler", () => {
  it("re-sanitizes the painted motd", () => {
    installStorageStub();
    const motd = createMotdPanel();
    const wrap = makeEl("motdwrap");
    const inner = makeEl("motd");
    inner.innerHTML = "<p>old</p>";
    wrap.querySelector = (sel: string) => (sel === ":scope > #motd" ? inner : null);
    wrap.querySelectorAll = () => [];
    setGlobalDoc(makeDoc({ motdwrap: wrap }));

    const handlers = new Map<string, (payload: unknown) => void>();
    const socket = {
      on: (event: string, handler: (payload: unknown) => void) => void handlers.set(event, handler)
    };
    setGlobalWindow({ socket });
    vi.useFakeTimers();

    motd.wireSocket();
    expect(handlers.has("setMotd")).toBe(true);

    handlers.get("setMotd")!("<p>Hi<img src=x onerror=alert(1)></p>");
    expect(inner.innerHTML).not.toContain("onerror");
    expect(inner.innerHTML).toContain("Hi");
  });

  it("wires the socket at most once", () => {
    installStorageStub();
    const motd = createMotdPanel();
    const wrap = makeEl("motdwrap");
    const inner = makeEl("motd");
    wrap.querySelector = (sel: string) => (sel === ":scope > #motd" ? inner : null);
    setGlobalDoc(makeDoc({ motdwrap: wrap }));

    let registrations = 0;
    setGlobalWindow({ socket: { on: () => void (registrations += 1) } });
    motd.wireSocket();
    motd.wireSocket();
    expect(registrations).toBe(1);
  });
});
