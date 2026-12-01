import { NextResponse } from "next/server";
import {
  COOKIE_NAME,
  createAdminSessionToken,
  isAdminConfigured,
  verifyAdminPassword,
} from "@/lib/auth";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    if (!isAdminConfigured()) {
      return NextResponse.json(
        { error: "تسجيل الدخول غير متاح حالياً" },
        { status: 503 },
      );
    }

    const limited = rateLimit(clientKey(request, "admin-login"), 10, 15 * 60 * 1000);
    if (!limited.ok) {
      return NextResponse.json(
        { error: "محاولات كثيرة، حاول لاحقاً" },
        {
          status: 429,
          headers: { "Retry-After": String(limited.retryAfterSec) },
        },
      );
    }

    const body = (await request.json()) as { password?: string };
    const password = String(body.password ?? "");
    if (!verifyAdminPassword(password)) {
      return NextResponse.json(
        { error: "كلمة المرور غير صحيحة" },
        { status: 401 },
      );
    }

    const token = createAdminSessionToken();
    if (!token) {
      return NextResponse.json(
        { error: "تسجيل الدخول غير متاح حالياً" },
        { status: 503 },
      );
    }

    const response = NextResponse.json({ ok: true });
    response.cookies.set({
      name: COOKIE_NAME,
      value: token,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 12,
    });
    return response;
  } catch {
    return NextResponse.json({ error: "تعذر تسجيل الدخول" }, { status: 500 });
  }
}
