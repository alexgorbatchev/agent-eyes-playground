export type ActionTarget = number | string;
export type ScrollDirection = "up" | "down" | "top" | "bottom";

export type ActionRequest =
  | { kind: "observe" }
  | { kind: "goto"; url: string }
  | { kind: "click"; target: number | string }
  | { kind: "type"; target: ActionTarget; text: string; submit?: boolean }
  | { kind: "press"; key: string }
  | { kind: "scroll"; direction: ScrollDirection }
  | { kind: "back" }
  | { kind: "reload" }
  | { kind: "viewport"; preset: "desktop" | "mobile" };

export type ActionKind = ActionRequest["kind"];

export interface IViewport {
  width: number;
  height: number;
}

export interface IScroll {
  x: number;
  y: number;
  docWidth: number;
  docHeight: number;
}

export interface ICommitGateEvent {
  target: string;
  url: string;
  reason: string;
}

export interface INodeSummary {
  idx: number;
  label: string;
  tag: string;
  role: string;
  roleConf: number;
  region: string;
  causal: string;
  causalConf: number;
  delta: string;
  icon: string | null;
  interactive: boolean;
  editable: boolean;
  commit: boolean;
  disabled: boolean;
  /** Viewport rectangle as [x, y, width, height] in CSS pixels. */
  rect: [number, number, number, number];
}

export interface IObservation {
  action: ActionRequest;
  ok: boolean;
  error: string | null;
  commitGate: ICommitGateEvent | null;
  url: string;
  title: string;
  scene: string;
  sceneConf: number;
  viewport: IViewport;
  scroll: IScroll;
  text1d: string;
  tokenEstimate: number;
  htmlBytes: number;
  text1dBytes: number;
  totalNodes: number;
  interactiveCount: number;
  pageChanged: boolean;
  noOpAction: boolean;
  potionLoaded: boolean;
  antiBot: string | null;
  httpStatus: number | null;
  inferMs: number;
  captureMs: number;
  totalMs: number;
  screenshot: string;
  nodes: INodeSummary[];
}
