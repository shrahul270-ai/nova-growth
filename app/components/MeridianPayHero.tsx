"use client";

import React from "react";
import { CreditCard, Lock, ShieldCheck, Zap } from "lucide-react";
import PageHeaderBackdrop, { HeaderVisualCard } from "./PageHeaderBackdrop";

export default function MeridianPayHero() {
  return (
    <section className="relative w-full min-h-[420px] sm:min-h-[480px] bg-gradient-to-br from-[#70a9ec] via-[#5b9bd5] to-[#3f88c8] text-white flex flex-col justify-center overflow-hidden border-b border-blue-200/50 shadow-inner pt-24 sm:pt-28 pb-12 px-4 sm:px-8 lg:px-12 font-satoshi">
      <PageHeaderBackdrop imageSrc="/images/headers/pay-header.jpg" variant="blue" />

      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-7 text-left flex flex-col items-start">
          {/* Category Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-mono tracking-normal uppercase mb-4 backdrop-blur-md font-bold">
            <Lock className="w-3.5 h-3.5" />
            <span>Encrypted Client Payment Gateway</span>
          </div>

          {/* Master Heading */}
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white [text-shadow:0_2px_12px_rgba(15,23,42,0.18)] tracking-tight leading-[1.15] max-w-2xl mb-4">
            Secure Retainer &amp;{" "}
            <span className="text-[#0f172a] [text-shadow:none]">
              Invoice Settlement.
            </span>
          </h1>

          {/* Descriptive Subtitle */}
          <p className="text-blue-50 text-[13px] sm:text-[15px] max-w-2xl mt-1 leading-relaxed font-normal drop-shadow-sm">
            Authorize milestone deliverables, sprint retainers, and media invoices via instant UPI QR, bank wires, or international cards.
          </p>

          {/* Security Trust Badges */}
          <div className="mt-7 flex flex-wrap items-center gap-3 text-xs font-mono text-white/90">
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

        <div className="lg:col-span-5">
          <HeaderVisualCard
            imageSrc="/images/headers/pay-header.jpg"
            alt="256-bit SSL encrypted client payment gateway visual"
            badge="Encrypted Settlement"
            variant="blue"
          />
        </div>
      </div>
    </section>
  );
}
