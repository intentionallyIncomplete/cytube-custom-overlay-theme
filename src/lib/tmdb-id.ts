/**
 * TMDB reference parsing — the pure half of `util:tmdb-id`.
 *
 * A reference is what the UI stores when a user pins an id: a TMDB id
 * (`/movie/{id}`, `/tv/{id}`), an IMDb id (`/find/{id}?external_source=imdb_id`),
 * or a TV episode. TMDB has no query-by-episode-id endpoint — the public
 * identifier of an episode is the pair (season, episode) under a series — so an
 * episode reference is a series id plus a `SxxExx` selector.
 *
 * Parsing lives here so it can be unit-tested without a DOM or a worker.
 */

export type TmdbMediaType = "movie" | "tv";
export type TmdbRefKind = "tmdb" | "imdb";

export interface TmdbEpisode {
  season: number;
  episode: number;
}

export interface TmdbRef {
  kind: TmdbRefKind;
  mediaType: TmdbMediaType;
  id: string;
  /** Present when the ref points at one episode of a series. */
  episode?: TmdbEpisode;
}

const TMDB_URL_RE = /themoviedb\.org\/(movie|tv)\/(\d+)/i;
const IMDB_URL_RE = /imdb\.com\/title\/(tt\d+)/i;
const PREFIX_RE = /^(movie|m|film|tv|t|series)\s*:\s*(.+)$/i;
const IMDB_ID_RE = /^tt\d{4,}$/i;
const TMDB_ID_RE = /^\d{1,9}$/;

/** `S07E01`, `s7e1`, `S07.E01`, `S07-E01`. */
const EPISODE_SXXEXX_RE = /\bS(\d{1,2})\s*[.\-_ ]?\s*E(\d{1,3})\b/i;
/** `7x01` — the other shape people paste. */
const EPISODE_NXNN_RE = /\b(\d{1,2})x(\d{1,3})\b/;

function isTvPrefix(prefix: string): boolean {
  return /^(tv|t|series)$/i.test(prefix);
}

/**
 * Read a `SxxExx` / `7x01` marker out of a title, or `null`. This is the only
 * thing that makes a custom title an episode rather than a film name.
 */
export function parseEpisodeMarker(text: unknown): TmdbEpisode | null {
  const raw = String(text ?? "");
  const sxxexx = raw.match(EPISODE_SXXEXX_RE);
  if (sxxexx) {
    return { season: Number(sxxexx[1]), episode: Number(sxxexx[2]) };
  }
  const nxnn = raw.match(EPISODE_NXNN_RE);
  if (nxnn) {
    return { season: Number(nxnn[1]), episode: Number(nxnn[2]) };
  }
  return null;
}

/** The same title with the episode marker and any separator around it removed. */
export function stripEpisodeMarker(text: unknown): string {
  return String(text ?? "")
    .replace(EPISODE_SXXEXX_RE, " ")
    .replace(EPISODE_NXNN_RE, " ")
    .replace(/[\s\-_.:,(]+$/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/** `S07E01` — the canonical selector for an episode ref. */
export function formatEpisodeMarker(episode: TmdbEpisode): string {
  return `S${String(episode.season).padStart(2, "0")}E${String(episode.episode).padStart(2, "0")}`;
}

/**
 * Normalise whatever a user pasted into a reference, or `null` when it is not
 * one. Accepts bare ids, `movie:`/`tv:` prefixed ids, IMDb ids, TMDB/IMDb page
 * URLs, and an optional trailing `S07E01` selector for a TV episode.
 */
export function parseTmdbRef(input: unknown): TmdbRef | null {
  const raw = String(input ?? "").trim();
  if (!raw) return null;

  const episode = parseEpisodeMarker(raw);
  const withoutEpisode = episode ? stripEpisodeMarker(raw) : raw;

  const fromTmdbUrl = withoutEpisode.match(TMDB_URL_RE);
  if (fromTmdbUrl) {
    const mediaType = (fromTmdbUrl[1] ?? "").toLowerCase() === "tv" ? "tv" : "movie";
    const id = fromTmdbUrl[2] ?? "";
    if (id) return withEpisode({ kind: "tmdb", mediaType, id }, episode);
  }

  const fromImdbUrl = withoutEpisode.match(IMDB_URL_RE);
  if (fromImdbUrl) {
    const id = (fromImdbUrl[1] ?? "").toLowerCase();
    if (id) return withEpisode({ kind: "imdb", mediaType: "movie", id }, episode);
  }

  let mediaType: TmdbMediaType = "movie";
  let token = withoutEpisode;

  const prefixed = withoutEpisode.match(PREFIX_RE);
  if (prefixed) {
    mediaType = isTvPrefix(prefixed[1] ?? "") ? "tv" : "movie";
    token = (prefixed[2] ?? "").trim();
  }

  if (IMDB_ID_RE.test(token)) {
    return withEpisode({ kind: "imdb", mediaType, id: token.toLowerCase() }, episode);
  }
  if (TMDB_ID_RE.test(token)) {
    return withEpisode({ kind: "tmdb", mediaType, id: token }, episode);
  }
  return null;
}

/**
 * An episode selector only means something for a series, so it forces the ref
 * to `tv` regardless of how the id was written.
 */
function withEpisode(ref: TmdbRef, episode: TmdbEpisode | null): TmdbRef {
  if (!episode) return ref;
  return { ...ref, mediaType: "tv", episode };
}

/** Canonical single-line form, e.g. `tv:1419 S07E01` or `tt0133093`. */
export function formatTmdbRef(ref: TmdbRef | null | undefined): string {
  if (!ref || !ref.id) return "";
  const base = ref.kind === "imdb" ? ref.id : ref.mediaType === "tv" ? `tv:${ref.id}` : ref.id;
  return ref.episode ? `${base} ${formatEpisodeMarker(ref.episode)}` : base;
}

/** Human label for chat replies and the input row, e.g. `tv 1419 S07E01`. */
export function describeTmdbRef(ref: TmdbRef | null | undefined): string {
  if (!ref || !ref.id) return "";
  const base = ref.kind === "imdb" ? `IMDb ${ref.id}` : `${ref.mediaType} ${ref.id}`;
  return ref.episode ? `${base} ${formatEpisodeMarker(ref.episode)}` : base;
}

/** API path (relative to the TMDB proxy) for a reference. */
export function tmdbRefPath(ref: TmdbRef): string {
  const id = encodeURIComponent(ref.id);
  if (ref.kind === "imdb") return `find/${id}`;
  if (ref.mediaType === "tv" && ref.episode) {
    return `tv/${id}/season/${ref.episode.season}/episode/${ref.episode.episode}`;
  }
  return `${ref.mediaType}/${id}`;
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
