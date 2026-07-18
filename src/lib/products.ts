import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";

/** Product schema — mirrors /content/products/<slug>.json (project.md). */
export type Product = {
  slug: string;
  name: string;
  category: string;
  price_sek: number;
  /** Only ever a genuine former price, otherwise null. */
  compare_at_sek: number | null;
  images: string[];
  short: string;
  description_md: string;
  specs: Record<string, string>;
  stock: "in_stock" | "out_of_stock" | "preorder";
  seo: { title: string; description: string };
};

export type Category = {
  slug: string;
  name: string;
  short: string;
};

const CONTENT = path.join(process.cwd(), "content");
const PRODUCTS_DIR = path.join(CONTENT, "products");

async function readJson<T>(file: string): Promise<T> {
  return JSON.parse(await fs.readFile(file, "utf8")) as T;
}

export async function getAllProducts(): Promise<Product[]> {
  const files = (await fs.readdir(PRODUCTS_DIR)).filter((f) =>
    f.endsWith(".json"),
  );
  const products = await Promise.all(
    files.map((f) => readJson<Product>(path.join(PRODUCTS_DIR, f))),
  );
  return products.sort((a, b) => a.name.localeCompare(b.name, "sv"));
}

export async function getProduct(slug: string): Promise<Product | null> {
  try {
    return await readJson<Product>(path.join(PRODUCTS_DIR, `${slug}.json`));
  } catch {
    return null;
  }
}

export async function getCategories(): Promise<Category[]> {
  return readJson<Category[]>(path.join(CONTENT, "categories.json"));
}

export async function getCategory(slug: string): Promise<Category | null> {
  const cats = await getCategories();
  return cats.find((c) => c.slug === slug) ?? null;
}

export async function getProductsByCategory(slug: string): Promise<Product[]> {
  const all = await getAllProducts();
  return all.filter((p) => p.category === slug);
}

/** First real image, or undefined → ProductImage renders a placeholder. */
export function primaryImage(p: Product): string | undefined {
  return p.images[0];
}
