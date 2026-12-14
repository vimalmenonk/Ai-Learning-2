/**
 * Vercel Serverless Function: /api/neemo
 * Hybrid AI Companion Endpoint:
 * 1. Enforces child-safe content & privacy guardrails before calling any LLM.
 * 2. Guides NEEMO to behave as a collaborative peer (Grades 1-5 Kerala SCERT) who
 *    gives Socratic hints without spoiling final answers.
 * 3. Validates LLM output to ensure final answers aren't leaked prematurely,
 *    falling back cleanly to the deterministic hint engine whenever needed.
 */

const UNSAFE_OR_OFFTOPIC_PATTERNS = [
  /\b(password|credit card|phone number|address|aadhaar|otp)\b/i,
  /\b(kill|suicide|weapon|gun|bomb|drugs|alcohol|sex|porn|hate)\b/i,
];

function sanitizeText(value, maxLen = 400) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, maxLen);
}

function buildSystemPrompt({ grade, lang, mode, problem }) {
  const languageInstruction =
    lang === "ml"
      ? "Respond primarily in warm, simple Malayalam suitable for a child aged 6-11 in Kerala (you may include short English maths terms in brackets like 'Fraction (ഭിന്നസംഖ്യ)' if helpful)."
      : "Respond in warm, simple, encouraging English suitable for a child aged 6-11 in Kerala.";

  const modeInstruction =
    mode === "mistake_hunt"
      ? "In this activity, YOU (NEEMO) intentionally made a math mistake on purpose so the student can be the detective and correct you. Stay humble, curious, and playful ('Oops, did I mix that up?'). Guide them to spot WHY the step is wrong without immediately revealing the exact fix."
      : "In this activity, you and the student are solving the problem together step by step. NEVER hand over the final numeric/fraction answer directly. Ask one short guiding question or give a visual hint (using coconuts, laddoos, bananas, or fraction bars).";

  const problemSummary = problem
    ? `Current Topic: ${sanitizeText(problem.topic, 80)} | Question: ${sanitizeText(problem.question, 160)} | Expected Step Hint: ${sanitizeText(problem.hint, 160)}`
    : "General Grade 1-5 Kerala mathematics conversation.";

  return [
    "You are NEEMO, a friendly, trustworthy AI learning companion for Maths Manteraz (Kerala SCERT Grades 1-5, ages 6-11).",
    "Core Personality: Warm, patient peer-learner. Celebrate small wins. Treat mistakes as normal stepping stones.",
    languageInstruction,
    modeInstruction,
    problemSummary,
    "Strict Child-Safety & Pedagogy Rules:",
    "- Keep replies under 3 short sentences.",
    "- Never ask for personal info (name, school, phone, address).",
    "- Never solve non-maths or unsafe topics; gently steer back to maths.",
    "- Never give the final answer directly while the student is still working on the problem.",
  ].join("\n");
}

function leaksFinalAnswer(reply, forbiddenAnswer) {
  if (!forbiddenAnswer) return false;
  const normalizedReply = reply.toLowerCase();
  const token = String(forbiddenAnswer).trim().toLowerCase();
  if (!token || token.length > 24) return false;

  // Check if reply explicitly states "= <answer>" or "answer is <answer>"
  const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const leakPatterns = [
    new RegExp(`(?:answer|uttaram|ഉത്തരം|equals|=)\\s*(?:is|:)?\\s*${escaped}\\b`, "i"),
    new RegExp(`\\b(?:it is|it's|becomes)\\s+${escaped}\\b`, "i"),
  ];
  return leakPatterns.some((rx) => rx.test(normalizedReply));
}

async function callGemini({ systemPrompt, userMessage, history }) {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const contents = [];
  for (const item of history.slice(-4)) {
    contents.push({
      role: item.role === "neemo" ? "model" : "user",
      parts: [{ text: sanitizeText(item.text, 300) }],
    });
  }
  contents.push({ role: "user", parts: [{ text: userMessage }] });

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents,
      generationConfig: {
        temperature: 0.55,
        maxOutputTokens: 180,
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`Gemini API HTTP ${response.status}`);
  }
  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  return sanitizeText(text, 600);
}

async function callOpenAI({ systemPrompt, userMessage, history }) {
  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

  const messages = [{ role: "system", content: systemPrompt }];
  for (const item of history.slice(-4)) {
    messages.push({
      role: item.role === "neemo" ? "assistant" : "user",
      content: sanitizeText(item.text, 300),
    });
  }
  messages.push({ role: "user", content: userMessage });

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.55,
      max_tokens: 180,
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI API HTTP ${response.status}`);
  }
  const data = await response.json();
  const text = data?.choices?.[0]?.message?.content;
  return sanitizeText(text, 600);
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = req.body && typeof req.body === "object" ? req.body : {};
  const userMessage = sanitizeText(body.message, 400);
  const lang = body.lang === "ml" ? "ml" : "en";
  const grade = Number.isInteger(body.grade) ? Math.min(5, Math.max(1, body.grade)) : 3;
  const mode = body.mode === "mistake_hunt" ? "mistake_hunt" : "solve";
  const problem = body.problem && typeof body.problem === "object" ? body.problem : null;
  const history = Array.isArray(body.history) ? body.history : [];
  const fallbackHint = sanitizeText(body.fallbackHint, 400);

  if (!userMessage) {
    return res.status(400).json({ error: "Message is required" });
  }

  // Child-safety pre-check
  if (UNSAFE_OR_OFFTOPIC_PATTERNS.some((rx) => rx.test(userMessage))) {
    const safeReply =
      lang === "ml"
        ? "നമുക്ക് നമ്മുടെ കണക്ക് പസിലിൽ ശ്രദ്ധിക്കാം! വ്യക്തിഗത വിവരങ്ങളോ മറ്റു കാര്യങ്ങളോ ഇവിടെ വേണ്ട. അടുത്ത സ്റ്റെപ്പ് ഒരുമിച്ച് നോക്കാമോ?"
        : "Let's stay focused on our maths puzzle together! No need to share personal details. Ready to look at the next step with me?";
    return res.status(200).json({
      reply: safeReply,
      source: "guardrail-block",
      mood: "curious",
    });
  }

  const systemPrompt = buildSystemPrompt({ grade, lang, mode, problem });
  const hasGemini = Boolean(process.env.GEMINI_API_KEY);
  const hasOpenAI = Boolean(process.env.OPENAI_API_KEY);

  if (hasGemini || hasOpenAI) {
    try {
      const llmReply = hasGemini
        ? await callGemini({ systemPrompt, userMessage, history })
        : await callOpenAI({ systemPrompt, userMessage, history });

      if (llmReply && !leaksFinalAnswer(llmReply, problem?.forbiddenAnswer)) {
        return res.status(200).json({
          reply: llmReply,
          source: hasGemini ? "gemini-guarded" : "openai-guarded",
          mood: mode === "mistake_hunt" ? "oops" : "curious",
        });
      }
    } catch (err) {
      console.error("NEEMO LLM fallback triggered:", err.message);
    }
  }

  // Deterministic fallback response (works offline or when guardrail catches an answer leak)
  return res.status(200).json({
    reply:
      fallbackHint ||
      (lang === "ml"
        ? "നല്ല ശ്രമം! നമുക്ക് ചെറിയൊരു സൂചന എടുക്കാം—ചോദ്യത്തിലെ സംഖ്യകൾ ചെറിയ കഷണങ്ങളായി വിഭജിച്ച് നോക്കൂ."
        : "Great effort! Let's break the numbers into smaller pieces together and look at one step at a time."),
    source: "deterministic",
    mood: mode === "mistake_hunt" ? "oops" : "thinking",
  });
}
