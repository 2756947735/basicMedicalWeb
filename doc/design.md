# BASIC Medical Website Rebuild — Design Document

**Project:** basicmedical.com frontend rebuild
**Version:** 0.1
**Date:** 2026-04-17
**Author:** Kevin + Claude
**Reference repo:** `../intcodecor/` (architectural blueprint)

---

## 1. Background & Goals

### Current State

- **URL:** https://www.basicmedical.com
- **Tech:** Already on Next.js (version unknown, served via nginx with `x-nextjs-prerender`)
- **Data source:** Unknown headless CMS or static JSON — no public Sanity Studio exposed
- **Third-party:** GTM `GTM-TNGPR8KJ`, HubSpot Portal `242572787` (forms), `noindex` meta on pages (site may not be fully indexed)
- **Traffic:** Unknown
- **Issues:**
  - No public structured content layer (hard for BASIC's own team to edit without dev)
  - `sitemap.xml` / `robots.txt` return 404
  - `<meta name="robots" content="noindex">` on every page — site is not indexable by search engines
  - No AIEO (llms.txt, structured Organization schema)

### Goals

1. Migrate to **Next.js 16 (App Router) + Sanity (Headless CMS)** with the same architecture as `intcodecor/`
2. **Preserve current visual design** — pixel-level fidelity to live site
3. Enable AI-driven content management (Claude + Sanity MCP) — marketing/sales can edit SKUs, news, FAQs without deploy
4. Fix SEO: generate proper sitemap, remove `noindex`, add JSON-LD Organization/Product schema
5. Add AIEO: `llms.txt`, clear heading hierarchy, structured content
6. Keep existing HubSpot Portal `242572787` and GTM `GTM-TNGPR8KJ` intact
7. Reuse `intcodecor/` component primitives (Header, Footer, HubSpot form, SEO plumbing) to amortize work

---

## 2. Tech Stack

| Layer | Choice | Reason |
|-------|--------|--------|
| Frontend | Next.js 16.2 (App Router) | Same as intcodecor, SSG/ISR for SEO |
| Language | TypeScript 5 | — |
| Styling | Tailwind CSS 4 (`@theme` directive) | Same as intcodecor |
| CMS | Sanity (Headless) | Reuse intcodecor project `d3g4isoj`, new dataset `basicmedical` |
| Forms | HubSpot embed (existing Portal `242572787`) | Preserve current lead capture |
| Deploy | Cloudflare Pages | Same as intcodecor |
| Package manager | pnpm 10.20.0 | Same as intcodecor |

### Sanity Configuration

- **Project ID:** `d3g4isoj` (shared with intcodecor)
- **Dataset:** `basicmedical` (NEW — to be created at [sanity.io/manage](https://sanity.io/manage))
- **API version:** `2026-04-06` (match intcodecor)
- **Why same project:** simpler permissions/billing, Studio can switch datasets; datasets are fully isolated so no cross-contamination

---

## 3. Brand System (Extracted from Live Site)

Extracted from `https://www.basicmedical.com/_next/static/css/067997672fff4ba8.css`:

| Token | Value | Note |
|-------|-------|------|
| `--color-brand-primary` | `#e60012` | BASIC red (appears 15× in CSS) |
| `--color-brand-primary-hover` | `#cc000f` | Hover state (2× in CSS) |
| `--color-brand-dark` | `#000000` | Body text |
| `--color-bg-white` | `#ffffff` | Page bg |
| `--color-bg-light` | `#fafafa` | Alt bg (proposed) |
| `--color-success` | `#39a122` | (from intcodecor, fallback) |
| `--color-error` | `#bf3836` | (from intcodecor, fallback) |

Fonts: 2 woff2 files at `/_next/static/media/4cf2300e9c8272f7-s.p.woff2` and `93f479601ee12b01-s.p.woff2` — to be downloaded and placed in `web/public/assets/fonts/`.

---

## 4. Site Structure

### Pages

```
/                          # Homepage: Hero carousel + About + Factories + Products + News + Contact CTA
/about                     # Story, Leadership, Values, Business Advantage carousel, FAQ
/contact                   # 2 factory locations + HubSpot contact form
/news                      # Article listing
/news/[slug]               # Article detail
/products                  # Product overview
/products/basic-glove      # Glove OEM page (lists 8+ SKUs with certifications)
/privacy                   # Privacy policy
/studio/[[...tool]]        # Embedded Sanity Studio
/api/revalidate            # ISR webhook
/llms.txt                  # AIEO
/sitemap.xml               # Auto-generated
/robots.txt                # Auto-generated
```

### Content Inventory (from scraped live site)

- **Product SKUs (Medical Nitrile Gloves):**
  1. Disposable Nitrile Exam Gloves
  2. SYNGUARD Ultra Nitrile Exam
  3. SYNGUARD Pro Nitrile Exam
  4. Biodegradable Nitrile Gloves
  5. Nitrile Gloves, Accelerator-Free
  6. Sterile Nitrile Exam Gloves
  7. Synguard Nitrile Exam Gloves
  8. Synguard Nitrile Exam Gloves (Chemo-Grade)
- **Non-medical gloves:** 1 category (food handling / cleaning / beauty)
- **News:** 3+ visible articles (Business Development, Quality Team categories)
- **Factories:** 2 (Vietnam — Thanh Hoa, 120,000 m²; Indonesia — North Sumatra, 1,000,000 m²)
- **Leadership:** 1 featured (Andy Birken, CEO)
- **Company entities:** 4 (Singapore, America, Vietnam, Indonesia)
- **Certifications referenced:** ASTM D6319 / F1671 / D6978 / D5511, EN455, EN ISO 21420, EN ISO 374, EU No 10/2011

---

## 5. Sanity Schema

```ts
productLine           // "Basic Glove"
  - name, slug, description, heroImage

gloveProduct          // single SKU
  - title, slug, productLine (ref), category ('medical' | 'non-medical')
  - description, keyFeatures[] (string array)
  - certifications[] (references to certification)
  - images[] (gallery)
  - specs { material, thickness, weight, packaging, shelfLife }
  - ctaType ('request-quote' | 'contact')
  - legacyPath (for redirect), featured (boolean)

certification         // ASTM / EN / FDA standards
  - code ("ASTM D6319"), name, description, pdfUrl, category

factory               // manufacturing site
  - name, country, city, address, sizeM2, description
  - images[], departments[] (string array), coordinates { lat, lng }

leadership            // executive bios
  - name, title, bio (portable text), headshot
  - education[] ({ degree, institution })
  - pastRoles[] (string array)

article               // news post
  - title, slug, excerpt, body (portable text)
  - category ('business-development' | 'quality' | 'industry' | ...)
  - author, publishedAt, coverImage, seo { title, description }

faq                   // Q&A item
  - question, answer (portable text), group ('product' | 'shipping' | 'oem' | 'general')
  - order (number for sorting)

homeHero              // homepage Hero slides
  - title, subtitle, ctaText, ctaLink, image, order

companyEntity         // "SINGAPORE - BASIC INVESTMENT PET LTD"
  - name, region, address, email
```

---

## 6. Page Composition Map (basicmedical.com → new)

| Current page section (live) | New component | Source data |
|---|---|---|
| Home Hero carousel ("Stable Supply · Consistent Quality · Reliable Partnership") | `HeroCarousel` | Sanity `homeHero[]` |
| "About BASIC Medical" block with 3 stats (Global / R&D / Quality Certified) | `AboutSection` | Hardcoded + Sanity page singleton |
| Vietnam Factory + Indonesia Factory cards | `FactoriesSection` | Sanity `factory[]` |
| "Our Products & Services" (Medical / Non-medical) | `ProductsSection` | Sanity `productLine[]` |
| "Latest News & Updates" | `NewsSection` | Sanity `article` query (top 3) |
| Footer (4 entities + social + nav) | `Footer` | Hardcoded + Sanity `companyEntity[]` |
| About page — Story / Leadership / Values / Business Advantage / FAQ | `AboutPage` | Sanity `leadership`, `faq`, singleton content |
| Products page — 8 SKUs with features + certifications + "Request Quote" | `GloveSkuGrid` + `SkuCard` + `CertBadgeList` | Sanity `gloveProduct` + `certification` refs |
| Contact page — 2 factories + HubSpot form | `ContactPage` + `<HubSpotForm portalId="242572787" />` | Sanity `factory`, HubSpot |

---

## 7. Third-Party Integrations (Preserved)

| Service | ID | Where |
|---|---|---|
| Google Tag Manager | `GTM-TNGPR8KJ` | `layout.tsx` |
| HubSpot (forms) | Portal `242572787` | Contact form embed |
| HubSpot (chat) | — | Optional, check if live site has it |
| Social | Facebook `61578953051620`, LinkedIn `basic-medical` | Footer |

---

## 8. Environment Variables

```bash
# Sanity (required)
NEXT_PUBLIC_SANITY_PROJECT_ID=d3g4isoj
NEXT_PUBLIC_SANITY_DATASET=basicmedical
SANITY_API_TOKEN=<write token, for migrate.mjs only>

# Third-party (optional)
NEXT_PUBLIC_GTM_ID=GTM-TNGPR8KJ
NEXT_PUBLIC_HUBSPOT_PORTAL_ID=242572787

# Feature flags
NEXT_PUBLIC_ENABLE_THIRD_PARTY_IN_DEV=false
```

---

## 9. Execution Phases

| Phase | Deliverable | Status |
|---|---|---|
| **P0** | This document + scraping report | ✅ Done |
| **P1** | Scaffold: directory, Next.js init, Tailwind + brand colors, Sanity client, Header/Footer, build verified | 🔄 Current |
| **P2** | Sanity schema files + `migrate.mjs` (scrape basicmedical.com → seed Sanity) | ⏳ |
| **P3** | Home + About + Contact pages (pixel-match visual) | ⏳ |
| **P4** | Products (Basic Glove + SKU cards) + News (list + detail) | ⏳ |
| **P5** | SEO/AIEO: `sitemap.ts`, `robots.ts`, `llms.txt`, JSON-LD Organization/Product | ⏳ |
| **P6** | Local `pnpm dev` visual QA + screenshots | ⏳ |

---

## 10. Open Questions / Risks

- **`noindex` on live site**: intentional? (perhaps site was soft-launched) — new build will be indexable by default; confirm with Kevin before go-live.
- **Product images**: need high-res assets. Scraping will only get web-optimized thumbnails. May need direct file drop from BASIC marketing team.
- **HubSpot form IDs**: portal ID `242572787` known; individual `formId` values needed for each embed — will grep from live site during P3.
- **i18n future**: site has `?lang=en` but only EN is live. Schema will include `language` field to allow future ZH/ES additions without schema migration.
- **Domain cutover**: out of scope for this rebuild — code only. Production DNS/CDN switch planned for later phase.
