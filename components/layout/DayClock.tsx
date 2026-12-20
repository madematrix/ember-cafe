"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { business } from "@/config/business";
import { to12h } from "@/lib/utils";

/**
 * The café day, kept in the margin.
 * As you scroll a chapter, its clock runs from `from` to `to` (config: business.day).
 * In the "now" chapter it switches to the real time at the café, once that line is on screen.
 * Tapping it opens the chapter list, so it doubles as the page's navigation.
 */
const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};
const fmt = (min: number) => {
  const m = ((Math.round(min / 5) * 5) % 1440 + 1440) % 1440;
  return to12h(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
};
const realNow = () =>
  new Intl.DateTimeFormat("en-US", { timeZone: business.timezone, hour: "numeric", minute: "2-digit", hour12: true })
    .format(new Date())
    .replace("AM", "am")
    .replace("PM", "pm");

export default function DayClock() {
  const path = usePathname();
  const [state, setState] = useState({ time: "7 am", label: business.day[0].label, dark: false, live: false });
  const [open, setOpen] = useState(false);
  const [past, setPast] = useState(false); // phones: the strip appears once the masthead has scrolled away
  const raf = useRef(0);

  useEffect(() => {
    if (path !== "/") return;
    const tick = () => {
      const vh = window.innerHeight;
      const line = vh * 0.42;
      let current = business.day[0];
      let el: HTMLElement | null = null;
      for (const c of business.day) {
        const s = document.getElementById(c.id);
        if (s && s.getBoundingClientRect().top <= line) {
          current = c;
          el = s;
        }
      }
      const r = el?.getBoundingClientRect();
      const p = r ? Math.min(1, Math.max(0, (line - r.top) / Math.max(1, r.height))) : 0;
      const live = current.id === "now" && document.documentElement.dataset.nowRevealed === "1";
      const time = live ? realNow() : fmt(toMin(current.from) + (toMin(current.to) - toMin(current.from)) * p);
      const dark = el?.dataset.tone === "dark";
      setPast(window.scrollY > 72);
      setState((s) => (s.time === time && s.label === current.label && s.dark === dark && s.live === live ? s : { time, label: current.label, dark, live }));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("ember:now", onScroll);
    const id = setInterval(tick, 30_000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("ember:now", onScroll);
      clearInterval(id);
    };
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (path !== "/") return null;

  const tone = state.dark ? "text-cream border-cream/15 bg-night/80" : "text-ink border-ink/10 bg-cream/85";
  const shown = past || open;

  return (
    <div
      className={`fixed inset-x-0 top-0 z-40 transition-transform duration-300 ease-out lg:inset-x-auto lg:bottom-8 lg:left-6 lg:top-auto lg:translate-y-0 ${
        shown ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      {/* phones and tablets: a slim strip across the top; desktop: a card in the bottom-left margin */}
      <div className={`flex h-12 items-center justify-between border-b px-5 backdrop-blur-md transition-colors duration-500 lg:contents ${tone}`}>
        <Link href="/" className="font-serif text-xl tracking-tight lg:hidden" tabIndex={shown ? 0 : -1}>
          {business.logoText}
          <span className="ml-0.5 inline-block size-1.5 translate-y-[-2px] rounded-full bg-accent" aria-hidden="true" />
          <span className="sr-only"> café, home</span>
        </Link>
        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="day-index"
          tabIndex={shown ? 0 : -1}
          aria-label={`${state.live ? "Time at the café now" : "Time of day in this chapter"}: ${state.time}, ${state.label}. Open chapter list`}
          className={`-mr-2 flex min-h-11 items-center gap-2 rounded-full px-2 lg:mr-0 lg:flex-col lg:items-start lg:gap-0.5 lg:rounded-2xl lg:border lg:px-4 lg:py-3 lg:backdrop-blur-md lg:transition-colors lg:duration-500 ${state.dark ? "lg:border-cream/20 lg:bg-night/55" : "lg:border-ink/12 lg:bg-cream/70"}`}
        >
          <span className="font-serif text-[17px] tabular-nums leading-none lg:text-[26px]" aria-hidden="true">
            {state.time}
          </span>
          <span className="flex items-center text-xs opacity-70 lg:text-[13px]" aria-hidden="true">
            {state.label}
            {state.live && <span className="ember-dot ml-1.5 inline-block size-1.5 rounded-full bg-accent" />}
            <ChevronDown className={`ml-1 size-3.5 transition-transform lg:hidden ${open ? "rotate-180" : ""}`} />
          </span>
        </button>
      </div>

      {open && (
        <nav
          id="day-index"
          aria-label="Chapters"
          className="absolute right-3 top-full mt-2 w-60 overflow-hidden rounded-2xl border border-line bg-paper text-ink shadow-[0_18px_40px_-16px_rgba(42,24,16,.45)] lg:bottom-full lg:left-0 lg:right-auto lg:top-auto lg:mb-2 lg:mt-0"
        >
          <ul>
            {business.day.map((c) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between gap-4 border-b border-line px-4 py-3 last:border-0 hover:bg-cream"
                >
                  <span>{c.label}</span>
                  <span className="text-sm tabular-nums text-roast">{c.id === "now" ? "now" : to12h(c.from)}</span>
                </a>
              </li>
            ))}
            <li>
              <a href="/menu" className="flex items-baseline justify-between gap-4 px-4 py-3 font-medium hover:bg-cream">
                <span>Full menu</span>
                <span className="text-sm text-roast">all day</span>
              </a>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
