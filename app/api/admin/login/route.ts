import { NextRequest, NextResponse } from "next/server";
import {
  verifyAdminCredentials,
  PRIMARY_ADMIN_EMAIL,
} from "@/lib/security";
import {
  requestAdminOtp,
  sendSecurityAlertEmail,
  checkPersistentLoginLock,
  recordPersistentFailedLogin,
  resetPersistentLoginLock,
  formatLockDuration,
  MAX_LOGIN_FAILED_ATTEMPTS,
} from "@/lib/otp";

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

    // 1. Check persistent 24-hour lockout (survives serverless restarts)
    const lockState = await checkPersistentLoginLock(ip);
    if (lockState.locked) {
      return NextResponse.json(
        {
          success: false,
          requiresOtp: false,
          locked: true,
          lockedUntil: lockState.lockedUntil,
          lockoutSeconds: lockState.lockoutSeconds,
          remainingAttempts: 0,
          error: `Login is locked for 24 hours due to ${MAX_LOGIN_FAILED_ATTEMPTS} failed attempts. Try again after ${
            lockState.remainingText || "24 hours"
          }.`,
        },
        { status: 429 }
      );
    }

    // 2. Require both email and password — NEVER send OTP on missing credentials
    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          requiresOtp: false,
          remainingAttempts: lockState.remainingAttempts,
          error: "Please enter both your authorized email and password.",
        },
        { status: 400 }
      );
    }

    // 3. Validate credentials
    const isValid = verifyAdminCredentials(email, password);

    if (!isValid) {
      const failInfo = await recordPersistentFailedLogin(ip);

      // Send ONLY a security alert email (NO OTP!)
      const alertResult = await sendSecurityAlertEmail({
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
            requiresOtp: false,
            alertSent: alertResult.ok,
            locked: true,
            lockedUntil: failInfo.lockedUntil,
            lockoutSeconds: failInfo.lockoutSeconds,
            remainingAttempts: 0,
            error: `4 wrong attempts reached. Login for ${portalName} is now locked for 24 hours. Try again after ${formatLockDuration(
              (failInfo.lockoutSeconds || 86400) * 1000
            )}.`,
          },
          { status: 429 }
        );
      }

      return NextResponse.json(
        {
          success: false,
          requiresOtp: false,
          alertSent: alertResult.ok,
          remainingAttempts: failInfo.remainingAttempts,
          error: `Invalid email or password. ${failInfo.remainingAttempts} attempt(s) left before 24-hour lock.`,
        },
        { status: 401 }
      );
    }

    // 4. Credentials valid -> Reset failure counter & send 6-digit login OTP
    await resetPersistentLoginLock(ip);

    const otpResult = await requestAdminOtp({
      email: PRIMARY_ADMIN_EMAIL,
      ip,
      originUrl,
      userAgent,
      reason: "authorized_credentials",
      attemptedEmail: email,
      portalName,
    });

    if (!otpResult.success) {
      return NextResponse.json(
        {
          success: false,
          requiresOtp: false,
          cooldownSeconds: otpResult.cooldownSeconds,
          error:
            otpResult.error ||
            "Password verified, but OTP could not be sent. Check GMAIL_APP_PASSWORD or RESEND_API_KEY in Vercel.",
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
        `Password verified! Enter the OTP sent to ${PRIMARY_ADMIN_EMAIL} to open ${portalName}.`,
    });
  } catch (error) {
    console.error("Admin Login Error:", error);
    return NextResponse.json(
      { success: false, error: "Internal authentication error" },
      { status: 500 }
    );
  }
}
