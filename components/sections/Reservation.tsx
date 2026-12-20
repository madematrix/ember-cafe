"use client";
import { useMemo, useState } from "react";
import { business } from "@/config/business";
import { to12h, waLink } from "@/lib/utils";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

type Form = { name: string; phone: string; date: string; time: string; guests: string };
const empty: Form = { name: "", phone: "", date: "", time: "", guests: "2" };

const field =
  "mt-1.5 block h-12 w-full min-w-0 rounded-xl border border-line bg-cream px-4 text-base text-ink placeholder:text-roast/60 [&::-webkit-date-and-time-value]:text-left focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";

export default function Reservation() {
  const [f, setF] = useState<Form>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const today = useMemo(() => new Date().toISOString().split("T")[0], []);
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err: typeof errors = {};
    if (f.name.trim().length < 2) err.name = "Enter your name.";
    if (f.phone.replace(/\D/g, "").length < 7) err.phone = "Enter a phone number we can reach you on.";
    if (!f.date) err.date = "Choose a date.";
    if (!f.time) err.time = "Choose a time.";
    setErrors(err);
    if (Object.keys(err).length) return;

    const date = new Date(f.date + "T00:00").toLocaleDateString("en-US", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
    // Demo site: the booking form doubles as a lead form for MadeMatrix.
    // For a real café, use the booking message kept below instead.
    const msg = [
      `Hi MadeMatrix! I tried the table booking on the Ember Café demo and I want a website like this for my business.`,
      ``,
      `Name: ${f.name.trim()}`,
      `Phone: ${f.phone.trim()}`,
      `Business name:`,
      `Type of business:`,
      `City:`,
    ].join("\n");
    // Real café booking message:
    // `Hi ${business.name}, I'd like to book a table.\n\nName: ...\nPhone: ...\nDate: ${date}\nTime: ${to12h(f.time)}\nGuests: ${f.guests}`
    void date;
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  };

  const Err = ({ k }: { k: keyof Form }) =>
    errors[k] ? <p id={`${k}-err`} className="mt-1.5 text-sm text-accent">{errors[k]}</p> : null;

  return (
    <section id="reserve" data-tone="dark" className="chapter on-dark bg-evening">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-16 md:grid-cols-[1fr_1.2fr] md:gap-16 md:pt-32">
        <div>
          <h2 className="font-serif text-[clamp(2.4rem,5vw,3.6rem)] leading-[1.02] tracking-[-0.02em]">Book a table for tomorrow, or tonight</h2>
          <p className="mt-5 max-w-[38ch] text-lg leading-relaxed text-cream/75">
            Fill this in and we'll open WhatsApp with your booking ready to send. {business.reservations.note}
          </p>
          <p className="mt-6 text-cream/75">
            Prefer to call? <a href={`tel:${business.phoneHref}`} className="font-medium text-cream underline decoration-cream/30 underline-offset-4 hover:decoration-accent">{business.phone}</a>
          </p>
        </div>

        <form onSubmit={submit} noValidate className="grid grid-cols-2 gap-x-3 gap-y-5 rounded-[14px] bg-paper p-5 text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,.6)] sm:gap-x-5 sm:p-8">
          <label className="col-span-2">
            <span className="text-sm font-medium">Name</span>
            <input className={field} value={f.name} onChange={set("name")} autoComplete="name" placeholder="Your full name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
            <Err k="name" />
          </label>
          <label className="col-span-2">
            <span className="text-sm font-medium">Phone</span>
            <input className={field} value={f.phone} onChange={set("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder={business.phone} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-err" : undefined} />
            <Err k="phone" />
          </label>
          <label>
            <span className="text-sm font-medium">Date</span>
            <input className={field} value={f.date} onChange={set("date")} type="date" min={today} aria-invalid={!!errors.date} aria-describedby={errors.date ? "date-err" : undefined} />
            <Err k="date" />
          </label>
          <label>
            <span className="text-sm font-medium">Time</span>
            <input className={field} value={f.time} onChange={set("time")} type="time" step={900} aria-invalid={!!errors.time} aria-describedby={errors.time ? "time-err" : undefined} />
            <Err k="time" />
          </label>
          <label className="col-span-2">
            <span className="text-sm font-medium">Guests</span>
            <select className={field} value={f.guests} onChange={set("guests")}>
              {Array.from({ length: business.reservations.maxGuests }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>
              ))}
            </select>
          </label>
          <button type="submit" className="inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-accent px-7 font-medium text-accent-ink transition-[filter,transform] hover:brightness-110 active:scale-[.98] col-span-2">
            <WhatsAppIcon /> Send booking on WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
