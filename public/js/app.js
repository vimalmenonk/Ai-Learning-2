import { CHAPTERS, getChapterById } from "./curriculum.js";
import { t } from "./i18n.js";
import { askNeemoHybrid, evaluateSolveAttempt } from "./mathEngine.js";
import {
  BUDDY_ACCESSORIES,
  createDemoProfile,
  createStudentProfile,
  emitPilotTelemetry,
  getUnlockedAccessories,
  loadStore,
  recordLearningEvent,
  saveStore,
} from "./storage.js";
import {
  renderInteractiveNeemoStage,
  renderLearningGameHtml,
  renderManipulativeHtml,
  renderMiniChatVisualHtml,
  renderNeemoSvg,
  renderNeemoVisualSlot,
  renderVoiceSelectOptions,
} from "./visuals.js";
import {
  getAvailableVoices,
  getRemoteVoiceLang,
  isRemoteAiVoiceURI,
  isSpeechInputSupported,
  isSpeechOutputSupported,
  listenToStudent,
  playNeemoSfx,
  resolveAutoVoiceForLang,
  setConfiguredTtsProviders,
  speakNeemoText,
  stopSpeaking,
  unlockNeemoAudio,
} from "./voiceEngine.js";

const AVATARS = ["🌟", "🦁", "🐘", "🚀", "🌺", "🦜"];

const POKE_LINES = {
  antenna: {
    en: [
      "Boop! My maths antenna is now supercharged! Ask me a hint!",
      "Ping! Antenna tuned to Kerala syllabus power!",
    ],
    ml: [
      "ബൂപ്പ്! എന്റെ കണക്ക് ആന്റിന ഇപ്പോൾ സൂപ്പർ ചാർജ് ആയി!",
      "പിംഗ്! സംശയങ്ങൾ ചോദിക്കൂ, നമുക്ക് ഒരുമിച്ച് കണ്ടുപിടിക്കാം!",
    ],
  },
  head: {
    en: [
      "High five! Even robots love thinking through tricky puzzles!",
      "Hey buddy! Tap the visual blocks or ask me anything!",
    ],
    ml: [
      "ഹൈ ഫൈവ്! കണക്ക് പസിലുകൾ ഒരുമിച്ച് ചെയ്യാൻ എനിക്ക് വലിയ ഇഷ്ടമാണ്!",
      "ഹലോ കൂട്ടുകാരാ! എന്തെങ്കിലും സൂചന വേണോ?",
    ],
  },
  belly: {
    en: [
      "Hehe, that tickles! Ready to catch my next sneaky mistake?",
      "Giggle! Every mistake we fix makes our Maths badge shine!",
    ],
    ml: [
      "ഹഹ, ഇക്കിളിയാകുന്നു! എന്റെ അടുത്ത തെറ്റ് കണ്ടുപിടിക്കാൻ തയ്യാറാണോ?",
      "ഹഹ! നമ്മൾ തിരുത്തുന്ന ഓരോ തെറ്റും നമ്മളെ മിടുക്കരാക്കും!",
    ],
  },
};

const initialStore = loadStore();

const state = {
  store: initialStore,
  view: "chapters", // "chapters" | "workspace" | "growth" | "parent"
  activeChapterId: "fractions",
  mode: "lesson", // "lesson" | "solve" | "mistake_hunt" | "games" | "quiz" | "basics"
  lessonIndex: 0,
  solveIndex: 0,
  mistakeIndex: 0,
  gameIndex: 0,
  gameState: {},
  gameFeedback: null,
  basicsAnswered: null,
  quizIndex: 0,
  quizScore: 0,
  quizAnswered: null,
  quizFinished: false,
  confidencePicked: null,
  pilotTelemetry: null,
  mistakeStepPicked: null,
  mistakeWhyPicked: null,
  mistakeCompleted: false,
  solveFeedback: null,
  hintIndex: 0,
  consecutiveSolveMisses: 0,
  lastAttempt: null,
  neemoMood: "curious",
  isSpeaking: false,
  isListening: false,
  voiceEnabled: true,
  voicePreset: "buddy",
  availableVoices: [],
  selectedVoiceURI: initialStore.voiceByLang?.[initialStore.lang === "ml" ? "ml" : "en"] || "",
  reactionType: "",
  activeRecognition: null,
  manipulativeState: {},
  chatMessages: [],
  chatBusy: false,
  aiEngineMode: "deterministic-local",
  parentUnlocked: false,
  parentPinError: false,
  selectedAvatar: "🌟",
};

function getActiveProfile() {
  const id = state.store.activeProfileId;
  return id ? state.store.profiles[id] || null : null;
}

function getLang() {
  return state.store.lang === "ml" ? "ml" : "en";
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function resetActivityVisualState() {
  state.manipulativeState = {};
  state.gameState = {};
  state.gameFeedback = null;
  state.basicsAnswered = null;
  state.confidencePicked = null;
  state.solveFeedback = null;
  state.hintIndex = 0;
  state.consecutiveSolveMisses = 0;
  state.lastAttempt = null;
  state.mistakeStepPicked = null;
  state.mistakeWhyPicked = null;
  state.mistakeCompleted = false;
  state.neemoMood = state.mode === "mistake_hunt" ? "oops" : "curious";
}

function seedChatWelcome() {
  const lang = getLang();
  const profile = getActiveProfile();
  const name = profile ? profile.nickname : "";
  const prevChapter = profile?.lastChapterId ? getChapterById(profile.lastChapterId) : null;
  const isReturning = Boolean(prevChapter && (profile.smallWins > 0 || profile.mistakesCaught > 0));
  const text = isReturning
    ? lang === "ml"
      ? `തിരികെ വന്നതിൽ സന്തോഷം ${name}! കഴിഞ്ഞ തവണ നമ്മൾ "${prevChapter.title.ml}" പഠിച്ചപ്പോൾ നീ ${profile.mistakesCaught || 0} തെറ്റുകൾ കണ്ടുപിടിച്ചു! ഇന്നും നമുക്ക് ഒരുമിച്ച് മുന്നോട്ട് പോകാം.`
      : `Welcome back, ${name}! Last time we practiced "${prevChapter.title.en}" and you spotted ${profile.mistakesCaught || 0} sneaky mistakes! Ready for our next step together?`
    : lang === "ml"
      ? `ഹലോ ${name}! ഞാൻ നീമോ—നിന്റെ കണക്ക് കൂട്ടുകാരൻ! എന്തെങ്കിലും പേടിയോ സംശയമോ തോന്നിയാൽ എന്നോട് തുറന്നു പറയൂ, നമുക്ക് പതുക്കെ ഒരുമിച്ച് നോക്കാം.`
      : `Hey ${name}! I'm NEEMO, your learning buddy! Tell me if anything feels tricky, scary, or confusing—we'll take it one small step together!`;

  state.chatMessages = [
    {
      role: "neemo",
      text,
    },
  ];
}

function renderHeader() {
  const lang = getLang();
  const profile = getActiveProfile();
  const header = document.getElementById("appHeader");

  header.innerHTML = `
    <div class="header-inner">
      <div class="brand" data-nav="chapters">
        <div class="brand-logo">M</div>
        <div>
          <h1>${t(lang, "brandTitle")}</h1>
          <small>${t(lang, "brandSubtitle")}</small>
        </div>
      </div>
      <div class="header-actions">
        ${
          profile
            ? `
          <button type="button" class="nav-pill ${state.view === "chapters" || state.view === "workspace" ? "active" : ""}" data-nav="chapters">📚 ${t(lang, "navHome")}</button>
          <button type="button" class="nav-pill ${state.view === "growth" ? "active" : ""}" data-nav="growth">🌱 ${t(lang, "navProgress")}</button>
          <button type="button" class="nav-pill ${state.view === "parent" ? "active" : ""}" data-nav="parent">🛡️ ${t(lang, "navParent")}</button>
          <button type="button" class="nav-pill" data-action="logout">${profile.avatar} ${t(lang, "logout")}</button>
        `
            : ""
        }
        <button type="button" class="nav-pill lang-pill" data-action="toggle-lang">🌐 ${t(lang, "switchLang")}</button>
      </div>
    </div>
  `;
}

function renderLoginView() {
  const lang = getLang();
  const profiles = Object.values(state.store.profiles);

  return `
    <div class="login-grid">
      <div class="card">
        <span class="badge-tag">${t(lang, "loginBadge")}</span>
        <div style="display:flex;align-items:center;gap:14px;margin:6px 0;">
          ${renderNeemoSvg("curious", 96, state.selectedAvatar)}
          <div>
            <h2 class="hero-title">${t(lang, "loginTitle")}</h2>
          </div>
        </div>
        <p class="muted" style="line-height:1.55;">${t(lang, "loginSubtitle")}</p>
        <div class="privacy-box">🛡️ ${t(lang, "privacyNotice")}</div>
      </div>

      <div class="card">
        <form id="loginForm">
          <div class="form-group">
            <label for="nicknameInput">${t(lang, "nicknameLabel")}</label>
            <input id="nicknameInput" class="input" required maxlength="20" placeholder="${t(lang, "nicknamePlaceholder")}" />
          </div>
          <div class="form-group">
            <label for="gradeSelect">${t(lang, "gradeLabel")}</label>
            <select id="gradeSelect">
              <option value="1">Grade 1 (Age 6–7)</option>
              <option value="2">Grade 2 (Age 7–8)</option>
              <option value="3" selected>Grade 3 (Age 8–9)</option>
              <option value="4">Grade 4 (Age 9–10)</option>
              <option value="5">Grade 5 (Age 10–11)</option>
            </select>
          </div>
          <div class="form-group">
            <label>${t(lang, "avatarLabel")}</label>
            <div class="avatar-picker">
              ${AVATARS.map(
                (av) =>
                  `<button type="button" class="avatar-btn ${state.selectedAvatar === av ? "selected" : ""}" data-action="pick-avatar" data-avatar="${av}">${av}</button>`
              ).join("")}
            </div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;">🚀 ${t(lang, "startLearning")}</button>
          <button type="button" class="btn btn-outline" data-action="load-demo" style="width:100%;margin-top:10px;">✨ ${t(lang, "tryDemoBtn")}</button>
        </form>

        ${
          profiles.length
            ? `
          <div style="margin-top:18px;border-top:1px solid var(--border);padding-top:14px;">
            <div style="font-weight:800;font-size:0.86rem;color:var(--muted);margin-bottom:8px;">${t(lang, "existingProfiles")}</div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              ${profiles
                .map(
                  (p) =>
                    `<button type="button" class="btn btn-outline btn-sm" data-action="select-profile" data-profile-id="${p.id}">${p.avatar} ${escapeHtml(p.nickname)} (G${p.grade})</button>`
                )
                .join("")}
            </div>
          </div>
        `
            : ""
        }
      </div>
    </div>
  `;
}

function renderChaptersView(profile) {
  const lang = getLang();
  const flaggedChapter = CHAPTERS.find((c) => profile.chapters?.[c.id]?.gapFlag);

  return `
    <div class="student-banner">
      <div style="display:flex;align-items:center;gap:14px;">
        <div style="font-size:2.3rem;">${profile.avatar}</div>
        <div>
          <h2 style="margin:0;font-size:1.35rem;">${t(lang, "welcomeBack")}, ${escapeHtml(profile.nickname)}!</h2>
          <div style="opacity:0.88;font-size:0.88rem;">Kerala SCERT • Grade ${profile.grade}</div>
        </div>
      </div>
      <div class="stat-chips">
        <div class="stat-chip">🌟 ${t(lang, "streakLabel")}: <strong>${profile.smallWins}</strong></div>
        <div class="stat-chip">🕵️ ${t(lang, "mistakesCaughtLabel")}: <strong>${profile.mistakesCaught}</strong></div>
      </div>
    </div>

    ${
      flaggedChapter
        ? `
      <div class="revisit-banner">
        <div>
          <strong>💡 ${t(lang, "revisitBannerTitle")}</strong>
          <div style="font-size:0.88rem;color:#78350f;">${flaggedChapter.title[lang]}</div>
        </div>
        <button type="button" class="btn btn-accent btn-sm" data-action="revisit-chapter" data-chapter-id="${flaggedChapter.id}">
          🔁 ${t(lang, "revisitBannerBtn")}
        </button>
      </div>
    `
        : ""
    }

    <div style="margin-bottom:14px;">
      <h2 style="margin:0 0 4px;color:var(--navy);">${t(lang, "chaptersTitle")}</h2>
      <p class="muted" style="margin:0;">${t(lang, "chaptersSubtitle")}</p>
    </div>

    <div class="chapter-grid">
      ${CHAPTERS.map((ch) => {
        const stats = profile.chapters?.[ch.id] || { mastery: 0, mistakesFixed: 0 };
        return `
          <div class="card chapter-card" style="border-top-color:${ch.color};">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <span style="font-size:1.8rem;">${ch.icon}</span>
                <span class="badge-tag" style="margin:0;">${ch.gradeRange[lang]}</span>
              </div>
              <h3 style="margin:4px 0 6px;color:var(--navy);">${ch.title[lang]}</h3>
              <p class="muted" style="font-size:0.9rem;line-height:1.45;margin:0 0 12px;">${ch.summary[lang]}</p>
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:800;margin-bottom:5px;">
                <span>${lang === "ml" ? "പുരോഗതി" : "Concept Growth"}</span>
                <span>${stats.mastery}%</span>
              </div>
              <div class="progress-track" style="margin-bottom:12px;">
                <div class="progress-fill" style="width:${stats.mastery}%;background:${ch.color};"></div>
              </div>
              <button type="button" class="btn btn-primary" style="width:100%;" data-action="open-chapter" data-chapter-id="${ch.id}">
                ${lang === "ml" ? "പഠനം തുടങ്ങാം" : "Open Chapter"} →
              </button>
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function getCurrentProblemContext(chapter) {
  if (state.mode === "solve") {
    return chapter.solveProblems[state.solveIndex % chapter.solveProblems.length];
  }
  if (state.mode === "mistake_hunt") {
    return chapter.mistakeHunts[state.mistakeIndex % chapter.mistakeHunts.length];
  }
  return null;
}

function renderWorkspaceView() {
  const lang = getLang();
  const chapter = getChapterById(state.activeChapterId);

  let activityHtml = "";
  if (state.mode === "lesson") {
    const lesson = chapter.lessons[state.lessonIndex % chapter.lessons.length];
    activityHtml = `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="badge-tag">${chapter.icon} ${chapter.title[lang]}</span>
          <button type="button" class="read-aloud-btn" data-action="speak-text" data-speak-source="lesson">🔊 ${t(lang, "readAloud")}</button>
        </div>
        <h2 style="margin:4px 0 10px;color:var(--navy);">${lesson.title[lang]}</h2>
        <p style="line-height:1.6;color:var(--text);font-size:1rem;">${lesson.body[lang]}</p>
        ${renderManipulativeHtml(lesson.visual, lang, state.manipulativeState)}
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;margin-top:16px;">
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn btn-outline btn-sm" data-action="prev-lesson">← ${t(lang, "prevExample")}</button>
            <button type="button" class="btn btn-outline btn-sm" data-action="next-lesson">${t(lang, "nextExample")} →</button>
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-action="switch-mode" data-mode="solve">${t(lang, "modeSolve")} →</button>
        </div>
      </div>
    `;
  } else if (state.mode === "solve") {
    const prob = chapter.solveProblems[state.solveIndex % chapter.solveProblems.length];
    activityHtml = `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="badge-tag">🤝 ${t(lang, "modeSolve")} (${state.solveIndex + 1}/${chapter.solveProblems.length})</span>
          <button type="button" class="read-aloud-btn" data-action="speak-text" data-speak-source="solve">🔊 ${t(lang, "readAloud")}</button>
        </div>
        <h3 style="margin:6px 0 10px;color:var(--navy);line-height:1.45;">${prob.question[lang]}</h3>
        ${renderManipulativeHtml(prob.visualPrompt, lang, state.manipulativeState)}
        <form id="solveForm" style="display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;">
          <input id="solveInput" class="input" style="flex:1;min-width:170px;" placeholder="${t(lang, "yourAnswerPlaceholder")}" autocomplete="off" />
          <button type="submit" class="btn btn-primary">${t(lang, "checkAnswer")}</button>
          <button type="button" class="btn btn-outline" data-action="ask-hint">💡 ${t(lang, "needHint")}</button>
        </form>
        ${
          state.solveFeedback
            ? `
          <div class="feedback-box ${state.solveFeedback.ok ? "feedback-success" : "feedback-hint"}">
            ${state.solveFeedback.ok ? `🎉 ${t(lang, "solveSuccessTitle")}<br/>` : ""}${escapeHtml(state.solveFeedback.message)}
          </div>
        `
            : ""
        }
        <div style="display:flex;justify-content:space-between;margin-top:16px;">
          <button type="button" class="btn btn-outline btn-sm" data-action="next-solve">${t(lang, "nextProblem")} →</button>
          <button type="button" class="btn btn-accent btn-sm" data-action="switch-mode" data-mode="mistake_hunt">🕵️ ${t(lang, "modeMistake")} →</button>
        </div>
      </div>
    `;
  } else if (state.mode === "mistake_hunt") {
    const hunt = chapter.mistakeHunts[state.mistakeIndex % chapter.mistakeHunts.length];
    const wrongStep = hunt.steps.find((s) => s.isWrong);
    const foundWrongStep = state.mistakeStepPicked === wrongStep?.id;

    activityHtml = `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="badge-tag" style="background:var(--amber-soft);color:#92400e;">🕵️ ${t(lang, "modeMistake")} (${state.mistakeIndex + 1}/${chapter.mistakeHunts.length})</span>
          <button type="button" class="read-aloud-btn" data-action="speak-text" data-speak-source="mistake">🔊 ${t(lang, "readAloud")}</button>
        </div>
        <h3 style="margin:6px 0 8px;color:var(--navy);">${hunt.question[lang]}</h3>
        <p class="muted" style="font-size:0.9rem;margin:0 0 10px;">${t(lang, "mistakePrompt")}</p>

        <div class="step-list">
          ${hunt.steps
            .map((step) => {
              let cls = "";
              if (state.mistakeStepPicked === step.id) {
                cls = step.isWrong ? "selected-wrong" : "selected-safe";
              }
              return `<button type="button" class="step-card ${cls}" data-action="pick-mistake-step" data-step-id="${step.id}">${escapeHtml(step.text[lang])}</button>`;
            })
            .join("")}
        </div>

        ${
          state.mistakeStepPicked && !foundWrongStep
            ? `<div class="feedback-box feedback-hint">🤔 ${
                lang === "ml" ? "ആ സ്റ്റെപ്പ് ശരിയാണ്! അടുത്ത സ്റ്റെപ്പുകൾ ഒന്ന് കൂടി ശ്രദ്ധിച്ചു നോക്കൂ." : "Actually, that step is fine! Look closely at the other step where NEEMO calculates."
              }</div>`
            : ""
        }

        ${
          foundWrongStep
            ? `
          <div style="margin-top:14px;border-top:1px solid var(--border);padding-top:12px;">
            <p style="font-weight:800;color:var(--navy);margin:0 0 10px;">✅ ${t(lang, "whyWrongPrompt")}</p>
            ${hunt.whyOptions
              .map((opt) => {
                let cls = "";
                if (state.mistakeWhyPicked === opt.id) {
                  cls = opt.correct ? "correct" : "wrong";
                }
                return `<button type="button" class="quiz-option ${cls}" data-action="pick-mistake-why" data-why-id="${opt.id}">${escapeHtml(opt.text[lang])}</button>`;
              })
              .join("")}
          </div>
        `
            : ""
        }

        ${
          state.mistakeCompleted
            ? `
          <div class="feedback-box feedback-success">
            🕵️ ${t(lang, "mistakeCaughtTitle")}<br/>
            ${escapeHtml(hunt.neemoReaction[lang])}
          </div>
        `
            : state.mistakeWhyPicked && !state.mistakeCompleted
            ? `<div class="feedback-box feedback-hint">${
                lang === "ml" ? "വീണ്ടും ആലോചിച്ചു നോക്കൂ—ഏതാണ് ശരിയായ കാരണം?" : "Almost! Re-read the choices and think about how place value or piece sizes work."
              }</div>`
            : ""
        }

        <div style="display:flex;justify-content:space-between;margin-top:16px;">
          <button type="button" class="btn btn-outline btn-sm" data-action="next-mistake">${t(lang, "nextProblem")} →</button>
          <button type="button" class="btn btn-accent btn-sm" data-action="switch-mode" data-mode="games">🎮 ${t(lang, "modeGames")} →</button>
        </div>
      </div>
    `;
  } else if (state.mode === "games") {
    const games = chapter.games || [];
    const game = games[state.gameIndex % Math.max(1, games.length)];
    activityHtml = game
      ? `
      <div>
        <span class="badge-tag" style="background:var(--purple-soft);color:var(--purple);">🎮 ${t(lang, "gamesTitle")} (${state.gameIndex + 1}/${games.length})</span>
        <h3 style="margin:6px 0 10px;color:var(--navy);">${game.prompt[lang]}</h3>
        ${renderLearningGameHtml(game, lang, state.gameState)}
        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;">
          ${
            game.type !== "choice-challenge"
              ? `<button type="button" class="btn btn-primary" data-action="check-game">✅ ${t(lang, "checkGame")}</button>`
              : ""
          }
          <button type="button" class="btn btn-outline" data-action="next-game">${t(lang, "nextRound")} →</button>
          <button type="button" class="btn btn-success btn-sm" style="margin-left:auto;" data-action="switch-mode" data-mode="quiz">📝 ${t(lang, "modeQuiz")} →</button>
        </div>
        ${
          state.gameFeedback
            ? `<div class="feedback-box ${state.gameFeedback.ok ? "feedback-success" : "feedback-hint"}">${escapeHtml(state.gameFeedback.message)}</div>`
            : ""
        }
      </div>
    `
      : "";
  } else if (state.mode === "basics") {
    const pre = chapter.prerequisite;
    activityHtml = pre
      ? `
      <div>
        <span class="badge-tag" style="background:var(--amber-soft);color:#92400e;">🔁 ${t(lang, "modeBasics")}</span>
        <h2 style="margin:6px 0 8px;color:var(--navy);">${pre.title[lang]}</h2>
        <p style="line-height:1.55;">${pre.explanation[lang]}</p>
        ${renderManipulativeHtml(pre.visual, lang, state.manipulativeState)}
        <div style="margin-top:14px;border-top:1px solid var(--border);padding-top:12px;">
          <h4 style="margin:0 0 10px;color:var(--navy);">${pre.quickQuestion.prompt[lang]}</h4>
          ${pre.quickQuestion.options
            .map((opt) => {
              let cls = "";
              if (state.basicsAnswered !== null) {
                if (opt === pre.quickQuestion.answer) cls = "correct";
                else if (opt === state.basicsAnswered) cls = "wrong";
              }
              return `<button type="button" class="quiz-option ${cls}" data-action="answer-basics" data-option="${escapeHtml(opt)}" ${state.basicsAnswered !== null ? "disabled" : ""}>${escapeHtml(opt)}</button>`;
            })
            .join("")}
        </div>
        <div style="display:flex;justify-content:flex-end;margin-top:12px;">
          <button type="button" class="btn btn-primary btn-sm" data-action="switch-mode" data-mode="solve">${t(lang, "modeSolve")} →</button>
        </div>
      </div>
    `
      : "";
  } else if (state.mode === "quiz") {
    if (state.quizFinished) {
      const smileys = [
        { val: 1, icon: "😟", label: lang === "ml" ? "ബുദ്ധിമുട്ട്" : "Hard" },
        { val: 2, icon: "😕", label: lang === "ml" ? "കുഴപ്പമില്ല" : "Unsure" },
        { val: 3, icon: "🙂", label: lang === "ml" ? "നല്ലത്" : "Okay" },
        { val: 4, icon: "😊", label: lang === "ml" ? "എളുപ്പം" : "Good" },
        { val: 5, icon: "🤩", label: lang === "ml" ? "സൂപ്പർ!" : "Confident!" },
      ];
      activityHtml = `
        <div style="text-align:center;padding:12px 0;">
          <div style="font-size:2.6rem;">🏆</div>
          <h2 style="color:var(--navy);margin:6px 0;">${t(lang, "quizScoreTitle")}</h2>
          <p style="font-size:1.1rem;font-weight:800;color:var(--green);">${state.quizScore} / ${chapter.quiz.length}</p>
          <p class="muted">${
            lang === "ml"
              ? "നല്ല ശ്രമം! തെറ്റുകളിൽ നിന്നാണ് നമ്മൾ കൂടുതൽ പഠിക്കുന്നത്."
              : "Wonderful effort! Every question helps grow your mathematical confidence."
          }</p>
          <div style="margin:14px auto;padding:12px;background:#f8fafc;border-radius:12px;border:1px solid var(--border);max-width:380px;">
            <div style="font-weight:800;font-size:0.86rem;color:var(--navy);margin-bottom:8px;">${t(lang, "confidencePrompt")}</div>
            <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;">
              ${smileys
                .map(
                  (s) =>
                    `<button type="button" class="btn btn-sm ${state.confidencePicked === s.val ? "btn-primary" : "btn-outline"}" data-action="confidence-rate" data-score="${s.val}">${s.icon} ${s.label}</button>`
                )
                .join("")}
            </div>
          </div>
          <div style="display:flex;justify-content:center;gap:10px;margin-top:14px;">
            <button type="button" class="btn btn-outline" data-action="restart-quiz">🔁 ${lang === "ml" ? "വീണ്ടും കളിക്കാം" : "Try Again"}</button>
            <button type="button" class="btn btn-primary" data-nav="chapters">${t(lang, "backToChapters")}</button>
          </div>
        </div>
      `;
    } else {
      const q = chapter.quiz[state.quizIndex % chapter.quiz.length];
      activityHtml = `
        <div>
          <span class="badge-tag">📝 ${t(lang, "quizStartTitle")} (${state.quizIndex + 1}/${chapter.quiz.length})</span>
          <h3 style="margin:8px 0 14px;color:var(--navy);">${q.prompt[lang]}</h3>
          <div>
            ${q.options
              .map((opt) => {
                let cls = "";
                if (state.quizAnswered !== null) {
                  if (opt === q.answer) cls = "correct";
                  else if (opt === state.quizAnswered) cls = "wrong";
                }
                return `<button type="button" class="quiz-option ${cls}" data-action="answer-quiz" data-option="${escapeHtml(opt)}" ${state.quizAnswered !== null ? "disabled" : ""}>${escapeHtml(opt)}</button>`;
              })
              .join("")}
          </div>
          ${
            state.quizAnswered !== null
              ? `
            <div style="margin-top:12px;display:flex;justify-content:flex-end;">
              <button type="button" class="btn btn-primary btn-sm" data-action="next-quiz">${t(lang, "nextProblem")} →</button>
            </div>
          `
              : ""
          }
        </div>
      `;
    }
  }

  return `
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px;">
      <button type="button" class="btn btn-outline btn-sm" data-nav="chapters">← ${t(lang, "backToChapters")}</button>
      <span id="aiModeLabel" class="muted" style="font-size:0.8rem;font-weight:700;">${t(lang, "aiModeLabel")}: ${escapeHtml(state.aiEngineMode)}</span>
    </div>

    <div class="mode-tabs">
      <button type="button" class="mode-tab ${state.mode === "lesson" ? "active" : ""}" data-action="switch-mode" data-mode="lesson">${t(lang, "modeLesson")}</button>
      <button type="button" class="mode-tab ${state.mode === "solve" ? "active" : ""}" data-action="switch-mode" data-mode="solve">${t(lang, "modeSolve")}</button>
      <button type="button" class="mode-tab ${state.mode === "mistake_hunt" ? "active" : ""}" data-action="switch-mode" data-mode="mistake_hunt">${t(lang, "modeMistake")}</button>
      <button type="button" class="mode-tab ${state.mode === "games" ? "active" : ""}" data-action="switch-mode" data-mode="games">${t(lang, "modeGames")}</button>
      <button type="button" class="mode-tab ${state.mode === "quiz" ? "active" : ""}" data-action="switch-mode" data-mode="quiz">${t(lang, "modeQuiz")}</button>
      ${
        state.mode === "basics"
          ? `<button type="button" class="mode-tab active" data-action="switch-mode" data-mode="basics">🔁 ${t(lang, "modeBasics")}</button>`
          : ""
      }
    </div>

    <div class="workspace-layout">
      <div class="card">${activityHtml}</div>

      <aside class="card neemo-panel">
        ${renderInteractiveNeemoStage({
          avatar: getActiveProfile()?.avatar || "🌟",
          accessory: getActiveProfile()?.equippedAccessory || "none",
          mood: state.neemoMood,
          isSpeaking: state.isSpeaking,
          isListening: state.isListening,
          reactionType: state.reactionType,
          lang,
          voiceEnabled: state.voiceEnabled,
          voicePreset: state.voicePreset,
          availableVoices: state.availableVoices,
          selectedVoiceURI: state.selectedVoiceURI,
          autoMatchVoiceLang: state.store.autoMatchVoiceLang !== false,
          micSupported: isSpeechInputSupported(),
        })}
        <div class="neemo-header" style="padding-bottom:6px;">
          <div>
            <h3 style="margin:0;color:var(--navy);font-size:1rem;">${t(lang, "chatTitle")}</h3>
            <small class="muted">${t(lang, "chatSubtitle")}</small>
          </div>
        </div>
        <div class="chat-feed" id="chatFeed">
          ${state.chatMessages
            .map((m, idx) =>
              m.role === "neemo"
                ? `<div class="chat-msg neemo">
                    <div>${escapeHtml(m.text)}</div>
                    ${m.visualHintType ? renderMiniChatVisualHtml(m.visualHintType, lang) : ""}
                    <button type="button" class="read-aloud-btn" data-action="speak-text" data-speak-source="chat" data-msg-index="${idx}">🔊 ${t(lang, "readAloud")}</button>
                  </div>`
                : `<div class="chat-msg student">${escapeHtml(m.text)}</div>`,
            )
            .join("")}
        </div>
        <div class="quick-prompts">
          <button type="button" class="chip-btn" data-action="quick-chat" data-text="${t(lang, "quickHintBtn")}">💡 ${t(lang, "quickHintBtn")}</button>
          <button type="button" class="chip-btn" data-action="quick-chat" data-text="${t(lang, "quickExampleBtn")}">🧩 ${t(lang, "quickExampleBtn")}</button>
          <button type="button" class="chip-btn" data-action="quick-chat" data-text="${t(lang, "quickFeelingBtn")}">😅 ${t(lang, "quickFeelingBtn")}</button>
          <button type="button" class="chip-btn" data-action="quick-chat" data-text="${t(lang, "quickWhyBtn")}">🌍 ${t(lang, "quickWhyBtn")}</button>
        </div>
        <form id="chatForm" class="chat-input-row">
          <input id="chatInput" class="input" placeholder="${t(lang, "chatPlaceholder")}" ${state.chatBusy ? "disabled" : ""} />
          <button type="submit" class="btn btn-primary btn-sm" ${state.chatBusy ? "disabled" : ""}>${t(lang, "sendBtn")}</button>
        </form>
      </aside>
    </div>
  `;
}

function renderGrowthView(profile) {
  const lang = getLang();
  return `
    <div class="card">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
        <div>
          <h2 style="margin:0 0 4px;color:var(--navy);">🌱 ${t(lang, "growthTitle")}</h2>
          <p class="muted" style="margin:0;">${t(lang, "growthSubtitle")}</p>
        </div>
        <div style="display:flex;gap:10px;">
          <span class="badge-tag">🌟 ${profile.smallWins} ${t(lang, "streakLabel")}</span>
          <span class="badge-tag" style="background:var(--green-soft);color:#065f46;">🕵️ ${profile.mistakesCaught} ${t(lang, "mistakesCaughtLabel")}</span>
        </div>
      </div>

      <div class="growth-grid">
        ${CHAPTERS.map((ch) => {
          const stats = profile.chapters?.[ch.id] || { mastery: 0, attempts: 0, correct: 0, mistakesFixed: 0, gapFlag: false };
          return `
            <div class="card" style="box-shadow:none;background:#f8fafc;">
              <div style="font-size:1.5rem;">${ch.icon}</div>
              <h4 style="margin:6px 0;color:var(--navy);">${ch.title[lang]}</h4>
              <div class="progress-track" style="margin:8px 0;">
                <div class="progress-fill" style="width:${stats.mastery}%;background:${ch.color};"></div>
              </div>
              <div style="font-size:0.84rem;color:var(--muted);">
                ${lang === "ml" ? "വളർച്ച" : "Mastery"}: <strong>${stats.mastery}%</strong> •
                ${lang === "ml" ? "തിരുത്തിയ തെറ്റുകൾ" : "Mistakes Fixed"}: <strong>${stats.mistakesFixed}</strong>
              </div>
              ${
                stats.gapFlag
                  ? `<div style="margin-top:8px;color:#b45309;font-size:0.82rem;font-weight:700;">💡 ${
                      lang === "ml" ? "അടിസ്ഥാനം ഒരിക്കൽ കൂടി നോക്കാം" : "Recommended: Revisit basics"
                    }</div>`
                  : ""
              }
            </div>
          `;
        }).join("")}
      </div>

      ${(() => {
        const equipped = profile.equippedAccessory || "none";
        const accessories = Array.isArray(BUDDY_ACCESSORIES)
          ? BUDDY_ACCESSORIES
          : Object.entries(BUDDY_ACCESSORIES || {}).map(([id, v]) => ({ id, ...v }));
        const unlockedRaw = getUnlockedAccessories(profile) || [];
        const unlockedSet = new Set(unlockedRaw.map((u) => (typeof u === "string" ? u : u?.id)));
        return `
          <div style="margin-top:22px;padding-top:18px;border-top:1px solid var(--border);">
            <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:12px;">
              ${renderNeemoSvg("celebrating", 72, profile.avatar, equipped)}
              <div>
                <h3 style="margin:0 0 4px;color:var(--navy);">🎒 ${t(lang, "wardrobeTitle")}</h3>
                <p class="muted" style="margin:0;font-size:0.9rem;">${t(lang, "wardrobeSubtitle")}</p>
              </div>
            </div>
            <div class="wardrobe-grid">
              ${accessories
                .map((acc) => {
                  const unlocked = unlockedSet.has(acc.id);
                  const active = equipped === acc.id;
                  const label = acc.label?.[lang] || acc.label?.en || acc.name?.[lang] || acc.name?.en || acc.id;
                  const reqText = acc.requirement?.[lang] || acc.requirement?.en || acc.unlockHint?.[lang] || acc.unlockHint?.en || "";
                  return `
                    <button
                      type="button"
                      class="accessory-card ${active ? "active" : ""} ${unlocked ? "" : "locked"}"
                      ${unlocked ? `data-action="equip-accessory" data-accessory-id="${acc.id}"` : "disabled"}
                    >
                      <div style="font-size:1.5rem;">${acc.icon || "🎁"}</div>
                      <div style="font-weight:700;font-size:0.86rem;color:var(--navy);">${label}</div>
                      ${reqText ? `<div style="font-size:0.75rem;color:var(--muted);">${reqText}</div>` : ""}
                      <div style="font-size:0.72rem;font-weight:700;color:${active ? "var(--primary)" : unlocked ? "var(--green)" : "var(--muted)"};">
                        ${active ? (lang === "ml" ? "അണിഞ്ഞിരിക്കുന്നു ✓" : "Equipped ✓") : unlocked ? (lang === "ml" ? "അണിയാൻ തൊടൂ" : "Tap to wear") : lang === "ml" ? "പൂട്ടിയിരിക്കുന്നു 🔒" : "Locked 🔒"}
                      </div>
                    </button>
                  `;
                })
                .join("")}
            </div>
          </div>
        `;
      })()}
    </div>
  `;
}

function renderParentView(profile) {
  const lang = getLang();
  if (!state.parentUnlocked) {
    return `
      <div class="card" style="max-width:460px;margin:20px auto;">
        <h2 style="margin-top:0;color:var(--navy);">🛡️ ${t(lang, "parentTitle")}</h2>
        <p class="muted">${t(lang, "parentPinPrompt")}</p>
        <form id="parentPinForm" style="display:flex;gap:10px;">
          <input id="parentPinInput" type="password" maxlength="8" class="input" placeholder="1234" required />
          <button type="submit" class="btn btn-primary">${t(lang, "unlockBtn")}</button>
        </form>
        ${state.parentPinError ? `<p style="color:var(--red);font-weight:700;margin-bottom:0;">Incorrect PIN (demo PIN is 1234)</p>` : ""}
      </div>
    `;
  }

  const events = profile.recentEvents || [];
  const gapChapters = CHAPTERS.filter((c) => profile.chapters?.[c.id]?.gapFlag).map((c) => c.title[lang]);
  const confList = profile.confidenceRatings || [];
  const avgConf = confList.length
    ? (confList.reduce((s, r) => s + r.score, 0) / confList.length).toFixed(1)
    : "—";
  const serverSummary = state.pilotTelemetry?.summary;

  return `
    <div class="card">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
        <div>
          <h2 style="margin:0 0 4px;color:var(--navy);">🛡️ ${t(lang, "parentTitle")}</h2>
          <p class="muted" style="margin:0;">${t(lang, "parentUnlockedNote")}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-sm" data-action="export-pilot">📥 ${t(lang, "exportReport")}</button>
          <button type="button" class="btn btn-outline btn-sm" data-action="reset-profile">${t(lang, "resetProgress")}</button>
        </div>
      </div>

      <div class="growth-grid" style="margin-top:18px;">
        <div class="card" style="box-shadow:none;background:#f8fafc;">
          <strong>Student Profile</strong>
          <p class="muted">${profile.avatar} ${escapeHtml(profile.nickname)} • Grade ${profile.grade}</p>
          <p style="margin:0;font-size:0.88rem;">AI Engine Mode: <strong>${escapeHtml(state.aiEngineMode)}</strong></p>
        </div>
        <div class="card" style="box-shadow:none;background:#f8fafc;">
          <strong>📊 ${t(lang, "pilotMetricsTitle")}</strong>
          <ul style="margin:8px 0 0;padding-left:18px;font-size:0.86rem;color:var(--muted);">
            <li>Small Wins: <strong>${profile.smallWins}</strong> • Games Won: <strong>${profile.gamesWon || 0}</strong></li>
            <li>NEEMO Mistakes Fixed: <strong>${profile.mistakesCaught}</strong></li>
            <li>Avg Student Confidence: <strong>${avgConf} / 5</strong></li>
            <li>Detected Concept Gaps: <strong>${gapChapters.length ? escapeHtml(gapChapters.join(", ")) : "None"}</strong></li>
          </ul>
        </div>
        <div class="card" style="box-shadow:none;background:#f8fafc;">
          <strong>☁️ Pilot Telemetry Backend</strong>
          <p class="muted" style="font-size:0.85rem;margin:6px 0;">
            Storage: <strong>${escapeHtml(state.pilotTelemetry?.backend || "checking...")}</strong>
          </p>
          ${
            serverSummary
              ? `<div style="font-size:0.84rem;color:var(--muted);">
                  Total Logged Events: <strong>${serverSummary.totalEvents}</strong><br/>
                  Solve Accuracy: <strong>${serverSummary.solveAccuracyPct}%</strong> • Mistakes Caught: <strong>${serverSummary.mistakesCaught}</strong>
                </div>`
              : `<div style="font-size:0.84rem;color:var(--muted);">Syncs automatically when online.</div>`
          }
        </div>
      </div>

      <h3 style="color:var(--navy);margin:20px 0 10px;">Recent Learning Activity</h3>
      ${
        events.length
          ? `<ul style="margin:0;padding-left:18px;font-size:0.9rem;line-height:1.7;">
              ${events
                .slice(0, 8)
                .map(
                  (ev) =>
                    `<li><strong>[${escapeHtml(ev.chapterId)}]</strong> ${escapeHtml(ev.type)} — ${
                      ev.success ? "✅ Success" : "💡 Practiced / Hint used"
                    } (${escapeHtml(ev.detail || "")})</li>`
                )
                .join("")}
            </ul>`
          : `<p class="muted">No activities completed yet in this session.</p>`
      }
    </div>
  `;
}

function render() {
  renderHeader();
  const main = document.getElementById("appMain");
  const profile = getActiveProfile();

  if (!profile) {
    main.innerHTML = renderLoginView();
    return;
  }

  if (state.view === "workspace") {
    main.innerHTML = renderWorkspaceView();
    const feed = document.getElementById("chatFeed");
    if (feed) feed.scrollTop = feed.scrollHeight;
  } else if (state.view === "growth") {
    main.innerHTML = renderGrowthView(profile);
  } else if (state.view === "parent") {
    main.innerHTML = renderParentView(profile);
  } else {
    main.innerHTML = renderChaptersView(profile);
  }
}

function updateNeemoMouthAmplitude(level = 0) {
  const slot = document.getElementById("neemoVisualSlot");
  if (!slot) return;
  const mouth = slot.querySelector('[data-mouth-sync="true"]');
  if (!mouth) return;
  if (!state.isSpeaking || level <= 0.02) {
    mouth.style.transform = "";
    return;
  }
  const scaleY = 1 + Math.min(1.3, level * 1.4);
  mouth.style.transformBox = "fill-box";
  mouth.style.transformOrigin = "center";
  mouth.style.transform = `scaleY(${scaleY.toFixed(2)})`;
}

function updateNeemoVisualOnly() {
  const slot = document.getElementById("neemoVisualSlot");
  const stage = document.getElementById("neemoStage");
  if (!slot || !stage) return;

  slot.innerHTML = renderNeemoVisualSlot({
    avatar: getActiveProfile()?.avatar || "🌟",
    accessory: getActiveProfile()?.equippedAccessory || "none",
    mood: state.neemoMood,
    isSpeaking: state.isSpeaking,
    isListening: state.isListening,
    lang: getLang(),
  });

  stage.classList.toggle("is-speaking", state.isSpeaking);
  stage.classList.toggle("is-listening", state.isListening);
  stage.classList.toggle("is-celebrating", state.neemoMood === "celebrating");
  stage.classList.remove("react-antenna", "react-head", "react-belly");
  if (state.reactionType) {
    stage.classList.add(`react-${state.reactionType}`);
  }
}

function speakIfEnabled(text) {
  if (!state.voiceEnabled || !text) return;
  speakNeemoText(text, getLang(), {
    preset: state.voicePreset,
    voiceURI: state.selectedVoiceURI,
    onStart: () => {
      state.isSpeaking = true;
      updateNeemoVisualOnly();
    },
    onAmplitude: (level) => {
      updateNeemoMouthAmplitude(level);
    },
    onEnd: () => {
      state.isSpeaking = false;
      updateNeemoMouthAmplitude(0);
      updateNeemoVisualOnly();
    },
    onTtsError: (errMsg) => {
      state.aiEngineMode = `TTS fallback (${String(errMsg).slice(0, 55)})`;
      const aiEl = document.getElementById("aiModeLabel");
      if (aiEl) aiEl.textContent = `${t(getLang(), "aiModeLabel")}: ${state.aiEngineMode}`;
    },
  });
}

async function sendChatToNeemo(userText) {
  const lang = getLang();
  const profile = getActiveProfile();
  const chapter = getChapterById(state.activeChapterId);
  const problem = getCurrentProblemContext(chapter);

  state.chatMessages.push({ role: "student", text: userText });
  state.chatBusy = true;
  state.neemoMood = "thinking";
  render();

  const res = await askNeemoHybrid({
    message: userText,
    lang,
    grade: profile?.grade || 3,
    mode: state.mode === "mistake_hunt" ? "mistake_hunt" : "solve",
    problem,
    history: state.chatMessages.slice(-6),
    hintIndex: state.hintIndex,
    student: profile,
    chapterId: chapter.id,
    chapterTitle: chapter.title?.[lang] || chapter.title?.en || "",
    lastAttempt: state.lastAttempt,
    chapterStats: profile?.chapters?.[chapter.id] || null,
  });

  state.hintIndex += 1;
  state.chatBusy = false;
  state.neemoMood = res.mood || "curious";
  state.aiEngineMode = res.source || state.aiEngineMode;
  state.chatMessages.push({
    role: "neemo",
    text: res.reply,
    visualHintType: res.visualHintType || null,
  });
  render();
  speakIfEnabled(res.reply);
}

// Delegated event handling
document.addEventListener("click", (e) => {
  unlockNeemoAudio();
  const target = e.target.closest("[data-action], [data-nav]");
  if (!target) return;

  const nav = target.dataset.nav;
  if (nav) {
    state.view = nav;
    if (nav !== "parent") state.parentPinError = false;
    render();
    return;
  }

  const action = target.dataset.action;
  const profile = getActiveProfile();
  const chapter = getChapterById(state.activeChapterId);

  if (action === "toggle-lang") {
    const prevLang = getLang();
    const nextLang = prevLang === "en" ? "ml" : "en";
    stopSpeaking();
    state.isSpeaking = false;
    state.store.lang = nextLang;
    if (!state.store.voiceByLang) state.store.voiceByLang = { en: "", ml: "" };
    const prevVoiceLang = getRemoteVoiceLang(state.selectedVoiceURI);
    if (!prevVoiceLang || prevVoiceLang === prevLang) {
      state.store.voiceByLang[prevLang] = state.selectedVoiceURI || "";
    }
    if (state.store.autoMatchVoiceLang !== false) {
      state.selectedVoiceURI = resolveAutoVoiceForLang({
        nextLang,
        currentVoiceURI: state.selectedVoiceURI,
        voiceByLang: state.store.voiceByLang,
        voicePreset: state.voicePreset,
      });
      state.store.voiceByLang[nextLang] = state.selectedVoiceURI || "";
    } else if (state.selectedVoiceURI && !isRemoteAiVoiceURI(state.selectedVoiceURI)) {
      state.selectedVoiceURI = "";
    }
    state.availableVoices = getAvailableVoices(nextLang);
    saveStore(state.store);
    seedChatWelcome();
    render();
  } else if (action === "pick-avatar") {
    const typedName = document.getElementById("nicknameInput")?.value || "";
    const chosenGrade = document.getElementById("gradeSelect")?.value || "3";
    state.selectedAvatar = target.dataset.avatar;
    render();
    const nameEl = document.getElementById("nicknameInput");
    const gradeEl = document.getElementById("gradeSelect");
    if (nameEl) nameEl.value = typedName;
    if (gradeEl) gradeEl.value = chosenGrade;
  } else if (action === "load-demo") {
    const demoProfile = createDemoProfile();
    state.store.profiles[demoProfile.id] = demoProfile;
    state.store.activeProfileId = demoProfile.id;
    saveStore(state.store);
    state.view = "chapters";
    seedChatWelcome();
    render();
  } else if (action === "select-profile") {
    state.store.activeProfileId = target.dataset.profileId;
    saveStore(state.store);
    state.view = "chapters";
    seedChatWelcome();
    render();
  } else if (action === "logout") {
    state.store.activeProfileId = null;
    state.parentUnlocked = false;
    saveStore(state.store);
    render();
  } else if (action === "open-chapter" || action === "revisit-chapter") {
    state.activeChapterId = target.dataset.chapterId;
    state.view = "workspace";
    state.mode = action === "revisit-chapter" ? "basics" : "lesson";
    state.lessonIndex = 0;
    resetActivityVisualState();
    seedChatWelcome();
    if (profile) {
      profile.lastChapterId = state.activeChapterId;
      profile.lastVisitedAt = new Date().toISOString();
      saveStore(state.store);
    }
    render();
  } else if (action === "speak-text") {
    const lang = getLang();
    const src = target.dataset.speakSource;
    let textToSpeak = "";
    if (src === "lesson") {
      const lesson = chapter.lessons[state.lessonIndex % chapter.lessons.length];
      textToSpeak = `${lesson.title[lang]}. ${lesson.body[lang]}`;
    } else if (src === "solve") {
      const prob = chapter.solveProblems[state.solveIndex % chapter.solveProblems.length];
      textToSpeak = prob.question[lang];
    } else if (src === "mistake") {
      const hunt = chapter.mistakeHunts[state.mistakeIndex % chapter.mistakeHunts.length];
      textToSpeak = hunt.question[lang];
    } else if (src === "chat") {
      const idx = Number(target.dataset.msgIndex);
      textToSpeak = state.chatMessages[idx]?.text || "";
    }
    if (textToSpeak) {
      speakNeemoText(textToSpeak, lang, {
        preset: state.voicePreset,
        voiceURI: state.selectedVoiceURI,
        onStart: () => {
          state.isSpeaking = true;
          updateNeemoVisualOnly();
        },
        onAmplitude: (level) => {
          updateNeemoMouthAmplitude(level);
        },
        onEnd: () => {
          state.isSpeaking = false;
          updateNeemoMouthAmplitude(0);
          updateNeemoVisualOnly();
        },
      });
    }
  } else if (action === "equip-accessory") {
    if (!profile) return;
    const accId = target.dataset.accessoryId;
    const unlockedRaw = getUnlockedAccessories(profile) || [];
    const unlockedSet = new Set(unlockedRaw.map((u) => (typeof u === "string" ? u : u?.id)));
    if (unlockedSet.has(accId)) {
      profile.equippedAccessory = profile.equippedAccessory === accId ? "none" : accId;
      saveStore(state.store);
      if (state.voiceEnabled) playNeemoSfx("boop");
      render();
    }
  } else if (action === "switch-mode") {
    state.mode = target.dataset.mode;
    if (state.mode === "quiz") {
      state.quizIndex = 0;
      state.quizScore = 0;
      state.quizAnswered = null;
      state.quizFinished = false;
    }
    resetActivityVisualState();
    render();
  } else if (action === "prev-lesson") {
    state.lessonIndex = (state.lessonIndex - 1 + chapter.lessons.length) % chapter.lessons.length;
    resetActivityVisualState();
    render();
  } else if (action === "next-lesson") {
    state.lessonIndex = (state.lessonIndex + 1) % chapter.lessons.length;
    resetActivityVisualState();
    render();
  } else if (action === "next-solve") {
    state.solveIndex = (state.solveIndex + 1) % chapter.solveProblems.length;
    resetActivityVisualState();
    render();
  } else if (action === "next-mistake") {
    state.mistakeIndex = (state.mistakeIndex + 1) % chapter.mistakeHunts.length;
    resetActivityVisualState();
    render();
  } else if (action === "game-blocks") {
    const dt = Number(target.dataset.deltaTen || 0);
    const d1 = Number(target.dataset.deltaOne || 0);
    state.gameState.tens = Math.max(0, Math.min(9, (state.gameState.tens ?? 0) + dt));
    state.gameState.ones = Math.max(0, Math.min(9, (state.gameState.ones ?? 0) + d1));
    state.gameFeedback = null;
    render();
  } else if (action === "game-array") {
    const dr = Number(target.dataset.deltaRow || 0);
    const dc = Number(target.dataset.deltaCol || 0);
    state.gameState.rows = Math.max(1, Math.min(6, (state.gameState.rows ?? 1) + dr));
    state.gameState.cols = Math.max(1, Math.min(8, (state.gameState.cols ?? 1) + dc));
    state.gameFeedback = null;
    render();
  } else if (action === "game-frac-slice") {
    const idx = Number(target.dataset.index);
    const cur = state.gameState.shaded ?? 0;
    state.gameState.shaded = cur === idx + 1 ? idx : idx + 1;
    state.gameFeedback = null;
    render();
  } else if (action === "game-choice") {
    const games = chapter.games || [];
    const game = games[state.gameIndex % Math.max(1, games.length)];
    const picked = target.dataset.option;
    const lang = getLang();
    state.gameState.picked = picked;
    const ok = picked === game.answer;
    state.lastAttempt = { mode: "games", input: picked, ok, misconceptionHit: !ok, detail: game.id };
    state.neemoMood = ok ? "celebrating" : "thinking";
    if (state.voiceEnabled) playNeemoSfx(ok ? "win" : "nudge");
    state.gameFeedback = {
      ok,
      message: ok
        ? lang === "ml"
          ? "മിടുക്കൻ/മിടുക്കി! കൃത്യമായ ഉത്തരം!"
          : "Spot on! Quick thinking!"
        : lang === "ml"
        ? `സാരമില്ല! ശരിയായ ഉത്തരം '${game.answer}' ആണ്.`
        : `Nice try! The right pick here is '${game.answer}'.`,
    };
    recordLearningEvent(profile, { chapterId: chapter.id, type: "game", success: ok, detail: game.id });
    saveStore(state.store);
    emitPilotTelemetry(profile, { lang, chapterId: chapter.id, eventType: "game", success: ok, detail: game.id });
    render();
    speakIfEnabled(state.gameFeedback.message);
  } else if (action === "check-game") {
    const games = chapter.games || [];
    const game = games[state.gameIndex % Math.max(1, games.length)];
    const lang = getLang();
    let ok = false;
    if (game.type === "blocks-target") {
      ok = (state.gameState.tens ?? 0) === game.targetTens && (state.gameState.ones ?? 0) === game.targetOnes;
    } else if (game.type === "array-target") {
      ok = (state.gameState.rows ?? 1) === game.targetRows && (state.gameState.cols ?? 1) === game.targetCols;
    } else if (game.type === "fraction-target") {
      ok = (state.gameState.shaded ?? 0) === game.targetNum;
    }
    state.neemoMood = ok ? "celebrating" : "thinking";
    state.lastAttempt = {
      mode: "games",
      input: JSON.stringify(state.gameState),
      ok,
      misconceptionHit: !ok,
      detail: game.id,
    };
    if (state.voiceEnabled) playNeemoSfx(ok ? "win" : "nudge");
    state.gameFeedback = {
      ok,
      message: ok
        ? lang === "ml"
          ? "സൂപ്പർ! നീ കൃത്യമായി ഉണ്ടാക്കി!"
          : "Awesome build! You nailed that challenge!"
        : lang === "ml"
        ? "അടുത്തുവരെ എത്തി! ലക്ഷ്യത്തിലേക്ക് എത്താൻ ഒന്നുകൂടി മാറ്റി നോക്കൂ."
        : "Almost there! Adjust the pieces and check the total again.",
    };
    recordLearningEvent(profile, { chapterId: chapter.id, type: "game", success: ok, detail: game.id });
    saveStore(state.store);
    emitPilotTelemetry(profile, { lang, chapterId: chapter.id, eventType: "game", success: ok, detail: game.id });
    render();
    speakIfEnabled(state.gameFeedback.message);
  } else if (action === "next-game") {
    const games = chapter.games || [];
    state.gameIndex = (state.gameIndex + 1) % Math.max(1, games.length);
    state.gameState = {};
    state.gameFeedback = null;
    state.neemoMood = "curious";
    render();
  } else if (action === "answer-basics") {
    const pre = chapter.prerequisite;
    const picked = target.dataset.option;
    state.basicsAnswered = picked;
    const ok = picked === pre.quickQuestion.answer;
    state.neemoMood = ok ? "celebrating" : "thinking";
    if (state.voiceEnabled) playNeemoSfx(ok ? "win" : "nudge");
    recordLearningEvent(profile, { chapterId: chapter.id, type: "basics", success: ok, detail: pre.skillId });
    saveStore(state.store);
    emitPilotTelemetry(profile, { lang: getLang(), chapterId: chapter.id, eventType: "basics", success: ok, detail: pre.skillId });
    render();
  } else if (action === "confidence-rate") {
    const score = Number(target.dataset.score);
    state.confidencePicked = score;
    profile.confidenceRatings = [...(profile.confidenceRatings || []), { chapterId: chapter.id, score, at: new Date().toISOString() }].slice(-30);
    saveStore(state.store);
    emitPilotTelemetry(profile, { lang: getLang(), chapterId: chapter.id, eventType: "confidence", confidence: score, detail: chapter.id });
    if (state.voiceEnabled) playNeemoSfx("boop");
    render();
  } else if (action === "export-pilot") {
    const payload = {
      exportedAt: new Date().toISOString(),
      grade: profile.grade,
      smallWins: profile.smallWins,
      mistakesCaught: profile.mistakesCaught,
      gamesWon: profile.gamesWon || 0,
      chapters: profile.chapters,
      confidenceRatings: profile.confidenceRatings || [],
      recentEvents: profile.recentEvents || [],
      serverTelemetry: state.pilotTelemetry || null,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `maths-manteraz-pilot-g${profile.grade}.json`;
    a.click();
    URL.revokeObjectURL(url);
  } else if (action === "bundle-ten") {
    const prob =
      state.mode === "lesson"
        ? chapter.lessons[state.lessonIndex % chapter.lessons.length].visual
        : chapter.solveProblems[state.solveIndex % chapter.solveProblems.length].visualPrompt;
    const curTens = state.manipulativeState.tens ?? prob.tens;
    const curOnes = state.manipulativeState.ones ?? prob.ones;
    if (curOnes >= 10) {
      state.manipulativeState.tens = curTens + 1;
      state.manipulativeState.ones = curOnes - 10;
      state.neemoMood = "celebrating";
      render();
    }
  } else if (action === "toggle-slice") {
    const side = target.dataset.side;
    const idx = Number(target.dataset.index);
    const visual =
      state.mode === "lesson"
        ? chapter.lessons[state.lessonIndex % chapter.lessons.length].visual
        : chapter.solveProblems[state.solveIndex % chapter.solveProblems.length].visualPrompt;
    const base = state.manipulativeState[side] || visual[side];
    state.manipulativeState[side] = [idx + 1, base[1]];
    render();
  } else if (action === "builder-slice") {
    const idx = Number(target.dataset.index);
    const current = state.manipulativeState.shadedCount ?? 0;
    state.manipulativeState.shadedCount = current === idx + 1 ? idx : idx + 1;
    render();
  } else if (action === "ask-hint") {
    sendChatToNeemo(getLang() === "ml" ? "സൂചന തരാമോ?" : "Give me a hint");
  } else if (action === "quick-chat") {
    sendChatToNeemo(target.dataset.text);
  } else if (action === "toggle-voice") {
    state.voiceEnabled = !state.voiceEnabled;
    if (!state.voiceEnabled) {
      stopSpeaking();
      state.isSpeaking = false;
    }
    render();
  } else if (action === "poke-neemo") {
    const zone = target.dataset.zone || "head";
    const lang = getLang();
    const lines = POKE_LINES[zone]?.[lang] || POKE_LINES.head.en;
    const reply = lines[Math.floor(Math.random() * lines.length)];
    state.reactionType = zone;
    state.neemoMood = zone === "belly" ? "celebrating" : "curious";
    state.chatMessages.push({ role: "neemo", text: reply });
    if (state.voiceEnabled) playNeemoSfx(zone === "belly" ? "giggle" : "boop");
    render();
    speakIfEnabled(reply);
    setTimeout(() => {
      if (state.reactionType === zone) {
        state.reactionType = "";
        updateNeemoVisualOnly();
      }
    }, 600);
  } else if (action === "talk-neemo") {
    const lang = getLang();
    if (state.isListening && state.activeRecognition) {
      state.activeRecognition.stop();
      state.isListening = false;
      state.activeRecognition = null;
      render();
      return;
    }
    if (!isSpeechInputSupported()) {
      const msg =
        lang === "ml"
          ? "വോയ്സ് ഇൻപുട്ടിന് Chrome അല്ലെങ്കിൽ Android ബ്രൗസർ ഉപയോഗിക്കൂ—അല്ലെങ്കിൽ താഴെ ടൈപ്പ് ചെയ്യാം!"
          : "Voice mic works best in Chrome, Edge, or Android! You can also type your question below.";
      state.chatMessages.push({ role: "neemo", text: msg });
      render();
      speakIfEnabled(msg);
      return;
    }
    stopSpeaking();
    state.isSpeaking = false;
    state.isListening = true;
    state.neemoMood = "curious";
    if (state.voiceEnabled) playNeemoSfx("mic");
    render();
    state.activeRecognition = listenToStudent(lang, {
      onResult: (transcript) => {
        state.isListening = false;
        state.activeRecognition = null;
        sendChatToNeemo(transcript);
      },
      onError: () => {
        state.isListening = false;
        state.activeRecognition = null;
        const msg =
          lang === "ml"
            ? "ശബ്ദം വ്യക്തമായി കേട്ടില്ല—ഒരിക്കൽ കൂടി മൈക്കിൽ തൊട്ട് പറയൂ!"
            : "I didn't catch that clearly—tap the mic and try once more!";
        state.chatMessages.push({ role: "neemo", text: msg });
        render();
      },
      onEnd: () => {
        if (state.isListening) {
          state.isListening = false;
          state.activeRecognition = null;
          render();
        }
      },
    });
  } else if (action === "pick-mistake-step") {
    state.mistakeStepPicked = Number(target.dataset.stepId);
    state.mistakeWhyPicked = null;
    state.mistakeCompleted = false;
    render();
  } else if (action === "pick-mistake-why") {
    const hunt = chapter.mistakeHunts[state.mistakeIndex % chapter.mistakeHunts.length];
    const optId = target.dataset.whyId;
    state.mistakeWhyPicked = optId;
    const chosen = hunt.whyOptions.find((o) => o.id === optId);
    state.lastAttempt = {
      mode: "mistake_hunt",
      input: optId,
      ok: Boolean(chosen?.correct),
      misconceptionHit: !chosen?.correct,
      detail: hunt.id,
    };
    if (chosen?.correct && !state.mistakeCompleted) {
      state.mistakeCompleted = true;
      state.neemoMood = "celebrating";
      if (state.voiceEnabled) playNeemoSfx("win");
      recordLearningEvent(profile, {
        chapterId: chapter.id,
        type: "mistake_hunt",
        success: true,
        detail: hunt.topic,
      });
      saveStore(state.store);
      emitPilotTelemetry(profile, { lang: getLang(), chapterId: chapter.id, eventType: "mistake_hunt", success: true, detail: hunt.id });
      render();
      speakIfEnabled(hunt.neemoReaction[getLang()]);
    } else {
      state.neemoMood = "thinking";
      render();
    }
  } else if (action === "answer-quiz") {
    const q = chapter.quiz[state.quizIndex % chapter.quiz.length];
    const picked = target.dataset.option;
    state.quizAnswered = picked;
    const ok = picked === q.answer;
    if (ok) {
      state.quizScore += 1;
      state.neemoMood = "celebrating";
    } else {
      state.neemoMood = "thinking";
    }
    recordLearningEvent(profile, {
      chapterId: chapter.id,
      type: "quiz",
      success: ok,
      detail: q.id,
    });
    saveStore(state.store);
    emitPilotTelemetry(profile, { lang: getLang(), chapterId: chapter.id, eventType: "quiz", success: ok, detail: q.id });
    render();
  } else if (action === "next-quiz") {
    if (state.quizIndex + 1 >= chapter.quiz.length) {
      state.quizFinished = true;
    } else {
      state.quizIndex += 1;
      state.quizAnswered = null;
    }
    render();
  } else if (action === "restart-quiz") {
    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizAnswered = null;
    state.quizFinished = false;
    render();
  } else if (action === "reset-profile") {
    profile.smallWins = 0;
    profile.mistakesCaught = 0;
    profile.solvedTogether = 0;
    profile.gamesWon = 0;
    profile.equippedAccessory = "none";
    profile.lastChapterId = null;
    profile.confidenceRatings = [];
    profile.recentEvents = [];
    Object.keys(profile.chapters).forEach((k) => {
      profile.chapters[k] = { mastery: 0, attempts: 0, correct: 0, mistakesFixed: 0, gapFlag: false, quizBest: 0 };
    });
    saveStore(state.store);
    render();
  }
});

document.addEventListener("submit", (e) => {
  unlockNeemoAudio();
  if (e.target.id === "loginForm") {
    e.preventDefault();
    const nickname = document.getElementById("nicknameInput").value;
    const grade = document.getElementById("gradeSelect").value;
    if (!nickname.trim()) return;
    const newProfile = createStudentProfile({
      nickname,
      grade,
      avatar: state.selectedAvatar,
    });
    state.store.profiles[newProfile.id] = newProfile;
    state.store.activeProfileId = newProfile.id;
    saveStore(state.store);
    state.view = "chapters";
    seedChatWelcome();
    render();
  } else if (e.target.id === "solveForm") {
    e.preventDefault();
    const inputEl = document.getElementById("solveInput");
    const chapter = getChapterById(state.activeChapterId);
    const prob = chapter.solveProblems[state.solveIndex % chapter.solveProblems.length];
    const result = evaluateSolveAttempt(prob, inputEl.value, getLang());
    state.solveFeedback = result;
    state.neemoMood = result.mood;

    if (!result.empty) {
      const lang = getLang();
      state.lastAttempt = {
        mode: "solve",
        input: inputEl.value.trim(),
        ok: result.ok,
        misconceptionHit: Boolean(result.misconceptionHit),
        detail: prob.id,
      };
      if (state.voiceEnabled) playNeemoSfx(result.ok ? "win" : "nudge");
      const profile = getActiveProfile();
      recordLearningEvent(profile, {
        chapterId: chapter.id,
        type: "solve",
        success: result.ok,
        detail: prob.topic,
      });
      saveStore(state.store);
      emitPilotTelemetry(profile, { lang, chapterId: chapter.id, eventType: "solve", success: result.ok, detail: prob.id });

      if (result.ok) {
        state.consecutiveSolveMisses = 0;
      } else {
        state.consecutiveSolveMisses += 1;
        if (state.consecutiveSolveMisses >= 2 && state.consecutiveSolveMisses % 2 === 0) {
          const hintVisual =
            chapter.id === "fractions" || chapter.id === "multiplication" || chapter.id === "place_value"
              ? chapter.id === "place_value"
                ? "place-value"
                : chapter.id
              : null;
          state.chatMessages.push({
            role: "neemo",
            text:
              lang === "ml"
                ? `${profile?.nickname || "കൂട്ടുകാരാ"}, "${prob.topic}" ചോദ്യത്തിൽ രണ്ട് തവണ ചെറിയൊരു കുഴപ്പം പറ്റി—സാരമില്ല! താഴെയുള്ള 'സൂചന' ബട്ടണിൽ തൊടൂ അല്ലെങ്കിൽ നീ ചെയ്ത വഴി (${inputEl.value.trim()}) എന്നോട് പറയൂ.`
                : `Hey ${profile?.nickname || "friend"}, I noticed two tricky tries on "${prob.topic}"—no worries! Tap a hint chip below or tell me in your own words how you got "${inputEl.value.trim()}".`,
            visualHintType: hintVisual,
          });
        }
      }
    }
    render();
    speakIfEnabled(result.message);
  } else if (e.target.id === "chatForm") {
    e.preventDefault();
    const chatInput = document.getElementById("chatInput");
    const text = chatInput.value.trim();
    if (!text) return;
    chatInput.value = "";
    sendChatToNeemo(text);
  } else if (e.target.id === "parentPinForm") {
    e.preventDefault();
    const pin = document.getElementById("parentPinInput").value.trim();
    if (pin === state.store.parentPin) {
      state.parentUnlocked = true;
      state.parentPinError = false;
      fetch("/api/telemetry")
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data?.ok) {
            state.pilotTelemetry = data;
            if (state.view === "parent") render();
          }
        })
        .catch(() => {});
    } else {
      state.parentPinError = true;
    }
    render();
  }
});

document.addEventListener("change", (e) => {
  unlockNeemoAudio();
  if (e.target.id === "voicePresetSelect") {
    state.voicePreset = e.target.value || "buddy";
    const sample =
      getLang() === "ml"
        ? "ഹലോ! എന്റെ പുതിയ ശബ്ദം ഇഷ്ടമായോ?"
        : "Hi! How does my new buddy voice sound?";
    if (state.voiceEnabled) playNeemoSfx("boop");
    speakIfEnabled(sample);
  } else if (e.target.id === "browserVoiceSelect") {
    state.selectedVoiceURI = e.target.value || "";
    if (!state.store.voiceByLang) state.store.voiceByLang = { en: "", ml: "" };
    const voiceLang = getRemoteVoiceLang(state.selectedVoiceURI);
    state.store.voiceByLang[voiceLang || getLang()] = state.selectedVoiceURI;
    saveStore(state.store);
    const sample =
      getLang() === "ml"
        ? "ഹലോ! ഞാൻ നീമോയാണ്, നമുക്ക് കണക്ക് കളിക്കാം!"
        : "Hi! I'm NEEMO, let's solve a fun maths puzzle together!";
    if (state.voiceEnabled) playNeemoSfx("boop");
    speakIfEnabled(sample);
  } else if (e.target.id === "autoMatchVoiceToggle") {
    state.store.autoMatchVoiceLang = Boolean(e.target.checked);
    const lang = getLang();
    if (!state.store.voiceByLang) state.store.voiceByLang = { en: "", ml: "" };
    if (state.store.autoMatchVoiceLang) {
      state.selectedVoiceURI = resolveAutoVoiceForLang({
        nextLang: lang,
        currentVoiceURI: state.selectedVoiceURI,
        voiceByLang: state.store.voiceByLang,
        voicePreset: state.voicePreset,
      });
      state.store.voiceByLang[lang] = state.selectedVoiceURI || "";
    }
    saveStore(state.store);
    render();
  }
});

function refreshBrowserVoices() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const nextVoices = getAvailableVoices(getLang());
  const prevCount = state.availableVoices.length;
  state.availableVoices = nextVoices;

  const activeId = document.activeElement?.id;
  if (activeId === "browserVoiceSelect" || activeId === "voicePresetSelect") return;

  const selectEl = document.getElementById("browserVoiceSelect");
  if (selectEl && nextVoices.length !== prevCount) {
    selectEl.innerHTML = renderVoiceSelectOptions({
      lang: getLang(),
      availableVoices: nextVoices,
      selectedVoiceURI: state.selectedVoiceURI,
    });
  }
}

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  refreshBrowserVoices();
  window.speechSynthesis.addEventListener?.("voiceschanged", refreshBrowserVoices);
  setTimeout(refreshBrowserVoices, 500);
  setTimeout(refreshBrowserVoices, 1800);
}

// Check /api/health if deployed on Vercel (or local server supporting /api/health)
fetch("/api/health")
  .then((r) => (r.ok ? r.json() : null))
  .then((data) => {
    if (data?.ttsProviders) {
      setConfiguredTtsProviders(data.ttsProviders);
      const selectEl = document.getElementById("browserVoiceSelect");
      if (selectEl && document.activeElement?.id !== "browserVoiceSelect") {
        selectEl.innerHTML = renderVoiceSelectOptions({
          lang: getLang(),
          availableVoices: state.availableVoices,
          selectedVoiceURI: state.selectedVoiceURI,
        });
      }
    }
    if (data?.aiMode) {
      state.aiEngineMode = data.aiMode;
      const aiEl = document.getElementById("aiModeLabel");
      if (aiEl) aiEl.textContent = `${t(getLang(), "aiModeLabel")}: ${state.aiEngineMode}`;
    }
  })
  .catch(() => {});

render();
