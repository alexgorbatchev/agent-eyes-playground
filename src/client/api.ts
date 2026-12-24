import type { ActionRequest, IObservation } from "../types.ts";
import type { ActionReply } from "./types.ts";

/** The page the server already has open, or null when there is none. */
export async function loadObservation(): Promise<IObservation | null> {
  const response = await fetch("/api/state");
  return response.json();
}

export async function sendAction(action: ActionRequest): Promise<ActionReply> {
  try {
    const response = await fetch("/api/action", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(action),
    });
    const body: ActionReply = await response.json();
    if (response.ok || "error" in body) return body;
    return { error: `HTTP ${response.status}` };
  } catch (error) {
    return { error: error instanceof Error ? error.message : String(error) };
  }
}
