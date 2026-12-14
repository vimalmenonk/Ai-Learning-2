/**
 * Voice Input (SpeechRecognition) & Voice Output (SpeechSynthesis) Engine
 * Drives NEEMO's Talking-Tom-style spoken replies and real-time mouth lip-sync.
 */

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

function pickBestVoice(lang) {
  if (!isSpeechOutputSupported()) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (!voices.length) return null;

  if (lang === "ml") {
    return (
      voices.find((v) => v.lang.toLowerCase().startsWith("ml")) ||
      voices.find((v) => v.lang.toLowerCase().includes("in")) ||
      voices[0]
    );
  }

  return (
    voices.find((v) => v.lang.toLowerCase() === "en-in") ||
    voices.find((v) => v.lang.toLowerCase().startsWith("en-")) ||
    voices[0]
  );
}

/**
 * Speaks text using Web Speech Synthesis and invokes callbacks for lip-sync animation.
 */
export function speakNeemoText(text, lang = "en", { onStart, onEnd } = {}) {
  if (!isSpeechOutputSupported() || !text) {
    onEnd?.();
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    // Strip emojis so TTS doesn't read emoji names awkwardly
    const cleanText = String(text)
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "")
      .replace(/\s+/g, " ")
      .trim();

    if (!cleanText) {
      onEnd?.();
      return false;
    }

    const utterance = new SpeechSynthesisUtterance(cleanText);
    const voice = pickBestVoice(lang);
    if (voice) utterance.voice = voice;
    utterance.lang = lang === "ml" ? "ml-IN" : "en-IN";
    utterance.pitch = 1.18; // Friendly companion tone
    utterance.rate = 0.98;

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

    // Safety fallback if browser speech events stall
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
