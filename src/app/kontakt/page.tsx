import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { STORE } from "@/lib/store";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Kontakta vår kundtjänst.",
};

export default function KontaktPage() {
  return (
    <LegalPage
      title="Kontakt"
      intro="Vi finns här om du har frågor om din order, våra produkter eller något annat."
    >
      <h2>Kundtjänst</h2>
      <p>
        E-post: <a href={`mailto:${STORE.email}`}>{STORE.email}</a>
        <br />
        Vi svarar {STORE.responseTime}.
      </p>

      <h2>Företagsuppgifter</h2>
      <p>
        <strong>{STORE.legalName}</strong>
        <br />
        Org.nr {STORE.orgNr}
        <br />
        {STORE.address.line1}
        <br />
        {STORE.address.zip} {STORE.address.city}
        <br />
        {STORE.address.country}
      </p>
      <p>TODO-ADRIAN: fyll i verkliga kontakt- och företagsuppgifter.</p>
    </LegalPage>
  );
}
