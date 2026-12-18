"use client";

import React from "react";
import {
  CheckCircle2,
  FileCheck2,
  Lock,
  ShieldCheck,
  Sparkles,
  Star,
  XCircle,
  Zap,
} from "lucide-react";

const TYPICAL_AGENCY_ITEMS = [
  {
    title: "Bloated Templates & Slow Themes",
    desc: "Heavy page builders packed with unused scripts that fail Core Web Vitals.",
  },
  {
    title: "Outsourced Junior Execution",
    desc: "Sales-heavy account reps passing your site to unvetted third-party freelancers.",
  },
  {
    title: "Risky Link Farms & PBNs",
    desc: "Cheap automated backlinks on zero-traffic sites that invite Google penalties.",
  },
  {
    title: "Vanity Traffic PDFs",
    desc: "Vague monthly charts focused on raw clicks instead of qualified leads and sales.",
  },
  {
    title: "Rigid 12-Month Lock-Ins",
    desc: "Long-term retainers with unclear deliverables even when momentum stalls.",
  },
];

const BALAJI_PRIME_ITEMS = [
  {
    title: "Sub-Second Next.js & Clean Code",
    desc: "Custom edge-rendered builds engineered for 95+ speed scores and full IP ownership.",
  },
  {
    title: "Direct Senior Specialists",
    desc: "Collaborate straight with our in-house engineering, SEO, e-commerce, and PR leads.",
  },
  {
    title: "100% White-Hat Editorial Authority",
    desc: "Genuine contextual placements on traffic-verified publications with a 12-month SLA.",
  },
  {
    title: "Pipeline & Revenue Attribution",
    desc: "Clear weekly progress tied to rankings, AI search visibility, and real conversions.",
  },
  {
    title: "Flexible, Transparent Sprints",
    desc: "Milestone-driven delivery protected by strict NDA confidentiality from day one.",
  },
];

const CLIENT_REVIEWS = [
  {
    quote:
      "Moving from our sluggish legacy setup to Balaji Prime Media's Next.js architecture dropped mobile load times under 0.7s and tripled qualified inbound demos within one quarter.",
    name: "Marcus Vance",
    role: "VP of Growth, B2B SaaS",
    region: "San Francisco, USA",
    outcome: "+310% Inbound Pipeline",
  },
  {
    quote:
      "Their editorial PR team secured genuine features on industry publications we had tried pitching for over a year. Every placement stayed indexed and brought real referral buyers.",
    name: "Hannah Sterling",
    role: "Head of Digital, Retail Group",
    region: "London, UK",
    outcome: "DR 65–88+ Placements",
  },
  {
    quote:
      "Zero fluff and zero confusing jargon. Every week we got transparent sprint updates, cleaner marketplace & organic SEO, and a noticeable lift in repeat checkout revenue.",
    name: "Rohan Malhotra",
    role: "Founder, D2C Commerce",
    region: "Mumbai & Jaipur, IN",
    outcome: "3.4x Faster Storefront",
  },
];

const GUARANTEES = [
  { label: "100% Code & Asset Ownership", icon: <FileCheck2 className="w-3.5 h-3.5" /> },
  { label: "Strict NDA Protection", icon: <Lock className="w-3.5 h-3.5" /> },
  { label: "Google Essentials White-Hat", icon: <ShieldCheck className="w-3.5 h-3.5" /> },
  { label: "Weekly Live Sprint Updates", icon: <Zap className="w-3.5 h-3.5" /> },
];

export default function AgencyDifferenceSection() {
  return (
    <section
      id="agency-difference"
      className="relative py-14 sm:py-20 px-4 sm:px-8 lg:px-12 bg-white border-b border-slate-100 overflow-hidden"
    >
      {/* Subtle Clean Background Grid */}
      <div
        className="absolute inset-0 bg-grid-ink-240 opacity-25 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-[#1d4ed8] font-mono text-[11px] font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Balaji Prime Difference</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-[#0f172a] leading-[1.15] mb-3">
            Why Growing Brands Switch to{" "}
            <span className="text-[#2563eb]">Balaji Prime Media</span>
          </h2>

          <p className="text-[13px] sm:text-[15px] text-[#475569] leading-relaxed max-w-2xl mx-auto font-normal">
            Built for founders and marketing leaders who want senior engineering, clean execution, and measurable commercial growth—without typical agency bloat.
          </p>
        </div>

        {/* 2-Column Comparison Grid: Typical Agencies vs Balaji Prime Media */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch mb-8 sm:mb-10">
          {/* Left Card: Typical Agencies */}
          <div className="rounded-3xl bg-[#f8fafc] border border-slate-200/90 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-200/80">
                <div>
                  <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#64748b] block mb-1">
                    Legacy Approach
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#334155]">
                    Typical Digital Agencies
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 font-mono text-[11px] font-bold">
                  Slow &amp; Opaque
                </span>
              </div>

              <ul className="space-y-4">
                {TYPICAL_AGENCY_ITEMS.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-[#1e293b]">
                        {item.title}
                      </div>
                      <p className="text-xs sm:text-[13px] text-[#64748b] leading-relaxed mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Card: Balaji Prime Media */}
          <div className="relative rounded-3xl bg-gradient-to-br from-[#ffffff] via-[#fafcff] to-[#edf5fd]/90 border-2 border-[#3b82f6] shadow-[0_20px_50px_-24px_rgba(37,99,235,0.28)] p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
            <div
              className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-blue-500/10 blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[#bfdbfe]">
                <div>
                  <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#2563eb] block mb-1">
                    Engineering-First Standard
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#0f172a]">
                    Balaji Prime Media
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#0f172a] text-white font-mono text-[11px] font-bold shadow-xs">
                  ✓ Client Standard
                </span>
              </div>

              <ul className="space-y-4">
                {BALAJI_PRIME_ITEMS.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#2563eb] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-[#0f172a]">
                        {item.title}
                      </div>
                      <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Verified Client Testimonials Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {CLIENT_REVIEWS.map((review) => (
            <article
              key={review.name}
              className="rounded-2xl bg-white border border-slate-200/90 hover:border-[#3b82f6] shadow-xs hover:shadow-lg transition-all duration-300 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((starIdx) => (
                      <Star key={starIdx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-[10.5px] font-bold">
                    {review.outcome}
                  </span>
                </div>

                <p className="text-xs sm:text-[13.5px] text-[#334155] leading-relaxed mb-5">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-extrabold text-[#0f172a]">
                    {review.name}
                  </div>
                  <div className="text-[11.5px] text-[#64748b]">
                    {review.role}
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#f8fafc] border border-slate-200 font-mono text-[10px] font-bold text-[#475569] shrink-0">
                  {review.region}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Clean 4-Pillar Trust Guarantee Bar */}
        <div className="mt-7 rounded-2xl bg-[#f8fafc] border border-[#bfdbfe]/80 px-5 py-4 flex flex-wrap items-center justify-center sm:justify-between gap-4">
          {GUARANTEES.map((g) => (
            <div
              key={g.label}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#0f172a]"
            >
              <span className="w-7 h-7 rounded-lg bg-[#edf5fd] border border-[#bfdbfe] text-[#2563eb] flex items-center justify-center shrink-0">
                {g.icon}
              </span>
              <span>{g.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
