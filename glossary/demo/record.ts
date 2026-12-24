import type { ActionRequest, IObservation } from "../../src/types.ts";
import { CycladeSession } from "../../src/session.ts";

// Runs the real model on the made-up shop and saves what the interface receives. The captures
// replay these files, so photographing the interface needs neither the model nor a network.
const SHOP_ORIGIN = "https://fern-and-kettle.example";
const TIMINGS = { captureMs: 24, inferMs: 31, totalMs: 412 };

const shop = Bun.serve({
  port: 0,
  hostname: "127.0.0.1",
  fetch: () => new Response(Bun.file(new URL("shop.html", import.meta.url))),
});
const session = new CycladeSession({ allowLocalhost: true });

async function save(name: string, action: ActionRequest): Promise<IObservation> {
  const observation = await session.run(action);
  const text = JSON.stringify({ ...observation, ...TIMINGS }, null, 2)
    .replaceAll(shop.url.origin, SHOP_ORIGIN)
    .replaceAll(shop.url.host, new URL(SHOP_ORIGIN).host)
    .replace(/today: [\d-]+/, "today: 2026-01-15");
  await Bun.write(new URL(`${name}.json`, import.meta.url), `${text}\n`);
  console.log(`${name}: ${observation.error ?? observation.commitGate?.reason ?? "ok"}`);
  return observation;
}

try {
  const page = await save("shop", { kind: "goto", url: shop.url.href });
  const pay = page.nodes.find((node) => node.interactive && node.label.startsWith("Pay now"));
  if (!pay) throw new Error("The model no longer finds the Pay now button");
  await save("blocked", { kind: "click", target: pay.idx });
  await save("failed", { kind: "type", target: 99, text: "Rosa Lindqvist", submit: false });
  await save("mobile", { kind: "viewport", preset: "mobile" });
} finally {
  await session.close();
  await shop.stop(true);
}
