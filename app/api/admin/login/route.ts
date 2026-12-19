import { NextRequest, NextResponse } from "next/server";
import {
  verifyAdminCredentials,
  checkLoginRateLimit,
  recordFailedLogin,
  resetLoginAttempts,
  PRIMARY_ADMIN_EMAIL,
} from "@/lib/security";
import { requestAdminOtp } from "@/lib/otp";

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "127.0.0.1";
    const userAgent = req.headers.get("user-agent") || "";
    const host = req.headers.get("host") || "balajiprimemedia.in";
    const proto = req.headers.get("x-forwarded-proto") || (host.includes("localhost") ? "http" : "https");
    const originUrl = req.headers.get("origin") || `${proto}://${host}`;

    const body = await req.json().catch(() => ({}));
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    const identifier = `${ip}:${email || "anonymous"}`;

    // 1. Check brute-force lock
    const rateCheck = checkLoginRateLimit(identifier);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: `Too many failed login attempts. Access is locked for ${Math.ceil(
            (rateCheck.lockoutSeconds || 900) / 60
          )} minute(s).`,
          locked: true,
          lockoutSeconds: rateCheck.lockoutSeconds,
        },
        { status: 429 }
      );
    }

    // 2. If email or password missing -> notify owner + require OTP confirmation
    if (!email || !password) {
      const alertOtp = await requestAdminOtp({
        ip,
        originUrl,
        userAgent,
        reason: "passwordless_or_missing",
        attemptedEmail: email || undefined,
      });

      return NextResponse.json(
        {
          success: false,
          requiresOtp: alertOtp.success,
          alertSent: alertOtp.success,
          mode: alertOtp.mode,
          cooldownSeconds: alertOtp.cooldownSeconds,
          message: alertOtp.success ? alertOtp.message : undefined,
          error: alertOtp.success ? undefined : alertOtp.error,
        },
        { status: alertOtp.success ? 200 : alertOtp.status }
      );
    }

    // 3. Validate credentials (email + NehaS@0906)
    const isValid = verifyAdminCredentials(email, password);

    if (!isValid) {
      const failInfo = recordFailedLogin(identifier);
      const alertOtp = await requestAdminOtp({
        ip,
        originUrl,
        userAgent,
        reason: "invalid_credentials",
        attemptedEmail: email,
      });

      if (failInfo.isLocked) {
        return NextResponse.json(
          {
            success: false,
            error:
              "Too many invalid attempts. Access has been temporarily locked for 15 minutes.",
            locked: true,
            remainingAttempts: 0,
          },
          { status: 429 }
        );
      }

      return NextResponse.json(
        {
          success: false,
          requiresOtp: alertOtp.success,
          alertSent: alertOtp.success,
          mode: alertOtp.mode,
          error: alertOtp.success
            ? `Invalid email or password (${failInfo.remainingAttempts} attempt(s) left). Security alert & confirmation OTP sent to ${PRIMARY_ADMIN_EMAIL}.`
            : `Invalid email or password (${failInfo.remainingAttempts} attempt(s) left). Attempt logged, but email alert failed: ${
                alertOtp.error || "Configure GMAIL_APP_PASSWORD in Vercel."
              }`,
          remainingAttempts: failInfo.remainingAttempts,
        },
        { status: 401 }
      );
    }

    // 4. Credentials valid -> STRICTLY require 2-Step OTP verification before opening /Radhe!
    resetLoginAttempts(identifier);

    const otpResult = await requestAdminOtp({
      email: PRIMARY_ADMIN_EMAIL,
      ip,
      originUrl,
      userAgent,
      reason: "authorized_credentials",
      attemptedEmail: email,
    });

    if (!otpResult.success) {
      return NextResponse.json(
        {
          success: false,
          requiresOtp: false,
          cooldownSeconds: otpResult.cooldownSeconds,
          error:
            otpResult.error ||
            "Password verified, but OTP could not be sent. Add GMAIL_APP_PASSWORD, RESEND_API_KEY, WHATSAPP_ACCESS_TOKEN, or an active SUPABASE_URL in Vercel.",
        },
        { status: otpResult.status || 503 }
      );
    }

    return NextResponse.json({
      success: true,
      requiresOtp: true,
      mode: otpResult.mode,
      user: PRIMARY_ADMIN_EMAIL,
      message:
        otpResult.message ||
        `Password verified! Enter the OTP sent to ${PRIMARY_ADMIN_EMAIL} to open Radhe.`,
    });
  } catch (error) {
    console.error("Admin Login Error:", error);
    return NextResponse.json(
      { success: false, error: "Internal authentication error" },
      { status: 500 }
    );
  }
}
