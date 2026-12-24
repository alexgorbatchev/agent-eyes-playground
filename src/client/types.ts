import type { ActionRequest, IObservation } from "../types.ts";

export interface IActionFailure {
  error: string;
}

export type ActionReply = IObservation | IActionFailure;

export type ActionHandler = (action: ActionRequest) => void;

/** What the alert under the action form says. */
export interface INotice {
  title: string;
  detail: string;
}
