"use client";

import React from "react";
import Image from "next/image";
import { Code2, Video, Palette, ShoppingBag, Search, Globe } from "lucide-react";

interface TeamMember {
  name: string;
  handle: string;
  role: string;
  bio: string;
  initials: string;
  accentBg: string;
  skills: string[];
  tag: string;
  icon: React.ReactNode;
  avatarSrc?: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Pravendra Saini",
    handle: "pravendra.dev",
    role: "App Development & Full-Stack Development",
    bio: "Builds scalable mobile applications and end-to-end full-stack web architectures with clean APIs, databases, and fast interfaces.",
    initials: "PS",
    accentBg: "from-[#e0f2fe]/70 to-[#bae6fd]/70 text-[#0369a1] border-[#7dd3fc]/80",
    skills: ["Mobile Apps", "Full-Stack", "REST & APIs"],
    tag: "engineering",
    icon: <Code2 className="w-3.5 h-3.5" />,
  },
  {
    name: "Rupesh",
    handle: "rupesh.media",
    role: "SMM & Video Editor",
    bio: "Leads Social Media Marketing (SMM) campaigns, short-form reels, and high-retention brand video editing across digital channels.",
    initials: "R",
    accentBg: "from-[#eff6ff]/70 to-[#dbeafe]/70 text-[#1d4ed8] border-[#93c5fd]/80",
    skills: ["SMM", "Video Editing", "Brand Reels"],
    tag: "creative",
    icon: <Video className="w-3.5 h-3.5" />,
    avatarSrc: "/images/leadership/rupesh.jpg",
  },
  {
    name: "Dimple",
    handle: "dimple.design",
    role: "Website Designer",
    bio: "Crafts clean, responsive UI/UX layouts and conversion-focused website designs tailored to modern brand identities.",
    initials: "D",
    accentBg: "from-[#eef2ff]/70 to-[#e0e7ff]/70 text-[#4338ca] border-[#a5b4fc]/80",
    skills: ["UI/UX", "Web Design", "Responsive"],
    tag: "design",
    icon: <Palette className="w-3.5 h-3.5" />,
  },
  {
    name: "Jyoti",
    handle: "jyoti.ecom",
    role: "E-Commerce Account Handler & Listing Specialist",
    bio: "Manages marketplace seller accounts, catalog optimization, and high-converting product listings across e-commerce platforms.",
    initials: "J",
    accentBg: "from-[#ecfeff]/70 to-[#cffafe]/70 text-[#0e7490] border-[#67e8f9]/80",
    skills: ["Marketplaces", "Catalog Ops", "Listings"],
    tag: "commerce",
    icon: <ShoppingBag className="w-3.5 h-3.5" />,
  },
  {
    name: "Sanjana",
    handle: "sanjana.seo",
    role: "On-Page & Off-Page SEO Specialist",
    bio: "Executes on-page content optimization, keyword mapping, and white-hat off-page authority link building for sustainable organic growth.",
    initials: "S",
    accentBg: "from-[#f0f9ff]/70 to-[#e0f2fe]/70 text-[#0284c7] border-[#7dd3fc]/80",
    skills: ["On-Page SEO", "Off-Page PR", "Link Building"],
    tag: "search",
    icon: <Search className="w-3.5 h-3.5" />,
  },
  {
    name: "Praveen Sahu",
    handle: "praveen.wp",
    role: "WordPress Developer & SEO, GEO, AEO, AXO Specialist",
    bio: "Develops custom WordPress websites and Core Web Vitals optimizations while specializing in SEO, GEO, AEO, and AXO for modern search and AI visibility.",
    initials: "PS",
    accentBg: "from-[#eff6ff]/70 to-[#dbeafe]/70 text-[#1e40af] border-[#93c5fd]/80",
    skills: ["WordPress", "SEO & GEO", "AEO & AXO"],
    tag: "wp-search",
    icon: <Globe className="w-3.5 h-3.5" />,
  },
];

export default function Leadership3DCards() {
  return (
    <div className="relative w-full font-satoshi">
      {/* Subtle Ambient Orbs behind the strip so card transparency is clearly visible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 left-1/4 w-72 h-44 rounded-full bg-sky-300/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 right-1/4 w-80 h-44 rounded-full bg-blue-400/25 blur-3xl"
      />

      {/* Continuous Horizontal Sliding Marquee Container */}
      <div className="relative w-full overflow-hidden py-3 [mask-image:linear-gradient(90deg,transparent_0%,#000_5%,#000_95%,transparent_100%)]">
        <div className="animate-marquee-scroll [animation-duration:34s] flex items-stretch">
          {[0, 1].map((dupIdx) => (
            <div
              key={dupIdx}
              className="flex items-stretch gap-5 sm:gap-6 shrink-0 pr-5 sm:pr-6"
            >
              {TEAM_MEMBERS.map((member) => (
                <div
                  key={`${dupIdx}-${member.handle}`}
                  className="relative w-[290px] sm:w-[340px] shrink-0 rounded-2xl bg-white/25 backdrop-blur-xl border border-white/70 ring-1 ring-[#93c5fd]/50 shadow-[0_12px_36px_rgba(37,99,235,0.08)] hover:bg-white/40 hover:border-[#60a5fa] hover:shadow-[0_18px_44px_rgba(37,99,235,0.16)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden group text-left"
                >
                  {/* Top Translucent Gradient Line */}
                  <div className="h-1 w-full bg-gradient-to-r from-[#5b9bd5]/80 via-[#38bdf8]/80 to-[#2563eb]/80" />

                  <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                    <div>
                      {/* Developer Window Top Bar */}
                      <div className="flex items-center justify-between gap-2 pb-3 mb-3.5 border-b border-blue-200/50">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="w-2 h-2 rounded-full bg-slate-400/60 group-hover:bg-rose-400 transition-colors shrink-0" />
                          <span className="w-2 h-2 rounded-full bg-slate-400/60 group-hover:bg-amber-400 transition-colors shrink-0" />
                          <span className="w-2 h-2 rounded-full bg-slate-400/60 group-hover:bg-emerald-400 transition-colors shrink-0" />
                          <span className="ml-1.5 font-mono text-[11px] text-[#475569] truncate">
                            /{member.handle}
                          </span>
                        </div>

                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/45 backdrop-blur-sm border border-[#bfdbfe]/70 text-[#1d4ed8] font-mono text-[10px] font-bold shrink-0">
                          {member.icon}
                          <span>{member.tag}</span>
                        </span>
                      </div>

                      {/* Profile Header: Avatar/Photo + Name & Role */}
                      <div className="flex items-center gap-3.5 mb-3.5">
                        <div className="relative shrink-0">
                          {member.avatarSrc ? (
                            <div className="w-16 h-16 rounded-xl p-0.5 bg-white/50 border-2 border-[#5b9bd5]/80 overflow-hidden shadow-xs group-hover:scale-105 transition-transform">
                              <Image
                                src={member.avatarSrc}
                                alt={`${member.name} - ${member.role}`}
                                width={64}
                                height={64}
                                className="w-full h-full object-cover object-[50%_22%] rounded-[10px]"
                              />
                            </div>
                          ) : (
                            <div
                              className={`w-16 h-16 rounded-xl bg-gradient-to-br ${member.accentBg} backdrop-blur-sm border-2 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform`}
                            >
                              <span className="text-base font-extrabold tracking-tight font-mono">
                                {member.initials}
                              </span>
                            </div>
                          )}
                          <span
                            className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white shadow-xs"
                            aria-hidden="true"
                          />
                        </div>

                        <div className="min-w-0">
                          <h3 className="text-base sm:text-[17px] font-bold text-[#0f172a] group-hover:text-[#2563eb] transition-colors tracking-tight leading-snug">
                            {member.name}
                          </h3>
                          <span className="font-mono text-[10.5px] font-bold text-[#1d4ed8] uppercase tracking-wide block mt-0.5 leading-snug">
                            {member.role}
                          </span>
                        </div>
                      </div>

                      {/* Bio */}
                      <p className="text-xs sm:text-[13px] text-[#334155] leading-relaxed font-normal mb-4">
                        {member.bio}
                      </p>
                    </div>

                    {/* Skill / Stack Chips Footer */}
                    <div className="pt-3.5 border-t border-blue-200/50 flex flex-wrap items-center gap-1.5">
                      {member.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-md bg-white/40 group-hover:bg-white/65 backdrop-blur-sm border border-[#bfdbfe]/70 text-[10.5px] font-mono font-semibold text-[#1e293b] group-hover:text-[#1d4ed8] transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
