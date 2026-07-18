/** sv-SE money + number formatting. Whole kronor, prices incl. moms. */

const sekFormatter = new Intl.NumberFormat("sv-SE", {
  style: "currency",
  currency: "SEK",
  maximumFractionDigits: 0,
});

/** "499 kr" */
export function formatSek(amount: number): string {
  return sekFormatter.format(amount);
}
