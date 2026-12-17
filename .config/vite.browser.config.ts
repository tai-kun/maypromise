import { mergeConfig, defineConfig } from "vite-plus";

import { browserTestConfig } from "./vite.pkg.configs.ts";

export default defineConfig(
  mergeConfig(browserTestConfig(import.meta.dirname), {
    test: {
      exclude: ["tests/**/*.server.test.ts"],
      include: ["tests/**/*.test.ts"],
      coverage: {
        include: ["src/**/*.ts"],
        reportsDirectory: "./coverage/browser",
      },
    },
  }),
);
