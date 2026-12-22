import { beforeAll, describe, expect, it } from "vitest";

interface ThemeRuntimeApi {
  TINT_PRESETS: Record<
    string,
    { name: string; colors: Record<string, string>; iconPack?: string }
  >;
  COLOR_KEYS: string[];
  OPTIONAL_COLOR_KEYS: string[];
  normalizeAppearanceConfig: (cfg: unknown) => {
    tint: string;
    colors: Record<string, string>;
    typography: { preset: string; customFamily: string };
  };
  applyRuntimeColors: (theme: unknown) => void;
  applyUserAppearance: (cfg: unknown, opts?: unknown) => unknown;
  revertToChannelAppearance: () => unknown;
}

let rt: ThemeRuntimeApi;
let factory: ((deps: unknown) => Promise<ThemeRuntimeApi>) | null = null;

beforeAll(async () => {
  (globalThis as Record<string, unknown>).BTFW = {
    define: (_name: string, _deps: unknown, fn: (deps: unknown) => Promise<ThemeRuntimeApi>) => {
      factory = fn;
    },
    init: async () => ({})
  };
  // @ts-expect-error - util-theme-runtime.js is a BTFW.define script, not an ES module
  await import("../../src/modules/util-theme-runtime.js");
  rt = await factory!({ init: async () => ({}) });
});

/* ---------- WCAG 2.x contrast ---------- */
function channel(v: number): number {
  const c = v / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}
function luminance(hex: string): number {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}
function contrast(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
const round2 = (n: number) => Math.round(n * 100) / 100;

/** Index TINT_PRESETS without the noUncheckedIndexedAccess noise. */
function preset(id: string) {
  const p = rt.TINT_PRESETS[id];
  if (!p) throw new Error(`missing preset ${id}`);
  return p;
}

/* ---------- The four new themes ---------- */
const NEW_THEMES = [
  {
    id: "amethystGrove",
    name: "Amethyst Grove",
    listed: ["#885FA8", "#6D349F", "#A5CB24", "#DAEA56", "#96B7C8", "#E5EAF3"],
    expected: {
      background: "#6d349f",
      surface: "#885fa8",
      panel: "#6d349f",
      text: "#f2f5f9", // derived from #e5eaf3
      chatText: "#adc7d4", // derived from #96b7c8
      accent: "#a5cb24",
      accent2: "#daea56",
      border: "#885fa8",
      onAccent: "#683197", // derived from #6d349f
    },
    derivedFrom: {
      "#f2f5f9": "#E5EAF3",
      "#adc7d4": "#96B7C8",
      "#683197": "#6D349F",
    },
    // #885FA8 on #6D349F is 1.61:1 — the palette's decorative panel separator,
    // kept exactly as specified (a 3:1 tint would need +18 L*, beyond rule 5).
    borderMinRatio: 0,
    accent2Fill: true, // #daea56 is the secondary accent: usable as text and as a hover fill
  },
  {
    id: "duskLantern",
    name: "Dusk Lantern",
    listed: ["#524480", "#344647", "#EFAB10", "#63777E", "#34294C", "#8F81E9"],
    expected: {
      background: "#34294c",
      surface: "#344647",
      panel: "#524480",
      text: "#bfb7f2", // derived from #8f81e9
      chatText: "#bfb7f2", // derived from #8f81e9
      accent: "#efab10",
      accent2: "#63777e",
      border: "#8f9da2", // derived from #63777e
      onAccent: "#34294c",
    },
    derivedFrom: {
      "#bfb7f2": "#8F81E9",
      "#8f9da2": "#63777E",
    },
    borderMinRatio: 3,
    accent2Fill: false, // #63777e is the muted trim token, never text or a fill
  },
  {
    id: "tidalMint",
    name: "Tidal Mint",
    listed: ["#05B084", "#F1EDEA", "#015A84", "#BADFCD"],
    expected: {
      background: "#015a84",
      surface: "#014d72", // derived from #015a84
      panel: "#014362", // derived from #015a84
      text: "#f1edea",
      chatText: "#badfcd",
      accent: "#05b084",
      border: "#21b992", // derived from #05b084
      onAccent: "#013751", // derived from #015a84
    },
    derivedFrom: {
      "#014d72": "#015A84",
      "#014362": "#015A84",
      "#21b992": "#05B084",
      "#013751": "#015A84",
    },
    borderMinRatio: 3,
    accent2Fill: false,
  },
  {
    id: "forestRose",
    name: "Forest Rose",
    listed: ["#126842", "#F48B9A", "#5CA484", "#CFB177", "#C9C3BD"],
    expected: {
      background: "#126842",
      surface: "#0f5838", // derived from #126842
      panel: "#0d492e", // derived from #126842
      text: "#d6d2cd", // derived from #c9c3bd
      chatText: "#e2d1ae", // derived from #cfb177
      accent: "#f48b9a",
      accent2: "#5ca484",
      border: "#80b89f", // derived from #5ca484
      onAccent: "#0d482e", // derived from #126842
    },
    derivedFrom: {
      "#0f5838": "#126842",
      "#0d492e": "#126842",
      "#d6d2cd": "#C9C3BD",
      "#e2d1ae": "#CFB177",
      "#80b89f": "#5CA484",
      "#0d482e": "#126842",
    },
    borderMinRatio: 3,
    accent2Fill: false, // #5ca484 is panel trim, never text or a fill
  },
];

describe("new colour themes — registration", () => {
  it("registers the four palettes in order, after the existing five", () => {
    expect(Object.keys(rt.TINT_PRESETS)).toEqual([
      "midnight",
      "aurora",
      "sunset",
      "ember",
      "continental",
      "amethystGrove",
      "duskLantern",
      "tidalMint",
      "forestRose",
    ]);
    for (const theme of NEW_THEMES) {
      expect(preset(theme.id).name).toBe(theme.name);
      expect(preset(theme.id).colors).toEqual(theme.expected);
    }
  });

  it("uses every listed hex of each palette, either directly or as a documented derived source", () => {
    for (const theme of NEW_THEMES) {
      const used = Object.values(theme.expected).map((v) => v.toUpperCase());
      const derivedSources = Object.keys(theme.derivedFrom).map((k) => theme.derivedFrom[k as keyof typeof theme.derivedFrom]);
      for (const hex of theme.listed) {
        expect(
          used.includes(hex) || derivedSources.includes(hex),
          `${theme.name}: ${hex} must be used or be the source of a derived value`
        ).toBe(true);
      }
    }
  });
});

describe("new colour themes — WCAG contrast", () => {
  for (const theme of NEW_THEMES) {
    const c = theme.expected;

    it(`${theme.name}: text and chat text pass AA (4.5:1) on every surface they sit on`, () => {
      for (const ground of ["background", "surface", "panel"] as const) {
        expect(contrast(c.text, c[ground]), `${theme.name} text on ${ground}`).toBeGreaterThanOrEqual(4.5);
      }
      // Chat bodies sit on the chat background and on panel-tinted chat overlays.
      // `surface` is not a chat-message background (its only chat use is the PM
      // input, which paints primary text).
      for (const ground of ["background", "panel"] as const) {
        expect(contrast(c.chatText, c[ground]), `${theme.name} chat on ${ground}`).toBeGreaterThanOrEqual(4.5);
      }
    });

    it(`${theme.name}: button label (onAccent) is legible on the accent fill`, () => {
      expect(c.onAccent, "onAccent is required for light accents").toBeTruthy();
      expect(contrast(c.onAccent, c.accent)).toBeGreaterThanOrEqual(4.5);
      if (c.accent2 && theme.accent2Fill) {
        expect(contrast(c.onAccent, c.accent2), "onAccent on accent2").toBeGreaterThanOrEqual(4.5);
      }
    });

    it(`${theme.name}: border meets the 3:1 UI threshold where the palette asks for it`, () => {
      const ratio = contrast(c.border, c.background);
      if (theme.borderMinRatio > 0) {
        expect(round2(ratio)).toBeGreaterThanOrEqual(theme.borderMinRatio);
        expect(contrast(c.border, c.panel)).toBeGreaterThanOrEqual(3);
        expect(contrast(c.border, c.surface)).toBeGreaterThanOrEqual(3);
      }
    });
  }

  it("treats accents below 4.5:1 on the background as trim-only (rule 4) and records them", () => {
    // Documented trim-only primary accents (rule 4): these keep their exact
    // palette hex and are never used as text on the background.
    const trimOnlyOnBackground: Record<string, number> = {
      amethystGrove: 4.23, // #a5cb24 on #6d349f
      duskLantern: 6.7, // #efab10 passes on background; trim-only on panel (4.21) — yellow on blue
      tidalMint: 2.7, // #05b084 on #015a84
      forestRose: 2.92, // #f48b9a on #126842
    };
    for (const theme of NEW_THEMES) {
      const c = theme.expected;
      const ratio = round2(contrast(c.accent, c.background));
      if (ratio < 4.5) {
        expect(trimOnlyOnBackground[theme.id], `${theme.name} accent as text needs documenting`).toBe(ratio);
      }
    }
  });

  it("uses a secondary accent (accent2) that passes 4.5:1 as text on the background", () => {
    for (const theme of NEW_THEMES) {
      const c = theme.expected;
      if (!c.accent2 || !theme.accent2Fill) continue;
      expect(contrast(c.accent2, c.background), `${theme.name} accent2 on background`).toBeGreaterThanOrEqual(4.5);
    }
  });
});

describe("existing themes are untouched", () => {
  it("keeps the five original palettes byte-for-byte and free of optional tokens", () => {
    expect(preset('midnight').colors).toEqual({
      background: "#0d0d0d",
      surface: "#090d15",
      panel: "#191b24",
      text: "#e8ecfb",
      chatText: "#d4defd",
      accent: "#191434",
    });
    expect(preset('aurora').colors).toEqual({
      background: "#02121c",
      surface: "#071b28",
      panel: "#10273b",
      text: "#e9fbff",
      chatText: "#d0ebff",
      accent: "#4dd0f6",
    });
    expect(preset('sunset').colors).toEqual({
      background: "#13030c",
      surface: "#1b0813",
      panel: "#26101d",
      text: "#ffe7f1",
      chatText: "#ffcade",
      accent: "#ff6b9d",
    });
    expect(preset('ember').colors).toEqual({
      background: "#110802",
      surface: "#190d05",
      panel: "#24140a",
      text: "#fbe3c9",
      chatText: "#f6cea3",
      accent: "#ff914d",
    });
    expect(preset('continental').colors).toEqual({
      background: "#0a1628",
      surface: "#0f1f3d",
      panel: "#2a1520",
      text: "#f5f0e6",
      chatText: "#e8dcc8",
      accent: "#ffcc00",
    });
    for (const id of ["midnight", "aurora", "sunset", "ember", "continental"]) {
      const keys = Object.keys(preset(id).colors);
      expect(keys).toEqual(["background", "surface", "panel", "text", "chatText", "accent"]);
    }
  });

  it("normalizes a legacy preset without any optional tokens", () => {
    const normalized = rt.normalizeAppearanceConfig({ tint: "aurora" });
    expect(normalized.colors).toEqual(preset('aurora').colors);
    expect("border" in normalized.colors).toBe(false);
    expect("accent2" in normalized.colors).toBe(false);
    expect("onAccent" in normalized.colors).toBe(false);
  });
});

describe("optional tokens through normalizeAppearanceConfig", () => {
  it("keeps a new theme's optional tokens", () => {
    const normalized = rt.normalizeAppearanceConfig({ tint: "tidalMint" });
    expect(normalized.colors).toMatchObject({
      border: "#21b992",
      onAccent: "#013751",
    });
  });

  it("drops a previous theme's optional tokens when switching to a legacy preset", () => {
    const normalized = rt.normalizeAppearanceConfig({
      tint: "midnight",
      colors: { border: "#21b992", onAccent: "#013751", accent2: "#daea56" },
    });
    expect(normalized.colors).toEqual(preset('midnight').colors);
  });

  it("lets a custom mix carry optional tokens and rejects invalid hexes", () => {
    const normalized = rt.normalizeAppearanceConfig({
      tint: "custom",
      colors: {
        background: "#101010",
        surface: "#151515",
        panel: "#1a1a1a",
        text: "#f5f5f5",
        chatText: "#e0e0e0",
        accent: "#00aaff",
        border: "#334455",
        onAccent: "not-a-hex",
      },
    });
    expect(normalized.colors.border).toBe("#334455");
    expect("onAccent" in normalized.colors).toBe(false);
  });
});

describe("CSS variables emitted by applyRuntimeColors", () => {
  function fakeRoot() {
    const vars = new Map<string, string>();
    const attrs = new Map<string, string>();
    return {
      vars,
      attrs,
      root: {
        style: {
          setProperty: (k: string, v: string) => vars.set(k, v),
          removeProperty: (k: string) => vars.delete(k),
        },
        setAttribute: (k: string, v: string) => attrs.set(k, v),
      },
    };
  }

  it("sets the optional vars for a new theme and clears them for a legacy one", () => {
    const original = (globalThis as Record<string, unknown>).document;
    const fake = fakeRoot();
    (globalThis as Record<string, unknown>).document = {
      documentElement: fake.root,
      dispatchEvent: () => true,
    };
    try {
      rt.applyRuntimeColors(rt.normalizeAppearanceConfig({ tint: "tidalMint" }));
      expect(fake.vars.get("--btfw-theme-bg")).toBe("#015a84");
      expect(fake.vars.get("--btfw-theme-surface")).toBe("#014d72");
      expect(fake.vars.get("--btfw-theme-panel")).toBe("#014362");
      expect(fake.vars.get("--btfw-theme-border")).toBe("#21b992");
      expect(fake.vars.get("--btfw-theme-on-accent")).toBe("#013751");
      expect(fake.vars.has("--btfw-theme-accent-2")).toBe(false);

      rt.applyRuntimeColors(rt.normalizeAppearanceConfig({ tint: "midnight" }));
      expect(fake.vars.get("--btfw-theme-bg")).toBe("#0d0d0d");
      expect(fake.vars.has("--btfw-theme-border")).toBe(false);
      expect(fake.vars.has("--btfw-theme-on-accent")).toBe(false);
    } finally {
      (globalThis as Record<string, unknown>).document = original;
    }
  });
});
