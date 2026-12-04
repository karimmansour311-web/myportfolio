import Link from "next/link";

export function Card({ title, children, href }: { title: string; children?: React.ReactNode; href?: string }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      {children && <p>{children}</p>}
      {href && <Link href={href}>Learn more</Link>}
    </div>
  );
}

export function PageHead({ title, desc }: { title: string; desc: string }) {
  return (
    <section className="s">
      <div className="wrap">
        <h1>{title}</h1>
        <p className="mute">{desc}</p>
      </div>
    </section>
  );
}

export function Section({ children }: { children: React.ReactNode }) {
  return (
    <section className="s">
      <div className="wrap">{children}</div>
    </section>
  );
}
