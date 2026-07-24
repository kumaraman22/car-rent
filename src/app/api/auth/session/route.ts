import { NextRequest, NextResponse } from "next/server";
import { getCustomerBySession, publicUser, SESSION_COOKIE } from "@/lib/authStore";

export async function GET(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const user = await getCustomerBySession(token);

  if (!user) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  return NextResponse.json({ user: publicUser(user) });
}
