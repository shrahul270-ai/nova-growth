"use client";

import React from "react";
import Image from "next/image";

export default function OurPurpose3DSection() {
  return (
    <section 
      id="about-purpose" 
      className="relative py-10 sm:py-14 px-4 sm:px-6 md:px-12 z-10 max-w-7xl mx-auto"
    >
      {/* Outer Card with Modern Industrial styling */}
      <div className="relative rounded-2xl overflow-hidden border border-[#bfdbfe] shadow-xl bg-white p-6 sm:p-10 text-[#0f172a] font-satoshi">
        {/* Ambient Violet Highlights */}
        <div 
          className="absolute -top-24 -right-24 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(91, 155, 213,0.18)_0%,transparent_70%)] pointer-events-none" 
          aria-hidden="true" 
        />
        <div 
          className="absolute -bottom-24 -left-24 w-[450px] h-[450px] bg-[radial-gradient(circle,rgba(23, 37, 84,0.18)_0%,transparent_70%)] pointer-events-none" 
          aria-hidden="true" 
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* ================= LEFT COLUMN ================= */}
          <div className="lg:col-span-6 flex flex-col items-start">
            
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-[#1d4ed8] text-xs font-mono tracking-normal uppercase mb-4 font-bold">
              <span className="w-2 h-2 rounded-full bg-[#5b9bd5] animate-pulse" />
              <span>Our Purpose</span>
            </div>

            {/* Main Headline */}
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight leading-snug text-[#0f172a] mb-3">
              We Help Businesses Win in the World&apos;s Most{" "}
              <span className="text-[#2563eb]">Competitive</span> Search Markets.
            </h2>

            {/* Description Body Paragraphs */}
            <p className="text-[#475569] text-xs sm:text-[13.5px] leading-relaxed mb-3 font-normal font-satoshi">
              Founded on the principle that digital marketing should be measurable, ethical, and high-ROI, Balaji Prime Media combines deep engineering discipline with data-driven outreach.
            </p>
            <p className="text-[#475569] text-xs sm:text-[13.5px] leading-relaxed font-normal font-satoshi">
              We partner with forward-thinking founders and marketing teams who demand real business outcomes — qualified pipeline, organic revenue, and long-term brand growth.
            </p>

          </div>

          {/* ================= RIGHT COLUMN: 4 STAT CARDS ================= */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center">
            
            <div className="relative z-10 w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Card 1: 850+ Vetted Media Outlets */}
              <div className="p-5 rounded-xl bg-[#f8fafc] border border-[#bfdbfe] hover:border-[#5b9bd5] transition-all flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#edf5fd] border border-[#bfdbfe] p-2 flex items-center justify-center shrink-0">
                  <Image
                    src="/images/purpose/icon-users-3d.png"
                    alt="850+ Vetted Media Outlets"
                    width={36}
                    height={36}
                    className="object-contain"
                  />
                </div>
                <div className="text-left">
                  <span className="text-xl font-extrabold text-[#0f172a] block leading-none tracking-tight">
                    850+
                  </span>
                  <span className="text-xs font-bold text-[#0f172a] block mt-1">
                    Vetted Media Outlets
                  </span>
                  <span className="text-[11px] font-mono text-[#2563eb] block">
                    High-Trust Global Media
                  </span>
                </div>
              </div>

              {/* Card 2: 100% Manual Outreach */}
              <div className="p-5 rounded-xl bg-[#f8fafc] border border-[#bfdbfe] hover:border-[#5b9bd5] transition-all flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#edf5fd] border border-[#bfdbfe] p-2 flex items-center justify-center shrink-0">
                  <Image
                    src="/images/purpose/icon-handshake-3d.png"
                    alt="100% Manual Outreach"
                    width={36}
                    height={36}
                    className="object-contain"
                  />
                </div>
                <div className="text-left">
                  <span className="text-xl font-extrabold text-[#0f172a] block leading-none tracking-tight">
                    100%
                  </span>
                  <span className="text-xs font-bold text-[#0f172a] block mt-1">
                    Manual Outreach
                  </span>
                  <span className="text-[11px] font-mono text-[#2563eb] block">
                    Zero PBNs or spam
                  </span>
                </div>
              </div>

              {/* Card 3: 7-14d Turnaround Time */}
              <div className="p-5 rounded-xl bg-[#f8fafc] border border-[#bfdbfe] hover:border-[#5b9bd5] transition-all flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#edf5fd] border border-[#bfdbfe] p-2 flex items-center justify-center shrink-0">
                  <Image
                    src="/images/purpose/icon-clock-3d.png"
                    alt="7-14d Turnaround Time"
                    width={36}
                    height={36}
                    className="object-contain"
                  />
                </div>
                <div className="text-left">
                  <span className="text-xl font-extrabold text-[#0f172a] block leading-none tracking-tight">
                    7–14d
                  </span>
                  <span className="text-xs font-bold text-[#0f172a] block mt-1">
                    Turnaround Time
                  </span>
                  <span className="text-[11px] font-mono text-[#2563eb] block">
                    Fast publication
                  </span>
                </div>
              </div>

              {/* Card 4: 95+ Target PageSpeed */}
              <div className="p-5 rounded-xl bg-[#f8fafc] border border-[#bfdbfe] hover:border-[#5b9bd5] transition-all flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#edf5fd] border border-[#bfdbfe] p-2 flex items-center justify-center shrink-0">
                  <Image
                    src="/images/purpose/icon-gauge-3d.png"
                    alt="95+ Target PageSpeed"
                    width={36}
                    height={36}
                    className="object-contain"
                  />
                </div>
                <div className="text-left">
                  <span className="text-2xl font-extrabold text-[#0f172a] block leading-none tracking-tight">
                    95+
                  </span>
                  <span className="text-xs font-bold text-[#0f172a] block mt-1">
                    Target PageSpeed
                  </span>
                  <span className="text-[11px] font-mono text-[#2563eb] block">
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
