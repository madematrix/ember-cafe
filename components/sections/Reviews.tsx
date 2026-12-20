import { Star } from "lucide-react";
import { business } from "@/config/business";

/** Evening: one voice set large, the rest in a quiet row. */
export default function Reviews() {
  const [lead, ...rest] = business.reviews;
  const Stars = ({ n }: { n: number }) => (
    <span className="flex gap-0.5 text-[#F0B37E]" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, s) => (
        <Star key={s} className={`size-4 ${s < n ? "fill-current" : "opacity-30"}`} aria-hidden="true" />
      ))}
    </span>
  );
  return (
    <section id="reviews" data-tone="dark" className="chapter on-dark bg-dusk">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24 md:py-32">
        <div className="flex items-baseline justify-between gap-6">
          <h2 className="font-serif text-[clamp(2rem,4vw,2.8rem)] leading-tight">What guests say</h2>
          {business.reviewsAreSamples && <p className="text-xs text-cream/60">Sample reviews</p>}
        </div>

        <figure className="mt-12 max-w-4xl">
          <Stars n={lead.rating} />
          <blockquote className="mt-6 font-serif text-[clamp(1.8rem,4.2vw,3.2rem)] leading-[1.18] tracking-[-0.01em]">“{lead.text}”</blockquote>
          <figcaption className="mt-6 text-cream/70">{lead.name}</figcaption>
        </figure>

        <ul className="mt-20 grid gap-10 border-t border-cream/15 pt-10 md:grid-cols-3 md:gap-8">
          {rest.map((r) => (
            <li key={r.name}>
              <figure>
                <Stars n={r.rating} />
                <blockquote className="mt-4 text-lg leading-relaxed text-cream/90">“{r.text}”</blockquote>
                <figcaption className="mt-4 text-sm text-cream/60">{r.name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
