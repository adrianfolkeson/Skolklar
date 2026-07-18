"use client";

import { useState } from "react";
import { ProductImage } from "@/components/product-image";

/** Image gallery with thumbnail selection. Falls back to a placeholder. */
export function ProductGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [active, setActive] = useState(0);
  const current = images[active];

  return (
    <div className="space-y-3">
      <ProductImage
        src={current}
        alt={name}
        priority
        sizes="(min-width: 1024px) 50vw, 100vw"
      />
      {images.length > 1 ? (
        <div className="flex gap-2">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Visa bild ${i + 1}`}
              aria-current={i === active}
              className={
                "relative h-16 w-16 overflow-hidden rounded-[6px] border " +
                (i === active ? "border-primary" : "border-line")
              }
            >
              <ProductImage src={src} alt="" sizes="64px" className="rounded-none border-0" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
