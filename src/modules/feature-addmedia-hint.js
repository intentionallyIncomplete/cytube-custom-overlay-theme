// BTFW — feature:addmedia-hint
//
// CyTube's Custom media panel is the one add-media path with no upstream
// metadata: the title you type there is the only thing the movie header can
// look up. Hosted sources (YouTube, Drive, library entries) carry their own
// title, so the hint lives inside #customembed and nowhere else.
//
// The formats it documents are the ones the lookup understands: `Title (Year)`
// for films, `Show SxxExx` for episodes, and the pinned-id forms that skip the
// title search entirely.

BTFW.define("feature:addmedia-hint", [], async () => {
  const HINT_ID = "btfw-custommedia-hint";

  function chip(text) {
    const code = document.createElement("code");
    code.textContent = text;
    return code;
  }

  function buildHint() {
    const hint = document.createElement("p");
    hint.id = HINT_ID;
    hint.className = "btfw-custommedia-hint";

    const movies = document.createElement("span");
    movies.className = "btfw-custommedia-hint__row";
    const moviesLabel = document.createElement("strong");
    moviesLabel.textContent = "Movies";
    movies.append(moviesLabel, chip("The Matrix (1999)"));

    const tv = document.createElement("span");
    tv.className = "btfw-custommedia-hint__row";
    const tvLabel = document.createElement("strong");
    tvLabel.textContent = "TV episodes";
    tv.append(tvLabel, chip("Castle S07E01"));

    const pin = document.createElement("span");
    pin.className = "btfw-custommedia-hint__row";
    const pinLabel = document.createElement("strong");
    pinLabel.textContent = "or pin an id";
    pin.append(
      pinLabel,
      chip("603"),
      chip("tv:1419"),
      chip("tv:1419 S07E01"),
      chip("tt0133093")
    );

    hint.append(movies, tv, pin);
    return hint;
  }

  function inject() {
    const panel = document.getElementById("customembed");
    if (!panel) return false;
    if (document.getElementById(HINT_ID)) return true;
    const titleInput = panel.querySelector("#customembed-title");
    if (!titleInput) return false;
    const anchor = titleInput.closest(".input-group") || titleInput.parentElement;
    if (!anchor || !anchor.parentElement) return false;
    anchor.insertAdjacentElement("afterend", buildHint());
    return true;
  }

  function boot() {
    if (inject()) return;
    let attempts = 0;
    const timer = window.setInterval(() => {
      attempts += 1;
      if (inject() || attempts > 60) window.clearInterval(timer);
    }, 500);
  }

  document.addEventListener("btfw:layoutReady", () => setTimeout(boot, 0));
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  return { name: "feature:addmedia-hint" };
});
