"use client";

import React from "react";
import Image from "next/image";

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
  accentBg: string;
  avatarSrc?: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Pravendra Saini",
    role: "App Development & Full-Stack Development",
    bio: "Builds scalable mobile applications and end-to-end full-stack web architectures with clean APIs, databases, and fast interfaces.",
    initials: "PS",
    accentBg: "from-[#e0f2fe] to-[#bae6fd] text-[#0369a1] border-[#7dd3fc]",
  },
  {
    name: "Rupesh",
    role: "SMM & Video Editor",
    bio: "Leads Social Media Marketing (SMM) campaigns, short-form reels, and high-retention brand video editing across digital channels.",
    initials: "R",
    accentBg: "from-[#eff6ff] to-[#dbeafe] text-[#1d4ed8] border-[#93c5fd]",
    avatarSrc: "/images/leadership/rupesh.jpg",
  },
  {
    name: "Dimple",
    role: "Website Designer",
    bio: "Crafts clean, responsive UI/UX layouts and conversion-focused website designs tailored to modern brand identities.",
    initials: "D",
    accentBg: "from-[#eef2ff] to-[#e0e7ff] text-[#4338ca] border-[#a5b4fc]",
  },
  {
    name: "Jyoti",
    role: "E-Commerce Account Handler & Listing Specialist",
    bio: "Manages marketplace seller accounts, catalog optimization, and high-converting product listings across e-commerce platforms.",
    initials: "J",
    accentBg: "from-[#ecfeff] to-[#cffafe] text-[#0e7490] border-[#67e8f9]",
  },
  {
    name: "Sanjana",
    role: "On-Page & Off-Page SEO Specialist",
    bio: "Executes on-page content optimization, keyword mapping, and white-hat off-page authority link building for sustainable organic growth.",
    initials: "S",
    accentBg: "from-[#f0f9ff] to-[#e0f2fe] text-[#0284c7] border-[#7dd3fc]",
  },
  {
    name: "Praveen Sahu",
    role: "WordPress Developer & SEO, GEO, AEO, AXO Specialist",
    bio: "Develops custom WordPress websites and Core Web Vitals optimizations while specializing in SEO, GEO, AEO, and AXO for modern search and AI visibility.",
    initials: "PS",
    accentBg: "from-[#eff6ff] to-[#dbeafe] text-[#1e40af] border-[#93c5fd]",
  },
];

export default function Leadership3DCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch font-satoshi">
      {TEAM_MEMBERS.map((member, idx) => (
        <div
          key={idx}
          className="relative rounded-2xl p-6 bg-white border border-[#bfdbfe] shadow-sm hover:shadow-lg hover:border-[#5b9bd5] transition-all duration-300 flex flex-col items-center text-center group"
        >
          {/* Avatar / Monogram */}
          {member.avatarSrc ? (
            <div className="w-20 h-20 rounded-full p-0.5 bg-[#edf5fd] border-2 border-[#5b9bd5] mb-4 overflow-hidden shrink-0 shadow-xs group-hover:scale-105 transition-transform">
              <Image
                src={member.avatarSrc}
                alt={`${member.name} - ${member.role}`}
                width={80}
                height={80}
                className="w-full h-full object-cover object-[50%_22%] rounded-full"
              />
            </div>
          ) : (
            <div
              className={`w-20 h-20 rounded-full bg-gradient-to-br ${member.accentBg} border-2 mb-4 flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform`}
            >
              <span className="text-lg font-extrabold tracking-tight">
                {member.initials}
              </span>
            </div>
          )}

          {/* Name & Role */}
          <div className="mb-2.5">
            <h3 className="text-base sm:text-[17px] font-bold text-[#0f172a] group-hover:text-[#2563eb] transition-colors tracking-tight leading-snug">
              {member.name}
            </h3>
            <span className="font-mono text-[11px] font-bold text-[#1d4ed8] uppercase tracking-wide block mt-1 leading-snug">
              {member.role}
            </span>
          </div>

          {/* Bio */}
          <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed font-normal">
            {member.bio}
          </p>
        </div>
      ))}
    </div>
  );
}
