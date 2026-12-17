import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Zero-client-JS site (scripts/postbuild.mjs strips the runtime): plain <a> and pre-optimised <img>
    // are intentional. next/link and next/image would require client JavaScript.
    rules: { "@next/next/no-html-link-for-pages": "off", "@next/next/no-img-element": "off" },
  },
  globalIgnores([".next/**", "out/**", "node_modules/**", "next-env.d.ts", "seo-subdomain-archive/**"]),
]);
