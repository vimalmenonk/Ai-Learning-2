/**
 * Lightweight sliding-window rate limiter for Vercel Serverless Functions.
 * Protects Gemini API quota during public client demos (best-effort per instance).
 */

const BUCKETS = new Map();

export function checkRateLimit(req, { keyPrefix = "api", limit = 30, windowMs = 60_000 } = {}) {
  const forwarded = req.headers?.["x-forwarded-for"];
  const ip =
    (typeof forwarded === "string" ? forwarded.split(",")[0].trim() : "") ||
    req.socket?.remoteAddress ||
    "local";

  const bucketKey = `${keyPrefix}:${ip}`;
  const now = Date.now();
  const timestamps = (BUCKETS.get(bucketKey) || []).filter((ts) => now - ts < windowMs);

  if (timestamps.length >= limit) {
    BUCKETS.set(bucketKey, timestamps);
    return { allowed: false, remaining: 0 };
  }

  timestamps.push(now);
  BUCKETS.set(bucketKey, timestamps);

  // Prevent unbounded memory growth
  if (BUCKETS.size > 500) {
    const firstKey = BUCKETS.keys().next().value;
    if (firstKey) BUCKETS.delete(firstKey);
  }

  return { allowed: true, remaining: limit - timestamps.length };
}
