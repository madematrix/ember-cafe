import Image from "@/components/ui/Photo";
import { business } from "@/config/business";
import Reveal from "@/components/ui/Reveal";

/** Morning: an editorial spread. Story beside a captioned photo, promises as a ruled list. */
export default function About() {
  const a = business.about;
  return (
    <section id="about" data-tone="light" className="chapter bg-morning">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24 md:py-32">
        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-5 md:pt-6">
            <h2 className="font-serif text-[clamp(2.4rem,5vw,3.6rem)] leading-[1.02] tracking-[-0.02em]">{a.title}</h2>
            <div className="mt-7 space-y-5 text-lg leading-[1.75] text-roast">
              {a.story.map((p, i) => (
                <p key={i} className={i === 0 ? "first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-[3.6rem] first-letter:leading-[0.8] first-letter:text-ink" : ""}>
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
          <figure className="md:col-span-6 md:col-start-7">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-line">
              <Image src={a.image} alt={a.imageAlt} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-3 text-sm text-roast">{a.imageAlt}. Seats fill from 8.</figcaption>
          </figure>
        </div>

        <dl className="mt-20 grid border-t border-ink/15 md:grid-cols-3">
          {a.highlights.map((h) => (
            <div key={h.title} className="border-b border-ink/15 py-7 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0">
              <dt className="font-serif text-2xl">{h.title}</dt>
              <dd className="mt-2 max-w-[34ch] leading-relaxed text-roast">{h.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
