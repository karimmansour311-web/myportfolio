import type { Metadata } from "next";
import { Card, PageHead, Section } from "@/components/ui";
import { POSTS } from "@/lib/data";

export const metadata: Metadata = { title: "Blog" };

export default function Page() {
  return (
    <>
      <PageHead title="Blog" desc="Starter articles. Connect MDX or a CMS to publish full posts." />
      <Section>
        <div className="grid">
          {POSTS.map((p) => (
            <Card key={p[0]} title={p[0]}>{p[1]}</Card>
          ))}
        </div>
      </Section>
    </>
  );
}
