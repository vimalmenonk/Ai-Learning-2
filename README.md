# Maths Manteraz — Phase 0.5 Interactive Talking NEEMO

Mobile-first web prototype for the **KSUM Idea Grant Proposal**: an interactive AI-assisted mathematics companion (**NEEMO**) tailored for **Kerala SCERT Grades 1–5 (Ages 6–11)**.

## Features Implemented (Phase 0 + Phase 0.5 Talking NEEMO)
- **Interactive Talking NEEMO Stage**:
  - **Animated Buddy**: Idle floating, automatic blinking, mood expressions (`curious`, `thinking`, `oops`, `celebrating`), and real-time mouth **lip-sync** + soundwave bars while speaking.
  - **Tap-to-React ("Talking Tom" Style)**: Tap NEEMO's antenna, visor/head, or belly badge for playful animations and bilingual voice/text encouragement.
  - **Voice Input & Voice Output**: Tap **🎙️ Talk to NEEMO** to speak questions via Web Speech Recognition (`en-IN` / `ml-IN` in supported browsers like Chrome/Edge/Android) and hear NEEMO reply aloud via Speech Synthesis (with a **🔊/🔇** mute toggle).
- **Child-Safe Student Login**: Privacy-first nickname + Grade 1–5 + avatar selector stored locally (`localStorage`).
- **Bilingual Support (English / മലയാളം)**: Instant toggle across UI, lessons, manipulatives, quizzes, and NEEMO dialogue.
- **3 Seeded Kerala Syllabus Chapters**:
  1. **Place Value & Regrouping** (Interactive Tens/Ones blocks + *"Bundle 10 Ones → 1 Ten!"*)
  2. **Multiplication & Equal Groups** (Coconut/Laddoo/KSRTC bus arrays & equal sharing)
  3. **Fractions: Representing & Comparing** (Interactive clickable fraction bars & unit fraction comparisons)
- **4 Core Learning Modes**: **Visual Lesson**, **Solve Together**, **Spot NEEMO's Mistake**, and **Friendly Quiz**.
- **Hybrid Gemini + Deterministic Guardrail Engine (`api/neemo.js`)**:
  - Enforces child-safe content/PII filtering and non-answer-spoiling pedagogy rules on top of Google **Gemini** (`GEMINI_API_KEY`), with automatic deterministic fallback if offline.
- **Growth & Parent Oversight Dashboard**: Tracks concept mastery, mistakes fixed, *"Revisit the Basics"* gap alerts, and PIN-protected Parent View (demo PIN: `1234`).

## Quick Deploy to Vercel
1. Push this folder to GitHub (`.gitignore` excludes `.env` files).
2. Import the repository in [Vercel](https://vercel.com/new) — **Framework Preset: Other** (no build step required; `public/` and `api/` deploy automatically).
3. **Add `GEMINI_API_KEY`** in Vercel **Project Settings → Environment Variables** (create your free key at https://aistudio.google.com/apikey) and **Redeploy**.
