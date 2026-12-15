/**
 * Privacy-first local storage for student profiles, concept mastery,
 * mistakes caught, small wins, and detected learning gaps.
 */

const STORAGE_KEY = "maths_manteraz_phase0_v1";

function defaultStore() {
  return {
    activeProfileId: null,
    lang: "en",
    parentPin: "1234",
    profiles: {},
  };
}

export function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultStore();
    const parsed = JSON.parse(raw);
    return { ...defaultStore(), ...parsed, profiles: parsed.profiles || {} };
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
    createdAt: new Date().toISOString(),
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
