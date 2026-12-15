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

export function buildDeterministicChatReply({
  userMessage,
  lang = "en",
  mode = "solve",
  problem = null,
  hintIndex = 0,
  student = null,
  chapterId = "fractions",
}) {
  const msg = String(userMessage || "").toLowerCase();
  const hints = problem?.hints?.[lang] || problem?.hints?.en || [];
  const name = student?.nickname ? (lang === "ml" ? `${student.nickname}` : student.nickname) : lang === "ml" ? "കൂട്ടുകാരാ" : "buddy";

  // 1. Maths anxiety, fear of mistakes, or low marks
  if (
    /\b(scared|afraid|fear|nervous|worried|fail|marks|dumb|stupid|bad at|can't|cannot|cry|sad)\b/i.test(msg) ||
    msg.includes("പേടി") ||
    msg.includes("കഴിയില്ല") ||
    msg.includes("മാർക്ക്")
  ) {
    return {
      reply:
        lang === "ml"
          ? `സാരമില്ല ${name}! കണക്ക് ചെയ്യുമ്പോൾ തെറ്റ് വരുന്നത് തികച്ചും സാധാരണമാണ്—എനിക്കും തെറ്റുകൾ പറ്റാറുണ്ടല്ലോ! പേടിക്കാതെ ഒരു ചെറിയ കാര്യം ചോദിക്കട്ടെ: ഈ ഭാഗത്ത് നിനക്ക് ഏറ്റവും കടുപ്പമായി തോന്നിയത് എന്താണ്?`
          : `Hey ${name}, take a deep breath—it's completely okay to feel that way! Even I make silly mistakes all the time, and fixing them is how our brains grow stronger. Want to tell me which tiny part feels scary right now?`,
      mood: "curious",
      source: "deterministic",
    };
  }

  // 2. School / teacher / classmate pressure
  if (
    /\b(teacher|school|class|classmate|friends|laugh|scold|fast|home|alone)\b/i.test(msg) ||
    msg.includes("ടീച്ചർ") ||
    msg.includes("സ്കൂൾ") ||
    msg.includes("ക്ലാസ്")
  ) {
    return {
      reply:
        lang === "ml"
          ? `ക്ലാസ്സിൽ എല്ലാവരും ഒരേ വേഗതയിൽ അല്ല പഠിക്കുന്നത് ${name}. ഇവിടെ നമുക്ക് തിരക്കൊന്നുമില്ല, ആരും കളിയാക്കുകയുമില്ല! നമ്മൾ ഇപ്പോൾ പഠിക്കുന്ന ആശയം ചെറിയൊരു കഥ പോലെ നോക്കിയാലോ?`
          : `That sounds really tough, ${name}. In class it can feel rushed, but here with me there's zero hurry and nobody judges wrong tries. Should we slow down and try a tiny visual example together?`,
      mood: "curious",
      source: "deterministic",
    };
  }

  // 3. Feeling stuck, confused, bored, or tired
  if (
    /\b(hard|difficult|confus|stuck|bored|tired|hate|ugh)\b/i.test(msg) ||
    msg.includes("മടുത്തു") ||
    msg.includes("ബുദ്ധിമുട്ട്") ||
    msg.includes("മനസ്സിലാ")
  ) {
    return {
      reply:
        lang === "ml"
          ? `അയ്യോ, തല പുകയുന്നുണ്ടല്ലേ ${name}? കുഴപ്പമില്ല! വേണമെങ്കിൽ നമുക്ക് '4. കണക്ക് കളികൾ' കളിക്കാം, അല്ലെങ്കിൽ ഇതേ ആശയം ഞാൻ ഒരു ലളിതമായ ഉദാഹരണത്തിലൂടെ കാണിച്ചുതരട്ടെ?`
          : `Sounds like your brain is working super hard, ${name}! Whenever something feels tangled, we can either switch to a quick Learning Game or shrink it down to a super easy example. Which sounds better to you?`,
      mood: "thinking",
      source: "deterministic",
    };
  }

  // 4. "Why do we learn this?" / Real-life Kerala connection
  if (/\b(why|use|real life|point|need)\b/i.test(msg) || msg.includes("എന്തിന്") || msg.includes("ഉപയോഗം")) {
    const realLife = {
      "place-value": {
        en: "Good question! Place value helps whenever you count ₹10 notes and ₹1 coins at a shop so you never get the wrong change! What do you usually buy with ₹50?",
        ml: "നല്ല ചോദ്യം! കടയിൽ 10 രൂപ നോട്ടുകളും 1 രൂപ നാണയങ്ങളും എണ്ണുമ്പോൾ തെറ്റാതിരിക്കാൻ സ്ഥാനവില സഹായിക്കും! നിനക്ക് ഇഷ്ടമുള്ള പലഹാരം വാങ്ങാൻ പോകാറുണ്ടോ?",
      },
      multiplication: {
        en: "Great curiosity! Multiplication helps when packing equal boxes of laddoos for a festival or counting seats in KSRTC bus rows without counting one by one! Want to try a quick bus puzzle?",
        ml: "നല്ല ചോദ്യം! ഉത്സവത്തിന് പെട്ടികളിൽ ലഡു അടുക്കുമ്പോഴോ ബസ്സിലെ സീറ്റുകൾ വേഗത്തിൽ എണ്ണുമ്പോഴോ ഗുണനം സഹായിക്കും! നമുക്ക് ഒരു ചെറിയ കളി നോക്കിയാലോ?",
      },
      fractions: {
        en: "Love that question! Fractions show up every time you share an appam, halwa bar, or dosa fairly with friends so nobody gets a smaller piece! How would you split 1 halwa bar among 3 friends?",
        ml: "സൂപ്പർ ചോദ്യം! ഒരു അപ്പമോ ഹൽവയോ കൂട്ടുകാർക്ക് തുല്യമായി പങ്കുവയ്ക്കുമ്പോഴാണ് ഭിന്നസംഖ്യ ഉപയോഗിക്കുന്നത്! 1 ഹൽവ 3 പേർക്ക് എങ്ങനെ പങ്കുവയ്ക്കും?",
      },
    };
    const pick = realLife[chapterId] || realLife.fractions;
    return {
      reply: pick[lang] || pick.en,
      mood: "curious",
      source: "deterministic",
    };
  }

  // 5. Friendly greetings, thanks, casual buddy chat
  if (
    /\b(hi|hello|hey|hear me|who are you|how are you|thanks|thank you|friend|buddy|break|good)\b/i.test(msg) ||
    msg.includes("ഹലോ") ||
    msg.includes("കേൾക്കാമോ") ||
    msg.includes("നന്ദി")
  ) {
    return {
      reply:
        lang === "ml"
          ? `ഹലോ ${name}! ഞാൻ ഇവിടെത്തന്നെ ഉണ്ട്, നിന്റെ കൂടെ! നിനക്ക് എന്താണ് എന്നോട് പങ്കുവയ്ക്കാനുള്ളത്? വേണമെങ്കിൽ നമുക്ക് ഒന്നിച്ച് ഒരു കണക്ക് പസിലും നോക്കാം!`
          : `Hey ${name}! I'm right here listening! How is your day going, and is there anything in maths today you want to figure out together?`,
      mood: "celebrating",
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
          : "Sure! Try a tiny version first: for 17 + 5, 7 + 5 = 12 (1 ten + 2 ones), carry the 1 ten → 22. Or for fractions, 1/2 of a dosa is bigger than 1/4 of a dosa! What do you think happens in our problem?",
      mood: "thinking",
      source: "deterministic",
    };
  }

  if (mode === "mistake_hunt" && (msg.includes("hint") || msg.includes("clue") || msg.includes("സൂചന"))) {
    return {
      reply:
        lang === "ml"
          ? "എനിക്ക് എവിടെയോ ചെറിയൊരു അബദ്ധം പറ്റിയെന്ന് തോന്നുന്നു! ഓരോ സ്റ്റെപ്പിലും ഞാൻ സംഖ്യകൾ കൈമാറിയതോ കഷണങ്ങളുടെ വലിപ്പമോ ശരിയാണോ എന്ന് നോക്കൂ."
          : "Hmm, I think I rushed one of my steps! Check carefully whether I carried tens properly, multiplied instead of adding, or compared piece sizes accurately.",
      mood: "oops",
      source: "deterministic",
    };
  }

  if (msg.includes("hint") || msg.includes("clue") || msg.includes("help") || msg.includes("സൂചന")) {
    const chosenHint = hints[Math.min(hintIndex, Math.max(0, hints.length - 1))];
    return {
      reply:
        chosenHint ||
        (lang === "ml"
          ? "ചിത്രത്തിലേക്ക് നോക്കി ഓരോ പടിപടിയായി എണ്ണി നോക്കൂ—ഏത് ഭാഗമാണ് സംശയം?"
          : "Look closely at the visual blocks or bars—which part should we count first?"),
      mood: "curious",
      source: "deterministic",
    };
  }

  // Open conversational fallback inviting 2-way sharing + teaching focus
  return {
    reply:
      lang === "ml"
        ? `ഞാൻ ശ്രദ്ധിക്കുന്നുണ്ട് ${name}! അതിനെക്കുറിച്ച് കൂടുതൽ പറയൂ—അല്ലെങ്കിൽ നമ്മുടെ ഇപ്പോഴത്തെ പാഠത്തിലെ ഏതെങ്കിലും ഭാഗം ഒന്നിച്ച് എളുപ്പമാക്കണോ?`
        : `I hear you, ${name}! Tell me a little more about what you're thinking—or do you want to explore a step in this chapter together?`,
    mood: "curious",
    source: "deterministic",
  };
}

export async function askNeemoHybrid({
  message,
  lang,
  grade,
  mode,
  problem,
  history,
  hintIndex,
  student,
  chapterId,
  chapterTitle,
}) {
  const deterministic = buildDeterministicChatReply({
    userMessage: message,
    lang,
    mode,
    problem,
    hintIndex,
    student,
    chapterId,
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
        student: student
          ? {
              nickname: student.nickname,
              smallWins: student.smallWins,
              mistakesCaught: student.mistakesCaught,
            }
          : null,
        chapterTitle,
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
