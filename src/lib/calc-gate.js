import { cookies } from "next/headers";
import crypto from "crypto";

// Access gate for the private /calc page. The password lives only in the
// CALC_PASSWORD environment variable (the repository is public) and doubles as
// the HMAC secret of the session cookie. Unset → nobody gets in.
export const CALC_COOKIE = "calc_session";
const SECRET = process.env.CALC_PASSWORD || "";
const TTL = 30 * 24 * 60 * 60 * 1000; // 30 days

function safeEqual(a, b) {
  const ba = Buffer.from(String(a)), bb = Buffer.from(String(b));
  return ba.length === bb.length && crypto.timingSafeEqual(ba, bb);
}

export function calcPasswordOk(password) {
  if (!SECRET || typeof password !== "string") return false;
  return safeEqual(password, SECRET);
}

export function calcToken() {
  const ts = Date.now().toString();
  return `${ts}.${crypto.createHmac("sha256", SECRET).update(ts).digest("hex")}`;
}

export async function calcSessionOk() {
  if (!SECRET) return false;
  const store = await cookies();
  const token = store.get(CALC_COOKIE)?.value || "";
  const [ts, hmac] = token.split(".");
  if (!ts || !hmac) return false;
  const expected = crypto.createHmac("sha256", SECRET).update(ts).digest("hex");
  if (!safeEqual(hmac, expected)) return false;
  return Date.now() - parseInt(ts, 10) < TTL;
}

export const calcConfigured = () => Boolean(SECRET);
