/**
 * TMDB chat-command lookups — the pure half of `feature:chat-commands`.
 *
 * `!summary` and `!cast` accept either an explicit TMDB id (`603`, `tv:1399`
 * style via the leading `tv` arg) or a free-text title, which is resolved
 * through TMDB's `/search/{movie|tv}` endpoint. Everything that decides *what
 * the user meant* and *what gets posted back* lives here so it can be tested
 * without chat, a DOM, or the worker.
 */

export type LookupMediaType = "movie" | "tv";

export interface LookupRequest {
  mediaType: LookupMediaType;
  /** Present when the user gave an id — no search needed. */
  id?: string;
  /** Present when the user gave words — search first. */
  query?: string;
}

export interface LookupHit {
  id: string;
  mediaType: LookupMediaType;
  /** `The Matrix (1999)` — for disambiguating alternates. */
  label: string;
}

/** CyTube truncates chat at 300 chars; never build past it. */
export const MAX_CHAT_MESSAGE = 300;

const MEDIA_PREFIX_RE = /^(movie|film|tv|series|show)\s*:?$/i;
const TMDB_ID_RE = /^\d{1,9}$/;

function normalizeType(word: string): LookupMediaType | null {
  if (!MEDIA_PREFIX_RE.test(word)) return null;
  return /^(movie|film)$/i.test(word) ? "movie" : "tv";
}

/**
 * Parse the args after `!summary` / `!cast`.
 *
 * - `603`            → movie 603
 * - `tv 1399`        → tv 1399
 * - `tv:1399`        → tv 1399
 * - `the matrix`     → movie search for "the matrix"
 * - `tv castle`      → tv search for "castle"
 *
 * A bare number stays an id; anything else with words is a search query.
 */
export function parseLookupArgs(args: string[]): LookupRequest | null {
  const parts = (args || []).map((a) => String(a ?? "").trim()).filter(Boolean);
  if (!parts.length) return null;

  let mediaType: LookupMediaType = "movie";
  const first = parts[0] as string;
  const inline = first.match(/^(movie|film|tv|series|show)\s*:\s*(.*)$/i);
  if (inline) {
    const inlineQuery = (inline[2] || "").trim();
    if (!inlineQuery) return null;
    mediaType = normalizeType(inline[1] || "") || "movie";
    parts.splice(0, 1, inlineQuery);
  } else {
    const typed = normalizeType(first);
    // A type word on its own ("!summary tv") is incomplete, not a query.
    if (typed && parts.length === 1) return null;
    if (typed) {
      mediaType = typed;
      parts.shift();
    }
  }

  const rest = parts.filter(Boolean);
  if (!rest.length) return null;

  const only = rest[0] as string;
  if (rest.length === 1 && TMDB_ID_RE.test(only)) {
    return { mediaType, id: only };
  }
  return { mediaType, query: rest.join(" ").replace(/\s+/g, " ").trim() };
}

/** Search params for the worker's TMDB proxy. */
export function buildSearchParams(query: string): Record<string, string> {
  return {
    query: String(query || "").trim(),
    language: "en-US",
    include_adult: "false",
  };
}

/** TMDB search payload → ordered, de-duped hits. Order is TMDB relevance. */
export function rankSearchResults(
  payload: unknown,
  mediaType: LookupMediaType
): LookupHit[] {
  const results = (payload as { results?: unknown })?.results;
  if (!Array.isArray(results)) return [];

  const seen = new Set<string>();
  const hits: LookupHit[] = [];
  for (const raw of results) {
    const row = raw as Record<string, unknown>;
    const id = String(row?.id ?? "").trim();
    if (!TMDB_ID_RE.test(id) || seen.has(id)) continue;
    seen.add(id);
    const name = String(row?.title ?? row?.name ?? "").trim();
    const year = String(row?.release_date ?? row?.first_air_date ?? "").slice(0, 4);
    const label = [name, year ? `(${year})` : ""].filter(Boolean).join(" ");
    hits.push({ id, mediaType, label });
  }
  return hits;
}

/**
 * Append the TMDB id (and a few alternate ids) to a chat message, staying
 * inside the chat limit. The id is what users paste into Add media › TMDB id,
 * so it is never dropped when it fits.
 */
export function withTmdbIdHint(
  message: string,
  id: string,
  alternates: LookupHit[] = [],
  limit = MAX_CHAT_MESSAGE
): string {
  const base = String(message ?? "");
  const hint = ` TMDB id: ${id}`;
  if (!id || base.length + hint.length > limit) return base;

  let out = base + hint;
  const extraIds = alternates
    .map((hit) => hit.id)
    .filter((alt) => alt && alt !== String(id))
    .slice(0, 3);
  if (extraIds.length) {
    const more = ` · more: ${extraIds.join(", ")}`;
    if (out.length + more.length <= limit) out += more;
  }
  return out;
}

export interface CastMember {
  name?: string;
  character?: string;
}

const CAST_PREFIX = "col:#87ceeb:Cast: ";
const CAST_MAX_ACTORS = 8;

/**
 * Build the `!cast` chat line: top actors, truncated to as many as still fit
 * once the TMDB id hint is reserved. Cast lists run long, and losing the id to
 * the 300-char limit would defeat the point of matching by title.
 */
export function composeCastMessage(
  cast: CastMember[],
  id: string,
  alternates: LookupHit[] = [],
  limit = MAX_CHAT_MESSAGE
): string {
  const entries = (cast || [])
    .map((actor) => {
      const name = String(actor?.name ?? "").trim();
      const character = String(actor?.character ?? "").trim();
      return name ? (character ? `${name} (${character})` : name) : "";
    })
    .filter(Boolean);

  if (!entries.length) {
    return withTmdbIdHint(`${CAST_PREFIX}No cast information available.`, id, alternates, limit);
  }

  const hint = ` TMDB id: ${id}`;
  for (let count = Math.min(entries.length, CAST_MAX_ACTORS); count > 0; count -= 1) {
    const line = CAST_PREFIX + entries.slice(0, count).join(", ");
    if (line.length + hint.length <= limit) {
      return withTmdbIdHint(line, id, alternates, limit);
    }
  }
  return withTmdbIdHint(`${CAST_PREFIX}${entries[0]}`, id, [], limit);
}
