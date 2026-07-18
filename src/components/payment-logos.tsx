import { cn } from "@/lib/cn";

/**
 * Text-based payment marks. Kept as neutral labelled chips rather than
 * embedding official brand artwork we don't have rights/files for yet.
 * TODO-ADRIAN: swap for official Klarna/Visa/Mastercard logo assets.
 */
const METHODS = ["Klarna", "Visa", "Mastercard"] as const;

export function PaymentLogos({ className }: { className?: string }) {
  return (
    <ul
      className={cn("flex flex-wrap items-center gap-2", className)}
      aria-label="Betalsätt"
    >
      {METHODS.map((m) => (
        <li
          key={m}
          className="rounded border border-line bg-surface px-2 py-1 text-xs font-medium text-ink-soft"
        >
          {m}
        </li>
      ))}
    </ul>
  );
}
