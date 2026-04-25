# BASIC Medical — Web

Next.js 16 + Sanity headless CMS rebuild of [basicmedical.com](https://www.basicmedical.com).

## Architecture

Parallel sister site of [`intcodecor/`](../../intcodecor/web/). Shares the same Sanity project (`d3g4isoj`) but uses a dedicated dataset (`basicmedical`) for full data isolation.

See [`../doc/design.md`](../doc/design.md) for the full rebuild plan.

## Getting Started

```bash
pnpm install
cp .env.example .env.local
# fill in SANITY_API_TOKEN for content migration

pnpm dev          # http://localhost:3000
pnpm dev:turbo    # Turbopack variant
pnpm build
pnpm start
```

## Sanity Studio

Embedded at [http://localhost:3000/studio](http://localhost:3000/studio). First run: create dataset `basicmedical` at [sanity.io/manage](https://sanity.io/manage) under project `d3g4isoj`.

## Content Migration

```bash
node migrate.mjs          # scrape live basicmedical.com + seed Sanity
```

## Third-Party Integrations (preserved from live site)

| Service | ID | Purpose |
|---|---|---|
| GA4 | `G-765NWHXRN8` | Page views, events |
| PostHog | `phc_uvqdZBA5...` (US, /ingest reverse-proxy) | Behavior, replays, web vitals |
| HubSpot | Portal `245996233` (NA2) | Forms, CRM, Chat |
