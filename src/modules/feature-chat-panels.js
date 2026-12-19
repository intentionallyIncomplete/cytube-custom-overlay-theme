import { createMotdPanel } from "./stack/stack-motd.js";
import { createPollPanel } from "./stack/stack-poll.js";
import { escapeHtml } from "../lib/escape-html.js";

/**
 * MOTD + Poll as chat-column panels (#269).
 *
 * Both features used to be stack cards below the video. They now live behind
 * buttons in the chat action row and open into one shared popover over the chat
 * column. The CyTube-owned nodes (#motdwrap, #pollwrap) are adopted once into
 * persistent hosts — never re-parented per open, which would duplicate the
 * socket-driven UI.
 */
BTFW.define("feature:chatPanels", ["feature:chat", "feature:notify"], async ({ init }) => {

  const PANEL_META = {
    poll: {
      title: "Poll",
      label: "Poll",
      icon: "fa fa-bar-chart",
      empty: "No poll running right now."
    },
    motd: {
      title: "Message of the day",
      label: "MOTD",
      icon: "fa fa-info-circle",
      empty: "No message of the day yet."
    }
  };

  const hostEls = {};
  const buttons = {};
  let shell = null;
  let openId = null;
  let lastFocus = null;
  let notifyApi = null;
  let hostsMounted = false;
  let announcedPoll = null;

  const motd = createMotdPanel({
    onChange: () => syncButtons()
  });

  let livePollCheck = null;

  /** A poll is actually live (not just the New Poll form being open). */
  function pollIsLive() {
    return !!document.querySelector("#pollwrap .well.active, #pollwrap .well.muted");
  }

  const poll = createPollPanel({
    onChange: (opts) => {
      syncButtons();
      if (opts && opts.forceOpen) {
        // newPoll socket, or the New Poll button revealing the form.
        if (pollIsLive()) announcePoll();
        else scheduleLivePollCheck();
      } else {
        announcedPoll = null;
      }
    }
  });

  // The poll well lands a beat after the socket event; if the first look saw
  // only the creation form, check once more before giving up.
  function scheduleLivePollCheck() {
    if (livePollCheck) clearTimeout(livePollCheck);
    livePollCheck = setTimeout(() => {
      livePollCheck = null;
      if (pollIsLive()) announcePoll();
    }, 700);
  }

  // ---- shell -------------------------------------------------------------

  function ensureShell() {
    if (shell && shell.root.isConnected) return shell;

    const chatWrap = document.getElementById("chatwrap") || document.body;

    const root = document.createElement("div");
    root.id = "btfw-chat-panels";
    root.className = "btfw-chat-panels";
    root.setAttribute("hidden", "");
    root.setAttribute("aria-hidden", "true");

    const backdrop = document.createElement("div");
    backdrop.className = "btfw-chat-panels__backdrop";
    backdrop.addEventListener("click", () => closePanel());

    const card = document.createElement("div");
    card.className = "btfw-chat-panels__card";
    card.setAttribute("role", "dialog");
    card.setAttribute("aria-modal", "false");
    card.setAttribute("aria-labelledby", "btfw-chat-panels-title");

    const head = document.createElement("div");
    head.className = "btfw-chat-panels__head";

    const title = document.createElement("span");
    title.className = "btfw-chat-panels__title";
    title.id = "btfw-chat-panels-title";

    const actions = document.createElement("span");
    actions.className = "btfw-chat-panels__actions";

    const close = document.createElement("button");
    close.type = "button";
    close.className = "btfw-chat-panels__close";
    close.setAttribute("aria-label", "Close panel");
    close.textContent = "\u00d7";
    close.addEventListener("click", () => closePanel());

    head.append(title, actions, close);

    const body = document.createElement("div");
    body.className = "btfw-chat-panels__body";

    card.append(head, body);
    root.append(backdrop, card);
    chatWrap.appendChild(root);

    Object.keys(PANEL_META).forEach((id) => {
      const host = document.createElement("div");
      host.className = "btfw-chat-panels__host";
      host.dataset.panel = id;
      host.setAttribute("hidden", "");
      body.appendChild(host);
      hostEls[id] = host;

      const empty = document.createElement("p");
      empty.className = "btfw-chat-panels__empty";
      empty.dataset.panelEmpty = id;
      empty.textContent = PANEL_META[id].empty;
      body.appendChild(empty);
    });

    shell = { root, card, title, actions, body, close };
    return shell;
  }

  function mountHosts() {
    if (hostsMounted || !shell) return;
    hostsMounted = true;
    motd.mount(hostEls.motd);
    poll.mount(hostEls.poll);
    poll.syncVisibility();
    syncButtons();
  }

  /** Whether a panel has content to show (drives the empty state + button). */
  function hasPanelContent(id) {
    if (id === "motd") return motd.hasMotdContent();
    if (id === "poll") {
      const wrap = document.getElementById("pollwrap");
      return !!wrap && !wrap.classList.contains("btfw-poll-idle");
    }
    return false;
  }

  /* Keep the panel clear of the chat button row so it is never covered
     (#269 follow-up): the panel stops just above #btfw-chat-bottombar. */
  function positionPanel() {
    if (!shell) return;
    const wrap = document.getElementById("chatwrap");
    const bar = document.getElementById("btfw-chat-bottombar")
      || document.getElementById("chatcontrols");
    if (!wrap || !bar) {
      shell.root.style.removeProperty("bottom");
      return;
    }
    const wr = wrap.getBoundingClientRect();
    const br = bar.getBoundingClientRect();
    if (!br.height) {
      shell.root.style.removeProperty("bottom");
      return;
    }
    const offset = Math.max(8, Math.round(wr.bottom - br.top + 8));
    shell.root.style.bottom = `${offset}px`;
  }

  function openPanel(id) {
    if (!PANEL_META[id]) return;
    const s = ensureShell();
    if (!s) return;
    mountHosts();
    positionPanel();

    openId = id;
    lastFocus = document.activeElement;

    s.title.textContent = PANEL_META[id].title;
    // Only the MOTD panel has a header action (the editor's Edit button).
    s.actions.toggleAttribute("hidden", id !== "motd");
    Object.keys(hostEls).forEach((key) => {
      const on = key === id;
      hostEls[key].toggleAttribute("hidden", !on);
      const empty = s.body.querySelector(`[data-panel-empty="${key}"]`);
      // Only the active panel may show an empty state.
      if (empty) empty.toggleAttribute("hidden", !on || hasPanelContent(key));
    });

    s.root.removeAttribute("hidden");
    s.root.removeAttribute("aria-hidden");
    s.close.focus({ preventScroll: true });
  }

  function closePanel() {
    if (!shell || openId === null) return;
    openId = null;
    shell.root.setAttribute("hidden", "");
    shell.root.setAttribute("aria-hidden", "true");
    if (lastFocus && typeof lastFocus.focus === "function" && lastFocus.isConnected) {
      lastFocus.focus({ preventScroll: true });
    }
    lastFocus = null;
  }

  function togglePanel(id) {
    if (openId === id) closePanel();
    else openPanel(id);
  }

  // ---- chat-row buttons ---------------------------------------------------

  function ensureBadge(btn) {
    let badge = btn.querySelector(".btfw-chatbtn__badge");
    if (!badge) {
      badge = document.createElement("span");
      badge.className = "btfw-chatbtn__badge";
      badge.setAttribute("aria-hidden", "true");
      badge.hidden = true;
      btn.appendChild(badge);
    }
    return badge;
  }

  function ensureButtons() {
    const actions = document.getElementById("btfw-chat-actions");
    if (!actions) return null;

    Object.keys(PANEL_META).forEach((id) => {
      let btn = document.getElementById(`btfw-btn-${id}`);
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.id = `btfw-btn-${id}`;
        btn.className = "button is-dark is-small btfw-chatbtn btfw-chatbtn--panel";
        btn.title = PANEL_META[id].title;
        btn.setAttribute("aria-label", PANEL_META[id].title);
        btn.setAttribute("aria-expanded", "false");
        btn.dataset.panel = id;

        const icon = document.createElement("i");
        icon.className = PANEL_META[id].icon;
        icon.setAttribute("aria-hidden", "true");
        btn.appendChild(icon);
        ensureBadge(btn);

        btn.addEventListener("click", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          togglePanel(id);
        });
        actions.appendChild(btn);
      }
      buttons[id] = btn;
    });

    syncButtons();
    return actions;
  }

  function syncButtons() {
    const pollBtn = buttons.poll;
    if (pollBtn) {
      const live = hasPanelContent("poll");
      const badge = ensureBadge(pollBtn);
      const count = live ? poll.liveVoteCount() : null;
      badge.hidden = !live;
      badge.textContent = live && count !== null && count > 0 ? String(count) : "";
      pollBtn.classList.toggle("is-live", live);
      pollBtn.setAttribute("aria-expanded", openId === "poll" ? "true" : "false");
    }

    const motdBtn = buttons.motd;
    if (motdBtn) {
      const has = motd.hasMotdContent();
      motdBtn.hidden = !has;
      if (!has && openId === "motd") closePanel();
      motdBtn.setAttribute("aria-expanded", openId === "motd" ? "true" : "false");
    }
  }

  function announcePoll() {
    const wrap = document.getElementById("pollwrap");
    const questionEl = wrap?.querySelector(".poll-notice, .poll-question, h3, h4");
    const question = (questionEl?.textContent || "").trim();

    // Same poll, same notice: do not stack duplicates while the panel stays closed.
    const key = question || "new-poll";
    if (announcedPoll === key) return;
    announcedPoll = key;

    // A poll being created (e.g. from the New Poll control inside the panel)
    // closes the panel so the chat and the notice are visible.
    if (openId === "poll") closePanel();

    if (!notifyApi) return;
    notifyApi.notify({
      title: "New poll",
      // `icon` is injected as HTML, so it must be a glyph — not a FA class,
      // which would render as literal text.
      html: escapeHtml(question || "A new poll has opened — open the Poll panel to vote."),
      icon: "📊",
      kind: "info",
      timeout: 10000,
      actions: [{ label: "Vote", onclick: () => openPanel("poll") }]
    });
  }

  // ---- wiring -------------------------------------------------------------

  window.addEventListener("resize", () => positionPanel());
  window.addEventListener("scroll", () => positionPanel(), true);

  function wireEscape() {
    if (document.documentElement.dataset.btfwChatPanelsWired) return;
    document.documentElement.dataset.btfwChatPanelsWired = "1";
    document.addEventListener("keydown", (ev) => {
      if (ev.key !== "Escape" || openId === null) return;
      ev.stopPropagation();
      closePanel();
    });
  }

  function boot() {
    ensureShell();
    ensureButtons();
    mountHosts();
    poll.wireObservers();
    poll.wireSocket();
    motd.wireObservers();
    motd.wireSocket();
    wireEscape();
  }

  document.addEventListener("btfw:chatPanels:open", (ev) => {
    const panel = ev?.detail?.panel;
    if (typeof panel === "string") openPanel(panel);
  });
  document.addEventListener("btfw:chat:barsReady", () => {
    boot();
  });
  document.addEventListener("btfw:layoutReady", () => {
    boot();
  });
  setTimeout(boot, 1500);

  try {
    notifyApi = await init("feature:notify");
  } catch (_) {
    notifyApi = null;
  }

  return {
    name: "feature:chatPanels",
    openPanel,
    closePanel,
    hasMotdContent: motd.hasMotdContent,
    resolveMotdHost: motd.resolveMotdHost,
    normalizeMotdStructure: motd.normalizeMotdStructure,
    applyMotdUpdate: motd.applyMotdUpdate
  };
});
