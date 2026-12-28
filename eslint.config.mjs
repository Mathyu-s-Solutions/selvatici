import { defineConfig, globalIgnores } from "eslint/config";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

export default defineConfig([
  globalIgnores([".next/**", ".open-next/**", ".wrangler/**", "node_modules/**", "design/**", "next-env.d.ts"]),
  nextCoreWebVitals,
  nextTypeScript,
]);
