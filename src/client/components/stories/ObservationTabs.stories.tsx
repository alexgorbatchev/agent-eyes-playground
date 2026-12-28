import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { fn } from "storybook/test";
import { ObservationTabs } from "../ObservationTabs.tsx";
import { fixture_shop } from "./fixtures";

const meta: Meta<typeof ObservationTabs> = {
  component: ObservationTabs,
  title: "agent-eyes-playground/client/components/ObservationTabs",
  // Pictures only: the project runs no story tests.
  tags: ["!test"],
  args: { observation: fixture_shop, highlightedIndex: null, onHighlight: fn(), onActivate: fn() },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Shop: Story = {};

export const NoPage: Story = { args: { observation: null } };
