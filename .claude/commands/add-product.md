Add a product to the store. This is the legacy fallback for the
`add-product` skill — follow `.claude/skills/add-product/SKILL.md` exactly.

Given pasted product info (name, price, category, specs, image files or URLs):

1. Ask once for any missing required field (name, price_sek, category), then proceed.
2. Create `content/products/<slug>.json` per the schema in project.md, with
   idiomatic Swedish `short`, `description_md`, and SEO fields in the store's tone.
3. Process any images to WebP into `public/products/<slug>/` (max 1200px long edge).
4. Add the category to `content/categories.json` if it is new.
5. Run `npm run build`, fix anything broken, and output
   `http://localhost:3000/produkt/<slug>`.

Never invent a `compare_at_sek` anchor. Use `images: []` when no real photo exists.
