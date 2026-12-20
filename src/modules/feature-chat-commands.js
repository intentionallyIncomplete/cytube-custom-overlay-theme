import {
  buildSearchParams,
  composeCastMessage,
  parseLookupArgs,
  rankSearchResults,
  withTmdbIdHint,
} from "../lib/tmdb-lookup.js";

BTFW.define("feature:chat-commands", ["util:tmdb-proxy", "util:tmdb-card", "util:tmdb-id", "util:chatAutoscroll"], async ({ init }) => {
  const $  = (s,r=document)=>r.querySelector(s);
  const $$ = (s,r=document)=>Array.from(r.querySelectorAll(s));
  const motion = await BTFW.init("util:motion");
  const tmdb = await init("util:tmdb-proxy");
  const tmdbCard = await init("util:tmdb-card");
  const tmdbId = await init("util:tmdb-id");
  const chatAutoscroll = await init("util:chatAutoscroll");
  const now = ()=>Date.now();

  function sendChat(msg){
    try { if (window.socket?.emit) { socket.emit("chatMsg", { msg }); return true; } } catch(_) {}
    return false;
  }
  function sysLocal(text){
    const buf = $("#messagebuffer"); if (!buf) return;
    const d = document.createElement("div");
    d.className = "server-msg btfw-cmd";
    d.textContent = text;
    buf.appendChild(d);
    if (chatAutoscroll.shouldAutoScroll()) {
      buf.scrollTop = buf.scrollHeight;
    }
  }
  function getUser(){ try { return (window.CLIENT && CLIENT.name) ? CLIENT.name : ""; } catch(_) { return ""; } }
  function getRank(){ try { return (window.CLIENT && (CLIENT.rank|0)) || 0; } catch(_) { return 0; } }
  function hasRank(min){ return getRank() >= min; }
  function clamp(n,a,b){ return Math.min(b, Math.max(a, n)); }
  function norm(s){ return String(s||"").toLowerCase().replace(/['".,;:!?()[\]{}]/g,"").replace(/\s+/g," ").trim(); }
  function formatPlaybackTime(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    if (h > 0) {
      return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
    }
    return `${m}:${String(sec).padStart(2, "0")}`;
  }

/**
 * Resolve a parsed lookup to a concrete TMDB id. An explicit id short-circuits;
 * a text query goes through /search/{movie|tv} and takes TMDB's top hit, keeping
 * the runner-ups so the reply can offer their ids.
 * Returns null when the search matched nothing.
 */
async function resolveLookup(ref){
  if (ref.id) return { mediaType: ref.mediaType, id: ref.id, others: [] };
  if (!tmdb.isAvailable()) throw new Error(tmdb.MISSING_PROXY_MSG);
  const payload = await tmdb.tmdbFetch(`search/${ref.mediaType}`, buildSearchParams(ref.query));
  const hits = rankSearchResults(payload, ref.mediaType);
  if (!hits.length) return null;
  return { mediaType: ref.mediaType, id: hits[0].id, others: hits.slice(1) };
}

function noMatchMessage(ref){
  const kind = ref.mediaType === "tv" ? "TV show" : "movie";
  return `No ${kind} found for “${ref.query}”. Try the TMDB id instead.`;
}

async function fetchTMDBSummary(ref){
  if (!tmdbCard.isAvailable()) return tmdbCard.MISSING_PROXY_MSG;
  try {
    const hit = await resolveLookup(ref);
    if (!hit) return noMatchMessage(ref);
    const media = await tmdbCard.fetchMedia(hit.mediaType, hit.id);
    return withTmdbIdHint(tmdbCard.formatCardTag(media), hit.id, hit.others);
  } catch(e){
    console.error('[summary] TMDB error', e);
    return `TMDB error: ${e.message||e}`;
  }
}
async function fetchTMDBCast(ref){
  if (!tmdb.isAvailable()) return tmdb.MISSING_PROXY_MSG;

  try {
    const hit = await resolveLookup(ref);
    if (!hit) return noMatchMessage(ref);

    const creditsData = await tmdb.tmdbFetch(`${hit.mediaType}/${hit.id}/credits`, {});

    const cast = creditsData.cast || [];
    return composeCastMessage(cast, hit.id, hit.others);
  } catch(e){
    console.error('[cast] TMDB error', e);
    return `TMDB error: ${e.message||e}`;
  }
}
  function getChannelEmotes(){
    try {
      if (window.CHANNEL?.emotes) {
        const em = CHANNEL.emotes;
        if (Array.isArray(em)) return em.map(x => x.name || x);
        if (typeof em === 'object') return Object.keys(em);
      }
    } catch(_) {}
    const els = $$("#emotelist img, #emotelist .emote");
    if (els.length) return els.map(el => el.getAttribute('title') || el.getAttribute('alt') || el.dataset?.name).filter(Boolean);
    return [];
  }

  function emitVoteSkip(){ try { socket.emit("voteskip"); } catch(_) {} }
  function emitQueueAdd(url){
    try {
      if (typeof window.parseMediaLink === "function") {
        const parsed = parseMediaLink(url);
        if (!parsed) return "Couldn’t parse media link.";
        socket.emit("queue", { id: parsed.id, type: parsed.type, pos: "end", ttl: parsed.title || url });
        return null;
      }
      socket.emit("queue", { id: url, type: "url", pos: "end", ttl: url });
      return null;
    } catch(e){ return "Queue add failed."; }
  }
  const REG = new Map();
  function addCommand(name, handler, {desc="", usage="", cooldownMs=800, aliases=[]}={}){
    REG.set(name, {name, handler, desc, usage, cooldownMs, last:0, aliases});
    aliases.forEach(a => REG.set(a, REG.get(name)));
  }
  function listPrimary(){ return Array.from(new Set(Array.from(REG.values()).map(c=>c.name))).sort(); }
  function parseCommand(text){
    if (!text || text.length<2) return null;
    if (text[0] !== "!") return null;
    const parts = text.slice(1).trim().split(/\s+/);
    const name = (parts.shift()||"").toLowerCase();
    return { name, args: parts, raw: text };
  }

  addCommand("help", ()=> `Commands: ${listPrimary().map(n=>"!"+n).join(", ")}  —  Click the “?” button below chat for details.`, { desc:"List commands", usage:"!help" });

  addCommand("summary", async (ctx)=>{
  const ref = parseLookupArgs(ctx.args);
  if (!ref) return "Usage: !summary [tv] <title | tmdb id>";
  const out = await fetchTMDBSummary(ref);
  if (out) sendChat(out);
  return "";
}, { desc:"Summary by title or TMDB id", usage:"!summary [tv] <title | tmdb id>" });
addCommand("cast", async (ctx)=>{
  const ref = parseLookupArgs(ctx.args);
  if (!ref) return "Usage: !cast [tv] <title | tmdb id>";
  const out = await fetchTMDBCast(ref);
  if (out) sendChat(out);
  return "";
}, { desc:"Cast by title or TMDB id", usage:"!cast [tv] <title | tmdb id>" });

 function currentVideoTitle(){
   try { return (document.querySelector("#currenttitle")?.textContent || "").trim(); } catch(_) { return ""; }
 }

 // Pin the TMDB/IMDb id for the video on screen. The movie-info header uses it
 // only when its title search finds nothing, so it never overrides a good match.
 addCommand("set", (ctx)=>{
   const args = ctx.args.join(" ").trim();
   if (!args) {
     const current = tmdbId.describe();
     sysLocal(current
       ? `TMDB id: ${current} (used when the title lookup finds nothing)`
       : "No TMDB id set. Usage: !set <tmdb id | tv:<id> | tt…>");
     return "";
   }
   if (/^(clear|none|off|unset)$/i.test(args)) {
     tmdbId.clear();
     sysLocal("TMDB id cleared.");
     return "";
   }
   const result = tmdbId.set(args, { title: currentVideoTitle() });
   sysLocal(result.ok ? `TMDB id set: ${tmdbId.describe()}` : String(result.error || "Invalid TMDB id."));
   return "";
 }, { desc:"Pin a TMDB/IMDb id for the current video's info card", usage:"!set <tmdb id | tv:<id> | tt…>" });

  addCommand("time", async () => {
    const sg = await BTFW.init("feature:syncGuard");
    const seconds = await sg.getPlayerTime();
    if (seconds == null) {
      sysLocal("No active playback.");
      return "";
    }
    sendChat(`[${formatPlaybackTime(seconds)}]`);
    return "";
  }, { desc: "Playback position", usage: "!time" });
  addCommand("skip",  ()=>{ if (!hasRank(2)) return "You lack permission to voteskip."; emitVoteSkip(); return ""; }, { desc:"Vote skip", usage:"!skip" });
  addCommand("add",   (ctx)=>{ if (!hasRank(2)) return "You lack permission to add."; const url=ctx.args.join(" ").trim(); if (!url) return "Usage: !add <url>"; const e=emitQueueAdd(url); return e||""; }, { desc:"Queue URL", usage:"!add <url>" });
  addCommand("sm",    ()=>{ const em=getChannelEmotes(); if (!em.length) return "No channel emotes found."; sendChat(em[Math.floor(Math.random()*em.length)]); return ""; }, { desc:"Random channel emote", usage:"!sm" });

  function onEnterIntercept(e){
    try {
      const input = e.currentTarget; if (!input) return;
      if (e.key === "Enter" && !e.shiftKey) {
        const text = input.value.trim();
        const parsed = parseCommand(text);
        if (!parsed) return; // normal message
        const cmd = REG.get(parsed.name);
        if (!cmd) return;
        const t = now();
        if (t - cmd.last < (cmd.cooldownMs||800)) { e.preventDefault(); sysLocal("Command is on cooldown…"); return; }
        cmd.last = t;
        e.preventDefault();
        const ctx = { args: parsed.args, raw: parsed.raw, user: getUser() };
        const res = cmd.handler(ctx);
        if (res instanceof Promise) {
          res.then(msg => { if (typeof msg === "string" && msg) sendChat(msg); })
             .catch(err => sysLocal(String(err)));
        } else if (typeof res === "string" && res) {
          sendChat(res);
        }
        input.value = "";
      }
    } catch(_) {}
  }
  function buildCommandsTable(){
    const content = document.createElement("div");
    content.className = "content";
    const intro = document.createElement("p");
    intro.textContent = "Type these in chat. Some require moderator permissions. !summary and !cast take a title or a TMDB id, and print the id to paste into Add media › TMDB id.";
    const tableWrap = document.createElement("div");
    tableWrap.className = "table-container";
    const table = document.createElement("table");
    table.className = "table is-fullwidth is-narrow";
    const thead = document.createElement("thead");
    const headRow = document.createElement("tr");
    ["Command", "Description", "Usage"].forEach((text) => {
      const th = document.createElement("th");
      th.textContent = text;
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    const tbody = document.createElement("tbody");
    listPrimary().forEach((name) => {
      const c = REG.get(name);
      const desc  = c?.desc || "";
      const usage = c?.usage || ("!"+name);
      const row = document.createElement("tr");
      const nameCell = document.createElement("td");
      const nameCode = document.createElement("code");
      nameCode.textContent = "!" + name;
      nameCell.appendChild(nameCode);
      const descCell = document.createElement("td");
      descCell.textContent = desc;
      const usageCell = document.createElement("td");
      const usageCode = document.createElement("code");
      usageCode.textContent = usage;
      usageCell.appendChild(usageCode);
      row.append(nameCell, descCell, usageCell);
      tbody.appendChild(row);
    });
    table.append(thead, tbody);
    tableWrap.appendChild(table);
    content.append(intro, tableWrap);
    return content;
  }
  function ensureCommandsModal(){
    let m = $("#btfw-cmds-modal");
    if (m) return m;
    m = document.createElement("div");
    // Anchored popover above the chat bar, like the emotes and GIFs pickers
    // (#269): a centered Bulma modal broke the "opens at its button" rule.
    m.id = "btfw-cmds-modal";
    m.className = "btfw-popover btfw-cmds-pop";
    m.dataset.btfwPopoverState = "closed";
    m.setAttribute("hidden", "");
    m.setAttribute("aria-hidden", "true");

    const card = document.createElement("div");
    card.className = "btfw-cmds-card";

    const header = document.createElement("header");
    header.className = "btfw-cmds-head";
    const title = document.createElement("p");
    title.className = "btfw-cmds-head-title";
    title.textContent = "Chat Commands";
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btfw-cmds-close-x";
    deleteBtn.setAttribute("aria-label", "close");
    deleteBtn.innerHTML = "&times;";
    header.append(title, deleteBtn);

    const body = document.createElement("section");
    body.className = "btfw-cmds-body";
    body.appendChild(buildCommandsTable());

    const footer = document.createElement("footer");
    footer.className = "btfw-cmds-foot";
    const closeBtn = document.createElement("button");
    closeBtn.className = "button is-link is-small";
    closeBtn.id = "btfw-cmds-close";
    closeBtn.textContent = "Close";
    footer.appendChild(closeBtn);

    card.append(header, body, footer);
    m.appendChild(card);

    const wrap = document.getElementById("chatwrap");
    if (wrap && getComputedStyle(wrap).position === "static") wrap.style.position = "relative";
    (wrap || document.body).appendChild(m);

    const dismiss = () => motion.closePopover(m);
    $(".btfw-cmds-close-x", m).addEventListener("click", dismiss);
    $("#btfw-cmds-close", m).addEventListener("click", dismiss);
    return m;
  }
  function positionCommandsModal(){
    const m = $("#btfw-cmds-modal");
    const state = m && m.dataset.btfwPopoverState;
    if (!m || (state !== "open" && state !== "opening")) return;
    const opts = { widthPx: 520, widthVw: 92, maxHpx: 480, maxHvh: 72 };
    const btn = document.getElementById("btfw-chatcmds-btn");
    if (window.BTFW_positionPopoverAboveButton && btn) {
      window.BTFW_positionPopoverAboveButton(m, btn, opts);
    } else if (window.BTFW_positionPopoverAboveChatBar) {
      window.BTFW_positionPopoverAboveChatBar(m, opts);
    }
  }

  function openCommandsModal(){
    const m = ensureCommandsModal();
    const body = m.querySelector(".btfw-cmds-body");
    if (body) body.replaceChildren(buildCommandsTable());
    motion.openPopover(m);
    positionCommandsModal();
    requestAnimationFrame(positionCommandsModal);
  }

  window.addEventListener("resize", positionCommandsModal);
  window.addEventListener("scroll", positionCommandsModal, true);

  function injectCommandsButton(into){
    if (!into || into._btfwCmdBtn) return false;
    const btn = document.createElement("button");
    btn.id = "btfw-chatcmds-btn";
    btn.className = "button is-dark is-small btfw-chatbtn";
    const iconSlot = document.createElement("span");
    iconSlot.dataset.btfwIconSlot = "chat-commands-help";
    iconSlot.setAttribute("aria-hidden", "true");
    const icon = document.createElement("i");
    icon.className = "fa fa-question-circle";
    iconSlot.appendChild(icon);
    btn.appendChild(iconSlot);
    btn.title = "Commands";
    btn.addEventListener("click", (e)=>{
      e.preventDefault();
      const m = $("#btfw-cmds-modal");
      const st = m && m.dataset.btfwPopoverState;
      if (st === "open" || st === "opening") motion.closePopover(m);
      else openCommandsModal();
    });
    into.appendChild(btn);
    into._btfwCmdBtn = true;
    return true;
  }

  function ensureCommandsButton(){
    let placed = false;
    const bottom = $("#btfw-chat-bottombar"); if (bottom) placed = injectCommandsButton(bottom);
    if (!placed) { const top = $("#btfw-chat-topbar"); if (top) placed = injectCommandsButton(top); }
    if (!placed) {
      const wrap = $("#chatwrap");
      if (wrap && !$("#btfw-chatcmds-float")) {
        const f = document.createElement("div");
        f.id = "btfw-chatcmds-float";
        f.style.position = "absolute"; f.style.right = "8px"; f.style.bottom = "42px"; f.style.zIndex = "1100";
        wrap.appendChild(f);
        injectCommandsButton(f);
      }
    }
  }

  function watchBars(){
    const root = document.body;
    const mo = new MutationObserver(()=>{
      if ($("#btfw-chat-bottombar") || $("#btfw-chat-topbar")) {
        ensureCommandsButton();
      }
    });
    mo.observe(root, { childList:true, subtree:true });
  }

  function boot(){
    const input = $("#chatline");
    if (input && !input._btfwCmds) { input._btfwCmds = true; input.addEventListener("keydown", onEnterIntercept, true); }
    ensureCommandsButton();
    watchBars();
  }

  document.addEventListener("btfw:layoutReady", ()=> setTimeout(boot,0));
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  return { name:"feature:chat-commands" };
});







