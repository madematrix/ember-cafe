"use client";
import { useState } from "react";
import { business, type Category } from "@/config/business";
import MenuCard from "@/components/menu/MenuCard";

type Tab = "All" | Category;

export default function MenuBrowser() {
  const tabs: Tab[] = ["All", ...business.categories];
  const [tab, setTab] = useState<Tab>("All");
  const cats = tab === "All" ? business.categories : [tab];

  return (
    <>
      <div className="sticky top-0 z-30 -mx-5 border-b border-line bg-cream/90 px-5 backdrop-blur-md">
        <div role="tablist" aria-label="Menu categories" className="no-scrollbar -mx-5 flex snap-x scroll-px-5 gap-2 overflow-x-auto px-5 py-3 [mask-image:linear-gradient(to_right,#000_85%,transparent)] after:w-6 after:shrink-0 after:content-[''] sm:mx-0 sm:px-0 sm:[mask-image:none]">
          {tabs.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              aria-controls="menu-panel"
              onClick={(e) => {
                setTab(t);
                e.currentTarget.scrollIntoView({ inline: "nearest", block: "nearest" });
                const panel = document.getElementById("menu-panel");
                // already scrolled down? bring the new category to the top instead of leaving you mid-list
                if (panel && panel.getBoundingClientRect().top < 0) panel.scrollIntoView({ block: "start" });
              }}
              className={`h-11 shrink-0 snap-start rounded-full px-4 text-[15px] sm:px-5 transition-colors ${tab === t ? "bg-ink text-cream" : "border border-line text-roast hover:border-ink/30 hover:text-ink"}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div id="menu-panel" role="tabpanel" className="scroll-mt-20 pt-8 sm:pt-10">
        {cats.map((cat) => {
          const items = business.menu.filter((m) => m.category === cat);
          if (!items.length) return null;
          return (
            <section key={cat} className="mb-14 last:mb-0 sm:mb-20" aria-labelledby={`cat-${cat}`}>
              <div className="flex items-baseline justify-between border-b border-line pb-3">
                <h2 id={`cat-${cat}`} className="font-serif text-[1.75rem] sm:text-3xl">{cat}</h2>
                <p className="text-sm text-roast">{items.length} items</p>
              </div>
              <div className="mt-6 grid gap-x-6 gap-y-7 sm:mt-8 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-3">
                {items.map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
