import Fastify from "fastify";
import cors from "@fastify/cors";

const app = Fastify({ logger: true });
await app.register(cors, { origin: true });

const consents = new Map<string, any>();

app.post("/consents", async (req) => {
  const id = crypto.randomUUID();
  const body = (req.body as any) || {};
  consents.set(id, { id, ...body, grantedAt: new Date().toISOString() });
  return { consentId: id };
});

app.get("/consents/:id", async (req) => {
  // @ts-ignore
  return consents.get((req.params as any).id) || { error: "not_found" };
});

const port = Number(process.env.PORT || 4005);
app.listen({ port, host: "0.0.0.0" }).catch((err) => { app.log.error(err); process.exit(1); });
