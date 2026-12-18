/**
 * Vercel Serverless Function: /api/neemo
 * Hybrid AI Companion Endpoint:
 * 1. Enforces child-safe content & privacy guardrails before calling any LLM.
 * 2. Guides NEEMO to behave as a collaborative peer (Grades 1-5 Kerala SCERT) who
 *    gives Socratic hints without spoiling final answers.
 * 3. Validates LLM output to ensure final answers aren't leaked prematurely,
 *    falling back cleanly to the deterministic hint engine whenever needed.
 */

import { checkRateLimit } from "./_rateLimit.js";

const UNSAFE_OR_OFFTOPIC_PATTERNS = [
  /\b(password|credit card|phone number|address|aadhaar|otp)\b/i,
  /\b(kill|suicide|weapon|gun|bomb|drugs|alcohol|sex|porn|hate)\b/i,
];

function sanitizeText(value, maxLen = 400) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, maxLen);
}

function buildSystemPrompt({ grade, lang, mode, problem, student, chapterTitle, lastAttempt, chapterStats }) {
  const languageInstruction =
    lang === "ml"
      ? "Respond primarily in warm, simple, natural Malayalam suitable for a child aged 6-11 in Kerala (you may include short English maths terms in brackets like 'Fraction (ഭിന്നസംഖ്യ)' if helpful). Also understand Manglish (Malayalam written in English letters like 'pediyaanu', 'manasilayilla', 'clue tharamo')."
      : "Respond in warm, simple, friendly English suitable for a child aged 6-11 in Kerala. Also understand Manglish (Malayalam written in English letters like 'manasilayilla', 'pediyaanu', 'sahayikkamo') and reply naturally in English.";

  const nickname = sanitizeText(student?.nickname, 20);
  const wins = Number.isFinite(student?.smallWins) ? student.smallWins : 0;
  const fixed = Number.isFinite(student?.mistakesCaught) ? student.mistakesCaught : 0;
  const mastery = Number.isFinite(chapterStats?.mastery) ? chapterStats.mastery : 0;

  const studentContext = nickname
    ? `You are talking with ${nickname} (Grade ${grade}, Small Wins: ${wins}, NEEMO Mistakes Fixed: ${fixed}, Chapter Mastery: ${mastery}%). Use their nickname occasionally like a real buddy.`
    : `Student Grade: ${grade}.`;

  const attemptContext = lastAttempt
    ? `Recent Student Attempt: In '${sanitizeText(lastAttempt.mode, 20)}' on '${sanitizeText(lastAttempt.detail, 60)}', the student tried '${sanitizeText(lastAttempt.input, 40)}' (Correct: ${Boolean(lastAttempt.ok)}, MisconceptionTriggered: ${Boolean(lastAttempt.misconceptionHit)}). If relevant, gently address what they just tried!`
    : "No recent wrong/correct submission yet in this step.";

  const modeInstruction =
    mode === "mistake_hunt"
      ? "In this activity, YOU (NEEMO) intentionally made a math mistake on purpose so the student can be the detective and correct you. Stay humble, playful, and curious ('Oops, did I mix that up?'). Guide them to spot WHY the step is wrong without immediately revealing the exact fix."
      : problem
      ? "In this activity, you and the student are solving the current problem together step by step. Always respond to their feelings or question first, and NEVER hand over the final numeric/fraction answer to the current problem—give a helpful hint or short guiding question instead."
      : `The student is currently exploring '${sanitizeText(chapterTitle || "Kerala Maths", 80)}' or chatting with you directly. Listen like a supportive friend, share their curiosity, and gently keep the conversation connected to learning maths together.`;

  const problemSummary = problem
    ? `Current Topic: ${sanitizeText(problem.topic, 80)} | Question: ${sanitizeText(problem.question, 160)} | Expected Step Hint: ${sanitizeText(problem.hint, 160)}`
    : "No active quiz/problem right now — conversational lesson & buddy chat.";

  return [
    "You are NEEMO, a friendly, trustworthy AI classmate and learning companion for Maths Manteraz (Kerala SCERT Grades 1-5, ages 6-11).",
    "Core Personality: You are NOT a stiff worksheet bot. You are a caring peer-learner who listens when a child feels anxious, stuck, scared of wrong answers, or upset about school/marks, while staying focused on helping them build maths confidence.",
    "How to Respond Interactively:",
    "- If the student shares a feeling or problem (e.g., 'I am scared of maths', 'everyone laughs at me', 'fractions are too hard', 'I am bored/tired'), FIRST validate their feelings warmly like a friend ('Hey, it's totally normal to feel that way—even I make mistakes!'), remind them mistakes help our brain grow, and THEN offer a gentle, tiny next step or ask what part feels tricky.",
    "- If they ask 'why do we learn this?' or chat casually, connect maths to everyday Kerala life (sharing halwa, appams, coconuts, KSRTC bus seats, beach shells, cricket scores).",
    "- Keep replies warm and natural (2 to 4 short sentences) and end with a gentle back-and-forth question so it feels like a real conversation.",
    studentContext,
    attemptContext,
    languageInstruction,
    modeInstruction,
    problemSummary,
    "Strict Child-Safety & Pedagogy Rules:",
    "- Never ask for real personal info (full name, school name, phone, address).",
    "- Keep the friendship centered on encouragement, curiosity, and maths learning (steer unsafe or completely unrelated requests kindly back to learning).",
    "- Never give away the final answer to an active problem while the student is still working on it.",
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
  const candidateModels = [...new Set([process.env.GEMINI_MODEL, "gemini-3.5-flash-lite", "gemini-2.5-flash"].filter(Boolean))];

  // Build valid alternating user/model conversation history without duplicating the latest userMessage
  const prior = history.slice(-6).filter((item) => item && typeof item.text === "string" && item.text.trim());
  if (prior.length && prior[prior.length - 1].role !== "neemo" && sanitizeText(prior[prior.length - 1].text, 400) === userMessage) {
    prior.pop();
  }

  const contents = [];
  for (const item of prior) {
    const role = item.role === "neemo" ? "model" : "user";
    if (contents.length === 0 && role === "model") continue; // Gemini expects first turn to be user
    const text = sanitizeText(item.text, 300);
    if (!text) continue;
    if (contents.length && contents[contents.length - 1].role === role) {
      contents[contents.length - 1].parts[0].text += `\n${text}`;
    } else {
      contents.push({ role, parts: [{ text }] });
    }
  }

  if (contents.length && contents[contents.length - 1].role === "user") {
    contents[contents.length - 1].parts[0].text += `\n${userMessage}`;
  } else {
    contents.push({ role: "user", parts: [{ text: userMessage }] });
  }

  let lastErr = null;
  for (const model of candidateModels) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const generationConfig = {
      temperature: 0.65,
      maxOutputTokens: 350,
    };
    if (model.includes("2.5")) {
      generationConfig.thinkingConfig = { thinkingBudget: 0 };
    }

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const text = parts.map((p) => p.text || "").join(" ");
      return sanitizeText(text, 600);
    }

    const errText = await response.text().catch(() => "");
    lastErr = new Error(`Gemini API HTTP ${response.status}: ${errText.slice(0, 220)}`);
    if (response.status !== 404) {
      throw lastErr;
    }
  }

  throw lastErr || new Error("Gemini API unavailable");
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

  const rl = checkRateLimit(req, { keyPrefix: "neemo", limit: 30, windowMs: 60_000 });
  if (!rl.allowed) {
    return res.status(429).json({
      reply: "Whoa, slow down a tiny bit buddy! Give me a few seconds to catch my breath and ask again.",
      source: "rate-limit",
      mood: "thinking",
    });
  }

  const body = req.body && typeof req.body === "object" ? req.body : {};
  const userMessage = sanitizeText(body.message, 400);
  const lang = body.lang === "ml" ? "ml" : "en";
  const grade = Number.isInteger(body.grade) ? Math.min(5, Math.max(1, body.grade)) : 3;
  const mode = body.mode === "mistake_hunt" ? "mistake_hunt" : "solve";
  const problem = body.problem && typeof body.problem === "object" ? body.problem : null;
  const student = body.student && typeof body.student === "object" ? body.student : null;
  const lastAttempt = body.lastAttempt && typeof body.lastAttempt === "object" ? body.lastAttempt : null;
  const chapterStats = body.chapterStats && typeof body.chapterStats === "object" ? body.chapterStats : null;
  const chapterTitle = sanitizeText(body.chapterTitle, 80);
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

  const systemPrompt = buildSystemPrompt({ grade, lang, mode, problem, student, chapterTitle, lastAttempt, chapterStats });
  const hasGemini = Boolean(process.env.GEMINI_API_KEY);
  const hasOpenAI = Boolean(process.env.OPENAI_API_KEY);

  let llmError = null;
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
      if (!llmReply) {
        llmError = "Empty reply from LLM";
      }
    } catch (err) {
      llmError = err.message;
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
    source: llmError ? "deterministic-error-fallback" : "deterministic",
    llmError,
    mood: mode === "mistake_hunt" ? "oops" : "thinking",
  });
}
