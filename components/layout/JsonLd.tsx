import { business } from "@/config/business";

export default function JsonLd() {
  const a = business.address;
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: business.name,
    description: business.shortDescription,
    url: business.siteUrl,
    image: [business.hero.image, ...business.gallery.slice(0, 3).map((g) => g.src)],
    telephone: business.phoneHref,
    email: business.email,
    priceRange: business.priceRange,
    servesCuisine: business.cuisine,
    currenciesAccepted: business.currency.code,
    acceptsReservations: true,
    menu: `${business.siteUrl}/menu`,
    address: {
      "@type": "PostalAddress",
      streetAddress: a.street,
      addressLocality: a.city,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: business.geo.lat, longitude: business.geo.lng },
    openingHoursSpecification: business.hours
      .filter((h) => !h.closed)
      .map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: `https://schema.org/${h.day}`, opens: h.open, closes: h.close })),
    sameAs: Object.values(business.social).filter(Boolean),
    hasMenu: {
      "@type": "Menu",
      hasMenuSection: business.categories.map((cat) => ({
        "@type": "MenuSection",
        name: cat,
        hasMenuItem: business.menu
          .filter((m) => m.category === cat)
          .map((m) => ({
            "@type": "MenuItem",
            name: m.name,
            description: m.description,
            offers: { "@type": "Offer", price: m.price, priceCurrency: business.currency.code },
          })),
      })),
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
