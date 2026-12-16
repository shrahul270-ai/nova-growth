"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Code2,
  Video,
  Palette,
  ShoppingBag,
  Search,
  Globe,
  BadgeCheck,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";

interface TeamMember {
  name: string;
  handle: string;
  role: string;
  bio: string;
  initials: string;
  bannerGradient: string;
  avatarGradient: string;
  roleColor: string;
  badgeLabel: string;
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
    bannerGradient: "from-[#0f172a] via-[#1e3a8a] to-[#0284c7]",
    avatarGradient: "from-[#0f172a] via-[#1d4ed8] to-[#0ea5e9]",
    roleColor: "text-[#1d4ed8]",
    badgeLabel: "Engineering",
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
    bannerGradient: "from-[#0f172a] via-[#1d4ed8] to-[#3b82f6]",
    avatarGradient: "from-[#0f172a] via-[#1d4ed8] to-[#2563eb]",
    roleColor: "text-[#2563eb]",
    badgeLabel: "Creative & SMM",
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
    bannerGradient: "from-[#1e1b4b] via-[#3730a3] to-[#4f46e5]",
    avatarGradient: "from-[#1e1b4b] via-[#4338ca] to-[#6366f1]",
    roleColor: "text-[#4338ca]",
    badgeLabel: "UI/UX Design",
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
    bannerGradient: "from-[#0f172a] via-[#0e7490] to-[#0891b2]",
    avatarGradient: "from-[#083344] via-[#0e7490] to-[#06b6d4]",
    roleColor: "text-[#0e7490]",
    badgeLabel: "E-Commerce",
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
    bannerGradient: "from-[#090d1f] via-[#0369a1] to-[#0ea5e9]",
    avatarGradient: "from-[#0c4a6e] via-[#0284c7] to-[#38bdf8]",
    roleColor: "text-[#0284c7]",
    badgeLabel: "Search & PR",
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
    bannerGradient: "from-[#090d1f] via-[#1e40af] to-[#0284c7]",
    avatarGradient: "from-[#0f172a] via-[#1e40af] to-[#0ea5e9]",
    roleColor: "text-[#1e40af]",
    badgeLabel: "WP & AI Search",
    skills: ["WordPress", "SEO & GEO", "AEO & AXO"],
    tag: "wp-search",
    icon: <Globe className="w-3.5 h-3.5" />,
  },
];

export default function Leadership3DCards() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="relative w-full font-satoshi">
      {/* Continuous Horizontal Sliding Marquee Container */}
      <div className="relative w-full overflow-hidden py-4 [mask-image:linear-gradient(90deg,transparent_0%,#000_4%,#000_96%,transparent_100%)]">
        <div
          className="animate-marquee-scroll [animation-duration:36s] flex items-stretch"
          style={{ animationPlayState: isPaused ? "paused" : undefined }}
        >
          {[0, 1].map((dupIdx) => (
            <div
              key={dupIdx}
              aria-hidden={dupIdx === 1}
              className="flex items-stretch gap-5 sm:gap-6 shrink-0 pr-5 sm:pr-6"
            >
              {TEAM_MEMBERS.map((member) => (
                <article
                  key={`${dupIdx}-${member.handle}`}
                  className="group relative w-[312px] sm:w-[376px] shrink-0 rounded-[22px] bg-white border border-slate-200/90 shadow-[0_14px_38px_-12px_rgba(15,23,42,0.12)] hover:-translate-y-2 hover:border-blue-400/90 hover:shadow-[0_24px_54px_-12px_rgba(37,99,235,0.22)] transition-all duration-300 flex flex-col justify-between overflow-hidden text-left"
                >
                  <div>
                    {/* Solid Rich Executive Header Banner */}
                    <div
                      className={`relative h-[88px] w-full bg-gradient-to-br ${member.bannerGradient} px-5 pt-3.5 overflow-hidden`}
                    >
                      {/* Subtle Architectural Grid & Specular Glow */}
                      <div
                        className="absolute inset-0 bg-grid-white-240 opacity-30 pointer-events-none"
                        aria-hidden="true"
                      />
                      <div
                        className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/15 blur-xl pointer-events-none"
                        aria-hidden="true"
                      />

                      <div className="relative z-10 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 border border-white/25 text-white text-[10.5px] font-bold tracking-wide uppercase">
                          {member.icon}
                          <span>{member.badgeLabel}</span>
                        </span>

                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#090d1f]/55 border border-white/15 text-blue-100 font-mono text-[10px]">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          <span>@{member.handle}</span>
                        </span>
                      </div>
                    </div>

                    {/* Overlapping Avatar + Core Info */}
                    <div className="px-5 sm:px-6 pb-3.5">
                      <div className="relative flex items-end justify-between -mt-9 mb-2.5">
                        <div className="relative shrink-0">
                          {member.avatarSrc ? (
                            <div className="w-[72px] h-[72px] rounded-2xl bg-[#0f172a] ring-4 ring-white shadow-lg overflow-hidden group-hover:scale-[1.03] transition-transform duration-300">
                              <Image
                                src={member.avatarSrc}
                                alt={`${member.name} - ${member.role}`}
                                width={72}
                                height={72}
                                className="w-full h-full object-cover object-[50%_20%]"
                              />
                            </div>
                          ) : (
                            <div
                              className={`w-[72px] h-[72px] rounded-2xl bg-gradient-to-br ${member.avatarGradient} ring-4 ring-white shadow-lg flex items-center justify-center border border-white/20 group-hover:scale-[1.03] transition-transform duration-300`}
                            >
                              <span className="text-xl font-extrabold tracking-tight text-white font-mono">
                                {member.initials}
                              </span>
                            </div>
                          )}
                          <span
                            className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-[2.5px] border-white shadow-sm"
                            aria-hidden="true"
                          />
                        </div>

                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#f8fafc] border border-slate-200 text-[10.5px] font-semibold text-[#475569]">
                          <Sparkles className="w-3 h-3 text-[#2563eb]" />
                          <span>Balaji Prime Team</span>
                        </span>
                      </div>

                      {/* Name & Role */}
                      <div className="mb-1.5">
                        <h3 className="text-[18px] sm:text-[19px] font-extrabold text-[#0f172a] group-hover:text-[#1d4ed8] transition-colors tracking-tight leading-snug flex items-center gap-1.5">
                          <span>{member.name}</span>
                          <BadgeCheck
                            className="w-4 h-4 text-[#2563eb] shrink-0"
                            aria-hidden="true"
                          />
                        </h3>
                        <p
                          className={`text-[11.5px] font-bold mt-0.5 leading-[1.35] min-h-[32px] ${member.roleColor}`}
                        >
                          {member.role}
                        </p>
                      </div>

                      {/* Bio */}
                      <p className="text-[12.5px] text-[#475569] leading-[1.45] font-normal">
                        {member.bio}
                      </p>
                    </div>
                  </div>

                  {/* Solid Crisp Expertise Footer */}
                  <div className="bg-[#f8fafc] border-t border-slate-100 px-5 sm:px-6 py-2.5 flex flex-wrap items-center gap-1.5">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-[#0f172a] shadow-2xs group-hover:border-blue-300 group-hover:text-[#1d4ed8] transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Slider Controls */}
      <div className="mt-3 flex items-center justify-center gap-3 text-[11px] text-[#64748b]">
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-[#0f172a] font-semibold shadow-2xs hover:border-blue-300 hover:text-[#1d4ed8] transition-colors cursor-pointer"
        >
          {isPaused ? (
            <>
              <Play className="w-3 h-3 fill-current" />
              <span>Resume Slide</span>
            </>
          ) : (
            <>
              <Pause className="w-3 h-3" />
              <span>Pause Slide</span>
            </>
          )}
        </button>
        <span className="hidden sm:inline font-mono text-[10.5px] text-[#64748b]">
          Hover any card to pause • Continuous showcase
        </span>
      </div>
    </div>
  );
}
