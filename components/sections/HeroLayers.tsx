"use client";
import Image from "@/components/ui/Photo";
import { useEffect, useRef } from "react";
import { business } from "@/config/business";

/**
 * Four planes that move at different rates: the room (far), the cup (subject),
 * a plate that overlaps the frame (near), and steam plus window light (air).
 * Scroll drives --p, the pointer drives --mx/--my. Reduced motion keeps the composition, drops the motion.
 */
export default function HeroLayers() {
  const ref = useRef<HTMLDivElement>(null);
  const h = business.heroLayers;

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
        el.style.setProperty("--p", p.toFixed(3));
      });
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
      el.style.setProperty("--my", (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div ref={ref} className="relative mx-auto aspect-[4/4.4] w-full max-w-[520px] sm:aspect-[4/4.2]">
      {/* far: the room, inside an arched window */}
      <div className="plane absolute inset-x-[8%] top-0 bottom-[10%] overflow-hidden rounded-t-[999px] rounded-b-[28px] bg-line shadow-[0_30px_60px_-30px_rgba(42,24,16,.55)]" style={{ ["--depth" as string]: 0.35 }}>
        <Image src={h.room.src} alt={h.room.alt} fill priority sizes="(min-width: 768px) 40vw, 85vw" className="hero-img object-cover" />
        {/* air: morning light through the window */}
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(90%_60%_at_70%_10%,rgba(255,226,180,.55),transparent_60%),linear-gradient(to_top,rgba(42,24,16,.35),transparent_45%)]" />
      </div>

      {/* subject: the cup */}
      <figure className="plane absolute bottom-[2%] left-0 w-[52%] overflow-hidden rounded-[22px] border-[6px] border-dawn bg-line shadow-[0_24px_40px_-18px_rgba(42,24,16,.6)]" style={{ ["--depth" as string]: 0.8 }}>
        <div className="relative aspect-[4/5]">
          <Image src={h.cup.src} alt={h.cup.alt} fill priority sizes="(min-width: 768px) 22vw, 48vw" className="object-cover" />
        </div>
      </figure>

      {/* air: steam rising off the cup, in front of the room */}
      <svg aria-hidden="true" viewBox="0 0 120 160" className="steam plane pointer-events-none absolute bottom-[38%] left-[14%] w-[22%] text-cream" style={{ ["--depth" as string]: 1.1 }}>
        <g fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
          <path d="M30 150c-14-22 14-34 0-58s14-36 0-60" />
          <path d="M60 150c-14-22 14-34 0-58s14-36 0-60" />
          <path d="M90 150c-14-22 14-34 0-58s14-36 0-60" />
        </g>
      </svg>

      {/* near: a plate that overlaps the frame edge */}
      <figure className="plane absolute right-0 top-[44%] w-[38%] overflow-hidden rounded-full border-[6px] border-dawn bg-line shadow-[0_22px_36px_-16px_rgba(42,24,16,.6)]" style={{ ["--depth" as string]: 1.35 }}>
        <div className="relative aspect-square">
          <Image src={h.plate.src} alt={h.plate.alt} fill sizes="(min-width: 768px) 16vw, 34vw" className="object-cover" />
        </div>
      </figure>
    </div>
  );
}
