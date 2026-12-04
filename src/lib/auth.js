import { cookies } from "next/headers";
import crypto from "crypto";

const COOKIE_NAME = "admin_session";
// The admin password doubles as the HMAC secret for session tokens. There is
// deliberately NO fallback: with ADMIN_PASSWORD unset nobody can log in and no
// token validates (the repository is public, a default would be public too).
const SECRET = process.env.ADMIN_PASSWORD || "";

function makeToken() {
  const ts = Date.now().toString();
  const hmac = crypto.createHmac("sha256", SECRET).update(ts).digest("hex");
  return `${ts}.${hmac}`;
}

function safeEqual(a, b) {
  const ba = Buffer.from(String(a)), bb = Buffer.from(String(b));
  return ba.length === bb.length && crypto.timingSafeEqual(ba, bb);
}

function validateToken(token) {
  if (!SECRET) return false;
  const [ts, hmac] = token.split(".");
  if (!ts || !hmac) return false;
  const expected = crypto.createHmac("sha256", SECRET).update(ts).digest("hex");
  if (!safeEqual(hmac, expected)) return false;
  return Date.now() - parseInt(ts, 10) < 24 * 60 * 60 * 1000;
}

// Password check for the login routes: constant-time, false when unset.
export function checkPassword(password) {
  if (!SECRET || typeof password !== "string") return false;
  return safeEqual(password, SECRET);
}

// Small in-memory login throttle (per serverless instance): 8 failed attempts
// per IP, then a 15-minute lock. Not a full rate limiter, but it turns a
// password-guessing loop into a crawl.
const attempts = new Map();
export function loginAllowed(ip) {
  const now = Date.now();
  const a = attempts.get(ip);
  if (a && a.until > now) return false;
  return true;
}
export function recordFailure(ip) {
  const now = Date.now();
  const a = attempts.get(ip) || { n: 0, until: 0 };
  a.n += 1;
  if (a.n >= 8) { a.until = now + 15 * 60 * 1000; a.n = 0; }
  attempts.set(ip, a);
  if (attempts.size > 5000) attempts.clear();
}
export function clientIp(request) {
  return (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
}

export async function verifySession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return false;
  return validateToken(token);
}

export async function createSession() {
  if (!SECRET) throw new Error("ADMIN_PASSWORD is not set");
  return makeToken();
}

export const SESSION_COOKIE_NAME = COOKIE_NAME;
