import { business, type DayHours } from "@/config/business";

export const formatPrice = (n: number) =>
  `${business.currency.symbol}${n.toLocaleString("en-US")}`;

export const waLink = (message: string) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;

export const fullAddress = () => {
  const a = business.address;
  return `${a.street}, ${a.city}, ${a.region} ${a.postalCode}`;
};

export const mapEmbedUrl = () =>
  `https://www.google.com/maps?q=${encodeURIComponent(business.mapQuery)}&output=embed`;

export const mapLinkUrl = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.mapQuery)}`;

/** "08:00" -> "8:00 am" */
export const to12h = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hh = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hh} ${suffix}` : `${hh}:${String(m).padStart(2, "0")} ${suffix}`;
};

export const hoursLabel = (d: DayHours) =>
  d.closed ? "Closed" : `${to12h(d.open)} – ${to12h(d.close)}`;

/** Current weekday + minutes in the business's own timezone. */
function nowInBusinessTz(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: business.timezone,
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return { day: get("weekday"), minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

export function openStatus(date = new Date()) {
  const { day, minutes } = nowInBusinessTz(date);
  const today = business.hours.find((h) => h.day === day);
  if (!today || today.closed) return { open: false, today, text: "Closed today" };
  const o = toMin(today.open);
  const c = toMin(today.close);
  if (minutes >= o && minutes < c) return { open: true, today, text: `Open now until ${to12h(today.close)}` };
  if (minutes < o) return { open: false, today, text: `Opens today at ${to12h(today.open)}` };
  return { open: false, today, text: "Closed for today" };
}

/** Compact hours, grouping consecutive days with the same times. */
export function groupedHours() {
  const groups: { days: string[]; label: string }[] = [];
  for (const d of business.hours) {
    const label = hoursLabel(d);
    const last = groups[groups.length - 1];
    if (last && last.label === label) last.days.push(d.day);
    else groups.push({ days: [d.day], label });
  }
  return groups.map((g) => ({
    days: g.days.length > 1 ? `${g.days[0].slice(0, 3)} – ${g.days[g.days.length - 1].slice(0, 3)}` : g.days[0].slice(0, 3),
    label: g.label,
  }));
}
