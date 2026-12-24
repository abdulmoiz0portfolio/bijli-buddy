// Bijli Buddy — Gemini proxy (Vercel serverless function).
//
// Why this exists: the Gemini API key must never ship in browser code or a
// public repo. The key lives only in the GEMINI_API_KEY environment variable
// on the server; the browser calls this endpoint instead.
//
// Abuse controls, because a public proxy is otherwise a free Gemini relay:
// fixed server-side prompts (client cannot send its own prompt), strict input
// validation, image size/type caps, per-IP rate limit, and an origin allowlist.

const ALLOWED_ORIGINS = new Set([
  "https://abdulmoiz0portfolio.github.io",
]);

const MAX_IMAGE_BASE64_CHARS = 8_000_000; // ~6 MB image
const IMAGE_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const RATE_LIMIT = { windowMs: 60_000, maxRequests: 10 };
const hits = new Map(); // ip -> timestamps[]; best-effort on serverless

function setCors(req, res) {
  const origin = req.headers.origin || "";
  // Same-origin requests (site deployed on Vercel) need no CORS header.
  if (ALLOWED_ORIGINS.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

function rateLimited(req) {
  const ip = String(req.headers["x-forwarded-for"] || "unknown").split(",")[0].trim();
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT.maxRequests;
}

function fail(res, status, message) {
  return res.status(status).json({ error: message });
}

const finiteInRange = (value, min, max) =>
  typeof value === "number" && Number.isFinite(value) && value >= min && value <= max;

function buildParts(body) {
  if (body.action === "bill") {
    const image = body.image || {};
    if (!IMAGE_MIME_TYPES.has(image.mime)) return { error: "Photo must be JPG, PNG or WebP." };
    if (typeof image.base64 !== "string" || image.base64.length < 100) {
      return { error: "Photo data is missing." };
    }
    if (image.base64.length > MAX_IMAGE_BASE64_CHARS) return { error: "Photo is too large, try a smaller photo." };
    return {
      parts: [
        {
          text:
            'Read this electricity bill photo. Return ONLY a JSON object, no markdown, no explanation, ' +
            'with exactly these fields: {"month": "YYYY-MM", "units": number, "amount": number, ' +
            '"tax": number or null, "fuelAdjustment": number or null}. ' +
            "month is the billing month, units is total units consumed (kWh), amount is the total payable " +
            "amount in PKR, tax is the total tax amount if shown separately (else null), fuelAdjustment " +
            "is the fuel adjustment charge if shown separately (else null). " +
            "Do not include any name, account number, address or other personal details.",
        },
        { inline_data: { mime_type: image.mime, data: image.base64 } },
      ],
    };
  }

  if (body.action === "urdu") {
    const f = body.facts || {};
    const text = (v, max) => (typeof v === "string" ? v.slice(0, max) : "");
    if (!finiteInRange(f.units, 0, 1_000_000) || !finiteInRange(f.amount, 0, 100_000_000)) {
      return { error: "Bill facts are invalid." };
    }
    const lines = [
      "Write a simple Urdu-script explanation of this electricity bill in exactly 3 short numbered points.",
      "Point 1: this month's usage and amount. Point 2: change versus last month.",
      "Point 3: the single highest-saving action.",
      "Use ONLY these facts, do not invent any tariff or extra numbers:",
      `Building: ${text(f.building, 80)}`,
      `Month: ${text(f.month, 40)}`,
      `Units: ${f.units}`,
      `Amount: Rs ${f.amount}`,
    ];
    if (finiteInRange(f.previousUnits, 0, 1_000_000)) lines.push(`Previous month units: ${f.previousUnits}`);
    if (finiteInRange(f.previousAmount, 0, 100_000_000)) lines.push(`Previous month amount: Rs ${f.previousAmount}`);
    if (text(f.topAction, 200)) lines.push(`Top saving action: ${text(f.topAction, 200)}`);
    lines.push("Reply in Urdu script only.");
    return { parts: [{ text: lines.join("\n") }] };
  }

  return { error: "Unknown action." };
}

async function callGemini(parts) {
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

  // One retry on transient failures (429/5xx/network) with a short backoff.
  let lastError;
  for (let attempt = 0; attempt < 2; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 25_000);
    try {
      const res = await fetch(url, {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY,
        },
        body: JSON.stringify({ contents: [{ parts }] }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        const text = (data.candidates?.[0]?.content?.parts || [])
          .map((p) => p.text || "")
          .join("");
        if (!text) throw new Error("Gemini returned an empty response.");
        return text;
      }
      const message = data?.error?.message || `Gemini HTTP ${res.status}`;
      if (res.status !== 429 && res.status < 500) throw Object.assign(new Error(message), { status: 502 });
      lastError = new Error(message);
    } catch (err) {
      if (err.status) throw err;
      lastError = err.name === "AbortError" ? new Error("Gemini did not respond in time.") : err;
    } finally {
      clearTimeout(timer);
    }
    if (attempt === 0) await new Promise((r) => setTimeout(r, 800));
  }
  throw Object.assign(lastError || new Error("Gemini request failed."), { status: 502 });
}

export default async function handler(req, res) {
  setCors(req, res);
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return fail(res, 405, "Only POST is allowed.");
  if (!process.env.GEMINI_API_KEY) return fail(res, 503, "Gemini key is not set on the server.");
  if (rateLimited(req)) return fail(res, 429, "Too many requests — wait a minute and try again.");

  const body = typeof req.body === "object" && req.body ? req.body : {};
  const built = buildParts(body);
  if (built.error) return fail(res, 400, built.error);

  try {
    const text = await callGemini(built.parts);
    return res.status(200).json({ text });
  } catch (err) {
    console.error("gemini proxy error:", err.message);
    return fail(res, err.status || 502, err.message || "Gemini request failed.");
  }
}
