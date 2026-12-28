import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { fn } from "storybook/test";
import { ElementBox } from "../ElementBox.tsx";
import { fixture_button, fixture_shop } from "./fixtures";

const meta: Meta<typeof ElementBox> = {
  component: ElementBox,
  title: "agent-eyes-playground/client/components/ElementBox",
  // Pictures only: the project runs no story tests.
  tags: ["!test"],
  args: {
    node: fixture_button,
    viewport: fixture_shop.viewport,
    isHighlighted: false,
    onPoint: fn(),
    onActivate: fn(),
  },
  decorators: [
    (Story) => (
      <div style={{ position: "relative", width: 1280, height: 800 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Clickable: Story = {};

export const Highlighted: Story = { args: { isHighlighted: true } };
