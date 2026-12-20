import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-32 text-center">
      <h1 className="font-serif text-5xl">This page isn't on the menu</h1>
      <p className="mt-4 text-lg text-roast">The link may be old or mistyped.</p>
      <Link href="/" className="mt-8 inline-flex h-12 items-center rounded-full bg-ink px-6 text-cream hover:bg-accent">Go to the homepage</Link>
    </div>
  );
}
