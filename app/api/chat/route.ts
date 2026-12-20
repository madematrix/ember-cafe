import { NextResponse } from "next/server";
import { fallbackAnswer, systemPrompt } from "@/lib/knowledge";
import { rateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";

type Msg = { role: "user" | "assistant"; content: string };

const MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";
const MAX_MESSAGES = 10;
const MAX_CHARS = 500;

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "anon";
  const rl = rateLimit(`chat:${ip}`, 12, 60_000);
  if (!rl.ok) {
    return NextResponse.json(
      { reply: `You're sending messages quickly. Try again in ${rl.retryAfter} seconds.`, source: "limit" },
      { status: 429, headers: { "Retry-After": String(rl.retryAfter) } }
    );
  }

  let messages: Msg[] = [];
  try {
    const body = await req.json();
    messages = (Array.isArray(body?.messages) ? body.messages : [])
      .filter((m: Msg) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .slice(-MAX_MESSAGES)
      .map((m: Msg) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  } catch {
    return NextResponse.json({ reply: "That message couldn't be read. Try sending it again.", source: "error" }, { status: 400 });
  }

  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  if (!lastUser) return NextResponse.json({ reply: "Ask me anything about the café.", source: "fallback" });

  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({ reply: fallbackAnswer(lastUser.content), source: "fallback" });

  try {
    // Gemini expects alternating turns starting with "user".
    const contents = messages
      .slice(messages.findIndex((m) => m.role === "user"))
      .map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] }));

    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt() }] },
        contents,
        generationConfig: { temperature: 0.4, maxOutputTokens: 300, thinkingConfig: { thinkingBudget: 0 } },
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Gemini ${res.status}: ${(await res.text()).slice(0, 200)}`);
    const data = await res.json();
    const reply: string | undefined = data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("").trim();
    if (!reply) throw new Error("Empty Gemini reply");
    return NextResponse.json({ reply, source: "ai" });
  } catch (err) {
    console.error("[chat] falling back:", err);
    return NextResponse.json({ reply: fallbackAnswer(lastUser.content), source: "fallback" });
  }
}
