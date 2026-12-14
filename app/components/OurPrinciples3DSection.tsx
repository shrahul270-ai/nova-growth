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
      className="relative py-10 sm:py-14 px-4 sm:px-6 md:px-12 z-10 max-w-7xl mx-auto font-satoshi"
    >
      {/* Outer Card with Modern Industrial styling */}
      <div className="relative rounded-2xl overflow-hidden border border-[#bfdbfe] shadow-xl bg-white p-6 sm:p-10 text-[#0f172a]">
        {/* Ambient Violet Highlights */}
        <div 
          className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(91, 155, 213,0.18)_0%,transparent_70%)] pointer-events-none" 
          aria-hidden="true" 
        />
        <div 
          className="absolute -bottom-32 -left-32 w-[550px] h-[550px] bg-[radial-gradient(circle,rgba(23, 37, 84,0.18)_0%,transparent_70%)] pointer-events-none" 
          aria-hidden="true" 
        />

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 relative z-10">
          
          {/* Glowing Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-[#1d4ed8] text-xs font-mono tracking-normal uppercase mb-3 font-bold">
            <span className="w-2 h-2 rounded-full bg-[#5b9bd5] animate-pulse" />
            <span>Our Core Principles</span>
            <span className="w-2 h-2 rounded-full bg-[#5b9bd5] animate-pulse" />
          </div>

          {/* Heading */}
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f172a] tracking-tight leading-snug">
            How We Deliver <span className="text-[#2563eb]">Consistent Excellence</span>
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PRINCIPLES.map((card, idx) => (
            <div
              key={idx}
              className="relative p-6 rounded-xl bg-[#f8fafc] border border-[#bfdbfe] hover:border-[#5b9bd5] transition-all flex flex-col justify-start"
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
                className="w-12 h-[1px] bg-gradient-to-r from-transparent via-[#5b9bd5] to-transparent my-3 mx-auto" 
                aria-hidden="true" 
              />

              {/* Card Title */}
              <h3 className="text-[15px] font-bold text-[#0f172a] mb-1.5 text-center leading-snug tracking-tight">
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
