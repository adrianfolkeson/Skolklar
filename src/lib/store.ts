/**
 * Central store configuration — the single source of truth for brand, legal
 * and trust data used across the footer, policy pages and checkout.
 * Values marked TODO-ADRIAN require real details before launch.
 */
export const STORE = {
  // Public store/brand name.
  name: "Skolklar",
  tagline: "Bli skolklar.",
  // Legal entity per project.md.
  legalName: "Aurora Ecom AB",
  orgNr: "TODO-ADRIAN", // e.g. "559123-4567"
  email: "kundtjanst@skolklar.se",
  responseTime: "inom 24 timmar på vardagar",
  address: {
    line1: "TODO-ADRIAN Gatuadress 1", // TODO-ADRIAN: registered postal address
    zip: "TODO-ADRIAN",
    city: "TODO-ADRIAN",
    country: "Sverige",
  },
  // Public site URL; overridden by env when deployed.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  // Commercial terms (whole SEK, incl. moms).
  currency: "SEK",
  vatRate: 0.25,
  shipping: {
    flatFeeSek: 49,
    freeThresholdSek: 499,
    carrier: "PostNord", // TODO-ADRIAN: confirm carrier + terms
    estimate: "1–3 arbetsdagar",
  },

  returns: {
    withdrawalDays: 14, // ångerrätt, distansavtalslagen
    claimYears: 3, // reklamationsrätt, konsumentköplagen
  },
} as const;

export const USPS = [
  { title: "Snabb leverans", detail: STORE.shipping.estimate },
  { title: "14 dagars ångerrätt", detail: "Enkel retur enligt lag" },
  { title: "Betala med Klarna", detail: "Faktura, delbetalning eller kort" },
] as const;
