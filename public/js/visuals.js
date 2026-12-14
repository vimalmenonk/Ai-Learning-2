/**
 * Custom NEEMO SVG Mascot & Interactive Grade 1–5 Visual Manipulatives
 * (Place-Value Tens/Ones Blocks, Equal-Group Arrays, Clickable Fraction Bars)
 */

export function renderNeemoSvg(mood = "curious", size = 76) {
  const configs = {
    curious: {
      screenFill: "#0f2744",
      eyes: `<circle cx="38" cy="43" r="5" fill="#fbbf24"/><circle cx="62" cy="43" r="5" fill="#fbbf24"/><circle cx="39.5" cy="41.5" r="1.6" fill="#fff"/><circle cx="63.5" cy="41.5" r="1.6" fill="#fff"/>`,
      mouth: `<path d="M42 54 Q50 61 58 54" stroke="#fbbf24" stroke-width="3" fill="none" stroke-linecap="round"/>`,
      badge: "",
    },
    thinking: {
      screenFill: "#132c4e",
      eyes: `<ellipse cx="38" cy="43" rx="5" ry="3.5" fill="#60a5fa"/><ellipse cx="62" cy="43" rx="5" ry="3.5" fill="#60a5fa"/>`,
      mouth: `<line x1="43" y1="55" x2="57" y2="55" stroke="#93c5fd" stroke-width="3" stroke-linecap="round"/>`,
      badge: `<text x="78" y="24" font-size="16" font-weight="bold" fill="#2563eb">?</text>`,
    },
    oops: {
      screenFill: "#3b1d2e",
      eyes: `<path d="M33 40 L43 46 M43 40 L33 46" stroke="#fbbf24" stroke-width="2.8" stroke-linecap="round"/><circle cx="62" cy="43" r="5" fill="#fbbf24"/>`,
      mouth: `<circle cx="50" cy="55" r="4" fill="none" stroke="#fca5a5" stroke-width="2.6"/>`,
      badge: `<text x="75" y="24" font-size="14" font-weight="bold" fill="#dc2626">!</text>`,
    },
    celebrating: {
      screenFill: "#0f3a2e",
      eyes: `<path d="M33 44 Q38 38 43 44" stroke="#34d399" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M57 44 Q62 38 67 44" stroke="#34d399" stroke-width="3" fill="none" stroke-linecap="round"/>`,
      mouth: `<path d="M40 52 Q50 63 60 52" stroke="#fbbf24" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,
      badge: `<text x="74" y="22" font-size="15">✨</text>`,
    },
  };

  const c = configs[mood] || configs.curious;
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 100 100" class="neemo-svg neemo-${mood}" aria-label="NEEMO companion">
      <!-- Antenna -->
      <line x1="50" y1="12" x2="50" y2="23" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
      <circle cx="50" cy="10" r="5.5" fill="#fbbf24"/>
      <!-- Ears -->
      <rect x="10" y="38" width="8" height="22" rx="4" fill="#1e3a8a"/>
      <rect x="82" y="38" width="8" height="22" rx="4" fill="#1e3a8a"/>
      <!-- Head Shell -->
      <rect x="18" y="22" width="64" height="54" rx="18" fill="#f59e0b" stroke="#1e3a8a" stroke-width="3.5"/>
      <!-- Visor -->
      <rect x="25" y="29" width="50" height="36" rx="12" fill="${c.screenFill}"/>
      ${c.eyes}
      ${c.mouth}
      <!-- Collar -->
      <rect x="34" y="77" width="32" height="10" rx="5" fill="#2563eb"/>
      ${c.badge}
    </svg>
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
