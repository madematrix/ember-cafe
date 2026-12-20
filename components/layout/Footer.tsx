import Link from "next/link";
import { business } from "@/config/business";
import { fullAddress, groupedHours, waLink } from "@/lib/utils";

/** Colophon: the back page of the magazine. Small type, the call to action as a sentence. */
export default function Footer() {
  const s = business.social;
  const socials = [
    s.instagram && { href: s.instagram, label: "Instagram" },
    s.facebook && { href: s.facebook, label: "Facebook" },
    s.google && { href: s.google, label: "Google Maps" },
  ].filter(Boolean) as { href: string; label: string }[];

  return (
    <footer className="bg-night pb-28 pt-20 text-cream/75 sm:pb-14">
      <div className="mx-auto max-w-6xl px-5">
        <p className="max-w-[30ch] font-serif text-[clamp(1.6rem,3.4vw,2.4rem)] leading-[1.2] text-cream">
          See you tomorrow at 8.{" "}
          <a href={waLink(business.whatsappOrderMessage)} target="_blank" rel="noopener noreferrer" className="underline decoration-accent decoration-2 underline-offset-[6px] hover:text-[#F0B37E]">
            Order on WhatsApp
          </a>{" "}
          or call{" "}
          <a href={`tel:${business.phoneHref}`} className="whitespace-nowrap underline decoration-cream/30 underline-offset-[6px] hover:decoration-accent">
            {business.phone}
          </a>
          .
        </p>

        <div className="mt-16 grid gap-10 border-t border-cream/12 pt-10 text-sm sm:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex min-h-11 items-center font-serif text-2xl text-cream">{business.logoText}</Link>
            <p className="mt-2 leading-relaxed">{business.shortDescription}</p>
          </div>
          <div>
            <h2 className="text-cream">Hours</h2>
            <ul className="mt-2 space-y-1">
              {groupedHours().map((g) => (
                <li key={g.days}>{g.days}: <span className="tabular-nums">{g.label}</span></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-cream">Find us</h2>
            <p className="mt-2 leading-relaxed">{fullAddress()}</p>
            <a href={`mailto:${business.email}`} className="mt-1 flex min-h-11 items-center hover:text-cream">{business.email}</a>
          </div>
          <div>
            <h2 className="text-cream">Follow</h2>
            <ul className="mt-2 space-y-1">
              {socials.map((x) => (
                <li key={x.label}>
                  <a href={x.href} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center hover:text-cream sm:min-h-0">{x.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 text-xs text-cream/50 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {business.name}. Photos from Unsplash.</p>
          {business.credit.url ? (
            <a href={business.credit.url} target="_blank" rel="noopener noreferrer" className="hover:text-cream">{business.credit.text}</a>
          ) : (
            <p>{business.credit.text}</p>
          )}
        </div>
      </div>
    </footer>
  );
}
