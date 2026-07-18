---
name: add-product
description: Add a product to the store from pasted product info (name, price, category, specs, images). Creates the product JSON, processes images to WebP, updates categories, and verifies the build. Invoke as /add-product.
---

# add-product

Add a single product to the flat-file catalog without touching component code.
Read `project.md` (Product data schema + Add-product workflow) before starting.

## Inputs (from the user's message)

Required: `name`, `price_sek` (whole SEK, incl. moms), `category`.
Optional: `specs`, `short`, `description`, `compare_at_sek`, image files or URLs.

## Steps

1. **Collect missing required fields.** If `name`, `price_sek`, or `category`
   is missing, ask once for all of them together, then proceed. Do not
   re-prompt repeatedly.

2. **Derive the slug.** Lowercase the name, replace Swedish characters
   (å→a, ä→a, ö→o), spaces→`-`, strip other punctuation. Confirm
   `content/products/<slug>.json` does not already exist (pick a suffix if it
   does).

3. **Write the product JSON** at `content/products/<slug>.json` following the
   schema exactly:
   - `short`: one benefit-first sentence, idiomatic Swedish, calm tone.
   - `description_md`: 1–2 short paragraphs + a `- ` bullet list of benefits.
     No hype words, no exclamation marks.
   - `specs`: object of Swedish label → value.
   - `compare_at_sek`: `null` unless the user confirms it is a genuine former
     price (never invent an anchor — illegal and a scam signal).
   - `stock`: `"in_stock"` unless told otherwise.
   - `seo.title` (≤ ~60 chars) and `seo.description` (≤ ~155 chars), Swedish,
     in the store's tone.
   - `images`: the WebP paths from step 4, or `[]` if no real photo exists yet
     (the UI renders a labelled placeholder — never fake-real imagery).

4. **Process images** into `public/products/<slug>/` as WebP, if provided:
   - Save/download sources to a temp dir.
   - Convert + resize to max 1200px on the long edge, e.g. with sharp:
     ```bash
     npx --yes sharp-cli -i <src> -o public/products/<slug>/1.webp resize 1200 1200 --fit inside --withoutEnlargement
     ```
     (Fallback on macOS: `sips -s format webp` — quality is lower.)
   - Number files `1.webp`, `2.webp`, … and list them in `images`.

5. **Update `content/categories.json`** if the category is new: add
   `{ slug, name, short }` with an idiomatic Swedish `short`. Reuse the exact
   existing slug if the category already exists.

6. **Verify:** run `npm run build`. Fix any error introduced by this change.
   Then output the local product URL: `http://localhost:3000/produkt/<slug>`.

## Output

Report: created/edited files, the slug, whether a category was added, image
count, build result, and the product URL. Tag anything needing the owner
(e.g. missing real photos, uncertain compare-at price) as `TODO-ADRIAN`.
