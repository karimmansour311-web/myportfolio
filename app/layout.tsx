import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { AuditProvider } from "@/components/AuditProvider";
import { SITE } from "@/lib/data";

const font = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });

export const metadata: Metadata = {
  title: { default: `${SITE.name} – ${SITE.title}`, template: `%s | ${SITE.name}` },
  description: "Senior SEO and CRO specialist in Dubai and Cairo: technical SEO, conversion optimization, Google Ads and AI search visibility.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.variable}>
      <body>
        <AuditProvider>
          <div className="top">
            <div className="wrap">
              <span>Dubai · Cairo</span>
              <span>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a> · {SITE.phone}
              </span>
            </div>
          </div>
          <Header />
          <main>{children}</main>
          <Footer />
        </AuditProvider>
      </body>
    </html>
  );
}
