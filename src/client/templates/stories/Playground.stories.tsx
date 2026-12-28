import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { fn } from "storybook/test";
import { Playground } from "../Playground.tsx";
import { fixture_blocked, fixture_shop } from "./fixtures";

const meta: Meta<typeof Playground> = {
  component: Playground,
  title: "agent-eyes-playground/client/templates/Playground",
  // Pictures only: the project runs no story tests.
  tags: ["!test"],
  args: { initialObservation: fixture_shop, onAction: fn(async () => fixture_shop) },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const PageOpen: Story = {};

export const CommitGate: Story = { args: { initialObservation: fixture_blocked } };

export const NoPage: Story = { args: { initialObservation: null } };
