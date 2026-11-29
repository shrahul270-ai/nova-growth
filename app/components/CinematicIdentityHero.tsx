"use client";

import React from "react";
import Link from "next/link";

export default function CinematicIdentityHero() {
  return (
    <section className="relative w-full min-h-[580px] lg:min-h-[640px] overflow-hidden select-none bg-gradient-to-br from-[#70a9ec] via-[#5b9bd5] to-[#428bca] text-white isolate flex flex-col justify-between border-b border-blue-200/60">
      {/* Decorative Blueprint Lines */}
      <div className="absolute inset-0 bg-grid-white-240 opacity-20 pointer-events-none" />

      {/* Row 1: Top spacing padding for overlaid transparent Navbar */}
      <div className="w-full pt-[clamp(80px,12vh,120px)] pointer-events-none" />

      {/* Row 2: Right-aligned Identity Panel */}
      <div className="relative z-10 w-full flex-1 flex items-center justify-end max-md:justify-center px-[clamp(20px,5vw,100px)] py-6 sm:py-8 overflow-visible">
        <div className="w-[min(48vw,720px)] min-w-[340px] max-lg:w-[min(80vw,580px)] max-sm:w-full max-sm:min-w-0 flex flex-col items-start text-left">
          
          {/* 1) Chip: [ DIGITAL IDENTITY ] */}
          <div className="inline-block text-xs font-bold tracking-widest uppercase text-white bg-white/20 border border-white/30 px-4 py-2 leading-none rounded-full backdrop-blur-md">
            [ DIGITAL IDENTITY // 01 ]
          </div>

          {/* 2) H1: BALAJI PRIME MEDIA */}
          <h1 className="font-bebas text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-[0.06em] leading-[0.9] text-white mt-6 uppercase drop-shadow-sm">
            BALAJI PRIME <span className="text-[#172554]">MEDIA</span>
          </h1>

          {/* 3) Tagline */}
          <p className="font-satoshi text-blue-50/95 text-sm sm:text-base md:text-lg leading-relaxed mt-4 max-w-xl font-normal">
            Your digital growth &amp; organic identity to the global network. Engineering-grade search architecture and high-authority verified media placements.
          </p>

          {/* Quick Stats Pill */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="px-4 py-2 rounded-full bg-white/95 border border-blue-100 text-xs font-mono text-[#172554] shadow-sm">
              <span className="text-[#1d4ed8] font-bold">850+</span> VERIFIED MEDIA NETWORK
            </div>
            <div className="px-4 py-2 rounded-full bg-white/95 border border-blue-100 text-xs font-mono text-[#172554] shadow-sm">
              <span className="text-[#1d4ed8] font-bold">7+ YEARS</span> SEARCH MASTERY
            </div>
          </div>

        </div>
      </div>

      {/* Row 3: Legal Notice Pinned to bottom */}
      <footer className="relative z-10 w-full border-t border-white/20 py-4 px-[clamp(20px,5vw,100px)] text-center font-satoshi">
        <p className="text-xs text-white/80 leading-relaxed max-w-4xl mx-auto font-normal">
          Connecting with Balaji Prime Media signals that you accept our{" "}
          <Link
            href="/privacy-policy"
            className="text-white underline underline-offset-4 hover:text-[#172554] font-semibold transition-colors"
          >
            Privacy Notice
          </Link>{" "}
          and{" "}
          <Link
            href="/terms"
            className="text-white underline underline-offset-4 hover:text-[#172554] font-semibold transition-colors"
          >
            Service Contract
          </Link>
          .
        </p>
      </footer>
    </section>
  );
}
