"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/data";
import AuditButton from "./AuditButton";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

  return (
    <header>
      <div className="wrap bar">
        <Link className="brand" href="/">{SITE.name}</Link>
        <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen((o) => !o)}>
          Menu
        </button>
        <nav id="nav" aria-label="Main" className={open ? "open" : ""}>
          {NAV.map((n) => {
            const link = (
              <Link href={n.href} aria-current={isCurrent(n.href) ? "page" : undefined}>
                {n.label}
              </Link>
            );
            return n.children ? (
              <div className="dd" key={n.label}>
                {link}
                <div>
                  {n.children.map((c) => (
                    <Link key={c.label} href={c.href}>{c.label}</Link>
                  ))}
                </div>
              </div>
            ) : (
              <span key={n.label} style={{ display: "contents" }}>{link}</span>
            );
          })}
        </nav>
        <AuditButton>Free SEO audit</AuditButton>
      </div>
    </header>
  );
}
