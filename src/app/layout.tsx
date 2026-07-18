import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CartProvider } from "@/lib/cart";
import { STORE } from "@/lib/store";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(STORE.url),
  title: {
    default: `${STORE.name} – skolstart och skolmaterial`,
    template: `%s – ${STORE.name}`,
  },
  description:
    "Noga utvald skolryggsäck, pennfodral och tillbehör inför skolstarten. Snabb leverans, 14 dagars ångerrätt och Klarna.",
  openGraph: {
    type: "website",
    locale: "sv_SE",
    siteName: STORE.name,
    title: `${STORE.name} – ${STORE.tagline}`,
    description:
      "Noga utvald skolryggsäck, pennfodral och tillbehör inför skolstarten.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${STORE.name} – ${STORE.tagline}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sv" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-bg text-ink">
        <CartProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </CartProvider>
      </body>
    </html>
  );
}
