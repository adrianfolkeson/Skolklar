import { cn } from "@/lib/cn";

/**
 * Skolklar wordmark — Option 2 (subtle checkmark motif).
 * Text uses currentColor so callers set it via `text-*`; the accent tick
 * under "klar" is fixed to the honey accent. viewBox keeps alignment stable
 * regardless of surrounding layout.
 */
export function Wordmark({
  className,
  title = "Skolklar",
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 340 80"
      className={cn("h-7 w-auto", className)}
      role="img"
      aria-label={title}
    >
      <text
        x="0"
        y="50"
        fontFamily="var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif"
        fontSize="52"
        fontWeight="600"
        letterSpacing="-1.4"
        fill="currentColor"
      >
        Skolklar
      </text>
      <path
        d="M132 64 L246 64 L272 44"
        fill="none"
        stroke="#c0862b"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
