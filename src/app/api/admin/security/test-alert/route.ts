import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/security/auth";
import { recordSecurityEvent } from "@/lib/security/monitor";

export async function POST(req: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  const event = await recordSecurityEvent({
    severity: "MEDIUM",
    status: "DETECTED",
    detectedActivity: "Controlled Security Alert Test (Admin Triggered)",
    sourceIp: ip,
    affectedEndpoint: "/api/admin/security/test-alert",
    detectionReason: `Administrator (${admin.sub}) triggered a controlled verification test of the WhatsApp security alert pipeline.`,
    recommendedAction:
      "No threat present. Confirm alert receipt on +91 9921139862.",
    forceWhatsApp: true,
  });

  return NextResponse.json({ ok: true, event });
}
