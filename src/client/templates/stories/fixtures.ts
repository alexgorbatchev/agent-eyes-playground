import type { IObservation } from "../../../types.ts";
import blocked from "../../../../glossary/demo/blocked.json";
import shop from "../../../../glossary/demo/shop.json";

export const fixture_shop: IObservation = shop as unknown as IObservation;
export const fixture_blocked: IObservation = blocked as unknown as IObservation;
