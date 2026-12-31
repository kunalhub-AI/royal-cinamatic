import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { recordSecurityEvent } from "@/lib/security/monitor";

const eventSchema = z.object({
  severity: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]),
  status: z.enum(["DETECTED", "UNDER INVESTIGATION", "BLOCKED", "CONFIRMED"]),
  detectedActivity: z.string().min(3).max(300),
  sourceIp: z.string().max(64).default("unknown"),
  affectedEndpoint: z.string().min(1).max(200),
  detectionReason: z.string().min(3).max(400),
  recommendedAction: z.string().min(3).max(400),
});

export async function POST(req: NextRequest) {
  // Only accept internal edge middleware reports
  if (req.headers.get("x-security-edge-report") !== "1") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = eventSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const event = await recordSecurityEvent(parsed.data);
    return NextResponse.json({ ok: true, alertId: event.alertId });
  } catch {
    return NextResponse.json({ error: "Processing error" }, { status: 500 });
  }
}
