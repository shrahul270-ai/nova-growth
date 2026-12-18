"use client";

import React, { useState, useEffect } from "react";
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowRight,
  AlertCircle,
  KeyRound,
  CheckCircle2,
  ArrowLeft,
  RefreshCw,
} from "lucide-react";

interface AdminLoginViewProps {
  onLoginSuccess: (email: string) => void;
}

export default function AdminLoginView({ onLoginSuccess }: AdminLoginViewProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [authStep, setAuthStep] = useState<"credentials" | "otp">("credentials");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  // Cooldown timer for resending OTP
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setTimeout(() => setResendCooldown((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  // Handle Supabase magic-link redirect tokens if email link was clicked
  useEffect(() => {
    if (typeof window === "undefined") return;

    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const queryParams = new URLSearchParams(window.location.search);

    const accessToken = hashParams.get("access_token");
    const tokenHash = queryParams.get("token_hash");
    const type = queryParams.get("type") || "magiclink";

    if (!accessToken && !tokenHash) return;

    const verifyTokenFromUrl = async () => {
      setIsLoading(true);
      setErrorMessage(null);
      try {
        const res = await fetch("/api/admin/otp/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ accessToken, tokenHash, type }),
        });
        const data = await res.json();
        window.history.replaceState({}, document.title, window.location.pathname);
        if (res.ok && data.success) {
          try {
            localStorage.setItem("bpm_admin_authenticated", "true");
            localStorage.setItem("bpm_admin_user", data.user || "");
          } catch {}
          onLoginSuccess(data.user || "");
        } else {
          setErrorMessage(data.error || "Email verification link is invalid or expired.");
        }
      } catch {
        setErrorMessage("Network error while verifying email link.");
      } finally {
        setIsLoading(false);
      }
    };

    verifyTokenFromUrl();
  }, [onLoginSuccess]);

  const sendOtpToEmail = async (targetEmail: string) => {
    const cleanEmail = targetEmail.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes("@")) {
      setErrorMessage("Please enter a valid email address first.");
      return;
    }

    setErrorMessage(null);
    setInfoMessage(null);
    setIsLoading(true);

    try {
      const res = await fetch("/api/admin/otp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleanEmail }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setAuthStep("otp");
        setOtp("");
        setResendCooldown(45);
        setInfoMessage(
          data.message || `Verification OTP sent to ${cleanEmail}. Enter the code below to continue.`
        );
      } else {
        if (typeof data.cooldownSeconds === "number") {
          setResendCooldown(data.cooldownSeconds);
        }
        setErrorMessage(data.error || "Unable to send verification OTP.");
      }
    } catch (err) {
      console.error("OTP send error:", err);
      setErrorMessage("Network error. Could not reach verification server.");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordOrOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setInfoMessage(null);

    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setErrorMessage("Please enter your email address.");
      return;
    }

    // If someone tries to open with email WITHOUT entering password -> require Email OTP verification
    if (!password.trim()) {
      await sendOtpToEmail(cleanEmail);
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleanEmail, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        try {
          localStorage.setItem("bpm_admin_authenticated", "true");
          localStorage.setItem("bpm_admin_user", data.user || cleanEmail);
        } catch {}
        onLoginSuccess(data.user || cleanEmail);
      } else if (data.requiresOtp) {
        setIsLoading(false);
        await sendOtpToEmail(cleanEmail);
        return;
      } else {
        setErrorMessage(data.error || "Authentication failed. Please verify your credentials.");
      }
    } catch (err) {
      console.error("Login request error:", err);
      setErrorMessage("Network error. Could not reach authentication server.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const cleanOtp = otp.trim();
    if (!cleanOtp || cleanOtp.length < 6) {
      setErrorMessage("Please enter the 6-digit OTP sent to your email.");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("/api/admin/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), otp: cleanOtp }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        try {
          localStorage.setItem("bpm_admin_authenticated", "true");
          localStorage.setItem("bpm_admin_user", data.user || email.trim());
        } catch {}
        onLoginSuccess(data.user || email.trim());
      } else {
        setErrorMessage(data.error || "Invalid or expired OTP code.");
      }
    } catch (err) {
      console.error("OTP verify error:", err);
      setErrorMessage("Network error. Could not verify OTP.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen min-h-[100dvh] w-full bg-[#090d16] text-white flex flex-col justify-center items-center p-3.5 sm:p-6 lg:p-8 relative overflow-hidden font-sans">
      {/* Background Decorative Glow Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] sm:w-[500px] h-[280px] sm:h-[500px] bg-indigo-600/15 rounded-full blur-[90px] sm:blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[200px] sm:w-[300px] h-[200px] sm:h-[300px] bg-emerald-600/10 rounded-full blur-[80px] sm:blur-[100px] pointer-events-none" />

      {/* Main Login Card */}
      <div className="w-full max-w-md bg-[#0f172a]/90 backdrop-blur-2xl rounded-[28px] sm:rounded-[36px] border border-slate-800 shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-5 sm:p-8 lg:p-10 relative z-10 animate-in fade-in zoom-in-95 duration-300">
        {/* Brand Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center relative">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#4f46e5] to-[#818cf8] p-0.5 shadow-xl shadow-indigo-900/40">
              <div className="w-full h-full rounded-[14px] bg-[#090d16] flex items-center justify-center">
                <span className="font-black text-xl text-white tracking-wider">R</span>
              </div>
            </div>
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-4 ring-[#0f172a]" />
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Balaji Prime
            </h1>
            <p className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mt-1">
              Radhe Executive Portal
            </p>
          </div>
          <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
            {authStep === "credentials"
              ? "Private workspace access. Sign in with your authorized email and personal password, or verify via Email OTP."
              : "Two-step email verification required before opening the workspace."}
          </p>
        </div>

        {/* Success / Info Alert */}
        {infoMessage && (
          <div className="mt-5 p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span className="leading-snug">{infoMessage}</span>
          </div>
        )}

        {/* Error Alert */}
        {errorMessage && (
          <div className="mt-5 p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-start gap-2.5 animate-in shake duration-200">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span className="leading-snug">{errorMessage}</span>
          </div>
        )}

        {authStep === "credentials" ? (
          <form onSubmit={handlePasswordOrOtpSubmit} className="mt-6 space-y-4">
            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                Authorized Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  required
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full pl-10 pr-4 py-3 bg-slate-900/80 rounded-2xl text-sm text-white placeholder-slate-500 border border-slate-700/80 focus:border-indigo-500 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Personal Password
                </label>
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => sendOtpToEmail(email)}
                  className="text-[11px] text-indigo-400 hover:text-indigo-300 font-bold transition-colors disabled:opacity-50 text-left"
                >
                  Open without password (Email OTP)
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password (or leave blank for OTP)"
                  className="w-full pl-10 pr-11 py-3 bg-slate-900/80 rounded-2xl text-sm text-white placeholder-slate-500 border border-slate-700/80 focus:border-indigo-500 focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-200 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="pt-2 space-y-2.5">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#4f46e5] to-[#4338ca] text-white font-extrabold text-sm hover:from-indigo-600 hover:to-indigo-700 transition-all shadow-[0_10px_20px_-5px_rgba(79,70,229,0.5)] active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isLoading ? (
                  <span>Verifying...</span>
                ) : password.trim() ? (
                  <>
                    <span>Unlock Portal</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    <span>Send Email Verification OTP</span>
                    <Mail className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="mt-6 space-y-4">
            <div className="p-3 rounded-2xl bg-slate-900/70 border border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-slate-300 truncate">
                <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                <span className="truncate font-semibold">{email}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAuthStep("credentials");
                  setErrorMessage(null);
                  setInfoMessage(null);
                }}
                className="text-indigo-400 hover:text-indigo-300 font-bold flex items-center gap-1 shrink-0 ml-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Email Verification OTP
                </label>
                <button
                  type="button"
                  disabled={isLoading || resendCooldown > 0}
                  onClick={() => sendOtpToEmail(email)}
                  className="text-[11px] text-indigo-400 hover:text-indigo-300 font-bold flex items-center gap-1 transition-colors disabled:opacity-50"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>{resendCooldown > 0 ? `Resend in ${resendCooldown}s` : "Resend OTP"}</span>
                </button>
              </div>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  required
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={8}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  placeholder="Enter 6-digit OTP"
                  className="w-full pl-10 pr-4 py-3 bg-slate-900/80 rounded-2xl text-base tracking-[0.35em] font-mono text-white placeholder-slate-500 placeholder:tracking-normal placeholder:font-sans placeholder:text-sm border border-slate-700/80 focus:border-emerald-500 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-indigo-600 text-white font-extrabold text-sm hover:from-emerald-500 hover:to-indigo-500 transition-all shadow-[0_10px_20px_-5px_rgba(16,185,129,0.4)] active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isLoading ? (
                  <span>Verifying OTP...</span>
                ) : (
                  <>
                    <span>Verify OTP &amp; Open Portal</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* Security Badge Footer */}
        <div className="mt-6 pt-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
          <div className="flex items-center gap-1.5 text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            <span className="font-semibold">256-Bit SSL + OTP Protected</span>
          </div>
          <span>v2026.4 Pro</span>
        </div>
      </div>
    </div>
  );
}
