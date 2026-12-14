# Maths Manteraz — Phase-0 Validation Prototype (NEEMO)

Mobile-first web prototype for the **KSUM Idea Grant Proposal**: an AI-assisted mathematics learning companion (**NEEMO**) tailored for **Kerala SCERT Grades 1–5 (Ages 6–11)**.

## Features Implemented (Phase-0)
- **Child-Safe Student Login**: Privacy-first nickname + Grade 1–5 + avatar selector stored locally (`localStorage`), with multi-learner switching.
- **Bilingual Support (English / മലയാളം)**: Instant toggle across UI, lessons, manipulatives, quizzes, and NEEMO dialogue.
- **3 Seeded Kerala Syllabus Chapters**:
  1. **Place Value & Regrouping** (Addition & Subtraction with interactive Tens/Ones blocks + "Bundle 10 Ones → 1 Ten")
  2. **Multiplication & Equal Groups** (Coconut/Laddoo/KSRTC bus arrays & equal sharing)
  3. **Fractions: Representing & Comparing** (Interactive clickable fraction bars & unit fraction comparisons like `1/3` vs `1/4`)
- **4 Core Learning Modes**:
  1. **Visual Lesson** with interactive manipulatives
  2. **Solve Together** with Socratic hints and misconception detection (never spoils final answers)
  3. **Spot NEEMO's Mistake** where students identify and correct NEEMO's intentional errors
  4. **Friendly Quiz** with growth-focused feedback
- **Hybrid NEEMO AI Engine (`api/neemo.js`)**:
  - Uses deterministic math validation + child-safe prompt guardrails + answer-leak prevention.
  - Automatically connects to **Gemini** (`GEMINI_API_KEY`) or **OpenAI** (`OPENAI_API_KEY`) when configured on Vercel, and seamlessly falls back to the built-in deterministic pedagogical engine when offline or without an API key.
- **Growth & Parent Oversight Dashboard**: Tracks concept mastery, mistakes fixed, learning-gap *"Revisit the Basics"* prompts, and PIN-protected Parent View (demo PIN: `1234`).

## Quick Deploy to Vercel
1. Push this folder to a GitHub repository (or install Node.js and run `npx vercel`).
2. Import the repository in [Vercel](https://vercel.com/new) — **Framework Preset: Other** (no build step required; `public/` is served statically and `api/` deploys as Serverless Functions).
3. *(Optional)* In Vercel **Project Settings → Environment Variables**, add `GEMINI_API_KEY` (or `OPENAI_API_KEY`) to enable live LLM-backed NEEMO conversations with guardrails.
