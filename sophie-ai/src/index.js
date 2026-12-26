// The live AI behind brightlume.agency/demo. It runs on Cloudflare's free plan and needs no API key.
// The instructions it follows are read from the website, so visitors can't use it for anything else.
const PROMPTS = "https://brightlume.agency/demo/prompts.json";
const ALLOWED = /^https:\/\/(www\.)?brightlume\.agency$/;
const cache = new Map(); // page version -> instructions, so the page and the AI always use the same line numbers
const seen = new Map(); // visitor address -> times of recent messages

async function prompts(version) {
  const v = /^\d{1,4}$/.test(version) ? String(version) : "0", old = cache.get(v);
  if (old && Date.now() - old.at < 300000) return old.data;
  const res = await fetch(`${PROMPTS}?v=${v}`, { cf: { cacheTtl: 300 } });
  if (res.ok) { if (cache.size > 20) cache.clear(); cache.set(v, { at: Date.now(), data: await res.json() }); }
  if (!cache.has(v)) throw new Error("no prompts");
  return cache.get(v).data;
}
function tooMany(ip) {
  const now = Date.now(), list = (seen.get(ip) || []).filter(t => now - t < 600000);
  list.push(now); seen.set(ip, list);
  if (seen.size > 5000) seen.clear();
  return list.length > 60;
}
const clean = (v, n) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, n);

function read(text, mode) {
  const found = text.match(/\{[\s\S]*\}/);
  if (found) return JSON.parse(found[0]);
  if (mode === "chat" && text && !/[{}<>]/.test(text)) return { reply: text.slice(0, 500) }; // a good answer in plain words
  throw new Error("no answer: " + text.slice(0, 80));
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const headers = { "Content-Type": "application/json", "Vary": "Origin", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Allow-Methods": "POST", "Access-Control-Max-Age": "86400" };
    if (ALLOWED.test(origin)) headers["Access-Control-Allow-Origin"] = origin;
    const send = (body, status = 200) => new Response(JSON.stringify(body), { status, headers });
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (request.method === "GET") return send({ ok: true, service: "Sophie live AI" });
    if (request.method !== "POST" || !ALLOWED.test(origin)) return send({ error: "Not allowed" }, 403);
    if (tooMany(request.headers.get("CF-Connecting-IP") || "")) return send({ error: "Too many messages" }, 429);
    let body, set;
    try { body = await request.json(); } catch { return send({ error: "Bad request" }, 400); }
    try { set = await prompts(body.v); } catch { return send({ error: "Not ready" }, 503); }
    const mode = body.mode === "call" ? "call" : "chat", system = Object.hasOwn(set[mode], body.kind) && set[mode][body.kind];
    const turns = (Array.isArray(body.turns) ? body.turns : []).slice(-12).map(t => ({ role: t.who === "you" ? "user" : "assistant", content: clean(t.text, 400) })).filter(t => t.content);
    if (!system || !turns.length || turns.at(-1).role !== "user") return send({ error: "Bad request" }, 400);
    const s = body.state || {}, now = `So far: time chosen: ${clean(s.slot, 12) || "none"}. Name: ${clean(s.name, 40) || "none"}. Booked: ${s.booked ? "yes" : "no"}.`;
    while (turns[0].role === "assistant" && turns.length > 1) turns.shift();
    // Keep the history in the same shape as the reply we want, and repeat the format at the end.
    if (mode === "chat") for (const t of turns) if (t.role === "assistant") t.content = JSON.stringify({ reply: t.content });
    turns.at(-1).content += "\n\n(Reply with the JSON only.)";
    const messages = [{ role: "system", content: system + "\n\n" + now }, ...turns];
    const slow = ms => new Promise((_, no) => setTimeout(() => no(new Error("slow")), ms));
    for (const [i, model] of set.models.entries()) {
      try {
        const out = await Promise.race([slow(mode === "call" ? (i ? 1400 : 2500) : 4000), env.AI.run(model, { messages, max_tokens: 220, temperature: mode === "call" ? 0.2 : 0.4, chat_template_kwargs: { enable_thinking: false } })]);
        const text = out?.choices?.[0]?.message?.content ?? out?.response ?? "";
        const json = typeof text === "object" ? text : read(text.replace(/<think>[\s\S]*?<\/think>/g, "").trim(), mode);
        return send({ ...json, model });
      } catch (e) { console.log(model, String(e).slice(0, 200)); }
    }
    return send({ error: "The AI is busy" }, 503);
  },
};
