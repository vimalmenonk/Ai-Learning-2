/**
 * Vercel Serverless Function: /api/health
 * Reports deployment readiness and active NEEMO AI mode (LLM + Guardrails vs Deterministic).
 */
export default function handler(req, res) {
  const hasGemini = Boolean(process.env.GEMINI_API_KEY);
  const hasOpenAI = Boolean(process.env.OPENAI_API_KEY);

  res.status(200).json({
    ok: true,
    service: "maths-manteraz-neemo",
    aiMode: hasGemini ? "gemini-hybrid" : hasOpenAI ? "openai-hybrid" : "deterministic-local",
    guardrailsActive: true,
    timestamp: new Date().toISOString(),
  });
}
