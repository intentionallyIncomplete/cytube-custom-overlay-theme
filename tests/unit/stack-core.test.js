import { test, describe, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";

import { GROUPS, SKIP_SELECTORS, dispatchStackVisibility } from "../../src/lib/stack-core.ts";

/** Minimal document stub: dispatchStackVisibility only reads by id. */
function installDocStub(byId = {}) {
  const prev = globalThis.document;
  const listeners = [];
  globalThis.document = {
    getElementById: (id) => (id in byId ? (byId[id] ?? null) : null),
    querySelectorAll: () => byId.__items ?? [],
    dispatchEvent: (ev) => void listeners.push(ev)
  };
  return { restore: () => { globalThis.document = prev; }, listeners };
}

describe("stack-core registry", () => {
  test("holds the playlist group only (#269)", () => {
    assert.deepEqual(GROUPS.map((g) => g.id), ["playlist-group"]);
    assert.equal(GROUPS[0].priority, 1);
  });

  test("playlist selectors cover the queue containers", () => {
    assert.deepEqual(GROUPS[0].selectors, ["#playlistrow", "#playlistwrap", "#queuecontainer", "#queue"]);
  });

  test("keeps the page-level selectors out of group adoption", () => {
    assert.deepEqual(SKIP_SELECTORS, ["#main", "#mainpage", "#mainpane"]);
  });
});

describe("stack-core layout visibility", () => {
  let stub;

  afterEach(() => {
    stub?.restore();
    stub = null;
  });

  test("publishes the visible count and toggles the layout classes", () => {
    const stack = { classList: { toggled: [], toggle(cls, on) { this.toggled.push([cls, on]); } } };
    const leftpad = { classList: { toggled: [], toggle(cls, on) { this.toggled.push([cls, on]); } } };
    const grid = { classList: { toggled: [], toggle(cls, on) { this.toggled.push([cls, on]); } } };
    stub = installDocStub({
      "btfw-stack": stack,
      "btfw-leftpad": leftpad,
      "btfw-grid": grid,
      __items: [{ dataset: {} }, { dataset: { open: "false" } }]
    });

    dispatchStackVisibility();

    assert.deepEqual(stack.classList.toggled, [["btfw-stack--all-hidden", false]]);
    const detail = stub.listeners.at(-1).detail;
    assert.equal(detail.allHidden, false);
    assert.equal(detail.visibleCount, 1);
    assert.equal(detail.totalCount, 2);
  });

  test("reports every panel hidden as all-hidden", () => {
    const stack = { classList: { toggled: [], toggle(cls, on) { this.toggled.push([cls, on]); } } };
    stub = installDocStub({
      "btfw-stack": stack,
      __items: [{ dataset: { open: "false" } }]
    });

    dispatchStackVisibility();

    assert.deepEqual(stack.classList.toggled, [["btfw-stack--all-hidden", true]]);
    assert.equal(stub.listeners.at(-1).detail.allHidden, true);
  });
});
