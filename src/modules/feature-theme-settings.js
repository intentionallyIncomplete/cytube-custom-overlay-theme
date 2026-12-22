/* global BTFW_USER_RELEASE_NOTES */
/* BTFW — feature:themeSettings */
import {
  applyChatTextPx as applyChatTextPxShared,
  applyEmoteSize as applyEmoteSizeShared,
  applyMediaScale as applyMediaScaleShared,
  MEDIA_SCALE_DEFAULT,
  MEDIA_SCALE_MAX,
  MEDIA_SCALE_MIN,
  MEDIA_SCALE_STEP
} from "../lib/apply-chat-typography.js";
import { EVENTS, LS_KEYS } from "../lib/btfw-constants.js";
import { confirmDialog } from "../lib/confirm-dialog.js";
import { escapeHtml } from "../lib/escape-html.js";
import {
  isHideNoticesEnabled,
  setHideNoticesEnabled
} from "../lib/chat-notices.js";
import { isMovieInfoEnabled, setMovieInfoEnabled } from "../lib/movie-info-pref";
import { readMovieInfoToggle, writeMovieInfoToggle } from "../lib/theme-settings-controls";

BTFW.define("feature:themeSettings", ["util:themeRuntime", "util:themePresets", "util:dirtyApply"], async ({ init }) => {
  const themeRuntime = await init("util:themeRuntime");
  const themePresets = await init("util:themePresets");
  const dirtyApplyUtil = await init("util:dirtyApply");
  const motion = await BTFW.init("util:motion");

  const $  = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));

  const get = (k, d) => { try { const v = localStorage.getItem(k); return v==null? d : v; } catch(_) { return d; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch(_){} };

  let appearanceDraft = themeRuntime.cloneAppearance(themePresets.getActiveAppearance());
  let editingPresetId = themePresets.getActivePreset()?.id || null;
  let generalTabSyncing = false;
  /** @type {string[]} */
  let ignoreDraft = [];
  /** @type {ReturnType<typeof dirtyApplyUtil.createDirtyApplyController> | null} */
  let dirtyController = null;

  function buildTintOptionsHtml() {
    const options = Object.entries(themeRuntime.TINT_PRESETS)
      .map(([id, preset]) => `<option value="${id}">${preset.name}</option>`)
      .join("");
    return `${options}<option value="custom">Custom mix</option>`;
  }

  function buildFontOptionsHtml() {
    return Object.entries(themeRuntime.FONT_PRESETS)
      .map(([id, preset]) => `<option value="${id}">${preset.name}</option>`)
      .join("") + '<option value="custom">Custom Google Font</option>';
  }

  function buildColorField(key, label) {
    return `
      <div class="btfw-ts-control btfw-ts-control--color">
        <label class="btfw-input__label" for="btfw-user-color-${key}">${label}</label>
        <input type="color" id="btfw-user-color-${key}" data-btfw-user-color="${key}">
        <span class="btfw-color-hex" data-btfw-color-hex="${key}"></span>
      </div>`;
  }

  /** Show the hex under each swatch — a near-black swatch is otherwise unreadable. */
  function syncColorHex(input) {
    if (!input) return;
    const key = input.getAttribute("data-btfw-user-color");
    const out = key ? document.querySelector(`[data-btfw-color-hex="${key}"]`) : null;
    if (out) out.textContent = String(input.value || "").toUpperCase();
  }

  function syncGeneralTabUI(modal) {
    if (!modal) return;
    generalTabSyncing = true;
    try {
      const draft = appearanceDraft;
      const tintSelect = $("#btfw-user-tint", modal);
      if (tintSelect) tintSelect.value = draft.tint || "midnight";
      themeRuntime.COLOR_KEYS.forEach((key) => {
        const input = $(`#btfw-user-color-${key}`, modal);
        if (input && draft.colors?.[key]) input.value = draft.colors[key];
        syncColorHex(input);
      });
      const fontSelect = $("#btfw-user-font", modal);
      if (fontSelect) fontSelect.value = draft.typography?.preset || themeRuntime.FONT_DEFAULT_ID;
      const customFont = $("#btfw-user-font-custom", modal);
      if (customFont) customFont.value = draft.typography?.customFamily || "";
      const customField = $("#btfw-user-font-custom-field", modal);
      if (customField) {
        customField.style.display = draft.typography?.preset === "custom" ? "block" : "none";
      }
      const presetSelect = $("#btfw-user-preset-select", modal);
      if (presetSelect) {
        const presets = themePresets.listPresets();
        const active = themePresets.getActivePreset();
        presetSelect.innerHTML = `<option value="">Channel default</option>${presets
          .map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)}</option>`)
          .join("")}`;
        presetSelect.value = active?.id || "";
      }
      const resolved = themeRuntime.resolveTypographyConfig(draft.typography || {});
      const fontLabel = $("[data-btfw-user-font-label]", modal);
      const fontSample = $("[data-btfw-user-font-sample]", modal);
      if (fontLabel) fontLabel.textContent = resolved.label || "Inter";
      if (fontSample) {
        fontSample.style.fontFamily = resolved.family || themeRuntime.FONT_FALLBACK_FAMILY;
      }
    } finally {
      generalTabSyncing = false;
    }
  }

  function readGeneralTabDraft(modal) {
    const tint = $("#btfw-user-tint", modal)?.value || "midnight";
    const colors = {};
    // Optional tokens (border, onAccent, accent2) have no swatch: carry them
    // over from the draft so tweaking one of the six colours keeps the trim.
    (themeRuntime.OPTIONAL_COLOR_KEYS || []).forEach((key) => {
      if (appearanceDraft.colors?.[key]) colors[key] = appearanceDraft.colors[key];
    });
    themeRuntime.COLOR_KEYS.forEach((key) => {
      colors[key] = $(`#btfw-user-color-${key}`, modal)?.value || appearanceDraft.colors[key];
    });
    const preset = $("#btfw-user-font", modal)?.value || themeRuntime.FONT_DEFAULT_ID;
    const customFamily = $("#btfw-user-font-custom", modal)?.value || "";
    return themeRuntime.normalizeAppearanceConfig({
      tint,
      colors,
      typography: { preset, customFamily }
    });
  }

  function previewGeneralAppearance(modal) {
    appearanceDraft = readGeneralTabDraft(modal);
    themeRuntime.applyUserAppearance(appearanceDraft, { scope: "preview" });
    syncGeneralTabUI(modal);
  }

  function bindGeneralTab(modal) {
    if (!modal || modal._btfwGeneralBound) return;
    modal._btfwGeneralBound = true;

    const onInput = () => {
      if (generalTabSyncing) return;
      previewGeneralAppearance(modal);
    };
    $("#btfw-user-tint", modal)?.addEventListener("change", () => {
      const tint = $("#btfw-user-tint", modal)?.value;
      if (tint && tint !== "custom" && themeRuntime.TINT_PRESETS[tint]) {
        appearanceDraft = themeRuntime.normalizeAppearanceConfig({
          tint,
          colors: { ...themeRuntime.TINT_PRESETS[tint].colors },
          typography: appearanceDraft.typography
        });
        themeRuntime.applyUserAppearance(appearanceDraft, { scope: "preview" });
        syncGeneralTabUI(modal);
        return;
      }
      onInput();
    });
    themeRuntime.COLOR_KEYS.forEach((key) => {
      $(`#btfw-user-color-${key}`, modal)?.addEventListener("input", (event) => {
        syncColorHex(event.currentTarget);
        if (generalTabSyncing) return;
        const tintSelect = $("#btfw-user-tint", modal);
        if (tintSelect && tintSelect.value !== "custom") tintSelect.value = "custom";
        onInput();
      });
    });
    $("#btfw-user-font", modal)?.addEventListener("change", () => {
      const customField = $("#btfw-user-font-custom-field", modal);
      const isCustom = $("#btfw-user-font", modal)?.value === "custom";
      if (customField) customField.style.display = isCustom ? "block" : "none";
      onInput();
    });
    $("#btfw-user-font-custom", modal)?.addEventListener("input", () => {
      const fontSelect = $("#btfw-user-font", modal);
      if (fontSelect && fontSelect.value !== "custom") fontSelect.value = "custom";
      onInput();
    });

    $("#btfw-user-preset-select", modal)?.addEventListener("change", () => {
      const id = $("#btfw-user-preset-select", modal)?.value || "";
      if (!id) {
        editingPresetId = null;
        themePresets.clearActivePreset();
        appearanceDraft = themeRuntime.cloneAppearance(
          themeRuntime.extractAppearanceFromChannelConfig(window.BTFW_THEME_ADMIN)
        );
      } else {
        const store = themePresets.setActivePreset(id);
        const preset = store.presets.find((p) => p.id === id);
        if (preset) {
          editingPresetId = preset.id;
          appearanceDraft = themeRuntime.cloneAppearance(preset.config);
          themeRuntime.applyUserAppearance(appearanceDraft);
        }
      }
      syncGeneralTabUI(modal);
    });

    $("#btfw-user-preset-save", modal)?.addEventListener("click", () => {
      const name = window.prompt("Preset name", editingPresetId ? themePresets.getActivePreset()?.name || "" : "");
      if (!name) return;
      const config = readGeneralTabDraft(modal);
      if (editingPresetId) {
        themePresets.updatePreset(editingPresetId, { name, config });
      } else {
        const result = themePresets.saveNewPreset(name, config);
        if (result.preset) editingPresetId = result.preset.id;
      }
      themeRuntime.applyUserAppearance(config);
      appearanceDraft = themeRuntime.cloneAppearance(config);
      syncGeneralTabUI(modal);
    });

    $("#btfw-user-preset-rename", modal)?.addEventListener("click", () => {
      const active = themePresets.getActivePreset();
      if (!active) return;
      const name = window.prompt("Rename preset", active.name);
      if (!name) return;
      themePresets.updatePreset(active.id, { name });
      syncGeneralTabUI(modal);
    });

    $("#btfw-user-preset-delete", modal)?.addEventListener("click", async () => {
      const active = themePresets.getActivePreset();
      if (!active) return;
      const confirmed = await confirmDialog({
        title: "Delete preset?",
        message: `Delete preset "${active.name}"?`,
        confirmLabel: "Delete"
      });
      if (!confirmed) return;
      themePresets.deletePreset(active.id);
      editingPresetId = null;
      appearanceDraft = themeRuntime.cloneAppearance(
        themeRuntime.extractAppearanceFromChannelConfig(window.BTFW_THEME_ADMIN)
      );
      themePresets.clearActivePreset();
      syncGeneralTabUI(modal);
      previewGeneralAppearance(modal);
    });

    $("#btfw-user-reset-channel", modal)?.addEventListener("click", () => {
      editingPresetId = null;
      themePresets.clearActivePreset();
      appearanceDraft = themeRuntime.cloneAppearance(
        themeRuntime.extractAppearanceFromChannelConfig(window.BTFW_THEME_ADMIN)
      );
      syncGeneralTabUI(modal);
      previewGeneralAppearance(modal);
    });
  }

  function applyGeneralAppearance() {
    const modal = $("#btfw-theme-modal");
    const config = modal ? readGeneralTabDraft(modal) : appearanceDraft;
    appearanceDraft = themeRuntime.cloneAppearance(config);
    if (editingPresetId) {
      themePresets.updatePreset(editingPresetId, { config });
      themePresets.setActivePreset(editingPresetId);
    }
    themeRuntime.applyUserAppearance(config);
    return config;
  }

  function onGeneralTabOpen() {
    const modal = $("#btfw-theme-modal");
    if (!modal) return;
    editingPresetId = themePresets.getActivePreset()?.id || null;
    appearanceDraft = themeRuntime.cloneAppearance(themePresets.getActiveAppearance());
    syncGeneralTabUI(modal);
  }

  function normalizeName(name){
    return (name || "").trim().replace(/^@+/, "");
  }

  function loadIgnoreNames(){
    try {
      const raw = localStorage.getItem(LS_KEYS.chatIgnore);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      return arr.map(v => normalizeName(String(v))).filter(Boolean);
    } catch(_) {
      return [];
    }
  }

  function persistIgnoreNames(list){
    try { localStorage.setItem(LS_KEYS.chatIgnore, JSON.stringify(list)); } catch(_){}
  }

  // apply CSS variables immediately (used by chat/emote sizing)
  function applyChatTextPx(px){
    applyChatTextPxShared(px, document);
  }
  function applyEmoteSize(size){
    applyEmoteSizeShared(size, document);
  }
  function applyMediaScale(value){
    applyMediaScaleShared(value, document);
  }

  function readThemeControlsSnapshot(modal) {
    return {
      avatarsMode: $("#btfw-avatars-mode", modal)?.value || "big",
      chatTextPx: $("#btfw-chat-textsize", modal)?.value || "14",
      emoteSize: $("#btfw-emote-size", modal)?.value || "medium",
      mediaScale: $("#btfw-media-scale", modal)?.value || String(MEDIA_SCALE_DEFAULT),
      gifAutoplay: !!$("#btfw-gif-autoplay", modal)?.checked,
      chatAutoScroll: !!$("#btfw-chat-autoscroll", modal)?.checked,
      imageHoverMagnify: !!$("#btfw-image-hover-magnify", modal)?.checked,
      joinNotices: !!$("#btfw-chat-join-notices", modal)?.checked,
      hideConnectionNotices: !!$("#btfw-chat-hide-connection-notices", modal)?.checked,
      movieInfo: readMovieInfoToggle(modal),
      chatSide: $("#btfw-chat-side", modal)?.value || "right",
      ignore: ignoreDraft.slice(),
      appearance: themeRuntime.cloneAppearance(
        modal ? readGeneralTabDraft(modal) : appearanceDraft
      )
    };
  }

  function writeThemeControlsSnapshot(modal, data) {
    if (!modal || !data) return;
    const avatarSelect = $("#btfw-avatars-mode", modal);
    if (avatarSelect) avatarSelect.value = data.avatarsMode || "big";
    const chatSlider = $("#btfw-chat-textsize", modal);
    if (chatSlider) chatSlider.value = data.chatTextPx || "14";
    const chatLabel = $("#btfw-chat-textsize-value", modal);
    if (chatLabel) chatLabel.textContent = `${data.chatTextPx || "14"}px`;
    const emoteSelect = $("#btfw-emote-size", modal);
    if (emoteSelect) emoteSelect.value = data.emoteSize || "medium";
    const mediaSlider = $("#btfw-media-scale", modal);
    if (mediaSlider) mediaSlider.value = data.mediaScale || String(MEDIA_SCALE_DEFAULT);
    const mediaLabel = $("#btfw-media-scale-value", modal);
    if (mediaLabel) mediaLabel.textContent = `${data.mediaScale || MEDIA_SCALE_DEFAULT}%`;
    const gif = $("#btfw-gif-autoplay", modal);
    if (gif) gif.checked = !!data.gifAutoplay;
    const autoScroll = $("#btfw-chat-autoscroll", modal);
    if (autoScroll) autoScroll.checked = !!data.chatAutoScroll;
    const hover = $("#btfw-image-hover-magnify", modal);
    if (hover) hover.checked = !!data.imageHoverMagnify;
    const join = $("#btfw-chat-join-notices", modal);
    if (join) join.checked = !!data.joinNotices;
    const hideConnNotices = $("#btfw-chat-hide-connection-notices", modal);
    if (hideConnNotices) hideConnNotices.checked = !!data.hideConnectionNotices;
    if (typeof data.movieInfo === "boolean") {
      writeMovieInfoToggle(modal, data.movieInfo);
    }
    const side = $("#btfw-chat-side", modal);
    if (side) side.value = data.chatSide || "right";
    ignoreDraft = Array.isArray(data.ignore) ? data.ignore.slice() : [];
    appearanceDraft = themeRuntime.cloneAppearance(data.appearance || themePresets.getActiveAppearance());
    syncGeneralTabUI(modal);
    themeRuntime.applyUserAppearance(appearanceDraft);
    if (typeof modal._btfwRenderIgnoreList === "function") modal._btfwRenderIgnoreList();
  }

  function wireDirtyApply(modal) {
    if (!modal || modal._btfwDirtyApplyWired) return;
    modal._btfwDirtyApplyWired = true;

    const applyBtn = $("#btfw-ts-apply", modal);
    const statusEl = $("#btfw-ts-apply-status", modal);
    if (!applyBtn || !dirtyApplyUtil?.createDirtyApplyController) return;

    const section = {
      id: "theme-settings",
      snapshot: () => JSON.stringify(readThemeControlsSnapshot(modal)),
      restore: (raw) => {
        try {
          writeThemeControlsSnapshot(modal, JSON.parse(raw));
        } catch (_) {}
      },
      apply: () => {
        applyAndPersist();
        return { ok: true };
      }
    };

    dirtyController = dirtyApplyUtil.createDirtyApplyController({
      modal,
      applyButton: applyBtn,
      sections: [section],
      statusEl,
      confirmDiscard: () =>
        confirmDialog({ message: "Discard unsaved theme settings?" })
    });

    applyBtn.addEventListener("click", (event) => {
      event.preventDefault();
      void dirtyController?.applyAll();
    });
  }

  const moduleCache = new Map();
  function getModule(name){
    if (moduleCache.has(name)) return moduleCache.get(name);
    const promise = (window.BTFW && typeof BTFW.init === "function")
      ? BTFW.init(name).catch(()=>null)
      : Promise.resolve(null);
    moduleCache.set(name, promise);
    return promise;
  }

  let avatarsModule = null;
  let ignoreModule = null;

  function resolveAvatars(){
    if (avatarsModule) return Promise.resolve(avatarsModule);
    return getModule("feature:chat-avatars").then(mod => {
      if (mod) avatarsModule = mod;
      if (avatarsModule) return avatarsModule;
      return getModule("feature:chatAvatars").then(alt => {
        if (alt) avatarsModule = alt;
        return avatarsModule;
      });
    });
  }

  resolveAvatars();

  function resolveIgnore(){
    if (ignoreModule) return Promise.resolve(ignoreModule);
    return getModule("feature:chat-ignore").then(mod => {
      if (mod) ignoreModule = mod;
      return ignoreModule;
    });
  }
  resolveIgnore();

  function getIgnoreNames(){
    if (ignoreModule?.list) {
      try {
        const list = ignoreModule.list();
        if (Array.isArray(list)) return list.map(v => normalizeName(String(v))).filter(Boolean);
      } catch(_){}
    }
    return loadIgnoreNames();
  }

  function addIgnoreName(name){
    const normalized = normalizeName(name);
    if (!normalized) return false;
    const key = normalized.toLowerCase();
    const current = new Set(getIgnoreNames().map(n => n.toLowerCase()));
    if (current.has(key)) return false;

    if (ignoreModule?.add) {
      try { ignoreModule.add(normalized); } catch(_){}
    } else {
      const list = loadIgnoreNames();
      list.push(key);
      persistIgnoreNames(list);
      resolveIgnore().then(mod => { try { mod?.add?.(normalized); } catch(_){} });
    }
    return true;
  }

  function removeIgnoreName(name){
    const normalized = normalizeName(name);
    if (!normalized) return false;
    const key = normalized.toLowerCase();
    const current = getIgnoreNames();
    if (!current.some(n => n.toLowerCase() === key)) return false;

    if (ignoreModule?.remove) {
      try { ignoreModule.remove(normalized); } catch(_){}
    } else {
      const next = loadIgnoreNames().filter(n => n.toLowerCase() !== key);
      persistIgnoreNames(next);
      resolveIgnore().then(mod => { try { mod?.remove?.(normalized); } catch(_){} });
    }
    return true;
  }

  // --- modal creation ---
  function ensureModal(){
    let m = $("#btfw-theme-modal");
    if (m) return m;

    ["#themesettings","#themeSettingsModal",".themesettings"].forEach(sel=> $$(sel).forEach(el=>el.remove()));

    m = document.createElement("div");
    m.id = "btfw-theme-modal";
    m.className = "modal";
    m.dataset.btfwModalState = "closed";
    m.setAttribute("hidden", "");
    m.setAttribute("aria-hidden", "true");
    // The full settings-panel markup below is a large static, first-party fragment (built from
    // hardcoded tint/font preset constants, never from user input). Parsing it via a <template>
    // keeps the fragment inert until explicitly cloned into the live modal, rather than assigning
    // innerHTML directly on an already-attached element.
    const modalScratch = document.createElement("template");
    modalScratch.innerHTML = `
      <div class="modal-background"></div>
      <div class="modal-card btfw-theme-modal-card">
        <header class="modal-card-head">
          <p class="modal-card-title">Theme Settings</p>
          <button class="delete" aria-label="close"></button>
        </header>
        <section class="modal-card-body">
          <div class="tabs btfw-ts-tabs is-small" id="btfw-ts-tabs">
            <ul>
              <li class="is-active" data-tab="general"><a>General</a></li>
              <li data-tab="chat"><a>Chat</a></li>
              <li data-tab="notifications"><a>Notifications</a></li>
              <li data-tab="video"><a>Video</a></li>
              <li data-tab="ignore"><a>Ignore</a></li>
            </ul>
          </div>

          <div id="btfw-ts-panels">
            <!-- General -->
            <div class="btfw-ts-panel" data-tab="general" style="display:block;">
              <div class="btfw-ts-grid">
                <section class="btfw-ts-card">
                  <header class="btfw-ts-card__header">
                    <h3>Your appearance</h3>
                    <p>Personal palette and typography layered on the channel default. Saved only in this browser.</p>
                  </header>
                  <div class="btfw-ts-card__body">
                    <div class="btfw-ts-control">
                      <label class="btfw-input__label" for="btfw-user-preset-select">Saved presets</label>
                      <div class="field has-addons">
                        <div class="control is-expanded">
                          <select class="btfw-ts-select is-small is-fullwidth" id="btfw-user-preset-select"></select>
                        </div>
                        <div class="control">
                          <button type="button" class="button is-small is-link" id="btfw-user-preset-save">Save preset</button>
                        </div>
                      </div>
                      <p class="btfw-help">Load a preset or save the current look. Use Apply to persist edits to the active preset.</p>
                    </div>
                    <div class="buttons are-small btfw-user-preset-actions">
                      <button type="button" class="button is-small" id="btfw-user-preset-rename">Rename</button>
                      <button type="button" class="button is-small is-danger is-light" id="btfw-user-preset-delete">Delete</button>
                      <button type="button" class="button is-small" id="btfw-user-reset-channel">Reset to channel default</button>
                    </div>
                  </div>
                </section>

                <section class="btfw-ts-card">
                  <header class="btfw-ts-card__header">
                    <h3>Palette &amp; tint</h3>
                    <p>Start from a curated tint, then fine-tune individual swatches.</p>
                  </header>
                  <div class="btfw-ts-card__body">
                    <div class="btfw-ts-control">
                      <label class="btfw-input__label" for="btfw-user-tint">Preset tint</label>
                      <select class="btfw-ts-select is-small" id="btfw-user-tint">${buildTintOptionsHtml()}</select>
                    </div>
                    <div class="btfw-ts-color-grid">
                      ${buildColorField("background", "Background")}
                      ${buildColorField("surface", "Surface")}
                      ${buildColorField("panel", "Panel")}
                      ${buildColorField("text", "Primary text")}
                      ${buildColorField("chatText", "Chat text")}
                      ${buildColorField("accent", "Accent")}
                    </div>
                  </div>
                </section>

                <section class="btfw-ts-card">
                  <header class="btfw-ts-card__header">
                    <h3>Typography</h3>
                    <p>Font family applied to the BillTube UI for you only.</p>
                  </header>
                  <div class="btfw-ts-card__body">
                    <div class="btfw-ts-control">
                      <label class="btfw-input__label" for="btfw-user-font">Font preset</label>
                      <select class="btfw-ts-select is-small" id="btfw-user-font">${buildFontOptionsHtml()}</select>
                    </div>
                    <div class="btfw-ts-control" id="btfw-user-font-custom-field" style="display:none;">
                      <label class="btfw-input__label" for="btfw-user-font-custom">Custom Google font name</label>
                      <input class="input is-small" type="text" id="btfw-user-font-custom" placeholder="Space Grotesk">
                    </div>
                    <div class="btfw-user-font-preview" aria-hidden="true">
                      <div class="btfw-user-font-preview__label" data-btfw-user-font-label>Inter</div>
                      <p class="btfw-user-font-preview__sample" data-btfw-user-font-sample>The quick brown fox jumps over the lazy dog.</p>
                    </div>
                  </div>
                </section>
              </div>
            </div>

            <!-- Chat -->
            <div class="btfw-ts-panel" data-tab="chat" style="display:none;">
              <div class="btfw-ts-grid">
                <section class="btfw-ts-card">
                  <header class="btfw-ts-card__header">
                    <h3>Avatars & text</h3>
                    <p>Adjust density and readability for the chat column.</p>
                  </header>
                  <div class="btfw-ts-card__body">
                    <div class="btfw-ts-control">
                      <label class="btfw-input__label" for="btfw-avatars-mode">Avatar size</label>
                      <select class="btfw-ts-select is-small" id="btfw-avatars-mode">
                          <option value="off">Off</option>
                          <option value="small">Small</option>
                          <option value="big">Big</option>
                      </select>
                    </div>
                    <div class="btfw-ts-control">
                      <span class="btfw-input__label">Chat text size</span>
                      <div class="control btfw-range-control">
                        <input type="range" id="btfw-chat-textsize" min="10" max="20" step="1">
                        <span class="btfw-range-value" id="btfw-chat-textsize-value">14px</span>
                      </div>
                      <p class="btfw-help">Set chat typography anywhere between 10&nbsp;px and 20&nbsp;px.</p>
                    </div>
                  </div>
                </section>

                <section class="btfw-ts-card">
                  <header class="btfw-ts-card__header">
                    <h3>Media</h3>
                    <p>Control sticker and GIF behaviour for the chat experience.</p>
                  </header>
                  <div class="btfw-ts-card__body">
                    <div class="btfw-ts-control">
                      <label class="btfw-input__label" for="btfw-emote-size">Emote size</label>
                      <select class="btfw-ts-select is-small" id="btfw-emote-size">
                          <option value="small">Small (30%)</option>
                          <option value="medium">Medium (60%)</option>
                          <option value="big">Big (90%)</option>
                      </select>
                      <p class="btfw-help">Max width for static <code>.channel-emote</code> images (percent of chat width). Animated GIF emotes follow Media scale.</p>
                    </div>
                    <div class="btfw-ts-control">
                      <label class="btfw-input__label" for="btfw-media-scale">Media scale</label>
                      <div class="control btfw-range-control">
                        <input type="range" id="btfw-media-scale" min="${MEDIA_SCALE_MIN}" max="${MEDIA_SCALE_MAX}" step="${MEDIA_SCALE_STEP}" value="${MEDIA_SCALE_DEFAULT}">
                        <span class="btfw-range-value" id="btfw-media-scale-value">${MEDIA_SCALE_DEFAULT}%</span>
                      </div>
                      <p class="btfw-help">Maximum width for GIFs and linked images in chat, as a percent of the chat window.</p>
                    </div>
                    <label class="checkbox btfw-checkbox">
                      <input type="checkbox" id="btfw-gif-autoplay"> <span>Autoplay GIFs in chat (otherwise play on hover)</span>
                    </label>
                    <label class="checkbox btfw-checkbox">
                      <input type="checkbox" id="btfw-chat-autoscroll"> <span>Auto-scroll to new messages</span>
                    </label>
                    <label class="checkbox btfw-checkbox">
                      <input type="checkbox" id="btfw-image-hover-magnify"> <span>Magnify images and emotes on hover</span>
                    </label>
                  </div>
                </section>

              </div>
            </div>

            <!-- Notifications -->
            <div class="btfw-ts-panel" data-tab="notifications" style="display:none;">
              <div class="btfw-ts-grid">
                <section class="btfw-ts-card">
                  <header class="btfw-ts-card__header">
                    <h3>Join alerts</h3>
                    <p>Decide whether to show join popups for new users.</p>
                  </header>
                  <div class="btfw-ts-card__body">
                    <label class="checkbox btfw-checkbox">
                      <input type="checkbox" id="btfw-chat-join-notices"> <span>Show notifications when users join</span>
                    </label>
                    <p class="btfw-help">Affects the “Joined” popups triggered by users entering the channel.</p>
                  </div>
                </section>

                <section class="btfw-ts-card">
                  <header class="btfw-ts-card__header">
                    <h3>Connection notices</h3>
                    <p>Keep “Connected”, “Disconnected”, and repeated join lines out of chat.</p>
                  </header>
                  <div class="btfw-ts-card__body">
                    <label class="checkbox btfw-checkbox">
                      <input type="checkbox" id="btfw-chat-hide-connection-notices"> <span>Hide connection notices in chat</span>
                    </label>
                    <p class="btfw-help">Chat stays readable when your connection drops and returns: the “Connected” / “Disconnected from server.” lines and repeated “has joined” notices are hidden. Only affects your view, and kick or flood warnings still show.</p>
                  </div>
                </section>

                <section class="btfw-ts-card">
                  <header class="btfw-ts-card__header">
                    <h3>Notification sounds</h3>
                    <p>Pick custom audio cues for channel activity.</p>
                  </header>
                  <div class="btfw-ts-card__body" id="btfw-notify-sounds-body">
                    <p class="btfw-help">Open this panel to configure alert tones for joins, mentions, polls, and new videos.</p>
                  </div>
                </section>
              </div>
            </div>

            <!-- Video -->
            <div class="btfw-ts-panel" data-tab="video" style="display:none;">
              <div class="btfw-ts-grid">
                <section class="btfw-ts-card">
                  <header class="btfw-ts-card__header">
                    <h3>Layout</h3>
                    <p>Choose how the desktop layout positions chat and video.</p>
                  </header>
                  <div class="btfw-ts-card__body">
                    <div class="btfw-ts-control">
                      <label class="btfw-input__label" for="btfw-chat-side">Layout mode</label>
                      <select class="btfw-ts-select is-small" id="btfw-chat-side">
                          <option value="right">Video left, chat right</option>
                          <option value="left">Chat left, video right</option>
                      </select>
                    </div>
                    <p class="btfw-help">Mobile screens automatically collapse into a stacked layout.</p>
                  </div>
                </section>

                <section class="btfw-ts-card">
                  <header class="btfw-ts-card__header">
                    <h3>Movie info</h3>
                    <p>Poster, rating, and summary for the current video.</p>
                  </header>
                  <div class="btfw-ts-card__body">
                    <label class="checkbox btfw-checkbox">
                      <input type="checkbox" id="btfw-movie-info-enabled"> <span>Show movie info header</span>
                    </label>
                  </div>
                </section>

              </div>
            </div>

            <!-- Ignore -->
            <div class="btfw-ts-panel" data-tab="ignore" style="display:none;">
              <div class="btfw-ts-grid">
                <section class="btfw-ts-card">
                  <header class="btfw-ts-card__header">
                    <h3>Ignored users</h3>
                    <p>Hide messages from specific usernames. Add/remove here, then click Apply.</p>
                  </header>
                  <div class="btfw-ts-card__body">
                    <form class="btfw-ignore-form" id="btfw-ignore-form">
                      <div class="field has-addons">
                        <div class="control is-expanded">
                          <input class="input is-small" id="btfw-ignore-input" type="text" placeholder="Enter username">
                        </div>
                        <div class="control">
                          <button class="button is-link is-small" type="submit">Add</button>
                        </div>
                      </div>
                    </form>
                    <div class="btfw-ignore-list" id="btfw-ignore-list" aria-live="polite"></div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </section>

        <footer class="modal-card-foot">
          <span id="btfw-ts-apply-status" class="btfw-apply-status" role="status" aria-live="polite"></span>
          <button class="button is-link" id="btfw-ts-apply" hidden aria-hidden="true" tabindex="-1">Apply</button>
          <button class="button" id="btfw-ts-close">Close</button>
        </footer>
      </div>
    `;
    m.appendChild(modalScratch.content.cloneNode(true));
    document.body.appendChild(m);

    // Close actions
    $(".modal-background", m).addEventListener("click", () => { void close(); });
    $(".delete", m).addEventListener("click", () => { void close(); });
    $("#btfw-ts-close", m).addEventListener("click", () => { void close(); });

    // Tabs
    $("#btfw-ts-tabs ul", m).addEventListener("click", (e)=>{
      const li = e.target.closest("li[data-tab]"); if (!li) return;
      $$("#btfw-ts-tabs li", m).forEach(x => x.classList.toggle("is-active", x===li));
      const tab = li.getAttribute("data-tab");
      $$("#btfw-ts-panels .btfw-ts-panel", m).forEach(p => p.style.display = (p.dataset.tab===tab) ? "block" : "none");
      if (tab === "general") onGeneralTabOpen();
    });

    const chatTextSlider = $("#btfw-chat-textsize", m);
    const chatTextValue  = $("#btfw-chat-textsize-value", m);
    if (chatTextSlider && chatTextValue) {
      const updateLabel = (val) => { chatTextValue.textContent = `${val}px`; };
      chatTextSlider.addEventListener("input", () => updateLabel(chatTextSlider.value || "14"));
      updateLabel(chatTextSlider.value || "14");
    }

    const mediaScaleSlider = $("#btfw-media-scale", m);
    const mediaScaleValue = $("#btfw-media-scale-value", m);
    if (mediaScaleSlider && mediaScaleValue) {
      const updateMediaLabel = (val) => { mediaScaleValue.textContent = `${val}%`; };
      mediaScaleSlider.addEventListener("input", () => {
        updateMediaLabel(mediaScaleSlider.value || String(MEDIA_SCALE_DEFAULT));
      });
      updateMediaLabel(mediaScaleSlider.value || String(MEDIA_SCALE_DEFAULT));
    }

    // Open via event (also wired at boot via wireOpenEvent)
    if (!openEventWired) wireOpenEvent();

    const ignoreListEl = $("#btfw-ignore-list", m);
    const ignoreForm = $("#btfw-ignore-form", m);
    const ignoreInput = $("#btfw-ignore-input", m);

    const renderIgnoreList = () => {
      if (!ignoreListEl) return;
      const names = ignoreDraft.slice();
      ignoreListEl.replaceChildren();
      if (!names.length) {
        const empty = document.createElement("p");
        empty.className = "btfw-help";
        empty.textContent = "No ignored users yet.";
        ignoreListEl.appendChild(empty);
        return;
      }
      const list = document.createElement("ul");
      list.className = "btfw-ignore-items";
      names
        .slice()
        .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }))
        .forEach(name => {
          const li = document.createElement("li");
          li.className = "btfw-ignore-item";

          const label = document.createElement("span");
          label.className = "btfw-ignore-name";
          label.textContent = name;

          const removeBtn = document.createElement("button");
          removeBtn.type = "button";
          removeBtn.className = "button is-small is-light";
          removeBtn.setAttribute("data-ignore-remove", name);
          removeBtn.textContent = "Remove";

          li.appendChild(label);
          li.appendChild(removeBtn);
          list.appendChild(li);
        });
      ignoreListEl.appendChild(list);
    };

    if (ignoreForm && !ignoreForm._btfwIgnoreBound) {
      ignoreForm._btfwIgnoreBound = true;
      ignoreForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const value = normalizeName(ignoreInput?.value || "");
        if (!value) return;
        const key = value.toLowerCase();
        if (ignoreDraft.some((n) => n.toLowerCase() === key)) return;
        ignoreDraft.push(value);
        if (ignoreInput) ignoreInput.value = "";
        renderIgnoreList();
        dirtyController?.markDirty("theme-settings");
      });
    }

    if (ignoreListEl && !ignoreListEl._btfwIgnoreBound) {
      ignoreListEl._btfwIgnoreBound = true;
      ignoreListEl.addEventListener("click", (event) => {
        const button = event.target?.closest?.("[data-ignore-remove]");
        if (!button) return;
        const name = button.getAttribute("data-ignore-remove") || "";
        const key = normalizeName(name).toLowerCase();
        const next = ignoreDraft.filter((n) => n.toLowerCase() !== key);
        if (next.length === ignoreDraft.length) return;
        ignoreDraft = next;
        renderIgnoreList();
        dirtyController?.markDirty("theme-settings");
      });
    }

    m._btfwRenderIgnoreList = renderIgnoreList;

    bindGeneralTab(m);
    syncGeneralTabUI(m);
    wireDirtyApply(m);

    return m;
  }

  function applyAndPersist(){
    const m = $("#btfw-theme-modal"); if (!m) return;

    const avatarsMode = $("#btfw-avatars-mode", m)?.value || "big";
    const chatTextPx  = $("#btfw-chat-textsize", m)?.value || "14";
    const emoteSize   = $("#btfw-emote-size", m)?.value   || "medium";
    const mediaScale  = $("#btfw-media-scale", m)?.value  || String(MEDIA_SCALE_DEFAULT);
    const gifAutoOn   = $("#btfw-gif-autoplay", m)?.checked;
    const autoScrollOn = $("#btfw-chat-autoscroll", m)?.checked;
    const hoverMagnifyOn = $("#btfw-image-hover-magnify", m)?.checked;
    const joinNoticesOn = $("#btfw-chat-join-notices", m)?.checked;
    const hideConnNoticesOn = !!$("#btfw-chat-hide-connection-notices", m)?.checked;
    const movieInfoOn = readMovieInfoToggle(m);
    const chatSide    = $("#btfw-chat-side", m)?.value || "right";

    set(LS_KEYS.avatarsMode, avatarsMode);
    set(LS_KEYS.chatTextPx, chatTextPx);
    set(LS_KEYS.emoteSize, emoteSize);
    set(LS_KEYS.gifAutoplay, gifAutoOn ? "1":"0");
    set(LS_KEYS.chatAutoScroll, autoScrollOn ? "1" : "0");
    set(LS_KEYS.imageHoverMagnify, hoverMagnifyOn ? "1" : "0");
    set(LS_KEYS.chatJoinNotices, joinNoticesOn ? "1":"0");
    setHideNoticesEnabled(hideConnNoticesOn, { storage: window.localStorage, target: document });
    set(LS_KEYS.layoutSide, chatSide);
    setMovieInfoEnabled(movieInfoOn);

    // Commit ignore draft to storage + chat-ignore module
    const desired = new Set(ignoreDraft.map((n) => n.toLowerCase()));
    const current = getIgnoreNames();
    current.forEach((name) => {
      if (!desired.has(name.toLowerCase())) removeIgnoreName(name);
    });
    ignoreDraft.forEach((name) => {
      const key = name.toLowerCase();
      if (!current.some((n) => n.toLowerCase() === key)) addIgnoreName(name);
    });
    persistIgnoreNames(ignoreDraft.map((n) => n.toLowerCase()));
    ignoreDraft = getIgnoreNames();

    if (avatarsModule?.setMode) avatarsModule.setMode(avatarsMode);
    else resolveAvatars().then(mod => { if (mod?.setMode) mod.setMode(avatarsMode); });

    applyChatTextPx(parseInt(chatTextPx,10));
    applyEmoteSize(emoteSize);
    const mediaScalePct = applyMediaScale(mediaScale);
    set(LS_KEYS.mediaScale, String(mediaScalePct));

    document.dispatchEvent(new CustomEvent(EVENTS.chatGifAutoplayChanged, { detail:{ autoplay: !!gifAutoOn } }));
    document.dispatchEvent(new CustomEvent(EVENTS.chatAutoScrollChanged, { detail:{ enabled: !!autoScrollOn } }));
    document.dispatchEvent(new CustomEvent(EVENTS.chatImageHoverMagnifyChanged, { detail:{ enabled: !!hoverMagnifyOn } }));
    document.dispatchEvent(new CustomEvent(EVENTS.chatJoinNoticesChanged, { detail:{ enabled: !!joinNoticesOn } }));
    document.dispatchEvent(new CustomEvent(EVENTS.layoutChatSideChanged,   { detail:{ side    : chatSide } }));

    const userAppearance = applyGeneralAppearance();

    document.dispatchEvent(new CustomEvent(EVENTS.themeSettingsApply,     { detail:{
      values: {
        avatarsMode, chatTextPx: parseInt(chatTextPx,10),
        emoteSize, mediaScale: mediaScalePct, gifAutoplay: !!gifAutoOn, chatAutoScroll: !!autoScrollOn, imageHoverMagnify: !!hoverMagnifyOn,
        joinNotices: !!joinNoticesOn,
        hideConnectionNotices: hideConnNoticesOn,
        movieInfo: movieInfoOn,
        chatSide,
        userAppearance
      }
    }}));
  }

  function open(){
    const m = ensureModal();
    const reopening = m.dataset.btfwModalState !== "open";

    if (reopening) {
      const avatarSelect = $("#btfw-avatars-mode", m);
      const storedAv = get(LS_KEYS.avatarsMode,"big");
      const avNow = avatarsModule?.getMode ? avatarsModule.getMode() : storedAv;
      if (avatarSelect) {
        avatarSelect.value = ["off","small","big"].includes(avNow) ? avNow : "big";
      }
      resolveAvatars().then(mod => {
        if (mod?.getMode && avatarSelect) {
          const live = mod.getMode();
          avatarSelect.value = ["off","small","big"].includes(live) ? live : avatarSelect.value;
        }
      });

      const chatPxNow = get(LS_KEYS.chatTextPx, "14");
      const chatSlider = $("#btfw-chat-textsize", m);
      if (chatSlider) chatSlider.value = chatPxNow;
      const chatLabel = $("#btfw-chat-textsize-value", m);
      if (chatLabel) chatLabel.textContent = `${chatPxNow}px`;
      $("#btfw-emote-size", m).value   = get(LS_KEYS.emoteSize,   "medium");
      const mediaScaleNow = get(LS_KEYS.mediaScale, String(MEDIA_SCALE_DEFAULT));
      const mediaSlider = $("#btfw-media-scale", m);
      const mediaLabel = $("#btfw-media-scale-value", m);
      if (mediaSlider) mediaSlider.value = mediaScaleNow;
      if (mediaLabel) mediaLabel.textContent = `${mediaScaleNow}%`;
      $("#btfw-gif-autoplay", m).checked = get(LS_KEYS.gifAutoplay, "1") === "1";
      $("#btfw-chat-autoscroll", m).checked = get(LS_KEYS.chatAutoScroll, "1") === "1";
      $("#btfw-image-hover-magnify", m).checked = get(LS_KEYS.imageHoverMagnify, "0") === "1";
      $("#btfw-chat-join-notices", m).checked = get(LS_KEYS.chatJoinNotices, "1") === "1";
      const hideConnToggle = $("#btfw-chat-hide-connection-notices", m);
      if (hideConnToggle) hideConnToggle.checked = isHideNoticesEnabled(window.localStorage);
      const movieInfoToggle = $("#btfw-movie-info-enabled", m);
      if (movieInfoToggle) movieInfoToggle.checked = isMovieInfoEnabled();
      const layoutSelect = $("#btfw-chat-side", m);
      const sideNow = get(LS_KEYS.layoutSide, "right");
      if (layoutSelect) layoutSelect.value = ["left","right"].includes(sideNow) ? sideNow : "right";

      if (typeof m._btfwRenderIgnoreList === "function") m._btfwRenderIgnoreList();

      onGeneralTabOpen();
    }

    ignoreDraft = getIgnoreNames();
    if (typeof m._btfwRenderIgnoreList === "function") m._btfwRenderIgnoreList();
    dirtyController?.captureBaseline();

    motion.openModal(m);
    document.dispatchEvent(new CustomEvent(EVENTS.themeSettingsOpen));
  }
  async function close(){
    const modal = $("#btfw-theme-modal");
    if (!modal) return;
    if (dirtyController) {
      const ok = await dirtyController.tryClose();
      if (!ok) return;
    }
    motion.closeModal(modal);
  }

  const OPEN_SELECTOR = "#btfw-theme-btn-chat, #btfw-theme-btn-nav, .btfw-theme-open";
  let delegatedOpeners = false;
  let openEventWired = false;

  function wireOpenEvent(){
    if (openEventWired) return;
    openEventWired = true;
    document.addEventListener(EVENTS.openThemeSettings, open);
  }

  function wireOpeners(){
    if (delegatedOpeners) return;
    delegatedOpeners = true;
    document.addEventListener("click", (event)=>{
      const trigger = event.target?.closest?.(OPEN_SELECTOR);
      if (!trigger) return;
      event.preventDefault();
      open();
    });
  }

  function getUserReleaseNotesData() {
    if (typeof BTFW_USER_RELEASE_NOTES !== "undefined" && Array.isArray(BTFW_USER_RELEASE_NOTES?.releases)) {
      return BTFW_USER_RELEASE_NOTES;
    }
    return { releases: [] };
  }

  function formatRecentUpdatesHtml() {
    const latest = getUserReleaseNotesData().releases?.[0];
    if (!latest) {
      return '<p class="btfw-useroptions-muted">Updates will appear here after the next channel release.</p>';
    }
    const parts = [];
    if (latest.version) {
      parts.push(`<span class="btfw-useroptions-version">v${escapeHtml(latest.version)}</span>`);
    }
    if (latest.summary) {
      parts.push(`<p class="btfw-useroptions-summary">${escapeHtml(latest.summary)}</p>`);
    }
    const items = Array.isArray(latest.highlights) ? latest.highlights.filter(Boolean) : [];
    if (items.length) {
      parts.push(
        `<ul class="btfw-useroptions-updates-list">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`
      );
    }
    if (!parts.length) {
      return '<p class="btfw-useroptions-muted">Updates will appear here after the next channel release.</p>';
    }
    return parts.join("");
  }

  function buildUserOptionsAboutHtml() {
    return `
      <div class="btfw-useroptions-hero">
        <span class="btfw-useroptions-badge">Quiglytube3</span>
        <h4>Created by Bill, Modified by Quigly</h4>
        <p>Quiglytube3 keeps the entire channel aligned with a unified visual language. Theme and layout settings are managed by the channel to ensure a consistent experience.</p>
      </div>
      <div class="btfw-useroptions-panels">
        <article class="btfw-useroptions-panel btfw-useroptions-panel--updates">
          <h5>Recent Updates</h5>
          ${formatRecentUpdatesHtml()}
        </article>
        <article class="btfw-useroptions-panel">
          <h5>Need a tweak?</h5>
          <p>Ping Quigly in Discord with feedback.</p>
        </article>
      </div>
    `;
  }

 function decorateUserOptions(modal = document.getElementById("useroptions")){
  if (!modal) return;
  const pane = modal.querySelector("#us-general");
  if (pane && !pane._btfwDecorated) {
    pane._btfwDecorated = true;
    pane.classList.add("btfw-useroptions-pane");
    
    const headers = Array.from(pane.querySelectorAll('h3, h4, .section-header, legend'));
    headers.forEach(header => {
      const text = header.textContent.toLowerCase();
      if (text.includes('general preferences')) {
        header.style.display = 'none';
      }
    });
    
    const paragraphs = Array.from(pane.querySelectorAll('p, .help-block, .text-muted'));
    paragraphs.forEach(p => {
      const text = p.textContent.toLowerCase();
      if (text.includes('changing layouts') || text.includes('require refreshing')) {
        p.style.display = 'none';
      }
    });
    
        const controlsById = [
      '#us-theme',
      '#us-layout', 
      '#us-no-channelcss',
      '#us-no-channeljs'
    ];
    
    controlsById.forEach(id => {
      const element = pane.querySelector(id);
      if (element) {
        const formGroup = element.closest('.form-group, .control-group, .checkbox, label, div');
        if (formGroup) {
          formGroup.style.display = 'none';
        }
      }
    });
    
    const labels = Array.from(pane.querySelectorAll('label'));
    labels.forEach(label => {
      const text = label.textContent.toLowerCase();
      if (text.includes('theme') || 
          text.includes('layout') || 
          text.includes('ignore channel css') || 
          text.includes('ignore channel javascript')) {
        label.style.display = 'none';
        
        const formGroup = label.closest('.form-group, .control-group, .checkbox, div');
        if (formGroup) {
          formGroup.style.display = 'none';
        }
      }
    });
    
    const checkboxes = Array.from(pane.querySelectorAll('input[type="checkbox"]'));
    checkboxes.forEach(checkbox => {
      const name = checkbox.name || checkbox.id || '';
      if (name.includes('channelcss') || name.includes('channeljs')) {
        const container = checkbox.closest('.form-group, .control-group, .checkbox, label, div');
        if (container) {
          container.style.display = 'none';
        }
      }
    });
    
    const selects = Array.from(pane.querySelectorAll('select'));
    selects.forEach(select => {
      const name = select.name || select.id || '';
      if (name.includes('theme') || name.includes('layout')) {
        const container = select.closest('.form-group, .control-group, div');
        if (container) {
          container.style.display = 'none';
        }
      }
    });
    
    const customSection = document.createElement("div");
    customSection.className = "btfw-useroptions-about";
    // buildUserOptionsAboutHtml() escapes all dynamic fields (release version/summary/highlights)
    // via escapeHtml() already; parsing through an inert <template> avoids assigning innerHTML
    // directly on an already-attached element.
    const aboutScratch = document.createElement("template");
    aboutScratch.innerHTML = buildUserOptionsAboutHtml();
    customSection.appendChild(aboutScratch.content.cloneNode(true));
    
    pane.insertBefore(customSection, pane.firstChild);
  }
}

  let userOptionsBound = false;
  function bindUserOptions(){
    if (userOptionsBound) return;
    userOptionsBound = true;
    document.addEventListener("show.bs.modal", (event)=>{
      const modal = event?.target?.closest?.("#useroptions") || (event?.target?.id === "useroptions" ? event.target : null);
      if (modal) decorateUserOptions(modal);
    }, true);
  }

  function boot(){
    applyChatTextPx(parseInt(get(LS_KEYS.chatTextPx, "14"),10));
    applyEmoteSize(get(LS_KEYS.emoteSize,"medium"));
    applyMediaScale(get(LS_KEYS.mediaScale, String(MEDIA_SCALE_DEFAULT)));
    wireOpeners();
    wireOpenEvent();
    decorateUserOptions();
    bindUserOptions();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  return { name: "feature:themeSettings", open, close, wireOpeners };
});
