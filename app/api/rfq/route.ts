import { NextRequest, NextResponse } from "next/server";
import { rfqSchema } from "@/lib/validations";
import { createRfq } from "@/lib/repository";
import { checkRateLimit } from "@/lib/rate-limit";

// This mirrors app/rfq/actions.ts as a plain JSON endpoint, useful if a
// partner integration or a non-JS client needs to submit RFQs directly.
// The in-app form uses the Server Action instead; both funnel through the
// same validation (rfqSchema) and the same repository function, so there is
// only one place that actually knows how to write an RFQ to storage.
export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const { success: withinLimit } = checkRateLimit(`rfq-api:${ip}`);
  if (!withinLimit) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = rfqSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  if (parsed.data.website) {
    // Honeypot tripped: respond as if successful, write nothing.
    return NextResponse.json({ id: "XPR-00000" }, { status: 201 });
  }

  const rfq = await createRfq(parsed.data);
  return NextResponse.json({ id: rfq.id }, { status: 201 });
}

// Explicitly reject other methods rather than letting Next fall through.
export async function GET() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}
