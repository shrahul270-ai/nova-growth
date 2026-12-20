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

export const MAX_LOGIN_FAILED_ATTEMPTS = 4;
export const LOGIN_LOCKOUT_MS = 24 * 60 * 60 * 1000; // 24 hours

interface PersistentLockRecord {
  ip: string;
  attempts: number;
  lockedUntil: number | null;
  updatedAt: number;
}

const memoryLockStore = new Map<string, PersistentLockRecord>();

function normalizePortalName(portalName?: string): "Radhe" | "Swami Ji" {
  if (portalName && portalName.toLowerCase().includes("swami")) {
    return "Swami Ji";
  }
  return "Radhe";
}

function lockAdminDataKey(ip: string): string {
  const hash = crypto.createHash("sha256").update(ip.trim().toLowerCase()).digest("hex").slice(0, 20);
  return `admin_login_lock_${hash}`;
}

export function formatLockDuration(ms: number): string {
  const totalMinutes = Math.max(1, Math.ceil(ms / 60000));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours > 0 && minutes > 0) return `${hours} hour(s) ${minutes} minute(s)`;
  if (hours > 0) return `${hours} hour(s)`;
  return `${minutes} minute(s)`;
}

async function loadLockRecord(ip: string): Promise<PersistentLockRecord | null> {
  const cleanIp = ip.trim() || "unknown";
  const key = lockAdminDataKey(cleanIp);

  // 1. Try Neon Postgres admin_data
  try {
    const pool = await getNeonPool();
    if (pool && (await initNeonTables())) {
      const res = await pool.query(
        `SELECT data FROM admin_data WHERE key = $1 LIMIT 1`,
        [key]
      );
      if (res.rows.length > 0 && res.rows[0]?.data) {
        const rec = res.rows[0].data as PersistentLockRecord;
        memoryLockStore.set(cleanIp, rec);
        return rec;
      }
    }
  } catch (err) {
    console.warn("[LoginLock] Neon load failed:", err);
  }

  // 2. Try Supabase admin_data
  if (isSupabaseConfigured && supabase) {
    try {
      const { data } = await supabase
        .from("admin_data")
        .select("data")
        .eq("key", key)
        .limit(1)
        .maybeSingle();
      if (data?.data) {
        const rec = data.data as PersistentLockRecord;
        memoryLockStore.set(cleanIp, rec);
        return rec;
      }
    } catch (err) {
      console.warn("[LoginLock] Supabase load failed:", err);
    }
  }

  // 3. Fallback to in-memory store
  return memoryLockStore.get(cleanIp) || null;
}

async function saveLockRecord(record: PersistentLockRecord): Promise<void> {
  const cleanIp = record.ip.trim() || "unknown";
  const key = lockAdminDataKey(cleanIp);
  memoryLockStore.set(cleanIp, record);

  try {
    const pool = await getNeonPool();
    if (pool && (await initNeonTables())) {
      await pool.query(
        `INSERT INTO admin_data (id, key, category, title, description, data, author, status, "isDeleted")
         VALUES ($1, $2, 'security', 'Admin Login Lockout', 'Persistent failed login attempt counter', $3::jsonb, 'system', 'active', FALSE)
         ON CONFLICT (key) DO UPDATE SET data = $3::jsonb, "updatedAt" = NOW()`,
        [key, key, JSON.stringify(record)]
      );
    }
  } catch (err) {
    console.warn("[LoginLock] Neon save failed:", err);
  }

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("admin_data").upsert(
        {
          id: key,
          key,
          category: "security",
          title: "Admin Login Lockout",
          description: "Persistent failed login attempt counter",
          data: record,
          author: "system",
          status: "active",
          isDeleted: false,
        },
        { onConflict: "key" }
      );
    } catch (err) {
      console.warn("[LoginLock] Supabase save failed:", err);
    }
  }
}

export async function checkPersistentLoginLock(ip: string): Promise<{
  locked: boolean;
  attempts: number;
  remainingAttempts: number;
  lockedUntil?: number;
  lockoutSeconds?: number;
  remainingText?: string;
}> {
  const now = Date.now();
  const record = await loadLockRecord(ip);
  if (!record) {
    return { locked: false, attempts: 0, remainingAttempts: MAX_LOGIN_FAILED_ATTEMPTS };
  }

  if (record.lockedUntil && record.lockedUntil > now) {
    const remainingMs = record.lockedUntil - now;
    return {
      locked: true,
      attempts: record.attempts,
      remainingAttempts: 0,
      lockedUntil: record.lockedUntil,
      lockoutSeconds: Math.ceil(remainingMs / 1000),
      remainingText: formatLockDuration(remainingMs),
    };
  }

  // Lock expired after 24 hours -> reset cleanly
  if (record.lockedUntil && record.lockedUntil <= now) {
    await saveLockRecord({ ip, attempts: 0, lockedUntil: null, updatedAt: now });
    return { locked: false, attempts: 0, remainingAttempts: MAX_LOGIN_FAILED_ATTEMPTS };
  }

  return {
    locked: false,
    attempts: record.attempts,
    remainingAttempts: Math.max(0, MAX_LOGIN_FAILED_ATTEMPTS - record.attempts),
  };
}

export async function recordPersistentFailedLogin(ip: string): Promise<{
  isLocked: boolean;
  attempts: number;
  remainingAttempts: number;
  lockedUntil?: number;
  lockoutSeconds?: number;
}> {
  const now = Date.now();
  const current = await checkPersistentLoginLock(ip);
  if (current.locked) {
    return {
      isLocked: true,
      attempts: current.attempts,
      remainingAttempts: 0,
      lockedUntil: current.lockedUntil,
      lockoutSeconds: current.lockoutSeconds,
    };
  }

  const attempts = current.attempts + 1;
  const isLocked = attempts >= MAX_LOGIN_FAILED_ATTEMPTS;
  const lockedUntil = isLocked ? now + LOGIN_LOCKOUT_MS : null;

  await saveLockRecord({ ip, attempts, lockedUntil, updatedAt: now });

  return {
    isLocked,
    attempts,
    remainingAttempts: Math.max(0, MAX_LOGIN_FAILED_ATTEMPTS - attempts),
    lockedUntil: lockedUntil || undefined,
    lockoutSeconds: isLocked ? Math.ceil(LOGIN_LOCKOUT_MS / 1000) : undefined,
  };
}

export async function resetPersistentLoginLock(ip: string): Promise<void> {
  await saveLockRecord({ ip, attempts: 0, lockedUntil: null, updatedAt: Date.now() });
}

function buildSecurityAlertHtml(params: {
  portalName: "Radhe" | "Swami Ji";
  ip: string;
  attemptedEmail?: string;
  failedAttempts: number;
  maxAttempts: number;
  isLocked: boolean;
}): string {
  const { portalName, ip, attemptedEmail, failedAttempts, maxAttempts, isLocked } = params;
  const lockLine = isLocked
    ? `<p style="margin: 14px 0 0; padding: 12px; background: #fef2f2; border: 1px solid #fecaca; border-radius: 8px; color: #b91c1c; font-size: 13px; font-weight: 700;">
        Login has been LOCKED for 24 hours after ${maxAttempts} failed attempts.
      </p>`
    : `<p style="margin: 12px 0 0; font-size: 13px; color: #64748b;">
        Failed attempt: <strong>${failedAttempts} of ${maxAttempts}</strong> (${Math.max(0, maxAttempts - failedAttempts)} left before 24-hour lock).
      </p>`;

  return `
    <div style="font-family: Arial, Helvetica, sans-serif; max-width: 460px; margin: 0 auto; padding: 24px; background: #ffffff; color: #1e293b; border: 1px solid #e2e8f0; border-radius: 10px;">
      <p style="margin: 0 0 10px; font-size: 16px; font-weight: 700; color: #b91c1c;">Security Alert</p>
      <p style="margin: 0 0 14px; font-size: 14px; line-height: 1.6; color: #334155;">
        Someone tried to open your <strong>${portalName}</strong> page with an incorrect email or password.
      </p>
      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; font-size: 13px; color: #334155;">
        <div><strong>Page:</strong> ${portalName}</div>
        <div><strong>Entered Email:</strong> ${attemptedEmail || "Not provided"}</div>
        <div><strong>IP Address:</strong> ${ip}</div>
        <div><strong>Time:</strong> ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST</div>
      </div>
      ${lockLine}
      <p style="margin: 14px 0 0; font-size: 12px; color: #64748b;">
        No OTP was sent because the email/password did not match.
      </p>
    </div>
  `;
}

export async function sendSecurityAlertEmail(params: {
  portalName?: string;
  ip: string;
  attemptedEmail?: string;
  userAgent?: string;
  failedAttempts: number;
  maxAttempts?: number;
  isLocked: boolean;
}): Promise<{ ok: boolean; error?: string }> {
  const portalName = normalizePortalName(params.portalName);
  const maxAttempts = params.maxAttempts || MAX_LOGIN_FAILED_ATTEMPTS;
  const targetEmail = PRIMARY_ADMIN_EMAIL;
  const subject = params.isLocked
    ? `Someone tried to open your ${portalName} page — Locked 24h`
    : `Someone tried to open your ${portalName} page`;
  const textBody = `Security Alert: Someone tried to open your ${portalName} page with wrong email/password (Entered: ${
    params.attemptedEmail || "N/A"
  }, IP: ${params.ip}). Attempt ${params.failedAttempts}/${maxAttempts}.${
    params.isLocked ? " Login is now LOCKED for 24 hours." : ""
  } No OTP was sent.`;
  const htmlBody = buildSecurityAlertHtml({
    portalName,
    ip: params.ip,
    attemptedEmail: params.attemptedEmail,
    failedAttempts: params.failedAttempts,
    maxAttempts,
    isLocked: params.isLocked,
  });

  // Record security alert in Neon activity_logs
  try {
    const pool = await getNeonPool();
    if (pool && (await initNeonTables())) {
      await pool.query(
        `INSERT INTO activity_logs (id, timestamp, action, collection, "recordId", summary, metadata)
         VALUES ($1, NOW(), 'invalid_login_alert', 'admin_security', $2, $3, $4::jsonb)`,
        [
          `ALERT-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`,
          targetEmail,
          `Someone tried to open your ${portalName} page (${params.failedAttempts}/${maxAttempts})`,
          JSON.stringify({
            portalName,
            ip: params.ip,
            attemptedEmail: params.attemptedEmail || null,
            userAgent: params.userAgent || null,
            locked24h: params.isLocked,
          }),
        ]
      );
    }
  } catch {
    // Non-blocking audit log
  }

  let delivered = false;
  let lastError: string | undefined;

  // 1. Try Resend
  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
    try {
      const fromEmail = process.env.RESEND_FROM_EMAIL || "Balaji Prime Media <onboarding@resend.dev>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [targetEmail],
          subject,
          html: htmlBody,
          text: textBody,
        }),
      });
      if (res.ok) delivered = true;
      else lastError = await res.text().catch(() => "Resend alert failed");
    } catch (err) {
      lastError = err instanceof Error ? err.message : "Resend alert error";
    }
  }

  // 2. Try SMTP / Gmail App Password
  if (!delivered) {
    const user = (process.env.SMTP_USER || process.env.GMAIL_USER || PRIMARY_ADMIN_EMAIL).trim();
    const pass = (process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD || "").replace(/\s+/g, "").trim();
    if (user && pass) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST || "smtp.gmail.com",
          port: Number(process.env.SMTP_PORT || "465"),
          secure: Number(process.env.SMTP_PORT || "465") === 465,
          auth: { user, pass },
        });
        await transporter.sendMail({
          from: `"Balaji Prime Media" <${user}>`,
          to: targetEmail,
          subject,
          html: htmlBody,
          text: textBody,
        });
        delivered = true;
      } catch (err) {
        lastError = err instanceof Error ? err.message : "SMTP alert failed";
      }
    }
  }

  // 3. Optional WhatsApp alert (no OTP!)
  if (hasWhatsAppConfigured()) {
    try {
      await fetch(`https://graph.facebook.com/v20.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: PRIMARY_ADMIN_WHATSAPP,
          type: "text",
          text: { body: textBody },
        }),
      });
    } catch {}
  }

  return delivered ? { ok: true } : { ok: false, error: lastError || "Email alert mailer not configured" };
}

function buildOtpEmailHtml(params: {
  otp: string;
  reason: OtpAccessReason;
  attemptedEmail?: string;
  portalName: "Radhe" | "Swami Ji";
}): string {
  const { otp, portalName } = params;

  return `
    <div style="font-family: Arial, Helvetica, sans-serif; max-width: 460px; margin: 0 auto; padding: 24px; background: #ffffff; color: #1e293b; border: 1px solid #e2e8f0; border-radius: 10px;">
      <p style="margin: 0 0 12px; font-size: 15px;">Hello,</p>
      <p style="margin: 0 0 18px; font-size: 14px; line-height: 1.6; color: #334155;">
        Your email and password were verified to open your <strong>${portalName}</strong> page.
      </p>
      <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 14px; text-align: center; margin-bottom: 18px;">
        <div style="font-size: 12px; color: #64748b; margin-bottom: 4px;">Your Login OTP</div>
        <div style="font-size: 28px; font-weight: 700; letter-spacing: 6px; color: #0f172a;">
          ${otp}
        </div>
      </div>
      <p style="margin: 0; font-size: 13px; line-height: 1.5; color: #64748b;">
        Enter this OTP to open your ${portalName} page. This code is valid for 10 minutes.
      </p>
    </div>
  `;
}

function buildOtpSubject(otp: string, _reason: OtpAccessReason, portalName: "Radhe" | "Swami Ji"): string {
  return `Your ${portalName} login OTP: ${otp}`;
}

const PRIMARY_ADMIN_WHATSAPP = (
  process.env.ADMIN_WHATSAPP_NUMBER || "917690868932"
).replace(/[^0-9]/g, "");

export function isEmailOtpConfigured(): boolean {
  return hasCustomMailerConfigured() || (isSupabaseConfigured && Boolean(supabase));
}

function hasWhatsAppConfigured(): boolean {
  return Boolean(process.env.WHATSAPP_ACCESS_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID);
}

function hasCustomMailerConfigured(): boolean {
  const hasResend = Boolean(process.env.RESEND_API_KEY);
  const hasSmtp = Boolean(
    (process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD) &&
      (process.env.SMTP_USER || process.env.GMAIL_USER || PRIMARY_ADMIN_EMAIL)
  );
  return hasResend || hasSmtp || hasWhatsAppConfigured();
}

async function sendViaWhatsAppCloud(
  otp: string,
  _reason: OtpAccessReason,
  _attemptedEmail: string | undefined,
  portalName: "Radhe" | "Swami Ji"
): Promise<{ ok: boolean; error?: string }> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!token || !phoneNumberId || !PRIMARY_ADMIN_WHATSAPP) {
    return { ok: false, error: "WhatsApp Cloud API not configured" };
  }

  const bodyText = `Your ${portalName} login verification OTP is: ${otp}. Valid for 10 minutes.`;

  try {
    const res = await fetch(`https://graph.facebook.com/v20.0/${phoneNumberId}/messages`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: PRIMARY_ADMIN_WHATSAPP,
        type: "text",
        text: { body: bodyText },
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "WhatsApp API error");
      return { ok: false, error: errText };
    }
    return { ok: true };
  } catch (err: unknown) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "WhatsApp delivery failed",
    };
  }
}

async function sendViaResend(
  toEmail: string,
  otp: string,
  reason: OtpAccessReason,
  _ip: string,
  attemptedEmail: string | undefined,
  portalName: "Radhe" | "Swami Ji"
): Promise<{ ok: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { ok: false, error: "RESEND_API_KEY not configured" };

  try {
    const fromEmail = process.env.RESEND_FROM_EMAIL || "Balaji Prime Media <onboarding@resend.dev>";
    const subject = buildOtpSubject(otp, reason, portalName);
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
        html: buildOtpEmailHtml({ otp, reason, attemptedEmail, portalName }),
        text: `Your ${portalName} login OTP is: ${otp}. Valid for 10 minutes.`,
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
  _ip: string,
  attemptedEmail: string | undefined,
  portalName: "Radhe" | "Swami Ji"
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

    const subject = buildOtpSubject(otp, reason, portalName);

    await transporter.sendMail({
      from: `"Balaji Prime Media" <${user}>`,
      to: toEmail,
      subject,
      html: buildOtpEmailHtml({ otp, reason, attemptedEmail, portalName }),
      text: `Your ${portalName} login OTP is: ${otp}. Valid for 10 minutes.`,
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
  portalName?: string;
}): Promise<{
  success: boolean;
  status: number;
  mode?: "code" | "supabase";
  message?: string;
  error?: string;
  cooldownSeconds?: number;
}> {
  const reason: OtpAccessReason = params.reason || "authorized_credentials";
  const portalName = normalizePortalName(params.portalName);
  // Security guarantee: ALL alerts & OTPs go ONLY to PRIMARY_ADMIN_EMAIL (shrahul270@gmail.com)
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

    let emailDelivery = await sendViaResend(
      targetEmail,
      otp,
      reason,
      params.ip,
      attempted,
      portalName
    );
    if (!emailDelivery.ok) {
      emailDelivery = await sendViaSmtp(
        targetEmail,
        otp,
        reason,
        params.ip,
        attempted,
        portalName
      );
    }

    const whatsappDelivery = hasWhatsAppConfigured()
      ? await sendViaWhatsAppCloud(otp, reason, attempted, portalName)
      : { ok: false, error: "WhatsApp not configured" };

    if (!emailDelivery.ok && !whatsappDelivery.ok) {
      return {
        success: false,
        status: 502,
        error: `Could not send verification OTP (${emailDelivery.error || whatsappDelivery.error || "mailer error"}).`,
      };
    }

    const deliveredChannels = [
      emailDelivery.ok ? `Email (${targetEmail})` : null,
      whatsappDelivery.ok ? `WhatsApp (+${PRIMARY_ADMIN_WHATSAPP})` : null,
    ]
      .filter(Boolean)
      .join(" & ");

    updateRateTracker();
    return {
      success: true,
      status: 200,
      mode: "code",
      message: `Password verified! 6-digit OTP sent to ${deliveredChannels} to open ${portalName}.`,
    };
  }

  // Priority 3: Fallback to Supabase Auth Email OTP (if project is active & reachable)
  if (isSupabaseConfigured && supabase) {
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email: targetEmail,
        options: {
          shouldCreateUser: true,
          emailRedirectTo: `${params.originUrl.replace(/\/$/, "")}/Radhe`,
        },
      });

      if (!error) {
        updateRateTracker();
        return {
          success: true,
          status: 200,
          mode: "supabase",
          message:
            reason === "authorized_credentials"
              ? `Password verified! OTP / verification email sent to ${targetEmail} via Supabase.`
              : `Verification email sent to ${targetEmail} via Supabase. Confirm OTP to open Radhe.`,
        };
      }

      return {
        success: false,
        status: 502,
        error: `Supabase OTP unreachable (${error.message}). Add GMAIL_APP_PASSWORD in Vercel or check your active Supabase project.`,
      };
    } catch {
      return {
        success: false,
        status: 502,
        error:
          "Supabase Auth project could not be reached and GMAIL_APP_PASSWORD is not set in Vercel.",
      };
    }
  }

  return {
    success: false,
    status: 503,
    error:
      "Email OTP is not configured yet. Add GMAIL_APP_PASSWORD or an active Supabase URL in Vercel Environment Variables.",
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
