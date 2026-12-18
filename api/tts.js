/**
 * Vercel Serverless Function: /api/tts
 * Uses Gemini 2.5 Flash Preview TTS (with GEMINI_API_KEY) to generate cheerful,
 * kid-friendly spoken audio in both Malayalam and English.
 */

import { checkRateLimit } from "./_rateLimit.js";

const ALLOWED_VOICES = new Set(["Puck", "Leda", "Aoede", "Kore", "Zephyr"]);

function buildWavFromPcm(pcmBuffer, sampleRate = 24000, channels = 1, bitsPerSample = 16) {
  const byteRate = (sampleRate * channels * bitsPerSample) / 8;
  const blockAlign = (channels * bitsPerSample) / 8;
  const header = Buffer.alloc(44);

  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcmBuffer.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16); // PCM chunk size
  header.writeUInt16LE(1, 20); // PCM format
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcmBuffer.length, 40);

  return Buffer.concat([header, pcmBuffer]);
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const rl = checkRateLimit(req, { keyPrefix: "tts", limit: 35, windowMs: 60_000 });
  if (!rl.allowed) {
    return res.status(429).json({ error: "Rate limit exceeded; using browser voice fallback." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "GEMINI_API_KEY is not configured" });
  }

  const body = req.body && typeof req.body === "object" ? req.body : {};
  const rawText = typeof body.text === "string" ? body.text.trim().slice(0, 500) : "";
  const lang = body.lang === "ml" ? "ml" : "en";
  const voiceName = ALLOWED_VOICES.has(body.voiceName) ? body.voiceName : "Puck";

  if (!rawText) {
    return res.status(400).json({ error: "Text is required" });
  }

  const prompt = rawText;

  const model = process.env.GEMINI_TTS_MODEL || "gemini-2.5-flash-preview-tts";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
        },
      }),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => "");
      console.error(`NEEMO TTS error HTTP ${response.status}:`, errText.slice(0, 220));
      return res.status(502).json({ error: `Gemini TTS HTTP ${response.status}: ${errText.slice(0, 200)}` });
    }

    const data = await response.json();
    const parts = data?.candidates?.[0]?.content?.parts || [];
    const audioPart = parts.find((p) => p?.inlineData?.data && p.inlineData.mimeType?.startsWith("audio/"));

    if (!audioPart) {
      return res.status(502).json({ error: "No audio returned by Gemini TTS" });
    }

    const mimeType = audioPart.inlineData.mimeType || "audio/L16;rate=24000";
    const rawBuffer = Buffer.from(audioPart.inlineData.data, "base64");

    // Gemini TTS typically returns raw linear PCM (audio/L16;rate=24000); wrap with WAV header for browser playback
    let outBuffer = rawBuffer;
    let outContentType = "audio/wav";
    if (mimeType.toLowerCase().includes("l16") || mimeType.toLowerCase().includes("pcm")) {
      const rateMatch = /rate=(\d+)/i.exec(mimeType);
      const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
      outBuffer = buildWavFromPcm(rawBuffer, sampleRate);
    } else {
      outContentType = mimeType.split(";")[0];
    }

    res.statusCode = 200;
    res.setHeader("Content-Type", outContentType);
    res.setHeader("Cache-Control", "no-store");
    return res.end(outBuffer);
  } catch (err) {
    return res.status(502).json({ error: err.message || "Gemini TTS failed" });
  }
}
