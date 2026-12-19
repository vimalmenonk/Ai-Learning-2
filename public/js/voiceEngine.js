/**
 * Voice Input (SpeechRecognition), Kid-Friendly Voice Output (SpeechSynthesis),
 * and Playful Web Audio Sound Effects for Talking NEEMO.
 */

let audioCtx = null;

function getAudioContext() {
  if (typeof window === "undefined") return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Plays cute zero-dependency cartoon/buddy sound effects via Web Audio API.
 */
export function playNeemoSfx(type = "boop") {
  const ctx = getAudioContext();
  if (!ctx) return;

  const playTone = (freq, startOffset, duration, wave = "sine", gainPeak = 0.14, endFreq = null) => {
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  };

  if (type === "boop") {
    playTone(520, 0, 0.12, "sine", 0.15, 840);
  } else if (type === "giggle") {
    playTone(580, 0, 0.08, "triangle", 0.14, 760);
    playTone(660, 0.09, 0.08, "triangle", 0.14, 880);
    playTone(760, 0.18, 0.1, "triangle", 0.14, 980);
  } else if (type === "win") {
    playTone(523.25, 0, 0.11, "triangle", 0.14); // C5
    playTone(659.25, 0.09, 0.11, "triangle", 0.14); // E5
    playTone(783.99, 0.18, 0.14, "triangle", 0.15); // G5
    playTone(1046.5, 0.28, 0.22, "sine", 0.15); // C6
  } else if (type === "mic") {
    playTone(440, 0, 0.09, "sine", 0.11, 660);
  } else if (type === "nudge") {
    playTone(390, 0, 0.14, "sine", 0.1, 330);
  }
}

export const VOICE_PRESETS = {
  buddy: { labelEn: "Cute Buddy", labelMl: "ക്യൂട്ട് ബഡി", pitch: 1.45, rate: 1.04 },
  squeaky: { labelEn: "Playful Toy", labelMl: "കളിക്കൂട്ടുകാരൻ", pitch: 1.72, rate: 1.08 },
  gentle: { labelEn: "Gentle Friend", labelMl: "ശാന്തമായ ശബ്ദം", pitch: 1.18, rate: 0.96 },
};

export const SARVAM_AI_VOICES = [
  { id: "sarvam:rehan", speaker: "rehan", labelEn: "Rehan (Youthful Buddy • EN & ML)", labelMl: "റെഹാൻ (യുവ കൂട്ടുകാരൻ • EN & ML)" },
  { id: "sarvam:sunny", speaker: "sunny", labelEn: "Sunny (Cheerful & Upbeat • EN & ML)", labelMl: "സണ്ണി (ഉന്മേഷമുള്ള ശബ്ദം • EN & ML)" },
  { id: "sarvam:priya", speaker: "priya", labelEn: "Priya (Lively Companion • EN & ML)", labelMl: "പ്രിയ (ചുറുചുറുക്കുള്ള ശബ്ദം • EN & ML)" },
  { id: "sarvam:pooja", speaker: "pooja", labelEn: "Pooja (Encouraging Guide • EN & ML)", labelMl: "പൂജ (പ്രോത്സാഹിപ്പിക്കുന്ന ശബ്ദം • EN & ML)" },
  { id: "sarvam:anand", speaker: "anand", labelEn: "Anand (Warm & Reassuring • EN & ML)", labelMl: "ആനന്ദ് (സൗമ്യമായ ശബ്ദം • EN & ML)" },
  { id: "sarvam:shubh", speaker: "shubh", labelEn: "Shubh (Friendly Default • EN & ML)", labelMl: "ശുഭ് (സൗഹൃദ ശബ്ദം • EN & ML)" },
  { id: "sarvam:ritu", speaker: "ritu", labelEn: "Ritu (Soft & Clear • EN & ML)", labelMl: "റിതു (മൃദുവായ ശബ്ദം • EN & ML)" },
  { id: "sarvam:aditya", speaker: "aditya", labelEn: "Aditya (Storyteller • EN & ML)", labelMl: "ആദിത്യ (കഥാകാരൻ • EN & ML)" },
];

export const ELEVENLABS_AI_VOICES = [
  // Malayalam native Kerala voices (eleven_v3)
  { id: "elevenlabs:TyWXr0PTH6rgkJ5wKSZe", voiceId: "TyWXr0PTH6rgkJ5wKSZe", lang: "ml", labelEn: "Abhilash S (Malayalam Fun Buddy)", labelMl: "അഭിലാഷ് എസ് (ഉന്മേഷ കൂട്ടുകാരൻ)" },
  { id: "elevenlabs:OVkoEbwxsYHiSRMFV9t3", voiceId: "OVkoEbwxsYHiSRMFV9t3", lang: "ml", labelEn: "Samitha (Warm Malayalam Narrator)", labelMl: "സമിത (സൗമ്യ മലയാളം ശബ്ദം)" },
  { id: "elevenlabs:AA6iXlJYcLQWoTQnJw8E", voiceId: "AA6iXlJYcLQWoTQnJw8E", lang: "ml", labelEn: "Sunaina (Clear Malayalam Teacher)", labelMl: "സുനൈന (വ്യക്തമായ അധ്യാപക ശബ്ദം)" },
  { id: "elevenlabs:ZTDuIGAhReJIe855XAFy", voiceId: "ZTDuIGAhReJIe855XAFy", lang: "ml", labelEn: "Rithik Vinayak (Calm Kochi Buddy)", labelMl: "ഋതിക് വിനായക് (ശാന്ത കൊച്ചി കൂട്ടുകാരൻ)" },
  { id: "elevenlabs:X4vyuTrbgOdUvArVLv7j", voiceId: "X4vyuTrbgOdUvArVLv7j", lang: "ml", labelEn: "Vijayesh (Pleasant Malayalam Friend)", labelMl: "വിജയേഷ് (സൗഹൃദ മലയാളം ശബ്ദം)" },
  { id: "elevenlabs:35QmLJZvJoB7KjdhKh1G", voiceId: "35QmLJZvJoB7KjdhKh1G", lang: "ml", labelEn: "Jerin (Natural Kerala Buddy)", labelMl: "ജെറിൻ (സ്വാഭാവിക കേരള കൂട്ടുകാരൻ)" },
  { id: "elevenlabs:BqSW2na7a5TzACixek4Z", voiceId: "BqSW2na7a5TzACixek4Z", lang: "ml", labelEn: "Prince (Malayalam Storyteller)", labelMl: "പ്രിൻസ് (കഥപറച്ചിൽ ശബ്ദം)" },
  // English / Indian voices
  { id: "elevenlabs:dAuRQBHDxe62y6tH8IBb", voiceId: "dAuRQBHDxe62y6tH8IBb", lang: "en", labelEn: "Rutik (Indian Energetic Buddy)", labelMl: "റുതിക് (ഇന്ത്യൻ ഉന്മേഷ കൂട്ടുകാരൻ)" },
  { id: "elevenlabs:f0JpDwzbGK384Dd1WH2s", voiceId: "f0JpDwzbGK384Dd1WH2s", lang: "en", labelEn: "Diana (Indian Friendly Helper)", labelMl: "ഡയാന (സൗഹൃദ സഹായി)" },
  { id: "elevenlabs:9w21nMuk8CWXIME31V1S", voiceId: "9w21nMuk8CWXIME31V1S", lang: "en", labelEn: "Simran (Young, Friendly & Calm)", labelMl: "സിമ്രാൻ (ശാന്തമായ യുവ ശബ്ദം)" },
  { id: "elevenlabs:H9oourY5nVeVuzarh4D5", voiceId: "H9oourY5nVeVuzarh4D5", lang: "en", labelEn: "Neeraj (Warm Conversational)", labelMl: "നീരജ് (സൗമ്യ സംഭാഷണ ശബ്ദം)" },
  { id: "elevenlabs:QZRlT5NqTgs34Uz6r1me", voiceId: "QZRlT5NqTgs34Uz6r1me", lang: "en", labelEn: "Elio (Youthful & Warm Guide)", labelMl: "ഏലിയോ (സൗമ്യ വഴികാട്ടി)" },
  { id: "elevenlabs:6fZce9LFNG3iEITDfqZZ", voiceId: "6fZce9LFNG3iEITDfqZZ", lang: "en", labelEn: "Charlotte (Sweet & Clear)", labelMl: "ഷാർലറ്റ് (വ്യക്തമായ ശബ്ദം)" },
];

export const GEMINI_AI_VOICES = [
  { id: "gemini:Puck", voiceName: "Puck", labelEn: "Puck (Playful Buddy • EN & ML)", labelMl: "പക്ക് (കളിക്കൂട്ടുകാരൻ • EN & ML)" },
  { id: "gemini:Leda", voiceName: "Leda", labelEn: "Leda (Youthful & Warm • EN & ML)", labelMl: "ലീഡ (സൗമ്യമായ ശബ്ദം • EN & ML)" },
  { id: "gemini:Aoede", voiceName: "Aoede", labelEn: "Aoede (Cheerful Storyteller • EN & ML)", labelMl: "അയോഡെ (കഥാകാരി • EN & ML)" },
  { id: "gemini:Kore", voiceName: "Kore", labelEn: "Kore (Bright Helper • EN & ML)", labelMl: "കോറെ (സഹായി • EN & ML)" },
];

let configuredTtsProviders = { sarvam: false, elevenlabs: false, gemini: false };

export function setConfiguredTtsProviders(providers) {
  if (providers && typeof providers === "object") {
    configuredTtsProviders = {
      sarvam: Boolean(providers.sarvam),
      elevenlabs: Boolean(providers.elevenlabs),
      gemini: Boolean(providers.gemini),
    };
  }
}

export function getConfiguredTtsProviders() {
  return { ...configuredTtsProviders };
}

export function isRemoteAiVoiceURI(voiceURI = "") {
  return (
    typeof voiceURI === "string" &&
    (voiceURI.startsWith("sarvam:") || voiceURI.startsWith("elevenlabs:") || voiceURI.startsWith("gemini:"))
  );
}

export function getRemoteVoiceLang(voiceURI = "") {
  if (!voiceURI) return null;
  const match = ELEVENLABS_AI_VOICES.find((v) => v.id === voiceURI);
  return match ? match.lang : null;
}

export function getDefaultVoiceForLang(lang = "en", preset = "buddy") {
  if (lang === "ml") {
    return preset === "gentle" ? "elevenlabs:OVkoEbwxsYHiSRMFV9t3" : "elevenlabs:TyWXr0PTH6rgkJ5wKSZe";
  }
  return preset === "gentle" ? "elevenlabs:f0JpDwzbGK384Dd1WH2s" : "elevenlabs:dAuRQBHDxe62y6tH8IBb";
}

export function resolveAutoVoiceForLang({
  nextLang = "en",
  currentVoiceURI = "",
  voiceByLang = {},
  voicePreset = "buddy",
} = {}) {
  const targetLang = nextLang === "ml" ? "ml" : "en";
  const saved = voiceByLang?.[targetLang];
  if (saved) {
    const savedLang = getRemoteVoiceLang(saved);
    if (!savedLang || savedLang === targetLang) return saved;
  }
  if (!currentVoiceURI) return "";
  const currentLang = getRemoteVoiceLang(currentVoiceURI);
  if (!currentLang) {
    // Non-language-locked remote voice (e.g., Sarvam) stays compatible; reset non-remote voices to auto
    return isRemoteAiVoiceURI(currentVoiceURI) ? currentVoiceURI : "";
  }
  if (currentLang === targetLang) return currentVoiceURI;
  return getDefaultVoiceForLang(targetLang, voicePreset);
}

const SILENT_WAV_DATA_URI =
  "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";

let sharedAudio = null;
let sharedAudioUnlocked = false;
let sharedSourceNode = null;
let sharedAnalyserNode = null;
let activeAudio = null;
let activeAudioUrl = null;
let activeLipSyncRaf = null;
let activeSpeechToken = 0;
let activeCleanup = null;
const TTS_BLOB_CACHE = new Map();

function ensureSharedAudio() {
  if (typeof Audio === "undefined") return null;
  if (!sharedAudio) {
    sharedAudio = new Audio();
    sharedAudio.preload = "auto";
  }
  return sharedAudio;
}

/**
 * Unlocks AudioContext and blesses a single persistent HTMLAudioElement synchronously
 * inside a user gesture so async AI + TTS responses can play minutes or seconds later
 * without hitting browser autoplay blocks.
 */
export function unlockNeemoAudio() {
  if (typeof window === "undefined") return;
  const ctx = getAudioContext();
  if (ctx && ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
  const audio = ensureSharedAudio();
  if (audio && !sharedAudioUnlocked && !activeAudio && audio.paused) {
    try {
      audio.src = SILENT_WAV_DATA_URI;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            sharedAudioUnlocked = true;
          })
          .catch(() => {});
      } else {
        sharedAudioUnlocked = true;
      }
    } catch {
      // Ignore if Audio constructor blocked
    }
  }
}

export function isSpeechOutputSupported() {
  return typeof window !== "undefined" && ("speechSynthesis" in window || typeof Audio !== "undefined");
}

export function isSpeechInputSupported() {
  if (typeof window === "undefined") return false;
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function stopSpeaking() {
  activeSpeechToken += 1;
  if (activeLipSyncRaf) {
    cancelAnimationFrame(activeLipSyncRaf);
    activeLipSyncRaf = null;
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  const pendingCleanup = activeCleanup;
  activeCleanup = null;
  if (activeAudio) {
    try {
      activeAudio.onplay = null;
      activeAudio.onended = null;
      activeAudio.onerror = null;
      activeAudio.pause();
    } catch {
      // ignore
    }
    activeAudio = null;
  }
  if (pendingCleanup) {
    try {
      pendingCleanup(false, { skipResolveEndReset: false });
    } catch {
      // ignore
    }
  }
  if (activeAudioUrl) {
    try {
      URL.revokeObjectURL(activeAudioUrl);
    } catch {
      // ignore
    }
    activeAudioUrl = null;
  }
}

function scoreVoiceForKids(v, lang) {
  const name = (v.name || "").toLowerCase();
  const vLang = (v.lang || "").toLowerCase();
  let score = 0;

  if (lang === "ml") {
    if (vLang.startsWith("ml")) score += 100;
    else if (vLang.includes("in")) score += 30;
  } else {
    if (vLang === "en-in") score += 45;
    else if (vLang.startsWith("en-")) score += 35;
  }

  // Prefer natural, friendly, child/female voices over deep/formal desktop voices
  if (/(ana|maisie|neerja|jenny|aria|swara|sobhana|natural|online|google|heera|samantha|zira)/.test(name)) score += 35;
  if (/(ana|maisie)/.test(name)) score += 20; // Child/youth voices
  if (/(david|mark|ravi|george|daniel)/.test(name)) score -= 25;

  return score;
}

export function getAvailableVoices(lang = "en") {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
  const voices = window.speechSynthesis.getVoices() || [];
  return [...voices]
    .filter((v) => {
      const vl = (v.lang || "").toLowerCase();
      // When Malayalam is active, show only genuine Malayalam device voices (not English-only ones)
      return lang === "ml" ? vl.startsWith("ml") : vl.startsWith("en");
    })
    .sort((a, b) => scoreVoiceForKids(b, lang) - scoreVoiceForKids(a, lang));
}

function pickBestVoice(lang, preferredVoiceURI = "") {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (!voices.length) return null;

  if (preferredVoiceURI && !isRemoteAiVoiceURI(preferredVoiceURI)) {
    const exact = voices.find((v) => v.voiceURI === preferredVoiceURI);
    if (exact) return exact;
  }

  const langMatches = voices.filter((v) => {
    const vl = (v.lang || "").toLowerCase();
    return lang === "ml" ? vl.startsWith("ml") : vl.startsWith("en");
  });
  const pool = langMatches.length ? langMatches : voices;
  const sorted = [...pool].sort((a, b) => scoreVoiceForKids(b, lang) - scoreVoiceForKids(a, lang));
  return sorted[0] || voices[0];
}

async function speakViaRemoteTts(cleanText, lang, voiceId, pace, token, { onStart, onEnd, onAmplitude, onTtsError } = {}) {
  try {
    const cacheKey = `${lang}:${voiceId || "auto"}:${pace}:${cleanText}`;
    let blob = TTS_BLOB_CACHE.get(cacheKey);

    if (!blob) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 22000);
      const voiceName = voiceId.startsWith("gemini:") ? voiceId.slice("gemini:".length) : undefined;
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          text: cleanText,
          lang,
          voiceId: voiceId || undefined,
          voiceName,
          provider: voiceId ? undefined : "auto",
          pace,
        }),
      });
      clearTimeout(timer);

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        onTtsError?.(errData?.error || `TTS HTTP ${res.status}`);
        return false;
      }
      if (token !== activeSpeechToken) return false;
      blob = await res.blob();
      if (!blob.size || token !== activeSpeechToken) return false;

      TTS_BLOB_CACHE.set(cacheKey, blob);
      if (TTS_BLOB_CACHE.size > 30) {
        const oldestKey = TTS_BLOB_CACHE.keys().next().value;
        if (oldestKey) TTS_BLOB_CACHE.delete(oldestKey);
      }
    }

    const url = URL.createObjectURL(blob);
    const audio = ensureSharedAudio() || new Audio();
    audio.onplay = null;
    audio.onended = null;
    audio.onerror = null;
    audio.pause();
    audio.src = url;
    audio.currentTime = 0;
    activeAudio = audio;
    activeAudioUrl = url;

    // Optional real-time waveform mouth sync using a single persistent AnalyserNode
    const ctx = getAudioContext();
    if (ctx && ctx.state === "suspended") {
      await ctx.resume().catch(() => {});
    }
    if (token !== activeSpeechToken) {
      if (activeAudioUrl === url) {
        URL.revokeObjectURL(url);
        activeAudioUrl = null;
      }
      if (activeAudio === audio) activeAudio = null;
      return false;
    }

    let analyser = sharedAnalyserNode;
    if (ctx && ctx.state === "running" && audio === sharedAudio) {
      if (!sharedSourceNode && typeof ctx.createMediaElementSource === "function") {
        try {
          sharedSourceNode = ctx.createMediaElementSource(audio);
          sharedAnalyserNode = ctx.createAnalyser();
          sharedAnalyserNode.fftSize = 64;
          sharedSourceNode.connect(sharedAnalyserNode);
          sharedAnalyserNode.connect(ctx.destination);
          analyser = sharedAnalyserNode;
        } catch {
          analyser = null;
        }
      }
    } else {
      analyser = null;
    }

    return await new Promise((resolve) => {
      let settled = false;
      const cleanup = (ok) => {
        if (settled) return;
        settled = true;
        if (activeCleanup === cleanup) activeCleanup = null;
        if (activeLipSyncRaf) {
          cancelAnimationFrame(activeLipSyncRaf);
          activeLipSyncRaf = null;
        }
        onAmplitude?.(0);
        audio.onplay = null;
        audio.onended = null;
        audio.onerror = null;
        if (activeAudio === audio) activeAudio = null;
        if (activeAudioUrl === url) {
          URL.revokeObjectURL(url);
          activeAudioUrl = null;
        }
        onEnd?.();
        resolve(ok);
      };
      activeCleanup = cleanup;

      const startAnalyserLoop = () => {
        if (!onAmplitude) return;
        const bins = analyser ? new Uint8Array(analyser.frequencyBinCount) : null;
        const tick = (now = 0) => {
          if (token !== activeSpeechToken || activeAudio !== audio) return;
          if (bins) {
            analyser.getByteFrequencyData(bins);
            let sum = 0;
            for (let i = 0; i < bins.length; i++) sum += bins[i];
            const avg = sum / (bins.length * 255);
            onAmplitude(Math.min(1, avg * 2.8));
          } else {
            const pulse = 0.35 + 0.35 * Math.abs(Math.sin((now || performance.now()) / 110));
            onAmplitude(pulse);
          }
          activeLipSyncRaf = requestAnimationFrame(tick);
        };
        activeLipSyncRaf = requestAnimationFrame(tick);
      };

      audio.onplay = () => {
        sharedAudioUnlocked = true;
        if (token === activeSpeechToken) {
          onStart?.();
          startAnalyserLoop();
        }
      };
      audio.onended = () => cleanup(true);
      audio.onerror = () => cleanup(false);

      onStart?.();
      audio.play().catch((err) => {
        if (err?.name === "NotAllowedError") {
          onTtsError?.("Browser blocked autoplay — tap Listen once to unlock audio");
        }
        cleanup(false);
      });
    });
  } catch {
    return false;
  }
}

/**
 * Speaks text using Gemini TTS (for Malayalam + AI Buddy Voices) or Browser Speech Synthesis,
 * driving callbacks for real-time NEEMO lip-sync animation.
 */
export async function speakNeemoText(text, lang = "en", { preset = "buddy", voiceURI = "", onStart, onEnd, onAmplitude, onTtsError } = {}) {
  if (!text) {
    onEnd?.();
    return false;
  }

  stopSpeaking();
  const token = activeSpeechToken;

  const cleanText = String(text)
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleanText) {
    onEnd?.();
    return false;
  }

  // Route through ElevenLabs first whenever ELEVENLABS_API_KEY is active (or any remote AI voice is selected),
  // avoiding Gemini/Device default audios unless ElevenLabs is unavailable
  const isRemoteChoice = isRemoteAiVoiceURI(voiceURI);
  const shouldTryRemoteTts =
    isRemoteChoice ||
    !voiceURI;
  if (shouldTryRemoteTts) {
    const defaultElevenId =
      lang === "ml"
        ? preset === "gentle"
          ? "elevenlabs:OVkoEbwxsYHiSRMFV9t3"
          : "elevenlabs:TyWXr0PTH6rgkJ5wKSZe"
        : preset === "gentle"
        ? "elevenlabs:f0JpDwzbGK384Dd1WH2s"
        : "elevenlabs:dAuRQBHDxe62y6tH8IBb";
    const chosenVoiceId = isRemoteChoice
      ? voiceURI
      : configuredTtsProviders.elevenlabs
      ? defaultElevenId
      : "";
    const pace = preset === "gentle" ? 0.94 : preset === "squeaky" ? 1.06 : 1.0;
    const ok = await speakViaRemoteTts(cleanText, lang, chosenVoiceId, pace, token, {
      onStart,
      onEnd,
      onAmplitude,
      onTtsError,
    });
    if (ok || token !== activeSpeechToken) return ok;
  }

  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    onEnd?.();
    return false;
  }

  try {
    const cfg = VOICE_PRESETS[preset] || VOICE_PRESETS.buddy;
    const utterance = new SpeechSynthesisUtterance(cleanText);
    const voice = pickBestVoice(lang, voiceURI);
    if (voice) utterance.voice = voice;
    utterance.lang = lang === "ml" ? "ml-IN" : "en-IN";
    utterance.pitch = cfg.pitch;
    utterance.rate = cfg.rate;

    let safetyTimer = null;
    const finish = () => {
      if (safetyTimer) clearTimeout(safetyTimer);
      onEnd?.();
    };

    utterance.onstart = () => {
      if (token === activeSpeechToken) onStart?.();
    };
    utterance.onend = finish;
    utterance.onerror = finish;

    safetyTimer = setTimeout(finish, Math.min(18000, Math.max(3500, cleanText.length * 95)));

    onStart?.();
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    onEnd?.();
    return false;
  }
}

/**
 * Starts a single-utterance microphone capture using Web SpeechRecognition.
 */
export function listenToStudent(lang = "en", { onResult, onError, onEnd } = {}) {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    onError?.("unsupported");
    onEnd?.();
    return null;
  }

  try {
    const recognition = new Recognition();
    recognition.lang = lang === "ml" ? "ml-IN" : "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event?.results?.[0]?.[0]?.transcript || "";
      if (transcript.trim()) {
        onResult?.(transcript.trim());
      }
    };

    recognition.onerror = (event) => {
      onError?.(event?.error || "mic-error");
    };

    recognition.onend = () => {
      onEnd?.();
    };

    recognition.start();
    return recognition;
  } catch {
    onError?.("mic-start-failed");
    onEnd?.();
    return null;
  }
}
