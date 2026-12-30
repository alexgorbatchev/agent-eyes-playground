import { defineStorybookConfig } from "@alexgorbatchev/bun-browser-test/storybook";

export default defineStorybookConfig({
  stories: ["../src/**/*.stories.tsx"],
  core: { disableTelemetry: true },
});
