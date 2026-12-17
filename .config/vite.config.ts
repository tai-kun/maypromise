import { mergeConfig, defineConfig } from "vite-plus";

import { packConfig } from "./vite.pkg.configs.ts";

export default defineConfig(
  mergeConfig(packConfig(import.meta.dirname), {
    pack: {
      outDir: "../dist/src",
      platform: "neutral",
    },
  }),
);
