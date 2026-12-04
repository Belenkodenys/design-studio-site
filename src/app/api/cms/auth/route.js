import { NextResponse } from 'next/server'
import { createSession, verifySession, SESSION_COOKIE_NAME, checkPassword, loginAllowed, recordFailure, clientIp } from '@/lib/auth'

// POST - Login (same HMAC session as /api/panel; no default password)
export async function POST(request) {
  const ip = clientIp(request)
  if (!loginAllowed(ip)) return NextResponse.json({ error: 'Too many attempts, try again in 15 minutes' }, { status: 429 })
  try {
    const { password } = await request.json()
    if (checkPassword(password)) {
      const token = await createSession()
      const res = NextResponse.json({ success: true })
      res.cookies.set(SESSION_COOKIE_NAME, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24,
        path: '/'
      })
      return res
    }
    recordFailure(ip)
    return NextResponse.json({ error: 'Invalid password' }, { status: 401 })
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

// DELETE - Logout
export async function DELETE() {
  const res = NextResponse.json({ success: true })
  res.cookies.delete(SESSION_COOKIE_NAME)
  return res
}

// GET - Check session
export async function GET() {
  return NextResponse.json({ authenticated: await verifySession() })
}
