import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { STORE } from "@/lib/store";

export const metadata: Metadata = {
  title: "Ångerrätt & retur",
  description:
    "14 dagars ångerrätt enligt distansavtalslagen samt reklamationsrätt enligt konsumentköplagen.",
};

export default function AngerrattReturPage() {
  return (
    <LegalPage
      title="Ångerrätt & retur"
      intro="Här beskriver vi din ångerrätt och hur en retur går till. TODO-ADRIAN: låt jurist granska att texten stämmer med gällande lag och era rutiner."
    >
      <h2>14 dagars ångerrätt</h2>
      <p>
        Som konsument har du enligt distansavtalslagen rätt att ångra ditt köp
        inom <strong>{STORE.returns.withdrawalDays} dagar</strong> från det att
        du tagit emot varan. Du meddelar oss att du vill ångra köpet genom att
        kontakta <a href={`mailto:${STORE.email}`}>{STORE.email}</a>. Du kan
        också använda Konsumentverkets standardformulär för ångerrätt.
        TODO-ADRIAN: länka standardformuläret.
      </p>

      <h2>Varans skick vid retur</h2>
      <p>
        Du får hantera varan i den utsträckning som krävs för att undersöka dess
        egenskaper och funktion. Om varan har hanterats mer än så kan ett
        värdeminskningsavdrag göras. TODO-ADRIAN: bekräfta er policy för
        värdeminskning.
      </p>

      <h2>Så här returnerar du</h2>
      <ul>
        <li>Kontakta oss och ange ditt ordernummer.</li>
        <li>Vi skickar returinstruktioner och returadress.</li>
        <li>Paketera varan väl, gärna i originalförpackningen.</li>
        <li>Skicka tillbaka varan inom 14 dagar från din ångeranmälan.</li>
      </ul>

      <h2>Återbetalning</h2>
      <p>
        När vi tagit emot och kontrollerat returen betalar vi tillbaka beloppet,
        senast inom 14 dagar från att vi mottagit din ångeranmälan.
        Återbetalning sker med samma betalmetod som vid köpet. TODO-ADRIAN:
        bekräfta vem som står för returfrakten.
      </p>

      <h2>Reklamation – 3 års reklamationsrätt</h2>
      <p>
        Enligt konsumentköplagen har du rätt att reklamera ett ursprungligt fel
        på varan i upp till <strong>{STORE.returns.claimYears} år</strong>.
        Kontakta oss så hjälper vi dig. Vid en godkänd reklamation står vi för
        returkostnaden. TODO-ADRIAN: bekräfta reklamationsrutin.
      </p>

      <h2>Undantag från ångerrätten</h2>
      <p>
        Vissa varor omfattas inte av ångerrätten, till exempel förseglade varor
        av hälso- eller hygienskäl där förseglingen brutits. TODO-ADRIAN:
        specificera vilka av era produkter som eventuellt undantas.
      </p>
    </LegalPage>
  );
}
