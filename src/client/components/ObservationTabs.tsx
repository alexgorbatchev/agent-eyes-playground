import { Input, Tabs, TabsContent, TabsList, TabsTrigger } from "@alexgorbatchev/shadcn";
import { useState } from "react";
import type { ReactElement } from "react";
import type { INodeSummary, IObservation } from "../../types.ts";
import { ElementsTable } from "./ElementsTable.tsx";
import { StatsList } from "./StatsList.tsx";

interface IObservationTabsProps {
  observation: IObservation | null;
  highlightedIndex: number | null;
  onHighlight: (node: INodeSummary) => void;
  onActivate: (node: INodeSummary) => void;
}

function matchesFilter(node: INodeSummary, filter: string): boolean {
  const text = `${node.idx} ${node.label} ${node.role} ${node.region} ${node.causal}`;
  return text.toLowerCase().includes(filter.trim().toLowerCase());
}

export function ObservationTabs({
  observation,
  highlightedIndex,
  onHighlight,
  onActivate,
}: IObservationTabsProps): ReactElement {
  const [filter, setFilter] = useState("");
  const nodes = observation?.nodes.filter((node) => matchesFilter(node, filter)) ?? [];

  return (
    <div data-testid="ObservationTabs" className="flex min-h-0 flex-1 flex-col pt-3">
      <Tabs defaultValue="text" render={<div className="min-h-0 flex-1" />}>
        <div className="px-4">
          <TabsList data-testid="ObservationTabs--list" aria-label="Observation">
            <TabsTrigger value="text">Cyclade-1D</TabsTrigger>
            <TabsTrigger value="elements">Elements</TabsTrigger>
            <TabsTrigger value="stats">Stats</TabsTrigger>
          </TabsList>
        </div>
        {/* The panels must not scroll themselves, so each holds its own scroll area. */}
        <TabsContent value="text" render={<div className="flex min-h-0 flex-col border-t border-border" />}>
          <div className="min-h-0 flex-1 overflow-auto px-4 py-3">
            <pre data-testid="ObservationTabs--text" className="font-mono text-sm break-words whitespace-pre-wrap">
              {observation?.text1d}
            </pre>
          </div>
        </TabsContent>
        <TabsContent
          value="elements"
          render={<div className="flex min-h-0 flex-col gap-2 border-t border-border px-4 pt-3" />}
        >
          <div data-testid="ObservationTabs--filter">
            <Input
              type="search"
              aria-label="Filter elements"
              placeholder="filter by label, role, region…"
              value={filter}
              onValueChange={setFilter}
            />
          </div>
          <div className="min-h-0 flex-1 overflow-auto pb-3">
            <ElementsTable
              nodes={nodes}
              highlightedIndex={highlightedIndex}
              onHighlight={onHighlight}
              onActivate={onActivate}
            />
          </div>
        </TabsContent>
        <TabsContent value="stats" render={<div className="flex min-h-0 flex-col border-t border-border" />}>
          <div className="min-h-0 flex-1 overflow-auto px-4 py-3">
            {observation && <StatsList observation={observation} />}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
