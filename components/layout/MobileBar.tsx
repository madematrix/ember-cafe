"use client";
import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { business } from "@/config/business";
import { waLink } from "@/lib/utils";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

/**
 * Phones only (below 640px): one thumb-height bar at the bottom of the screen
 * instead of floating bubbles that sit on top of the content.
 * It slides in once the hero's own buttons have scrolled away.
 */
export default function MobileBar() {
  const [shown, setShown] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.55);
    const onChat = (e: Event) => setChatOpen((e as CustomEvent<boolean>).detail);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("ember:chat-state", onChat);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("ember:chat-state", onChat);
    };
  }, []);

  const visible = shown || chatOpen;

  return (
    <nav
      aria-label="Quick actions"
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-line bg-paper/95 px-3 pb-[calc(0.6rem+env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-md transition-transform duration-300 ease-out sm:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      inert={!visible}
    >
      <div className="flex items-center gap-2">
        <a
          href={waLink(business.whatsappOrderMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-accent font-medium text-accent-ink active:brightness-95"
        >
          <WhatsAppIcon className="size-5" /> Order on WhatsApp
        </a>
        <a
          href={`tel:${business.phoneHref}`}
          aria-label={`Call ${business.phone}`}
          className="grid size-12 shrink-0 place-items-center rounded-full border border-ink/15 text-ink active:bg-cream"
        >
          <Phone className="size-5" />
        </a>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("ember:chat-toggle"))}
          aria-label={chatOpen ? "Close chat" : "Ask us a question"}
          aria-expanded={chatOpen}
          aria-controls="chat-panel"
          className={`grid size-12 shrink-0 place-items-center rounded-full ${chatOpen ? "bg-accent text-accent-ink" : "bg-ink text-cream"}`}
        >
          <MessageCircle className="size-5" />
        </button>
      </div>
    </nav>
  );
}
