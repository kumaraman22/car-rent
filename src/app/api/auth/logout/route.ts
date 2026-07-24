import { NextRequest, NextResponse } from "next/server";
import { deleteSession, expiredSessionCookie, SESSION_COOKIE } from "@/lib/authStore";

export async function POST(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (token) {
    await deleteSession(token);
  }

  return NextResponse.json(
    { ok: true },
    { headers: { "Set-Cookie": expiredSessionCookie() } },
  );
}
