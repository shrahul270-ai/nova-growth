import { NextRequest, NextResponse } from "next/server";
import {
  requestAdminOtp,
  sendSecurityAlertEmail,
  checkPersistentLoginLock,
  recordPersistentFailedLogin,
  resetPersistentLoginLock,
  MAX_LOGIN_FAILED_ATTEMPTS,
} from "@/lib/otp";
import { verifyAdminCredentials, PRIMARY_ADMIN_EMAIL } from "@/lib/security";

function getPortalName(raw: unknown): "Radhe" | "Swami Ji" {
  const s = String(raw || "").trim().toLowerCase();
  return s.includes("swami") ? "Swami Ji" : "Radhe";
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "127.0.0.1";
    const userAgent = req.headers.get("user-agent") || "";
    const host = req.headers.get("host") || "balajiprimemedia.in";
    const proto =
      req.headers.get("x-forwarded-proto") || (host.includes("localhost") ? "http" : "https");
    const originUrl = req.headers.get("origin") || `${proto}://${host}`;

    const body = await req.json().catch(() => ({}));
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const portalName = getPortalName(body.portalName);

    // 1. Enforce 24-hour lockout
    const lockState = await checkPersistentLoginLock(ip);
    if (lockState.locked) {
      return NextResponse.json(
        {
          success: false,
          locked: true,
          lockedUntil: lockState.lockedUntil,
          lockoutSeconds: lockState.lockoutSeconds,
          error: `Login is locked for 24 hours due to ${MAX_LOGIN_FAILED_ATTEMPTS} failed attempts. Try again after ${
            lockState.remainingText || "24 hours"
          }.`,
        },
        { status: 429 }
      );
    }

    // 2. OTP is STRICTLY sent only after valid email + password verification
    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          error: "Valid email and password are required to receive an OTP.",
        },
        { status: 400 }
      );
    }

    if (!verifyAdminCredentials(email, password)) {
      const failInfo = await recordPersistentFailedLogin(ip);
      await sendSecurityAlertEmail({
        portalName,
        ip,
        attemptedEmail: email,
        userAgent,
        failedAttempts: failInfo.attempts,
        maxAttempts: MAX_LOGIN_FAILED_ATTEMPTS,
        isLocked: failInfo.isLocked,
      });

      if (failInfo.isLocked) {
        return NextResponse.json(
          {
            success: false,
            locked: true,
            lockedUntil: failInfo.lockedUntil,
            lockoutSeconds: failInfo.lockoutSeconds,
            remainingAttempts: 0,
            error: "4 wrong attempts reached. Login is now locked for 24 hours.",
          },
          { status: 429 }
        );
      }

      return NextResponse.json(
        {
          success: false,
          remainingAttempts: failInfo.remainingAttempts,
          error: `Invalid email or password. ${failInfo.remainingAttempts} attempt(s) left before 24-hour lock.`,
        },
        { status: 401 }
      );
    }

    await resetPersistentLoginLock(ip);

    const result = await requestAdminOtp({
      email: PRIMARY_ADMIN_EMAIL,
      ip,
      originUrl,
      userAgent,
      reason: "authorized_credentials",
      attemptedEmail: email,
      portalName,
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
