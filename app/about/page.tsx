import type { Metadata } from "next";
import Image from "next/image";
import { PageHead, Section } from "@/components/ui";
import { SITE } from "@/lib/data";

export const metadata: Metadata = { title: "About Kareem" };

const SKILLS = ["Google Ads", "GA4 & GTM", "Core Web Vitals", "AEO/GEO", "Ahrefs", "Screaming Frog"];

export default function About() {
  return (
    <>
      <PageHead title="About Kareem" desc="Senior SEO Specialist & CRO · Dubai · Cairo" />
      <Section>
        <div className="intro">
          <div>
            <p>I deliver scalable organic search strategies, technical integrations and conversion optimization across the UAE, UK and US. I align technical SEO architecture, backlink acquisition and conversion funnels so pages earn authority and turn high-intent visitors into leads.</p>
            <p>Education: B.Sc. Chemical Engineering, Higher Technological Institute (HTI), 2015–2020.</p>
            <div className="chips">
              {SKILLS.map((s) => (
                <span className="chip" key={s}>{s}</span>
              ))}
            </div>
          </div>
          <Image className="photo" style={{ maxWidth: 200 }} src="/kareem.jpg" alt={SITE.alt} width={200} height={200} />
        </div>
      </Section>
    </>
  );
}
