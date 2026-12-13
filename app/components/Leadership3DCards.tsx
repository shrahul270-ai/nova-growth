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
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "SEO & Growth Leadership",
    role: "Head of Technical SEO & Strategy",
    bio: "Enterprise search specialists at Balaji Prime Media with over 7 years executing technical SEO, high-DA editorial outreach, and international organic acquisition.",
    avatarSrc: "/images/leadership/real-avatar-rahul.png",
    avatarAlt: "SEO & Growth Leadership - Balaji Prime Media",
  },
  {
    name: "Engineering Team",
    role: "Full-Stack Web Architects",
    bio: "Next.js & modern frontend developers focused on ultra-fast headless architectures, Core Web Vitals optimization, and high-converting performance pipelines.",
    avatarSrc: "/images/leadership/real-avatar-engineering.png",
    avatarAlt: "Engineering Team - Full-Stack Web Architects",
  },
  {
    name: "Media Relations Lead",
    role: "Head of Editorial Outreach & Digital PR",
    bio: "Publisher specialist managing direct relationships with 850+ vetted digital publications across Tier-1 US, UK, and global editorial networks.",
    avatarSrc: "/images/leadership/real-avatar-media.png",
    avatarAlt: "Media Relations Lead - Editorial Outreach & Digital PR",
  },
];

export default function Leadership3DCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch font-satoshi">
      {TEAM_MEMBERS.map((member, idx) => (
        <div
          key={idx}
          className="relative rounded-2xl p-7 sm:p-8 bg-white border border-[#bfdbfe] shadow-md hover:shadow-xl hover:border-blue-500 transition-all duration-300 flex flex-col items-center text-center justify-between group"
        >
          {/* Avatar with crisp border */}
          <div className="w-24 h-24 rounded-full p-1 bg-[#edf5fd] border-2 border-blue-400 mb-5 overflow-hidden shrink-0 shadow-sm group-hover:scale-105 transition-transform">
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
            <h3 className="text-xl font-bold text-[#0f172a] group-hover:text-blue-600 transition-colors">
              {member.name}
            </h3>
            <span className="font-mono text-xs font-bold text-[#1d4ed8] uppercase tracking-wider block mt-1">
              {member.role}
            </span>
          </div>

          {/* Bio */}
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed font-normal mb-5 my-auto">
            {member.bio}
          </p>

          {/* Verification Badge */}
          <div className="w-full pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-[#64748b]">
            <span className="flex items-center gap-1.5 text-emerald-600 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Verified Executive</span>
            </span>
            <span className="text-slate-400">Jaipur HQ</span>
          </div>
        </div>
      ))}
    </div>
  );
}
