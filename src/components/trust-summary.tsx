import Link from "next/link";
import { STORE } from "@/lib/store";
import { formatSek } from "@/lib/format";

/**
 * One-line delivery + return reassurance placed near the buy button
 * on product pages and in the cart (Trust requirements).
 */
export function TrustSummary() {
  return (
    <div className="space-y-1 text-sm text-ink-soft">
      <p>
        Leverans {STORE.shipping.estimate} · fri frakt över{" "}
        {formatSek(STORE.shipping.freeThresholdSek)}
      </p>
      <p>
        {STORE.returns.withdrawalDays} dagars ångerrätt ·{" "}
        <Link href="/angerratt-retur" className="text-primary underline">
          fri retur
        </Link>
      </p>
    </div>
  );
}
