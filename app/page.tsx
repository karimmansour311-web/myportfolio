import Image from "next/image";
import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import AuditButton from "@/components/AuditButton";
import { Card, Section } from "@/components/ui";
import { PROJECTS, POSTS, SERVICES } from "@/lib/data";

export default function Home() {
  return (
    <>
      <HeroSlider />

      <Section>
        <div className="intro">
          <div>
            <h2>SEO and CRO that grow your business in the AI era</h2>
            <p>I’m a senior SEO and CRO specialist with 6+ years of experience across the UAE, UK and US. I connect technical SEO, content, backlinks, conversion optimization and AI search visibility around your growth priorities.</p>
            <p>My work is mostly in real estate, with projects in government, finance and e-commerce. I start with the business problem, then pick the right mix of strategy and technical fixes.</p>
            <Link className="btn" href="/about">Read more</Link>
          </div>
          <div>
            <div className="big">6+</div>
            <div className="meta">Years of experience</div>
          </div>
        </div>
      </Section>

      <Section>
        <h2>Services for your growth</h2>
        <div className="grid">
          {SERVICES.slice(0, 6).map((s) => (
            <Card key={s.slug} title={s.title} href={`/services/${s.slug}`}>{s.desc}</Card>
          ))}
        </div>
        <div className="row">
          <Link className="btn alt" href="/services">View all services</Link>
        </div>
      </Section>

      <Section>
        <div className="band">
          <h2>Maximize your site’s potential with expert consulting</h2>
          <p>Tell me about your site and goals. I’ll show you where the biggest wins are.</p>
          <AuditButton>Request a free audit</AuditButton>
        </div>
      </Section>

      <Section>
        <h2>Selected projects</h2>
        <div className="grid">
          {PROJECTS.slice(0, 3).map((p) => (
            <Card key={p[0]} title={p[0]}>
              {p[1]}<br />{p[2]}
            </Card>
          ))}
        </div>
        <div className="row">
          <Link className="btn alt" href="/portfolio">All projects</Link>
        </div>
      </Section>

      <Section>
        <div className="stats">
          {[["6+", "Years of experience"], ["7", "Client projects"], ["5", "Markets served"], ["8", "Service areas"]].map(([n, l]) => (
            <div className="card" key={l}>
              <div className="big">{n}</div>
              {l}
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <h2>Why work with me</h2>
        <ul className="tick">
          <li>Technical SEO and CRO in one person, so fixes lead to leads</li>
          <li>Experience in Dubai, Cairo, UK and US markets</li>
          <li>Hands-on with GA4, GTM, Search Console and Ahrefs</li>
          <li>Focus on measurable results and clear reporting</li>
          <li>Early work on AI search visibility (AEO/GEO)</li>
        </ul>
      </Section>

      <Section>
        <h2>Latest articles</h2>
        <div className="grid">
          {POSTS.slice(0, 3).map((p) => (
            <Card key={p[0]} title={p[0]} href="/blog">{p[1]}</Card>
          ))}
        </div>
      </Section>

      <Section>
        <h2>What clients say</h2>
        <div className="note">Add real client testimonials here (name, role, company).</div>
      </Section>
    </>
  );
}
