import type { Metadata } from "next";
import { Card, PageHead, Section } from "@/components/ui";
import { PROJECTS } from "@/lib/data";

export const metadata: Metadata = { title: "Portfolio & case studies" };

export default function Page() {
  return (
    <>
      <PageHead title="Portfolio & case studies" desc="Projects from my CV. Add results and screenshots here." />
      <Section>
        <div className="grid">
          {PROJECTS.map((p) => (
            <Card key={p[0]} title={p[0]}>
              {p[1]}<br />{p[2]}
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
