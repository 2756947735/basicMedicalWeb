# BASIC Medical

Rebuild of [basicmedical.com](https://www.basicmedical.com) — disposable medical glove manufacturer.

## Stack

- **Next.js 16** (App Router, TypeScript, Tailwind 4)
- **Sanity** headless CMS ([project `oe2ukiu0`](https://www.sanity.io/manage/personal/project/oe2ukiu0))
- **next-intl** for EN / ZH bilingual support
- Deploys to **Vercel**; DNS through **Cloudflare**

## Structure

```
web/                    Next.js app (all pages + embedded Sanity Studio at /studio)
infra/cloudflare-worker/  (optional) Edge URL router, mirrors intcodecor pattern
scripts/                Build scripts (worker rules, etc.)
doc/                    Design + deployment docs
```

## Local Development

```bash
cd web
cp .env.example .env.local           # fill SANITY_API_TOKEN
pnpm install
pnpm dev                              # http://localhost:3000
```

## Content Editing

Marketing edits content at `/studio` (embedded Sanity Studio). Every translatable
field has EN + 中文 subfields.

## Deployment

See [doc/deployment-runbook.md](doc/deployment-runbook.md).

## Migration / Handoff

Switching computers, onboarding a new dev, or transferring ownership to the
company? See [doc/migration.md](doc/migration.md) — has a full account/ID
inventory and step-by-step transfer instructions for every cloud service.

## License

Proprietary — © BASIC Medical
