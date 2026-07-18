"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button, ButtonLink } from "@/components/ui/button";
import { ProductImage } from "@/components/product-image";
import { TrustSummary } from "@/components/trust-summary";
import { PaymentLogos } from "@/components/payment-logos";
import { useCart } from "@/lib/cart";
import { formatSek } from "@/lib/format";
import { STORE } from "@/lib/store";

export default function CartPage() {
  const { items, ready, totalSek, setQty, remove } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const freeShipping = totalSek >= STORE.shipping.freeThresholdSek;
  const shipping = items.length === 0 || freeShipping ? 0 : STORE.shipping.flatFeeSek;
  const grandTotal = totalSek + shipping;

  async function checkout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ slug: i.slug, qty: i.qty })),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.error ?? "Kunde inte starta betalningen.");
      }
      window.location.href = data.url;
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Något gick fel. Försök igen.",
      );
      setLoading(false);
    }
  }

  if (!ready) {
    return (
      <Container className="py-16">
        <p className="text-ink-soft">Laddar varukorg…</p>
      </Container>
    );
  }

  if (items.length === 0) {
    return (
      <Container className="py-16 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">
          Din varukorg är tom
        </h1>
        <p className="mt-2 text-ink-soft">
          Utforska vårt sortiment inför skolstarten.
        </p>
        <ButtonLink href="/produkter" className="mt-6" variant="accent">
          Till produkterna
        </ButtonLink>
      </Container>
    );
  }

  return (
    <Container className="py-12">
      <h1 className="mb-8 text-3xl font-semibold tracking-tight">Varukorg</h1>

      <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
        <ul className="divide-y divide-line">
          {items.map((item) => (
            <li key={item.slug} className="flex gap-4 py-4">
              <div className="h-24 w-24 shrink-0">
                <ProductImage src={item.image} alt={item.name} sizes="96px" />
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex justify-between gap-4">
                  <Link
                    href={`/produkt/${item.slug}`}
                    className="font-medium hover:text-primary"
                  >
                    {item.name}
                  </Link>
                  <span className="font-medium">
                    {formatSek(item.price_sek * item.qty)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <label htmlFor={`qty-${item.slug}`} className="sr-only">
                      Antal av {item.name}
                    </label>
                    <input
                      id={`qty-${item.slug}`}
                      type="number"
                      min={1}
                      value={item.qty}
                      onChange={(e) =>
                        setQty(item.slug, Number(e.target.value) || 1)
                      }
                      className="h-9 w-16 rounded-[6px] border border-line bg-surface px-2 text-sm"
                    />
                    <span className="text-xs text-ink-soft">
                      {formatSek(item.price_sek)} / st
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(item.slug)}
                    className="text-sm text-ink-soft underline hover:text-ink"
                  >
                    Ta bort
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Order summary */}
        <aside className="h-fit space-y-4 rounded-[8px] border border-line bg-surface p-6">
          <h2 className="text-lg font-medium">Sammanfattning</h2>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-soft">Delsumma</dt>
              <dd>{formatSek(totalSek)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-soft">Frakt</dt>
              <dd>{shipping === 0 ? "Fri" : formatSek(shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-2 text-base font-semibold">
              <dt>Att betala</dt>
              <dd>{formatSek(grandTotal)}</dd>
            </div>
            <p className="text-xs text-ink-soft">Inkl. 25 % moms.</p>
          </dl>

          {!freeShipping ? (
            <p className="text-xs text-ink-soft">
              Fri frakt över {formatSek(STORE.shipping.freeThresholdSek)} –{" "}
              handla för {formatSek(STORE.shipping.freeThresholdSek - totalSek)}{" "}
              till.
            </p>
          ) : null}

          <Button onClick={checkout} disabled={loading} className="w-full">
            {loading ? "Går till kassan…" : "Till kassan"}
          </Button>
          {error ? (
            <p className="text-sm text-red-700" role="alert">
              {error}
            </p>
          ) : null}

          <TrustSummary />
          <PaymentLogos />
        </aside>
      </div>
    </Container>
  );
}
