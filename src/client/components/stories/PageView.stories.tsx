import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { fn } from "storybook/test";
import { PageView } from "../PageView.tsx";
import { fixture_shop } from "./fixtures";

const meta: Meta<typeof PageView> = {
  component: PageView,
  title: "agent-eyes-playground/client/components/PageView",
  // Pictures only: the project runs no story tests.
  tags: ["!test"],
  args: {
    observation: fixture_shop,
    pendingKind: null,
    readout: "Hover an element.",
    highlightedIndex: null,
    isMobile: false,
    onPoint: fn(),
    onActivate: fn(),
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const PageOpen: Story = {};

export const Busy: Story = { args: { pendingKind: "reload" } };

export const NoPage: Story = { args: { observation: null } };
