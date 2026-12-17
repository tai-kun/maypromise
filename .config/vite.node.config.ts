import { mergeConfig, defineConfig } from "vite-plus";

import { nodeTestConfig } from "./vite.pkg.configs.ts";

export default defineConfig(
  mergeConfig(nodeTestConfig(import.meta.dirname), {
    test: {
      exclude: ["tests/**/*.client.test.ts"],
      include: ["tests/**/*.test.ts"],
      coverage: {
        include: ["src/**/*.ts"],
        reportsDirectory: "./coverage/node",
      },
    },
  }),
);
