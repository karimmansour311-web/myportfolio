"use client";

import { useAudit } from "./AuditProvider";

export default function AuditButton({ children, className = "btn" }: { children: React.ReactNode; className?: string }) {
  const open = useAudit();
  return (
    <button type="button" className={className} onClick={open}>
      {children}
    </button>
  );
}
