/**
 * TMDB reference parsing — the pure half of `util:tmdb-id`.
 *
 * A reference is what the UI stores when a user pins an id: either a TMDB id
 * (`/movie/{id}`, `/tv/{id}`) or an IMDb id (`/find/{id}?external_source=imdb_id`).
 * Parsing lives here so it can be unit-tested without a DOM or a worker.
 */

export type TmdbMediaType = "movie" | "tv";
export type TmdbRefKind = "tmdb" | "imdb";

export interface TmdbRef {
  kind: TmdbRefKind;
  mediaType: TmdbMediaType;
  id: string;
}

const TMDB_URL_RE = /themoviedb\.org\/(movie|tv)\/(\d+)/i;
const IMDB_URL_RE = /imdb\.com\/title\/(tt\d+)/i;
const PREFIX_RE = /^(movie|m|film|tv|t|series)\s*:\s*(.+)$/i;
const IMDB_ID_RE = /^tt\d{4,}$/i;
const TMDB_ID_RE = /^\d{1,9}$/;

function isTvPrefix(prefix: string): boolean {
  return /^(tv|t|series)$/i.test(prefix);
}

/**
 * Normalise whatever a user pasted into a reference, or `null` when it is not
 * one. Accepts bare ids, `movie:`/`tv:` prefixed ids, IMDb ids, and TMDB/IMDb
 * page URLs — the shapes people actually copy.
 */
export function parseTmdbRef(input: unknown): TmdbRef | null {
  const raw = String(input ?? "").trim();
  if (!raw) return null;

  const fromTmdbUrl = raw.match(TMDB_URL_RE);
  if (fromTmdbUrl) {
    const mediaType = (fromTmdbUrl[1] ?? "").toLowerCase() === "tv" ? "tv" : "movie";
    const id = fromTmdbUrl[2] ?? "";
    if (id) return { kind: "tmdb", mediaType, id };
  }

  const fromImdbUrl = raw.match(IMDB_URL_RE);
  if (fromImdbUrl) {
    const id = (fromImdbUrl[1] ?? "").toLowerCase();
    if (id) return { kind: "imdb", mediaType: "movie", id };
  }

  let mediaType: TmdbMediaType = "movie";
  let token = raw;

  const prefixed = raw.match(PREFIX_RE);
  if (prefixed) {
    mediaType = isTvPrefix(prefixed[1] ?? "") ? "tv" : "movie";
    token = (prefixed[2] ?? "").trim();
  }

  if (IMDB_ID_RE.test(token)) {
    return { kind: "imdb", mediaType, id: token.toLowerCase() };
  }
  if (TMDB_ID_RE.test(token)) {
    return { kind: "tmdb", mediaType, id: token };
  }
  return null;
}

/** Canonical single-token form, e.g. `tv:1399` or `tt0133093`. */
export function formatTmdbRef(ref: TmdbRef | null | undefined): string {
  if (!ref || !ref.id) return "";
  if (ref.kind === "imdb") return ref.id;
  return ref.mediaType === "tv" ? `tv:${ref.id}` : ref.id;
}

/** Human label for chat replies and the input row, e.g. `movie 603`. */
export function describeTmdbRef(ref: TmdbRef | null | undefined): string {
  if (!ref || !ref.id) return "";
  if (ref.kind === "imdb") return `IMDb ${ref.id}`;
  return `${ref.mediaType} ${ref.id}`;
}

/** API path (relative to the TMDB proxy) for a reference. */
export function tmdbRefPath(ref: TmdbRef): string {
  if (ref.kind === "imdb") return `find/${encodeURIComponent(ref.id)}`;
  return `${ref.mediaType}/${encodeURIComponent(ref.id)}`;
}

/** Pick the media record out of a `/find` response, movie first. */
export function pickFindResult<T extends { id?: unknown }>(
  payload: { movie_results?: T[]; tv_results?: T[] } | null | undefined
): { media: T; mediaType: TmdbMediaType } | null {
  const movie = payload?.movie_results?.[0];
  if (movie) return { media: movie, mediaType: "movie" };
  const tv = payload?.tv_results?.[0];
  if (tv) return { media: tv, mediaType: "tv" };
  return null;
}
