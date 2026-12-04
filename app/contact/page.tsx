import type { Metadata } from "next";
import AuditButton from "@/components/AuditButton";
import { PageHead, Section } from "@/components/ui";
import { SITE } from "@/lib/data";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageHead title="Contact" desc="Get a free SEO audit or ask a question." />
      <Section>
        <p><AuditButton>Request a free audit</AuditButton></p>
        <p>
          Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a><br />
          Phone {SITE.phone}<br />
          <a href={SITE.linkedin}>LinkedIn</a> · <a href={SITE.github}>GitHub</a>
        </p>
      </Section>
    </>
  );
}
