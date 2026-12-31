import { NextRequest, NextResponse } from "next/server";

const RATE_LIMIT_WINDOW_MS = 60_000;
const API_MAX_REQUESTS_PER_MIN = 60;
const apiRateTracker = new Map<string, number[]>();

const RESTRICTED_PATH_PATTERNS = [
  /\/\.env/i,
  /\/\.git/i,
  /\/wp-admin/i,
  /\/wp-login\.php/i,
  /\/phpinfo/i,
  /\/etc\/passwd/i,
  /\/phpmyadmin/i,
  /\/xmlrpc\.php/i,
];

const PATH_TRAVERSAL_PATTERN = /(\.\.\/|\.\.\\|%2e%2e%2f|%2e%2e\/|%2e%2e\\)/i;

const SQLI_PATTERN =
  /(\bunion\s+select\b|\bdrop\s+table\b|\binsert\s+into\b|\bdelete\s+from\b|'\s*or\s*'1'\s*=\s*'1|;\s*exec\b|xp_cmdshell)/i;

const XSS_PATTERN =
  /(<script\b|javascript:|onerror\s*=|onload\s*=|<iframe\b|<svg\s+onload)/i;

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

function reportThreatAsync(
  req: NextRequest,
  payload: {
    severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
    status: "DETECTED" | "BLOCKED";
    detectedActivity: string;
    sourceIp: string;
    affectedEndpoint: string;
    detectionReason: string;
    recommendedAction: string;
  }
) {
  try {
    const url = new URL("/api/security/event", req.url);
    void fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-security-edge-report": "1",
      },
      body: JSON.stringify(payload),
    }).catch(() => {});
  } catch {
    // Never block response if telemetry dispatch fails
  }
}

export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  // Never intercept static assets or the internal security ingestion route
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api/security/event") ||
    pathname === "/favicon.ico" ||
    pathname === "/icon.png" ||
    pathname === "/royal-logo.jpg" ||
    pathname === "/royal-intro-v2.mp4"
  ) {
    return NextResponse.next();
  }

  const clientIp = getClientIp(req);
  const fullTarget = `${pathname}${search}`;

  // 1. Restricted file / admin scanner probes
  if (RESTRICTED_PATH_PATTERNS.some((re) => re.test(pathname))) {
    reportThreatAsync(req, {
      severity: "HIGH",
      status: "BLOCKED",
      detectedActivity: "Restricted endpoint or sensitive file probe",
      sourceIp: clientIp,
      affectedEndpoint: pathname,
      detectionReason:
        "Request targeted a known restricted path (.env, .git, wp-admin, or system file).",
      recommendedAction:
        "Review source IP in Security Dashboard; consider blocking IP in Vercel Firewall / Cloudflare WAF if repeated.",
    });
    return new NextResponse("Forbidden", { status: 403 });
  }

  // 2. Path / Directory Traversal
  if (PATH_TRAVERSAL_PATTERN.test(fullTarget)) {
    reportThreatAsync(req, {
      severity: "HIGH",
      status: "BLOCKED",
      detectedActivity: "Possible directory / path traversal attempt",
      sourceIp: clientIp,
      affectedEndpoint: pathname,
      detectionReason:
        "Traversal sequences (../ or encoded %2e%2e) detected in request URL.",
      recommendedAction:
        "Verify server logs and monitor source IP for follow-up exploitation attempts.",
    });
    return new NextResponse("Bad Request", { status: 400 });
  }

  // 3. SQL Injection pattern in query parameters
  if (search && SQLI_PATTERN.test(decodeURIComponent(search))) {
    reportThreatAsync(req, {
      severity: "HIGH",
      status: "BLOCKED",
      detectedActivity: "Possible SQL injection payload in URL query",
      sourceIp: clientIp,
      affectedEndpoint: pathname,
      detectionReason:
        "SQL injection signature matched in query string parameters.",
      recommendedAction:
        "Inspect source IP activity and verify WAF rules remain enabled.",
    });
    return new NextResponse("Forbidden", { status: 403 });
  }

  // 4. XSS pattern in query parameters
  if (search && XSS_PATTERN.test(decodeURIComponent(search))) {
    reportThreatAsync(req, {
      severity: "HIGH",
      status: "BLOCKED",
      detectedActivity: "Possible Cross-Site Scripting (XSS) payload in URL",
      sourceIp: clientIp,
      affectedEndpoint: pathname,
      detectionReason:
        "Script injection or inline event-handler pattern detected in query string.",
      recommendedAction:
        "Review CSP violation reports and monitor source IP.",
    });
    return new NextResponse("Forbidden", { status: 403 });
  }

  // 5. Rate limiting on API routes
  if (pathname.startsWith("/api/")) {
    const now = Date.now();
    const recent = (apiRateTracker.get(clientIp) ?? []).filter(
      (ts) => now - ts <= RATE_LIMIT_WINDOW_MS
    );

    if (recent.length >= API_MAX_REQUESTS_PER_MIN) {
      reportThreatAsync(req, {
        severity: "MEDIUM",
        status: "BLOCKED",
        detectedActivity: "API rate limit exceeded",
        sourceIp: clientIp,
        affectedEndpoint: pathname,
        detectionReason: `Exceeded ${API_MAX_REQUESTS_PER_MIN} API requests per minute from single IP.`,
        recommendedAction:
          "Monitor for automated bot scraping or DDoS bursts; apply WAF rate limit if persistent.",
      });
      return new NextResponse("Too Many Requests", {
        status: 429,
        headers: { "Retry-After": "60" },
      });
    }

    apiRateTracker.set(clientIp, [...recent, now]);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
