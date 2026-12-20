import { describe, expect, it } from "vitest";

import {
  MAX_CHAT_MESSAGE,
  buildSearchParams,
  composeCastMessage,
  parseLookupArgs,
  rankSearchResults,
  withTmdbIdHint,
} from "../../src/lib/tmdb-lookup.js";

describe("parseLookupArgs — ids", () => {
  it("treats a bare number as a movie id", () => {
    expect(parseLookupArgs(["603"])).toEqual({ mediaType: "movie", id: "603" });
  });

  it("accepts the tv prefix as a separate word or inline", () => {
    expect(parseLookupArgs(["tv", "1399"])).toEqual({ mediaType: "tv", id: "1399" });
    expect(parseLookupArgs(["tv:1399"])).toEqual({ mediaType: "tv", id: "1399" });
  });

  it("accepts movie and film prefixes", () => {
    expect(parseLookupArgs(["movie:603"])).toEqual({ mediaType: "movie", id: "603" });
    expect(parseLookupArgs(["film", "603"])).toEqual({ mediaType: "movie", id: "603" });
  });

  it("returns null when there is nothing to look up", () => {
    expect(parseLookupArgs([])).toBeNull();
    expect(parseLookupArgs(["   "])).toBeNull();
    expect(parseLookupArgs(["tv"])).toBeNull();
    expect(parseLookupArgs(["tv:"])).toBeNull();
  });
});

describe("parseLookupArgs — text queries", () => {
  it("keeps words as a movie search query", () => {
    expect(parseLookupArgs(["the", "matrix"])).toEqual({
      mediaType: "movie",
      query: "the matrix",
    });
  });

  it("keeps a single word as a query, not an id", () => {
    expect(parseLookupArgs(["castle"])).toEqual({ mediaType: "movie", query: "castle" });
  });

  it("applies the tv prefix to the query", () => {
    expect(parseLookupArgs(["tv", "castle"])).toEqual({ mediaType: "tv", query: "castle" });
    expect(parseLookupArgs(["tv:the", "bear"])).toEqual({ mediaType: "tv", query: "the bear" });
  });

  it("collapses repeated whitespace", () => {
    expect(parseLookupArgs(["blade", " ", "runner", "2049"])).toEqual({
      mediaType: "movie",
      query: "blade runner 2049",
    });
  });

  it("only treats a multi-word query starting with a type word as that type", () => {
    // "show" alone with more words stays a movie query.
    expect(parseLookupArgs(["tv", "series", "9"])).toEqual({ mediaType: "tv", query: "series 9" });
  });
});

describe("buildSearchParams", () => {
  it("builds TMDB search params without an api key", () => {
    expect(buildSearchParams("  the matrix ")).toEqual({
      query: "the matrix",
      language: "en-US",
      include_adult: "false",
    });
  });
});

describe("rankSearchResults", () => {
  it("keeps TMDB order, drops dupes and non-numeric ids", () => {
    const payload = {
      results: [
        { id: 603, title: "The Matrix", release_date: "1999-03-31" },
        { id: "603", title: "The Matrix", release_date: "1999-03-31" },
        { id: 604, title: "The Matrix Reloaded", release_date: "2003-05-15" },
        { id: "bad", title: "Nope" },
      ],
    };
    expect(rankSearchResults(payload, "movie")).toEqual([
      { id: "603", mediaType: "movie", label: "The Matrix (1999)" },
      { id: "604", mediaType: "movie", label: "The Matrix Reloaded (2003)" },
    ]);
  });

  it("reads TV names and first air dates", () => {
    const payload = { results: [{ id: 1419, name: "Castle", first_air_date: "2009-03-09" }] };
    expect(rankSearchResults(payload, "tv")).toEqual([
      { id: "1419", mediaType: "tv", label: "Castle (2009)" },
    ]);
  });

  it("survives payloads without results", () => {
    expect(rankSearchResults({}, "movie")).toEqual([]);
    expect(rankSearchResults(null, "movie")).toEqual([]);
  });
});

describe("withTmdbIdHint", () => {
  it("appends the id so it can be pasted into Add media", () => {
    expect(withTmdbIdHint("[tmdbcard]The Matrix|1999|8.3|x|/p.jpg|//a.b[/tmdbcard]", "603")).toBe(
      "[tmdbcard]The Matrix|1999|8.3|x|/p.jpg|//a.b[/tmdbcard] TMDB id: 603"
    );
  });

  it("appends up to three alternate ids", () => {
    const out = withTmdbIdHint("Cast: A, B", "603", [
      { id: "604", mediaType: "movie", label: "Reloaded" },
      { id: "605", mediaType: "movie", label: "Revolutions" },
      { id: "603", mediaType: "movie", label: "dupe" },
    ]);
    expect(out).toBe("Cast: A, B TMDB id: 603 · more: 604, 605");
  });

  it("drops the runtime message it would push past the chat limit", () => {
    const long = "x".repeat(MAX_CHAT_MESSAGE - 10);
    expect(withTmdbIdHint(long, "603")).toBe(long);
  });

  it("keeps the id but drops alternates that would overflow", () => {
    const base = "x".repeat(MAX_CHAT_MESSAGE - 20);
    const out = withTmdbIdHint(base, "603", [{ id: "604", mediaType: "movie", label: "" }]);
    expect(out).toBe(`${base} TMDB id: 603`);
    expect(out.length).toBeLessThanOrEqual(MAX_CHAT_MESSAGE);
  });
});

describe("composeCastMessage", () => {
  const cast = [
    { name: "Ryan Gosling", character: "K" },
    { name: "Harrison Ford", character: "Rick Deckard" },
    { name: "Ana de Armas", character: "Joi" },
  ];

  it("formats name (character) pairs and appends the id", () => {
    expect(composeCastMessage(cast, "335984")).toBe(
      "col:#87ceeb:Cast: Ryan Gosling (K), Harrison Ford (Rick Deckard), Ana de Armas (Joi) TMDB id: 335984"
    );
  });

  it("skips members without a name", () => {
    expect(composeCastMessage([{ character: "x" }, { name: "A" }], "1")).toBe(
      "col:#87ceeb:Cast: A TMDB id: 1"
    );
  });

  it("drops trailing actors instead of dropping the id", () => {
    const long = Array.from({ length: 8 }, (_, i) => ({
      name: `Actor Number ${i} With A Long Name`,
      character: `A Very Long Character Name ${i}`,
    }));
    const out = composeCastMessage(long, "335984");
    expect(out.length).toBeLessThanOrEqual(MAX_CHAT_MESSAGE);
    expect(out.endsWith("TMDB id: 335984")).toBe(true);
    expect(out).toContain("Actor Number 0");
    expect(out).not.toContain("Actor Number 7");
  });

  it("reports an empty cast and still carries the id", () => {
    expect(composeCastMessage([], "1")).toBe(
      "col:#87ceeb:Cast: No cast information available. TMDB id: 1"
    );
  });
});
