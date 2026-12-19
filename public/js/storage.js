/**
 * Privacy-first local storage for student profiles, concept mastery,
 * mistakes caught, small wins, buddy memory, unlockable accessories, and detected learning gaps.
 */

const STORAGE_KEY = "maths_manteraz_phase0_v1";

export const BUDDY_ACCESSORIES = [
  {
    id: "none",
    icon: "✨",
    labelEn: "Classic Buddy",
    labelMl: "സാധാരണ രൂപം",
    ruleTextEn: "Default look",
    ruleTextMl: "ആദ്യ രൂപം",
    isUnlocked: () => true,
  },
  {
    id: "cap",
    icon: "🎓",
    labelEn: "Scholar Cap",
    labelMl: "സ്കോളർ തൊപ്പി",
    ruleTextEn: "2 Small Wins",
    ruleTextMl: "2 ചെറിയ വിജയങ്ങൾ",
    isUnlocked: (p) => (p.smallWins || 0) >= 2,
  },
  {
    id: "glasses",
    icon: "🕶️",
    labelEn: "Star Glasses",
    labelMl: "സ്റ്റാർ കണ്ണട",
    ruleTextEn: "2 Mistakes Fixed",
    ruleTextMl: "2 തെറ്റുകൾ തിരുത്തി",
    isUnlocked: (p) => (p.mistakesCaught || 0) >= 2,
  },
  {
    id: "crown",
    icon: "👑",
    labelEn: "Kerala Crown",
    labelMl: "കേരള കിരീടം",
    ruleTextEn: "5 Small Wins",
    ruleTextMl: "5 ചെറിയ വിജയങ്ങൾ",
    isUnlocked: (p) => (p.smallWins || 0) >= 5,
  },
  {
    id: "medal",
    icon: "🏅",
    labelEn: "Game Champ",
    labelMl: "ഗെയിം ചാമ്പ്യൻ",
    ruleTextEn: "2 Games Won",
    ruleTextMl: "2 കളികൾ ജയിച്ചു",
    isUnlocked: (p) => (p.gamesWon || 0) >= 2,
  },
];

function defaultStore() {
  return {
    activeProfileId: null,
    lang: "en",
    autoMatchVoiceLang: true,
    voiceByLang: { en: "", ml: "" },
    parentPin: "1234",
    profiles: {},
  };
}

export function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultStore();
    const parsed = JSON.parse(raw);
    return {
      ...defaultStore(),
      ...parsed,
      autoMatchVoiceLang: parsed.autoMatchVoiceLang !== false,
      voiceByLang: { en: "", ml: "", ...(parsed.voiceByLang || {}) },
      profiles: parsed.profiles || {},
    };
  } catch {
    return defaultStore();
  }
}

export function saveStore(store) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota issues in restricted browsers
  }
}

export function createStudentProfile({ nickname, grade, avatar }) {
  const id = "stu_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  return {
    id,
    nickname: nickname.trim().slice(0, 20),
    grade: Number(grade) || 3,
    avatar: avatar || "🌟",
    equippedAccessory: "none",
    createdAt: new Date().toISOString(),
    lastChapterId: null,
    lastVisitedAt: null,
    smallWins: 0,
    mistakesCaught: 0,
    solvedTogether: 0,
    gamesWon: 0,
    confidenceRatings: [],
    lessonsViewed: {},
    chapters: {
      "place-value": { mastery: 0, attempts: 0, correct: 0, mistakesFixed: 0, gapFlag: false, quizBest: 0 },
      multiplication: { mastery: 0, attempts: 0, correct: 0, mistakesFixed: 0, gapFlag: false, quizBest: 0 },
      fractions: { mastery: 0, attempts: 0, correct: 0, mistakesFixed: 0, gapFlag: false, quizBest: 0 },
      "everyday-maths": { mastery: 0, attempts: 0, correct: 0, mistakesFixed: 0, gapFlag: false, quizBest: 0 },
    },
    recentEvents: [],
  };
}

export function createDemoProfile() {
  return {
    id: "stu_demo_anu",
    nickname: "Anu (Demo)",
    grade: 4,
    avatar: "🦁",
    equippedAccessory: "cap",
    createdAt: new Date(Date.now() - 86_400_000).toISOString(),
    lastChapterId: "fractions",
    lastVisitedAt: new Date(Date.now() - 3_600_000).toISOString(),
    smallWins: 7,
    mistakesCaught: 4,
    solvedTogether: 5,
    gamesWon: 3,
    confidenceRatings: [
      { chapterId: "place-value", score: 5, at: new Date(Date.now() - 72_000_000).toISOString() },
      { chapterId: "multiplication", score: 4, at: new Date(Date.now() - 36_000_000).toISOString() },
    ],
    lessonsViewed: { "place-value": true, multiplication: true, fractions: true },
    chapters: {
      "place-value": { mastery: 85, attempts: 6, correct: 5, mistakesFixed: 2, gapFlag: false, quizBest: 5 },
      multiplication: { mastery: 65, attempts: 5, correct: 3, mistakesFixed: 1, gapFlag: false, quizBest: 4 },
      fractions: { mastery: 38, attempts: 4, correct: 1, mistakesFixed: 1, gapFlag: true, quizBest: 2 },
      "everyday-maths": { mastery: 50, attempts: 2, correct: 1, mistakesFixed: 0, gapFlag: false, quizBest: 0 },
    },
    recentEvents: [
      {
        at: new Date(Date.now() - 1_800_000).toISOString(),
        chapterId: "fractions",
        type: "mistake_hunt",
        success: true,
        detail: "Spot NEEMO's Fraction Comparison Myth",
      },
      {
        at: new Date(Date.now() - 3_600_000).toISOString(),
        chapterId: "fractions",
        type: "solve",
        success: false,
        detail: "Comparing Fractions",
      },
      {
        at: new Date(Date.now() - 5_400_000).toISOString(),
        chapterId: "place-value",
        type: "game",
        success: true,
        detail: "pv-g1",
      },
    ],
  };
}

export function getUnlockedAccessories(profile) {
  return BUDDY_ACCESSORIES.filter((a) => a.isUnlocked(profile));
}

export function recordLearningEvent(profile, { chapterId, type, success, detail }) {
  const chapter = profile.chapters[chapterId] || {
    mastery: 0,
    attempts: 0,
    correct: 0,
    mistakesFixed: 0,
    gapFlag: false,
    quizBest: 0,
  };

  chapter.attempts += 1;
  if (success) {
    chapter.correct += 1;
    profile.smallWins += 1;
    if (type === "mistake_hunt") {
      chapter.mistakesFixed += 1;
      profile.mistakesCaught += 1;
    } else if (type === "solve") {
      profile.solvedTogether += 1;
    } else if (type === "game") {
      profile.gamesWon = (profile.gamesWon || 0) + 1;
    }
    chapter.gapFlag = false;
  } else {
    // Flag a gentle "Revisit the Basics" gap if struggling repeatedly
    if (chapter.attempts >= 2 && chapter.correct / chapter.attempts < 0.5) {
      chapter.gapFlag = true;
    }
  }

  // Growth-focused mastery calculation (rewards mistake catching + solving + quiz)
  const rawScore = Math.round(((chapter.correct + chapter.mistakesFixed * 0.5) / Math.max(chapter.attempts + 2, 4)) * 100);
  chapter.mastery = Math.min(100, Math.max(chapter.mastery, rawScore));

  profile.chapters[chapterId] = chapter;
  profile.lastChapterId = chapterId;
  profile.lastVisitedAt = new Date().toISOString();
  profile.recentEvents = [
    {
      at: new Date().toISOString(),
      chapterId,
      type,
      success,
      detail,
    },
    ...(profile.recentEvents || []),
  ].slice(0, 15);

  return profile;
}

export function emitPilotTelemetry(profile, { lang = "en", chapterId, eventType, success = null, confidence = null, detail = "" }) {
  try {
    fetch("/api/telemetry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionId: profile?.id || "anon",
        grade: profile?.grade || 3,
        lang,
        chapterId,
        eventType,
        success,
        confidence,
        detail,
      }),
    }).catch(() => {});
  } catch {
    // Offline-safe
  }
}
