import { DensityProvider, ThemeProvider } from "@alexgorbatchev/shadcn";
import type { Preview } from "storybook-react-rsbuild";
import "../src/client/styles.css";

const preview: Preview = {
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <ThemeProvider defaultTheme="system">
        <DensityProvider density="comfortable" touchOnMobile>
          <Story />
        </DensityProvider>
      </ThemeProvider>
    ),
  ],
};

export default preview;
