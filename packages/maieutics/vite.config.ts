import { defineConfig } from "vite-plus";

// The tests run the engine on small bounds; the full campaign is `vp run discover`.
export default defineConfig({
  test: { include: ["tests/**/*.test.ts"] },
});
