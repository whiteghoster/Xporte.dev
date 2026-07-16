"use server";

import { headers } from "next/headers";
import { rfqSchema } from "@/lib/validations";
import { createRfq } from "@/lib/repository";
import { checkRateLimit } from "@/lib/rate-limit";

export type RfqActionResult =
  | { success: true; rfqId: string }
  | { success: false; error: string; fieldErrors?: Record<string, string> };

/**
 * The only path from an RFQ form to storage. This function:
 *  1. Rate-limits by client IP (defends against scripted spam).
 *  2. Re-validates every field server-side with zod, regardless of what
 *     client-side validation already did — the client can't be trusted.
 *  3. Rejects if the honeypot field was filled in (bot signal).
 *  4. Only then calls the repository with the parsed, typed data.
 *
 * Being a Next.js Server Action, this endpoint already benefits from Next's
 * built-in Server Actions protections: it's POST-only, not directly
 * link-guessable, and Next validates the request's Origin header against
 * the deployment's own origin before running it, which blocks basic
 * cross-site form submission (CSRF).
 */
export async function submitRfq(raw: Record<string, string>): Promise<RfqActionResult> {
  const ip = headers().get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const { success: withinLimit } = checkRateLimit(`rfq:${ip}`);
  if (!withinLimit) {
    return { success: false, error: "Too many submissions. Please try again in a minute." };
  }

  const parsed = rfqSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { success: false, error: "Please fix the highlighted fields.", fieldErrors };
  }

  if (parsed.data.website) {
    // Honeypot tripped — pretend success so bots don't learn to avoid it,
    // but never write anything to storage.
    return { success: true, rfqId: "XPR-00000" };
  }

  const rfq = await createRfq(parsed.data);
  return { success: true, rfqId: rfq.id };
}
