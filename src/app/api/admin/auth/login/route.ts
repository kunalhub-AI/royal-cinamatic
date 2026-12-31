import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  ADMIN_SESSION_COOKIE,
  checkLoginRateLimit,
  clearFailedLogins,
  createSessionToken,
  isAdminAuthConfigured,
  recordFailedLogin,
  verifyAdminCredentials,
} from "@/lib/security/auth";
import { recordSecurityEvent } from "@/lib/security/monitor";

const loginSchema = z.object({
  username: z.string().min(1).max(64),
  password: z.string().min(1).max(128),
});

function getIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

export async function POST(req: NextRequest) {
  const ip = getIp(req);

  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      {
        error:
          "Admin authentication is not yet configured. Set ADMIN_USERNAME, ADMIN_PASSWORD (or ADMIN_PASSWORD_HASH), and SESSION_SECRET in Vercel Environment Variables.",
      },
      { status: 503 }
    );
  }

  const rateLimit = checkLoginRateLimit(ip);
  if (!rateLimit.allowed) {
    await recordSecurityEvent({
      severity: "HIGH",
      status: "BLOCKED",
      detectedActivity: "Repeated admin login attempts during lockout",
      sourceIp: ip,
      affectedEndpoint: "/api/admin/auth/login",
      detectionReason:
        "IP exceeded maximum failed administrator login attempts (brute-force protection triggered).",
      recommendedAction:
        "Verify whether this IP belongs to an authorized administrator; block in WAF if unrecognized.",
      isFailedLogin: true,
    });

    return NextResponse.json(
      {
        error: `Too many failed login attempts. Try again in ${rateLimit.retryAfterSeconds ?? 900} seconds.`,
      },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid credentials format." },
        { status: 400 }
      );
    }

    const { username, password } = parsed.data;
    const valid = verifyAdminCredentials(username, password);

    if (!valid) {
      const failure = recordFailedLogin(ip);
      await recordSecurityEvent({
        severity: failure.locked ? "HIGH" : failure.count >= 3 ? "MEDIUM" : "LOW",
        status: failure.locked ? "BLOCKED" : "DETECTED",
        detectedActivity: failure.locked
          ? "Admin login brute-force lockout triggered"
          : `Failed administrator login attempt (${failure.count}/5)`,
        sourceIp: ip,
        affectedEndpoint: "/api/admin/auth/login",
        detectionReason:
          "Invalid username or password submitted to the Security Admin Dashboard.",
        recommendedAction: failure.locked
          ? "Account login temporarily locked for this IP. Review source IP immediately."
          : "Monitor for repeated failed attempts from this IP.",
        isFailedLogin: true,
      });

      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    clearFailedLogins(ip);
    const token = createSessionToken(username);

    const response = NextResponse.json({
      ok: true,
      username,
      role: "security_admin",
    });

    response.cookies.set(ADMIN_SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 8,
    });

    return response;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
