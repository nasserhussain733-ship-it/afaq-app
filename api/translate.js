export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch { b = null; } }
  if (!b || typeof b !== "object") return res.status(400).json({ error: "محتوى الطلب غير صالح" });
  const text = typeof b.text === "string" ? b.text.trim() : "";
  if (!text || text.length > 15000) return res.status(400).json({ error: "النص غير صالح أو طويل جداً" });
  const sl = b.from === "ar" ? "ar" : "en";
  const tl = b.to === "en" ? "en" : "ar";
  if (sl === tl) return res.status(200).json({ text });

  const key = (process.env.GEMINI_API_KEY || "").trim();
  if (key) {
    const prompt = tl === "ar"
      ? "Translate the following English text into fluent, natural, well-ordered Modern Standard Arabic. Translate the meaning of whole phrases, never word by word. Do not add explanations or grammar notes. Output only the Arabic translation.\n\n" + text
      : "Translate the following Arabic text into natural English. Output only the translation.\n\n" + text;
    for (const model of ["gemini-2.5-flash", "gemini-2.5-flash-lite"]) {
      try {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": key },
          body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { thinkingConfig: { thinkingBudget: 0 } } }),
        });
        if (!r.ok) continue;
        const d = await r.json();
        const out = ((d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts) || []).map((x) => x.text || "").join("").trim();
        if (out) return res.status(200).json({ text: out });
      } catch {}
    }
  }
  try {
    const r = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${tl}&dt=t&q=${encodeURIComponent(text.slice(0, 4000))}`, { headers: { "User-Agent": "Mozilla/5.0" } });
    if (r.ok) {
      const d = await r.json();
      const out = Array.isArray(d && d[0]) ? d[0].map((s) => (Array.isArray(s) && typeof s[0] === "string" ? s[0] : "")).join("").trim() : "";
      if (out) return res.status(200).json({ text: out });
    }
  } catch {}
  return res.status(502).json({ error: "تعذّرت الترجمة حالياً" });
}
