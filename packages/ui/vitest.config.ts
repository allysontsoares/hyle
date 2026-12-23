import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["{cli,shared,panda,tailwind}/**/*.test.ts"],
  },
});
