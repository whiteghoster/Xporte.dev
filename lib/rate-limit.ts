import "server-only";

/**
 * Minimal fixed-window rate limiter to slow down scripted RFQ spam.
 *
 * This is process-local, in-memory state — good enough for a single Node
 * server or local dev, but it resets on redeploy and does NOT share state
 * across serverless instances or multiple regions. For production on
 * Vercel/serverless, swap this for a shared store, e.g. Upstash Redis
 * (`@upstash/ratelimit`) — the call site in app/api/rfq/route.ts only needs
 * `check(key)` to keep returning { success, remaining }.
 */

const WINDOW_MS = 60_000; // 1 minute
const MAX_REQUESTS = 5; // per key, per window

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

export function checkRateLimit(key: string): { success: boolean; remaining: number } {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || now > bucket.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { success: true, remaining: MAX_REQUESTS - 1 };
  }

  if (bucket.count >= MAX_REQUESTS) {
    return { success: false, remaining: 0 };
  }

  bucket.count += 1;
  return { success: true, remaining: MAX_REQUESTS - bucket.count };
}
