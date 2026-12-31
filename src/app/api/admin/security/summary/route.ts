import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/security/auth";
import { getSecuritySummary, recordSecurityEvent } from "@/lib/security/monitor";

export async function GET(req: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    await recordSecurityEvent({
      severity: "MEDIUM",
      status: "BLOCKED",
      detectedActivity: "Unauthorized access attempt to Security Dashboard API",
      sourceIp: ip,
      affectedEndpoint: "/api/admin/security/summary",
      detectionReason: "Request lacked a valid signed administrator session cookie.",
      recommendedAction: "Confirm only authorized administrators attempt to access /admin/security.",
    });

    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({
    admin: { username: admin.sub, role: admin.role },
    summary: getSecuritySummary(),
  });
}
