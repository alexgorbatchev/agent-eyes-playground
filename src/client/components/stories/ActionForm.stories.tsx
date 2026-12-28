import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { fn } from "storybook/test";
import { ActionForm } from "../ActionForm.tsx";

const meta: Meta<typeof ActionForm> = {
  component: ActionForm,
  title: "agent-eyes-playground/client/components/ActionForm",
  // Pictures only: the project runs no story tests.
  tags: ["!test"],
  args: { target: "", text: "", textRef: { current: null }, onTargetChange: fn(), onTextChange: fn(), onRun: fn() },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const Filled: Story = { args: { target: "@8", text: "Rosa Lindqvist" } };
