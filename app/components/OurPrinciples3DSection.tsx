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
    title: "Mobile-First Speed",
    description:
      "We build lightweight websites using clean HTML, compressed images, and server-side rendering so local mobile visitors load pages quickly.",
    iconSrc: "/images/principles/3d-rocket.png",
    iconAlt: "Mobile-First Speed 3D Rocket",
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
      {/* Outer Card with Crystal Glass styling */}
      <div className="relative rounded-3xl overflow-hidden border border-white/85 shadow-[0_18px_40px_rgba(28,52,92,0.07)] bg-white/85 backdrop-blur-md p-6 sm:p-10 lg:p-14 text-[#020C21]">
        {/* Ambient Highlights */}
        <div 
          className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(74,120,176,0.14)_0%,transparent_70%)] pointer-events-none" 
          aria-hidden="true" 
        />
        <div 
          className="absolute -bottom-32 -left-32 w-[550px] h-[550px] bg-[radial-gradient(circle,rgba(15,27,49,0.08)_0%,transparent_70%)] pointer-events-none" 
          aria-hidden="true" 
        />

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16 relative z-10">
          
          {/* Glowing Pill Badge */}
          <div className="inline-flex items-center gap-2.5 px-5 py-1.5 rounded-full bg-[#E6EDF6] border border-[#DDE4EE] text-[#4A78B0] text-xs font-mono tracking-wider uppercase mb-4 font-bold">
            <span className="w-2 h-2 rounded-full bg-[#4A78B0] animate-pulse" />
            <span>OUR CORE PRINCIPLES // 03</span>
            <span className="w-2 h-2 rounded-full bg-[#4A78B0] animate-pulse" />
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#020C21] tracking-tight leading-tight">
            HOW WE DELIVER <span className="text-[#4A78B0]">CONSISTENT EXCELLENCE</span>
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PRINCIPLES.map((card, idx) => (
            <div
              key={idx}
              className="relative p-6 sm:p-7 rounded-2xl bg-[#F3F8FC] border border-[#DDE4EE] hover:border-[#4A78B0]/60 transition-all flex flex-col justify-start"
            >
              {/* Icon */}
              <div className="relative w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <Image
                  src={card.iconSrc}
                  alt={card.iconAlt}
                  width={80}
                  height={80}
                  className="object-contain filter grayscale"
                  priority
                />
              </div>

              {/* Specular Light Bar */}
              <div 
                className="w-12 h-[1px] bg-gradient-to-r from-transparent via-[#4A78B0] to-transparent my-3 mx-auto" 
                aria-hidden="true" 
              />

              {/* Card Title */}
              <h3 className="text-lg sm:text-xl font-bold text-[#020C21] mb-2.5 text-center leading-snug tracking-tight">
                {card.title}
              </h3>

              {/* Card Description */}
              <p className="text-xs text-[#4D5B77] leading-relaxed font-normal text-center">
                {card.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
