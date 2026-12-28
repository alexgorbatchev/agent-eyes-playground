import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { StatsList } from "../StatsList.tsx";
import { fixture_shop } from "./fixtures";

const meta: Meta<typeof StatsList> = {
  component: StatsList,
  title: "agent-eyes-playground/client/components/StatsList",
  // Pictures only: the project runs no story tests.
  tags: ["!test"],
  args: { observation: fixture_shop },
};

export default meta;

type Story = StoryObj<typeof meta>;

const Default: Story = {};

export { Default as StatsList };
