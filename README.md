# OzTrustRail — TrustRail AU Starter Monorepo

Network-Verified Risk & Context Platform using CAMARA APIs. Bank‑grade decisions powered by CAMARA network APIs. This starter includes minimal services, a React dashboard, and infra stubs.

## Quick start

```bash
unzip trustrrail-au-starter.zip
cd trustrail-au-starter
make dev
```

Or without `make`:

```bash
npm install
npm run dev
```

### What you get

- `services/` — Node/TS services (authz-gw, signals, policy, receipts, consent-vault, timeline-api)
- `apps/dashboard` — React + Vite admin
- `apps/demo-merchant` — Tiny demo app to exercise flows
- `packages/shared` — Types & schemas (zod)
- `packages/sdk-web` — Web SDK helper for NV login
- `infra/terraform` — Minimal IaC scaffolding

### Environment

Copy `.env.example` to each service as `.env` (or set environment variables). Keys/secrets should be injected from a vault in real deployments.

### Make targets

- `make dev` — installs dependencies and runs all services/frontend in watch mode
- `make typecheck` — TypeScript compile across workspaces
- `make build` — builds all workspaces
