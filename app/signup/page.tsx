"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import AuthModal from "../components/AuthModal";

export default function SignupPage() {
  const router = useRouter();

  useEffect(() => {
    // If buyer is already logged in, redirect home
    try {
      const session = localStorage.getItem("nova_buyer_session");
      if (session) {
        router.push("/");
      }
    } catch {}
  }, [router]);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0f172a] bg-grid-white-240 flex items-center justify-center">
      <AuthModal
        isOpen={true}
        onClose={() => router.push("/")}
        initialMode="signup"
      />
    </div>
  );
}
