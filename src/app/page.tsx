import Link from "next/link";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { ProductGrid } from "@/components/product-card";
import { UspRow } from "@/components/usp-row";
import { getAllProducts, getCategories } from "@/lib/products";
import { STORE } from "@/lib/store";

export default async function HomePage() {
  const [categories, products] = await Promise.all([
    getCategories(),
    getAllProducts(),
  ]);
  const featured = products.slice(0, 4);

  return (
    <>
      {/* Seasonal skolstart hero — the one quiet signature element. */}
      <section className="border-b border-line bg-primary text-white">
        <Container className="grid gap-8 py-16 lg:grid-cols-2 lg:items-center lg:py-24">
          <div className="space-y-6">
            <span className="inline-block rounded-full border border-white/25 px-3 py-1 text-xs font-medium uppercase tracking-wide text-accent">
              Inför skolstarten
            </span>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              {STORE.tagline}
            </h1>
            <p className="max-w-md text-white/80">
              En liten, handplockad kollektion av ryggsäckar, pennfodral och
              tillbehör som håller hela läsåret. Snabb leverans och trygg
              betalning med Klarna.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/produkter" variant="accent" size="lg">
                Handla skolstart
              </ButtonLink>
              <ButtonLink
                href="/om-oss"
                variant="outline"
                size="lg"
                className="border-white/30 bg-transparent text-white hover:border-white hover:text-white"
              >
                Om oss
              </ButtonLink>
            </div>
          </div>
          <div
            aria-hidden
            className="hidden aspect-[4/3] items-end justify-center rounded-[8px] border border-white/15 bg-white/5 lg:flex"
          >
            <span className="mb-6 text-sm text-white/50">
              Platshållare – säsongsbild skolstart
            </span>
          </div>
        </Container>
      </section>

      <UspRow />

      {/* Category tiles */}
      <Container className="py-14">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">Kategorier</h2>
          <Link href="/produkter" className="text-sm text-primary underline">
            Se alla produkter
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/kategori/${c.slug}`}
              className="group flex flex-col justify-between rounded-[8px] border border-line bg-surface p-6 transition-colors hover:border-primary"
            >
              <h3 className="text-lg font-medium text-ink group-hover:text-primary">
                {c.name}
              </h3>
              <p className="mt-2 text-sm text-ink-soft">{c.short}</p>
              <span className="mt-4 text-sm font-medium text-primary">
                Utforska →
              </span>
            </Link>
          ))}
        </div>
      </Container>

      {/* Featured products */}
      <Container className="pb-16">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">
            Utvalda produkter
          </h2>
        </div>
        <ProductGrid products={featured} />
      </Container>
    </>
  );
}
