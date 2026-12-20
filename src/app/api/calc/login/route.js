import { NextResponse } from "next/server";
import { calcPasswordOk, calcToken, CALC_COOKIE } from "../../../../lib/calc-gate";
import { loginAllowed, recordFailure, clientIp } from "../../../../lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  const ip = clientIp(request);
  const form = await request.formData();
  const password = form.get("password");
  const url = new URL("/calc", request.url);
  if (!loginAllowed(ip) || !calcPasswordOk(password)) {
    recordFailure(ip);
    url.searchParams.set("e", "1");
    return NextResponse.redirect(url, 303);
  }
  const res = NextResponse.redirect(url, 303);
  res.cookies.set(CALC_COOKIE, calcToken(), {
    httpOnly: true, secure: true, sameSite: "lax", path: "/calc", maxAge: 30 * 24 * 60 * 60,
  });
  return res;
}

export async function DELETE(request) {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(CALC_COOKIE, "", { path: "/calc", maxAge: 0 });
  return res;
}
