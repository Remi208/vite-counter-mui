import js from "@eslint/js";
import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import globals from "globals";
import tseslint from "typescript-eslint";
import importPlugin from "eslint-plugin-import";

export default tseslint.config(
    { ignores: ["dist", "node_modules"] },
    {
      extends: [
        js.configs.recommended,
        ...tseslint.configs.recommendedTypeChecked,
        eslintPluginPrettierRecommended,
      ],
      files: ["**/*.{ts,tsx}"],
      languageOptions: {
        ecmaVersion: 2022,
        globals: globals.browser,
        parserOptions: {
          project: ["./tsconfig.node.json", "./tsconfig.app.json"],
          tsconfigRootDir: import.meta.dirname,
        },
      },
      plugins: {
        "react-hooks": reactHooks,
        "react-refresh": reactRefresh,
        react,
        import: importPlugin,
      },
      rules: {
        ...reactHooks.configs.recommended.rules,
        ...react.configs.recommended.rules,
        ...react.configs["jsx-runtime"].rules,

        "no-restricted-imports": [
          "error",
          {
            patterns: ["@mui/material/*"],
          },
        ],

        "object-shorthand": "warn",
        "no-console": ["warn", { allow: ["warn", "error"] }],
        "import/order": [
          "warn",
          {
            groups: [
              "builtin",
              "external",
              "internal",
              "object",
              "parent",
              "sibling",
              "index",
              "type",
            ],
            "newlines-between": "always",
            alphabetize: { order: "asc", caseInsensitive: true },
          },
        ],
        "@typescript-eslint/no-explicit-any": "warn",
        "@typescript-eslint/no-unsafe-assignment": "off",
        "@typescript-eslint/no-unsafe-member-access": "off",
        "@typescript-eslint/no-redundant-type-constituents": "off",
        "@typescript-eslint/no-unsafe-return": "off",
        "@typescript-eslint/no-unsafe-call": "off",
        "@typescript-eslint/no-unsafe-argument": "off",
        "@typescript-eslint/no-unused-vars": [
          "warn",
          {
            args: "all",
            argsIgnorePattern: "^_",
            caughtErrors: "all",
            caughtErrorsIgnorePattern: "^_",
            destructuredArrayIgnorePattern: "^_",
            varsIgnorePattern: "^_",
          },
        ],
        "@typescript-eslint/no-floating-promises": "off",
        "@typescript-eslint/no-misused-promises": "off",
        "react-refresh/only-export-components": "off",
        "react/no-array-index-key": "warn",
        "react/no-unescaped-entities": "off",
        "react/prop-types": "off",
        "react/jsx-curly-brace-presence": ["warn", "never"],
        "react/self-closing-comp": ["warn", { component: true, html: true }],
        "react/jsx-sort-props": [
          "warn",
          {
            callbacksLast: true,
            shorthandFirst: true,
            noSortAlphabetically: true,
            multiline: "last",
            reservedFirst: true,
          },
        ],
      },
      settings: { react: { version: "detect" } },
    },

    {
      files: ["**/*.test.{ts,tsx}", "src/setupTests.ts"],
      rules: {
        "no-restricted-imports": "off",
      },
    }
);
