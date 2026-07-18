# Skolklar

Swedish back-to-school store — _Bli skolklar._ Built with Next.js (App Router),
TypeScript, Tailwind CSS. Catalog is flat-file (`/content`), cart is client-side,
payments via Stripe Checkout (card + Klarna). See `project.md` for the full spec.

## Develop

```bash
cp .env.example .env.local   # fill in Stripe TEST keys (never commit real secrets)
npm install
npm run dev                  # http://localhost:3000
```

## Build

```bash
npm run build
npm run lint
```

## Add a product

Run `/add-product` (see `.claude/skills/add-product/SKILL.md`) — never touch
component code to add catalog items.

## Structure

- `content/products/<slug>.json`, `content/categories.json` — catalog
- `public/products/<slug>/` — product images (WebP)
- `src/lib/store.ts` — brand, legal and commercial config (source of truth)
- `branding/` — wordmark options
- Icons/OG: `src/app/icon.svg`, `apple-icon.tsx`, `opengraph-image.tsx`

Items needing owner input are tagged `TODO-ADRIAN`.
