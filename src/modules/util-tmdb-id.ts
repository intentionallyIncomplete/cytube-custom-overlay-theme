import {
  parseTmdbRef,
  formatTmdbRef,
  describeTmdbRef,
  type TmdbRef,
} from "../lib/tmdb-id.js";

/**
 * BTFW — util:tmdb-id
 *
 * Holds the user's pinned TMDB/IMDb reference for the media they are looking at.
 * One small interface: `set`, `get`, `clear`, `describe`. Everything else — the
 * input shapes, localStorage, the change event, dropping the ref when playback
 * moves on — hides behind it, so the add-media row, the `!set` command and the
 * movie-info header all agree on what "the current id" means.
 */

const STORAGE_KEY = "btfw:tmdb-id";
const CHANGE_EVENT = "btfw:tmdbIdChanged";

interface StoredRef {
  ref: TmdbRef;
  title: string;
  setAt: number;
}

interface SetResult {
  ok: boolean;
  ref?: TmdbRef;
  error?: string;
}

window.BTFW.define("util:tmdb-id", [], async () => {
  function read(): StoredRef | null {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Partial<StoredRef>;
      const ref = parseTmdbRef(parsed.ref ? formatTmdbRef(parsed.ref) : "");
      if (!ref) return null;
      return {
        ref,
        title: String(parsed.title || ""),
        setAt: Number(parsed.setAt) || 0,
      };
    } catch (_) {
      return null;
    }
  }

  function emit(stored: StoredRef | null): void {
    try {
      document.dispatchEvent(
        new CustomEvent(CHANGE_EVENT, { detail: stored })
      );
    } catch (_) {}
  }

  function write(stored: StoredRef | null): void {
    try {
      if (stored) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch (_) {}
    emit(stored);
  }

  /**
   * Store a ref from raw user input. Returns `{ ok: false, error }` rather than
   * throwing so callers can show the rejection inline.
   */
  function set(input: unknown, meta?: { title?: string }): SetResult {
    const ref = parseTmdbRef(input);
    if (!ref) {
      return {
        ok: false,
        error: "Not a TMDB or IMDb id (try 603, tv:1399 or tt0133093)",
      };
    }
    write({
      ref,
      title: String(meta?.title ?? "").trim(),
      setAt: Date.now(),
    });
    return { ok: true, ref };
  }

  function clear(): void {
    if (!read()) return;
    write(null);
  }

  function get(): StoredRef | null {
    return read();
  }

  function getRef(): TmdbRef | null {
    return read()?.ref ?? null;
  }

  function describe(): string {
    return describeTmdbRef(getRef());
  }

  /**
   * The ref is deliberately sticky. It is set for the video the user is about
   * to watch, so clearing it on `changeMedia` would drop it right before the
   * lookup that needs it. It only ever feeds the fallback branch, so a stale ref
   * is inert for any title the search can match — and the panel row plus `!set
   * clear` make it one click/one command away.
   */
  return {
    set,
    get,
    getRef,
    clear,
    describe,
    parse: parseTmdbRef,
    format: formatTmdbRef,
    CHANGE_EVENT,
  };
});
