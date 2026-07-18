import { Container } from "@/components/ui/container";
import { USPS } from "@/lib/store";

/** Trust strip: snabb leverans · 14 dagars ångerrätt · Klarna. */
export function UspRow() {
  return (
    <section className="border-y border-line bg-surface">
      <Container className="grid grid-cols-1 gap-4 py-4 sm:grid-cols-3">
        {USPS.map((u) => (
          <div key={u.title} className="flex items-center gap-3">
            <span
              aria-hidden
              className="h-2 w-2 shrink-0 rounded-full bg-primary"
            />
            <div>
              <p className="text-sm font-medium text-ink">{u.title}</p>
              <p className="text-xs text-ink-soft">{u.detail}</p>
            </div>
          </div>
        ))}
      </Container>
    </section>
  );
}
