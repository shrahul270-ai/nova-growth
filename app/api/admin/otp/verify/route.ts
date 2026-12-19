import { NextRequest, NextResponse } from "next/server";
import { verifyAdminOtpChallenge } from "@/lib/otp";
import {
  checkLoginRateLimit,
  recordFailedLogin,
  resetLoginAttempts,
  setAdminSessionCookies,
  PRIMARY_ADMIN_EMAIL,
} from "@/lib/security";

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "127.0.0.1";

    const body = await req.json().catch(() => ({}));
    const rawEmail = body.email ? String(body.email).trim().toLowerCase() : "";
    const otp = body.otp ? String(body.otp).trim() : "";
    const accessToken = body.accessToken ? String(body.accessToken).trim() : "";
    const tokenHash = body.tokenHash ? String(body.tokenHash).trim() : "";
    const type = body.type ? String(body.type).trim() : "";
    const email = rawEmail || PRIMARY_ADMIN_EMAIL;

    const identifier = `${ip}:otp:${email || "token"}`;
    const rateCheck = checkLoginRateLimit(identifier);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          success: false,
          locked: true,
          lockoutSeconds: rateCheck.lockoutSeconds,
          error: `Too many failed verification attempts. Locked for ${Math.ceil(
            (rateCheck.lockoutSeconds || 900) / 60
          )} minute(s).`,
        },
        { status: 429 }
      );
    }

    const result = await verifyAdminOtpChallenge({
      email,
      otp,
      accessToken,
      tokenHash,
      type,
    });

    if (!result.valid || !result.email) {
      recordFailedLogin(identifier);
      return NextResponse.json(
        {
          success: false,
          error: result.error || "Invalid or expired OTP.",
        },
        { status: result.status }
      );
    }

    resetLoginAttempts(identifier);

    const response = NextResponse.json({
      success: true,
      message: "Email OTP verified successfully",
      user: result.email,
    });

    return setAdminSessionCookies(response, result.email);
  } catch (error) {
    console.error("Admin OTP Verify Error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error while verifying OTP." },
      { status: 500 }
    );
  }
}
