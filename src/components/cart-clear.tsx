"use client";

import { useEffect } from "react";
import { useCart } from "@/lib/cart";

/** Empties the cart once, after a completed checkout. */
export function CartClear() {
  const { clear } = useCart();
  useEffect(() => {
    clear();
  }, [clear]);
  return null;
}
