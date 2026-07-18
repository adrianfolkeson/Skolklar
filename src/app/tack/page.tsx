import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { CartClear } from "@/components/cart-clear";
import { STORE } from "@/lib/store";

export const metadata: Metadata = {
  title: "Tack för din beställning",
  robots: { index: false },
};

export default function ThankYouPage() {
  return (
    <Container className="py-20 text-center">
      <CartClear />
      <div className="mx-auto max-w-xl space-y-4">
        <span className="text-4xl" aria-hidden>
          ✓
        </span>
        <h1 className="text-3xl font-semibold tracking-tight">
          Tack för din beställning
        </h1>
        <p className="text-ink-soft">
          Vi har tagit emot din order. En orderbekräftelse och kvitto skickas
          till din e-post från vår betalpartner. Har du frågor når du oss på{" "}
          <a
            href={`mailto:${STORE.email}`}
            className="text-primary underline"
          >
            {STORE.email}
          </a>
          .
        </p>
        <ButtonLink href="/produkter" variant="accent" className="mt-4">
          Fortsätt handla
        </ButtonLink>
      </div>
    </Container>
  );
}
