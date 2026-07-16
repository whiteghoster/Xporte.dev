# Xporte — Next.js rebuild

A rebuild of the original single-file HTML/JS prototype as a production-shaped
Next.js 14 (App Router) app: server-rendered pages, a real data layer, input
validation, security headers, responsive layout, Unsplash imagery via
`next/image`, and full SEO metadata.

## Getting started

```bash
npm install
cp .env.example .env      # fill in values (all optional for local dev)
npm run dev
```

Open http://localhost:3000. No database is required to run locally — see
**Data layer** below.

## Project structure

```
app/                  Routes (App Router). Each route is a Server Component
                       by default, fetching data through lib/repository.ts.
  api/rfq/route.ts     JSON API for RFQ submission (mirrors the server action)
  rfq/actions.ts       Server Action used by the in-app RFQ form
  sitemap.ts           Dynamic sitemap.xml
  robots.ts            Dynamic robots.txt
components/            Client + presentational components
lib/
  data/*.ts             Seed data (server-only, in-memory "table")
  repository.ts         THE data-access boundary — see below
  validations.ts         zod schemas — THE input-validation boundary
  rate-limit.ts           Naive in-memory rate limiter for the RFQ endpoints
  unsplash.ts             Image URL helper + optional live Unsplash search
  types.ts                Shared TypeScript domain types
prisma/schema.prisma     Reference schema for swapping in a real Postgres DB
```

## Data layer

`lib/repository.ts` is the **only** module that touches raw data. Every page,
component, and API route calls functions like `getAllProducts()` or
`createRfq()` — never the seed arrays in `lib/data/` directly. That single
seam is what makes it possible to swap the in-memory arrays for a real
database without touching a single page:

1. `npm run db:push` after setting `DATABASE_URL` in `.env` (see
   `prisma/schema.prisma`, which already mirrors the current shape).
2. Replace the function bodies in `lib/repository.ts` with the equivalent
   `prisma.product.findMany()` / `prisma.rfq.create()` calls.
3. Nothing else changes — pages and components only ever imported the
   repository's function signatures.

The in-memory RFQ store and the rate limiter are process-local: fine for a
single Node server or local dev, but they reset on redeploy and aren't shared
across serverless instances. The README comments in `lib/repository.ts` and
`lib/rate-limit.ts` point at the swap-in (Postgres, Upstash Redis).

## Security

- **Validation boundary**: `lib/validations.ts` defines zod schemas for every
  piece of user input (currently just the RFQ form). Enum fields (sector,
  incoterm, payment terms) are whitelisted rather than free text; all
  free-text fields have hard length caps; email is RFC-validated.
- **Server-side re-validation**: both the Server Action (`app/rfq/actions.ts`)
  and the JSON API route (`app/api/rfq/route.ts`) re-run `rfqSchema.parse()`
  against the raw request — client-side validation is a UX nicety only, never
  trusted.
- **`server-only` imports**: `lib/repository.ts`, `lib/data/*.ts`, and
  `lib/unsplash.ts` all import the `server-only` package. If any of them are
  ever imported from a Client Component, the build fails instead of quietly
  shipping the full dataset (or an API key) to the browser bundle.
- **Secrets**: `UNSPLASH_ACCESS_KEY`, `DATABASE_URL`, and `RFQ_WEBHOOK_SECRET`
  are server-only env vars (no `NEXT_PUBLIC_` prefix), so Next never inlines
  them into client JS.
- **Honeypot + rate limiting**: the RFQ form has a hidden `website` field —
  any bot that fills it out is silently dropped. Both submission paths are
  additionally rate-limited per IP (`lib/rate-limit.ts`).
- **CSRF**: the in-app form uses a Next.js Server Action, which Next
  protects by checking the request's `Origin` header against the
  deployment's own origin before running the action.
- **Security headers**: `next.config.mjs` sets a Content-Security-Policy,
  `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`,
  `Referrer-Policy`, `Permissions-Policy`, and HSTS on every response, and
  disables the `X-Powered-By` header.
- **XSS**: all dynamic content is rendered through JSX (auto-escaped). The
  only two `dangerouslySetInnerHTML` uses are JSON-LD `<script>` tags
  serializing server-controlled objects via `JSON.stringify`, never raw user
  input.

## SEO

- Per-page `generateMetadata` (title, description, canonical, Open Graph) for
  product and supplier detail pages; static `metadata` exports elsewhere.
  `app/layout.tsx` sets the site-wide defaults and title template.
- `app/sitemap.ts` and `app/robots.ts` generate `sitemap.xml` and
  `robots.txt` from the live product/supplier data — no manual upkeep.
- JSON-LD structured data: `Organization` (layout), `Product` (product
  detail), `LocalBusiness` (supplier detail).
- Product/supplier listing pages are filterable via URL search params
  (`/products?category=...`, `/suppliers?sector=...`) instead of client-only
  state, so filtered views are crawlable and linkable.
- The RFQ and "My RFQs" pages are marked `robots: { index: false }` — they're
  account-scoped workflows with no unique content to rank.
- All images have descriptive `alt` text; headings follow a single `h1` per
  page with a logical `h2`/`h3` hierarchy.

## Images

Product, supplier, and sector imagery uses the same curated Unsplash photos
as the original prototype, now served through `next/image` (automatic
resizing, lazy-loading below the fold, `sizes` hints, `AVIF`/`WebP`).
`lib/unsplash.ts` also exposes `searchUnsplash()`, an optional live lookup
against the Unsplash API for cases where you want fresh images by keyword
(e.g. a rotating hero) — it's inert until you set `UNSPLASH_ACCESS_KEY`, and
falls back to the static curated set on any failure.

## Responsiveness

Every page is built mobile-first with Tailwind breakpoints (`sm`, `lg`): a
collapsing hamburger nav (`components/Header.tsx`), stacking grids for
product/supplier cards, and a single-column RFQ form on small screens. The
design tokens (colors, type scale, radii) in `tailwind.config.ts` mirror the
original site's CSS variables.

## What's intentionally out of scope

- File upload for RFQ tech packs is a UI affordance only — wiring it to real
  object storage (S3/R2) is a follow-up once you've picked a provider.
- Authentication/accounts: "My RFQs" currently shows all RFQs in the store.
  Scoping it to a signed-in buyer needs an auth layer (e.g. NextAuth/Clerk),
  plus a `buyerId` column on the `Rfq` model.
