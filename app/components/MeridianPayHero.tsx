"use client";

import React from "react";
import { CreditCard, Lock, ShieldCheck, Zap } from "lucide-react";

export default function MeridianPayHero() {
  return (
    <section className="relative w-full min-h-[480px] sm:min-h-[540px] bg-[#EAF3FA] text-[#020C21] flex flex-col justify-center items-center text-center overflow-hidden border-b border-white pt-32 pb-16 px-4 sm:px-8 lg:px-12 font-satoshi">
      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
        {/* Category Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-white text-[#4A78B0] text-xs font-mono tracking-wider uppercase mb-5 backdrop-blur-md font-bold shadow-xs">
          <Lock className="w-3.5 h-3.5" />
          <span>256-BIT ENCRYPTED CLIENT PAYMENT GATEWAY</span>
        </div>

        {/* Master Heading */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold uppercase text-[#020C21] tracking-tight leading-[1.08] max-w-4xl mx-auto mb-4">
          Secure Retainer &amp; <br className="hidden sm:inline" />
          <span className="text-[#4A78B0]">
            Invoice Settlement
          </span>.
        </h1>

        {/* Descriptive Subtitle */}
        <p className="text-[#4D5B77] text-sm sm:text-base md:text-lg max-w-2xl mx-auto mt-2 leading-relaxed font-normal px-2">
          Authorize milestone deliverables, sprint retainers, and media invoices via instant UPI QR, bank wires, or international cards.
        </p>

        {/* Security Trust Badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-[#020C21]">
          <div className="px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white shadow-xs flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#4A78B0]" />
            <span>256-BIT SSL ENCRYPTED</span>
          </div>
          <div className="px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white shadow-xs flex items-center gap-1.5">
            <CreditCard className="w-3.5 h-3.5 text-[#4A78B0]" />
            <span>ZERO CARD STORAGE</span>
          </div>
          <div className="px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white shadow-xs flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-[#4A78B0]" />
            <span>INSTANT LEDGER SETTLEMENT</span>
          </div>
        </div>
      </div>
    </section>
  );
}
