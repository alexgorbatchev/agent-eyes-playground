import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { fn } from "storybook/test";
import { ElementsTable } from "../ElementsTable.tsx";
import { fixture_shop } from "./fixtures";

const meta: Meta<typeof ElementsTable> = {
  component: ElementsTable,
  title: "agent-eyes-playground/client/components/ElementsTable",
  // Pictures only: the project runs no story tests.
  tags: ["!test"],
  args: { nodes: fixture_shop.nodes, highlightedIndex: 13, onHighlight: fn(), onActivate: fn() },
};

export default meta;

type Story = StoryObj<typeof meta>;

const Default: Story = {};

export { Default as ElementsTable };
