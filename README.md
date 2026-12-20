# Ember Café — demo restaurant website

A mobile-first café website built with **Next.js (App Router) + Tailwind CSS**, ready to deploy free on Vercel.
Everything about the business lives in one file, `config/business.ts`, so it can be rebranded for a real client in minutes.

**What's included**
- Home page told as **one café day in chapters**: title page (7 am), morning story, lunch favourites, golden-hour gallery, evening reviews, a "right now" night chapter, then booking and visit for tomorrow
- **The day clock** (signature): a clock in the corner runs through the café's day as you scroll, then switches to the real local time at the café in the night chapter ("It's 2:04 am at Ember right now"). Tap it to jump between chapters
- Layered hero: three photos at different depths that move with scroll and mouse (static when reduced motion is on)
- `/menu` page with category tabs (All, Coffee, Breakfast, Mains, Desserts)
- Floating WhatsApp order button with a pre-filled message
- Table booking form that opens WhatsApp with the details filled in (no backend)
- AI chat assistant (Google Gemini) that answers from your config data, with a keyword fallback and rate limiting
- Live "Open now / Opens at…" status in the café's timezone
- SEO: title, meta description, Open Graph and Twitter tags, generated favicon and Apple icon, Restaurant schema (JSON-LD), `sitemap.xml`, `robots.txt`

---

## 1. Run it locally

You need **Node.js 20 or newer**.

```bash
npm install
cp .env.example .env.local   # then add your Gemini key (see step 4)
npm run dev
```

Open http://localhost:3000.

To test a production build: `npm run build && npm start`.

---

## 2. Rebrand for a client (about 10 minutes)

Open **`config/business.ts`** and change:

| What | Field |
| --- | --- |
| Name, logo text, tagline | `name`, `logoText`, `tagline`, `shortDescription` |
| Currency | `currency.symbol` (shown on the site) and `currency.code` (ISO code for SEO) |
| Phone and WhatsApp | `phone` (display), `phoneHref` (for calls), `whatsapp` (country code + number, digits only), `whatsappOrderMessage` |
| Address and map | `address`, `geo` (lat/lng for SEO), `mapQuery` (what the embedded Google Map searches for) |
| Opening hours | `hours` (24-hour "HH:MM"; add `closed: true` for closed days) and `timezone` |
| Colors | `colors`: background, text, borders, the accent, and one "light" per chapter (`dawn`, `morning`, `noon`, `golden`, `dusk`, `night`, `evening`) |
| Day clock | `day`: label and start/end time for each chapter |
| Hero layers / night chapter | `heroLayers` (room, cup, plate photos) and `night` (title, window photo) |
| Photos | `hero.image`, `about.image`, each menu item's `image`, `gallery` |
| Menu | `categories` and `menu` (set `popular: true` on the 6 dishes shown on the home page) |
| Reviews | `reviews`; set `reviewsAreSamples: false` once they are real reviews |
| Chat assistant | `chatbot.greeting`, `chatbot.suggestions`, `chatbot.extraKnowledge` (Wi-Fi, payments, pets…) |
| SEO | `siteUrl` (the live domain), `seo.title`, `seo.description`, `seo.keywords`, `seo.ogImage` |
| Agency credit | `credit.text` and `credit.url` |

**Photos:** the demo uses free Unsplash photos (Unsplash License), saved in `public/images/` as `photo-<id>.jpg` (original at `https://unsplash.com/photos/<id>`). `npm run images` downloads them again if the folder is missing. While each photo loads, a tiny blurred preview from `config/blur.ts` shows in its place.
To use the client's own photos, put them in `public/images/` and change the paths in `config/business.ts` (for example `"/images/hero.jpg"`). New photos load without the blurred preview until you add them to `config/blur.ts`.

**Fonts:** Young Serif (headings) and Figtree (body) are self-hosted in `app/fonts/` (both SIL Open Font License). To change them, replace the `.woff2` files and update the paths in `app/layout.tsx`.

Menu categories are typed: if you add a new category, also add it to the `Category` type at the top of the config file.

---

## 3. Deploy on Vercel (free)

**Fastest (no GitHub needed):** in the project folder run `npx vercel`, log in when asked, accept the defaults. Then `npx vercel env add GEMINI_API_KEY` and `npx vercel --prod`.

**With GitHub:**

1. Push the project to a GitHub repository.
2. Go to https://vercel.com/new, sign in with GitHub, and import the repository. Vercel detects Next.js automatically; keep the default settings.
3. Add the `GEMINI_API_KEY` environment variable (step 4) and click **Deploy**.
4. Once it's live, set `siteUrl` in `config/business.ts` to the real URL (for example `https://ember-cafe.vercel.app` or the client's domain) and push again. This keeps the sitemap, canonical URLs and social previews correct.

To use a custom domain: Vercel project → **Settings → Domains → Add**.

---

## 4. Add the Gemini API key

1. Create a free key at https://aistudio.google.com/apikey.
2. **Locally:** put it in `.env.local`:
   ```
   GEMINI_API_KEY=your-key-here
   ```
   Restart `npm run dev`.
3. **On Vercel:** project → **Settings → Environment Variables** → add `GEMINI_API_KEY` for Production (and Preview if you like) → redeploy.

Optional: set `GEMINI_MODEL` to use a different model (default `gemini-2.5-flash`).

The key is only used on the server (`app/api/chat/route.ts`) and is never sent to the browser.

**Without a key**, or if Gemini fails or times out, the assistant answers from simple keyword rules built from the config (menu items, prices, hours, location, bookings), so the widget always works.

**Rate limiting:** each visitor (by IP) can send 12 messages per minute. The limiter is in memory (`lib/rateLimit.ts`), so on Vercel it applies per server instance. That's fine for a demo; for a busy production site, swap it for Upstash Redis.

---

## Project structure

```
config/business.ts      ← all business data (edit this)
app/
  layout.tsx            fonts, brand colors, SEO metadata, global widgets
  page.tsx              home page sections
  menu/page.tsx         full menu with category tabs
  api/chat/route.ts     Gemini chat endpoint + fallback + rate limit
  sitemap.ts, robots.ts, icon.tsx, apple-icon.tsx
  globals.css           Tailwind + brand tokens + motion
components/
  layout/               on every page: Header, Footer, DayClock, MobileBar,
                        WhatsAppButton, ChatWidget, JsonLd (SEO)
  sections/             home page, top to bottom: Hero (+ HeroLayers), About,
                        MenuPreview, Gallery, Reviews, NightNow, Reservation, Location
  menu/                 /menu page: MenuBrowser (tabs), MenuCard
  ui/                   small shared pieces: OpenStatus, Reveal, WhatsAppIcon
docs/                   design notes (BRIEF.md, PRODUCT.md), not used by the site
lib/
  utils.ts              price formatting, WhatsApp links, opening-hours logic
  knowledge.ts          chatbot knowledge, system prompt, keyword fallback
  rateLimit.ts          in-memory rate limiter
```

## Performance notes

- Images go through `next/image` (AVIF/WebP, responsive sizes, lazy loading; only the hero loads eagerly).
- Fonts are self-hosted with `next/font/local`, so there are no third-party font requests.
- Pages are statically generated; only `/api/chat` runs on demand.
- The Google Map iframe is lazy-loaded.
- Motion is limited to one hero entrance plus light fade-ins, and turns off for visitors who prefer reduced motion.

Check the score after deploying with Chrome DevTools → Lighthouse, or https://pagespeed.web.dev.
