# project.md — [BUTIKSNAMN] · Swedish back-to-school store

> Save this file in the repo root. Add a one-line `CLAUDE.md` in the root containing:
> `Read project.md before doing anything. It is the source of truth for this project.`

## What this is

A Swedish e-commerce store selling a curated range of school supplies (skolstart). Launch target: **before week 33** (Swedish school start, mid-August). Multi-product from day one, but small and curated — quality over catalog size.

**The overriding goal is perceived professionalism and trust.** A brand-new store has zero reputation. Every design, copy, and technical decision must make the site read as an established, serious Swedish retailer — and never as a dropshipping one-pager. When in doubt, choose the boring, credible option.

## Stack

- Next.js (latest, App Router), TypeScript strict, Tailwind CSS
- No CMS, no database in v1. Product catalog = flat files:
  - `/content/products/<slug>.json` (one file per product)
  - `/content/categories.json`
  - `/public/products/<slug>/` for images (WebP, via `next/image`)
- Cart: client-side, persisted in `localStorage`
- Payments: **Stripe Checkout** with card + **Klarna** enabled (Klarna is non-negotiable for Swedish trust). Order confirmation via Stripe webhook + Stripe receipt emails in v1.
- Hosting: Vercel. Analytics: cookie-free (Vercel Analytics or Plausible) so the cookie banner can stay minimal or disappear entirely.
- Env: `.env.local` with `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `NEXT_PUBLIC_SITE_URL`

## Market, language, pricing

- Swedish market only. `sv-SE` locale, SEK, whole kronor.
- All consumer prices **include 25% moms** and say so ("inkl. moms") — legal requirement for B2C.
- **All copy in idiomatic Swedish.** Machine-translated or anglicism-heavy Swedish is the #1 scam signal in Swedish e-com and a launch blocker. Concrete, benefit-first, calm tone. No hype words ("REA!!", "chockpris"), no exclamation marks in body copy.

## Trust requirements (launch blockers)

Footer on every page: legal name **Aurora Ecom AB**, org.nr `TODO-ADRIAN`, contact email, postal address, and links to every policy page.

Policy/info pages (generate solid Swedish drafts, tag every legal claim `TODO-ADRIAN` for review):

- `/kopvillkor` — Köpvillkor
- `/angerratt-retur` — 14 dagars ångerrätt (distansavtalslagen) + returprocess + 3 års reklamationsrätt (konsumentköplagen)
- `/integritetspolicy` — GDPR
- `/leverans` — carrier, delivery time, cost, free-shipping threshold
- `/kontakt` — email + promised response time
- `/om-oss` — real story, no stock-photo "team"

On product pages and in cart: payment logos (Klarna, Visa, Mastercard), delivery estimate, and a one-line return summary **near the buy button**.

**Never, under any circumstances:** fake countdown timers, invented reviews or testimonials, fake "12 personer tittar på detta", inflated compare-at prices. These read as scam patterns to Swedish shoppers and false ones are illegal under marknadsföringslagen. A reviews section ships only once real reviews exist.

## Design system

Professional and calm. Conventional e-commerce patterns executed with unusual precision — trust comes from familiarity plus polish, not novelty.

- Typography-led. One well-chosen sans family (e.g. a neutral grotesque with real weights), tight headings, roomy body line-height. Type hierarchy does the work; decoration does not.
- Palette: near-white background, ink-dark text, one deep primary (e.g. dark blue-green), one accent used only for CTAs. Explicitly avoid the current AI-default looks: cream background + serif + terracotta (#D97757-ish), near-black + acid green, and broadsheet hairline-everything. Also avoid discount-red everywhere.
- 8pt spacing grid, `max-w-6xl` content width, generous whitespace.
- Product cards: fixed aspect ratio, neutral image backgrounds, hairline borders, no shadow soup.
- Motion: minimal — subtle hover states only. Respect `prefers-reduced-motion`.
- One quiet signature element is allowed (e.g. a distinctive seasonal skolstart hero treatment); everything else stays disciplined.
- Quality floor: responsive to 360px, visible keyboard focus, alt text on all images, no layout shift.
- Performance is a trust feature: `next/image` everywhere, target LCP < 2.0s on 4G.
- Placeholder images must be clearly labeled placeholders until real photos exist — never fake-real.

## Information architecture

- `/` — seasonal skolstart hero, category tiles, featured products, USP row (snabb leverans · 14 dagars ångerrätt · Klarna)
- `/kategori/[slug]` — product grid, simple category filter
- `/produkt/[slug]` — image gallery, price inkl. moms, spec list, delivery + return summary, buy CTA
- `/varukorg` — cart
- Checkout — Stripe Checkout redirect → `/tack`
- Policy pages per above

## Product data schema

`/content/products/<slug>.json`:

```json
{
  "slug": "ryggsack-klassisk-20l",
  "name": "Klassisk ryggsäck 20 l",
  "category": "ryggsackar",
  "price_sek": 499,
  "compare_at_sek": null,
  "images": ["/products/ryggsack-klassisk-20l/1.webp"],
  "short": "Slitstark skolryggsäck med vadderat datorfack.",
  "description_md": "Markdown, Swedish, benefits-first.",
  "specs": { "Volym": "20 l", "Material": "Återvunnen polyester" },
  "stock": "in_stock",
  "seo": { "title": "", "description": "" }
}
```

`compare_at_sek` may only hold a price the product has genuinely been sold at.

## Add-product workflow

Create a project skill at `.claude/skills/add-product/SKILL.md` (invoked as `/add-product`; `.claude/commands/add-product.md` is the legacy fallback). When invoked with pasted product info (name, price, category, specs, image files or URLs), it must:

1. Ask once for any missing required fields — then proceed.
2. Create the product JSON per the schema, writing idiomatic Swedish `short`, `description_md`, and SEO fields in the store's tone.
3. Process images to WebP at correct sizes into `/public/products/<slug>/`.
4. Add the category to `categories.json` if new.
5. Run `npm run build`, fix anything broken, and output the local product URL.

Adding a product must never require touching component code.

## Conventions

- Server components by default; client islands only for cart, gallery, mobile nav.
- Small components, no premature abstraction.
- Conventional commits, one commit per completed step.
- Anything needing human input is tagged `TODO-ADRIAN` and listed at the end of each session.

## Not in v1

Customer accounts, search, discount codes, English version, blog, CMS, reviews (until real ones exist).
