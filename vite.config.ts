import { defineConfig } from "vite-plus";

// Workspace root: format, lint and staged checks for every package (Vite+
// does not apply nested lint/fmt blocks). The library: packages/lib/vite.config.ts.
const FROZEN = [
  // Managed by qol-mini (.claude/qol-mini.lock.json): updated there, never rewritten here.
  ".agents/skills/vp/**",
  ".agents/skills/qa-pr/**",
  ".agents/skills/npm-vulnerability-check/**",
  // The legal text of the license, verbatim.
  "**/LICENSE",
  // Written by the campaign (packages/maieutics): a second run must give the same bytes.
  "packages/maieutics/results/**",
  // One-off probes, kept as they ran while the article was written: a record of the
  // questions asked, not library code. Rewriting them to the library's rules would change
  // the record. The engine they import (packages/maieutics/src) stays under every rule.
  "packages/maieutics/lab/**",
  // Written by packages/maieutics/medium/build.py from article.md, and published as gists.
  "packages/maieutics/medium/gists/**",
];

export default defineConfig({
  staged: {
    "*.{ts,js,json,css,html,md,yaml}": "vp check --fix",
  },
  fmt: { ignorePatterns: FROZEN },
  lint: {
    ignorePatterns: FROZEN,
    plugins: ["eslint", "typescript", "unicorn", "oxc", "import", "promise", "node", "vitest"],
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    categories: {
      correctness: "error",
      suspicious: "error",
      pedantic: "error",
      perf: "error",
    },
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
      // The point of the library: a function takes one argument.
      "max-params": ["error", { max: 1 }],
      // Inferred callback parameters cannot be made deeply readonly; the rest must be.
      "typescript/prefer-readonly-parameter-types": ["error", { ignoreInferredTypes: true }],
    },
    options: {
      typeAware: true,
      typeCheck: true,
      denyWarnings: true,
      reportUnusedDisableDirectives: "error",
    },
  },
});
