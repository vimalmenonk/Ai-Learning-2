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

export function isSpeechOutputSupported() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function isSpeechInputSupported() {
  if (typeof window === "undefined") return false;
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function stopSpeaking() {
  if (isSpeechOutputSupported()) {
    window.speechSynthesis.cancel();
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
  if (!isSpeechOutputSupported()) return [];
  const voices = window.speechSynthesis.getVoices() || [];
  return [...voices]
    .filter((v) => {
      const vl = (v.lang || "").toLowerCase();
      return lang === "ml" ? vl.startsWith("ml") || vl.startsWith("en") : vl.startsWith("en") || vl.startsWith("ml");
    })
    .sort((a, b) => scoreVoiceForKids(b, lang) - scoreVoiceForKids(a, lang));
}

function pickBestVoice(lang, preferredVoiceURI = "") {
  if (!isSpeechOutputSupported()) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (!voices.length) return null;

  if (preferredVoiceURI) {
    const exact = voices.find((v) => v.voiceURI === preferredVoiceURI);
    if (exact) return exact;
  }

  const sorted = [...voices].sort((a, b) => scoreVoiceForKids(b, lang) - scoreVoiceForKids(a, lang));
  return sorted[0] || voices[0];
}

/**
 * Speaks text using Web Speech Synthesis tuned with kid-friendly presets
 * and invokes callbacks for lip-sync animation.
 */
export function speakNeemoText(text, lang = "en", { preset = "buddy", voiceURI = "", onStart, onEnd } = {}) {
  if (!isSpeechOutputSupported() || !text) {
    onEnd?.();
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const cleanText = String(text)
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "")
      .replace(/\s+/g, " ")
      .trim();

    if (!cleanText) {
      onEnd?.();
      return false;
    }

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
      onStart?.();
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
