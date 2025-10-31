import Fastify from "fastify";
import cors from "@fastify/cors";
import routes from "./routes";

const app = Fastify({ logger: true });
await app.register(cors, { origin: true });
await app.register(routes);

const port = Number(process.env.PORT || 4002);
app.listen({ port, host: "0.0.0.0" }).catch((err) => { app.log.error(err); process.exit(1); });
