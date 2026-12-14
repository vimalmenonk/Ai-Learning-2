/**
 * Vercel Serverless Function: /api/health
 * Reports deployment readiness and active NEEMO AI mode (Gemini Hybrid vs Local Fallback).
 */
export default function handler(req, res) {
  const geminiReady = Boolean(process.env.GEMINI_API_KEY);
  const openAiReady = Boolean(process.env.OPENAI_API_KEY);

  res.status(200).json({
    ok: true,
    service: "maths-manteraz-neemo",
    geminiReady,
    aiMode: geminiReady ? "gemini-hybrid" : openAiReady ? "openai-hybrid" : "gemini-key-missing-fallback",
    guardrailsActive: true,
    timestamp: new Date().toISOString(),
  });
}
