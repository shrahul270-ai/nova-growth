"use client";

import React from "react";
import Image from "next/image";

export default function OurPurpose3DSection() {
  return (
    <section 
      id="about-purpose" 
      className="relative py-14 sm:py-20 px-4 sm:px-6 md:px-12 z-10 max-w-7xl mx-auto"
    >
      {/* Outer Card with Crystal Glass styling */}
      <div className="relative rounded-3xl overflow-hidden border border-white/85 shadow-[0_18px_40px_rgba(28,52,92,0.07)] bg-white/85 backdrop-blur-md p-6 sm:p-10 lg:p-14 text-[#020C21] font-satoshi">
        {/* Ambient Highlights */}
        <div 
          className="absolute -top-24 -right-24 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(74,120,176,0.14)_0%,transparent_70%)] pointer-events-none" 
          aria-hidden="true" 
        />
        <div 
          className="absolute -bottom-24 -left-24 w-[450px] h-[450px] bg-[radial-gradient(circle,rgba(15,27,49,0.08)_0%,transparent_70%)] pointer-events-none" 
          aria-hidden="true" 
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* ================= LEFT COLUMN ================= */}
          <div className="lg:col-span-6 flex flex-col items-start">
            
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#E6EDF6] border border-[#DDE4EE] text-[#4A78B0] text-xs font-mono tracking-wider uppercase mb-5 font-bold">
              <span className="w-2 h-2 rounded-full bg-[#4A78B0] animate-pulse" />
              <span>OUR PURPOSE // 02</span>
            </div>

            {/* Main Headline */}
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.04] text-[#020C21] mb-6">
              WE HELP BUSINESSES WIN IN THE WORLD&apos;S MOST{" "}
              <span className="text-[#4A78B0]">COMPETITIVE</span> SEARCH MARKETS.
            </h2>

            {/* Description Body Paragraphs */}
            <p className="text-[#4D5B77] text-xs sm:text-sm leading-relaxed mb-4 font-normal font-satoshi">
              Founded on the principle that digital marketing should be measurable, ethical, and high-ROI, Balaji Prime Media combines deep engineering discipline with data-driven outreach.
            </p>
            <p className="text-[#4D5B77] text-xs sm:text-sm leading-relaxed font-normal font-satoshi">
              We partner with forward-thinking founders and marketing teams who demand real business outcomes — qualified pipeline, organic revenue, and long-term brand growth.
            </p>

          </div>

          {/* ================= RIGHT COLUMN: 4 STAT CARDS ================= */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center">
            
            <div className="relative z-10 w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Card 1: Curated Media Outlets */}
              <div className="p-5 rounded-2xl bg-[#F3F8FC] border border-[#DDE4EE] hover:border-[#4A78B0]/60 transition-all flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-[#DDE4EE] p-2 flex items-center justify-center shrink-0">
                  <Image
                    src="/images/purpose/icon-users-3d.png"
                    alt="Curated Vetted Media Outlets"
                    width={36}
                    height={36}
                    className="object-contain filter grayscale"
                  />
                </div>
                <div className="text-left">
                  <span className="text-2xl font-extrabold text-[#020C21] block leading-none tracking-tight">
                    CURATED
                  </span>
                  <span className="text-xs font-bold tracking-wider text-[#020C21] uppercase block mt-1">
                    Vetted Media Outlets
                  </span>
                  <span className="text-[10px] font-mono text-[#4A78B0] block">
                    High-Trust Global Media
                  </span>
                </div>
              </div>

              {/* Card 2: 100% Manual Outreach */}
              <div className="p-5 rounded-2xl bg-[#F3F8FC] border border-[#DDE4EE] hover:border-[#4A78B0]/60 transition-all flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-[#DDE4EE] p-2 flex items-center justify-center shrink-0">
                  <Image
                    src="/images/purpose/icon-handshake-3d.png"
                    alt="100% Manual Outreach"
                    width={36}
                    height={36}
                    className="object-contain filter grayscale"
                  />
                </div>
                <div className="text-left">
                  <span className="text-2xl font-extrabold text-[#020C21] block leading-none tracking-tight">
                    100%
                  </span>
                  <span className="text-xs font-bold tracking-wider text-[#020C21] uppercase block mt-1">
                    Manual Outreach
                  </span>
                  <span className="text-[10px] font-mono text-[#4A78B0] block">
                    Zero PBNs or spam
                  </span>
                </div>
              </div>

              {/* Card 3: 7-14d Turnaround Time */}
              <div className="p-5 rounded-2xl bg-[#F3F8FC] border border-[#DDE4EE] hover:border-[#4A78B0]/60 transition-all flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-[#DDE4EE] p-2 flex items-center justify-center shrink-0">
                  <Image
                    src="/images/purpose/icon-clock-3d.png"
                    alt="7-14d Turnaround Time"
                    width={36}
                    height={36}
                    className="object-contain filter grayscale"
                  />
                </div>
                <div className="text-left">
                  <span className="text-2xl font-extrabold text-[#020C21] block leading-none tracking-tight">
                    7–14d
                  </span>
                  <span className="text-xs font-bold tracking-wider text-[#020C21] uppercase block mt-1">
                    Turnaround Time
                  </span>
                  <span className="text-[10px] font-mono text-[#4A78B0] block">
                    Fast publication
                  </span>
                </div>
              </div>

              {/* Card 4: Core Web Vitals Focus */}
              <div className="p-5 rounded-2xl bg-[#F3F8FC] border border-[#DDE4EE] hover:border-[#4A78B0]/60 transition-all flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-[#DDE4EE] p-2 flex items-center justify-center shrink-0">
                  <Image
                    src="/images/purpose/icon-gauge-3d.png"
                    alt="Core Web Vitals Focus"
                    width={36}
                    height={36}
                    className="object-contain filter grayscale"
                  />
                </div>
                <div className="text-left">
                  <span className="text-2xl font-extrabold text-[#020C21] block leading-none tracking-tight">
                    CWV
                  </span>
                  <span className="text-xs font-bold tracking-wider text-[#020C21] uppercase block mt-1">
                    Mobile-First Speed
                  </span>
                  <span className="text-[10px] font-mono text-[#4A78B0] block">
                    Core Web Vitals Focus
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
