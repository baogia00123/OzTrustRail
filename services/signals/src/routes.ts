import { FastifyInstance } from "fastify";
import * as cam from "./camara";

export default async function routes(app: FastifyInstance) {
  app.get("/nv/verify", async (req) => {
    const msisdn = (req.query as any).msisdn || "";
    return cam.numberVerify(msisdn);
  });
  app.get("/sim/check", async (req) => {
    const msisdn = (req.query as any).msisdn || "";
    return cam.simSwap(msisdn, 168);
  });
  app.get("/loc/verify", async (req) => {
    const msisdn = (req.query as any).msisdn || "";
    return cam.locationVerify(msisdn);
  });
  app.get("/roam/status", async (req) => {
    const msisdn = (req.query as any).msisdn || "";
    return cam.roamingStatus(msisdn);
  });
}
