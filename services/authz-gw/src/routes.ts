import { FastifyInstance } from "fastify";

export default async function routes(app: FastifyInstance) {
  // Starts NV OAuth flow (operator authorize URL placeholder)
  app.get("/authz/nv/start", async (req, reply) => {
    const phone = (req.query as any).phone || "";
    // In production, construct operator authorize URL with login_hint=phone
    const url = `https://operator.example/oauth/authorize?response_type=code&scope=number_verification&login_hint=${encodeURIComponent(phone)}&redirect_uri=${encodeURIComponent("http://localhost:4001/authz/nv/callback")}`;
    reply.redirect(url);
  });

  // Callback stub
  app.get("/authz/nv/callback", async (_req, reply) => {
    // Exchange code -> token -> call signals service /nv/verify
    reply.type("text/html").send("<h3>NV callback stub. Wire token exchange + signals call here.</h3>");
  });
}
