import Link from "next/link";
import { ProductImage } from "@/components/product-image";
import { Price } from "@/components/ui/price";
import { primaryImage, type Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/produkt/${product.slug}`}
      className="group flex flex-col rounded-[8px] focus-visible:outline-2"
    >
      <ProductImage
        src={primaryImage(product)}
        alt={product.name}
        className="transition-colors group-hover:border-primary"
      />
      <div className="mt-3 flex flex-col gap-1">
        <h3 className="text-sm font-medium text-ink group-hover:text-primary">
          {product.name}
        </h3>
        <p className="line-clamp-2 text-sm text-ink-soft">{product.short}</p>
        <Price
          sek={product.price_sek}
          compareAt={product.compare_at_sek}
          className="mt-1"
        />
      </div>
    </Link>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </div>
  );
}
