"use client";
import { useEffect, useState } from "react";
import { openStatus } from "@/lib/utils";

/** Live "Open now until 10 pm" pill, computed in the café's timezone. */
export default function OpenStatus({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState<ReturnType<typeof openStatus> | null>(null);
  useEffect(() => {
    const tick = () => setStatus(openStatus());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className={`inline-flex items-center gap-2 ${className}`} aria-live="polite">
      <span className={`size-2 rounded-full ${status?.open ? "ember-dot bg-accent" : "bg-current opacity-50"}`} />
      <span>{status ? status.text : "Checking hours…"}</span>
    </span>
  );
}
