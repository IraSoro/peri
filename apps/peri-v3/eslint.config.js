import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import tseslint from "typescript-eslint";
import pluginPrettierRecommended from "eslint-plugin-prettier/recommended";
import { globalIgnores } from "eslint/config";

const toRestriction = (patterns, message) => {
  return patterns.map((group) => ({ group: [group], message }));
};

// Only translations knows which library translates, the rest imports from it
const i18nLibraries = toRestriction(
  ["i18next", "react-i18next"],
  "import from @/translations/i18n",
);

// Which folder may import which. Each folder is a unit that can move to its own
// package later, so the imports must point one way: utils and ui know nothing
// about the rest, the sdk knows only the services, apps and algorithms use the
// sdk. A block replaces this rule of an earlier one, so each block lists all it
// forbids
const noImports = (...restrictions) => {
  return ["error", { patterns: restrictions.flat() }];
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
    files: ["src/**"],
    ignores: ["src/translations/**"],
    rules: { "no-restricted-imports": noImports(i18nLibraries) },
  },
  {
    files: ["src/utils/**", "src/ui/**"],
    rules: {
      "no-restricted-imports": noImports(
        toRestriction(
          [
            "@/host/**",
            "@/sdk/**",
            "@/services/**",
            "@/apps/**",
            "@/algorithms/**",
            "@/translations/**",
          ],
          "utils and ui must stay free of the platform, the sdk and the apps",
        ),
        i18nLibraries,
      ),
    },
  },
  {
    files: ["src/sdk/**"],
    ignores: ["src/sdk/**/*.test.*"],
    rules: {
      "no-restricted-imports": noImports(
        toRestriction(
          [
            "@/host/**",
            "@/ui/**",
            "@/apps/**",
            "@/algorithms/**",
            "@/translations/**",
          ],
          "the sdk may use only the services and utils",
        ),
        i18nLibraries,
      ),
    },
  },
  {
    files: ["src/apps/**", "src/algorithms/**"],
    ignores: ["**/*.test.*"],
    rules: {
      "no-restricted-imports": noImports(
        toRestriction(
          [
            "@/services/**",
            "@/host/shell/**",
            "@/host/pages/**",
            "@/host/AppSlot",
            "@/apps/**",
            "@/algorithms/**",
          ],
          "apps and algorithms use the sdk, ui and utils, and the hooks of the host. Code shared between apps is copied",
        ),
        i18nLibraries,
      ),
    },
  },
]);
