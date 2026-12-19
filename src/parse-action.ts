import type { ActionRequest } from "./types.ts";

type ParseResult = { action: ActionRequest } | { error: string };

const SCROLL_DIRECTIONS = new Set(["up", "down", "top", "bottom"]);

function target(value: unknown): number | string | null {
  if (typeof value === "number" && Number.isInteger(value) && value >= 0) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const handle = value.trim().replace(/^@/, "");
    return /^\d+$/.test(handle) ? Number(handle) : value.trim();
  }
  return null;
}

/** Validates an untrusted JSON body into a typed browser action. */
export function parseAction(body: unknown): ParseResult {
  if (typeof body !== "object" || body === null) return { error: "Body must be a JSON object" };
  const b = body as Record<string, unknown>;

  switch (b.kind) {
    case "observe":
    case "back":
    case "reload":
      return { action: { kind: b.kind } };
    case "goto":
      if (typeof b.url !== "string" || b.url.trim() === "") return { error: "goto needs url" };
      return { action: { kind: "goto", url: b.url } };
    case "click": {
      const t = target(b.target);
      return t === null
        ? { error: "click needs target" }
        : { action: { kind: "click", target: t } };
    }
    case "type": {
      const t = target(b.target);
      if (t === null) return { error: "type needs target" };
      if (typeof b.text !== "string") return { error: "type needs text" };
      return { action: { kind: "type", target: t, text: b.text, submit: b.submit === true } };
    }
    case "press":
      if (typeof b.key !== "string" || b.key === "") return { error: "press needs key" };
      return { action: { kind: "press", key: b.key } };
    case "scroll":
      if (typeof b.direction !== "string" || !SCROLL_DIRECTIONS.has(b.direction)) {
        return { error: "scroll needs direction up|down|top|bottom" };
      }
      return {
        action: { kind: "scroll", direction: b.direction as "up" | "down" | "top" | "bottom" },
      };
    case "viewport":
      if (b.preset !== "desktop" && b.preset !== "mobile") {
        return { error: "viewport needs preset desktop|mobile" };
      }
      return { action: { kind: "viewport", preset: b.preset } };
    default:
      return { error: `Unknown action kind: ${String(b.kind)}` };
  }
}
