import Link from "next/link";
import { Container } from "@/components/ui/container";
import { PaymentLogos } from "@/components/payment-logos";
import { Wordmark } from "@/components/wordmark";
import { POLICY_LINKS } from "@/lib/links";
import { STORE } from "@/lib/store";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <Container className="grid grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* Company / legal identity */}
        <div className="space-y-2">
          <Wordmark className="h-6 text-primary" />
          <address className="text-sm not-italic text-ink-soft">
            {STORE.legalName}
            <br />
            Org.nr {STORE.orgNr}
            <br />
            {STORE.address.line1}
            <br />
            {STORE.address.zip} {STORE.address.city}
            <br />
            {STORE.address.country}
          </address>
        </div>

        {/* Customer service */}
        <div className="space-y-2">
          <p className="text-sm font-semibold text-ink">Kundtjänst</p>
          <ul className="space-y-1 text-sm text-ink-soft">
            <li>
              <a
                href={`mailto:${STORE.email}`}
                className="hover:text-primary"
              >
                {STORE.email}
              </a>
            </li>
            <li>Svar {STORE.responseTime}</li>
          </ul>
        </div>

        {/* Policy pages */}
        <div className="space-y-2">
          <p className="text-sm font-semibold text-ink">Information</p>
          <ul className="space-y-1 text-sm text-ink-soft">
            {POLICY_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Payment */}
        <div className="space-y-2">
          <p className="text-sm font-semibold text-ink">Betalsätt</p>
          <PaymentLogos />
          <p className="text-xs text-ink-soft">
            Trygg betalning via Klarna och kort. Alla priser inkl. moms.
          </p>
        </div>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col gap-1 py-4 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {STORE.legalName}. Alla rättigheter
            förbehållna.
          </p>
          <p>Priser i SEK inkl. 25 % moms.</p>
        </Container>
      </div>
    </footer>
  );
}
