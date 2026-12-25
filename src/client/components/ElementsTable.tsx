import { Button, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Text } from "@alexgorbatchev/shadcn";
import type { ReactElement } from "react";
import type { INodeSummary } from "../../types.ts";
import { formatPercent } from "../format.ts";

interface IElementsTableProps {
  nodes: INodeSummary[];
  highlightedIndex: number | null;
  onHighlight: (node: INodeSummary) => void;
  onActivate: (node: INodeSummary) => void;
}

export function ElementsTable({ nodes, highlightedIndex, onHighlight, onActivate }: IElementsTableProps): ReactElement {
  return (
    <div data-testid="ElementsTable">
      <Table density="compact" scrollContainer="parent">
        <TableHeader sticky>
          <TableRow>
            <TableHead>@</TableHead>
            <TableHead>label</TableHead>
            <TableHead>role</TableHead>
            <TableHead>region</TableHead>
            <TableHead>effect</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {nodes.map((node) => (
            <TableRow
              key={node.idx}
              data-state={node.idx === highlightedIndex ? "selected" : undefined}
              stripe={node.idx === highlightedIndex ? "var(--chart-1)" : undefined}
              onMouseEnter={() => onHighlight(node)}
              onClick={() => onActivate(node)}
            >
              <TableCell verticalAlign="baseline">
                {/* The row handles the click; the button makes it reachable by keyboard. */}
                <Button type="button" variant="link" size="inline" onFocus={() => onHighlight(node)}>
                  @{node.idx}
                </Button>
              </TableCell>
              <TableCell verticalAlign="baseline" wrap>
                <div className="text-pretty">{node.label || `<${node.tag.toLowerCase()}>`}</div>
              </TableCell>
              <TableCell verticalAlign="baseline">
                {node.role}{" "}
                <Text size="sm" tone="muted" render={<span />}>
                  {formatPercent(node.roleConf)}
                </Text>
              </TableCell>
              <TableCell verticalAlign="baseline">{node.region}</TableCell>
              <TableCell verticalAlign="baseline">{node.interactive ? node.causal : ""}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
