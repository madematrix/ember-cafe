import Image from "@/components/ui/Photo";
import type { MenuItem } from "@/config/business";
import { formatPrice } from "@/lib/utils";

/** Phones: a compact row (thumbnail + text) so the menu reads like a menu. From 640px: a photo card. */
export default function MenuCard({ item, priority = false }: { item: MenuItem; priority?: boolean }) {
  return (
    <article className="group flex gap-4 sm:block">
      <div className="relative size-24 shrink-0 overflow-hidden rounded-[14px] bg-line sm:aspect-[4/3] sm:size-auto sm:rounded-[18px]">
        <Image
          src={item.image}
          alt={item.name}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 96px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3 sm:mt-4 sm:gap-4">
          <h3 className="font-serif text-lg leading-snug sm:text-xl">{item.name}</h3>
          <p className="shrink-0 font-medium tabular-nums">{formatPrice(item.price)}</p>
        </div>
        <p className="mt-1 text-[15px] leading-relaxed text-roast sm:mt-1.5 sm:text-base">{item.description}</p>
        {item.tags?.length ? (
          <p className="mt-2 flex gap-2">
            {item.tags.map((t) => (
              <span key={t} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-roast">
                {t}
              </span>
            ))}
          </p>
        ) : null}
      </div>
    </article>
  );
}
