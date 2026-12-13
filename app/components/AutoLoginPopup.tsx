"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import AuthModal from "./AuthModal";

export default function AutoLoginPopup() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<"login" | "signup">("login");

  const isAdmin = pathname?.startsWith("/admin");

  useEffect(() => {
    if (typeof window === "undefined" || isAdmin) return;

    // Open only on explicit URL query (?auth=login|signup or ?login=true)
    const urlParams = new URLSearchParams(window.location.search);
    const hasAuthParam = urlParams.get("auth") || urlParams.get("login");

    if (hasAuthParam === "signup") {
      setMode("signup");
      setIsOpen(true);
    } else if (hasAuthParam !== null) {
      setMode("login");
      setIsOpen(true);
    }
  }, [isAdmin]);

  // Listen for explicit auth modal triggers from UI buttons
  useEffect(() => {
    if (typeof window === "undefined" || isAdmin) return;

    const handleOpenAuth = (e: Event) => {
      const customEvent = e as CustomEvent<{ mode?: "login" | "signup" }>;
      const targetMode = customEvent?.detail?.mode === "signup" ? "signup" : "login";
      setMode(targetMode);
      setIsOpen(true);
    };

    window.addEventListener("open-auth-modal", handleOpenAuth as EventListener);
    return () => {
      window.removeEventListener("open-auth-modal", handleOpenAuth as EventListener);
    };
  }, [isAdmin]);

  if (isAdmin) {
    return null;
  }

  const handleClose = () => {
    setIsOpen(false);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("bpm_login_popup_dismissed", "true");
      if (window.location.search.includes("auth=") || window.location.search.includes("login")) {
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    }
  };

  return (
    <AuthModal
      isOpen={isOpen}
      onClose={handleClose}
      initialMode={mode}
    />
  );
}
