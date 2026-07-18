import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { STORE } from "@/lib/store";

export const metadata: Metadata = {
  title: "Om oss",
  description: "Vår historia och varför vi finns.",
};

export default function OmOssPage() {
  return (
    <LegalPage
      title="Om oss"
      intro="En kort och ärlig presentation av vilka vi är. TODO-ADRIAN: skriv den riktiga historien – inga påhittade team eller stockbilder."
    >
      <h2>Vår idé</h2>
      <p>
        Vi startade {STORE.name} för att skolstarten ska bli enklare. I stället
        för att erbjuda allt har vi valt ut ett litet sortiment som vi själva
        skulle köpa till våra barn: saker som håller, är sköna att använda och
        håller ett rimligt pris.
      </p>

      <h2>Så jobbar vi</h2>
      <p>
        Vi provar produkterna innan de får plats i sortimentet, och vi lägger
        till nya bara när de tillför något. Hittar du något som inte håller vad
        vi lovar vill vi veta det. TODO-ADRIAN: bekräfta att beskrivningen
        stämmer med er faktiska verksamhet.
      </p>

      <h2>Kontakt</h2>
      <p>
        Har du frågor eller förslag? Hör av dig till{" "}
        <a href={`mailto:${STORE.email}`}>{STORE.email}</a>. Bakom butiken står{" "}
        <strong>{STORE.legalName}</strong>.
      </p>
    </LegalPage>
  );
}
