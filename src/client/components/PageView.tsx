import {
  Badge,
  Checkbox,
  cn,
  EmptyDescription,
  Empty,
  EmptyHeader,
  EmptyTitle,
  Label,
  Spinner,
  Text,
} from "@alexgorbatchev/shadcn";
import { useState } from "react";
import type { ReactElement } from "react";
import type { ActionKind, INodeSummary, IObservation } from "../../types.ts";
import { describeOutcome, formatPercent } from "../format.ts";
import { ElementBox } from "./ElementBox.tsx";

interface IPageViewProps {
  observation: IObservation | null;
  /** The action the server is working on, if any. */
  pendingKind: ActionKind | null;
  /** What the lines under the page say about the element last pointed at. */
  readout: string;
  highlightedIndex: number | null;
  isMobile: boolean;
  onPoint: (node: INodeSummary) => void;
  onActivate: (node: INodeSummary) => void;
}

function readStatus(observation: IObservation | null, pendingKind: ActionKind | null): string {
  if (pendingKind) return `${pendingKind}…`;
  return observation ? describeOutcome(observation) : "";
}

export function PageView({
  observation,
  pendingKind,
  readout,
  highlightedIndex,
  isMobile,
  onPoint,
  onActivate,
}: IPageViewProps): ReactElement {
  const [isShowingAll, setIsShowingAll] = useState(false);
  const nodes = observation?.nodes.filter((node) => node.interactive || isShowingAll) ?? [];

  return (
    <section
      data-testid="PageView"
      aria-label="Open page"
      className="flex min-h-0 min-w-0 flex-col gap-2.5 px-4 pt-3 min-[1101px]:overflow-auto"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <Badge variant="outline" data-testid="PageView--scene">
          {observation?.scene ? `${observation.scene} ${formatPercent(observation.sceneConf)}` : "no page"}
        </Badge>
        <div className="min-w-0 flex-1 basis-64">
          <Text size="sm" tone="muted" role="status" data-testid="PageView--status">
            {readStatus(observation, pendingKind)}
          </Text>
        </div>
        <Label data-testid="PageView--show-all">
          <Checkbox checked={isShowingAll} onCheckedChange={setIsShowingAll} />
          show all nodes
        </Label>
      </div>
      {/* Shrinking would crop the screenshot and move the boxes off their elements. */}
      <div
        data-testid="PageView--viewport"
        className={cn(
          "relative isolate min-h-50 w-full flex-none self-center overflow-hidden rounded-sm border border-border bg-card",
          isMobile ? "max-w-97.5" : "max-w-7xl",
        )}
      >
        {observation?.screenshot ? (
          <img src={observation.screenshot} alt="Screenshot of the open page" className="block h-auto w-full" />
        ) : (
          <div className="grid min-h-50 place-items-center">
            <Empty>
              <EmptyHeader>
                <EmptyTitle>No page open</EmptyTitle>
                <EmptyDescription>Enter an address above and press Go to see what the model sees.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          </div>
        )}
        {observation && (
          // Most pages are light, where the dark palette of the boxes would be too pale to see.
          <div data-theme="light" className="absolute inset-0">
            {nodes.map((node) => (
              <ElementBox
                key={node.idx}
                node={node}
                viewport={observation.viewport}
                isHighlighted={node.idx === highlightedIndex}
                onPoint={onPoint}
                onActivate={onActivate}
              />
            ))}
          </div>
        )}
        {pendingKind && (
          <div data-testid="PageView--busy" className="absolute inset-0 z-3 grid place-items-center bg-background/55">
            <Badge>
              <Spinner data-icon="inline-start" />
              {pendingKind}…
            </Badge>
          </div>
        )}
      </div>
      {/* Stays readable when the screenshot is taller than the window. */}
      <div
        data-testid="PageView--readout"
        className="sticky bottom-0 z-3 -mt-2 min-h-14 bg-background pt-2 pb-3 text-sm break-words whitespace-pre-line text-muted-foreground"
      >
        {readout}
      </div>
    </section>
  );
}
