"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Technical3DHero from "./components/Technical3DHero";
import Real3DTechCard from "./components/Real3DTechCard";
import TechnicalSchematicBanner from "./components/TechnicalSchematicBanner";
import Leadership3DCards from "./components/Leadership3DCards";
import {
  Search,
  Globe,
  Layers,
  Smartphone,
  FileCode,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Zap,
  BarChart3,
  Cpu,
  Terminal,
} from "lucide-react";

export default function Home() {
  // Work showcase category filter
  const [workFilter, setWorkFilter] = useState<string>("ALL");

  // State for 20-Point SEO Audit Form
  const [auditUrl, setAuditUrl] = useState("");
  const [auditEmail, setAuditEmail] = useState("");
  const [auditGoal, setAuditGoal] = useState("traffic");
  const [auditSuccess, setAuditSuccess] = useState(false);

  // State for FAQ Accordion (collapsed by default until user clicks +)
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Work Showcase Bento Items
  const workItems = [
    {
      id: "fashion-brand",
      title: "LUXE FASHION US",
      category: "NEXT.JS WEB",
      categoryGroup: "NEXT.JS WEB",
      metric: "HEADLESS COMMERCE",
      desc: "Re-engineered monolithic shop into a headless Next.js frontend with sub-0.8s load time and 1,800 SKU schema clusters.",
      extraDesc:
        "Migrated from a 4.5s legacy theme to Next.js App Router + Shopify Storefront GraphQL with 99/100 Core Web Vitals. Eliminated 12,000+ duplicate faceted filter URLs through clean canonical collection clustering and automated Product & AggregateRating JSON-LD schema—scaling organic revenue by +340% ($1.4M incremental ARR in 6 months).",
      image: "/images/projects/fashion-brand.jpg",
      alt: "Luxe Fashion US headless Next.js e-commerce storefront with sub-0.8s speed and structured schema",
      span: "lg:col-span-2 lg:row-span-2",
      height: "min-h-[380px] sm:min-h-[460px] lg:min-h-[500px]",
    },
    {
      id: "saas-pipeline",
      title: "CLOUDSYNC TECH",
      category: "TECHNICAL SEO",
      categoryGroup: "TECHNICAL SEO",
      metric: "PROGRAMMATIC SEO",
      desc: "Programmatic search engine deployment with structured comparison clusters outranking legacy SaaS competitors.",
      image: "/images/projects/saas-analytics.jpg",
      alt: "CloudSync Tech enterprise B2B SaaS programmatic SEO and comparison search platform",
      span: "lg:col-span-1 lg:row-span-1",
      height: "min-h-[260px] sm:min-h-[280px]",
    },
    {
      id: "fitness-app",
      title: "PULSEFIT PRO",
      category: "NEXT.JS WEB",
      categoryGroup: "NEXT.JS WEB",
      metric: "MOBILE WEB APP",
      desc: "Full-stack Next.js and React Native platform with member auth and sub-second global latency.",
      image: "/images/projects/fitness-app.jpg",
      alt: "PulseFit Pro responsive fitness application with edge computing architecture",
      span: "lg:col-span-1 lg:row-span-1",
      height: "min-h-[260px] sm:min-h-[280px]",
    },
    {
      id: "apex-dental",
      title: "APEX DENTAL UK",
      category: "TECHNICAL SEO",
      categoryGroup: "TECHNICAL SEO",
      metric: "LOCAL CITATIONS",
      desc: "Multi-location technical local SEO and editorial PR scaling clinic patient inquiries by 280%.",
      image: "/images/projects/local-growth.jpg",
      alt: "Apex Dental UK local search architecture and clinic search engine scaling",
      span: "lg:col-span-1 lg:row-span-1",
      height: "min-h-[260px] sm:min-h-[280px]",
    },
    {
      id: "fintech-app",
      title: "VENTUREPAY GLOBAL",
      category: "NEXT.JS WEB",
      categoryGroup: "NEXT.JS WEB",
      metric: "FINTECH UI/UX",
      desc: "High-security banking interface engineered with React 19, zero-trust token auth, and 99/100 Core Web Vitals.",
      image: "/images/projects/fintech-app.jpg",
      alt: "VenturePay Global banking dashboard and edge-rendered fintech architecture",
      span: "lg:col-span-2 lg:row-span-1",
      height: "min-h-[260px] sm:min-h-[280px]",
    },
  ];

  const filteredWork =
    workFilter === "ALL"
      ? workItems
      : workItems.filter((item) => item.categoryGroup === workFilter);

  // FAQs (Normal Sentence Case)
  const faqs = [
    {
      q: "How long does it take to see real organic search revenue?",
      a: "Technical audits, indexation repairs, and Core Web Vitals fixes deploy within 14 days. Measurable organic ranking movements generally materialize within 60 to 90 days as Google recrawls structured clusters.",
    },
    {
      q: "Why do you build headless Next.js rather than WordPress?",
      a: "WordPress relies on bloated database queries, unvetted PHP plugins, and slow server response times that degrade Core Web Vitals. Headless Next.js pre-renders static HTML globally on edge networks, delivering sub-second TTFB, zero SQL injection vulnerabilities, and unmatched conversion rates.",
    },
    {
      q: "Are your guest posting and backlink placements permanent?",
      a: "Yes. Every media placement is secured through direct editorial outreach on authentic publications with real organic readership. We enforce contractual minimum 12-month do-follow indexation guarantees with automated weekly monitoring.",
    },
    {
      q: "Do you offer custom service contracts and monthly retainers?",
      a: "Yes. We offer both modular one-off engineering sprints and comprehensive monthly growth retainers combining technical SEO, editorial link building, and Next.js continuous development.",
    },
    {
      q: "How do we monitor live performance and progress?",
      a: "Clients receive 24/7 access to our real-time analytics portal with weekly automated email summaries, direct Slack connectivity with leadership, and bi-weekly executive review calls.",
    },
  ];

  // Schema JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Balaji Prime Media",
    description:
      "SEO agency in Jaipur & global Next.js web development studio specializing in Technical & Semantic SEO, White-Hat Digital PR, Guest Posting DR 50-90+, E-Commerce SEO, Local SEO Jaipur, and Core Web Vitals optimization.",
    keywords:
      "SEO Agency & Web Development Jaipur, Balaji Prime Media, Technical & Semantic SEO, Next.js web architecture, White-Hat Digital PR, Guest Posting DR 50-90+, Editorial Backlinks, Core Web Vitals optimization, Programmatic SEO, E-Commerce SEO, Local SEO Jaipur, SEO Services USA, Web Development UK",
    image: "https://balajiprimemedia.in/images/logo-symbol.png",
    "@id": "https://balajiprimemedia.in/#organization",
    url: "https://balajiprimemedia.in",
    telephone: "+91-7690868932",
    priceRange: "$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "RR64+7JH, Sheopur Rd, opp. Pinjarapol Goushala, Sanganer, Pratap Nagar",
      addressLocality: "Jaipur",
      addressRegion: "Rajasthan",
      postalCode: "302029",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 26.9124,
      longitude: 75.7873,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "20:00",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <>
      {/* Structured SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Main Container - Real 3D Aesthetic Technical European Sky Blue Theme */}
      <div className="min-h-screen bg-white text-[#0f172a] font-satoshi selection:bg-[#5b9bd5] selection:text-white antialiased overflow-x-hidden w-full max-w-full">
        
        {/* =========================================================================
            1. CLEAN EUROPEAN TECHNICAL NAVBAR
           ========================================================================= */}
        <Navbar activePage="home" />

        {/* =========================================================================
            2. REAL THREE.JS 3D TECHNICAL HERO SECTION
           ========================================================================= */}
        <Technical3DHero />

        {/* =========================================================================
            3. BLUEPRINT CORE CAPABILITIES ("Stutber Prespsion" 3D Tech Cards)
           ========================================================================= */}
        <section id="services" className="py-12 sm:py-16 px-4 sm:px-8 lg:px-12 bg-white relative">
          <div className="max-w-7xl mx-auto">
            
            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-[#1d4ed8] font-mono text-xs tracking-normal uppercase mb-3 font-bold">
                <Cpu className="w-3.5 h-3.5" />
                <span>Core Engineering Capabilities</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] mb-2.5 leading-snug">
                Precision SEO &amp; Next.js Web Systems
              </h2>

              <p className="text-[13px] sm:text-[15px] text-[#475569] leading-relaxed max-w-2xl mx-auto font-normal">
                Every Technical &amp; Semantic SEO, Guest Posting DR 50–90+, and Next.js web architecture module is engineered for Core Web Vitals optimization and measurable organic revenue.
              </p>

              {/* Visible Search & Ranking Focus Specialties */}
              <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
                {[
                  { label: "Technical & Semantic SEO", href: "/services/seo-optimization" },
                  { label: "Next.js Web Development", href: "/services/website-development" },
                  { label: "White-Hat Digital PR", href: "/guest-posting" },
                  { label: "Guest Posting DR 50–90+", href: "/guest-posting" },
                  { label: "Editorial Backlinks", href: "/services/backlink-building" },
                  { label: "E-Commerce & Programmatic SEO", href: "/projects" },
                  { label: "Local SEO Jaipur", href: "/contact-us" },
                  { label: "SEO Services USA", href: "/seo-services-usa" },
                  { label: "Web Development UK", href: "/web-development-uk" },
                ].map((tag) => (
                  <Link
                    key={tag.label}
                    href={tag.href}
                    className="px-3 py-1 rounded-full bg-[#edf5fd] hover:bg-[#dbeafe] border border-[#bfdbfe] text-[#1d4ed8] text-xs font-medium transition-colors"
                  >
                    {tag.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* 6 Real 3D Interactive Tilt Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              <Real3DTechCard
                id="seo-optimization"
                title="Technical & Semantic SEO"
                description="Technical on-page architecture, E-Commerce SEO, Programmatic SEO, Local SEO Jaipur, and entity graphs that scale organic traffic and revenue."
                badge="ENTERPRISE SEO"
                metric="+340%"
                metricLabel="Avg Search Acceleration"
                iconSvg={<Search className="w-6 h-6" />}
                targetUrl="/services/seo-optimization"
              />

              <Real3DTechCard
                id="website-development"
                title="Next.js Web Architecture"
                description="Decoupled headless web applications engineered with Next.js 16, React 19, and Core Web Vitals optimization for sub-0.8s Largest Contentful Paint."
                badge="HEADLESS REACT"
                metric="99/100"
                metricLabel="Core Web Vitals Score"
                iconSvg={<Globe className="w-6 h-6" />}
                targetUrl="/services/website-development"
              />

              <Real3DTechCard
                id="guest-posting"
                title="White-Hat Digital PR & Guest Posting"
                description="Editorial media outreach, Guest Posting DR 50–90+, and permanent editorial backlinks on verified high-authority publications."
                badge="DIGITAL PR"
                metric="850+"
                metricLabel="Verified Media Tier"
                iconSvg={<Layers className="w-6 h-6" />}
                targetUrl="/guest-posting"
              />

              <Real3DTechCard
                id="flutter-app-dev"
                title="Flutter Mobile Engineering"
                description="Cross-platform iOS and Android mobile engineering with single codebase efficiency, tactile micro-interactions, and offline sync."
                badge="CROSS-PLATFORM"
                metric="60 FPS"
                metricLabel="Native Fluid Performance"
                iconSvg={<Smartphone className="w-6 h-6" />}
                targetUrl="/services/flutter-app-dev"
              />

              <Real3DTechCard
                id="full-stack-php-dev"
                title="Full-Stack PHP Applications"
                description="Robust Laravel and custom PHP enterprise backends with relational database schemas, RESTful APIs, and zero security vulnerabilities."
                badge="ENTERPRISE PHP"
                metric="100%"
                metricLabel="Data Integrity SLA"
                iconSvg={<FileCode className="w-6 h-6" />}
                targetUrl="/services/full-stack-php-dev"
              />

              <Real3DTechCard
                id="website-maintenance"
                title="24/7 SLA Site Maintenance"
                description="Continuous infrastructure monitoring, automated disaster recovery backups, dependency security patching, and speed tuning."
                badge="24/7 DEFENSE"
                metric="99.98%"
                metricLabel="Guaranteed Uptime SLA"
                iconSvg={<ShieldCheck className="w-6 h-6" />}
                targetUrl="/services/website-maintenance"
              />
            </div>
          </div>
        </section>

        {/* =========================================================================
            4. BLUEPRINT TECHNICAL SCHEMATIC BANNER ("Webdesign und Entwicklung")
           ========================================================================= */}
        <TechnicalSchematicBanner />

        {/* =========================================================================
            5. WORK SHOWCASE (Clean European Agency Bento Grid)
           ========================================================================= */}
        <section id="work" className="py-12 sm:py-16 px-4 sm:px-8 lg:px-12 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto">
            
            {/* Header + Filter Tabs */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-12">
              <div>
                <span className="font-mono text-[11px] font-bold tracking-wider text-[#2563eb] uppercase block mb-1.5">
                  Proven Impact
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] leading-snug">
                  Selected Client Systems
                </h2>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-full bg-[#f0f7ff] border border-blue-200">
                {["ALL", "NEXT.JS WEB", "TECHNICAL SEO"].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setWorkFilter(filter)}
                    className={`px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-normal transition-all cursor-pointer ${
                      workFilter === filter
                        ? "bg-[#0f172a] text-white shadow-sm"
                        : "text-[#475569] hover:text-[#0f172a]"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredWork.map((item) => (
                <div
                  key={item.id}
                  className={`group relative rounded-2xl overflow-hidden border border-[#bfdbfe]/80 bg-[#f8fafc] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between ${item.span}`}
                >
                  {/* Image Background Container - Compact bottom crop without face crop */}
                  <div
                    className={`relative w-full overflow-hidden flex items-center justify-center ${
                      item.id === "fashion-brand"
                        ? "h-48 sm:h-52 lg:h-[220px] shrink-0 bg-gradient-to-b from-[#b4b7da] to-[#9fa4cf]"
                        : "h-64 sm:h-72 shrink-0 bg-slate-100"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      className={
                        item.id === "fashion-brand"
                          ? "w-[220px] sm:w-[260px] lg:w-[290px] h-full object-cover object-[50%_18%] group-hover:scale-105 transition-transform duration-500"
                          : "w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      }
                    />
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#0f172a] font-mono text-xs font-bold border border-white/40 shadow-xs">
                        {item.metric}
                      </span>
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                    <div>
                      <div className="text-[11px] font-mono font-bold text-[#2563eb] uppercase tracking-wide mb-1">
                        {item.category}
                      </div>
                      <h3 className="text-base sm:text-[17px] font-bold text-[#0f172a] mb-1.5 group-hover:text-[#2563eb] transition-colors tracking-tight leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed mb-3 font-normal">
                        {item.desc}
                      </p>
                      {"extraDesc" in item && item.extraDesc && (
                        <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed mb-5 font-normal">
                          {item.extraDesc}
                        </p>
                      )}
                    </div>

                    <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between">
                      <span className="text-xs font-mono text-[#64748b]">
                        ARCHITECTURE CASE STUDY
                      </span>
                      <Link
                        href={`/projects/${item.id}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1d4ed8] group-hover:underline cursor-pointer"
                      >
                        <span>VIEW DEBRIEF</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================================
            6. EXECUTIVE LEADERS TEAM SHOWCASE
           ========================================================================= */}
        <section id="leadership" className="py-12 sm:py-14 px-4 sm:px-8 lg:px-12 bg-[#f0f7ff] border-y border-blue-100 relative overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-9">
              <span className="font-mono text-[11px] font-bold tracking-wider text-[#2563eb] uppercase block mb-1.5">
                Our Specialists
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] mb-2 leading-snug">
                Executive Leaders Team
              </h2>
              <p className="text-[13px] sm:text-[15px] text-[#475569] max-w-xl mx-auto leading-relaxed font-normal">
                Dedicated development, design, SEO, social media, and e-commerce specialists driving client growth at Balaji Prime Media.
              </p>
            </div>

            <Leadership3DCards />
          </div>
        </section>

        {/* =========================================================================
            7. INTERACTIVE 20-POINT SEO & GROWTH AUDIT TERMINAL
           ========================================================================= */}
        <section id="audit-tool" className="py-12 sm:py-14 px-4 sm:px-8 lg:px-12 bg-white relative">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#f8fafc] to-[#edf5fd] rounded-3xl p-6 sm:p-9 border border-[#bfdbfe] shadow-xl">
            <div className="text-center max-w-2xl mx-auto mb-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/70 border border-blue-200 text-[#1d4ed8] font-mono text-[11px] tracking-wide uppercase mb-3 font-bold">
                <Terminal className="w-3.5 h-3.5" />
                <span>Instant 20-Point Technical Audit</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] mb-2 leading-snug">
                Diagnose Your Website&apos;s Bottlenecks
              </h2>
              <p className="text-xs sm:text-[13.5px] text-[#475569] leading-relaxed font-normal">
                Enter your production URL below. Our automated diagnostic crawler evaluates Core Web Vitals, indexation health, schema markup, and backlink topology.
              </p>
            </div>

            {auditSuccess ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto mb-3 shadow-sm">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-emerald-900 mb-1">
                  Audit Telemetry Generated!
                </h3>
                <p className="text-xs text-emerald-700">
                  We have dispatched your comprehensive 20-point diagnostic report to <strong>{auditEmail}</strong>.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!auditUrl || !auditEmail) return;
                  setAuditSuccess(true);
                }}
                className="space-y-4 max-w-xl mx-auto"
              >
                <div>
                  <label className="block text-xs font-mono font-bold text-[#0f172a] uppercase tracking-normal mb-1.5">
                    Target Domain URL
                  </label>
                  <input
                    type="url"
                    value={auditUrl}
                    onChange={(e) => setAuditUrl(e.target.value)}
                    placeholder="https://yourcompany.com"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#bfdbfe] text-[#0f172a] text-sm focus:outline-none focus:border-blue-600 font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-[#0f172a] uppercase tracking-normal mb-1.5">
                    Report Destination Email
                  </label>
                  <input
                    type="email"
                    value={auditEmail}
                    onChange={(e) => setAuditEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#bfdbfe] text-[#0f172a] text-sm focus:outline-none focus:border-blue-600 font-mono"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-[#0f172a] hover:bg-[#1e293b] text-white font-bold text-sm tracking-wide uppercase transition-all shadow-md hover:shadow-xl cursor-pointer"
                >
                  Run Free SEO Audit →
                </button>
              </form>
            )}

            <div className="flex flex-wrap items-center justify-center gap-6 mt-7 text-xs font-mono text-[#64748b]">
              <span>✓ 100% Free Automated Scan</span>
              <span>✓ Zero Sales Harassment</span>
              <span>✓ NDA Secured Data</span>
            </div>
          </div>
        </section>

        {/* =========================================================================
            8. FREQUENTLY ASKED QUESTIONS
           ========================================================================= */}
        <section className="py-12 sm:py-14 px-4 sm:px-8 lg:px-12 bg-white overflow-hidden border-t border-slate-100">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <span className="font-mono text-[11px] font-bold tracking-wider text-[#2563eb] uppercase block mb-1.5">
                Clear Answers
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] leading-snug">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-[#bfdbfe]/80 rounded-2xl bg-[#f8fafc] overflow-hidden transition-all hover:border-[#3b82f6]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full text-left p-4 sm:p-5 text-sm sm:text-[15px] font-bold text-[#0f172a] flex items-center justify-between gap-4 cursor-pointer hover:text-[#2563eb] transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span>{faq.q}</span>
                      <span className="text-lg text-[#3b82f6] shrink-0 font-mono font-bold">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-[13.5px] text-[#475569] leading-relaxed border-t border-blue-100 pt-3.5 font-normal">
                          {faq.a}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================================
            9. ARCHITECTURAL DEEP NAVY FOOTER
           ========================================================================= */}
        <Footer />

      </div>
    </>
  );
}
