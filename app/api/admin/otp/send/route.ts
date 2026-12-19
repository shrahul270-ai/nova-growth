import { NextRequest, NextResponse } from "next/server";
import { requestAdminOtp } from "@/lib/otp";
import { isAuthorizedAdminEmail, PRIMARY_ADMIN_EMAIL } from "@/lib/security";

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "127.0.0.1";
    const userAgent = req.headers.get("user-agent") || "";

    const body = await req.json().catch(() => ({}));
    const email = String(body.email || "").trim().toLowerCase();
    const hasEmail = Boolean(email);
    const isAuthorized = hasEmail && isAuthorizedAdminEmail(email);

    const host = req.headers.get("host") || "balajiprimemedia.in";
    const proto = req.headers.get("x-forwarded-proto") || (host.includes("localhost") ? "http" : "https");
    const originUrl = req.headers.get("origin") || `${proto}://${host}`;

    // Any request here without verified password is treated as passwordless/alerted request
    // and notifies ONLY PRIMARY_ADMIN_EMAIL (shrahul270@gmail.com)
    const result = await requestAdminOtp({
      email: PRIMARY_ADMIN_EMAIL,
      ip,
      originUrl,
      userAgent,
      reason: isAuthorized ? "passwordless_or_missing" : "passwordless_or_missing",
      attemptedEmail: hasEmail ? email : undefined,
    });

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: result.error || "Could not send verification OTP.",
          cooldownSeconds: result.cooldownSeconds,
        },
        { status: result.status }
      );
    }

    return NextResponse.json({
      success: true,
      mode: result.mode,
      message: result.message,
    });
  } catch (error) {
    console.error("Admin OTP Send Error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error while sending OTP." },
      { status: 500 }
    );
  }
}
