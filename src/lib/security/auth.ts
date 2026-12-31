import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_SESSION_COOKIE = "rva_sec_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

type LoginAttemptState = {
  count: number;
  firstAttemptAt: number;
  lockedUntil?: number;
};

const loginAttempts = new Map<string, LoginAttemptState>();

function getSessionSecret(): string {
  return (
    process.env.SESSION_SECRET ||
    process.env.ADMIN_PASSWORD_HASH ||
    process.env.ADMIN_PASSWORD ||
    "ephemeral-unconfigured-secret-change-in-vercel"
  );
}

export function isAdminAuthConfigured(): boolean {
  return Boolean(
    process.env.ADMIN_PASSWORD_HASH || process.env.ADMIN_PASSWORD
  );
}

export function checkLoginRateLimit(ip: string): {
  allowed: boolean;
  remainingAttempts: number;
  retryAfterSeconds?: number;
} {
  const now = Date.now();
  const state = loginAttempts.get(ip);
  if (!state) {
    return { allowed: true, remainingAttempts: MAX_FAILED_ATTEMPTS };
  }

  if (state.lockedUntil && now < state.lockedUntil) {
    return {
      allowed: false,
      remainingAttempts: 0,
      retryAfterSeconds: Math.ceil((state.lockedUntil - now) / 1000),
    };
  }

  if (now - state.firstAttemptAt > LOCKOUT_WINDOW_MS) {
    loginAttempts.delete(ip);
    return { allowed: true, remainingAttempts: MAX_FAILED_ATTEMPTS };
  }

  return {
    allowed: state.count < MAX_FAILED_ATTEMPTS,
    remainingAttempts: Math.max(0, MAX_FAILED_ATTEMPTS - state.count),
  };
}

export function recordFailedLogin(ip: string): {
  count: number;
  locked: boolean;
} {
  const now = Date.now();
  const existing = loginAttempts.get(ip);

  if (!existing || now - existing.firstAttemptAt > LOCKOUT_WINDOW_MS) {
    loginAttempts.set(ip, { count: 1, firstAttemptAt: now });
    return { count: 1, locked: false };
  }

  const nextCount = existing.count + 1;
  const locked = nextCount >= MAX_FAILED_ATTEMPTS;
  loginAttempts.set(ip, {
    count: nextCount,
    firstAttemptAt: existing.firstAttemptAt,
    ...(locked ? { lockedUntil: now + LOCKOUT_WINDOW_MS } : {}),
  });

  return { count: nextCount, locked };
}

export function clearFailedLogins(ip: string) {
  loginAttempts.delete(ip);
}

export function verifyAdminCredentials(
  username: string,
  password: string
): boolean {
  const expectedUsername = process.env.ADMIN_USERNAME || "admin";
  if (username.trim() !== expectedUsername) {
    return false;
  }

  // Preferred: salted scrypt hash in format "scrypt:<saltHex>:<hashHex>"
  const storedHash = process.env.ADMIN_PASSWORD_HASH;
  if (storedHash && storedHash.startsWith("scrypt:")) {
    const parts = storedHash.split(":");
    if (parts.length !== 3) return false;
    const [, saltHex, hashHex] = parts;
    const derived = crypto.scryptSync(password, Buffer.from(saltHex, "hex"), 64);
    const expected = Buffer.from(hashHex, "hex");
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  }

  // Fallback: constant-time SHA-256 comparison against ADMIN_PASSWORD env var
  const configuredPassword = process.env.ADMIN_PASSWORD;
  if (!configuredPassword) {
    return false;
  }

  const providedDigest = crypto
    .createHash("sha256")
    .update(password)
    .digest();
  const expectedDigest = crypto
    .createHash("sha256")
    .update(configuredPassword)
    .digest();

  return crypto.timingSafeEqual(providedDigest, expectedDigest);
}

export function createSessionToken(username: string): string {
  const payload = Buffer.from(
    JSON.stringify({
      sub: username,
      role: "security_admin",
      exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
    })
  ).toString("base64url");

  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");

  return `${payload}.${sig}`;
}

export function verifySessionToken(
  token: string | undefined
): { sub: string; role: string; exp: number } | null {
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (
    sigBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as { sub: string; role: string; exp: number };
    if (parsed.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function getAuthenticatedAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  return verifySessionToken(token);
}

export function getInternalSecurityToken(): string {
  return crypto
    .createHash("sha256")
    .update(`internal:${getSessionSecret()}`)
    .digest("hex")
    .slice(0, 32);
}
