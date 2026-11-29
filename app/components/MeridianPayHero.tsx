"use client";

import React from "react";

export default function MeridianPayHero() {
  const scrollToPayment = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById("payment-methods");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full pt-32 pb-16 sm:pt-40 sm:pb-24 overflow-hidden bg-gradient-to-br from-[#70a9ec] via-[#5b9bd5] to-[#428bca] select-none flex flex-col items-center justify-center text-white border-b border-[#bfdbfe] font-satoshi">
      {/* Background Soft Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-white/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 md:px-8 text-center flex flex-col items-center">
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/15 border border-white/30 text-white text-xs font-bold tracking-wider uppercase mb-6 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
          </span>
          <span>BANK-GRADE 256-BIT SSL ESCROW PORTAL</span>
          <span className="text-white/60">•</span>
          <span className="text-white font-bold">INSTANT TAX RECEIPT</span>
        </div>

        {/* Headline */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-[1.05] mb-5 max-w-4xl text-white">
          MOVE GLOBAL PAYMENTS <br />
          <span className="text-[#172554]">FORWARD WITH CONFIDENCE</span>
        </h1>

        {/* Lede Paragraph */}
        <p className="font-satoshi text-blue-50 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-8 font-normal">
          Seamless multi-currency client settlement for brands and enterprises worldwide. Pay monthly growth retainers or custom invoices in{" "}
          <strong className="text-white font-bold">INR (₹), USD ($), GBP (£), EUR (€), AUD (A$), CAD (C$)</strong>, or{" "}
          <strong className="text-white font-bold">AED</strong> via UPI, Stripe, Bank Wire, Wise, or PayPal.
        </p>

        {/* Supported Currencies Pill Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-9 px-5 py-2.5 rounded-full bg-white/20 border border-white/30 backdrop-blur-md">
          <span className="text-[11px] font-bold text-[#172554] uppercase tracking-wider mr-1">
            Supported:
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-white bg-black/15 px-3 py-1 rounded-full border border-white/20">
            🇮🇳 INR (₹)
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-white bg-black/15 px-3 py-1 rounded-full border border-white/20">
            🇺🇸 USD ($)
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-white bg-black/15 px-3 py-1 rounded-full border border-white/20">
            🇬🇧 GBP (£)
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-white bg-black/15 px-3 py-1 rounded-full border border-white/20">
            🇪🇺 EUR (€)
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-white bg-black/15 px-3 py-1 rounded-full border border-white/20">
            🇦🇺 AUD (A$)
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-white bg-black/15 px-3 py-1 rounded-full border border-white/20">
            🇦🇪 AED (د.إ)
          </span>
        </div>

        {/* CTA Buttons Row */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#payment-methods"
            onClick={scrollToPayment}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#172554] hover:bg-[#0f172a] text-white text-xs sm:text-sm font-bold tracking-wider uppercase shadow-lg transition-all cursor-pointer"
          >
            <span>PROCEED TO PAYMENT</span>
            <span>💳 →</span>
          </a>

          <a
            href="https://wa.me/917690868932?text=Hi%20Balaji%20Prime%20Media,%20I%20have%20a%20question%20regarding%20an%20invoice/payment."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white text-[#172554] hover:bg-[#f0f7ff] border border-white/50 text-xs sm:text-sm font-bold tracking-wider uppercase transition-all shadow-md"
          >
            <span>INVOICE SUPPORT (WHATSAPP)</span>
          </a>
        </div>

      </div>
    </section>
  );
}
