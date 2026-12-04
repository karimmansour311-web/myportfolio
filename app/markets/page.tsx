import type { Metadata } from "next";
import { Card, PageHead, Section } from "@/components/ui";
import { MARKETS } from "@/lib/data";

export const metadata: Metadata = { title: "Markets" };

export default function Page() {
  return (
    <>
      <PageHead title="Markets" desc="SEO for the UAE, UK, US, Saudi Arabia and Egypt." />
      <Section>
        <div className="grid">
          {MARKETS.map((m) => (
            <Card key={m[0]} title={`SEO in ${m[0]}`}>{m[1]}</Card>
          ))}
        </div>
      </Section>
    </>
  );
}
