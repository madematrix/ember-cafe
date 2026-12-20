import Link from "next/link";
import { business } from "@/config/business";
import { waLink } from "@/lib/utils";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import OpenStatus from "@/components/ui/OpenStatus";
import HeroLayers from "@/components/sections/HeroLayers";

/** Title page: type on the paper, a layered still-life in its own column. */
export default function Hero() {
  return (
    <section id="top" data-tone="light" aria-label="Welcome" className="chapter bg-dawn">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-6 md:grid-cols-[1.15fr_1fr] md:gap-8 md:pb-24 md:pt-10 lg:min-h-[calc(100svh-5rem)]">
        <div className="order-2 md:order-1">
          <p className="hero-rise text-[15px] text-roast" style={{ animationDelay: "100ms" }}>
            <OpenStatus />
          </p>
          <h1
            className="hero-rise mt-5 font-serif text-[clamp(3rem,7.6vw,5.4rem)] leading-[0.95] tracking-[-0.025em]"
            style={{ animationDelay: "180ms" }}
          >
            {business.hero.headline}
          </h1>
          <p className="hero-rise mt-6 max-w-[34ch] text-lg leading-relaxed text-roast" style={{ animationDelay: "320ms" }}>
            {business.tagline}
          </p>
          <div className="hero-rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "440ms" }}>
            <a
              href={waLink(business.whatsappOrderMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-accent px-7 font-medium text-accent-ink shadow-[0_10px_24px_-12px_var(--brand-accent)] transition-[filter,transform] hover:brightness-110 active:scale-[.98]"
            >
              <WhatsAppIcon /> Order on WhatsApp
            </a>
            <Link
              href="/menu"
              className="inline-flex h-13 items-center justify-center rounded-full border border-ink/20 px-7 font-medium transition-colors hover:border-ink hover:bg-ink hover:text-cream"
            >
              View Menu
            </Link>
          </div>
          <p className="mt-10 max-w-[40ch] text-sm leading-relaxed text-roast/90">
            {business.address.street}, {business.address.city}. Scroll through a day at the café. The clock in the corner keeps time.
          </p>
        </div>
        <div className="order-1 md:order-2">
          <HeroLayers />
        </div>
      </div>
    </section>
  );
}
