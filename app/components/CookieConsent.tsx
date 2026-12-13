"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function CookieConsent() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
  const [marketingEnabled, setMarketingEnabled] = useState(true);

  // Helper to read consent from localStorage or document.cookie
  const getStoredConsent = (): string | null => {
    try {
      const val = localStorage.getItem("nova_growth_cookie_consent");
      if (val) return val;
    } catch {}
    try {
      if (typeof document !== "undefined") {
        const match = document.cookie.match(/nova_growth_cookie_consent=([^;]+)/);
        if (match) return match[1];
      }
    } catch {}
    return null;
  };

  // Helper to save consent in both localStorage and 1-year persistent cookie
  const saveConsent = (status: "accepted" | "declined" | "custom", analytics: boolean, marketing: boolean) => {
    try {
      localStorage.setItem("nova_growth_cookie_consent", status);
      localStorage.setItem("nova_growth_cookie_analytics", analytics ? "true" : "false");
      localStorage.setItem("nova_growth_cookie_marketing", marketing ? "true" : "false");
    } catch {}
    try {
      if (typeof document !== "undefined") {
        const oneYearSeconds = 365 * 24 * 60 * 60;
        document.cookie = `nova_growth_cookie_consent=${status}; max-age=${oneYearSeconds}; path=/; SameSite=Lax`;
        document.cookie = `nova_growth_cookie_analytics=${analytics ? "true" : "false"}; max-age=${oneYearSeconds}; path=/; SameSite=Lax`;
        document.cookie = `nova_growth_cookie_marketing=${marketing ? "true" : "false"}; max-age=${oneYearSeconds}; path=/; SameSite=Lax`;
      }
    } catch {}
  };

  useEffect(() => {
    // Never show on admin workspace
    if (pathname?.startsWith("/admin")) return;

    // Check if user has already made a choice
    const savedConsent = getStoredConsent();
    if (!savedConsent) {
      // Delay slightly for smooth appearance
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [pathname]);

  // Listen for custom trigger to re-open cookie preferences from footer
  useEffect(() => {
    const handleOpenCookieSettings = () => {
      setIsVisible(true);
      setShowPreferences(true);
    };

    window.addEventListener("open-cookie-settings", handleOpenCookieSettings);
    return () => window.removeEventListener("open-cookie-settings", handleOpenCookieSettings);
  }, []);

  const handleAcceptAll = () => {
    saveConsent("accepted", true, true);
    setIsVisible(false);
  };

  const handleDecline = () => {
    saveConsent("declined", false, false);
    setIsVisible(false);
  };

  const handleSavePreferences = () => {
    saveConsent("custom", analyticsEnabled, marketingEnabled);
    setIsVisible(false);
    setShowPreferences(false);
  };

  // Completely hidden on admin pages or once dismissed
  if (pathname?.startsWith("/admin") || !isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-50 transition-all duration-300">
      <div className="bg-white/90 text-[#020C21] p-5 rounded-3xl border border-white/85 shadow-[0_18px_40px_rgba(28,52,92,0.14)] backdrop-blur-2xl">
        {!showPreferences ? (
          /* Main Consent View */
          <div className="space-y-3.5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">🍪</span>
                <div>
                  <h4 className="text-sm font-bold text-[#020C21] tracking-tight">
                    We Value Your Privacy
                  </h4>
                  <span className="text-[10px] text-[#4A78B0] font-semibold uppercase tracking-wider">
                    Cookie &amp; Tracking Consent
                  </span>
                </div>
              </div>
              <button
                onClick={handleDecline}
                className="text-[#59627E] hover:text-[#020C21] text-base leading-none p-1 cursor-pointer"
                title="Dismiss"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-[#4D5B77] leading-relaxed">
              Balaji Prime Media uses essential cookies and analytics to ensure optimal site performance,
              measure campaign reach, and provide a personalized experience across our services.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-2 pt-1 text-xs">
              <button
                onClick={handleAcceptAll}
                className="w-full sm:flex-1 bg-[#0F1B31] hover:bg-[#1A2B45] text-white font-bold py-2.5 px-4 rounded-full transition-all shadow-md cursor-pointer text-center"
              >
                Accept All
              </button>

              <button
                onClick={handleDecline}
                className="w-full sm:w-auto bg-[#E6EDF6] hover:bg-[#DDE4EE] text-[#020C21] font-semibold py-2.5 px-3.5 rounded-full border border-[#DDE4EE] transition-colors cursor-pointer text-center"
              >
                Necessary Only
              </button>

              <button
                onClick={() => setShowPreferences(true)}
                className="text-[11px] text-[#59627E] hover:text-[#4A78B0] underline underline-offset-2 py-1 px-1 cursor-pointer"
              >
                Preferences
              </button>
            </div>
          </div>
        ) : (
          /* Custom Preferences View */
          <div className="space-y-3.5">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-[#020C21] uppercase tracking-wider flex items-center gap-1.5">
                <span>⚙</span> Cookie Preferences
              </h4>
              <button
                onClick={() => setShowPreferences(false)}
                className="text-xs text-[#59627E] hover:text-[#020C21] cursor-pointer"
              >
                Back
              </button>
            </div>

            <div className="space-y-2.5 text-xs">
              {/* Necessary */}
              <div className="flex items-center justify-between p-2.5 rounded-2xl bg-[#F3F8FC] border border-[#DDE4EE]">
                <div>
                  <span className="font-semibold text-[#020C21] block text-xs">Essential Cookies</span>
                  <span className="text-[10px] text-[#59627E]">Required for website navigation &amp; security</span>
                </div>
                <span className="text-[10px] text-[#4A78B0] font-bold uppercase bg-[#E6EDF6] px-2.5 py-0.5 rounded-full border border-[#DDE4EE]">
                  Always Active
                </span>
              </div>

              {/* Analytics */}
              <div className="flex items-center justify-between p-2.5 rounded-2xl bg-[#F3F8FC] border border-[#DDE4EE]">
                <div>
                  <span className="font-semibold text-[#020C21] block text-xs">Analytics &amp; Performance</span>
                  <span className="text-[10px] text-[#59627E]">Google Analytics 4 visitor telemetry</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={analyticsEnabled}
                    onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-8 h-4 bg-[#CED5E0] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-[#DDE4EE] after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-[#4A78B0]" />
                </label>
              </div>

              {/* Marketing */}
              <div className="flex items-center justify-between p-2.5 rounded-2xl bg-[#F3F8FC] border border-[#DDE4EE]">
                <div>
                  <span className="font-semibold text-[#020C21] block text-xs">Personalization &amp; Ads</span>
                  <span className="text-[10px] text-[#59627E]">Tailored case studies &amp; insights</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={marketingEnabled}
                    onChange={(e) => setMarketingEnabled(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-8 h-4 bg-[#CED5E0] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-[#DDE4EE] after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-[#4A78B0]" />
                </label>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-1 text-xs">
              <button
                onClick={handleSavePreferences}
                className="w-full bg-[#0F1B31] hover:bg-[#1A2B45] text-white font-bold py-2.5 px-4 rounded-full transition-all cursor-pointer text-center"
              >
                Save Preferences
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
