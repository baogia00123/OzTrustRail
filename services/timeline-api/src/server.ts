import Fastify from "fastify";
import cors from "@fastify/cors";

const app = Fastify({ logger: true });
await app.register(cors, { origin: true });

// In-memory demo store
const events: any[] = [];

app.post("/events", async (req) => {
  const e = { id: crypto.randomUUID(), ...(req.body as any) };
  events.push(e);
  return e;
});

app.get("/timeline/:msisdn_hash", async (req) => {
  const id = (req.params as any).msisdn_hash as string;
  return events.filter(e => e.msisdn_hash === id).sort((a,b) => a.occurred_at.localeCompare(b.occurred_at));
});

const port = Number(process.env.PORT || 4006);
app.listen({ port, host: "0.0.0.0" }).catch((err) => { app.log.error(err); process.exit(1); });
