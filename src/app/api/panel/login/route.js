import { NextResponse } from "next/server";
import { createSession, SESSION_COOKIE_NAME, checkPassword, loginAllowed, recordFailure, clientIp } from "@/lib/auth";

export async function POST(request) {
  const ip = clientIp(request);
  if (!loginAllowed(ip)) {
    return NextResponse.json({ error: "Слишком много попыток. Попробуйте через 15 минут." }, { status: 429 });
  }
  let password = "";
  try { ({ password } = await request.json()); } catch {}
  if (!checkPassword(password)) {
    recordFailure(ip);
    return NextResponse.json({ error: "Неверный пароль" }, { status: 401 });
  }
  const token = await createSession();
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true, path: "/", maxAge: 86400, sameSite: "lax", secure: process.env.NODE_ENV === "production",
  });
  return res;
}
