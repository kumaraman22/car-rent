import { NextRequest, NextResponse } from "next/server";
import { createCustomer, createSession, publicUser, sessionCookie } from "@/lib/authStore";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const user = await createCustomer({
      name: String(body.name || ""),
      email: String(body.email || ""),
      phone: String(body.phone || ""),
      password: String(body.password || ""),
    });
    const token = await createSession(user.id);

    return NextResponse.json(
      { user: publicUser(user) },
      { status: 201, headers: { "Set-Cookie": sessionCookie(token) } },
    );
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Unable to create account." },
      { status: 400 },
    );
  }
}
