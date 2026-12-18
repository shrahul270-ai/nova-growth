"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Code2,
  FolderKanban,
  Globe,
  Layers,
  Mail,
  Newspaper,
  Search,
  ServerCog,
  Smartphone,
} from "lucide-react";

interface SolutionPillar {
  id: string;
  title: string;
  shortDesc: string;
  category: string;
  slaBadge: string;
  headline: string;
  summary: string;
  deliverables: { title: string; detail: string }[];
  stack: string[];
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
  icon: React.ReactNode;
}

const SOLUTIONS: SolutionPillar[] = [
  {
    id: "seo-ai",
    title: "SEO, GEO & AI Search",
    shortDesc: "Google, ChatGPT & Perplexity visibility",
    category: "Organic & AI Answer Engine Growth",
    slaBadge: "4-Layer Search Architecture",
    headline: "Dominate Google Rankings & AI Answer Engines",
    summary:
      "We engineer semantic topic silos, JSON-LD entity graphs, and Core Web Vitals optimization so your brand ranks on Google Page 1 and gets cited across ChatGPT, Gemini, and Perplexity.",
    deliverables: [
      {
        title: "150-Point Technical Audit",
        detail: "Crawl budget, canonical hygiene, indexation & speed fixes",
      },
      {
        title: "GEO & AEO Entity Schema",
        detail: "Structured data built for AI Overviews & LLM citations",
      },
      {
        title: "Commercial Keyword Silos",
        detail: "High-intent comparison & bottom-funnel landing pages",
      },
      {
        title: "Weekly Pipeline Reporting",
        detail: "Live rank, impression & organic revenue attribution",
      },
    ],
    stack: ["Technical SEO", "JSON-LD Schema", "GEO / AEO", "USA & UK Markets"],
    primaryHref: "/services/seo-optimization",
    primaryLabel: "Explore SEO Optimization",
    secondaryHref: "/audit",
    secondaryLabel: "Run Free 20-Point Audit",
    icon: <Search className="w-4 h-4" />,
  },
  {
    id: "digital-pr",
    title: "Guest Posting & Digital PR",
    shortDesc: "850+ vetted DR 50–90+ media outlets",
    category: "White-Hat Editorial Authority",
    slaBadge: "12-Month Indexation SLA",
    headline: "Contextual Placements on 850+ Real Publications",
    summary:
      "Zero PBNs, zero link farms. Our editorial outreach team secures permanent, traffic-verified guest posts and brand mentions on authoritative USA, UK, and global industry publications.",
    deliverables: [
      {
        title: "850+ Vetted Publishers",
        detail: "Real organic traffic & strict DR 50–90+ vetting",
      },
      {
        title: "Native Editorial Copy",
        detail: "Journalist-grade articles with natural anchor placement",
      },
      {
        title: "48h – 7d Turnaround",
        detail: "Predictable publishing workflow with live URL tracking",
      },
      {
        title: "Competitor Gap Mapping",
        detail: "Targeted authority links aligned to your money pages",
      },
    ],
    stack: ["Digital PR", "DR 50–90+ Media", "White-Hat Outreach", "Live Tracker"],
    primaryHref: "/guest-posting",
    primaryLabel: "Browse 850+ Publishers",
    secondaryHref: "/services/backlink-building",
    secondaryLabel: "View Digital PR Process",
    icon: <Newspaper className="w-4 h-4" />,
  },
  {
    id: "nextjs-web",
    title: "Next.js & Web Engineering",
    shortDesc: "Sub-0.8s React 19 & edge storefronts",
    category: "High-Speed Web Architecture",
    slaBadge: "99/100 Core Web Vitals",
    headline: "Sub-Second Websites Engineered to Convert",
    summary:
      "From headless Next.js 16 storefronts to bespoke WordPress builds, we architect ultra-fast, SEO-first web platforms with strict security headers and high-converting UI/UX.",
    deliverables: [
      {
        title: "Next.js App Router & SSR",
        detail: "Instant edge rendering with <0.8s Largest Contentful Paint",
      },
      {
        title: "Conversion UI/UX System",
        detail: "Responsive, mobile-first design tailored to your brand",
      },
      {
        title: "Custom WordPress & Headless",
        detail: "Clean semantic HTML5 with zero bloated page builders",
      },
      {
        title: "Enterprise Hardening",
        detail: "CSP security, HSTS, image optimization & CI/CD deploy",
      },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "WordPress & Edge CDN"],
    primaryHref: "/services/website-development",
    primaryLabel: "Explore Web Engineering",
    secondaryHref: "/web-development-uk",
    secondaryLabel: "UK & Global Web Builds",
    icon: <Code2 className="w-4 h-4" />,
  },
  {
    id: "flutter-ecom",
    title: "Flutter & E-Commerce Apps",
    shortDesc: "iOS, Android & high-converting stores",
    category: "Mobile & Commerce Engineering",
    slaBadge: "iOS + Android + Storefronts",
    headline: "Cross-Platform Apps & Marketplace Growth",
    summary:
      "Launch native-speed Flutter apps for iOS and Android alongside high-converting e-commerce storefronts and catalog management across Shopify, Amazon, and global marketplaces.",
    deliverables: [
      {
        title: "Single-Codebase Flutter",
        detail: "60fps native performance across iOS, Android & web",
      },
      {
        title: "Headless Commerce Speed",
        detail: "SKU schema clusters & frictionless checkout UX",
      },
      {
        title: "Marketplace Catalog Ops",
        detail: "Listing optimization, A+ content & account handling",
      },
      {
        title: "Payments & Push Sync",
        detail: "Stripe, Razorpay, Firebase auth & App Store release",
      },
    ],
    stack: ["Flutter", "Shopify GraphQL", "Firebase", "Marketplace Listings"],
    primaryHref: "/services/flutter-app-dev",
    primaryLabel: "Explore App Development",
    secondaryHref: "/projects/fashion-brand",
    secondaryLabel: "See +340% E-Com Case",
    icon: <Smartphone className="w-4 h-4" />,
  },
  {
    id: "php-maintenance",
    title: "Full-Stack PHP & Care SLA",
    shortDesc: "Laravel APIs, dashboards & 24/7 uptime",
    category: "Backend Systems & Reliability",
    slaBadge: "24/7 Proactive Monitoring",
    headline: "Secure Backend Platforms & Zero-Downtime Care",
    summary:
      "Custom Laravel & PHP 8+ web applications, internal portals, and relational databases — backed by round-the-clock uptime monitoring, encrypted backups, and dedicated developer support.",
    deliverables: [
      {
        title: "PHP 8+ & Laravel MVC",
        detail: "Clean REST APIs, role permissions & admin dashboards",
      },
      {
        title: "Relational DB Tuning",
        detail: "PostgreSQL & MySQL indexing for zero query bottlenecks",
      },
      {
        title: "WAF & Malware Patching",
        detail: "Proactive security updates & encrypted daily backups",
      },
      {
        title: "60-Second Uptime Alerts",
        detail: "Form, checkout & SSL monitoring with fast recovery",
      },
    ],
    stack: ["PHP 8+ / Laravel", "PostgreSQL", "REST APIs", "24/7 Care SLA"],
    primaryHref: "/services/full-stack-php-dev",
    primaryLabel: "Explore Full-Stack PHP",
    secondaryHref: "/services/website-maintenance",
    secondaryLabel: "View Maintenance SLA",
    icon: <ServerCog className="w-4 h-4" />,
  },
  {
    id: "content-email",
    title: "Content, SMM & Email Flows",
    shortDesc: "NLP copy, brand reels & lifecycle funnels",
    category: "Demand & Retention Systems",
    slaBadge: "Primary Inbox Deliverability",
    headline: "Turn Traffic Into Repeat Pipeline & Brand Recall",
    summary:
      "Pair search-first NLP editorial copywriting and high-retention social video campaigns with authenticated email automation flows (SPF/DKIM/DMARC) that convert prospects on autopilot.",
    deliverables: [
      {
        title: "NLP Search Copywriting",
        detail: "Fact-checked landing pages & authority thought leadership",
      },
      {
        title: "SMM & Video Reels",
        detail: "High-retention brand storytelling across social channels",
      },
      {
        title: "Behavioral Email Flows",
        detail: "Welcome, nurture & abandoned-cart sequences",
      },
      {
        title: "DNS Sender Hygiene",
        detail: "SPF, DKIM & DMARC warmup for primary inbox placement",
      },
    ],
    stack: ["NLP Copywriting", "SMM & Reels", "Lifecycle Email", "DMARC / DKIM"],
    primaryHref: "/services/content-writing",
    primaryLabel: "Explore Content Strategy",
    secondaryHref: "/services/email-marketing",
    secondaryLabel: "View Email Automation",
    icon: <Mail className="w-4 h-4" />,
  },
];

const FLAGSHIP_HUBS = [
  {
    tag: "LIVE INVENTORY",
    title: "850+ Verified Publishers",
    desc: "Browse vetted DR 50–90+ websites with transparent organic traffic and fast editorial turnaround.",
    href: "/guest-posting",
    cta: "Open Publisher Catalog",
    icon: <Globe className="w-4 h-4" />,
  },
  {
    tag: "PROVEN IMPACT",
    title: "Client Case Studies",
    desc: "Inspect real results across headless e-commerce (+340% ARR), B2B SaaS, and fintech builds.",
    href: "/projects",
    cta: "View All Case Studies",
    icon: <FolderKanban className="w-4 h-4" />,
  },
  {
    tag: "FREE CONSULTATION",
    title: "1-on-1 Growth Roadmap",
    desc: "Book a strategy session with our engineering and SEO leads to map your next 90 days.",
    href: "/schedule-meeting",
    cta: "Schedule Strategy Call",
    icon: <Calendar className="w-4 h-4" />,
  },
];

export default function ServicesGrowthHub() {
  const [activeId, setActiveId] = useState<string>(SOLUTIONS[0].id);
  const active = SOLUTIONS.find((s) => s.id === activeId) ?? SOLUTIONS[0];

  return (
    <section
      id="services-hub"
      className="relative py-14 sm:py-20 px-4 sm:px-8 lg:px-12 bg-white border-b border-slate-100 overflow-hidden"
    >
      {/* Subtle Background Grid */}
      <div
        className="absolute inset-0 bg-grid-ink-240 opacity-25 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Centered Clean Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-[#1d4ed8] font-mono text-[11px] font-bold uppercase tracking-wider mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>Core Capabilities &amp; Growth Engine</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-[#0f172a] leading-[1.15] mb-3">
            Everything Your Brand Needs to{" "}
            <span className="text-[#2563eb]">Rank, Build &amp; Scale</span>
          </h2>

          <p className="text-[13px] sm:text-[15px] text-[#475569] leading-relaxed max-w-2xl mx-auto font-normal">
            Select a capability below to inspect how our engineers, SEO strategists, and digital PR specialists turn execution into measurable revenue.
          </p>
        </div>

        {/* Interactive 12-Column Studio Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 5 Cols: Clean Interactive Capability Selector */}
          <div
            role="tablist"
            aria-label="Balaji Prime Media core services"
            className="lg:col-span-5 flex flex-col justify-between gap-2.5"
          >
            {SOLUTIONS.map((item, idx) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`solution-panel-${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={`group w-full text-left px-4 py-3.5 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer ${
                    isSelected
                      ? "bg-[#edf5fd] border-[#3b82f6] shadow-[0_10px_28px_-14px_rgba(37,99,235,0.35)]"
                      : "bg-[#f8fafc] border-slate-200/90 hover:bg-white hover:border-[#bfdbfe]"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? "bg-[#0f172a] text-white shadow-xs"
                          : "bg-white border border-slate-200 text-[#2563eb] group-hover:border-[#bfdbfe]"
                      }`}
                    >
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-bold text-[#64748b]">
                          0{idx + 1}
                        </span>
                        <h3
                          className={`text-sm sm:text-[15px] font-extrabold tracking-tight truncate ${
                            isSelected ? "text-[#0f172a]" : "text-[#1e293b]"
                          }`}
                        >
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-xs text-[#64748b] truncate mt-0.5">
                        {item.shortDesc}
                      </p>
                    </div>
                  </div>

                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected
                        ? "text-[#2563eb] translate-x-0.5"
                        : "text-slate-400 group-hover:text-[#2563eb]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right 7 Cols: Deep-Navy Interactive Blueprint Detail Panel */}
          <div className="lg:col-span-7 flex">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                id={`solution-panel-${active.id}`}
                role="tabpanel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="relative w-full rounded-3xl bg-gradient-to-br from-[#090d1f] via-[#0f172a] to-[#172554] text-white p-6 sm:p-8 lg:p-9 border border-slate-800 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.55)] flex flex-col justify-between overflow-hidden"
              >
                {/* Architectural Grid & Ambient Glow */}
                <div
                  className="absolute inset-0 bg-grid-white-240 opacity-15 pointer-events-none"
                  aria-hidden="true"
                />
                <div
                  className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-blue-500/20 blur-3xl pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  {/* Top Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-200 font-mono text-[11px] font-bold uppercase tracking-wider">
                      {active.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 font-mono text-[11px] font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {active.slaBadge}
                    </span>
                  </div>

                  {/* Title & Summary */}
                  <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white leading-snug mb-2.5">
                    {active.headline}
                  </h3>
                  <p className="text-xs sm:text-[14px] text-slate-300 leading-relaxed mb-6">
                    {active.summary}
                  </p>

                  {/* 4 Key Deliverables Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    {active.deliverables.map((del) => (
                      <div
                        key={del.title}
                        className="p-3.5 rounded-2xl bg-white/[0.06] border border-white/10 hover:border-blue-400/40 transition-colors"
                      >
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                          <div>
                            <div className="text-xs sm:text-[13px] font-bold text-white leading-snug">
                              {del.title}
                            </div>
                            <div className="text-[11.5px] text-slate-300/90 mt-0.5 leading-relaxed">
                              {del.detail}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stack Pills + CTAs */}
                <div className="relative z-10 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {active.stack.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg bg-white/[0.07] border border-white/10 font-mono text-[10.5px] text-blue-100"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <Link
                      href={active.primaryHref}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-blue-50 text-[#0f172a] text-xs font-extrabold transition-all shadow-sm"
                    >
                      <span>{active.primaryLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href={active.secondaryHref}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-bold transition-all"
                    >
                      <span>{active.secondaryLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom 3-Card Flagship Quick-Access Strip */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {FLAGSHIP_HUBS.map((hub) => (
            <Link
              key={hub.title}
              href={hub.href}
              className="group rounded-2xl p-5 bg-[#f8fafc] hover:bg-white border border-slate-200/90 hover:border-[#3b82f6] shadow-2xs hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#edf5fd] border border-[#bfdbfe] font-mono text-[10px] font-bold text-[#1d4ed8] uppercase tracking-wider">
                    {hub.icon}
                    <span>{hub.tag}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#2563eb] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <h3 className="text-base font-extrabold text-[#0f172a] group-hover:text-[#2563eb] transition-colors mb-1">
                  {hub.title}
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed mb-4">
                  {hub.desc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1d4ed8]">
                <span>{hub.cta}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
