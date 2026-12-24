import type { INodeSummary, IObservation } from "../../../types.ts";
import shop from "../../../../glossary/demo/shop.json";

export const fixture_shop: IObservation = shop as unknown as IObservation;

export const fixture_button: INodeSummary = {
  idx: 5,
  label: "Search",
  tag: "BUTTON",
  role: "ACTION_BUTTON",
  roleConf: 0.62,
  region: "TOP_BAR",
  causal: "NAVIGATE",
  causalConf: 0.7,
  delta: "UNCHANGED",
  icon: null,
  interactive: true,
  editable: false,
  commit: false,
  disabled: false,
  rect: [40, 40, 120, 44],
};
