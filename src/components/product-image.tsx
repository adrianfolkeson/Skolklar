import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * Product image with a fixed aspect ratio and neutral background.
 * When no real photo exists yet (`src` undefined) we render a clearly
 * labelled placeholder — never a fake-real stock image (project.md).
 */
export function ProductImage({
  src,
  alt,
  priority,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  className,
}: {
  src?: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-square w-full overflow-hidden rounded-[8px] border border-line bg-[#f1f2ee]",
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-1 text-ink-soft"
          aria-label={`Platshållarbild: ${alt}`}
        >
          <span className="rounded-full border border-line bg-surface px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide">
            Platshållare
          </span>
          <span className="px-4 text-center text-xs">{alt}</span>
        </div>
      )}
    </div>
  );
}
