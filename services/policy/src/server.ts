import Fastify from "fastify";
import cors from "@fastify/cors";
import axios from "axios";
import { decide } from "./policy";

const app = Fastify({ logger: true });
await app.register(cors, { origin: true });

const SIGNALS = process.env.SIGNALS_URL || "http://localhost:4002";

app.post("/waterfall", async (req) => {
  const { msisdn } = (req.body as any) || {};
  const [nv, sim, loc, roam] = await Promise.all([
    axios.get(`${SIGNALS}/nv/verify`, { params: { msisdn } }).then(r => r.data),
    axios.get(`${SIGNALS}/sim/check`, { params: { msisdn } }).then(r => r.data),
    axios.get(`${SIGNS}/loc/verify`, { params: { msisdn } }).then(r => r.data).catch(() => ({ inArea: true })),
    axios.get(`${SIGNALS}/roam/status`, { params: { msisdn } }).then(r => r.data),
  ] as any);
  const decision = decide({ nv, sim, loc, roam });
  return { ...decision };
});

const port = Number(process.env.PORT || 4003);
app.listen({ port, host: "0.0.0.0" }).catch((err) => { app.log.error(err); process.exit(1); });
