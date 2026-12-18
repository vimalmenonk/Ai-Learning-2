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

export const GEMINI_AI_VOICES = [
  { id: "gemini:Puck", voiceName: "Puck", labelEn: "Puck (Playful Buddy • EN & ML)", labelMl: "പക്ക് (കളിക്കൂട്ടുകാരൻ • EN & ML)" },
  { id: "gemini:Leda", voiceName: "Leda", labelEn: "Leda (Youthful & Warm • EN & ML)", labelMl: "ലീഡ (സൗമ്യമായ ശബ്ദം • EN & ML)" },
  { id: "gemini:Aoede", voiceName: "Aoede", labelEn: "Aoede (Cheerful Storyteller • EN & ML)", labelMl: "അയോഡെ (കഥാകാരി • EN & ML)" },
  { id: "gemini:Kore", voiceName: "Kore", labelEn: "Kore (Bright Helper • EN & ML)", labelMl: "കോറെ (സഹായി • EN & ML)" },
];

let activeAudio = null;
let activeAudioUrl = null;
let activeLipSyncRaf = null;
let activeSpeechToken = 0;
const TTS_BLOB_CACHE = new Map();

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
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.src = "";
    } catch {
      // ignore
    }
    activeAudio = null;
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

  if (preferredVoiceURI && !preferredVoiceURI.startsWith("gemini:")) {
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

async function speakViaGeminiTts(cleanText, lang, voiceName, token, { onStart, onEnd, onAmplitude, onTtsError } = {}) {
  try {
    const cacheKey = `${lang}:${voiceName}:${cleanText}`;
    let blob = TTS_BLOB_CACHE.get(cacheKey);

    if (!blob) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 14000);
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({ text: cleanText, lang, voiceName }),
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
    const audio = new Audio(url);
    activeAudio = audio;
    activeAudioUrl = url;

    // Optional real-time waveform mouth sync using Web Audio AnalyserNode
    let sourceNode = null;
    let analyser = null;
    const ctx = getAudioContext();
    if (ctx && typeof ctx.createMediaElementSource === "function") {
      try {
        sourceNode = ctx.createMediaElementSource(audio);
        analyser = ctx.createAnalyser();
        analyser.fftSize = 64;
        sourceNode.connect(analyser);
        analyser.connect(ctx.destination);
      } catch {
        analyser = null;
      }
    }

    return await new Promise((resolve) => {
      const cleanup = (ok) => {
        if (activeLipSyncRaf) {
          cancelAnimationFrame(activeLipSyncRaf);
          activeLipSyncRaf = null;
        }
        onAmplitude?.(0);
        if (sourceNode) {
          try { sourceNode.disconnect(); } catch {}
        }
        if (activeAudio === audio) activeAudio = null;
        if (activeAudioUrl === url) {
          URL.revokeObjectURL(url);
          activeAudioUrl = null;
        }
        onEnd?.();
        resolve(ok);
      };

      const startAnalyserLoop = () => {
        if (!analyser || !onAmplitude) return;
        const bins = new Uint8Array(analyser.frequencyBinCount);
        const tick = () => {
          if (token !== activeSpeechToken || activeAudio !== audio) return;
          analyser.getByteFrequencyData(bins);
          let sum = 0;
          for (let i = 0; i < bins.length; i++) sum += bins[i];
          const avg = sum / (bins.length * 255);
          onAmplitude(Math.min(1, avg * 2.8));
          activeLipSyncRaf = requestAnimationFrame(tick);
        };
        activeLipSyncRaf = requestAnimationFrame(tick);
      };

      audio.onplay = () => {
        if (token === activeSpeechToken) {
          onStart?.();
          startAnalyserLoop();
        }
      };
      audio.onended = () => cleanup(true);
      audio.onerror = () => cleanup(false);

      onStart?.();
      audio.play().catch(() => cleanup(false));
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

  // Use Gemini TTS when user picks a Gemini AI voice OR when Malayalam is active in Auto mode
  const isGeminiChoice = voiceURI.startsWith("gemini:");
  const shouldTryGeminiTts = isGeminiChoice || (!voiceURI && lang === "ml");
  if (shouldTryGeminiTts) {
    const chosenVoiceName = isGeminiChoice
      ? voiceURI.slice("gemini:".length)
      : preset === "gentle"
      ? "Leda"
      : "Puck";
    const ok = await speakViaGeminiTts(cleanText, lang, chosenVoiceName, token, { onStart, onEnd, onAmplitude, onTtsError });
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
