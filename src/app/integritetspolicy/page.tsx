import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { STORE } from "@/lib/store";

export const metadata: Metadata = {
  title: "Integritetspolicy",
  description: "Så behandlar vi dina personuppgifter enligt GDPR.",
};

export default function IntegritetspolicyPage() {
  return (
    <LegalPage
      title="Integritetspolicy"
      intro="Vi värnar om din integritet och behandlar dina personuppgifter enligt dataskyddsförordningen (GDPR). TODO-ADRIAN: låt jurist/DPO granska texten."
    >
      <h2>Personuppgiftsansvarig</h2>
      <p>
        <strong>{STORE.legalName}</strong>, org.nr {STORE.orgNr}, är
        personuppgiftsansvarig för behandlingen av dina uppgifter. Kontakta oss
        på <a href={`mailto:${STORE.email}`}>{STORE.email}</a> vid frågor.
      </p>

      <h2>Vilka uppgifter vi samlar in</h2>
      <ul>
        <li>Namn, adress, e-post och telefonnummer för att hantera din order.</li>
        <li>Orderhistorik och betalinformation via vår betalpartner.</li>
        <li>Teknisk information som behövs för att webbplatsen ska fungera.</li>
      </ul>

      <h2>Varför vi behandlar uppgifterna</h2>
      <p>
        Vi behandlar dina uppgifter för att fullgöra köpeavtalet, uppfylla
        rättsliga skyldigheter (till exempel bokföring) och för att ge dig
        kundservice. Den rättsliga grunden är avtal, rättslig förpliktelse
        respektive berättigat intresse. TODO-ADRIAN: bekräfta samtliga
        behandlingar och rättsliga grunder.
      </p>

      <h2>Cookies och analys</h2>
      <p>
        Vi använder en cookiefri webbanalys för att förstå hur webbplatsen
        används, utan att spåra dig som enskild person. TODO-ADRIAN: bekräfta
        vald analystjänst och uppdatera vid behov av cookie-samtycke.
      </p>

      <h2>Mottagare av uppgifter</h2>
      <p>
        Vi delar uppgifter med betal- och leveranspartner i den utsträckning som
        krävs för att leverera din order. Dessa är egna
        personuppgiftsansvariga eller personuppgiftsbiträden. TODO-ADRIAN:
        lista faktiska underbiträden.
      </p>

      <h2>Lagringstid</h2>
      <p>
        Vi sparar dina uppgifter så länge det behövs för ändamålet, och därefter
        enligt bokföringslagens krav. TODO-ADRIAN: ange konkreta lagringstider.
      </p>

      <h2>Dina rättigheter</h2>
      <p>
        Du har rätt till tillgång, rättelse, radering, begränsning och
        dataportabilitet samt att invända mot behandling. Du kan också klaga
        till Integritetsskyddsmyndigheten (IMY).
      </p>
    </LegalPage>
  );
}
