/** Runtime module init groups — bootstrap entry points for billtube-fw. */

export const BOOT_FOUNDATION = ["feature:styleCore", "feature:themeMode"] as const;

export const BOOT_LAYOUT = ["feature:layout"] as const;

/** Shell + player + playlist (DOM layout around video). */
export const BOOT_DOM = [
  "feature:footer",
  "feature:player",
  "feature:stack",
  "feature:videoOverlay",
  "feature:local-subs",
  "feature:nowplaying",
  "feature:playlistPerformance",
  "feature:playlist-tools",
  "feature:addmedia-hint",
  "feature:subtitle-bundle",
  "feature:audio",
  "feature:movie-info",
  "ext:movie-suggestion"
] as const;

/** Chat cluster + overlays tied to chat. */
export const BOOT_CHAT = [
  "feature:chat",
  "feature:chat-tools",
  "feature:chat-filters",
  "feature:chat-username-colors",
  "feature:emotes",
  "feature:chatMedia",
  "feature:emoji-compat",
  "feature:chat-avatars",
  "feature:chat-timestamps",
  "feature:chat-ignore",
  "feature:chat-notices",
  "feature:poll-overlay",
  "feature:chatPanels",
  "feature:notify",
  "feature:notification-sounds",
  "feature:chat-commands",
  "feature:drink-counter"
] as const;

/** Navigation chrome. */
export const BOOT_NAV = [
  "feature:themeIcons",
  "feature:navbar",
  "feature:modal-skin"
] as const;

/** Sync/socket integration and playback guard. */
export const BOOT_SYNC = [
  "feature:syncGuard"
] as const;

/**
 * Viewer modules that always init at boot.
 * Theme settings / GIFs are deferred until first open (#197).
 * util:themePresets stays eager so appearance + chat typography rehydrate.
 */
export const BOOT_SETTINGS_VIEWER = [
  "feature:emoji-loader",
  "util:themePresets",
  // Channel Options dirty→Apply footer (MOTD/CSS/JS/Permissions); leave General auto-save alone
  "feature:channelOptionsApply"
] as const;

/**
 * Deferred until first user open (still shipped in features.bundle.js).
 * Wired via {@link wireDeferredFeatureOpen} in billtube-fw.
 */
export const BOOT_SETTINGS_DEFERRED = [
  "feature:themeSettings",
  "feature:gifs"
] as const;

/**
 * Channel-admin modules from admin.bundle.js.
 * Only inited when {@link canLoadAdminBundle} is true (issue #197).
 */
export const BOOT_SETTINGS_ADMIN = [
  "feature:motd-editor",
  "feature:channelThemeAdmin"
] as const;

/** @deprecated Prefer BOOT_SETTINGS_VIEWER + BOOT_SETTINGS_ADMIN (+ deferred opens). */
export const BOOT_SETTINGS = [
  ...BOOT_SETTINGS_VIEWER,
  "feature:themeSettings",
  ...BOOT_SETTINGS_ADMIN
] as const;
