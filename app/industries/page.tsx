import type { Metadata } from "next";
import { Card, PageHead, Section } from "@/components/ui";
import { INDUSTRIES } from "@/lib/data";

export const metadata: Metadata = { title: "Industries" };

export default function Page() {
  return (
    <>
      <PageHead title="Industries" desc="Sectors I’ve worked in, based on real projects." />
      <Section>
        <div className="grid">
          {INDUSTRIES.map((i) => (
            <Card key={i[0]} title={i[0]}>{i[1]}</Card>
          ))}
        </div>
      </Section>
    </>
  );
}
