import { DescriptionDetails, DescriptionList, DescriptionListItem, DescriptionTerm } from "@alexgorbatchev/shadcn";
import type { ReactElement } from "react";
import type { IObservation } from "../../types.ts";
import { formatKilobytes, formatMilliseconds, formatPercent } from "../format.ts";

interface IStatsListProps {
  observation: IObservation;
}

function readStats(observation: IObservation): Map<string, string> {
  return new Map([
    ["URL", observation.url],
    ["Title", observation.title],
    ["Scene", `${observation.scene} (${formatPercent(observation.sceneConf)})`],
    ["HTTP status", observation.httpStatus === null ? "—" : String(observation.httpStatus)],
    ["Nodes (total / visible)", `${observation.totalNodes} / ${observation.nodes.length}`],
    ["Interactive", String(observation.interactiveCount)],
    ["Raw DOM size", formatKilobytes(observation.htmlBytes)],
    ["Cyclade-1D size", formatKilobytes(observation.text1dBytes)],
    [
      "Compression",
      observation.text1dBytes ? `${(observation.htmlBytes / observation.text1dBytes).toFixed(1)}× smaller` : "—",
    ],
    ["Token estimate", String(observation.tokenEstimate)],
    ["Retina capture", formatMilliseconds(observation.captureMs)],
    ["Model inference", formatMilliseconds(observation.inferMs)],
    ["Action round-trip", formatMilliseconds(observation.totalMs)],
    ["Multilingual vocab", observation.potionLoaded ? "loaded" : "missing"],
    ["Scroll", `${Math.round(observation.scroll.y)} / ${Math.round(observation.scroll.docHeight)} px`],
  ]);
}

export function StatsList({ observation }: IStatsListProps): ReactElement {
  return (
    <div data-testid="StatsList">
      <DescriptionList orientation="aligned" aria-label="Statistics">
        {[...readStats(observation)].map(([term, details]) => (
          <DescriptionListItem key={term}>
            <DescriptionTerm>{term}</DescriptionTerm>
            <DescriptionDetails>{details}</DescriptionDetails>
          </DescriptionListItem>
        ))}
      </DescriptionList>
    </div>
  );
}
