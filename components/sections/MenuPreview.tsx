import Image from "@/components/ui/Photo";
import Link from "next/link";
import { business } from "@/config/business";
import { formatPrice } from "@/lib/utils";

/** Lunch: one dish set large, five more as a printed bill of fare with price leaders. */
export default function MenuPreview() {
  const [lead, ...rest] = business.menu.filter((m) => m.popular).slice(0, 6);
  return (
    <section id="popular" data-tone="light" className="chapter bg-noon">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24 md:py-32">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="max-w-[16ch] font-serif text-[clamp(2.4rem,5vw,3.6rem)] leading-[1.02] tracking-[-0.02em]">What people order most</h2>
          <Link href="/menu" className="inline-flex min-h-11 items-center text-[15px] font-medium underline decoration-ink/25 underline-offset-[6px] transition-colors hover:decoration-accent">
            See the full menu, {business.menu.length} dishes and drinks
          </Link>
        </div>

        <div className="mt-14 grid gap-12 md:grid-cols-12 md:gap-10">
          <article className="md:col-span-6">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[6px] bg-line">
              <Image src={lead.image} alt={lead.name} fill sizes="(min-width: 768px) 48vw, 100vw" className="object-cover" />
            </div>
            <div className="mt-5 flex items-baseline gap-3">
              <h3 className="font-serif text-3xl">{lead.name}</h3>
              <span className="leader" aria-hidden="true" />
              <p className="font-serif text-2xl tabular-nums">{formatPrice(lead.price)}</p>
            </div>
            <p className="mt-2 max-w-[48ch] text-lg leading-relaxed text-roast">{lead.description}</p>
          </article>

          <ul className="md:col-span-6 md:pt-2">
            {rest.map((m) => (
              <li key={m.id} className="flex gap-5 border-t border-ink/12 py-5 first:border-t-0 first:pt-0">
                <div className="relative size-20 shrink-0 overflow-hidden rounded-[6px] bg-line sm:size-24">
                  <Image src={m.image} alt="" fill sizes="96px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-3">
                    <h3 className="font-serif text-xl leading-snug">{m.name}</h3>
                    <span className="leader" aria-hidden="true" />
                    <p className="font-medium tabular-nums">{formatPrice(m.price)}</p>
                  </div>
                  <p className="mt-1 leading-relaxed text-roast">{m.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
