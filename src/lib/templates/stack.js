// No import from "../escape-html.js" here: that module is TypeScript (escape-html.ts) and
// tests/unit/templates.test.js loads this file via a plain Node ESM `import`, which (unlike
// esbuild's bundler-style resolution used for the production build) cannot resolve a `.js`
// specifier to a sibling `.ts` file. Escape the 5 HTML-sensitive characters inline instead
// (mirrors src/lib/escape-html.ts's escapeHtml()).
function escapeHtml(value) {
  if (value === null || value === undefined) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Tagged template literal that auto-escapes all interpolated values.
 * Local mirror of `src/lib/escape-html.ts`'s `safeHtml` — kept here because
 * this `.js` file cannot import from the sibling `.ts` module in the Node
 * test runner (see comment above `escapeHtml()`).
 */
function safeHtml(strings, ...values) {
  let result = "";
  for (let i = 0; i < strings.length; i += 1) {
    result += strings[i] ?? "";
    if (i < values.length) {
      result += escapeHtml(values[i]);
    }
  }
  return result;
}

export function addMediaPanelHtml() {
  return `
        <div class="btfw-addmedia-panel__inner">
          <header class="btfw-addmedia-panel__header">
            <nav class="btfw-addmedia-tabs" role="tablist"></nav>
            <button type="button" class="btfw-addmedia-close" aria-label="Close add media">
              <span aria-hidden="true">&times;</span>
            </button>
          </header>
          <div class="btfw-addmedia-panel__body">
            <div class="btfw-addmedia-views"></div>
            <div class="btfw-addmedia-idrow" data-btfw-tmdbid-row>
              <label class="btfw-addmedia-idrow__label" for="btfw-addmedia-tmdbid">TMDB id</label>
              <input
                id="btfw-addmedia-tmdbid"
                class="btfw-addmedia-idrow__input"
                type="text"
                autocomplete="off"
                spellcheck="false"
                placeholder="Optional — TMDB id 603, a show as tv:1399, or IMDb tt0133093"
                title="Optional. Paste a TMDB id (603), a TV show as tv:1399, or an IMDb id (tt0133093) for the current video. It is only used when the title lookup finds nothing. Find ids on themoviedb.org — the id is in the page URL."
                aria-describedby="btfw-addmedia-tmdbid-state btfw-addmedia-tmdbid-help"
              />
              <button type="button" class="btfw-addmedia-idrow__clear" hidden>Clear</button>
              <span
                class="btfw-addmedia-idrow__state"
                id="btfw-addmedia-tmdbid-state"
                aria-live="polite"
              ></span>
            </div>
            <p class="btfw-addmedia-help" id="btfw-addmedia-tmdbid-help">
              The TMDB id is optional and only used when the title search can’t find the video.
              Enter a TMDB id as <code>603</code>, a TV show as <code>tv:1399</code>, or an IMDb id as
              <code>tt0133093</code> — find any of them on themoviedb.org, where the id is the number
              in the page URL.
            </p>
            <p class="btfw-addmedia-help">Queue media by URL or browse your library without leaving the playlist.</p>
          </div>
        </div>
      `;
}

export function addMediaButtonHtml() {
  return `<span data-btfw-icon-slot="stack-add-media" aria-hidden="true"><i class="fa fa-plus"></i></span><span>Add media</span>`;
}

export function playlistSearchButtonHtml() {
  return `<i class="fa fa-search" aria-hidden="true"></i>`;
}
