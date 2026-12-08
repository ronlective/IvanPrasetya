import { NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  createSessionToken,
  isUsingDefaultPassword,
  verifyAdminPassword,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { password?: unknown };
    const password = typeof body.password === "string" ? body.password : "";

    if (!verifyAdminPassword(password)) {
      return NextResponse.json(
        { ok: false, error: "Password admin tidak sesuai." },
        { status: 401 }
      );
    }

    const token = createSessionToken();
    const response = NextResponse.json({
      ok: true,
      usingDefaultPassword: isUsingDefaultPassword(),
    });

    response.cookies.set(ADMIN_SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Permintaan login tidak valid." },
      { status: 400 }
    );
  }
}
