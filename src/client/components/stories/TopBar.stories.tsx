import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { fn } from "storybook/test";
import { TopBar } from "../TopBar.tsx";

const meta: Meta<typeof TopBar> = {
  component: TopBar,
  title: "agent-eyes-playground/client/components/TopBar",
  // Pictures only: the project runs no story tests.
  tags: ["!test"],
  args: {
    url: "https://fern-and-kettle.example/",
    isMobile: false,
    isAddressFocused: false,
    onUrlChange: fn(),
    onAction: fn(),
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const Mobile: Story = { args: { isMobile: true } };
