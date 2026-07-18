"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCart, type CartItem } from "@/lib/cart";

/** Buy button — adds the product to the localStorage cart. */
export function AddToCart({
  item,
  disabled,
}: {
  item: Omit<CartItem, "qty">;
  disabled?: boolean;
}) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    add(item);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  }

  return (
    <Button
      onClick={handleAdd}
      size="lg"
      className="w-full sm:w-auto"
      disabled={disabled}
      aria-live="polite"
    >
      {disabled ? "Slut i lager" : added ? "Tillagd i varukorgen ✓" : "Lägg i varukorg"}
    </Button>
  );
}
