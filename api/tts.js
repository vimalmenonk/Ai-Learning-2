/**
 * Vercel Serverless Function: /api/tts
 * Supports Sarvam AI (Bulbul v3: ml-IN & en-IN), ElevenLabs (Multilingual v2 / V4),
 * and Gemini TTS fallback to generate cheerful, kid-friendly NEEMO voice output.
 */

import { checkRateLimit } from "./_rateLimit.js";

const ALLOWED_GEMINI_VOICES = new Set(["Puck", "Leda", "Aoede", "Kore", "Zephyr"]);
const ALLOWED_SARVAM_VOICES = new Set([
  "shubh", "aditya", "ritu", "priya", "neha", "rahul", "pooja", "rohan", "simran",
  "kavya", "amit", "dev", "ishita", "shreya", "ratan", "varun", "manan", "sumit",
  "roopa", "kabir", "aayan", "ashutosh", "advait", "anand", "tanya", "tarun", "sunny",
  "mani", "gokul", "vijay", "shruti", "suhani", "mohit", "kavitha", "rehan", "soham", "rupali",
]);

function buildWavFromPcm(pcmBuffer, sampleRate = 24000, channels = 1, bitsPerSample = 16) {
  const byteRate = (sampleRate * channels * bitsPerSample) / 8;
  const blockAlign = (channels * bitsPerSample) / 8;
  const header = Buffer.alloc(44);

  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcmBuffer.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcmBuffer.length, 40);

  return Buffer.concat([header, pcmBuffer]);
}

export function resolveTtsTarget(body = {}) {
  const rawVoiceId = typeof body.voiceId === "string" ? body.voiceId.trim() : "";
  const rawProvider = typeof body.provider === "string" ? body.provider.trim().toLowerCase() : "";
  const legacyVoice = typeof body.voiceName === "string" ? body.voiceName.trim() : "";

  if (rawVoiceId.startsWith("elevenlabs:")) {
    const id = rawVoiceId.slice("elevenlabs:".length);
    return { provider: "elevenlabs", voice: /^[A-Za-z0-9_-]{8,64}$/.test(id) ? id : "dAuRQBHDxe62y6tH8IBb" };
  }
  if (rawVoiceId.startsWith("sarvam:")) {
    const spk = rawVoiceId.slice("sarvam:".length).toLowerCase();
    return { provider: "sarvam", voice: ALLOWED_SARVAM_VOICES.has(spk) ? spk : "rehan" };
  }
  if (rawVoiceId.startsWith("gemini:")) {
    const v = rawVoiceId.slice("gemini:".length);
    return { provider: "gemini", voice: ALLOWED_GEMINI_VOICES.has(v) ? v : "Puck" };
  }

  if (rawProvider === "elevenlabs") {
    return { provider: "elevenlabs", voice: /^[A-Za-z0-9_-]{8,64}$/.test(legacyVoice) ? legacyVoice : "dAuRQBHDxe62y6tH8IBb" };
  }
  if (rawProvider === "sarvam") {
    const spk = legacyVoice.toLowerCase();
    return { provider: "sarvam", voice: ALLOWED_SARVAM_VOICES.has(spk) ? spk : "rehan" };
  }
  if (rawProvider === "gemini" || ALLOWED_GEMINI_VOICES.has(legacyVoice)) {
    return { provider: "gemini", voice: ALLOWED_GEMINI_VOICES.has(legacyVoice) ? legacyVoice : "Puck" };
  }

  return { provider: "auto", voice: /^[A-Za-z0-9_-]{8,64}$/.test(legacyVoice) ? legacyVoice : "dAuRQBHDxe62y6tH8IBb" };
}

async function synthesizeSarvam({ text, lang, speaker, pace = 1.0 }) {
  const apiKey = process.env.SARVAM_API_KEY;
  if (!apiKey) throw Object.assign(new Error("SARVAM_API_KEY is not configured"), { status: 503 });

  const chosenSpeaker = ALLOWED_SARVAM_VOICES.has(speaker) ? speaker : "rehan";
  const model = process.env.SARVAM_TTS_MODEL || "bulbul:v3";
  const targetLanguage = lang === "ml" ? "ml-IN" : "en-IN";

  const response = await fetch("https://api.sarvam.ai/text-to-speech", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "api-subscription-key": apiKey,
    },
    body: JSON.stringify({
      text,
      target_language_code: targetLanguage,
      speaker: chosenSpeaker,
      model,
      pace: Math.min(1.5, Math.max(0.7, Number(pace) || 1.0)),
      speech_sample_rate: 24000,
      output_audio_codec: "wav",
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    throw new Error(`Sarvam TTS HTTP ${response.status}: ${errText.slice(0, 200)}`);
  }

  const data = await response.json();
  const base64Audio = data?.audios?.[0];
  if (!base64Audio) throw new Error("No audio returned by Sarvam TTS");

  return {
    buffer: Buffer.from(base64Audio, "base64"),
    contentType: "audio/wav",
    provider: "sarvam",
  };
}

async function synthesizeElevenLabs({ text, lang = "en", voiceId }) {
  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) throw Object.assign(new Error("ELEVENLABS_API_KEY is not configured"), { status: 503 });

  const isMalayalam = lang === "ml" || /[\u0D00-\u0D7F]/.test(text || "");
  const fallbackVoiceId = isMalayalam ? "TyWXr0PTH6rgkJ5wKSZe" : "dAuRQBHDxe62y6tH8IBb";
  const safeVoiceId = /^[A-Za-z0-9_-]{8,64}$/.test(voiceId) ? voiceId : fallbackVoiceId;
  const modelId = isMalayalam
    ? process.env.ELEVENLABS_ML_MODEL || "eleven_v3"
    : process.env.ELEVENLABS_TTS_MODEL || "eleven_multilingual_v2";
  const url = `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(safeVoiceId)}?output_format=mp3_44100_128`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "xi-api-key": apiKey,
    },
    body: JSON.stringify({
      text,
      model_id: modelId,
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    throw new Error(`ElevenLabs TTS HTTP ${response.status}: ${errText.slice(0, 200)}`);
  }

  return {
    buffer: Buffer.from(await response.arrayBuffer()),
    contentType: "audio/mpeg",
    provider: "elevenlabs",
  };
}

async function synthesizeGemini({ text, voiceName }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw Object.assign(new Error("GEMINI_API_KEY is not configured"), { status: 503 });

  const safeVoice = ALLOWED_GEMINI_VOICES.has(voiceName) ? voiceName : "Puck";
  const model = process.env.GEMINI_TTS_MODEL || "gemini-2.5-flash-preview-tts";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: safeVoice },
          },
        },
      },
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    throw new Error(`Gemini TTS HTTP ${response.status}: ${errText.slice(0, 200)}`);
  }

  const data = await response.json();
  const parts = data?.candidates?.[0]?.content?.parts || [];
  const audioPart = parts.find((p) => p?.inlineData?.data && p.inlineData.mimeType?.startsWith("audio/"));
  if (!audioPart) throw new Error("No audio returned by Gemini TTS");

  const mimeType = audioPart.inlineData.mimeType || "audio/L16;rate=24000";
  const rawBuffer = Buffer.from(audioPart.inlineData.data, "base64");

  let outBuffer = rawBuffer;
  let outContentType = "audio/wav";
  if (mimeType.toLowerCase().includes("l16") || mimeType.toLowerCase().includes("pcm")) {
    const rateMatch = /rate=(\d+)/i.exec(mimeType);
    const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
    outBuffer = buildWavFromPcm(rawBuffer, sampleRate);
  } else {
    outContentType = mimeType.split(";")[0];
  }

  return { buffer: outBuffer, contentType: outContentType, provider: "gemini" };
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

  const body = req.body && typeof req.body === "object" ? req.body : {};
  const rawText = typeof body.text === "string" ? body.text.trim().slice(0, 500) : "";
  const lang = body.lang === "ml" ? "ml" : "en";
  const pace = typeof body.pace === "number" ? body.pace : 1.0;

  if (!rawText) {
    return res.status(400).json({ error: "Text is required" });
  }

  const target = resolveTtsTarget(body);

  try {
    let result = null;
    if (target.provider === "sarvam") {
      result = await synthesizeSarvam({ text: rawText, lang, speaker: target.voice, pace });
    } else if (target.provider === "elevenlabs") {
      result = await synthesizeElevenLabs({ text: rawText, lang, voiceId: target.voice });
    } else if (target.provider === "gemini") {
      result = await synthesizeGemini({ text: rawText, voiceName: target.voice });
    } else {
      // Auto mode prefers ElevenLabs (when ELEVENLABS_API_KEY is set) -> Sarvam AI -> Gemini
      const attempts = [];
      if (process.env.ELEVENLABS_API_KEY) {
        const autoVoiceId = lang === "ml" || /[\u0D00-\u0D7F]/.test(rawText) ? "TyWXr0PTH6rgkJ5wKSZe" : "dAuRQBHDxe62y6tH8IBb";
        attempts.push(() => synthesizeElevenLabs({ text: rawText, lang, voiceId: target.voice || autoVoiceId }));
      }
      if (process.env.SARVAM_API_KEY) {
        attempts.push(() => synthesizeSarvam({ text: rawText, lang, speaker: "rehan", pace }));
      }
      if (process.env.GEMINI_API_KEY) {
        attempts.push(() => synthesizeGemini({ text: rawText, voiceName: "Puck" }));
      }
      if (!attempts.length) {
        return res.status(503).json({ error: "No TTS API key configured (ELEVENLABS_API_KEY, SARVAM_API_KEY, or GEMINI_API_KEY)" });
      }
      let lastErr = null;
      for (const run of attempts) {
        try {
          result = await run();
          break;
        } catch (err) {
          lastErr = err;
        }
      }
      if (!result) throw lastErr || new Error("All TTS providers failed");
    }

    res.statusCode = 200;
    res.setHeader("Content-Type", result.contentType);
    res.setHeader("X-Neemo-Tts-Provider", result.provider);
    res.setHeader("Cache-Control", "no-store");
    return res.end(result.buffer);
  } catch (err) {
    const status = err?.status || 502;
    console.error(`NEEMO TTS error (${target.provider}):`, err?.message || err);
    return res.status(status).json({ error: err?.message || "TTS synthesis failed" });
  }
}
