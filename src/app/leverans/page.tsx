import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { STORE } from "@/lib/store";
import { formatSek } from "@/lib/format";

export const metadata: Metadata = {
  title: "Leverans",
  description: "Fraktsätt, leveranstid och kostnad.",
};

export default function LeveransPage() {
  return (
    <LegalPage
      title="Leverans"
      intro="Här ser du hur vi levererar, vad det kostar och hur lång tid det tar. TODO-ADRIAN: bekräfta transportör, priser och tider."
    >
      <h2>Fraktsätt</h2>
      <p>
        Vi skickar dina varor med {STORE.shipping.carrier} inom Sverige.
        TODO-ADRIAN: bekräfta transportör och utlämningsalternativ.
      </p>

      <h2>Leveranstid</h2>
      <p>
        Normal leveranstid är {STORE.shipping.estimate} efter att din order
        behandlats. Under högsäsong inför skolstarten kan det ta något längre.
        TODO-ADRIAN: bekräfta faktiska ledtider.
      </p>

      <h2>Fraktkostnad</h2>
      <ul>
        <li>Standardfrakt: {formatSek(STORE.shipping.flatFeeSek)}.</li>
        <li>
          Fri frakt vid köp över{" "}
          {formatSek(STORE.shipping.freeThresholdSek)}.
        </li>
      </ul>

      <h2>Ej uthämtade paket</h2>
      <p>
        Paket som inte hämtas ut och returneras till oss kan debiteras en avgift
        för frakt och hantering. TODO-ADRIAN: bekräfta avgift och belopp.
      </p>
    </LegalPage>
  );
}
