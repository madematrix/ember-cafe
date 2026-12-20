import type { Metadata } from "next";
import { business } from "@/config/business";
import { waLink } from "@/lib/utils";
import MenuBrowser from "@/components/menu/MenuBrowser";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Menu",
  description: `The full ${business.name} menu: ${business.categories.join(", ").toLowerCase()}, with prices.`,
  alternates: { canonical: "/menu" },
  openGraph: { title: `Menu | ${business.name}`, url: `${business.siteUrl}/menu` },
};

export default function MenuPage() {
  return (
    <div className="bg-noon"><div className="mx-auto max-w-6xl px-5 pb-24 pt-12 sm:pt-16">
      <header className="mb-10 max-w-2xl">
        <h1 className="font-serif text-5xl leading-[1] tracking-tight sm:text-6xl">The menu</h1>
        <p className="mt-4 text-lg leading-relaxed text-roast">
          Everything is made in our kitchen, every day. Prices include taxes. Tell us about allergies when you order.
        </p>
        <a href={waLink(business.whatsappOrderMessage)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex h-12 items-center gap-2.5 rounded-full bg-accent px-6 font-medium text-accent-ink hover:brightness-110">
          <WhatsAppIcon /> Order on WhatsApp
        </a>
      </header>
      <MenuBrowser />
    </div></div>
  );
}
