"use client";

import React from "react";
import { CreditCard, Lock, ShieldCheck, Zap } from "lucide-react";

export default function MeridianPayHero() {
  return (
    <section className="relative w-full min-h-[500px] sm:min-h-[560px] bg-gradient-to-br from-[#70a9ec] via-[#5b9bd5] to-[#3f88c8] text-white flex flex-col justify-center items-center text-center overflow-hidden border-b border-blue-200/50 shadow-inner pt-32 pb-16 px-4 sm:px-8 lg:px-12 font-satoshi">
      {/* Background Blueprint Grid & Waves */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 -left-32 w-[600px] h-[600px] bg-white/15 rounded-full blur-3xl transform rotate-12" />
        <div className="absolute top-1/4 -right-24 w-[700px] h-[700px] bg-blue-300/25 rounded-full blur-3xl transform -rotate-12" />
        <div className="absolute inset-0 bg-grid-white-240 opacity-20" />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
        {/* Category Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-mono tracking-wider uppercase mb-5 backdrop-blur-md font-bold">
          <Lock className="w-3.5 h-3.5" />
          <span>256-BIT ENCRYPTED CLIENT PAYMENT GATEWAY</span>
        </div>

        {/* Master Heading */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold uppercase text-white tracking-tight leading-[1.08] max-w-4xl mx-auto mb-4 drop-shadow-sm">
          Secure Retainer &amp; <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-50 to-blue-200 underline decoration-white/40 underline-offset-8">
            Invoice Settlement
          </span>.
        </h1>

        {/* Descriptive Subtitle */}
        <p className="text-blue-50 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mt-2 leading-relaxed font-normal px-2 drop-shadow-sm">
          Authorize milestone deliverables, sprint retainers, and media invoices via instant UPI QR, bank wires, or international cards.
        </p>

        {/* Security Trust Badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-white/90">
          <div className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-white" />
            <span>256-BIT SSL ENCRYPTED</span>
          </div>
          <div className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center gap-1.5">
            <CreditCard className="w-3.5 h-3.5 text-white" />
            <span>ZERO CARD STORAGE</span>
          </div>
          <div className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-white" />
            <span>INSTANT LEDGER SETTLEMENT</span>
          </div>
        </div>
      </div>
    </section>
  );
}
