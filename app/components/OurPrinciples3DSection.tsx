"use client";

import React from "react";
import Image from "next/image";

interface PrincipleCard {
  title: string;
  description: string;
  iconSrc: string;
  iconAlt: string;
}

const PRINCIPLES: PrincipleCard[] = [
  {
    title: "Data-Driven Engineering",
    description:
      "We do not guess. Every SEO campaign, code deployment, and content piece is backed by comprehensive search data, user intent metrics, and statistical significance.",
    iconSrc: "/images/principles/3d-laptop.png",
    iconAlt: "Data-Driven Engineering 3D Laptop with Chart",
  },
  {
    title: "Global Mindset & Reach",
    description:
      "Operating seamlessly across time zones, we help brands expand their footprint into Tier-1 English-speaking markets (US, UK, Canada, Australia) and the Middle East.",
    iconSrc: "/images/principles/3d-globe.png",
    iconAlt: "Global Mindset & Reach 3D Globe with Orbital Rings",
  },
  {
    title: "Uncompromising Performance",
    description:
      "We believe digital performance is a competitive advantage. Our web applications consistently score 95+ on Google PageSpeed Insights and pass all Core Web Vitals.",
    iconSrc: "/images/principles/3d-rocket.png",
    iconAlt: "Uncompromising Performance 3D Rocket",
  },
  {
    title: "Complete Transparency",
    description:
      "No vanity metrics. We provide live Data Studio dashboards, transparent weekly progress reports, and direct Slack communication with your lead strategist.",
    iconSrc: "/images/principles/3d-shield.png",
    iconAlt: "Complete Transparency 3D Shield with Checkmark",
  },
];

export default function OurPrinciples3DSection() {
  return (
    <section 
      id="about-principles" 
      className="relative py-14 sm:py-20 px-4 sm:px-6 md:px-12 z-10 max-w-7xl mx-auto font-satoshi"
    >
      {/* Outer Card with Modern Blueprint styling */}
      <div className="relative rounded-2xl overflow-hidden border border-[#bfdbfe] shadow-md bg-white p-6 sm:p-10 lg:p-14 text-[#0f172a]">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16 relative z-10">
          
          {/* Glowing Pill Badge */}
          <div className="inline-flex items-center gap-2.5 px-5 py-1.5 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-[#1d4ed8] text-xs font-bold tracking-widest uppercase mb-4">
            <span className="w-2 h-2 rounded-full bg-[#3b82f6] animate-pulse" />
            <span>OUR CORE PRINCIPLES // 03</span>
            <span className="w-2 h-2 rounded-full bg-[#3b82f6] animate-pulse" />
          </div>

          {/* Heading */}
          <h2 className="font-bebas text-3xl sm:text-5xl lg:text-6xl text-[#172554] tracking-[0.06em] uppercase leading-tight">
            HOW WE DELIVER <span className="text-[#3b82f6]">CONSISTENT EXCELLENCE</span>
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PRINCIPLES.map((card, idx) => (
            <div
              key={idx}
              className="relative p-6 sm:p-7 rounded-xl bg-[#edf5fd] border border-[#bfdbfe] hover:border-[#3b82f6] transition-all flex flex-col justify-start"
            >
              {/* Icon */}
              <div className="relative w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <Image
                  src={card.iconSrc}
                  alt={card.iconAlt}
                  width={80}
                  height={80}
                  className="object-contain"
                  priority
                />
              </div>

              {/* Specular Light Bar */}
              <div 
                className="w-12 h-[1px] bg-gradient-to-r from-transparent via-[#3b82f6] to-transparent my-3 mx-auto" 
                aria-hidden="true" 
              />

              {/* Card Title */}
              <h3 className="font-bebas text-lg sm:text-xl text-[#172554] mb-2.5 text-center leading-snug tracking-[0.08em] uppercase">
                {card.title}
              </h3>

              {/* Card Description */}
              <p className="text-xs text-[#475569] leading-relaxed font-normal text-center">
                {card.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
