import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { STORE } from "@/lib/store";
import { formatSek } from "@/lib/format";

export const metadata: Metadata = {
  title: "Köpvillkor",
  description: "Allmänna villkor för köp hos oss.",
};

export default function KopvillkorPage() {
  return (
    <LegalPage
      title="Köpvillkor"
      intro="Dessa villkor gäller för köp på vår webbplats. Läs igenom dem innan du handlar. TODO-ADRIAN: låt jurist granska hela texten före lansering."
    >
      <h2>Om oss</h2>
      <p>
        Webbplatsen drivs av <strong>{STORE.legalName}</strong>, org.nr{" "}
        {STORE.orgNr}, med adress {STORE.address.line1}, {STORE.address.zip}{" "}
        {STORE.address.city}. Du når oss på{" "}
        <a href={`mailto:${STORE.email}`}>{STORE.email}</a>.
      </p>

      <h2>Priser</h2>
      <p>
        Alla priser anges i svenska kronor och inkluderar moms (25 %). Vi
        reserverar oss för eventuella pris- och skrivfel. Fraktkostnad
        tillkommer enligt vad som anges i kassan; fri frakt vid köp över{" "}
        {formatSek(STORE.shipping.freeThresholdSek)}.
      </p>

      <h2>Beställning och avtal</h2>
      <p>
        Avtal om köp ingås när vi bekräftar din beställning. Bekräftelse och
        kvitto skickas till den e-postadress du anger i kassan. TODO-ADRIAN:
        bekräfta orderflödet mot vald betalpartner.
      </p>

      <h2>Betalning</h2>
      <p>
        Betalning sker tryggt via vår betalpartner. Du kan betala med kort
        eller med Klarna (faktura, delbetalning eller kort). Villkoren för
        Klarna framgår i kassan.
      </p>

      <h2>Leverans</h2>
      <p>
        Vi levererar inom Sverige med {STORE.shipping.carrier}. Normal
        leveranstid är {STORE.shipping.estimate}. Mer information finns på sidan{" "}
        <a href="/leverans">Leverans</a>. TODO-ADRIAN: bekräfta transportör och
        leveranstider.
      </p>

      <h2>Ångerrätt och reklamation</h2>
      <p>
        Som konsument har du {STORE.returns.withdrawalDays} dagars ångerrätt
        enligt distansavtalslagen samt reklamationsrätt enligt
        konsumentköplagen. Läs mer på sidan{" "}
        <a href="/angerratt-retur">Ångerrätt &amp; retur</a>.
      </p>

      <h2>Personuppgifter</h2>
      <p>
        Vi behandlar dina personuppgifter enligt vår{" "}
        <a href="/integritetspolicy">integritetspolicy</a>.
      </p>

      <h2>Tvist</h2>
      <p>
        Vid en tvist följer vi Allmänna reklamationsnämndens (ARN)
        rekommendationer. Du kan även använda EU:s plattform för
        tvistlösning online. TODO-ADRIAN: lägg till korrekta länkar och
        kontaktuppgifter till ARN.
      </p>
    </LegalPage>
  );
}
