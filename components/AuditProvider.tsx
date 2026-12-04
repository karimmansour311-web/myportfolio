"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/data";

const Ctx = createContext<() => void>(() => {});
export const useAudit = () => useContext(Ctx);

const OPTIONS = ["Technical SEO", "CRO", "Google Ads", "AI search", "Local SEO", "Link building"];

export function AuditProvider({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [done, setDone] = useState(false);
  const open = useCallback(() => {
    setDone(false);
    ref.current?.showModal();
  }, []);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClick = (e: MouseEvent) => {
      if (e.target === d) d.close();
    };
    d.addEventListener("click", onClick);
    return () => d.removeEventListener("click", onClick);
  }, []);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const needs = f.getAll("need").join(", ") || "-";
    const body = `Name: ${f.get("name")}\nEmail: ${f.get("email")}\nWebsite: ${f.get("website")}\nRequirements: ${needs}\n\nGoals:\n${f.get("goals")}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Free SEO audit request")}&body=${encodeURIComponent(body)}`;
    setDone(true);
  }

  return (
    <Ctx.Provider value={open}>
      {children}
      <dialog ref={ref} aria-labelledby="audit-title">
        <h2 id="audit-title">Request a free SEO audit</h2>
        <form onSubmit={onSubmit}>
          <label htmlFor="qn">Name</label>
          <input type="text" id="qn" name="name" autoComplete="name" required />
          <label htmlFor="qe">Email</label>
          <input type="email" id="qe" name="email" autoComplete="email" required />
          <label htmlFor="qw">Website</label>
          <input type="text" id="qw" name="website" />
          <fieldset style={{ border: 0, padding: 0, margin: "12px 0 0" }}>
            <legend style={{ fontWeight: 600 }}>Requirements</legend>
            {OPTIONS.map((o) => (
              <label className="c" key={o}>
                <input type="checkbox" name="need" value={o} />
                {o}
              </label>
            ))}
          </fieldset>
          <label htmlFor="qm">Goals</label>
          <textarea id="qm" name="goals" rows={3} />
          <div className="row">
            <button className="btn" type="submit">Send</button>
            <button className="btn alt" type="button" onClick={() => ref.current?.close()}>Close</button>
          </div>
          {done && (
            <div role="status" className="note">
              Your email app should open with the request filled in. Just press send.
            </div>
          )}
        </form>
        <h3 style={{ marginTop: 14 }}>What’s next?</h3>
        <ul>
          <li>An email reply within one business day.</li>
          <li>A scope and time estimate.</li>
          <li>An online call if it’s a fit.</li>
        </ul>
      </dialog>
    </Ctx.Provider>
  );
}
