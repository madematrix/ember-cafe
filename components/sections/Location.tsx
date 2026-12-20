import { MapPin, Phone, Clock } from "lucide-react";
import { business } from "@/config/business";
import { fullAddress, groupedHours, mapEmbedUrl, mapLinkUrl } from "@/lib/utils";
import OpenStatus from "@/components/ui/OpenStatus";

export default function Location() {
  return (
    <section id="visit" data-tone="dark" className="chapter on-dark bg-evening">
      <div className="mx-auto grid max-w-6xl gap-10 border-t border-cream/12 px-5 pb-16 pt-16 sm:pb-28 md:grid-cols-[1fr_1.4fr] md:gap-14 md:pb-32">
        <div>
          <h2 className="font-serif text-[clamp(2rem,4vw,2.8rem)] leading-tight">Come and visit</h2>
          <p className="mt-4 text-cream/75"><OpenStatus /></p>

          <dl className="mt-10 space-y-8">
            <div className="flex gap-4">
              <dt><MapPin className="mt-0.5 size-5 text-[#F0B37E]" aria-label="Address" /></dt>
              <dd>
                <p className="leading-relaxed">{fullAddress()}</p>
                <a href={mapLinkUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm font-medium underline decoration-cream/30 underline-offset-4 hover:decoration-accent">
                  Get directions
                </a>
              </dd>
            </div>
            <div className="flex gap-4">
              <dt><Phone className="mt-0.5 size-5 text-[#F0B37E]" aria-label="Phone" /></dt>
              <dd><a href={`tel:${business.phoneHref}`} className="inline-flex min-h-11 items-center hover:text-[#F0B37E] md:min-h-0">{business.phone}</a></dd>
            </div>
            <div className="flex gap-4">
              <dt><Clock className="mt-0.5 size-5 text-[#F0B37E]" aria-label="Opening hours" /></dt>
              <dd className="w-full max-w-xs">
                <ul className="space-y-1.5">
                  {groupedHours().map((g) => (
                    <li key={g.days} className="flex justify-between gap-6">
                      <span className="text-cream/65">{g.days}</span>
                      <span className="tabular-nums">{g.label}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative min-h-[340px] overflow-hidden rounded-[14px] border border-cream/10 bg-night md:min-h-[440px]">
          <iframe
            title={`Map showing ${business.name}`}
            src={mapEmbedUrl()}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0 grayscale-[40%] sepia-[25%] contrast-[.95]"
          />
        </div>
      </div>
    </section>
  );
}
