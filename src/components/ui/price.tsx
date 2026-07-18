import { formatSek } from "@/lib/format";
import { cn } from "@/lib/cn";

/**
 * Price incl. moms. `compareAt` is only ever a genuine former price
 * (enforced upstream in the product schema) — never an invented anchor.
 */
export function Price({
  sek,
  compareAt,
  size = "md",
  className,
}: {
  sek: number;
  compareAt?: number | null;
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <div className={cn("flex items-baseline gap-2", className)}>
      <span
        className={cn(
          "font-semibold tracking-tight text-ink",
          size === "lg" ? "text-2xl" : "text-base",
        )}
      >
        {formatSek(sek)}
      </span>
      {compareAt && compareAt > sek ? (
        <span className="text-sm text-ink-soft line-through">
          {formatSek(compareAt)}
        </span>
      ) : null}
      <span className="text-xs text-ink-soft">inkl. moms</span>
    </div>
  );
}
