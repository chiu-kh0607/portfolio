import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // The rule only searches for a root-level Pages Router directory and
    // produces a false warning for this App Router monorepo.
    rules: { "@next/next/no-html-link-for-pages": "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "apps/*/.next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "apps/*/next-env.d.ts",
  ]),
]);

export default eslintConfig;
