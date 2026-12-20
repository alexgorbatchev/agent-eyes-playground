import index from "./client/index.html";
import { parseAction } from "./parse-action.ts";
import { CycladeSession } from "./session.ts";

const session = new CycladeSession();
const port = Number(process.env.PORT ?? 3000);
const hostname = process.env.HOST ?? "127.0.0.1";

const server = Bun.serve({
  port,
  hostname,
  idleTimeout: 120,
  development: process.env.NODE_ENV !== "production",
  routes: {
    "/": index,
    "/api/health": () => Response.json({ ok: true }),
    "/api/state": () => Response.json(session.current()),
    "/api/action": {
      POST: async (req) => {
        const parsed = parseAction(await req.json().catch(() => null));
        if ("error" in parsed) return Response.json({ error: parsed.error }, { status: 400 });
        return Response.json(await session.run(parsed.action));
      },
    },
  },
});

console.log(`agent-eyes-playground listening on ${server.url}`);

async function shutdown(): Promise<void> {
  await session.close().catch(() => undefined);
  await server.stop(true);
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
