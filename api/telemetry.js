/**
 * Vercel Serverless Function: /api/telemetry
 * Stores anonymized KSUM pilot evaluation metrics (zero PII).
 * Uses Supabase REST API when SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY are set,
 * or falls back cleanly to local JSONL (in dev) / in-memory buffer (in serverless).
 */
import fs from "node:fs";
import path from "node:path";

const MEMORY_EVENTS = [];
const LOCAL_LOG_PATH = path.resolve(process.cwd(), "data", "pilot-events.jsonl");

function sanitizeEvent(body) {
  const allowedTypes = new Set(["solve", "mistake_hunt", "quiz", "game", "basics", "confidence", "chat"]);
  const eventType = allowedTypes.has(body.eventType) ? body.eventType : "other";
  return {
    at: new Date().toISOString(),
    sessionId: typeof body.sessionId === "string" ? body.sessionId.slice(0, 32) : "anon",
    grade: Number.isInteger(body.grade) ? Math.min(5, Math.max(1, body.grade)) : 3,
    lang: body.lang === "ml" ? "ml" : "en",
    chapterId: typeof body.chapterId === "string" ? body.chapterId.slice(0, 40) : "unknown",
    eventType,
    success: typeof body.success === "boolean" ? body.success : null,
    confidence: Number.isFinite(body.confidence) ? Math.min(5, Math.max(1, Math.round(body.confidence))) : null,
    detail: typeof body.detail === "string" ? body.detail.slice(0, 120) : "",
  };
}

function summarizeEvents(events) {
  const total = events.length;
  const solves = events.filter((e) => e.eventType === "solve");
  const mistakes = events.filter((e) => e.eventType === "mistake_hunt");
  const games = events.filter((e) => e.eventType === "game");
  const confs = events.filter((e) => typeof e.confidence === "number");

  const pct = (arr) =>
    arr.length ? Math.round((arr.filter((e) => e.success === true).length / arr.length) * 100) : 0;

  return {
    totalEvents: total,
    solveAttempts: solves.length,
    solveAccuracyPct: pct(solves),
    mistakesCaught: mistakes.filter((e) => e.success === true).length,
    gamesCompleted: games.filter((e) => e.success === true).length,
    avgConfidence: confs.length
      ? Number((confs.reduce((sum, e) => sum + e.confidence, 0) / confs.length).toFixed(1))
      : null,
  };
}

function readLocalEvents() {
  try {
    if (!fs.existsSync(LOCAL_LOG_PATH)) return [];
    const lines = fs.readFileSync(LOCAL_LOG_PATH, "utf8").split(/\r?\n/).filter(Boolean);
    return lines.slice(-500).map((l) => JSON.parse(l));
  } catch {
    return [];
  }
}

export default async function handler(req, res) {
  const supaUrl = process.env.SUPABASE_URL;
  const supaKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const hasSupabase = Boolean(supaUrl && supaKey);

  if (req.method === "POST") {
    const body = req.body && typeof req.body === "object" ? req.body : {};
    const event = sanitizeEvent(body);

    if (hasSupabase) {
      try {
        const r = await fetch(`${supaUrl.replace(/\/$/, "")}/rest/v1/pilot_events`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: supaKey,
            Authorization: `Bearer ${supaKey}`,
            Prefer: "return=minimal",
          },
          body: JSON.stringify({
            session_id: event.sessionId,
            grade: event.grade,
            lang: event.lang,
            chapter_id: event.chapterId,
            event_type: event.eventType,
            success: event.success,
            confidence: event.confidence,
            detail: event.detail,
          }),
        });
        if (r.ok) {
          return res.status(200).json({ ok: true, backend: "supabase" });
        }
      } catch {
        // Fall through to local/memory
      }
    }

    MEMORY_EVENTS.push(event);
    if (MEMORY_EVENTS.length > 500) MEMORY_EVENTS.shift();

    let backend = "memory";
    try {
      fs.mkdirSync(path.dirname(LOCAL_LOG_PATH), { recursive: true });
      fs.appendFileSync(LOCAL_LOG_PATH, JSON.stringify(event) + "\n", "utf8");
      backend = "local-jsonl";
    } catch {
      // Read-only serverless filesystem on Vercel without Supabase
    }

    return res.status(200).json({ ok: true, backend });
  }

  if (req.method === "GET") {
    if (hasSupabase) {
      try {
        const r = await fetch(
          `${supaUrl.replace(/\/$/, "")}/rest/v1/pilot_events?select=chapter_id,event_type,success,confidence&order=created_at.desc&limit=500`,
          {
            headers: {
              apikey: supaKey,
              Authorization: `Bearer ${supaKey}`,
            },
          }
        );
        if (r.ok) {
          const rows = await r.json();
          const mapped = rows.map((row) => ({
            chapterId: row.chapter_id,
            eventType: row.event_type,
            success: row.success,
            confidence: row.confidence,
          }));
          return res.status(200).json({ ok: true, backend: "supabase", summary: summarizeEvents(mapped) });
        }
      } catch {
        // Fall through
      }
    }

    const localEvents = readLocalEvents();
    const events = localEvents.length ? localEvents : MEMORY_EVENTS;
    return res.status(200).json({
      ok: true,
      backend: localEvents.length ? "local-jsonl" : "memory",
      summary: summarizeEvents(events),
    });
  }

  res.setHeader("Allow", "GET, POST");
  return res.status(405).json({ error: "Method not allowed" });
}
