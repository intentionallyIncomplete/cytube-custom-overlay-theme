import js from "@eslint/js";
import tsParser from "@typescript-eslint/parser";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import globals from "globals";

const browserGlobals = {
  ...globals.browser,
  BTFW: "readonly",
  socket: "readonly",
  videojs: "readonly",
};

const moduleGlobals = {
  ...browserGlobals,
  CLIENT: "readonly",
  CHANNEL: "readonly",
  USEROPTS: "readonly",
  jQuery: "readonly",
  Callbacks: "readonly",
  parseMediaLink: "readonly",
  makeAlert: "readonly",
  openGifModal: "readonly",
};

const sharedRules = {
  // `_`-prefixed bindings are deliberate discards: unused catch bindings,
  // destructured holes, and callback args the signature forces on us.
  "no-unused-vars": [
    "warn",
    {
      argsIgnorePattern: "^_",
      caughtErrorsIgnorePattern: "^_",
      varsIgnorePattern: "^_",
      destructuredArrayIgnorePattern: "^_",
    },
  ],
  "no-empty": ["error", { allowEmptyCatch: true }],
  "no-console": "off",
  // Issue #201 — Task 3.3: warn on direct innerHTML/outerHTML assignment to
  // prevent new raw-HTML sinks. Existing reviewed sites that intentionally use
  // innerHTML (e.g. clearing content with `= ""`, or assigning safeHtml output)
  // should add an inline eslint-disable comment explaining why they are safe.
  "no-restricted-syntax": [
    "warn",
    {
      selector: "AssignmentExpression[left.property.name='innerHTML']",
      message:
        "Avoid `.innerHTML =`. Use `textContent`, `createElement()`, `replaceChildren()`, or the `safeHtml` tagged template from `escape-html.ts`. See docs/INNERHTML-AUDIT.md for guidance.",
    },
    {
      selector: "AssignmentExpression[left.property.name='outerHTML']",
      message:
        "Avoid `.outerHTML =`. Use DOM methods instead. See docs/INNERHTML-AUDIT.md.",
    },
  ],
};

const esmModuleFiles = [
  "tests/**/*.js",
  "playwright.config.js",
  "scripts/**/*.js",
  "src/lib/**/*.js",
  "src/modules/util-constants.js",
  "src/modules/util-dom.js",
  "src/modules/util-state.js",
  "src/modules/util-templates.js",
  "src/modules/util-chat-autoscroll.js",
  "src/modules/util-theme-presets.js",
  "src/modules/util-dirty-apply.js",
  "src/modules/feature-chat.js",
  "src/modules/feature-chat-avatars.js",
  "src/modules/feature-chat-ignore.js",
  "src/modules/feature-chat-notices.js",
  "src/modules/feature-chat-username-colors.js",
  "src/modules/feature-navbar.js",
  "src/modules/feature-stack.js",
  "src/modules/feature-chat-panels.js",
  "src/modules/feature-layout.js",
  "src/modules/feature-channel-theme-admin.js",
  "src/modules/feature-theme-settings.js",
  "src/modules/feature-nowplaying.js",
  "src/modules/feature-stack.js",
  "src/modules/feature-chat-media.js",
  "src/modules/feature-channel-options-apply.js",
  "src/modules/feature-channel-theme-admin.js",
  "src/modules/feature-motd-editor.js",
  "src/modules/feature-navbar.js",
  "src/modules/feature-notify.js",
  "src/modules/feature-playlist-tools.js",
  "src/modules/feature-movie-suggestions.js",
  "src/modules/feature-audio.js",
  "src/modules/feature-theme-icons.js",
  "src/modules/util-imdb-card.js",
  "src/modules/util-letterboxd.js",
  "src/modules/util-tmdb-card.js",
  "src/modules/feature-chat-commands.js",
  "src/modules/feature-movie-info.js",
  "src/modules/feature-poll-overlay.js",
  "src/modules/feature-drink-counter.js",
  "src/modules/feature-footer.js",
];

export default [
  {
    ignores: [
      "dist/**",
      "node_modules/**",
      "eslint.config.js",
      "stylelint.config.js",
      "lint-staged.config.js",
      "commitlint.config.js",
      "**/*.min.js",
      "css/**",
      "scss/**",
      "src/workers/**",
      ".cursor/**",
      "wiki/**",
      "scripts/.entries/**",
      "channel_config_settings.js",
      "src/modules/feature-movie-info.js",
      "src/modules/feature-poll-overlay.js"
    ],
  },
  js.configs.recommended,
  {
    files: ["**/*.{js,ts}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "script",
      globals: browserGlobals,
    },
    rules: sharedRules,
  },
  {
    files: ["src/modules/**/*.js"],
    languageOptions: {
      globals: moduleGlobals,
    },
    rules: {
      "no-redeclare": ["error", { builtinGlobals: false }],
    },
  },
  {
    files: esmModuleFiles,
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.node,
        ...globals.browser,
      },
    },
  },
  {
    files: ["src/modules/user-release-notes.generated.js"],
    rules: {
      "no-unused-vars": "off",
    },
  },
  {
    files: ["**/*.ts"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parser: tsParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
      },
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
    },
    rules: {
      ...tsPlugin.configs.recommended.rules,
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          argsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          destructuredArrayIgnorePattern: "^_",
        },
      ],
      "no-unused-vars": "off",
      // TypeScript owns undefined-name checking (DOM libs include ParentNode, etc.)
      "no-undef": "off",
    },
  },
];
