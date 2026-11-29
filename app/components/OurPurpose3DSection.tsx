"use client";

import React from "react";
import Image from "next/image";

export default function OurPurpose3DSection() {
  return (
    <section 
      id="about-purpose" 
      className="relative py-14 sm:py-20 px-4 sm:px-6 md:px-12 z-10 max-w-7xl mx-auto"
    >
      {/* Outer Card with Modern Blueprint styling */}
      <div className="relative rounded-2xl overflow-hidden border border-[#bfdbfe] shadow-md bg-white p-6 sm:p-10 lg:p-14 text-[#0f172a] font-satoshi">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* ================= LEFT COLUMN ================= */}
          <div className="lg:col-span-6 flex flex-col items-start">
            
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-[#1d4ed8] text-xs font-bold tracking-widest uppercase mb-5">
              <span className="w-2 h-2 rounded-full bg-[#3b82f6] animate-pulse" />
              <span>OUR PURPOSE // 02</span>
            </div>

            {/* Main Headline */}
            <h2 className="font-bebas text-3xl sm:text-5xl lg:text-6xl tracking-[0.06em] uppercase leading-[0.95] text-[#172554] mb-6">
              WE HELP BUSINESSES WIN IN THE WORLD&apos;S MOST{" "}
              <span className="text-[#3b82f6]">COMPETITIVE</span> SEARCH MARKETS.
            </h2>

            {/* Description Body Paragraphs */}
            <p className="text-[#475569] text-xs sm:text-sm leading-relaxed mb-4 font-normal font-satoshi">
              Founded on the principle that digital marketing should be measurable, ethical, and high-ROI, Balaji Prime Media combines deep engineering discipline with data-driven outreach.
            </p>
            <p className="text-[#475569] text-xs sm:text-sm leading-relaxed font-normal font-satoshi">
              We partner with forward-thinking founders and marketing teams who demand real business outcomes — qualified pipeline, organic revenue, and long-term brand growth.
            </p>

          </div>

          {/* ================= RIGHT COLUMN: 4 STAT CARDS ================= */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center">
            
            <div className="relative z-10 w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Card 1: 850+ Vetted Media Outlets */}
              <div className="p-5 rounded-xl bg-[#edf5fd] border border-[#bfdbfe] hover:border-[#3b82f6] transition-all flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-[#bfdbfe] p-2 flex items-center justify-center shrink-0">
                  <Image
                    src="/images/purpose/icon-users-3d.png"
                    alt="850+ Vetted Media Outlets"
                    width={36}
                    height={36}
                    className="object-contain"
                  />
                </div>
                <div className="text-left">
                  <span className="font-bebas text-3xl text-[#172554] block leading-none tracking-[0.08em]">
                    850+
                  </span>
                  <span className="font-bold text-xs tracking-wider text-[#172554] uppercase block mt-1">
                    Vetted Media Outlets
                  </span>
                  <span className="text-[10px] font-mono text-[#3b82f6] block font-semibold">
                    High-Trust Global Media
                  </span>
                </div>
              </div>

              {/* Card 2: 100% Manual Outreach */}
              <div className="p-5 rounded-xl bg-[#edf5fd] border border-[#bfdbfe] hover:border-[#3b82f6] transition-all flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-[#bfdbfe] p-2 flex items-center justify-center shrink-0">
                  <Image
                    src="/images/purpose/icon-handshake-3d.png"
                    alt="100% Manual Outreach"
                    width={36}
                    height={36}
                    className="object-contain"
                  />
                </div>
                <div className="text-left">
                  <span className="font-bebas text-3xl text-[#172554] block leading-none tracking-[0.08em]">
                    100%
                  </span>
                  <span className="font-bold text-xs tracking-wider text-[#172554] uppercase block mt-1">
                    Manual Outreach
                  </span>
                  <span className="text-[10px] font-mono text-[#3b82f6] block font-semibold">
                    Zero PBNs or spam
                  </span>
                </div>
              </div>

              {/* Card 3: 7-14d Turnaround Time */}
              <div className="p-5 rounded-xl bg-[#edf5fd] border border-[#bfdbfe] hover:border-[#3b82f6] transition-all flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-[#bfdbfe] p-2 flex items-center justify-center shrink-0">
                  <Image
                    src="/images/purpose/icon-clock-3d.png"
                    alt="7-14d Turnaround Time"
                    width={36}
                    height={36}
                    className="object-contain"
                  />
                </div>
                <div className="text-left">
                  <span className="font-bebas text-3xl text-[#172554] block leading-none tracking-[0.08em]">
                    7–14d
                  </span>
                  <span className="font-bold text-xs tracking-wider text-[#172554] uppercase block mt-1">
                    Turnaround Time
                  </span>
                  <span className="text-[10px] font-mono text-[#3b82f6] block font-semibold">
                    Fast publication
                  </span>
                </div>
              </div>

              {/* Card 4: 95+ Target PageSpeed */}
              <div className="p-5 rounded-xl bg-[#edf5fd] border border-[#bfdbfe] hover:border-[#3b82f6] transition-all flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-[#bfdbfe] p-2 flex items-center justify-center shrink-0">
                  <Image
                    src="/images/purpose/icon-gauge-3d.png"
                    alt="95+ Target PageSpeed"
                    width={36}
                    height={36}
                    className="object-contain"
                  />
                </div>
                <div className="text-left">
                  <span className="font-bebas text-3xl text-[#172554] block leading-none tracking-[0.08em]">
                    95+
                  </span>
                  <span className="font-bold text-xs tracking-wider text-[#172554] uppercase block mt-1">
                    Target PageSpeed
                  </span>
                  <span className="text-[10px] font-mono text-[#3b82f6] block font-semibold">
                    Core Web Vitals Pass
                  </span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
