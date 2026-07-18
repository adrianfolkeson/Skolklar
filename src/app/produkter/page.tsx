import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { ProductGrid } from "@/components/product-card";
import { getAllProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Alla produkter",
  description:
    "Hela vårt sortiment inför skolstarten – ryggsäckar, pennfodral och vattenflaskor.",
};

export default async function ProductsPage() {
  const products = await getAllProducts();
  return (
    <Container className="py-12">
      <header className="mb-8 max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight">Alla produkter</h1>
        <p className="mt-2 text-ink-soft">
          Ett litet, noga utvalt sortiment inför skolstarten.
        </p>
      </header>
      <ProductGrid products={products} />
    </Container>
  );
}
