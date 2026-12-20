"use client";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { business } from "@/config/business";
import { fallbackAnswer } from "@/lib/knowledge";

type Msg = { role: "user" | "assistant"; content: string };

/** Turns bare URLs and "/menu" into links; everything else stays text. */
function Linkify({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s)]+|\/menu\b)/g);
  return (
    <>
      {parts.map((p, i) =>
        /^(https?:\/\/|\/menu)/.test(p) ? (
          <a key={i} href={p} className="underline underline-offset-2" target={p.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
            {p.startsWith("https://wa.me") ? "WhatsApp" : p}
          </a>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "assistant", content: business.chatbot.greeting }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  // The phone action bar opens and closes the chat from outside.
  useEffect(() => {
    const toggle = () => setOpen((v) => !v);
    window.addEventListener("ember:chat-toggle", toggle);
    return () => window.removeEventListener("ember:chat-toggle", toggle);
  }, []);
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("ember:chat-state", { detail: open }));
  }, [open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const send = async (text: string) => {
    const q = text.trim();
    if (!q || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content: q }];
    setMsgs(next);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // skip the canned greeting; send recent turns only
        body: JSON.stringify({ messages: next.slice(1).slice(-10) }),
      });
      const data = await res.json();
      setMsgs((m) => [...m, { role: "assistant", content: data.reply ?? fallbackAnswer(q) }]);
    } catch {
      // API unreachable (offline, static hosting): answer from the config in the browser.
      setMsgs((m) => [...m, { role: "assistant", content: fallbackAnswer(q) }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Chat with us"}
        aria-expanded={open}
        aria-controls="chat-panel"
        className="fixed bottom-5 right-5 z-50 hidden h-14 min-w-14 items-center justify-center gap-2 rounded-full bg-ink px-4 pr-5 sm:inline-flex text-cream shadow-[0_10px_30px_-8px_rgba(42,24,16,.55)] transition-transform hover:scale-[1.03] active:scale-95"
      >
        {open ? <X className="size-5" /> : <MessageCircle className="size-5" />}
        <span className="text-[15px] font-medium">{open ? "Close" : "Ask us"}</span>
      </button>

      {open && (
        <div
          id="chat-panel"
          role="dialog"
          aria-label={business.chatbot.botName}
          className="fixed inset-x-3 bottom-[calc(4.9rem+env(safe-area-inset-bottom))] z-50 flex max-h-[min(68svh,560px)] flex-col overflow-hidden rounded-[22px] border border-line bg-paper shadow-[0_24px_60px_-20px_rgba(42,24,16,.45)] sm:inset-x-auto sm:bottom-[5.25rem] sm:right-5 sm:w-[380px]"
        >
          <div className="flex items-center gap-3 border-b border-line px-5 py-4">
            <span className="ember-dot size-2.5 rounded-full bg-accent" aria-hidden="true" />
            <div>
              <p className="font-serif text-lg leading-tight">{business.chatbot.botName}</p>
              <p className="text-xs text-roast">Usually answers instantly</p>
            </div>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <p className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed ${m.role === "user" ? "rounded-br-md bg-ink text-cream" : "rounded-bl-md bg-cream text-ink"}`}>
                  <Linkify text={m.content} />
                </p>
              </div>
            ))}
            {busy && (
              <div className="flex gap-1 px-2 py-2" aria-label="Typing">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="size-1.5 animate-pulse rounded-full bg-roast/60" style={{ animationDelay: `${d * 120}ms` }} />
                ))}
              </div>
            )}
            {msgs.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {business.chatbot.suggestions.map((s) => (
                  <button key={s} onClick={() => send(s)} className="min-h-10 rounded-full border border-line px-3.5 py-2 text-sm text-roast hover:border-accent hover:text-ink">
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex gap-2 border-t border-line p-3"
          >
            <label htmlFor="chat-input" className="sr-only">Your question</label>
            <input
              id="chat-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={500}
              placeholder="Ask about the menu, hours…"
              className="h-11 flex-1 rounded-full border border-line bg-cream px-4 text-base focus:border-accent focus:outline-none"
            />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Send" className="grid size-11 place-items-center rounded-full bg-accent text-accent-ink disabled:opacity-40">
              <Send className="size-[18px]" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
