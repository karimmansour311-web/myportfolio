import Link from "next/link";
import { SERVICES, SITE } from "@/lib/data";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fgrid">
          <div>
            <h3>{SITE.name}</h3>
            <p className="meta">{SITE.title}</p>
          </div>
          <div>
            <h3>Services</h3>
            {SERVICES.slice(0, 5).map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`}>{s.title}</Link>
            ))}
          </div>
          <div>
            <h3>Resources</h3>
            <Link href="/blog">Blog</Link>
            <Link href="/portfolio">Case studies</Link>
            <Link href="/contact">Free SEO audit</Link>
          </div>
          <div>
            <h3>Contact</h3>
            <a href={`mailto:${SITE.email}`}>Email</a>
            <a href={SITE.linkedin}>LinkedIn</a>
            <a href={SITE.github}>GitHub</a>
          </div>
        </div>
        <p className="meta" style={{ marginTop: 22 }}>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
