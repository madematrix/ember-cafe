"use client";
import Image from "@/components/ui/Photo";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { business } from "@/config/business";

// Bento layout: some tiles span two rows/cols on larger screens.
// phones: two wide tiles break up the grid; from 640px the bento layout takes over
const spans = ["col-span-2 sm:col-span-1 sm:row-span-2", "", "", "sm:col-span-2", "", "col-span-2 sm:col-span-1 sm:row-span-2", "", "sm:col-span-2"];

export default function Gallery() {
  const photos = business.gallery;
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = useCallback(() => {
    dialogRef.current?.close();
  }, []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  return (
    <section id="gallery" data-tone="light" className="chapter bg-golden">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24 md:py-32">
      <div className="grid gap-4 md:grid-cols-12 md:items-end">
        <h2 className="font-serif text-[clamp(2.4rem,5vw,3.6rem)] leading-[1.02] tracking-[-0.02em] md:col-span-7">The light gets good around five</h2>
        <p className="max-w-[36ch] text-lg leading-relaxed text-ink/75 md:col-span-4 md:col-start-9">The room, the plates and the people. Tap any photo to see it larger.</p>
      </div>

      <ul className="mt-8 grid grid-flow-dense auto-rows-[44vw] sm:mt-12 grid-cols-2 gap-3 sm:auto-rows-[200px] sm:grid-cols-4">
        {photos.map((p, i) => (
          <li key={p.src + i} className={spans[i] ?? ""}>
            <button
              onClick={() => open(i)}
              className="group relative block size-full overflow-hidden rounded-[6px] bg-ink/10"
              aria-label={`Open photo: ${p.alt}`}
            >
              <Image src={p.src} alt={p.alt} fill sizes={`(min-width: 640px) 25vw, ${i === 0 || i === 5 ? "100vw" : "50vw"}`} className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === dialogRef.current && close()}
        className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-[rgba(20,10,5,.92)]"
        aria-label="Photo viewer"
      >
        {index !== null && (
          <div
            className="flex h-full flex-col items-center justify-center px-4"
            onClick={(e) => e.target === e.currentTarget && close()}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <div className="relative h-[75svh] w-full max-w-5xl">
              <Image src={photos[index].src} alt={photos[index].alt} fill sizes="100vw" className="object-contain" />
            </div>
            <p className="mt-4 text-sm text-cream/80">
              {photos[index].alt} <span className="text-cream/50">({index + 1} of {photos.length})</span>
            </p>
            <button onClick={close} aria-label="Close photo viewer" className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-cream/10 text-cream hover:bg-cream/20">
              <X className="size-5" />
            </button>
            <button onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-cream/10 text-cream hover:bg-cream/20">
              <ChevronLeft className="size-5" />
            </button>
            <button onClick={() => step(1)} aria-label="Next photo" className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-cream/10 text-cream hover:bg-cream/20">
              <ChevronRight className="size-5" />
            </button>
          </div>
        )}
      </dialog>
      </div>
    </section>
  );
}
