const ALLOWED = new Set(["gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-2.5-pro"]);
const FALLBACKS = ["gemini-2.5-flash", "gemini-2.5-flash-lite"];
const IMG = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

function normParts(raw) {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 20) return null;
  const out = [];
  for (const p of raw) {
    if (!p || typeof p !== "object") return null;
    if (typeof p.text === "string") {
      if (!p.text.trim() || p.text.length > 200000) return null;
      out.push({ text: p.text });
      continue;
    }
    const inl = p.inlineData || p.inline_data;
    if (inl && typeof inl === "object") {
      const mime = inl.mimeType || inl.mime_type;
      if (typeof mime !== "string" || !IMG.has(mime) || typeof inl.data !== "string" || !inl.data) return null;
      out.push({ inlineData: { mimeType: mime, data: inl.data } });
      continue;
    }
    return null;
  }
  return out;
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const key = (process.env.GEMINI_API_KEY || "").trim();
  if (!key) return res.status(500).json({ error: "مفتاح Gemini API غير مضاف في إعدادات Vercel (GEMINI_API_KEY)." });

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = null; } }
  if (!body || typeof body !== "object") return res.status(400).json({ error: "محتوى الطلب غير صالح" });

  const parts = normParts(body.parts);
  if (!parts) return res.status(400).json({ error: "بيانات الإدخال غير صالحة أو فارغة" });

  const wanted = typeof body.model === "string" && ALLOWED.has(body.model.trim()) ? body.model.trim() : "gemini-2.5-flash";
  const gen = {};
  if (body.json === true) gen.responseMimeType = "application/json";
  const mt = Math.floor(Number(body.maxOutputTokens));
  if (Number.isFinite(mt) && mt >= 1 && mt <= 65536) gen.maxOutputTokens = mt;

  let lastStatus = 500, lastMsg = "";
  for (const model of [...new Set([wanted, ...FALLBACKS])]) {
    const cfg = { ...gen };
    if (model !== "gemini-2.5-pro") cfg.thinkingConfig = { thinkingBudget: 0 };
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({ contents: [{ role: "user", parts }], generationConfig: cfg }),
      });
      const d = await r.json().catch(() => ({}));
      if (r.ok) {
        const cand = d.candidates && d.candidates[0];
        const text = ((cand && cand.content && cand.content.parts) || []).map((x) => x.text || "").join("").trim();
        if (!text) { lastStatus = 502; lastMsg = "رد فارغ من النموذج"; continue; }
        return res.status(200).json({ text, finish: (cand && cand.finishReason) || "" });
      }
      lastStatus = r.status;
      lastMsg = (d.error && d.error.message) || "HTTP " + r.status;
      if (r.status === 404 || r.status === 429 || r.status >= 500) continue;
      break;
    } catch (e) {
      lastStatus = 502; lastMsg = String((e && e.message) || e);
    }
  }
  if (/API key not valid|API_KEY_INVALID/i.test(lastMsg)) return res.status(400).json({ error: "مفتاح Gemini API غير صالح." });
  if (lastStatus === 429) return res.status(429).json({ error: "تم تجاوز حد الطلبات مؤقتاً. حاول بعد لحظات." });
  return res.status(lastStatus >= 400 && lastStatus < 600 ? lastStatus : 500).json({ error: lastMsg || "خطأ في الخادم" });
}
