import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  createStackPlaylist,
  type StackPlaylistContext
} from "../../src/modules/stack/stack-playlist";

/**
 * Unit tests for the extracted playlist stack sub-domain (#228 Phase 2, #234).
 *
 * Covers the add-media UI guard clauses. The queue-preview surface that used
 * to live here went away with the panel-bar dock system (#269).
 */

// ---- fakes ---------------------------------------------------------------

interface FakeEl {
  id: string;
  tagName: string;
  className: string;
  innerHTML: string;
  textContent: string;
  value: string;
  type: string;
  disabled: boolean;
  dataset: Record<string, string | undefined>;
  classTokens: Set<string>;
  attrs: Map<string, string>;
  style: { removeProperty(name: string): void };
  children: FakeEl[];
  parentElement: FakeEl | null;
  isConnected: boolean;
  querySelector(sel: string): FakeEl | null;
  querySelectorAll(sel: string): FakeEl[];
  classList: {
    toggle(token: string, force?: boolean): void;
    remove(...tokens: string[]): void;
    add(...tokens: string[]): void;
    contains(token: string): boolean;
    [Symbol.iterator](): Iterator<string>;
  };
  setAttribute(name: string, value: string): void;
  getAttribute(name: string): string | null;
  removeAttribute(name: string): void;
  appendChild(child: FakeEl): void;
  prepend(child: FakeEl): void;
  append(...children: FakeEl[]): void;
  replaceChildren(...children: FakeEl[]): void;
  remove(): void;
  click(): void;
  blur(): void;
}

function makeEl(id = "", tagName = "div"): FakeEl {
  const el: FakeEl = {
    id,
    tagName,
    className: "",
    innerHTML: "",
    textContent: "",
    value: "",
    type: "",
    disabled: false,
    dataset: {},
    classTokens: new Set(),
    attrs: new Map(),
    style: { removeProperty: () => {} },
    children: [],
    parentElement: null,
    isConnected: true,
    querySelector: () => null,
    querySelectorAll: () => [],
    classList: {
      toggle(token, force) {
        const on = force !== undefined ? force : !el.classTokens.has(token);
        if (on) el.classTokens.add(token);
        else el.classTokens.delete(token);
      },
      remove(...tokens) {
        tokens.forEach((t) => el.classTokens.delete(t));
      },
      add(...tokens) {
        tokens.forEach((t) => el.classTokens.add(t));
      },
      contains(token) {
        return el.classTokens.has(token);
      },
      *[Symbol.iterator]() {
        yield* el.classTokens;
      }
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
    prepend(child) {
      child.parentElement = el;
      el.children.unshift(child);
    },
    append(...children) {
      children.forEach((c) => {
        c.parentElement = el;
        el.children.push(c);
      });
    },
    replaceChildren(...children) {
      el.children = [];
      children.forEach((c) => {
        c.parentElement = el;
        el.children.push(c);
      });
    },
    remove() {
      const parent = el.parentElement;
      if (!parent) return;
      const idx = parent.children.indexOf(el);
      if (idx >= 0) parent.children.splice(idx, 1);
      el.parentElement = null;
    },
    click() {},
    blur() {}
  };
  // className setter keeps the token set the source of truth, so module code
  // that assigns `el.className = "..."` stays observable through
  // classList.contains().
  Object.defineProperty(el, "className", {
    configurable: true,
    enumerable: true,
    get() {
      return Array.from(el.classTokens).join(" ");
    },
    set(value: string) {
      el.classTokens = new Set(String(value).split(/\s+/).filter(Boolean));
    }
  });
  return el;
}

interface FakeDoc {
  getElementById(id: string): FakeEl | null;
  querySelector(sel: string): FakeEl | null;
  querySelectorAll(sel: string): FakeEl[];
  createElement(tag: string): FakeEl;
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
    createElement: (tag) => makeEl("", tag),
    body: makeEl("body")
  };
}

const TPL = {
  addMediaPanelHtml: () => "<div class='btfw-addmedia-panel__inner'></div>",
  addMediaButtonHtml: () => "<span>Add media</span>",
  playlistSearchButtonHtml: () => "<i></i>"
};

function defaultCtx(overrides: Partial<StackPlaylistContext> = {}): StackPlaylistContext {
  return {
    tpl: TPL,
    ...overrides
  };
}

// ---- env hooks -----------------------------------------------------------

let savedDocument: Document | undefined;
let savedWindow: (Window & { socket?: unknown }) | undefined;
let savedLocalStorage: Storage | undefined;

beforeEach(() => {
  savedDocument = globalThis.document;
  savedWindow = globalThis.window;
  savedLocalStorage = globalThis.localStorage;
  Object.defineProperty(globalThis, "document", { configurable: true, writable: true, value: undefined });
  // Browsers always have window; module code reads window.jQuery/$. interactively,
  // so default to an empty object and override per-test with setGlobalWindow.
  Object.defineProperty(globalThis, "window", { configurable: true, writable: true, value: {} });
});

afterEach(() => {
  Object.defineProperty(globalThis, "document", { configurable: true, writable: true, value: savedDocument });
  Object.defineProperty(globalThis, "window", { configurable: true, writable: true, value: savedWindow });
  if (savedLocalStorage === undefined) delete (globalThis as { localStorage?: Storage }).localStorage;
  else globalThis.localStorage = savedLocalStorage;
  vi.useRealTimers();
});

function setGlobalDoc(next: FakeDoc): void {
  (globalThis as { document?: unknown }).document = next as unknown as Document;
}

// ---- tests ---------------------------------------------------------------

describe("stack-playlist domain: add-media UI guard clauses", () => {
  it("returns null when the required containers are missing", () => {
    const playlist = createStackPlaylist(defaultCtx());
    setGlobalDoc(makeDoc());
    const result = playlist.ensureAddMediaUI(
      null,
      null,
      null
    );
    expect(result).toBeNull();
  });

  it("removes a stale panel when no add-media sections exist", () => {
    const playlist = createStackPlaylist(defaultCtx());
    const panel = makeEl("btfw-addmedia-panel");
    const mainContainer = makeEl("main");
    const controlsBar = makeEl("btfw-plbar");
    const actionsCluster = makeEl("actions");
    const removed = vi.spyOn(panel, "remove").mockImplementation(() => {});
    setGlobalDoc(makeDoc({ "btfw-addmedia-panel": panel }));
    const result = playlist.ensureAddMediaUI(
      mainContainer as unknown as HTMLElement,
      controlsBar as unknown as HTMLElement,
      actionsCluster as unknown as HTMLElement
    );
    expect(result).toBeNull();
    expect(removed).toHaveBeenCalledOnce();
  });
});