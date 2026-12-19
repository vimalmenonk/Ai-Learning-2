/**
 * Custom Animated Buddy SVG Mascots (matching all 6 Student Badges: 🌟 🦁 🐘 🚀 🌺 🦜)
 * & Interactive Grade 1–5 Visual Manipulatives.
 */
import {
  ELEVENLABS_AI_VOICES,
  GEMINI_AI_VOICES,
  getConfiguredTtsProviders,
  SARVAM_AI_VOICES,
} from "./voiceEngine.js";

function getMoodFeatures(mood, cx = 70, eyeY = 50, mouthY = 64, isSpeaking = false, darkBg = true) {
  const eyeColor = darkBg ? "#fbbf24" : "#0f2744";
  const eyeHighlight = "#ffffff";
  const mouthColor = darkBg ? "#fbbf24" : "#be123c";

  let eyes = `
    <circle cx="${cx - 12}" cy="${eyeY}" r="5.2" fill="${eyeColor}"/>
    <circle cx="${cx + 12}" cy="${eyeY}" r="5.2" fill="${eyeColor}"/>
    <circle cx="${cx - 10.3}" cy="${eyeY - 1.7}" r="1.7" fill="${eyeHighlight}"/>
    <circle cx="${cx + 13.7}" cy="${eyeY - 1.7}" r="1.7" fill="${eyeHighlight}"/>
  `;
  let mouth = `<path d="M${cx - 9} ${mouthY} Q${cx} ${mouthY + 7} ${cx + 9} ${mouthY}" stroke="${mouthColor}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
  let cheek = `<circle cx="${cx - 21}" cy="${eyeY + 9}" r="3.6" fill="#fb7185" opacity="0.4"/><circle cx="${cx + 21}" cy="${eyeY + 9}" r="3.6" fill="#fb7185" opacity="0.4"/>`;

  if (mood === "thinking") {
    eyes = `
      <ellipse cx="${cx - 12}" cy="${eyeY}" rx="5.2" ry="3.2" fill="${darkBg ? "#60a5fa" : "#1d4ed8"}"/>
      <ellipse cx="${cx + 12}" cy="${eyeY}" rx="5.2" ry="3.2" fill="${darkBg ? "#60a5fa" : "#1d4ed8"}"/>
    `;
    mouth = `<line x1="${cx - 8}" y1="${mouthY + 2}" x2="${cx + 8}" y2="${mouthY + 2}" stroke="${darkBg ? "#93c5fd" : "#334155"}" stroke-width="3" stroke-linecap="round"/>`;
    cheek = "";
  } else if (mood === "oops") {
    eyes = `
      <path d="M${cx - 17} ${eyeY - 4} L${cx - 7} ${eyeY + 3} M${cx - 7} ${eyeY - 4} L${cx - 17} ${eyeY + 3}" stroke="${eyeColor}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="${cx + 12}" cy="${eyeY}" r="5.2" fill="${eyeColor}"/>
      <circle cx="${cx + 13.5}" cy="${eyeY - 1.6}" r="1.6" fill="#fff"/>
    `;
    mouth = `<circle cx="${cx}" cy="${mouthY + 2}" r="4.5" fill="none" stroke="${darkBg ? "#fca5a5" : "#dc2626"}" stroke-width="2.8"/>`;
  } else if (mood === "celebrating") {
    eyes = `
      <path d="M${cx - 18} ${eyeY + 1} Q${cx - 12} ${eyeY - 6} ${cx - 6} ${eyeY + 1}" stroke="${darkBg ? "#34d399" : "#047857"}" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <path d="M${cx + 6} ${eyeY + 1} Q${cx + 12} ${eyeY - 6} ${cx + 18} ${eyeY + 1}" stroke="${darkBg ? "#34d399" : "#047857"}" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    `;
    mouth = `<path d="M${cx - 11} ${mouthY - 1} Q${cx} ${mouthY + 11} ${cx + 11} ${mouthY - 1}" stroke="${mouthColor}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;
  }

  if (isSpeaking) {
    mouth = `<ellipse cx="${cx}" cy="${mouthY + 2}" rx="7.5" ry="5.5" fill="${mouthColor}" class="neemo-mouth-talking" data-mouth-sync="true" style="transform-origin:${cx}px ${mouthY + 2}px"/>`;
  }

  return { eyes, mouth, cheek };
}

function renderAccessoryOverlay(accessory = "none") {
  if (accessory === "cap") {
    return `
      <g class="neemo-accessory">
        <polygon points="70,8 42,21 70,31 98,21" fill="#1e3a8a" stroke="#0f172a" stroke-width="2"/>
        <rect x="54" y="24" width="32" height="7" rx="3" fill="#2563eb"/>
        <line x1="94" y1="21" x2="98" y2="33" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="98" cy="34" r="2.8" fill="#f59e0b"/>
      </g>
    `;
  }
  if (accessory === "glasses") {
    return `
      <g class="neemo-accessory">
        <rect x="46" y="42" width="20" height="14" rx="4" fill="rgba(15,23,42,0.55)" stroke="#fbbf24" stroke-width="2.4"/>
        <rect x="74" y="42" width="20" height="14" rx="4" fill="rgba(15,23,42,0.55)" stroke="#fbbf24" stroke-width="2.4"/>
        <line x1="66" y1="48" x2="74" y2="48" stroke="#fbbf24" stroke-width="2.4"/>
      </g>
    `;
  }
  if (accessory === "crown") {
    return `
      <g class="neemo-accessory">
        <polygon points="48,26 53,10 63,20 70,7 77,20 87,10 92,26" fill="#fbbf24" stroke="#b45309" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="70" cy="18" r="2.5" fill="#ef4444"/>
      </g>
    `;
  }
  if (accessory === "medal") {
    return `
      <g class="neemo-accessory">
        <path d="M58 80 L66 93 L74 93 L82 80" fill="none" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
        <circle cx="70" cy="99" r="8" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
        <text x="70" y="102.5" text-anchor="middle" font-size="9" font-weight="800" fill="#78350f">★</text>
      </g>
    `;
  }
  return "";
}

function wrapHitZone(interactive, zone, innerHtml, extraClass = "") {
  if (!interactive) return `<g class="${extraClass}">${innerHtml}</g>`;
  return `<g class="neemo-hit-zone ${extraClass}" data-action="poke-neemo" data-zone="${zone}">${innerHtml}</g>`;
}

export function renderCharacterSvg({
  avatar = "🌟",
  mood = "curious",
  isSpeaking = false,
  isListening = false,
  accessory = "none",
  size = 148,
  interactive = false,
}) {
  const pulse = isListening
    ? `<circle cx="70" cy="12" r="12" fill="none" stroke="#34d399" stroke-width="2.2" class="neemo-pulse-ring"/>`
    : "";

  let bodySvg = "";

  if (avatar === "🦁") {
    const f = getMoodFeatures(mood, 70, 52, 65, isSpeaking, false);
    const topZone = wrapHitZone(
      interactive,
      "antenna",
      `
        <circle cx="42" cy="30" r="10" fill="#d97706" stroke="#78350f" stroke-width="3"/>
        <circle cx="42" cy="30" r="5" fill="#fde68a"/>
        <circle cx="98" cy="30" r="10" fill="#d97706" stroke="#78350f" stroke-width="3"/>
        <circle cx="98" cy="30" r="5" fill="#fde68a"/>
        ${isListening ? `<circle cx="70" cy="14" r="7" fill="#34d399" class="neemo-pulse-ring"/>` : ""}
      `,
      "neemo-antenna-group"
    );
    const headZone = wrapHitZone(
      interactive,
      "head",
      `
        <!-- Fluffy Lion Mane -->
        <circle cx="70" cy="54" r="36" fill="#b45309" stroke="#78350f" stroke-width="3"/>
        <circle cx="42" cy="40" r="11" fill="#b45309"/>
        <circle cx="98" cy="40" r="11" fill="#b45309"/>
        <circle cx="40" cy="64" r="11" fill="#b45309"/>
        <circle cx="100" cy="64" r="11" fill="#b45309"/>
        <circle cx="70" cy="22" r="11" fill="#b45309"/>
        <!-- Face -->
        <circle cx="70" cy="55" r="27" fill="#fcd34d" stroke="#92400e" stroke-width="2.5"/>
        ${f.cheek}
        <g class="neemo-eyes-blink">${f.eyes}</g>
        <polygon points="65,58 75,58 70,63" fill="#78350f"/>
        ${f.mouth}
      `
    );
    const bellyZone = wrapHitZone(
      interactive,
      "belly",
      `
        <rect x="44" y="83" width="52" height="35" rx="18" fill="#f59e0b" stroke="#78350f" stroke-width="3"/>
        <ellipse cx="70" cy="100" rx="14" ry="12" fill="#fef3c7"/>
        <text x="70" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">M</text>
      `
    );
    bodySvg = `
      <path d="M40 90 Q24 96 28 108" stroke="#d97706" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M100 90 Q116 96 112 108" stroke="#d97706" stroke-width="8" fill="none" stroke-linecap="round"/>
      ${bellyZone}${topZone}${headZone}
    `;
  } else if (avatar === "🐘") {
    const f = getMoodFeatures(mood, 70, 48, 60, isSpeaking, false);
    const topZone = wrapHitZone(
      interactive,
      "antenna",
      `
        <ellipse cx="32" cy="54" rx="17" ry="24" fill="#94a3b8" stroke="#334155" stroke-width="3" class="neemo-ear-flap"/>
        <ellipse cx="33" cy="55" rx="10" ry="16" fill="#fda4af" opacity="0.65"/>
        <ellipse cx="108" cy="54" rx="17" ry="24" fill="#94a3b8" stroke="#334155" stroke-width="3" class="neemo-ear-flap"/>
        <ellipse cx="107" cy="55" rx="10" ry="16" fill="#fda4af" opacity="0.65"/>
        ${isListening ? `<circle cx="70" cy="14" r="7" fill="#34d399" class="neemo-pulse-ring"/>` : ""}
      `,
      "neemo-antenna-group"
    );
    const headZone = wrapHitZone(
      interactive,
      "head",
      `
        <circle cx="70" cy="52" r="30" fill="#cbd5e1" stroke="#334155" stroke-width="3"/>
        ${f.cheek}
        <g class="neemo-eyes-blink">${f.eyes}</g>
        ${isSpeaking ? f.mouth : ""}
        <!-- Cute Elephant Trunk -->
        <path d="M66 56 Q64 76 78 74 Q84 73 82 67" stroke="#94a3b8" stroke-width="10" fill="none" stroke-linecap="round"/>
        <path d="M66 56 Q64 76 78 74 Q84 73 82 67" stroke="#334155" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      `
    );
    const bellyZone = wrapHitZone(
      interactive,
      "belly",
      `
        <rect x="42" y="82" width="56" height="36" rx="18" fill="#94a3b8" stroke="#334155" stroke-width="3"/>
        <circle cx="70" cy="100" r="11" fill="#e2e8f0"/>
        <text x="70" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#1e293b">M</text>
      `
    );
    bodySvg = `
      <path d="M40 90 Q26 96 29 107" stroke="#64748b" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M100 90 Q114 96 111 107" stroke="#64748b" stroke-width="8" fill="none" stroke-linecap="round"/>
      ${topZone}${bellyZone}${headZone}
    `;
  } else if (avatar === "🚀") {
    const f = getMoodFeatures(mood, 70, 53, 66, isSpeaking, true);
    const topZone = wrapHitZone(
      interactive,
      "antenna",
      `
        <path d="M70 10 L50 32 L90 32 Z" fill="#ef4444" stroke="#1e3a8a" stroke-width="3" stroke-linejoin="round"/>
        ${pulse}
      `,
      "neemo-antenna-group"
    );
    const headZone = wrapHitZone(
      interactive,
      "head",
      `
        <rect x="42" y="31" width="56" height="58" rx="22" fill="#f8fafc" stroke="#1e3a8a" stroke-width="3.2"/>
        <circle cx="70" cy="57" r="22" fill="#0f2744" stroke="#3b82f6" stroke-width="3"/>
        ${f.cheek}
        <g class="neemo-eyes-blink">${f.eyes}</g>
        ${f.mouth}
      `
    );
    const bellyZone = wrapHitZone(
      interactive,
      "belly",
      `
        <path d="M42 74 L24 98 L44 94 Z" fill="#ef4444" stroke="#1e3a8a" stroke-width="2.8"/>
        <path d="M98 74 L116 98 L96 94 Z" fill="#ef4444" stroke="#1e3a8a" stroke-width="2.8"/>
        <rect x="52" y="88" width="36" height="14" rx="6" fill="#2563eb" stroke="#1e3a8a" stroke-width="2.5"/>
        <!-- Flame -->
        <path d="M58 102 Q70 126 82 102 Z" fill="#f59e0b" class="neemo-flame"/>
        <path d="M63 102 Q70 118 77 102 Z" fill="#fde047"/>
      `
    );
    bodySvg = `${bellyZone}${topZone}${headZone}`;
  } else if (avatar === "🌺") {
    const f = getMoodFeatures(mood, 70, 50, 62, isSpeaking, false);
    const petals = [0, 72, 144, 216, 288]
      .map((deg) => `<ellipse cx="70" cy="28" rx="16" ry="22" fill="#ec4899" stroke="#9d174d" stroke-width="2.5" transform="rotate(${deg} 70 54)"/>`)
      .join("");
    const topZone = wrapHitZone(
      interactive,
      "antenna",
      `
        ${petals}
        ${isListening ? `<circle cx="70" cy="14" r="7" fill="#34d399" class="neemo-pulse-ring"/>` : ""}
      `,
      "neemo-antenna-group"
    );
    const headZone = wrapHitZone(
      interactive,
      "head",
      `
        <circle cx="70" cy="54" r="24" fill="#fef08a" stroke="#ca8a04" stroke-width="3"/>
        ${f.cheek}
        <g class="neemo-eyes-blink">${f.eyes}</g>
        ${f.mouth}
      `
    );
    const bellyZone = wrapHitZone(
      interactive,
      "belly",
      `
        <line x1="70" y1="78" x2="70" y2="116" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/>
        <ellipse cx="52" cy="98" rx="14" ry="8" fill="#22c55e" stroke="#15803d" stroke-width="2.5" transform="rotate(-20 52 98)"/>
        <ellipse cx="88" cy="98" rx="14" ry="8" fill="#22c55e" stroke="#15803d" stroke-width="2.5" transform="rotate(20 88 98)"/>
        <circle cx="70" cy="99" r="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
        <text x="70" y="103" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">M</text>
      `
    );
    bodySvg = `${bellyZone}${topZone}${headZone}`;
  } else if (avatar === "🦜") {
    const f = getMoodFeatures(mood, 70, 48, 63, isSpeaking, false);
    const topZone = wrapHitZone(
      interactive,
      "antenna",
      `
        <path d="M62 24 Q70 8 82 22 Q72 24 68 30 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/>
        ${isListening ? `<circle cx="70" cy="12" r="7" fill="#34d399" class="neemo-pulse-ring"/>` : ""}
      `,
      "neemo-antenna-group"
    );
    const beakHtml = isSpeaking
      ? `<polygon points="62,56 78,56 70,69" fill="#f59e0b" stroke="#92400e" stroke-width="2" class="neemo-mouth-talking" data-mouth-sync="true" style="transform-origin:70px 60px"/>`
      : `<polygon points="63,56 77,56 70,66" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>`;
    const headZone = wrapHitZone(
      interactive,
      "head",
      `
        <circle cx="70" cy="52" r="28" fill="#22c55e" stroke="#14532d" stroke-width="3"/>
        <ellipse cx="58" cy="49" rx="10" ry="11" fill="#ffffff"/>
        <ellipse cx="82" cy="49" rx="10" ry="11" fill="#ffffff"/>
        <g class="neemo-eyes-blink">${f.eyes}</g>
        ${beakHtml}
      `
    );
    const bellyZone = wrapHitZone(
      interactive,
      "belly",
      `
        <ellipse cx="36" cy="95" rx="11" ry="17" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.5" transform="rotate(14 36 95)"/>
        <ellipse cx="104" cy="95" rx="11" ry="17" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2.5" transform="rotate(-14 104 95)"/>
        <rect x="44" y="80" width="52" height="36" rx="18" fill="#16a34a" stroke="#14532d" stroke-width="3"/>
        <ellipse cx="70" cy="99" rx="15" ry="13" fill="#fef08a"/>
        <text x="70" y="103" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">M</text>
      `
    );
    bodySvg = `${bellyZone}${topZone}${headZone}`;
  } else {
    // 🌟 Default Star-Robot NEEMO
    const screenFill =
      mood === "oops" ? "#3b1d2e" : mood === "celebrating" ? "#0f3a2e" : mood === "thinking" ? "#132c4e" : "#0f2744";
    const f = getMoodFeatures(mood, 70, 52, 65, isSpeaking, true);
    const topZone = wrapHitZone(
      interactive,
      "antenna",
      `
        <line x1="70" y1="14" x2="70" y2="27" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="70" cy="12" r="7" fill="${isListening ? "#34d399" : "#fbbf24"}" stroke="#1e3a8a" stroke-width="2.5"/>
        ${pulse}
      `,
      "neemo-antenna-group"
    );
    const headZone = wrapHitZone(
      interactive,
      "head",
      `
        <rect x="24" y="46" width="9" height="24" rx="4.5" fill="#1e3a8a"/>
        <rect x="107" y="46" width="9" height="24" rx="4.5" fill="#1e3a8a"/>
        <rect x="32" y="27" width="76" height="58" rx="20" fill="#f59e0b" stroke="#1e3a8a" stroke-width="3.5"/>
        <rect x="40" y="34" width="60" height="42" rx="13" fill="${screenFill}"/>
        ${f.cheek}
        <g class="neemo-eyes-blink">${f.eyes}</g>
        ${f.mouth}
      `
    );
    const bellyZone = wrapHitZone(
      interactive,
      "belly",
      `
        <rect x="38" y="81" width="64" height="36" rx="16" fill="#2563eb" stroke="#1e3a8a" stroke-width="3.5"/>
        <circle cx="70" cy="99" r="11" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>
        <text x="70" y="103" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">M</text>
      `
    );
    bodySvg = `
      <path d="M33 88 Q20 94 24 106" stroke="#1e3a8a" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M107 88 Q120 94 116 106" stroke="#1e3a8a" stroke-width="8" fill="none" stroke-linecap="round"/>
      ${bellyZone}${topZone}${headZone}
    `;
  }

  return `
    <svg width="${size}" height="${Math.round(size * 0.94)}" viewBox="0 0 140 132" class="neemo-buddy-svg neemo-${mood}" role="img" aria-label="NEEMO Buddy">
      <ellipse cx="70" cy="124" rx="32" ry="6" fill="rgba(15, 39, 68, 0.14)" class="neemo-shadow"/>
      ${bodySvg}
      ${renderAccessoryOverlay(accessory)}
    </svg>
  `;
}

export function renderNeemoSvg(mood = "curious", size = 86, avatar = "🌟", accessory = "none") {
  return renderCharacterSvg({ avatar, mood, accessory, size, interactive: false });
}

export function renderNeemoVisualSlot({
  avatar = "🌟",
  mood = "curious",
  isSpeaking = false,
  isListening = false,
  accessory = "none",
  lang = "en",
}) {
  const statusText = isListening
    ? lang === "ml"
      ? "🎙️ കേൾക്കുന്നു..."
      : "🎙️ Listening..."
    : isSpeaking
    ? lang === "ml"
      ? "🔊 സംസാരിക്കുന്നു..."
      : "🔊 Speaking..."
    : lang === "ml"
    ? "👆 തൊട്ടുനോക്കൂ!"
    : "👆 Tap me!";

  return `
    <div class="neemo-status-row">
      <span class="neemo-status-pill">${statusText}</span>
    </div>
    <div class="neemo-avatar-wrap">
      ${renderCharacterSvg({ avatar, mood, isSpeaking, isListening, accessory, size: 148, interactive: true })}
      ${
        isSpeaking
          ? `<div class="sound-bars" aria-hidden="true"><span></span><span></span><span></span><span></span></div>`
          : ""
      }
    </div>
  `;
}

export function renderVoiceSelectOptions({ lang = "en", availableVoices = [], selectedVoiceURI = "" }) {
  const providers = getConfiguredTtsProviders();
  const showSarvam = Boolean(providers.sarvam);
  const showEleven = true; // ElevenLabs is primary per user preference

  const mlVoices = ELEVENLABS_AI_VOICES.filter((v) => v.lang === "ml");
  const enVoices = ELEVENLABS_AI_VOICES.filter((v) => v.lang !== "ml");

  const autoLabel =
    lang === "ml"
      ? `🎙️ ഓട്ടോ NEEMO ശബ്ദം (ElevenLabs മലയാളം)`
      : `🎙️ Auto NEEMO Voice (ElevenLabs • ${enVoices.length} EN / ${mlVoices.length} ML)`;

  const mlGroupLabel = lang === "ml" ? "🎙️ ElevenLabs മലയാളം ശബ്ദങ്ങൾ (NEEMO)" : "🎙️ ElevenLabs Malayalam Voices (NEEMO)";
  const enGroupLabel = lang === "ml" ? "🎙️ ElevenLabs ഇംഗ്ലീഷ് / ഇന്ത്യൻ ശബ്ദങ്ങൾ" : "🎙️ ElevenLabs English / Indian Voices";
  const sarvamGroupLabel = lang === "ml" ? "🇮🇳 Sarvam AI Bulbul v3" : "🇮🇳 Sarvam AI Bulbul v3";

  const renderGroup = (list, prefixIcon) =>
    list
      .map((v) => {
        const sel = v.id === selectedVoiceURI ? "selected" : "";
        return `<option value="${v.id}" ${sel}>${prefixIcon} ${lang === "ml" ? v.labelMl : v.labelEn}</option>`;
      })
      .join("");

  const mlGroup = showEleven && mlVoices.length ? `<optgroup label="${mlGroupLabel}">${renderGroup(mlVoices, "🌴")}</optgroup>` : "";
  const enGroup = showEleven && enVoices.length ? `<optgroup label="${enGroupLabel}">${renderGroup(enVoices, "🎙️")}</optgroup>` : "";
  const elevenOptions = lang === "ml" ? `${mlGroup}${enGroup}` : `${enGroup}${mlGroup}`;
  const sarvamOptions = showSarvam ? `<optgroup label="${sarvamGroupLabel}">${renderGroup(SARVAM_AI_VOICES, "🇮🇳")}</optgroup>` : "";

  return `
    <option value="">${autoLabel}</option>
    ${elevenOptions}
    ${sarvamOptions}
  `;
}

export function renderInteractiveNeemoStage({
  avatar = "🌟",
  mood = "curious",
  isSpeaking = false,
  isListening = false,
  accessory = "none",
  reactionType = "",
  lang = "en",
  voiceEnabled = true,
  voicePreset = "buddy",
  availableVoices = [],
  selectedVoiceURI = "",
  autoMatchVoiceLang = true,
  micSupported = true,
}) {
  const stageClasses = [
    "neemo-stage",
    isSpeaking ? "is-speaking" : "",
    isListening ? "is-listening" : "",
    mood === "celebrating" ? "is-celebrating" : "",
    reactionType ? `react-${reactionType}` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return `
    <div class="${stageClasses}" id="neemoStage">
      <div class="neemo-stage-topbar">
        <span style="font-size:0.78rem;font-weight:800;color:var(--navy);">${avatar} NEEMO</span>
        <button type="button" class="icon-toggle-btn ${voiceEnabled ? "on" : ""}" data-action="toggle-voice" title="Toggle NEEMO Voice">
          ${voiceEnabled ? "🔊" : "🔇"} ${voiceEnabled ? (lang === "ml" ? "ശബ്ദം ON" : "Voice ON") : lang === "ml" ? "ശബ്ദം OFF" : "Muted"}
        </button>
      </div>

      <div id="neemoVisualSlot" class="neemo-visual-slot">
        ${renderNeemoVisualSlot({ avatar, mood, isSpeaking, isListening, accessory, lang })}
      </div>

      <div class="neemo-stage-controls">
        <button type="button" class="btn btn-accent btn-sm mic-btn ${isListening ? "listening" : ""}" data-action="talk-neemo" ${!micSupported ? "title='Voice input requires Chrome/Edge/Android'" : ""}>
          🎙️ ${isListening ? (lang === "ml" ? "നിർത്തുക" : "Stop Mic") : lang === "ml" ? "നീമോയോട് സംസാരിക്കൂ" : "Talk to NEEMO"}
        </button>
        <select id="voicePresetSelect" class="voice-preset-select" aria-label="NEEMO Voice Style">
          <option value="buddy" ${voicePreset === "buddy" ? "selected" : ""}>🎵 ${lang === "ml" ? "ക്യൂട്ട് ബഡി" : "Cute Buddy"}</option>
          <option value="squeaky" ${voicePreset === "squeaky" ? "selected" : ""}>🐥 ${lang === "ml" ? "കളിക്കൂട്ടുകാരൻ" : "Playful Toy"}</option>
          <option value="gentle" ${voicePreset === "gentle" ? "selected" : ""}>🌟 ${lang === "ml" ? "ശാന്തമായ ശബ്ദം" : "Gentle"}</option>
        </select>
      </div>
      <select id="browserVoiceSelect" class="voice-preset-select" style="width:100%;max-width:290px;" aria-label="Choose Voice">
        ${renderVoiceSelectOptions({ lang, availableVoices, selectedVoiceURI })}
      </select>
      <label class="voice-auto-switch-opt">
        <input type="checkbox" id="autoMatchVoiceToggle" ${autoMatchVoiceLang !== false ? "checked" : ""} />
        <span>🌐 ${lang === "ml" ? "ഭാഷ മാറുമ്പോൾ ശബ്ദവും മാറട്ടെ" : "Auto-switch voice with language"}</span>
      </label>
    </div>
  `;
}

export function renderMiniChatVisualHtml(visualHintType, lang = "en") {
  if (!visualHintType) return "";
  if (visualHintType === "fractions") {
    return `
      <div class="chat-mini-visual">
        <div class="mini-label">${lang === "ml" ? "കഷണങ്ങളുടെ വലിപ്പം:" : "Compare piece sizes:"}</div>
        <div class="mini-bar-row"><span>1/3</span><div class="mini-bar"><i style="width:33.3%;background:#7c3aed;"></i><i></i><i></i></div></div>
        <div class="mini-bar-row"><span>1/4</span><div class="mini-bar"><i style="width:25%;background:#2563eb;"></i><i></i><i></i><i></i></div></div>
      </div>
    `;
  }
  if (visualHintType === "place-value") {
    return `
      <div class="chat-mini-visual">
        <div class="mini-label">${lang === "ml" ? "10 ഒറ്റ = 1 പത്ത്" : "10 Ones → 1 Ten bundle"}</div>
        <div style="display:flex;align-items:center;gap:6px;font-size:0.78rem;font-weight:800;color:#1e3a8a;">
          <span>🟨×10</span><span>→</span><span>🟦 (10)</span>
        </div>
      </div>
    `;
  }
  return `
    <div class="chat-mini-visual">
      <div class="mini-label">${lang === "ml" ? "തുല്യ കൂട്ടങ്ങൾ:" : "Equal groups visual:"}</div>
      <div style="font-size:0.82rem;">🥥🥥🥥 | 🥥🥥🥥 = 2 × 3</div>
    </div>
  `;
}

export function renderManipulativeHtml(visual, lang, interactiveState = {}) {
  if (!visual) return "";

  if (visual.type === "blocks") {
    const tens = interactiveState.tens ?? visual.tens;
    const ones = interactiveState.ones ?? visual.ones;
    const canBundle = ones >= 10;

    const tenCols = Array.from({ length: tens }, () => {
      const cells = Array.from({ length: 10 }, () => `<span class="pv-unit"></span>`).join("");
      return `<div class="pv-ten-rod" title="1 Ten (10)">${cells}</div>`;
    }).join("");

    const oneCubes = Array.from({ length: ones }, () => `<span class="pv-one-cube" title="1 One"></span>`).join("");

    return `
      <div class="manipulative-box">
        <div class="manipulative-header">
          <span>🧱 ${lang === "ml" ? "സ്ഥാനവില ബ്ലോക്കുകൾ (പത്തും ഒറ്റയും)" : "Place Value Blocks (Tens & Ones)"}</span>
          <span class="manipulative-pill">${tens} ${lang === "ml" ? "പത്ത്" : "Tens"} + ${ones} ${lang === "ml" ? "ഒറ്റ" : "Ones"} = <strong>${tens * 10 + ones}</strong></span>
        </div>
        <div class="pv-stage">
          <div class="pv-group">
            <div class="pv-label">${lang === "ml" ? "പത്തുകൾ (Tens)" : "Tens"}</div>
            <div class="pv-rods">${tenCols || `<span class="muted">0</span>`}</div>
          </div>
          <div class="pv-group">
            <div class="pv-label">${lang === "ml" ? "ഒറ്റകൾ (Ones)" : "Ones"}</div>
            <div class="pv-ones">${oneCubes || `<span class="muted">0</span>`}</div>
          </div>
        </div>
        ${
          canBundle
            ? `<button type="button" class="btn btn-sm btn-accent" data-action="bundle-ten">
                ✨ ${lang === "ml" ? "10 ഒറ്റകളെ 1 പത്തായി മാറ്റൂ!" : "Bundle 10 Ones → 1 Ten!"}
              </button>`
            : ""
        }
        ${visual.labelEn ? `<p class="manipulative-caption">${lang === "ml" ? visual.labelMl : visual.labelEn}</p>` : ""}
      </div>
    `;
  }

  if (visual.type === "array") {
    const rows = Array.from({ length: visual.rows }, (_, r) => {
      const items = Array.from({ length: visual.cols }, () => `<span class="array-item">${visual.emoji || "🥥"}</span>`).join("");
      return `<div class="array-row"><span class="array-row-tag">${r + 1}</span>${items}</div>`;
    }).join("");

    return `
      <div class="manipulative-box">
        <div class="manipulative-header">
          <span>${visual.emoji || "🥥"} ${lang === "ml" ? "തുല്യ ഗ്രൂപ്പുകൾ" : "Equal Groups Visual"}</span>
          <span class="manipulative-pill">${visual.rows} × ${visual.cols}</span>
        </div>
        <div class="array-grid">${rows}</div>
        ${visual.labelEn ? `<p class="manipulative-caption">${lang === "ml" ? visual.labelMl : visual.labelEn}</p>` : ""}
      </div>
    `;
  }

  if (visual.type === "fraction-compare") {
    const [lNum, lDen] = interactiveState.left || visual.left;
    const [rNum, rDen] = interactiveState.right || visual.right;

    const buildBar = (side, num, den) => {
      const slices = Array.from({ length: den }, (_, i) => {
        const shaded = i < num;
        return `<button type="button" class="frac-slice ${shaded ? "shaded" : ""}" data-action="toggle-slice" data-side="${side}" data-index="${i}" aria-label="Slice ${i + 1} of ${den}"></button>`;
      }).join("");
      return `
        <div class="frac-row">
          <div class="frac-badge">${num}/${den}</div>
          <div class="frac-bar" style="grid-template-columns: repeat(${den}, 1fr)">${slices}</div>
        </div>
      `;
    };

    return `
      <div class="manipulative-box">
        <div class="manipulative-header">
          <span>🍕 ${lang === "ml" ? "ഭിന്നസംഖ്യാ താരതമ്യം (തൊട്ടുനോക്കൂ)" : "Interactive Fraction Comparison (Tap slices!)"}</span>
        </div>
        <div class="frac-compare-wrap">
          ${buildBar("left", lNum, lDen)}
          ${buildBar("right", rNum, rDen)}
        </div>
        ${visual.labelEn ? `<p class="manipulative-caption">${lang === "ml" ? visual.labelMl : visual.labelEn}</p>` : ""}
      </div>
    `;
  }

  if (visual.type === "fraction-builder") {
    const total = visual.total || 5;
    const shadedCount = interactiveState.shadedCount ?? 0;
    const slices = Array.from({ length: total }, (_, i) => {
      const shaded = i < shadedCount;
      return `<button type="button" class="frac-slice ${shaded ? "shaded" : ""}" data-action="builder-slice" data-index="${i}"></button>`;
    }).join("");

    return `
      <div class="manipulative-box">
        <div class="manipulative-header">
          <span>🍮 ${lang === "ml" ? "കഷണങ്ങളിൽ തൊട്ട് ഭിന്നസംഖ്യ ഉണ്ടാക്കൂ" : "Tap Pieces to Build the Fraction"}</span>
          <span class="manipulative-pill">${shadedCount}/${total}</span>
        </div>
        <div class="frac-bar" style="grid-template-columns: repeat(${total}, 1fr)">${slices}</div>
      </div>
    `;
  }

  return "";
}

export function renderLearningGameHtml(game, lang, gameState = {}) {
  if (!game) return "";

  if (game.type === "blocks-target") {
    const tens = gameState.tens ?? 0;
    const ones = gameState.ones ?? 0;
    const total = tens * 10 + ones;

    const tenCols = Array.from({ length: tens }, () => {
      const cells = Array.from({ length: 10 }, () => `<span class="pv-unit"></span>`).join("");
      return `<div class="pv-ten-rod">${cells}</div>`;
    }).join("");
    const oneCubes = Array.from({ length: ones }, () => `<span class="pv-one-cube"></span>`).join("");

    return `
      <div class="manipulative-box">
        <div class="manipulative-header">
          <span>🎮 ${lang === "ml" ? "നമ്പർ ബിൽഡർ കളി" : "Number Builder Game"}</span>
          <span class="manipulative-pill">${lang === "ml" ? "ഇപ്പോൾ" : "Built"}: <strong>${total}</strong></span>
        </div>
        <div class="pv-stage">
          <div class="pv-group">
            <div class="pv-label">${lang === "ml" ? "പത്തുകൾ" : "Tens"} (${tens})</div>
            <div class="pv-rods">${tenCols || `<span class="muted">0</span>`}</div>
          </div>
          <div class="pv-group">
            <div class="pv-label">${lang === "ml" ? "ഒറ്റകൾ" : "Ones"} (${ones})</div>
            <div class="pv-ones">${oneCubes || `<span class="muted">0</span>`}</div>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">
          <button type="button" class="btn btn-outline btn-sm" data-action="game-blocks" data-delta-ten="1">+10 (${lang === "ml" ? "പത്ത്" : "Ten"})</button>
          <button type="button" class="btn btn-outline btn-sm" data-action="game-blocks" data-delta-ten="-1">-10</button>
          <button type="button" class="btn btn-outline btn-sm" data-action="game-blocks" data-delta-one="1">+1 (${lang === "ml" ? "ഒറ്റ" : "One"})</button>
          <button type="button" class="btn btn-outline btn-sm" data-action="game-blocks" data-delta-one="-1">-1</button>
        </div>
      </div>
    `;
  }

  if (game.type === "array-target") {
    const rows = gameState.rows ?? 1;
    const cols = gameState.cols ?? 1;
    const gridHtml = Array.from({ length: rows }, (_, r) => {
      const items = Array.from({ length: cols }, () => `<span class="array-item">${game.emoji || "🥥"}</span>`).join("");
      return `<div class="array-row"><span class="array-row-tag">${r + 1}</span>${items}</div>`;
    }).join("");

    return `
      <div class="manipulative-box">
        <div class="manipulative-header">
          <span>🎮 ${lang === "ml" ? "ഗ്രൂപ്പ് ബിൽഡർ കളി" : "Equal Groups Builder"}</span>
          <span class="manipulative-pill">${rows} × ${cols} = <strong>${rows * cols}</strong></span>
        </div>
        <div class="array-grid">${gridHtml}</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;">
          <button type="button" class="btn btn-outline btn-sm" data-action="game-array" data-delta-row="1">+1 ${lang === "ml" ? "വരി" : "Row"}</button>
          <button type="button" class="btn btn-outline btn-sm" data-action="game-array" data-delta-row="-1">-1 ${lang === "ml" ? "വരി" : "Row"}</button>
          <button type="button" class="btn btn-outline btn-sm" data-action="game-array" data-delta-col="1">+1 ${lang === "ml" ? "എണ്ണം" : "Per Row"}</button>
          <button type="button" class="btn btn-outline btn-sm" data-action="game-array" data-delta-col="-1">-1 ${lang === "ml" ? "എണ്ണം" : "Per Row"}</button>
        </div>
      </div>
    `;
  }

  if (game.type === "fraction-target") {
    const total = game.targetDen || 4;
    const shaded = gameState.shaded ?? 0;
    const slices = Array.from({ length: total }, (_, i) => {
      return `<button type="button" class="frac-slice ${i < shaded ? "shaded" : ""}" data-action="game-frac-slice" data-index="${i}"></button>`;
    }).join("");

    return `
      <div class="manipulative-box">
        <div class="manipulative-header">
          <span>🎮 ${lang === "ml" ? "ഭിന്നസംഖ്യാ കളി" : "Fraction Bar Game"}</span>
          <span class="manipulative-pill"><strong>${shaded}/${total}</strong></span>
        </div>
        <div class="frac-bar" style="grid-template-columns: repeat(${total}, 1fr)">${slices}</div>
      </div>
    `;
  }

  if (game.type === "choice-challenge") {
    const picked = gameState.picked ?? null;
    const escapeAttr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
    return `
      <div class="manipulative-box">
        <div class="manipulative-header">
          <span>⚡ ${lang === "ml" ? "വേഗത ചലഞ്ച്" : "Quick Challenge"}</span>
        </div>
        <div>
          ${(game.options || [])
            .map((opt) => {
              let cls = "";
              if (picked !== null) {
                if (opt === game.answer) cls = "correct";
                else if (opt === picked) cls = "wrong";
              }
              return `<button type="button" class="quiz-option ${cls}" data-action="game-choice" data-option="${escapeAttr(opt)}" ${picked !== null ? "disabled" : ""}>${escapeAttr(opt)}</button>`;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  return "";
}
