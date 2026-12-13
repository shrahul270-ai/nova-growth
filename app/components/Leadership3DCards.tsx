"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2, ShieldCheck } from "lucide-react";

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  avatarSrc: string;
  avatarAlt: string;
  badgeLabel: string;
  profileUrl?: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Aarav Mehta",
    role: "Founder & Lead Digital Strategist",
    bio: "Founder of Balaji Prime Media in Mansarovar, Jaipur with hands-on experience in technical SEO, Google Business Profile growth, and editorial digital PR for local and national brands.",
    avatarSrc: "/images/leadership/real-avatar-rahul.png",
    avatarAlt: "Aarav Mehta - Founder & Lead Digital Strategist",
    badgeLabel: "LinkedIn Profile →",
    profileUrl: "https://www.linkedin.com/company/balajiprimemedia",
  },
  {
    name: "Engineering Team",
    role: "Full-Stack Web Developers",
    bio: "Next.js, React, and WordPress developers focused on fast mobile-first websites, Core Web Vitals optimization, and clean technical SEO foundations.",
    avatarSrc: "/images/leadership/real-avatar-engineering.png",
    avatarAlt: "Engineering Team - Full-Stack Web Developers",
    badgeLabel: "Jaipur Web Team",
  },
  {
    name: "Editorial PR Desk",
    role: "Editorial Outreach & Content",
    bio: "Outreach coordinators managing direct editorial pitching with vetted industry publications and digital news portals in compliance with Google Search Essentials.",
    avatarSrc: "/images/leadership/real-avatar-media.png",
    avatarAlt: "Editorial PR Desk - Outreach & Content",
    badgeLabel: "Google Policy Aligned",
  },
];

export default function Leadership3DCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch font-satoshi">
      {TEAM_MEMBERS.map((member, idx) => (
        <div
          key={idx}
          className="relative rounded-3xl p-7 sm:p-8 bg-white/88 backdrop-blur-md border border-white/85 shadow-[0_14px_34px_rgba(28,52,92,0.06)] hover:shadow-[0_20px_44px_rgba(28,52,92,0.10)] hover:border-[#4A78B0]/50 transition-all duration-300 flex flex-col items-center text-center justify-between group"
        >
          {/* Avatar with crisp border */}
          <div className="w-24 h-24 rounded-full p-1 bg-[#E6EDF6] border-2 border-[#4A78B0] mb-5 overflow-hidden shrink-0 shadow-sm group-hover:scale-105 transition-transform">
            <Image
              src={member.avatarSrc}
              alt={member.avatarAlt}
              width={96}
              height={96}
              className="w-full h-full object-cover rounded-full"
              priority
            />
          </div>

          {/* Name & Role */}
          <div className="mb-3">
            <h3 className="text-xl font-bold text-[#020C21] group-hover:text-[#4A78B0] transition-colors">
              {member.name}
            </h3>
            <span className="font-mono text-xs font-bold text-[#4A78B0] uppercase tracking-wider block mt-1">
              {member.role}
            </span>
          </div>

          {/* Bio */}
          <p className="text-xs sm:text-sm text-[#4D5B77] leading-relaxed font-normal mb-5 my-auto">
            {member.bio}
          </p>

          {/* Verification Badge */}
          <div className="w-full pt-4 border-t border-[#DDE4EE] flex items-center justify-between text-[11px] font-mono text-[#59627E]">
            {member.profileUrl ? (
              <a
                href={member.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[#4A78B0] hover:text-[#020C21] hover:underline font-semibold"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#4A78B0]" />
                <span>{member.badgeLabel}</span>
              </a>
            ) : (
              <span className="flex items-center gap-1.5 text-[#4A78B0] font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{member.badgeLabel}</span>
              </span>
            )}
            <span className="text-[#59627E]">Mansarovar, Jaipur</span>
          </div>
        </div>
      ))}
    </div>
  );
}
