import { cn } from "@alexgorbatchev/shadcn";
import type { ReactElement } from "react";
import type { INodeSummary, IViewport } from "../../types.ts";

interface IElementBoxProps {
  node: INodeSummary;
  viewport: IViewport;
  isHighlighted: boolean;
  onPoint: (node: INodeSummary) => void;
  onActivate: (node: INodeSummary) => void;
}

const percentOf = (part: number, whole: number): string => `${(part / whole) * 100}%`;

function readKindClasses(node: INodeSummary): string {
  if (node.commit) return "border-destructive bg-destructive/12";
  if (node.editable) return "border-success bg-success/10";
  if (node.interactive) return "border-chart-1 bg-chart-1/8";
  return "cursor-default border-dashed border-muted-foreground/60";
}

/** One element of the open page, outlined over the screenshot. The elements table is its keyboard equivalent. */
export function ElementBox({ node, viewport, isHighlighted, onPoint, onActivate }: IElementBoxProps): ReactElement {
  const [x, y, width, height] = node.rect;

  return (
    <button
      type="button"
      data-testid="ElementBox"
      data-index={node.idx}
      data-highlighted={isHighlighted ? "" : undefined}
      tabIndex={-1}
      aria-label={`@${node.idx} ${node.role} ${node.label}`}
      className={cn(
        "group absolute cursor-pointer rounded-xs border-[1.5px]",
        readKindClasses(node),
        "hover:z-2 hover:border-[2.5px] hover:bg-chart-1/22",
        "data-highlighted:z-2 data-highlighted:border-[2.5px] data-highlighted:bg-chart-1/22",
      )}
      style={{
        left: percentOf(x, viewport.width),
        top: percentOf(y, viewport.height),
        width: percentOf(width, viewport.width),
        height: percentOf(height, viewport.height),
      }}
      onMouseEnter={() => onPoint(node)}
      onClick={() => onActivate(node)}
    >
      <span
        data-testid="ElementBox--handle"
        className="absolute -top-px -left-px hidden -translate-y-full rounded-t-xs bg-[color-mix(in_oklab,var(--chart-1)_85%,black)] px-1 py-0.5 font-mono text-[10px] leading-none whitespace-nowrap text-white group-hover:block group-data-highlighted:block"
      >
        @{node.idx} {node.role}
      </span>
    </button>
  );
}
