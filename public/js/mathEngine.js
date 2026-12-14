/**
 * Deterministic Math Validation & Hybrid NEEMO Dialogue Engine.
 * Evaluates student answers, matches specific Grade 1–5 misconceptions,
 * enforces non-answer-spoiling hints, and calls /api/neemo when available.
 */

export function normalizeMathInput(input) {
  return String(input || "")
    .trim()
    .replace(/\s+/g, "")
    .toLowerCase();
}

export function evaluateSolveAttempt(problem, userInput, lang = "en") {
  const clean = normalizeMathInput(userInput);
  const expected = normalizeMathInput(problem.answer);

  if (!clean) {
    return {
      ok: false,
      empty: true,
      mood: "curious",
      message:
        lang === "ml"
          ? "ആദ്യം നിങ്ങളുടെ ഉത്തരം ടൈപ്പ് ചെയ്യൂ, നമുക്ക് ഒരുമിച്ച് നോക്കാം!"
          : "Type your answer first, and let's check it together!",
    };
  }

  if (clean === expected) {
    return {
      ok: true,
      mood: "celebrating",
      message:
        lang === "ml"
          ? `അടിപൊളി! ${problem.answer} തന്നെയാണ് ശരിയായ ഉത്തരം! നീ വളരെ നന്നായി ചിന്തിച്ചു!`
          : `Awesome teamwork! ${problem.answer} is spot on! You reasoned through that step-by-step.`,
    };
  }

  // Check known misconception traps first
  const trap = (problem.misconceptions || []).find((m) => normalizeMathInput(m.match) === clean);
  if (trap) {
    return {
      ok: false,
      misconceptionHit: true,
      mood: "thinking",
      message: trap.feedback[lang] || trap.feedback.en,
    };
  }

  // Generic encouraging Socratic nudge without revealing the answer
  return {
    ok: false,
    mood: "thinking",
    message:
      lang === "ml"
        ? `നല്ല ശ്രമം! '${clean}' അത്ര ശരിയല്ല—പേടിക്കേണ്ട! ഈ സൂചന നോക്കൂ: ${problem.hints.ml[0]}`
        : `Nice try! '${clean}' isn't quite it yet—and that's totally okay! Here's a clue: ${problem.hints.en[0]}`,
  };
}

export function buildDeterministicChatReply({ userMessage, lang, mode, problem, hintIndex = 0 }) {
  const msg = String(userMessage || "").toLowerCase();
  const hints = problem?.hints?.[lang] || problem?.hints?.en || [];

  if (/\b(hi|hello|hey|hear me|who are you|how are you)\b/i.test(msg) || msg.includes("ഹലോ") || msg.includes("കേൾക്കാമോ")) {
    return {
      reply:
        lang === "ml"
          ? "അതെ, എനിക്ക് നന്നായി കേൾക്കാം! ഞാൻ നീമോ—നിങ്ങളുടെ കണക്ക് കൂട്ടുകാരൻ. നമുക്ക് ഇന്ന് ഏത് ചോദ്യം ചെയ്യാം?"
          : "Yes, I hear you loud and clear! I'm NEEMO, your maths buddy. Ask me any question or let's solve a puzzle together!",
      mood: "curious",
      source: "deterministic",
    };
  }

  if (msg.includes("answer") || msg.includes("tell me") || msg.includes("ഉത്തരം")) {
    return {
      reply:
        lang === "ml"
          ? "ഹഹ, ഞാൻ ഉത്തരം നേരിട്ട് പറഞ്ഞാൽ പിന്നെ രസം പോകില്ലേ! നമുക്ക് ഒരുമിച്ച് കണ്ടുപിടിക്കാം. ആദ്യത്തെ സൂചന ഇതാ: " +
            (hints[0] || "സംഖ്യകളെ ചെറിയ ഭാഗങ്ങളായി നോക്കൂ.")
          : "Haha, if I just hand over the answer, you miss the fun of cracking it! Let's solve it together. Here's a clue: " +
            (hints[0] || "Break the numbers into smaller pieces!"),
      mood: "curious",
      source: "deterministic",
    };
  }

  if (msg.includes("example") || msg.includes("simpler") || msg.includes("ഉദാഹരണം")) {
    return {
      reply:
        lang === "ml"
          ? "തീർച്ചയായും! ചെറിയൊരു ഉദാഹരണം നോക്കാം: 17 + 5 ആണെങ്കിൽ 7 + 5 = 12 ആകും, അതിൽ 1 പത്ത് കൈമാറിയാൽ 22 കിട്ടും. ഇതുപോലെ നമ്മുടെ ചോദ്യം നോക്കൂ!"
          : "Sure! Try a tiny version first: for 17 + 5, 7 + 5 = 12 (1 ten + 2 ones), carry the 1 ten → 22. Or for fractions, 1/2 of a dosa is bigger than 1/4 of a dosa! Now try yours!",
      mood: "thinking",
      source: "deterministic",
    };
  }

  if (mode === "mistake_hunt") {
    return {
      reply:
        lang === "ml"
          ? "എനിക്ക് എവിടെയോ ചെറിയൊരു അബദ്ധം പറ്റിയെന്ന് തോന്നുന്നു! ഓരോ സ്റ്റെപ്പിലും ഞാൻ സംഖ്യകൾ കൈമാറിയതോ കഷണങ്ങളുടെ വലിപ്പമോ ശരിയാണോ എന്ന് നോക്കൂ."
          : "Hmm, I think I rushed one of my steps! Check carefully whether I carried tens properly, multiplied instead of adding, or compared piece sizes accurately.",
      mood: "oops",
      source: "deterministic",
    };
  }

  const chosenHint = hints[Math.min(hintIndex, Math.max(0, hints.length - 1))];
  return {
    reply:
      chosenHint ||
      (lang === "ml"
        ? "നല്ല ചോദ്യം! ചിത്രത്തിലേക്ക് നോക്കി ഓരോ പടിപടിയായി എണ്ണി നോക്കൂ."
        : "Great thinking! Look at the visual blocks/bars and try taking just one small step at a time."),
    mood: "curious",
    source: "deterministic",
  };
}

export async function askNeemoHybrid({ message, lang, grade, mode, problem, history, hintIndex }) {
  const deterministic = buildDeterministicChatReply({
    userMessage: message,
    lang,
    mode,
    problem,
    hintIndex,
  });

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    const res = await fetch("/api/neemo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        message,
        lang,
        grade,
        mode,
        history,
        fallbackHint: deterministic.reply,
        problem: problem
          ? {
              topic: problem.topic,
              question: problem.question?.[lang] || problem.question?.en || "",
              hint: deterministic.reply,
              forbiddenAnswer: problem.answer || problem.fixedAnswer || "",
            }
          : null,
      }),
    });
    clearTimeout(timeout);

    if (!res.ok) return deterministic;
    const data = await res.json();
    if (!data?.reply) return deterministic;

    return {
      reply: data.reply,
      mood: data.mood || deterministic.mood,
      source: data.llmError ? `${data.source} (${data.llmError.slice(0, 60)})` : data.source || "hybrid",
    };
  } catch {
    // Seamless offline / local static-server fallback
    return deterministic;
  }
}
