import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import tseslint from "typescript-eslint";
import pluginPrettierRecommended from "eslint-plugin-prettier/recommended";
import { globalIgnores } from "eslint/config";

// Which folder may import which. Each folder is a unit that can move to its own
// package later, so the imports must point one way: utils and ui know nothing
// about the rest, the sdk knows only the services, apps and algorithms use the
// sdk
const noImports = (patterns, message) => {
  return [
    "error",
    { patterns: patterns.map((group) => ({ group: [group], message })) },
  ];
};

export default tseslint.config([
  globalIgnores(["dev-dist", "dist", "coverage"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      tseslint.configs.recommendedTypeChecked,
      reactHooks.configs["recommended-latest"],
      reactRefresh.configs.vite,
      pluginPrettierRecommended,
    ],
    plugins: { "simple-import-sort": simpleImportSort },
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        projectService: true,
      },
    },
    rules: {
      // Imports in this order, a blank line between the groups: files that
      // only run (css), packages, monorepo packages (@repo), our code (@/),
      // parent folders, the current folder
      "simple-import-sort/imports": [
        "warn",
        {
          groups: [
            ["^\\u0000"],
            ["^(?!@repo/)@?\\w"],
            ["^@repo/"],
            ["^@/"],
            ["^\\.\\./"],
            ["^\\./"],
          ],
        },
      ],
      "simple-import-sort/exports": "warn",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      "@typescript-eslint/no-unsafe-enum-comparison": ["off"],
      "prettier/prettier": ["warn"],
      "react-refresh/only-export-components": "off",
    },
  },
  {
    files: ["src/utils/**", "src/ui/**"],
    rules: {
      "no-restricted-imports": noImports(
        [
          "@/host/**",
          "@/sdk/**",
          "@/services/**",
          "@/apps/**",
          "@/algorithms/**",
        ],
        "utils and ui must stay free of the platform, the sdk and the apps",
      ),
    },
  },
  {
    files: ["src/sdk/**"],
    ignores: ["src/sdk/**/*.test.*"],
    rules: {
      "no-restricted-imports": noImports(
        ["@/host/**", "@/ui/**", "@/apps/**", "@/algorithms/**"],
        "the sdk may use only the services and utils",
      ),
    },
  },
  {
    files: ["src/apps/**", "src/algorithms/**"],
    ignores: ["**/*.test.*"],
    rules: {
      "no-restricted-imports": noImports(
        [
          "@/services/**",
          "@/host/layouts/**",
          "@/host/pages/**",
          "@/host/AppSlot",
          "@/apps/**",
          "@/algorithms/**",
        ],
        "apps and algorithms use the sdk, ui and utils, and the hooks of the host. Code shared between apps is copied",
      ),
    },
  },
]);
