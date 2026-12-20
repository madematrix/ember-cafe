"use client";
import Image from "@/components/ui/Photo";
import { useEffect, useRef, useState } from "react";
import { business } from "@/config/business";
import { openStatus, waLink } from "@/lib/utils";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

/**
 * The peak. After a stretch of dark, quiet page, the café tells you
 * what time it actually is there and whether you can come in.
 */
const nowText = () =>
  new Intl.DateTimeFormat("en-US", { timeZone: business.timezone, hour: "numeric", minute: "2-digit", hour12: true })
    .format(new Date())
    .replace("AM", "am")
    .replace("PM", "pm");

export default function NightNow() {
  const line = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState<string | null>(null);
  const [status, setStatus] = useState<ReturnType<typeof openStatus> | null>(null);

  useEffect(() => {
    const update = () => {
      setTime(nowText());
      setStatus(openStatus());
    };
    update();
    const id = setInterval(update, 30_000);
    const el = line.current;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el?.classList.add("is-visible");
          document.documentElement.dataset.nowRevealed = "1";
          window.dispatchEvent(new Event("ember:now"));
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -25% 0px" }
    );
    if (el) io.observe(el);
    return () => {
      clearInterval(id);
      io.disconnect();
    };
  }, []);

  const open = status?.open;
  return (
    <section id="now" data-tone="dark" aria-labelledby="now-title" className="chapter on-dark bg-night">
      {/* authored silence: the light goes out before the line lands */}
      <div className="h-[20svh] md:h-[38vh]" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-24 md:grid-cols-12 md:gap-14 md:pb-44">
        <div className="relative mx-auto w-full max-w-[17rem] md:col-span-5 md:max-w-none">
          <div aria-hidden="true" className="window-glow absolute -inset-6 md:-inset-10 rounded-[40px] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--brand-accent)_38%,transparent),transparent)] blur-2xl" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[10px] border border-cream/10">
            <Image src={business.night.windowImage} alt={business.night.windowAlt} fill sizes="(min-width: 768px) 38vw, 90vw" className="object-cover" />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgba(18,10,7,.55),transparent_55%)]" />
          </div>
        </div>

        <div ref={line} className="now-line md:col-span-6 md:col-start-7">
          <p className="text-cream/60">{business.night.title}</p>
          <h2 id="now-title" className="mt-4 font-serif text-[clamp(2.4rem,9vw,5.8rem)] leading-[0.98] tracking-[-0.025em]">
            It&rsquo;s <span className="tabular-nums">{time ?? "…"}</span> at {business.logoText} right now.
          </h2>
          <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-cream/80 md:text-xl">
            {status
              ? open
                ? `We're open until ${status.text.replace("Open now until ", "")}. There's a table with your name on it.`
                : `${status.text}. Book tonight for tomorrow and we'll keep a table warm.`
              : "Checking our hours."}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            {open ? (
              <a href={waLink(business.whatsappOrderMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-accent px-7 font-medium text-accent-ink hover:brightness-110">
                <WhatsAppIcon /> Order on WhatsApp
              </a>
            ) : (
              <a href="#reserve" className="inline-flex h-13 items-center justify-center rounded-full bg-accent px-7 font-medium text-accent-ink hover:brightness-110">
                Book a table
              </a>
            )}
            <a href="#visit" className="inline-flex h-13 items-center justify-center rounded-full border border-cream/25 px-7 font-medium transition-colors hover:bg-cream hover:text-ink">
              See hours and directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
