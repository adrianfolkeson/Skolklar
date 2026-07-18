import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { ProductGrid } from "@/components/product-card";
import { cn } from "@/lib/cn";
import {
  getCategories,
  getCategory,
  getProductsByCategory,
} from "@/lib/products";

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategory(slug);
  if (!category) return {};
  return { title: category.name, description: category.short };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [category, categories, products] = await Promise.all([
    getCategory(slug),
    getCategories(),
    getProductsByCategory(slug),
  ]);

  if (!category) notFound();

  return (
    <Container className="py-12">
      <header className="mb-6 max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight">
          {category.name}
        </h1>
        <p className="mt-2 text-ink-soft">{category.short}</p>
      </header>

      {/* Simple category filter */}
      <nav className="mb-8 flex flex-wrap gap-2" aria-label="Kategorier">
        <Link
          href="/produkter"
          className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-ink-soft hover:border-primary hover:text-primary"
        >
          Alla
        </Link>
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/kategori/${c.slug}`}
            aria-current={c.slug === slug ? "page" : undefined}
            className={cn(
              "rounded-full border px-3 py-1.5 text-sm",
              c.slug === slug
                ? "border-primary bg-primary text-white"
                : "border-line bg-surface text-ink-soft hover:border-primary hover:text-primary",
            )}
          >
            {c.name}
          </Link>
        ))}
      </nav>

      {products.length > 0 ? (
        <ProductGrid products={products} />
      ) : (
        <p className="text-ink-soft">Inga produkter i denna kategori ännu.</p>
      )}
    </Container>
  );
}
