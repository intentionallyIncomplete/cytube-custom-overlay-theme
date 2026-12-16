import { describe, expect, it } from "vitest";

import {
  parseTmdbRef,
  formatTmdbRef,
  describeTmdbRef,
  tmdbRefPath,
  pickFindResult,
  parseEpisodeMarker,
  stripEpisodeMarker,
  formatEpisodeMarker,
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

describe("episode markers", () => {
  it("reads SxxExx in its common spellings", () => {
    for (const input of ["Castle S07E01", "castle s7e1", "Castle S07.E01", "Castle S07-E01", "Castle S07 E01"]) {
      expect(parseEpisodeMarker(input)).toEqual({ season: 7, episode: 1 });
    }
  });

  it("reads the NxNN shape", () => {
    expect(parseEpisodeMarker("Castle 7x01")).toEqual({ season: 7, episode: 1 });
  });

  it("does not invent an episode for a plain title", () => {
    expect(parseEpisodeMarker("The Matrix (1999)")).toBeNull();
    expect(parseEpisodeMarker("Se7en")).toBeNull();
    expect(parseEpisodeMarker("")).toBeNull();
  });

  it("strips the marker and the separators around it", () => {
    expect(stripEpisodeMarker("Castle S07E01")).toBe("Castle");
    expect(stripEpisodeMarker("Castle - S07E01")).toBe("Castle");
    expect(stripEpisodeMarker("Castle 7x01")).toBe("Castle");
    expect(stripEpisodeMarker("The Matrix (1999)")).toBe("The Matrix (1999)");
  });

  it("formats with zero padding", () => {
    expect(formatEpisodeMarker({ season: 7, episode: 1 })).toBe("S07E01");
    expect(formatEpisodeMarker({ season: 12, episode: 130 })).toBe("S12E130");
  });
});

describe("parseTmdbRef — episode refs", () => {
  it("attaches an SxxExx selector to a series id and forces tv", () => {
    expect(parseTmdbRef("tv:1419 S07E01")).toEqual({
      kind: "tmdb",
      mediaType: "tv",
      id: "1419",
      episode: { season: 7, episode: 1 },
    });
  });

  it("treats a bare id with an episode as a series", () => {
    expect(parseTmdbRef("1419 s7e1")).toEqual({
      kind: "tmdb",
      mediaType: "tv",
      id: "1419",
      episode: { season: 7, episode: 1 },
    });
  });

  it("attaches the selector to an IMDb ref", () => {
    expect(parseTmdbRef("tt0903747 S05E14")).toEqual({
      kind: "imdb",
      mediaType: "tv",
      id: "tt0903747",
      episode: { season: 5, episode: 14 },
    });
  });

  it("keeps plain series refs free of an episode", () => {
    expect(parseTmdbRef("tv:1399")?.episode).toBeUndefined();
  });

  it("round-trips episode refs through format", () => {
    const ref = parseTmdbRef("tv:1419 s7e1");
    expect(formatTmdbRef(ref)).toBe("tv:1419 S07E01");
    expect(describeTmdbRef(ref)).toBe("tv 1419 S07E01");
  });
});

describe("tmdbRefPath — episodes", () => {
  it("builds the season/episode path for a series ref", () => {
    expect(tmdbRefPath(parseTmdbRef("tv:1419 S07E01")!)).toBe("tv/1419/season/7/episode/1");
  });

  it("still routes series-only and movie refs unchanged", () => {
    expect(tmdbRefPath(parseTmdbRef("tv:1419")!)).toBe("tv/1419");
    expect(tmdbRefPath(parseTmdbRef("603")!)).toBe("movie/603");
  });
});
