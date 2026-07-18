import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { Price } from "@/components/ui/price";
import { ProductGallery } from "@/components/product-gallery";
import { AddToCart } from "@/components/add-to-cart";
import { TrustSummary } from "@/components/trust-summary";
import { PaymentLogos } from "@/components/payment-logos";
import { Markdown } from "@/components/markdown";
import {
  getAllProducts,
  getCategory,
  getProduct,
  primaryImage,
} from "@/lib/products";

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};
  return {
    title: product.seo.title || product.name,
    description: product.seo.description || product.short,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const category = await getCategory(product.category);
  const inStock = product.stock === "in_stock";

  return (
    <Container className="py-10">
      <nav className="mb-6 text-sm text-ink-soft" aria-label="Brödsmulor">
        <Link href="/" className="hover:text-primary">
          Hem
        </Link>
        {category ? (
          <>
            {" / "}
            <Link
              href={`/kategori/${category.slug}`}
              className="hover:text-primary"
            >
              {category.name}
            </Link>
          </>
        ) : null}
        {" / "}
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery images={product.images} name={product.name} />

        <div className="space-y-6">
          <div className="space-y-3">
            <h1 className="text-3xl font-semibold tracking-tight">
              {product.name}
            </h1>
            <p className="text-ink-soft">{product.short}</p>
            <Price
              sek={product.price_sek}
              compareAt={product.compare_at_sek}
              size="lg"
            />
          </div>

          {/* Buy block with trust summary directly beside the CTA. */}
          <div className="space-y-4 rounded-[8px] border border-line bg-surface p-5">
            <AddToCart
              item={{
                slug: product.slug,
                name: product.name,
                price_sek: product.price_sek,
                image: primaryImage(product),
              }}
              disabled={!inStock}
            />
            <TrustSummary />
            <PaymentLogos />
          </div>

          <section aria-labelledby="beskrivning">
            <h2 id="beskrivning" className="mb-2 text-lg font-medium">
              Beskrivning
            </h2>
            <Markdown source={product.description_md} />
          </section>

          <section aria-labelledby="specifikation">
            <h2 id="specifikation" className="mb-2 text-lg font-medium">
              Specifikation
            </h2>
            <dl className="divide-y divide-line rounded-[8px] border border-line">
              {Object.entries(product.specs).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 px-4 py-2.5">
                  <dt className="text-sm text-ink-soft">{k}</dt>
                  <dd className="text-sm text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </Container>
  );
}
