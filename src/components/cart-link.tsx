"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

/** Header cart link with a live item count from localStorage. */
export function CartLink() {
  const { totalQty, ready } = useCart();
  return (
    <Link
      href="/varukorg"
      className="relative inline-flex items-center gap-2 rounded-[6px] px-3 py-2 text-sm font-medium text-ink hover:text-primary"
      aria-label={`Varukorg${ready && totalQty > 0 ? `, ${totalQty} varor` : ""}`}
    >
      <span aria-hidden>🛒</span>
      <span className="hidden sm:inline">Varukorg</span>
      {ready && totalQty > 0 ? (
        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-semibold text-white">
          {totalQty}
        </span>
      ) : null}
    </Link>
  );
}
