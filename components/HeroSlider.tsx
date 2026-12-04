"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SITE, SLIDES } from "@/lib/data";
import AuditButton from "./AuditButton";

export default function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % SLIDES.length), 6500);
    return () => clearInterval(t);
  }, [paused]);

  const s = SLIDES[i];
  return (
    <section className="hero">
      <div className="wrap">
        <div>
          <div>
            <h1>{s.title}</h1>
            <p>{s.text}</p>
            <div className="row">
              {s.href === "audit" ? (
                <AuditButton>{s.cta}</AuditButton>
              ) : (
                <Link className="btn" href={s.href}>{s.cta}</Link>
              )}
              <Link className="btn alt" href="/about">About me</Link>
            </div>
          </div>
          <div className="dots">
            {SLIDES.map((_, k) => (
              <button
                key={k}
                aria-label={`Slide ${k + 1}`}
                aria-current={k === i}
                onClick={() => {
                  setPaused(true);
                  setI(k);
                }}
              />
            ))}
          </div>
        </div>
        <Image className="photo" src="/kareem.jpg" alt={SITE.alt} width={320} height={320} priority />
      </div>
    </section>
  );
}
