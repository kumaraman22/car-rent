import { NextRequest, NextResponse } from "next/server";
import { authenticateCustomer, createSession, publicUser, sessionCookie } from "@/lib/authStore";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const user = await authenticateCustomer(String(body.email || ""), String(body.password || ""));

  if (!user) {
    return NextResponse.json({ message: "Invalid email or password." }, { status: 401 });
  }

  const token = await createSession(user.id);
  return NextResponse.json(
    { user: publicUser(user) },
    { headers: { "Set-Cookie": sessionCookie(token) } },
  );
}
