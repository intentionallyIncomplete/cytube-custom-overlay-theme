import { describe, expect, it } from "vitest";

import {
  parseTmdbRef,
  formatTmdbRef,
  describeTmdbRef,
  tmdbRefPath,
  pickFindResult,
} from "../../src/lib/tmdb-id.js";

describe("parseTmdbRef — bare and prefixed ids", () => {
  it("treats a bare number as a movie TMDB id", () => {
    expect(parseTmdbRef("603")).toEqual({ kind: "tmdb", mediaType: "movie", id: "603" });
  });

  it("honours movie: and tv: prefixes", () => {
    expect(parseTmdbRef("tv:1399")).toEqual({ kind: "tmdb", mediaType: "tv", id: "1399" });
    expect(parseTmdbRef("movie:603")).toEqual({ kind: "tmdb", mediaType: "movie", id: "603" });
    expect(parseTmdbRef("t:1399")).toEqual({ kind: "tmdb", mediaType: "tv", id: "1399" });
    expect(parseTmdbRef("series:1399")).toEqual({ kind: "tmdb", mediaType: "tv", id: "1399" });
  });

  it("accepts whitespace around the prefix separator", () => {
    expect(parseTmdbRef("tv : 1399")).toEqual({ kind: "tmdb", mediaType: "tv", id: "1399" });
  });

  it("treats a tt id as an IMDb reference and lowercases it", () => {
    expect(parseTmdbRef("tt0133093")).toEqual({ kind: "imdb", mediaType: "movie", id: "tt0133093" });
    expect(parseTmdbRef("TT0133093")).toEqual({ kind: "imdb", mediaType: "movie", id: "tt0133093" });
  });
});

describe("parseTmdbRef — pasted URLs", () => {
  it("reads a TMDB movie URL", () => {
    expect(parseTmdbRef("https://www.themoviedb.org/movie/603-the-matrix")).toEqual({
      kind: "tmdb",
      mediaType: "movie",
      id: "603",
    });
  });

  it("reads a TMDB tv URL", () => {
    expect(parseTmdbRef("https://www.themoviedb.org/tv/1399-game-of-thrones/season/1")).toEqual({
      kind: "tmdb",
      mediaType: "tv",
      id: "1399",
    });
  });

  it("reads an IMDb title URL", () => {
    expect(parseTmdbRef("https://www.imdb.com/title/tt0133093/")).toEqual({
      kind: "imdb",
      mediaType: "movie",
      id: "tt0133093",
    });
  });
});

describe("parseTmdbRef — rejections", () => {
  it.each(["", "   ", null, undefined, "the matrix", "matrix 1999", "tt", "0x10", "603abc", "-5"])(
    "returns null for %p",
    (input) => {
      expect(parseTmdbRef(input)).toBeNull();
    }
  );
});

describe("formatTmdbRef / describeTmdbRef", () => {
  it("round-trips through parse", () => {
    for (const input of ["603", "tv:1399", "tt0133093"]) {
      const ref = parseTmdbRef(input);
      expect(ref).not.toBeNull();
      expect(formatTmdbRef(ref)).toBe(input);
    }
  });

  it("describes refs for the UI", () => {
    expect(describeTmdbRef(parseTmdbRef("603"))).toBe("movie 603");
    expect(describeTmdbRef(parseTmdbRef("tv:1399"))).toBe("tv 1399");
    expect(describeTmdbRef(parseTmdbRef("tt0133093"))).toBe("IMDb tt0133093");
    expect(describeTmdbRef(null)).toBe("");
  });
});

describe("tmdbRefPath", () => {
  it("routes TMDB ids by media type and IMDb ids through find", () => {
    expect(tmdbRefPath(parseTmdbRef("603")!)).toBe("movie/603");
    expect(tmdbRefPath(parseTmdbRef("tv:1399")!)).toBe("tv/1399");
    expect(tmdbRefPath(parseTmdbRef("tt0133093")!)).toBe("find/tt0133093");
  });
});

describe("pickFindResult", () => {
  it("prefers movie results over tv results", () => {
    const picked = pickFindResult({
      movie_results: [{ id: 603, title: "The Matrix" }],
      tv_results: [{ id: 1399 }],
    });
    expect(picked).toEqual({ media: { id: 603, title: "The Matrix" }, mediaType: "movie" });
  });

  it("falls back to tv results", () => {
    const picked = pickFindResult({ movie_results: [], tv_results: [{ id: 1399 }] });
    expect(picked).toEqual({ media: { id: 1399 }, mediaType: "tv" });
  });

  it("returns null when nothing matched", () => {
    expect(pickFindResult({})).toBeNull();
    expect(pickFindResult(null)).toBeNull();
  });
});
