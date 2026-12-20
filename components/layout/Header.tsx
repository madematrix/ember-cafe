"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { business } from "@/config/business";

/** A masthead, not a toolbar. On the homepage the day clock is the navigation. */
export default function Header() {
  const home = usePathname() === "/";
  return (
    <header className={`relative z-30 ${home ? "bg-dawn" : "bg-noon"}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 lg:h-20">
        <Link href="/" className="inline-flex min-h-11 items-center font-serif text-2xl tracking-tight lg:text-[28px]">
          {business.logoText}
          <span className="ml-0.5 inline-block size-1.5 translate-y-[-2px] rounded-full bg-accent" aria-hidden="true" />
          <span className="sr-only"> café, home</span>
        </Link>
        <nav aria-label="Main" className={`items-center gap-7 text-[15px] ${home ? "hidden md:flex" : "flex"}`}>
          {home ? (
            <>
              <Link href="/menu" className="text-roast transition-colors hover:text-ink">Menu</Link>
              <a href="#reserve" className="text-roast transition-colors hover:text-ink">Book a table</a>
              <a href="#visit" className="text-roast transition-colors hover:text-ink">Visit</a>
              <a href={`tel:${business.phoneHref}`} className="rounded-full border border-ink/15 px-4 py-2 transition-colors hover:border-ink/40">
                {business.phone}
              </a>
            </>
          ) : (
            <Link href="/" className="rounded-full border border-ink/15 px-4 py-2 text-[15px] transition-colors hover:border-ink/40">
              Back to {business.logoText}
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
