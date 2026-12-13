import tseslint from "typescript-eslint";
import pluginAstro from "eslint-plugin-astro";
import pluginSolid from "eslint-plugin-solid";
import prettierConfig from "eslint-config-prettier";
import pluginTailwind from "eslint-plugin-tailwindcss";

export default tseslint.config(
  {
    ignores: ["dist/**", ".astro/**", "node_modules/**", "public/**"],
  },
  ...tseslint.configs.recommended,
  {
    files: ["**/*.tsx"],
    plugins: { solid: pluginSolid },
    languageOptions: {
      parserOptions: {
        jsxPragma: null,
        jsxImportSource: "solid-js",
      },
    },
    rules: {
      ...pluginSolid.configs.recommended.rules,
    },
  },
  ...pluginAstro.configs["flat/recommended"],
  {
    files: ["**/*.astro"],
    languageOptions: {
      parserOptions: {
        parser: "@typescript-eslint/parser",
      },
    },
  },
  {
    // Enforce the theme palette: only classes Tailwind knows (i.e. our tokens),
    // so bg-black, text-neutral-500 etc. fail. Arbitrary colours like bg-[#000]
    // are caught by scripts/check-colors.mjs.
    files: ["src/**/*.{astro,tsx}"],
    plugins: { tailwindcss: pluginTailwind },
    settings: {
      tailwindcss: {
        callees: ["cn", "clsx"],
        config: "tailwind.config.mjs",
        // JS hook classes with no CSS of their own
        whitelist: ["animated", "buttons"],
      },
    },
    rules: {
      "tailwindcss/no-custom-classname": "error",
    },
  },
  prettierConfig,
);
