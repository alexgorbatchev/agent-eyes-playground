import type { ActionRequest, ActionTarget, INodeSummary, IObservation } from "../types.ts";
import type { INotice } from "./types.ts";

export const formatPercent = (value: number): string => `${Math.round(value * 100)}%`;
export const formatMilliseconds = (value: number): string => `${Math.round(value)} ms`;
export const formatKilobytes = (value: number): string => `${(value / 1024).toFixed(1)} KB`;

export function describeNode(node: INodeSummary): string {
  const facts = [
    `@${node.idx} ${node.role} ${formatPercent(node.roleConf)}`,
    `region ${node.region}`,
    `on click → ${node.causal} ${formatPercent(node.causalConf)}`,
  ];
  if (node.delta !== "UNCHANGED") facts.push(`Δ ${node.delta}`);
  if (node.icon) facts.push(`icon "${node.icon}"`);
  if (node.commit) facts.push("⚡ COMMIT GATE");
  if (node.disabled) facts.push("disabled");
  return `${facts.join(" · ")}\n<${node.tag.toLowerCase()}> "${node.label}"`;
}

export function describeOutcome(observation: IObservation): string {
  const verdict = observation.ok ? "ok" : "failed";
  const page = observation.pageChanged ? "page changed" : "same page";
  return [
    `${observation.action.kind} ${verdict}`,
    observation.noOpAction ? "no visible effect" : page,
    `${formatMilliseconds(observation.totalMs)} total`,
    `${formatMilliseconds(observation.inferMs)} model`,
  ].join(" · ");
}

export function readNotice(observation: IObservation | null): INotice | null {
  if (!observation) return null;
  if (observation.commitGate) {
    return {
      title: `Commit Gate blocked ${observation.action.kind}${describeTarget(observation)}`,
      detail: `The model flagged it as an irreversible action (payment, donation, order or deletion), which needs out-of-band approval. Verdict: ${observation.commitGate.reason}`,
    };
  }
  if (observation.error) return { title: `The ${observation.action.kind} action failed`, detail: observation.error };
  if (observation.antiBot) return { title: "Anti-bot wall detected", detail: observation.antiBot };
  return null;
}

function describeTarget({ action, nodes }: IObservation): string {
  const target = readTarget(action);
  if (target === null) return "";
  const node = nodes.find((candidate) => candidate.idx === target);
  return node ? ` on @${node.idx} "${node.label}"` : ` on "${target}"`;
}

function readTarget(action: ActionRequest): ActionTarget | null {
  return "target" in action ? action.target : null;
}
