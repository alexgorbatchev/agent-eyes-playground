import { mergeRsbuildConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import tailwindcss from "@tailwindcss/postcss";
import type { StorybookConfig } from "storybook-react-rsbuild";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.tsx"],
  framework: "storybook-react-rsbuild",
  core: { disableTelemetry: true },
  rsbuildFinal: (options) =>
    mergeRsbuildConfig(options, {
      plugins: [pluginReact()],
      tools: {
        postcss: {
          postcssOptions: {
            plugins: [tailwindcss()],
          },
        },
      },
    }),
};

export default config;
