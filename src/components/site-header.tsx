import Link from "next/link";
import { Container } from "@/components/ui/container";
import { CartLink } from "@/components/cart-link";
import { MobileNav } from "@/components/mobile-nav";
import { Wordmark } from "@/components/wordmark";
import { getCategories } from "@/lib/products";

export async function SiteHeader() {
  const categories = await getCategories();
  const navItems = [
    { href: "/produkter", label: "Alla produkter" },
    ...categories.map((c) => ({ href: `/kategori/${c.slug}`, label: c.name })),
  ];

  return (
    <header className="relative sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="Skolklar — till startsidan"
          className="text-primary"
        >
          <Wordmark />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-[6px] px-3 py-2 text-sm font-medium text-ink hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <CartLink />
          <MobileNav items={navItems} />
        </div>
      </Container>
    </header>
  );
}
