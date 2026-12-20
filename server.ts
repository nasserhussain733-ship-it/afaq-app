import "dotenv/config";
import express, { type NextFunction, type Request, type Response } from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, type Part } from "@google/genai";

const DEFAULT_MODEL = "gemini-3.5-flash-lite";

const ALLOWED_MODELS = new Set([
  "gemini-3.5-flash-lite",
  "gemini-3.8-flash",
]);

// أسماء قديمة أو متقاعدة تُحوَّل تلقائياً إلى النماذج الحالية
const LEGACY_MODEL_ALIASES: Record<string, string> = {
  "gemini-2.5-flash": "gemini-3.5-flash-lite",
  "gemini-2.5-flash-lite": "gemini-3.5-flash-lite",
  "gemini-2.5-pro": "gemini-3.8-flash",
  "gemini-3.1-flash-lite": "gemini-3.5-flash-lite",
  "gemini-4-hydrogen": "gemini-3.5-flash-lite",
};

const MODEL_FALLBACKS = [
  "gemini-3.5-flash-lite",
  "gemini-3.8-flash",
];

let preferredFallbackModel: string | null = null;

const ALLOWED_IMAGE_MIMES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

const MAX_PARTS = 20;
const MAX_TEXT_CHARS = 200_000;
const MAX_IMAGE_BASE64_CHARS = 20 * 1024 * 1024;
const BASE64_RE = /^[A-Za-z0-9+/=\r\n]+$/;

let cachedKey = "";
let cachedAi: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI | null {
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  if (!apiKey) return null;
  if (!cachedAi || cachedKey !== apiKey) {
    cachedKey = apiKey;
    cachedAi = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return cachedAi;
}

function resolveModel(input: unknown): string | null {
  if (input == null || input === "") return DEFAULT_MODEL;
  if (typeof input !== "string") return null;
  const trimmed = input.trim();
  if (!trimmed) return DEFAULT_MODEL;
  const normalized = LEGACY_MODEL_ALIASES[trimmed] || trimmed;
  return ALLOWED_MODELS.has(normalized) ? normalized : null;
}

interface RawInlineData {
  mimeType?: unknown;
  mime_type?: unknown;
  data?: unknown;
}

interface RawPart {
  text?: unknown;
  inlineData?: RawInlineData;
  inline_data?: RawInlineData;
}

function normalizeParts(rawParts: unknown): Part[] | null {
  if (!Array.isArray(rawParts) || rawParts.length === 0 || rawParts.length > MAX_PARTS) {
    return null;
  }
  const out: Part[] = [];
  for (const item of rawParts) {
    if (!item || typeof item !== "object" || Array.isArray(item)) return null;
    const part = item as RawPart;
    if (typeof part.text === "string") {
      if (!part.text.trim() || part.text.length > MAX_TEXT_CHARS) return null;
      out.push({ text: part.text });
      continue;
    }
    const inline = part.inlineData ?? part.inline_data;
    if (inline && typeof inline === "object" && !Array.isArray(inline)) {
      const mimeRaw = inline.mimeType ?? inline.mime_type;
      const dataRaw = inline.data;
      if (
        typeof mimeRaw !== "string" ||
        !ALLOWED_IMAGE_MIMES.has(mimeRaw) ||
        typeof dataRaw !== "string" ||
        dataRaw.length === 0 ||
        dataRaw.length > MAX_IMAGE_BASE64_CHARS ||
        !BASE64_RE.test(dataRaw)
      ) {
        return null;
      }
      out.push({
        inlineData: {
          mimeType: mimeRaw,
          data: dataRaw,
        },
      });
      continue;
    }
    return null;
  }
  return out.length > 0 ? out : null;
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const __dirname = path.dirname(fileURLToPath(import.meta.url));

  app.use(express.json({ limit: "30mb" }));

  app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError && "body" in err && req.path.startsWith("/api/")) {
      res.status(400).json({ error: "صيغة الطلب غير صالحة (JSON)" });
      return;
    }
    if (
      err &&
      typeof err === "object" &&
      "type" in err &&
      (err as { type?: string }).type === "entity.too.large" &&
      req.path.startsWith("/api/")
    ) {
      res.status(413).json({ error: "حجم البيانات المرسلة كبير جداً" });
      return;
    }
    next(err);
  });

  app.post("/api/gemini/generate", async (req: Request, res: Response) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(500).json({
        error: "مفتاح Gemini API غير مهيأ على الخادم. يرجى إضافته في Settings > Secrets.",
      });
      return;
    }

    const body = req.body;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      res.status(400).json({ error: "محتوى الطلب غير صالح" });
      return;
    }

    const model = resolveModel((body as { model?: unknown }).model);
    if (!model) {
      res.status(400).json({
        error: "النموذج غير مدعوم. استخدم gemini-3.5-flash-lite.",
      });
      return;
    }

    const parts = normalizeParts((body as { parts?: unknown }).parts);
    if (!parts) {
      res.status(400).json({ error: "بيانات الإدخال المطلوبة غير صالحة أو فارغة" });
      return;
    }

    const config: {
      responseMimeType?: string;
      maxOutputTokens?: number;
    } = {};

    if ((body as { json?: unknown }).json === true) {
      config.responseMimeType = "application/json";
    }

    const rawMaxTok = (body as { maxOutputTokens?: unknown }).maxOutputTokens;
    if (typeof rawMaxTok === "number" && Number.isFinite(rawMaxTok)) {
      const clamped = Math.floor(rawMaxTok);
      if (clamped >= 1 && clamped <= 65536) {
        config.maxOutputTokens = clamped;
      }
    }

    const isNotFound = (err: unknown) => {
      const msg = err instanceof Error ? err.message : String(err);
      const st = typeof (err as { status?: unknown })?.status === "number" ? (err as { status: number }).status : 0;
      return st === 404 || /NOT_FOUND|not found|is not supported/i.test(msg);
    };

    const candidates = Array.from(
      new Set([
        ...(preferredFallbackModel ? [preferredFallbackModel] : []),
        model,
        ...MODEL_FALLBACKS,
      ])
    );

    let lastErr: unknown = null;
    for (const candidate of candidates) {
      try {
        const response = await ai.models.generateContent({
          model: candidate,
          contents: [{ role: "user", parts }],
          ...(Object.keys(config).length > 0 ? { config } : {}),
        });

        const text = response.text ?? "";
        if (!text) {
          res.status(502).json({ error: "رد فارغ من النموذج" });
          return;
        }

        if (candidate !== model) {
          preferredFallbackModel = candidate;
        }
        const finish = response.candidates?.[0]?.finishReason || "";
        res.json({ text, finish });
        return;
      } catch (err) {
        lastErr = err;
        if (isNotFound(err)) {
          if (preferredFallbackModel === candidate) preferredFallbackModel = null;
          continue;
        }
        break;
      }
    }

    const err = lastErr;
    const rawMsg = err instanceof Error ? err.message : String(err);
    const errStatus =
      typeof (err as { status?: unknown })?.status === "number"
        ? (err as { status: number }).status
        : 500;

    if (/API_KEY_INVALID|API key not valid/i.test(rawMsg)) {
      res.status(400).json({
        error: "مفتاح Gemini API غير صالح. تحقق من Settings > Secrets.",
      });
      return;
    }
    if (/PERMISSION_DENIED/i.test(rawMsg) || errStatus === 403) {
      res.status(403).json({
        error: "تعذّر الوصول إلى Gemini API. تحقق من المفتاح في Settings > Secrets.",
      });
      return;
    }
    if (/RESOURCE_EXHAUSTED/i.test(rawMsg) || errStatus === 429) {
      res.status(429).json({
        error: "تم تجاوز حد الطلبات مؤقتاً (429). حاول مجدداً بعد لحظات.",
      });
      return;
    }
    if (/NOT_FOUND/i.test(rawMsg) || errStatus === 404) {
      res.status(404).json({
        error: "النموذج غير متاح. تحقق من استخدام gemini-3.5-flash-lite.",
      });
      return;
    }

    const status = errStatus >= 400 && errStatus < 600 ? errStatus : 500;
    res.status(status).json({ error: rawMsg || "حدث خطأ أثناء الاتصال بالخادم" });
  });

  app.post("/api/translate", async (req: Request, res: Response) => {
    const body = req.body;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      res.status(400).json({ error: "محتوى الطلب غير صالح" });
      return;
    }
    const rawText = (body as { text?: unknown }).text;
    const rawFrom = (body as { from?: unknown }).from;
    const rawTo = (body as { to?: unknown }).to;
    if (typeof rawText !== "string" || !rawText.trim() || rawText.length > 15000) {
      res.status(400).json({ error: "النص المطلوب ترجمته غير صالح أو طويل جداً" });
      return;
    }
    const sl = rawFrom === "ar" ? "ar" : "en";
    const tl = rawTo === "en" ? "en" : "ar";
    if (sl === tl) {
      res.json({ text: rawText.trim() });
      return;
    }
    const clean = rawText.trim();
    const chunks: string[] = [];
    if (clean.length <= 1200) {
      chunks.push(clean);
    } else {
      let buf = "";
      for (const piece of clean.split(/(?<=[.!?؟\n])\s+/)) {
        if ((buf + " " + piece).length > 1200 && buf) {
          chunks.push(buf.trim());
          buf = piece;
        } else {
          buf += (buf ? " " : "") + piece;
        }
      }
      if (buf.trim()) chunks.push(buf.trim());
    }
    try {
      const outParts: string[] = [];
      for (const ch of chunks) {
        const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${tl}&dt=t&q=${encodeURIComponent(ch)}`;
        const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
        if (!r.ok) throw new Error("GTX HTTP " + r.status);
        const data = (await r.json()) as unknown;
        if (!Array.isArray(data) || !Array.isArray(data[0])) throw new Error("GTX invalid");
        const segText = (data[0] as unknown[])
          .map((seg) => (Array.isArray(seg) && typeof seg[0] === "string" ? seg[0] : ""))
          .join("")
          .trim();
        if (!segText) throw new Error("GTX empty");
        outParts.push(segText);
      }
      const joined = outParts.join(" ").trim();
      if (joined) {
        res.json({ text: joined });
        return;
      }
    } catch {
      // fallback below
    }
    try {
      const mmUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean.slice(0, 480))}&langpair=${sl}|${tl}`;
      const r2 = await fetch(mmUrl);
      if (r2.ok) {
        const d2 = (await r2.json()) as {
          responseStatus?: number;
          quotaFinished?: boolean;
          responseData?: { translatedText?: string };
        };
        const out2 = d2?.responseData?.translatedText?.trim() || "";
        if (d2?.responseStatus === 200 && !d2?.quotaFinished && out2 && !/^MYMEMORY WARNING/i.test(out2)) {
          res.json({ text: out2 });
          return;
        }
      }
    } catch {
      // fall through
    }
    res.status(502).json({ error: "تعذّرت الترجمة عبر الخادم حالياً" });
  });

  app.all("/api/*", (_req: Request, res: Response) => {
    res.status(404).json({ error: "Endpoint not found" });
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
