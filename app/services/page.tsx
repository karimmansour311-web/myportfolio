import type { Metadata } from "next";
import { Card, PageHead, Section } from "@/components/ui";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = { title: "SEO & CRO services" };

export default function Services() {
  return (
    <>
      <PageHead title="SEO & CRO services" desc="Each service gets its own page with a FAQ and Service schema." />
      <Section>
        <div className="grid">
          {SERVICES.map((s) => (
            <Card key={s.slug} title={s.title} href={`/services/${s.slug}`}>{s.desc}</Card>
          ))}
        </div>
      </Section>
    </>
  );
}
