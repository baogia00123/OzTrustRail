import Fastify from "fastify";
import cors from "@fastify/cors";
import { SignJWT, exportJWK, generateKeyPair } from "jose";

const app = Fastify({ logger: true });
await app.register(cors, { origin: true });

// In-memory demo keypair (replace with KMS in prod)
const { privateKey, publicKey } = await generateKeyPair("ES256");
const jwk: any = await exportJWK(publicKey);
jwk.kid = "demo-es256-1";

app.get("/.well-known/jwks.json", async () => ({ keys: [jwk] }));

app.post("/sign", async (req) => {
  const payload = (req.body as any) || {};
  const jws = await new SignJWT(payload)
    .setProtectedHeader({ alg: "ES256", kid: "demo-es256-1" })
    .setIssuedAt()
    .sign(privateKey);
  return { jws };
});

const port = Number(process.env.PORT || 4004);
app.listen({ port, host: "0.0.0.0" }).catch((err) => { app.log.error(err); process.exit(1); });
