import crypto from "crypto";
import nodemailer from "nodemailer";
import { getNeonPool, initNeonTables } from "./neon";
import { supabase, isSupabaseConfigured } from "./supabase";
import {
  getSessionSecret,
  isAuthorizedAdminEmail,
  PRIMARY_ADMIN_EMAIL,
} from "./security";

interface StoredOtpChallenge {
  id: string;
  email: string;
  otpHash: string;
  expiresAt: number;
  attempts: number;
  used: boolean;
  createdAt: number;
}

const memoryOtpStore = new Map<string, StoredOtpChallenge>();
const otpSendCooldowns = new Map<string, { lastSentAt: number; windowStart: number; count: number }>();

const OTP_TTL_MS = 10 * 60 * 1000; // 10 minutes
const OTP_MAX_ATTEMPTS = 5;
const OTP_RESEND_COOLDOWN_MS = 45 * 1000; // 45 seconds
const OTP_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const OTP_MAX_SENDS_PER_WINDOW = 8;

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function hashOtp(email: string, otp: string): string {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(`${normalizeEmail(email)}:${otp.trim()}`)
    .digest("hex");
}

function otpAdminDataKey(email: string): string {
  const emailHash = crypto.createHash("sha256").update(normalizeEmail(email)).digest("hex").slice(0, 16);
  return `admin_otp_${emailHash}`;
}

async function ensureOtpTable(): Promise<boolean> {
  const pool = await getNeonPool();
  if (!pool) return false;
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS admin_otp_codes (
        id VARCHAR(255) PRIMARY KEY,
        email VARCHAR(255) NOT NULL,
        "otpHash" VARCHAR(255) NOT NULL,
        "expiresAt" BIGINT NOT NULL,
        attempts INT DEFAULT 0,
        used BOOLEAN DEFAULT FALSE,
        "createdAt" BIGINT NOT NULL
      );
    `);
    return true;
  } catch (err) {
    console.warn("[OTP] Neon table init skipped:", err);
    return false;
  }
}

async function saveOtpChallenge(challenge: StoredOtpChallenge): Promise<void> {
  const cleanEmail = normalizeEmail(challenge.email);
  memoryOtpStore.set(cleanEmail, challenge);

  // Persist to Neon Postgres if available
  try {
    const pool = await getNeonPool();
    if (pool && (await ensureOtpTable())) {
      await pool.query(`UPDATE admin_otp_codes SET used = TRUE WHERE email = $1 AND used = FALSE`, [
        cleanEmail,
      ]);
      await pool.query(
        `INSERT INTO admin_otp_codes (id, email, "otpHash", "expiresAt", attempts, used, "createdAt")
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [
          challenge.id,
          cleanEmail,
          challenge.otpHash,
          challenge.expiresAt,
          challenge.attempts,
          challenge.used,
          challenge.createdAt,
        ]
      );
    }
  } catch (err) {
    console.warn("[OTP] Neon save failed:", err);
  }

  // Also persist to Supabase admin_data as serverless backup
  if (isSupabaseConfigured && supabase) {
    try {
      const key = otpAdminDataKey(cleanEmail);
      await supabase.from("admin_data").upsert(
        {
          id: key,
          key,
          category: "security",
          title: "Admin OTP Challenge",
          description: "Hashed ephemeral OTP verification challenge",
          data: challenge,
          author: cleanEmail,
          status: "active",
          isDeleted: false,
        },
        { onConflict: "key" }
      );
    } catch (err) {
      console.warn("[OTP] Supabase backup save failed:", err);
    }
  }
}

async function loadLatestOtpChallenge(email: string): Promise<StoredOtpChallenge | null> {
  const cleanEmail = normalizeEmail(email);

  // 1. Try Neon Postgres
  try {
    const pool = await getNeonPool();
    if (pool && (await ensureOtpTable())) {
      const res = await pool.query(
        `SELECT id, email, "otpHash", "expiresAt", attempts, used, "createdAt"
         FROM admin_otp_codes
         WHERE email = $1 AND used = FALSE
         ORDER BY "createdAt" DESC
         LIMIT 1`,
        [cleanEmail]
      );
      if (res.rows.length > 0) {
        const row = res.rows[0];
        return {
          id: row.id,
          email: row.email,
          otpHash: row.otpHash,
          expiresAt: Number(row.expiresAt),
          attempts: Number(row.attempts || 0),
          used: Boolean(row.used),
          createdAt: Number(row.createdAt),
        };
      }
    }
  } catch (err) {
    console.warn("[OTP] Neon load failed:", err);
  }

  // 2. Try Supabase admin_data
  if (isSupabaseConfigured && supabase) {
    try {
      const key = otpAdminDataKey(cleanEmail);
      const { data } = await supabase
        .from("admin_data")
        .select("data")
        .eq("key", key)
        .limit(1)
        .maybeSingle();
      if (data?.data && !data.data.used) {
        return data.data as StoredOtpChallenge;
      }
    } catch (err) {
      console.warn("[OTP] Supabase load failed:", err);
    }
  }

  // 3. Fallback to in-memory store
  const mem = memoryOtpStore.get(cleanEmail);
  return mem && !mem.used ? mem : null;
}

async function updateOtpChallenge(challenge: StoredOtpChallenge): Promise<void> {
  const cleanEmail = normalizeEmail(challenge.email);
  memoryOtpStore.set(cleanEmail, challenge);

  try {
    const pool = await getNeonPool();
    if (pool && (await ensureOtpTable())) {
      await pool.query(
        `UPDATE admin_otp_codes SET attempts = $1, used = $2 WHERE id = $3`,
        [challenge.attempts, challenge.used, challenge.id]
      );
    }
  } catch (err) {
    console.warn("[OTP] Neon update failed:", err);
  }

  if (isSupabaseConfigured && supabase) {
    try {
      const key = otpAdminDataKey(cleanEmail);
      await supabase
        .from("admin_data")
        .update({ data: challenge })
        .eq("key", key);
    } catch (err) {
      console.warn("[OTP] Supabase update failed:", err);
    }
  }
}

export type OtpAccessReason =
  | "authorized_credentials"
  | "passwordless_or_missing"
  | "invalid_credentials";

function buildOtpEmailHtml(params: {
  otp: string;
  reason: OtpAccessReason;
  ip: string;
  attemptedEmail?: string;
  userAgent?: string;
}): string {
  const { otp, reason, ip, attemptedEmail, userAgent } = params;
  const isSecurityAlert = reason !== "authorized_credentials";
  const timestampIST = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "medium",
  });

  const heading = isSecurityAlert
    ? "Someone wants to open your Radhe page"
    : "Confirm OTP to Open Radhe Portal";

  const subCopy =
    reason === "passwordless_or_missing"
      ? `Someone tried to open your <strong>/Radhe</strong> admin portal <strong>without entering valid email or password</strong>. Confirm the 6-digit OTP below ONLY if you authorized this request:`
      : reason === "invalid_credentials"
      ? `Someone tried to open your <strong>/Radhe</strong> admin portal with <strong>incorrect credentials</strong>${
          attemptedEmail ? ` (entered email: <code>${attemptedEmail}</code>)` : ""
        }. Your portal stays locked unless this OTP is confirmed:`
      : `Your authorized credentials (<strong>${PRIMARY_ADMIN_EMAIL}</strong>) were verified. Confirm this 6-digit OTP to finish signing in to your <strong>/Radhe</strong> portal:`;

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 520px; margin: 0 auto; padding: 28px; background: #0f172a; color: #f8fafc; border-radius: 16px; border: 1px solid ${
      isSecurityAlert ? "#f43f5e" : "#1e293b"
    };">
      <div style="font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: ${
        isSecurityAlert ? "#fb7185" : "#818cf8"
      }; font-weight: 800;">
        ${isSecurityAlert ? "🚨 SECURITY ALERT • BALAJI PRIME MEDIA" : "🔐 2-STEP VERIFICATION • BALAJI PRIME MEDIA"}
      </div>
      <h2 style="margin: 10px 0 8px; font-size: 22px; color: #ffffff;">
        ${heading}
      </h2>
      <p style="margin: 0 0 18px; font-size: 14px; color: #cbd5e1; line-height: 1.55;">
        ${subCopy}
      </p>
      <div style="background: #090d16; border: 1px solid #334155; border-radius: 12px; padding: 18px; text-align: center; margin-bottom: 18px;">
        <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; color: #94a3b8; margin-bottom: 6px;">
          Confirmation OTP Code
        </div>
        <span style="font-size: 32px; font-weight: 900; letter-spacing: 8px; color: #34d399; font-family: monospace;">
          ${otp}
        </span>
      </div>
      <div style="background: #111827; border: 1px solid #1f2937; border-radius: 10px; padding: 12px 14px; margin-bottom: 16px; font-size: 12px; color: #94a3b8; line-height: 1.6;">
        <div><strong>Time (IST):</strong> ${timestampIST}</div>
        <div><strong>Client IP:</strong> ${ip || "Unknown"}</div>
        ${attemptedEmail ? `<div><strong>Entered Email:</strong> ${attemptedEmail}</div>` : ""}
        ${userAgent ? `<div style="word-break: break-word;"><strong>Device:</strong> ${userAgent.slice(0, 140)}</div>` : ""}
      </div>
      <p style="margin: 0; font-size: 12px; color: #94a3b8; line-height: 1.5;">
        This OTP expires in <strong>10 minutes</strong> and works once. If you did not try to open Radhe, do NOT share this OTP — your dashboard remains completely locked.
      </p>
    </div>
  `;
}

function buildOtpSubject(otp: string, reason: OtpAccessReason): string {
  if (reason !== "authorized_credentials") {
    return `🚨 Security Alert: Someone wants to open your Radhe page (OTP: ${otp})`;
  }
  return `🔐 Radhe Login Verification OTP: ${otp}`;
}

function hasCustomMailerConfigured(): boolean {
  const hasResend = Boolean(process.env.RESEND_API_KEY);
  const hasSmtp = Boolean(
    (process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD) &&
      (process.env.SMTP_USER || process.env.GMAIL_USER || PRIMARY_ADMIN_EMAIL)
  );
  return hasResend || hasSmtp;
}

async function sendViaResend(
  toEmail: string,
  otp: string,
  reason: OtpAccessReason,
  ip: string,
  attemptedEmail?: string,
  userAgent?: string
): Promise<{ ok: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { ok: false, error: "RESEND_API_KEY not configured" };

  try {
    const fromEmail = process.env.RESEND_FROM_EMAIL || "Balaji Prime Media <onboarding@resend.dev>";
    const subject = buildOtpSubject(otp, reason);
    const alertPrefix =
      reason !== "authorized_credentials"
        ? `SECURITY ALERT: Someone wants to open your Radhe page (IP: ${ip}). `
        : "";
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject,
        html: buildOtpEmailHtml({ otp, reason, ip, attemptedEmail, userAgent }),
        text: `${alertPrefix}Your Balaji Prime Media Radhe confirmation OTP is: ${otp}. It expires in 10 minutes.`,
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "Resend API error");
      return { ok: false, error: `Resend error: ${errText}` };
    }
    return { ok: true };
  } catch (err: unknown) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Resend request failed",
    };
  }
}

async function sendViaSmtp(
  toEmail: string,
  otp: string,
  reason: OtpAccessReason,
  ip: string,
  attemptedEmail?: string,
  userAgent?: string
): Promise<{ ok: boolean; error?: string }> {
  const user = (process.env.SMTP_USER || process.env.GMAIL_USER || PRIMARY_ADMIN_EMAIL).trim();
  const rawPass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD || "";
  // Google displays 16-character App Passwords with spaces; strip whitespace so pasted keys work seamlessly
  const pass = rawPass.replace(/\s+/g, "").trim();
  if (!user || !pass) return { ok: false, error: "SMTP credentials not configured" };

  const host = process.env.SMTP_HOST || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT || "465");

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    const subject = buildOtpSubject(otp, reason);
    const alertPrefix =
      reason !== "authorized_credentials"
        ? `SECURITY ALERT: Someone wants to open your Radhe page (IP: ${ip}). `
        : "";

    await transporter.sendMail({
      from: `"Balaji Prime Media" <${user}>`,
      to: toEmail,
      subject,
      html: buildOtpEmailHtml({ otp, reason, ip, attemptedEmail, userAgent }),
      text: `${alertPrefix}Your Balaji Prime Media Radhe confirmation OTP is: ${otp}. It expires in 10 minutes.`,
    });

    return { ok: true };
  } catch (err: unknown) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "SMTP delivery failed",
    };
  }
}

export async function requestAdminOtp(params: {
  email?: string;
  ip: string;
  originUrl: string;
  reason?: OtpAccessReason;
  attemptedEmail?: string;
  userAgent?: string;
}): Promise<{
  success: boolean;
  status: number;
  mode?: "code" | "supabase";
  message?: string;
  error?: string;
  cooldownSeconds?: number;
}> {
  const reason: OtpAccessReason = params.reason || "passwordless_or_missing";
  // Security guarantee: ALL Radhe alerts & OTPs go ONLY to PRIMARY_ADMIN_EMAIL (shrahul270@gmail.com)
  const targetEmail = PRIMARY_ADMIN_EMAIL;
  const attempted = (params.attemptedEmail || params.email || "").trim().toLowerCase();

  const now = Date.now();
  const limitKey = `${params.ip}:${reason === "authorized_credentials" ? "auth" : "alert"}`;
  const limit = otpSendCooldowns.get(limitKey);

  if (limit) {
    const elapsedSinceLast = now - limit.lastSentAt;
    if (reason !== "authorized_credentials" && elapsedSinceLast < OTP_RESEND_COOLDOWN_MS) {
      const cooldownSeconds = Math.ceil((OTP_RESEND_COOLDOWN_MS - elapsedSinceLast) / 1000);
      return {
        success: false,
        status: 429,
        cooldownSeconds,
        error: `Alert & OTP already sent to ${targetEmail}. Please wait ${cooldownSeconds}s before requesting another OTP.`,
      };
    }

    if (now - limit.windowStart <= OTP_WINDOW_MS && limit.count >= OTP_MAX_SENDS_PER_WINDOW) {
      return {
        success: false,
        status: 429,
        error: "Too many OTP requests from this network. Please wait 15 minutes.",
      };
    }
  }

  const updateRateTracker = () => {
    const existing = otpSendCooldowns.get(limitKey);
    if (!existing || now - existing.windowStart > OTP_WINDOW_MS) {
      otpSendCooldowns.set(limitKey, { lastSentAt: now, windowStart: now, count: 1 });
    } else {
      otpSendCooldowns.set(limitKey, {
        lastSentAt: now,
        windowStart: existing.windowStart,
        count: existing.count + 1,
      });
    }
  };

  // Record access/alert log in Neon activity_logs (never pollutes client sales leads)
  try {
    const pool = await getNeonPool();
    if (pool && (await initNeonTables())) {
      await pool.query(
        `INSERT INTO activity_logs (id, timestamp, action, collection, "recordId", summary, metadata)
         VALUES ($1, NOW(), $2, 'admin_security', $3, $4, $5::jsonb)`,
        [
          `SEC-${now}-${crypto.randomBytes(3).toString("hex")}`,
          reason,
          targetEmail,
          reason === "authorized_credentials"
            ? `Radhe password verified; OTP dispatched to ${targetEmail}`
            : `Security Alert: Someone wants to open your Radhe page (${reason})`,
          JSON.stringify({
            ip: params.ip,
            attemptedEmail: attempted || null,
            userAgent: params.userAgent || null,
          }),
        ]
      );
    }
  } catch {
    // Non-blocking audit log
  }

  // Priority 1 & 2: Custom Resend or SMTP delivers exact Security Alert + 6-digit OTP
  if (hasCustomMailerConfigured()) {
    const otp = crypto.randomInt(100000, 1000000).toString();
    const challenge: StoredOtpChallenge = {
      id: `OTP-${now}-${crypto.randomBytes(4).toString("hex")}`,
      email: targetEmail,
      otpHash: hashOtp(targetEmail, otp),
      expiresAt: now + OTP_TTL_MS,
      attempts: 0,
      used: false,
      createdAt: now,
    };

    await saveOtpChallenge(challenge);

    let delivery = await sendViaResend(
      targetEmail,
      otp,
      reason,
      params.ip,
      attempted,
      params.userAgent
    );
    if (!delivery.ok) {
      delivery = await sendViaSmtp(
        targetEmail,
        otp,
        reason,
        params.ip,
        attempted,
        params.userAgent
      );
    }

    if (!delivery.ok) {
      return {
        success: false,
        status: 502,
        error: `Could not send verification email (${delivery.error || "mailer error"}).`,
      };
    }

    updateRateTracker();
    return {
      success: true,
      status: 200,
      mode: "code",
      message:
        reason === "authorized_credentials"
          ? `Password verified! 6-digit confirmation OTP sent to ${targetEmail}.`
          : `Security alert ("Someone wants to open your Radhe page") + confirmation OTP sent to ${targetEmail}.`,
    };
  }

  // Priority 3: Fallback to Supabase Auth Email OTP (always sent ONLY to PRIMARY_ADMIN_EMAIL)
  if (isSupabaseConfigured && supabase) {
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email: targetEmail,
        options: {
          shouldCreateUser: true,
          emailRedirectTo: `${params.originUrl.replace(/\/$/, "")}/Radhe`,
        },
      });

      if (error) {
        return {
          success: false,
          status: 502,
          error:
            "Email OTP could not be sent: GMAIL_APP_PASSWORD or RESEND_API_KEY is not configured in Vercel Environment Variables (and fallback Auth host is unreachable).",
        };
      }

      updateRateTracker();
      return {
        success: true,
        status: 200,
        mode: "supabase",
        message:
          reason === "authorized_credentials"
            ? `Password verified! Verification OTP email sent to ${targetEmail}. Confirm OTP to open Radhe.`
            : `Security verification OTP sent to ${targetEmail}. Confirm OTP from your inbox to open Radhe.`,
      };
    } catch {
      return {
        success: false,
        status: 502,
        error:
          "Email OTP service is not configured on Vercel. Please add GMAIL_APP_PASSWORD (for shrahul270@gmail.com) or RESEND_API_KEY in Vercel Environment Variables.",
      };
    }
  }

  return {
    success: false,
    status: 503,
    error:
      "Email OTP service is not configured on Vercel. Add GMAIL_APP_PASSWORD (for shrahul270@gmail.com) or RESEND_API_KEY to send OTP & security alert emails.",
  };
}

export async function verifyAdminOtpChallenge(params: {
  email?: string;
  otp?: string;
  accessToken?: string;
  tokenHash?: string;
  type?: string;
}): Promise<{ valid: boolean; status: number; email?: string; error?: string }> {
  // Path A: Supabase Magic Link access_token verification
  if (params.accessToken && isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.auth.getUser(params.accessToken);
      const verifiedEmail = data?.user?.email?.trim().toLowerCase();
      if (error || !verifiedEmail) {
        return { valid: false, status: 401, error: "Invalid or expired email verification link." };
      }
      if (!isAuthorizedAdminEmail(verifiedEmail)) {
        return { valid: false, status: 403, error: "Email is not authorized for admin access." };
      }
      return { valid: true, status: 200, email: verifiedEmail };
    } catch {
      return { valid: false, status: 401, error: "Failed to verify email link." };
    }
  }

  // Path B: Supabase token_hash verification
  if (params.tokenHash && isSupabaseConfigured && supabase) {
    try {
      const otpType = (params.type as "magiclink" | "email") || "magiclink";
      const { data, error } = await supabase.auth.verifyOtp({
        token_hash: params.tokenHash,
        type: otpType,
      });
      const verifiedEmail = data?.user?.email?.trim().toLowerCase();
      if (error || !verifiedEmail) {
        return { valid: false, status: 401, error: "Invalid or expired email verification link." };
      }
      if (!isAuthorizedAdminEmail(verifiedEmail)) {
        return { valid: false, status: 403, error: "Email is not authorized for admin access." };
      }
      return { valid: true, status: 200, email: verifiedEmail };
    } catch {
      return { valid: false, status: 401, error: "Failed to verify email token." };
    }
  }

  // Path C: Email + 6-digit OTP verification
  const cleanEmail = normalizeEmail(params.email || "");
  const cleanOtp = (params.otp || "").trim();

  if (!isAuthorizedAdminEmail(cleanEmail)) {
    return { valid: false, status: 403, error: "Unauthorized email address." };
  }

  if (!/^\d{6,8}$/.test(cleanOtp)) {
    return { valid: false, status: 400, error: "Please enter a valid 6-digit OTP code." };
  }

  // Check custom stored OTP challenge first
  const challenge = await loadLatestOtpChallenge(cleanEmail);
  if (challenge && !challenge.used) {
    if (Date.now() > challenge.expiresAt) {
      challenge.used = true;
      await updateOtpChallenge(challenge);
      return { valid: false, status: 401, error: "OTP has expired. Please request a new code." };
    }

    if (challenge.attempts >= OTP_MAX_ATTEMPTS) {
      challenge.used = true;
      await updateOtpChallenge(challenge);
      return {
        valid: false,
        status: 429,
        error: "Too many wrong OTP attempts. Please request a new OTP.",
      };
    }

    const providedHash = Buffer.from(hashOtp(cleanEmail, cleanOtp));
    const expectedHash = Buffer.from(challenge.otpHash);
    const matches =
      providedHash.length === expectedHash.length &&
      crypto.timingSafeEqual(providedHash, expectedHash);

    if (matches) {
      challenge.used = true;
      await updateOtpChallenge(challenge);
      return { valid: true, status: 200, email: cleanEmail };
    }

    challenge.attempts += 1;
    if (challenge.attempts >= OTP_MAX_ATTEMPTS) {
      challenge.used = true;
    }
    await updateOtpChallenge(challenge);

    const remaining = Math.max(0, OTP_MAX_ATTEMPTS - challenge.attempts);
    return {
      valid: false,
      status: 401,
      error:
        remaining > 0
          ? `Invalid OTP code. ${remaining} attempt(s) remaining.`
          : "Too many wrong OTP attempts. Please request a new OTP.",
    };
  }

  // Fallback: Verify against Supabase Auth OTP
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.auth.verifyOtp({
        email: cleanEmail,
        token: cleanOtp,
        type: "email",
      });

      if (!error && data?.user?.email && isAuthorizedAdminEmail(data.user.email)) {
        return { valid: true, status: 200, email: data.user.email.trim().toLowerCase() };
      }

      return {
        valid: false,
        status: 401,
        error: error?.message || "Invalid or expired OTP code.",
      };
    } catch {
      return { valid: false, status: 401, error: "Could not verify OTP with auth service." };
    }
  }

  return {
    valid: false,
    status: 401,
    error: "No active OTP challenge found. Please request a new OTP.",
  };
}
