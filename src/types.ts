export type ActionRequest =
  | { kind: "observe" }
  | { kind: "goto"; url: string }
  | { kind: "click"; target: number | string }
  | { kind: "type"; target: number | string; text: string; submit?: boolean }
  | { kind: "press"; key: string }
  | { kind: "scroll"; direction: "up" | "down" | "top" | "bottom" }
  | { kind: "back" }
  | { kind: "reload" }
  | { kind: "viewport"; preset: "desktop" | "mobile" };

export interface CommitGateEvent {
  target: string;
  url: string;
  reason: string;
}

export interface NodeSummary {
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

export interface Observation {
  action: ActionRequest;
  ok: boolean;
  error: string | null;
  commitGate: CommitGateEvent | null;
  url: string;
  title: string;
  scene: string;
  sceneConf: number;
  viewport: { width: number; height: number };
  scroll: { x: number; y: number; docWidth: number; docHeight: number };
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
  nodes: NodeSummary[];
}
