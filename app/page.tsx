"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function Home() {
  // Hero slide state for Next/Prev white box navigation
  const [heroSlideIdx, setHeroSlideIdx] = useState<number>(0);

  // Work showcase category filter
  const [workFilter, setWorkFilter] = useState<string>("ALL");

  // State for 20-Point SEO Audit Form
  const [auditUrl, setAuditUrl] = useState("");
  const [auditEmail, setAuditEmail] = useState("");
  const [auditGoal, setAuditGoal] = useState("traffic");
  const [auditSuccess, setAuditSuccess] = useState(false);

  // State for FAQ Accordion
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Hero interactive outcome slides
  const heroSlides = [
    {
      title: "LUXE FASHION US",
      metric: "HEADLESS NEXT.JS",
      descriptor: "E-COMMERCE CATALOG PERFORMANCE",
      country: "LOS ANGELES, USA",
      industry: "HEADLESS NEXT.JS COMMERCE",
    },
    {
      title: "SYNTHEX CLOUD",
      metric: "TOPICAL CLUSTERS",
      descriptor: "SEMANTIC KEYWORD ARCHITECTURE",
      country: "LONDON, UNITED KINGDOM",
      industry: "ENTERPRISE B2B SAAS",
    },
    {
      title: "APEX DENTAL UK",
      metric: "LOCAL CITATIONS",
      descriptor: "MULTI-LOCATION CLINIC SEARCH",
      country: "LONDON, UK",
      industry: "HIGH-TICKET LOCAL SEO",
    },
    {
      title: "CLOUDSYNC TECH",
      metric: "PROGRAMMATIC SEO",
      descriptor: "HIGH-INTENT COMPARISON ENGINE",
      country: "SAN FRANCISCO, USA",
      industry: "TECHNICAL PROGRAMMATIC SEO",
    },
    {
      title: "HORIZON LUXURY",
      metric: "MULTILINGUAL WEB",
      descriptor: "CROSS-BORDER GCC PROPERTY PORTAL",
      country: "DUBAI, UAE",
      industry: "MULTILINGUAL REAL ESTATE",
    },
    {
      title: "VENTUREPAY GLOBAL",
      metric: "FINTECH FRONTEND",
      descriptor: "EDGE-RENDERED USER ARCHITECTURE",
      country: "TORONTO, CANADA",
      industry: "BANK-GRADE FINTECH PLATFORM",
    },
  ];

  // Work Showcase Bento Items
  const workItems = [
    {
      id: "fashion-brand",
      title: "LUXE FASHION US",
      category: "NEXT.JS WEB",
      categoryGroup: "NEXT.JS WEB",
      metric: "HEADLESS COMMERCE",
      desc: "Re-engineered monolithic shop into a headless Next.js frontend with sub-0.8s load time and 1,800 SKU schema clusters.",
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
      metric: "APP CONVERSION FUNNEL",
      desc: "High-converting web-to-app conversion funnel with Apple/Google one-tap onboarding.",
      image: "/images/projects/fitness-app.jpg",
      alt: "PulseFit Pro mobile web conversion funnel and app onboarding user experience",
      span: "lg:col-span-1 lg:row-span-1",
      height: "min-h-[260px] sm:min-h-[280px]",
    },
    {
      id: "local-growth",
      title: "APEX DENTAL UK",
      category: "GUEST POSTING",
      categoryGroup: "GUEST POSTING",
      metric: "LOCAL PR OUTREACH",
      desc: "Optimized 18 London practice locations with healthcare authority PR guest posts and localized citation clusters.",
      image: "/images/projects/local-growth.jpg",
      alt: "Apex Dental UK multi-location healthcare local SEO, PR outreach, and citation optimization",
      span: "lg:col-span-1 lg:row-span-1",
      height: "min-h-[260px] sm:min-h-[280px]",
    },
    {
      id: "dubai-real-estate",
      title: "HORIZON LUXURY",
      category: "TECHNICAL SEO",
      categoryGroup: "TECHNICAL SEO",
      metric: "MULTILINGUAL SEARCH",
      desc: "Multilingual Arabic-English property portal with sub-second page performance across the GCC.",
      image: "/images/projects/real-estate.jpg",
      alt: "Horizon Luxury multilingual GCC property search portal with sub-second page performance",
      span: "lg:col-span-1 lg:row-span-1",
      height: "min-h-[260px] sm:min-h-[280px]",
    },
    {
      id: "fintech-app",
      title: "VENTUREPAY GLOBAL",
      category: "NEXT.JS WEB",
      categoryGroup: "NEXT.JS WEB",
      metric: "FINTECH ARCHITECTURE",
      desc: "Bank-grade edge-rendered cross-border financial dashboard with sub-0.6s time to interactive and zero vulnerability audit.",
      image: "/images/projects/fintech-app.jpg",
      alt: "VenturePay Global bank-grade edge-rendered fintech financial dashboard",
      span: "lg:col-span-1 lg:row-span-1",
      height: "min-h-[260px] sm:min-h-[280px]",
    },
  ];

  const filteredWork =
    workFilter === "ALL"
      ? workItems
      : workItems.filter((item) => item.categoryGroup === workFilter);

  // Handle Free Audit Submit
  const handleAuditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!auditUrl || !auditEmail) return;
    setAuditSuccess(true);
    setTimeout(() => {
      setAuditUrl("");
      setAuditEmail("");
      setAuditSuccess(false);
    }, 4500);
  };

  // Structured SEO JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Balaji Prime Media - SEO, Digital PR & Web Development Agency",
    url: "https://balajiprimemedia.in",
    description:
      "Modern industrial elegance: Scale organic search revenue with technical SEO, high-authority digital PR, and sub-second Next.js web applications.",
    areaServed: ["United States", "United Kingdom", "Canada", "Australia", "UAE"],
    priceRange: "$$$",
    telephone: "+917690868932",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "164",
    },
  };

  // Structured FAQ JSON-LD for Google Rich Results
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Are your guest posting methods safe from Google penalties?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, 100%. We strictly reject Private Blog Networks (PBNs), automated link injection, and link spam. Every digital PR placement is negotiated directly with authentic editors of verified publications that receive real organic search traffic. Furthermore, for commercial sponsor features, we strictly adhere to Google Search Essentials with appropriate rel='sponsored' or rel='nofollow' attributes where required, ensuring complete safety from algorithmic penalties.",
        },
      },
      {
        "@type": "Question",
        name: "How does Balaji Prime Media deliver results faster than traditional agencies?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Traditional agencies waste months on generic slide decks. We begin execution in Week 1: fixing technical crawl errors, targeting high-intent commercial keywords, and securing authoritative digital PR media coverage through direct relationships with vetted editorial publishers.",
        },
      },
      {
        "@type": "Question",
        name: "Do you specialize in overseas markets (US, UK, UAE, Australia)?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Over 80% of our portfolio clients operate in the United States, United Kingdom, Canada, Australia, and UAE. Our team operates with flexible overlap across EST, GMT, and AEST time zones with weekly video reporting and live performance dashboards.",
        },
      },
      {
        "@type": "Question",
        name: "What makes your Next.js web engineering different?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We do not use bloated WordPress themes or slow page builders. Every digital asset we engineer is built on Next.js with clean TypeScript and Tailwind CSS, scoring 95+ on Google PageSpeed Insights and loading under 800 milliseconds worldwide.",
        },
      },
      {
        "@type": "Question",
        name: "How does your digital PR and outreach comply with Google Search Essentials?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We practice 100% white-hat digital PR and manual media outreach. We strictly reject PBNs, automated link schemes, and link farms. Every single feature and brand mention is secured through genuine relationships with authentic editors and journalists, adhering strictly to Google Search Essentials.",
        },
      },
      {
        "@type": "Question",
        name: "What are your payment and contract terms?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We offer agile sprint agreements and monthly retainers with zero long-term lock-in traps. You can pay securely in USD, GBP, or EUR via Stripe, wire transfer, PayPal, or crypto through our client portal.",
        },
      },
    ],
  };

  // FAQs
  const faqs = [
    {
      q: "Are your guest posting methods safe from Google penalties?",
      a: "Yes, 100%. We strictly reject Private Blog Networks (PBNs), automated link injection, and link spam. Every digital PR placement is negotiated directly with authentic editors of verified publications that receive real organic search traffic. Furthermore, for commercial sponsor features, we strictly adhere to Google Search Essentials with appropriate rel='sponsored' or rel='nofollow' attributes where required, ensuring complete safety from algorithmic penalties.",
    },
    {
      q: "How does Balaji Prime Media deliver results faster than traditional agencies?",
      a: "Traditional agencies waste months on generic slide decks. We begin execution in Week 1: fixing technical crawl errors, targeting high-intent commercial keywords, and securing authoritative digital PR media coverage through direct relationships with vetted editorial publishers.",
    },
    {
      q: "Do you specialize in overseas markets (US, UK, UAE, Australia)?",
      a: "Yes. Over 80% of our portfolio clients operate in the United States, United Kingdom, Canada, Australia, and UAE. Our team operates with flexible overlap across EST, GMT, and AEST time zones with weekly video reporting and live performance dashboards.",
    },
    {
      q: "What makes your Next.js web engineering different?",
      a: "We do not use bloated WordPress themes or slow page builders. Every digital asset we engineer is built on Next.js with clean TypeScript and Tailwind CSS, scoring 95+ on Google PageSpeed Insights and loading under 800 milliseconds worldwide.",
    },
    {
      q: "How does your digital PR and outreach comply with Google Search Essentials?",
      a: "We practice 100% white-hat digital PR and manual media outreach. We strictly reject PBNs, automated link schemes, and link farms. Every single feature and brand mention is secured through genuine relationships with authentic editors and journalists, adhering strictly to Google Search Essentials.",
    },
    {
      q: "What are your payment and contract terms?",
      a: "We offer agile sprint agreements and monthly retainers with zero long-term lock-in traps. You can pay securely in USD, GBP, or EUR via Stripe, wire transfer, PayPal, or crypto through our client portal.",
    },
  ];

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

      {/* Main Container - Clean Sky Blue & White European Agency Theme */}
      <div className="min-h-screen bg-white text-[#0f172a] font-satoshi selection:bg-[#5b9bd5] selection:text-white antialiased overflow-x-hidden w-full max-w-full">
        
        {/* =========================================================================
            1. FIXED NAVBAR (Clean Sky Blue & White)
           ========================================================================= */}
        <Navbar activePage="home" />

        {/* =========================================================================
            2. HERO SECTION (Cerulean Sky Blue with Organic Fluid Accents & Flat-Lay Art)
           ========================================================================= */}
        <section className="relative min-h-[760px] sm:min-h-[840px] lg:min-h-[880px] bg-gradient-to-br from-[#70a9ec] via-[#5b9bd5] to-[#428bca] text-white flex flex-col justify-center overflow-hidden pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-8 lg:px-12 border-b border-blue-200/50 shadow-inner">
          
          {/* Organic Fluid Curved Waves in Background (Matching image) */}
          <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
            {/* Soft Organic Fluid Blob 1 */}
            <div className="absolute -top-32 -left-32 w-[650px] h-[650px] bg-white/15 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] blur-2xl transform rotate-12" />
            {/* Soft Organic Fluid Blob 2 */}
            <div className="absolute top-1/4 -right-24 w-[750px] h-[750px] bg-blue-300/25 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] blur-3xl transform -rotate-12" />
            {/* Soft Organic Fluid Blob 3 */}
            <div className="absolute -bottom-20 left-1/3 w-[550px] h-[450px] bg-[#4a8ed2]/30 rounded-[50%_50%_40%_60%/40%_60%_50%_50%] blur-2xl" />
            {/* Blueprint Grid Lines Subtle Overlay */}
            <div className="absolute inset-0 bg-grid-white-240 opacity-15" />
          </div>

          {/* Center Content Container (Max width: 1320px) */}
          <div className="relative z-10 max-w-[1320px] mx-auto w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Headlines & Dual Pill Actions */}
            <div className="lg:col-span-7 text-left">
              {/* Trust Pill Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-bebas tracking-[0.2em] uppercase backdrop-blur-md mb-4 sm:mb-6 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#172554] animate-pulse" />
                <span>WEBDESIGN &amp; ENTWICKLUNG • SEO &amp; DIGITAL PR</span>
              </div>

              {/* Massive Crisp Display Heading */}
              <h1 className="text-[36px] xs:text-[46px] sm:text-[64px] md:text-[80px] lg:text-[88px] xl:text-[96px] font-bebas leading-[0.92] sm:leading-[0.88] tracking-[0.02em] uppercase text-white max-w-4xl mb-5 sm:mb-6 drop-shadow-sm">
                FULL-FUNNEL SEO &amp; <br />
                <span className="text-[#172554]">WEB DEVELOPMENT.</span>
              </h1>

              {/* Clean Readable Subtext */}
              <p className="text-blue-50/95 text-xs sm:text-base md:text-lg max-w-xl leading-[1.6rem] sm:leading-[1.85rem] font-medium mb-8 sm:mb-10 drop-shadow-xs">
                Balaji Prime Media engineers compounding organic search performance through vetted editorial PR, edge-rendered Next.js web applications, and Google Search Essentials-compliant semantic topical authority.
              </p>

              {/* Dual Pill Action Buttons (Matching image) */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 mb-10 sm:mb-12 w-full sm:w-auto">
                {/* Primary CTA: Deep Blueprint Navy Pill Button */}
                <a
                  href="#audit-tool"
                  className="inline-flex items-center justify-center gap-2 sm:gap-3 px-7 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#172554] hover:bg-[#1e3a8a] text-white font-bebas text-sm sm:text-lg tracking-[0.14em] uppercase shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer text-center font-bold"
                >
                  <span>START FREE GROWTH AUDIT</span>
                  <span>→</span>
                </a>

                {/* Secondary CTA: Crisp White Outline Pill Button */}
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 sm:gap-3 px-7 sm:px-9 py-3.5 sm:py-4 rounded-full bg-white/10 hover:bg-white/20 border-2 border-white text-white font-bebas text-sm sm:text-lg tracking-[0.14em] uppercase transition-all cursor-pointer text-center font-bold backdrop-blur-xs"
                >
                  <span>EXPLORE SERVICES</span>
                </a>
              </div>

              {/* Bottom Quick Trust Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/25">
                <div>
                  <span className="font-bebas text-2xl sm:text-3xl tracking-[0.06em] text-white block leading-none">
                    1,000+
                  </span>
                  <span className="text-[10px] font-bebas tracking-[0.18em] text-white/80 block mt-1 uppercase">
                    EDITORIAL MEDIA
                  </span>
                </div>
                <div>
                  <span className="font-bebas text-2xl sm:text-3xl tracking-[0.06em] text-[#172554] block leading-none">
                    &lt; 0.8S
                  </span>
                  <span className="text-[10px] font-bebas tracking-[0.18em] text-white/80 block mt-1 uppercase">
                    SUB-SECOND TTFB
                  </span>
                </div>
                <div>
                  <span className="font-bebas text-2xl sm:text-3xl tracking-[0.06em] text-white block leading-none">
                    100%
                  </span>
                  <span className="text-[10px] font-bebas tracking-[0.18em] text-white/80 block mt-1 uppercase">
                    WHITE-HAT PR
                  </span>
                </div>
                <div>
                  <span className="font-bebas text-2xl sm:text-3xl tracking-[0.06em] text-[#172554] block leading-none">
                    24/7
                  </span>
                  <span className="text-[10px] font-bebas tracking-[0.18em] text-white/80 block mt-1 uppercase">
                    FOUNDER STRATEGY
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Creative Blueprint / Flat-Lay Visual Container (Matching uploaded image) */}
            <div className="lg:col-span-5 relative hidden md:block">
              <div className="relative mx-auto w-full max-w-[480px] p-6 rounded-3xl bg-white/20 backdrop-blur-md border border-white/40 shadow-2xl overflow-hidden">
                
                {/* Visual Flat-Lay Composition */}
                <div className="flex flex-col gap-4 text-left">
                  
                  {/* Top Bar: Device & Analytics Mock */}
                  <div className="flex items-center justify-between pb-3 border-b border-white/30">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-white" />
                      <span className="w-3 h-3 rounded-full bg-[#172554]" />
                      <span className="w-3 h-3 rounded-full bg-blue-200" />
                    </div>
                    <span className="text-[11px] font-mono text-white/90 font-semibold tracking-wider uppercase">
                      BPM BLUEPRINT ENGINE v2.6
                    </span>
                  </div>

                  {/* Blueprint Graphic Cards */}
                  <div className="grid grid-cols-2 gap-3.5">
                    
                    {/* Item 1: Magnifying Glass & Search Analysis */}
                    <div className="bg-white rounded-2xl p-4 shadow-md text-[#172554] border border-blue-100 flex flex-col justify-between">
                      <div className="w-10 h-10 rounded-full bg-[#edf5fd] flex items-center justify-center text-[#172554] text-xl font-bold mb-2">
                        🔍
                      </div>
                      <div>
                        <span className="font-bebas text-xs tracking-wider text-[#3b82f6] uppercase block">High-Intent</span>
                        <h4 className="font-bebas text-lg leading-tight text-[#172554]">SEO Audits</h4>
                      </div>
                    </div>

                    {/* Item 2: Donut Chart / Metric Circle */}
                    <div className="bg-white rounded-2xl p-4 shadow-md text-[#172554] border border-blue-100 flex flex-col justify-between">
                      <div className="w-10 h-10 rounded-full bg-[#172554] text-white flex items-center justify-center text-xs font-mono font-bold mb-2">
                        98+
                      </div>
                      <div>
                        <span className="font-bebas text-xs tracking-wider text-[#3b82f6] uppercase block">Core Web Vitals</span>
                        <h4 className="font-bebas text-lg leading-tight text-[#172554]">Next.js Speed</h4>
                      </div>
                    </div>

                  </div>

                  {/* Main Visual Card: Responsive Blueprint Screen */}
                  <div className="bg-white rounded-2xl p-5 shadow-lg border border-blue-100 text-[#0f172a]">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bebas text-xs tracking-[0.16em] text-[#3b82f6] uppercase">
                        Webdesign &amp; Entwicklung
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#edf5fd] text-[#172554] font-bold">
                        Live Case Study
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-[#f0f7ff] border border-[#bfdbfe]/60 mb-3 space-y-1.5 font-mono text-xs">
                      <div className="flex justify-between text-[#172554] font-bold">
                        <span>{heroSlides[heroSlideIdx].title}</span>
                        <span>{heroSlides[heroSlideIdx].metric}</span>
                      </div>
                      <p className="text-[11px] text-[#475569] leading-tight">
                        {heroSlides[heroSlideIdx].descriptor}
                      </p>
                    </div>

                    {/* Slider Navigation */}
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[10px] font-mono text-[#64748b]">
                        Case 0{heroSlideIdx + 1} / 0{heroSlides.length}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setHeroSlideIdx((prev) => (prev > 0 ? prev - 1 : heroSlides.length - 1))}
                          className="w-7 h-7 rounded-full bg-[#edf5fd] hover:bg-[#172554] hover:text-white text-[#172554] flex items-center justify-center text-xs font-bold transition-all cursor-pointer"
                        >
                          ←
                        </button>
                        <button
                          type="button"
                          onClick={() => setHeroSlideIdx((prev) => (prev < heroSlides.length - 1 ? prev + 1 : 0))}
                          className="w-7 h-7 rounded-full bg-[#172554] hover:bg-[#1e3a8a] text-white flex items-center justify-center text-xs font-bold transition-all cursor-pointer shadow-xs"
                        >
                          →
                        </button>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </div>

          </div>
        </section>

        {/* =========================================================================
            3. CORE CAPABILITIES & BLUEPRINT SERVICES ("Stutber Prespsion" Aesthetic)
           ========================================================================= */}
        <section id="services" className="relative py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-white overflow-hidden border-b border-blue-100">
          <div className="relative z-10 max-w-[1320px] mx-auto text-center">
            
            {/* Section Header (Centered Deep Navy Title like in reference image) */}
            <div className="mb-12 sm:mb-16 max-w-3xl mx-auto">
              <span className="font-bebas text-xs sm:text-sm tracking-[0.2em] text-[#3b82f6] uppercase block mb-2 font-semibold">
                — STUTBER PRESPSION • ARCHITECTURAL CAPABILITIES
              </span>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bebas tracking-[0.04em] text-[#172554] uppercase leading-tight">
                CORE CAPABILITIES &amp; <span className="text-[#3b82f6]">ARCHITECTURES</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] mt-2 max-w-xl mx-auto font-normal">
                Precision-engineered organic search visibility, high-authority digital PR, and sub-second headless web applications.
              </p>
            </div>

            {/* 4 Clean Technical Blueprint Cards (Ice-blue background with crisp blueprint line-art icons) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 mb-10 text-left">
              
              {/* Card 01: Authority Media & Editorial PR */}
              <div className="bg-[#edf5fd] rounded-2xl p-6 sm:p-7 border border-[#bfdbfe] shadow-sm hover:shadow-md hover:border-[#3b82f6] transition-all flex flex-col justify-between group">
                <div>
                  {/* Technical Blueprint Monoline Icon Box */}
                  <div className="w-14 h-14 rounded-xl bg-white border border-[#bfdbfe] flex items-center justify-center text-[#172554] mb-5 shadow-xs group-hover:scale-105 transition-transform">
                    <svg className="w-7 h-7 stroke-[#172554]" fill="none" viewBox="0 0 24 24" strokeWidth="1.75">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                    </svg>
                  </div>
                  <span className="font-bebas text-xs tracking-[0.2em] text-[#3b82f6] block mb-1 font-semibold">
                    MODULE 01 • EDITORIAL
                  </span>
                  <h3 className="font-bebas text-xl sm:text-2xl tracking-[0.08em] text-[#172554] uppercase mb-2">
                    Digital PR &amp; Media Features
                  </h3>
                  <p className="text-[#475569] text-xs leading-relaxed mb-4">
                    Authentic brand features across 1,000+ curated high-trust publications with 100% white-hat editorial attribution.
                  </p>
                </div>
                <Link
                  href="/guest-posting"
                  className="font-bebas text-xs tracking-[0.16em] text-[#172554] group-hover:text-[#2563eb] inline-flex items-center gap-1 font-bold pt-3 border-t border-[#bfdbfe]/60 transition-colors"
                >
                  <span>Explore Network</span>
                  <span>→</span>
                </Link>
              </div>

              {/* Card 02: Next.js Web Development */}
              <div className="bg-[#edf5fd] rounded-2xl p-6 sm:p-7 border border-[#bfdbfe] shadow-sm hover:shadow-md hover:border-[#3b82f6] transition-all flex flex-col justify-between group">
                <div>
                  <div className="w-14 h-14 rounded-xl bg-white border border-[#bfdbfe] flex items-center justify-center text-[#172554] mb-5 shadow-xs group-hover:scale-105 transition-transform">
                    <svg className="w-7 h-7 stroke-[#172554]" fill="none" viewBox="0 0 24 24" strokeWidth="1.75">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0H3" />
                    </svg>
                  </div>
                  <span className="font-bebas text-xs tracking-[0.2em] text-[#3b82f6] block mb-1 font-semibold">
                    MODULE 02 • WEBDESIGN
                  </span>
                  <h3 className="font-bebas text-xl sm:text-2xl tracking-[0.08em] text-[#172554] uppercase mb-2">
                    Next.js Web Engineering
                  </h3>
                  <p className="text-[#475569] text-xs leading-relaxed mb-4">
                    Sub-0.8s load times and 98+ PageSpeed scores on Next.js App Router. Custom platforms engineered for conversion.
                  </p>
                </div>
                <Link
                  href="/services/website-development"
                  className="font-bebas text-xs tracking-[0.16em] text-[#172554] group-hover:text-[#2563eb] inline-flex items-center gap-1 font-bold pt-3 border-t border-[#bfdbfe]/60 transition-colors"
                >
                  <span>Engineering Specs</span>
                  <span>→</span>
                </Link>
              </div>

              {/* Card 03: Technical Search Optimization */}
              <div className="bg-[#edf5fd] rounded-2xl p-6 sm:p-7 border border-[#bfdbfe] shadow-sm hover:shadow-md hover:border-[#3b82f6] transition-all flex flex-col justify-between group">
                <div>
                  <div className="w-14 h-14 rounded-xl bg-white border border-[#bfdbfe] flex items-center justify-center text-[#172554] mb-5 shadow-xs group-hover:scale-105 transition-transform">
                    <svg className="w-7 h-7 stroke-[#172554]" fill="none" viewBox="0 0 24 24" strokeWidth="1.75">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 011.45.12l.773.774c.39.389.44 1.002.12 1.45l-.527.737c-.25.35-.272.806-.107 1.204.165.397.505.71.93.78l.893.15c.543.09.94.559.94 1.109v1.094c0 .55-.397 1.02-.94 1.11l-.894.149c-.424.07-.764.383-.929.78-.165.398-.143.854.107 1.204l.527.738c.32.447.27.1.06-.12l-.773.773a1.125 1.125 0 01-1.45-.12l-.737-.527c-.35-.25-.807-.272-1.204-.107-.397.165-.71.505-.78.93l-.15.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.019-.398-1.11-.94l-.148-.894c-.071-.424-.384-.764-.781-.93-.398-.164-.854-.142-1.204.108l-.738.527c-.447.32-1.06.27-1.45-.12l-.773-.774a1.125 1.125 0 01-.12-1.45l.527-.737c.25-.35.272-.806.108-1.204-.165-.397-.506-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.11v-1.093c0-.55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78.165-.398.143-.854-.108-1.204l-.526-.738a1.125 1.125 0 01.12-1.45l.773-.773a1.125 1.125 0 011.45.12l.737.527c.35.25.807.272 1.204.107.397-.165.71-.505.78-.93l.15-.894z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <span className="font-bebas text-xs tracking-[0.2em] text-[#3b82f6] block mb-1 font-semibold">
                    MODULE 03 • SEO &amp; SCHEMA
                  </span>
                  <h3 className="font-bebas text-xl sm:text-2xl tracking-[0.08em] text-[#172554] uppercase mb-2">
                    Technical SEO &amp; Schema
                  </h3>
                  <p className="text-[#475569] text-xs leading-relaxed mb-4">
                    Target high-intent commercial keywords. Structured JSON-LD schema deployment and crawl budget optimization.
                  </p>
                </div>
                <Link
                  href="/services/seo-optimization"
                  className="font-bebas text-xs tracking-[0.16em] text-[#172554] group-hover:text-[#2563eb] inline-flex items-center gap-1 font-bold pt-3 border-t border-[#bfdbfe]/60 transition-colors"
                >
                  <span>Technical Audit</span>
                  <span>→</span>
                </Link>
              </div>

              {/* Card 04: Conversion Funnels */}
              <div className="bg-[#edf5fd] rounded-2xl p-6 sm:p-7 border border-[#bfdbfe] shadow-sm hover:shadow-md hover:border-[#3b82f6] transition-all flex flex-col justify-between group">
                <div>
                  <div className="w-14 h-14 rounded-xl bg-white border border-[#bfdbfe] flex items-center justify-center text-[#172554] mb-5 shadow-xs group-hover:scale-105 transition-transform">
                    <svg className="w-7 h-7 stroke-[#172554]" fill="none" viewBox="0 0 24 24" strokeWidth="1.75">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.25 2.25L18 6.75" />
                    </svg>
                  </div>
                  <span className="font-bebas text-xs tracking-[0.2em] text-[#3b82f6] block mb-1 font-semibold">
                    MODULE 04 • CONVERSION
                  </span>
                  <h3 className="font-bebas text-xl sm:text-2xl tracking-[0.08em] text-[#172554] uppercase mb-2">
                    Funnels &amp; Retention
                  </h3>
                  <p className="text-[#475569] text-xs leading-relaxed mb-4">
                    Transform incoming organic visitors into pipeline. A/B split checkout flows, behavioral heatmaps, and retention.
                  </p>
                </div>
                <Link
                  href="/contact-us"
                  className="font-bebas text-xs tracking-[0.16em] text-[#172554] group-hover:text-[#2563eb] inline-flex items-center gap-1 font-bold pt-3 border-t border-[#bfdbfe]/60 transition-colors"
                >
                  <span>Schedule Sprint</span>
                  <span>→</span>
                </Link>
              </div>

            </div>

            {/* Blueprint Line-Art Architectural Doodle Strip (Matching Reference Image) */}
            <div className="py-6 px-4 border-y border-blue-100/80 mb-6 flex items-center justify-around overflow-x-auto text-[#172554] opacity-75 no-scrollbar">
              <span className="font-mono text-xs tracking-wider text-[#64748b] flex items-center gap-2">
                <span>📐</span> ARCHITECTURAL BLUEPRINTS
              </span>
              <span className="font-mono text-xs tracking-wider text-[#64748b] flex items-center gap-2">
                <span>⚙️</span> SUB-SECOND NEXT.JS RUNTIMES
              </span>
              <span className="font-mono text-xs tracking-wider text-[#64748b] flex items-center gap-2">
                <span>📊</span> 100% WHITE-HAT MEDIA PR
              </span>
              <span className="font-mono text-xs tracking-wider text-[#64748b] flex items-center gap-2">
                <span>🛡️</span> GOOGLE SEARCH ESSENTIALS COMPLIANT
              </span>
            </div>

            {/* Bottom Highlight Banner: Cerulean Sky Blue Strip ("Webdesign und Entwicklung" style from image) */}
            <div className="bg-[#5b9bd5] text-white py-4 px-6 rounded-2xl shadow-md flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
                <p className="text-xs sm:text-sm font-semibold tracking-wide">
                  • Webdesign und Entwicklung: Professionelle, responsive und SEO-optimierte digitale Lösungen für internationalen Marktumsatz.
                </p>
              </div>
              <Link
                href="/services"
                className="px-5 py-2 rounded-full bg-[#172554] hover:bg-[#1e3a8a] text-white text-xs font-bebas tracking-[0.14em] uppercase font-bold shrink-0 shadow-sm transition-all"
              >
                All Services Matrix →
              </Link>
            </div>

          </div>
        </section>

        {/* =========================================================================
            4. VERIFIED SERVICE LEVEL STANDARDS & OPERATIONAL BENCHMARKS
           ========================================================================= */}
        <section className="py-14 sm:py-20 px-4 sm:px-8 lg:px-12 bg-[#f0f7ff] border-b border-blue-100 overflow-hidden">
          <div className="max-w-[1320px] mx-auto text-left">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center mb-8 sm:mb-12">
              <div className="lg:col-span-5">
                <span className="font-bebas text-xs sm:text-sm tracking-[0.2em] text-[#3b82f6] uppercase block mb-2 font-semibold">
                  Service Standards &amp; SLAs
                </span>
                <h3 className="text-2xl sm:text-4xl lg:text-5xl font-bebas tracking-[0.04em] text-[#172554] uppercase leading-none">
                  Verified Execution Standards
                </h3>
              </div>
              <div className="lg:col-span-7">
                <p className="text-[#475569] text-xs sm:text-sm leading-relaxed font-normal">
                  Every sprint at Balaji Prime Media operates under strict, transparent technical benchmarks. We guarantee real Core Web Vitals thresholds, 100% manual white-hat outreach with proper link attributes, and zero link schemes.
                </p>
              </div>
            </div>

            {/* 4 Transparent Quality Standards Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              
              {/* Card 01 */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#bfdbfe]/80 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-[#3b82f6] font-bold">BENCHMARK 01</span>
                    <span className="bg-[#edf5fd] text-[#172554] text-[10px] font-mono px-2 py-0.5 rounded font-bold">White-Hat</span>
                  </div>
                  <h4 className="font-bebas text-lg sm:text-xl text-[#172554] tracking-[0.08em] uppercase mb-2">
                    Editorial Digital PR Outreach
                  </h4>
                  <p className="text-[#475569] text-xs leading-relaxed">
                    100% manual outreach to verified journalists and publications. Zero PBNs, zero link farms, and strict Google Search Essentials compliance with proper rel=&quot;sponsored&quot; disclosures where required.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-blue-100 text-[11px] font-mono text-[#64748b]">
                  Target: 1,000+ Curated Publications
                </div>
              </div>

              {/* Card 02 */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#bfdbfe]/80 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-[#3b82f6] font-bold">BENCHMARK 02</span>
                    <span className="bg-[#edf5fd] text-[#172554] text-[10px] font-mono px-2 py-0.5 rounded font-bold">PageSpeed</span>
                  </div>
                  <h4 className="font-bebas text-lg sm:text-xl text-[#172554] tracking-[0.08em] uppercase mb-2">
                    Next.js Core Web Vitals SLA
                  </h4>
                  <p className="text-[#475569] text-xs leading-relaxed">
                    Sub-0.8s Time to First Byte (TTFB), LCP under 1.2s, INP under 50ms, and CLS score of 0.00. Built on Next.js App Router for optimal mobile experience.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-blue-100 text-[11px] font-mono text-[#64748b]">
                  Target: Passing All 3 Core Web Vitals
                </div>
              </div>

              {/* Card 03 */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#bfdbfe]/80 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-[#3b82f6] font-bold">BENCHMARK 03</span>
                    <span className="bg-[#edf5fd] text-[#172554] text-[10px] font-mono px-2 py-0.5 rounded font-bold">Rankings</span>
                  </div>
                  <h4 className="font-bebas text-lg sm:text-xl text-[#172554] tracking-[0.08em] uppercase mb-2">
                    High-Intent Keyword Targeting
                  </h4>
                  <p className="text-[#475569] text-xs leading-relaxed">
                    Systematic semantic topic clusters targeting commercial, high-conversion search queries. Full JSON-LD structured schema deployment and zero crawl budget waste.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-blue-100 text-[11px] font-mono text-[#64748b]">
                  Target: Bottom-Funnel Buyer Terms
                </div>
              </div>

              {/* Card 04 */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#bfdbfe]/80 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-[#3b82f6] font-bold">BENCHMARK 04</span>
                    <span className="bg-[#edf5fd] text-[#172554] text-[10px] font-mono px-2 py-0.5 rounded font-bold">Transparency</span>
                  </div>
                  <h4 className="font-bebas text-lg sm:text-xl text-[#172554] tracking-[0.08em] uppercase mb-2">
                    Live Client Reporting &amp; SLAs
                  </h4>
                  <p className="text-[#475569] text-xs leading-relaxed">
                    24/7 access to live Google Looker Studio performance dashboards, weekly search visibility digests, verified indexation tracking, and direct senior strategist communication.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-blue-100 text-[11px] font-mono text-[#64748b]">
                  Target: Weekly Reporting &amp; Live Audits
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* =========================================================================
            5. WORK SHOWCASE (Clean European Agency Bento Grid)
           ========================================================================= */}
        <section id="work" className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-white text-[#0f172a] border-b border-blue-100 overflow-hidden">
          <div className="max-w-[1320px] mx-auto text-left">
            
            {/* Header Block with Underlined Category Filters */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 sm:mb-14 gap-6">
              <div>
                <span className="font-bebas text-xs sm:text-sm tracking-[0.2em] text-[#3b82f6] uppercase block mb-2 font-semibold">
                  — SELECTED ARCHITECTURES
                </span>
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bebas tracking-[0.04em] text-[#172554] uppercase leading-none">
                  SELECTED WORK <span className="text-[#3b82f6]">SHOWCASE</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#475569] mt-2 max-w-xl font-satoshi font-normal">
                  Real technical sprints and verified architectural deployments across US e-commerce, B2B SaaS, and international multi-location practices.
                </p>
              </div>

              {/* Category Filters in Underlined 'Bebas Neue' Typography */}
              <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-8 gap-y-2 pt-2">
                {["ALL", "DIGITAL PR", "NEXT.JS WEB", "TECHNICAL SEO"].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setWorkFilter(cat === "DIGITAL PR" ? "GUEST POSTING" : cat)}
                    className={`font-bebas text-sm sm:text-lg tracking-[0.14em] sm:tracking-[0.18em] transition-all cursor-pointer pb-1 ${
                      (workFilter === cat || (cat === "DIGITAL PR" && workFilter === "GUEST POSTING"))
                        ? "text-[#172554] border-b-2 border-[#172554] font-bold"
                        : "text-[#64748b] hover:text-[#172554] border-b-2 border-transparent"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Bento-Style Masonry Grid with 24px Gaps */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {filteredWork.map((item) => (
                <div
                  key={item.id}
                  className={`${item.span} ${item.height} relative rounded-2xl border border-[#bfdbfe]/80 overflow-hidden shadow-lg group flex flex-col justify-between p-5 sm:p-7 lg:p-8 bg-[#172554] text-white`}
                >
                  {/* Clean Background Image with Blueprint Overlay */}
                  <img
                    src={item.image}
                    alt={item.alt || item.title}
                    className="absolute inset-0 w-full h-full object-cover filter contrast-110 group-hover:scale-105 transition-transform duration-700 pointer-events-none opacity-40"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#172554] via-[#172554]/75 to-[#172554]/30 pointer-events-none" />

                  {/* Top: Category Tag + Metric */}
                  <div className="relative z-10 flex items-start justify-between gap-2 sm:gap-3 flex-wrap">
                    <span className="font-bebas text-[11px] sm:text-xs tracking-[0.14em] uppercase bg-[#5b9bd5] text-white font-bold px-3 py-1 rounded-full shadow-xs">
                      {item.category}
                    </span>
                    <span className="font-bebas text-xs sm:text-sm tracking-[0.1em] sm:tracking-[0.12em] bg-white/20 text-white border border-white/30 px-3 py-1 rounded-full backdrop-blur-md">
                      {item.metric}
                    </span>
                  </div>

                  {/* Bottom: Title, Description, and Link */}
                  <div className="relative z-10">
                    <h3 className="font-bebas text-xl sm:text-2xl lg:text-3xl tracking-[0.08em] sm:tracking-[0.12em] text-white uppercase leading-tight mb-2 group-hover:text-blue-200 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-blue-100 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4 line-clamp-2">
                      {item.desc}
                    </p>
                    <Link
                      href={`/projects/${item.id}`}
                      className="font-bebas text-xs sm:text-sm tracking-[0.14em] sm:tracking-[0.18em] text-[#60a5fa] hover:text-white inline-flex items-center gap-1.5 transition-colors font-bold"
                    >
                      <span>VIEW CASE BREAKDOWN</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Archive Link */}
            <div className="mt-8 sm:mt-12 text-center">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 sm:gap-3 px-8 sm:px-10 py-3.5 sm:py-4 rounded-full bg-[#172554] hover:bg-[#1e3a8a] text-white font-bebas text-sm sm:text-base tracking-[0.14em] sm:tracking-[0.18em] transition-all cursor-pointer shadow-md w-full sm:w-auto text-center font-bold"
              >
                <span>EXPLORE ALL 6 EXPANDED CASE STUDIES</span>
                <span>→</span>
              </Link>
            </div>

          </div>
        </section>

        {/* =========================================================================
            6. STATISTICS BAR (Vibrant Sky Blue Gradient Bar)
           ========================================================================= */}
        <section className="bg-gradient-to-r from-[#70a9ec] via-[#5b9bd5] to-[#4a8ed2] text-white py-12 sm:py-16 px-4 sm:px-8 lg:px-12 border-y border-blue-200/50 shadow-inner overflow-hidden">
          <div className="max-w-[1320px] mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              
              {/* Stat 01 */}
              <div className="p-4 sm:p-6 lg:p-8 border-r border-b lg:border-b-0 border-white/20 flex flex-col items-center sm:items-start text-center sm:text-left">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/20 border border-white/30 flex items-center justify-center text-lg sm:text-xl text-white mb-3 sm:mb-4 shadow-xs">
                  📰
                </div>
                <span className="font-bebas text-3xl sm:text-4xl lg:text-[48px] tracking-[0.04em] text-white leading-none block mb-1">
                  1,000+
                </span>
                <span className="font-bebas text-[10px] sm:text-xs tracking-[0.14em] sm:tracking-[0.2em] text-white/90 uppercase font-medium">
                  VETTED EDITORIAL MEDIA PARTNERS
                </span>
              </div>

              {/* Stat 02 */}
              <div className="p-4 sm:p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-white/20 flex flex-col items-center sm:items-start text-center sm:text-left">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/20 border border-white/30 flex items-center justify-center text-lg sm:text-xl text-white mb-3 sm:mb-4 shadow-xs">
                  📈
                </div>
                <span className="font-bebas text-3xl sm:text-4xl lg:text-[48px] tracking-[0.04em] text-white leading-none block mb-1">
                  +340%
                </span>
                <span className="font-bebas text-[10px] sm:text-xs tracking-[0.14em] sm:tracking-[0.2em] text-white/90 uppercase font-medium">
                  AVG CLIENT ORGANIC TRAFFIC LIFT
                </span>
              </div>

              {/* Stat 03 */}
              <div className="p-4 sm:p-6 lg:p-8 border-r lg:border-r border-white/20 flex flex-col items-center sm:items-start text-center sm:text-left">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/20 border border-white/30 flex items-center justify-center text-lg sm:text-xl text-white mb-3 sm:mb-4 shadow-xs">
                  ⚡
                </div>
                <span className="font-bebas text-3xl sm:text-4xl lg:text-[48px] tracking-[0.04em] text-white leading-none block mb-1">
                  &lt; 0.8S
                </span>
                <span className="font-bebas text-[10px] sm:text-xs tracking-[0.14em] sm:tracking-[0.2em] text-white/90 uppercase font-medium">
                  NEXT.JS TIME TO FIRST BYTE (TTFB)
                </span>
              </div>

              {/* Stat 04 */}
              <div className="p-4 sm:p-6 lg:p-8 flex flex-col items-center sm:items-start text-center sm:text-left">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/20 border border-white/30 flex items-center justify-center text-lg sm:text-xl text-white mb-3 sm:mb-4 shadow-xs">
                  🎯
                </div>
                <span className="font-bebas text-3xl sm:text-4xl lg:text-[48px] tracking-[0.04em] text-white leading-none block mb-1">
                  98+
                </span>
                <span className="font-bebas text-[10px] sm:text-xs tracking-[0.14em] sm:tracking-[0.2em] text-white/90 uppercase font-medium">
                  LIGHTHOUSE PERFORMANCE SCORE
                </span>
              </div>

            </div>
          </div>
        </section>

        {/* =========================================================================
            7. EXECUTIVE ADVISORY & DIRECT ACCOUNTABILITY
           ========================================================================= */}
        <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#f0f7ff] relative overflow-hidden">
          <div className="max-w-[1320px] mx-auto relative rounded-3xl border border-[#bfdbfe] bg-white overflow-hidden p-6 sm:p-10 lg:p-16 text-left shadow-xl">
            
            {/* Ambient Radial Blue Glow */}
            <div
              className="absolute top-0 right-0 w-[450px] h-[450px] rounded-full pointer-events-none z-0 blur-[100px] opacity-25"
              style={{ background: "radial-gradient(circle, #5b9bd5 0%, #3b82f6 60%, transparent 80%)" }}
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-2xl">
              <span className="font-bebas text-xs sm:text-sm tracking-[0.2em] text-[#3b82f6] uppercase block mb-3 font-semibold">
                Executive Advisory &amp; Direct Accountability
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bebas tracking-[0.04em] text-[#172554] uppercase leading-[0.92] mb-5 sm:mb-6">
                TIRED OF AGENCY FLUFF? WE DELIVER <span className="text-[#3b82f6]">REAL COMMERCIAL REVENUE</span>.
              </h2>
              <p className="text-[#475569] text-xs sm:text-base leading-relaxed mb-6 sm:mb-8 font-normal">
                No junior account managers, no vanity impressions, and no algorithmic guesswork. You collaborate directly with senior technical strategists who inspect your search codebase, negotiate high-tier editorial placements, and sprint weekly toward measurable revenue goals.
              </p>
              
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#172554] hover:bg-[#1e3a8a] text-white font-bebas text-sm sm:text-base tracking-[0.14em] uppercase shadow-md transition-all cursor-pointer text-center font-bold"
                >
                  <span>SCHEDULE STRATEGY CONSULTATION</span>
                  <span>→</span>
                </Link>
                <Link
                  href="/about-us"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-blue-200 hover:border-blue-300 text-[#172554] font-bebas text-sm sm:text-base tracking-[0.14em] uppercase transition-all cursor-pointer text-center bg-[#f0f7ff]"
                >
                  <span>ABOUT OUR FOUNDERS</span>
                </Link>
              </div>
            </div>

          </div>
        </section>

        {/* =========================================================================
            7.5 FOUNDER & LEADERSHIP SHOWCASE (E-E-A-T Signal for Google & Clients)
           ========================================================================= */}
        <section id="leadership" className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-white border-y border-blue-100 relative overflow-hidden">
          <div className="max-w-[1320px] mx-auto text-left">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-6">
              <div>
                <span className="font-bebas text-xs sm:text-sm tracking-[0.2em] text-[#3b82f6] uppercase block mb-2 font-semibold">
                  Agency Leadership &amp; Founder
                </span>
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bebas tracking-[0.04em] text-[#172554] uppercase leading-none">
                  Meet The Strategist Behind <span className="text-[#3b82f6]">Balaji Prime Media</span>
                </h2>
              </div>
              <Link
                href="/about-us"
                className="font-bebas text-xs sm:text-sm tracking-[0.16em] text-[#172554] hover:text-[#2563eb] transition-colors border-b border-[#172554]/30 pb-1 self-start md:self-auto font-bold"
              >
                Learn More About Our Team →
              </Link>
            </div>

            <div className="rounded-3xl border border-[#bfdbfe] bg-[#edf5fd] p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-center gap-8 lg:gap-12 shadow-lg">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border-3 border-[#5b9bd5] p-1.5 shrink-0 bg-white overflow-hidden shadow-md">
                <img
                  src="/images/leadership/real-avatar-rahul.png"
                  alt="Rahul Sharma - Founder & Lead SEO Strategist at Balaji Prime Media"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

              <div className="flex-1 text-center lg:text-left">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                  <div>
                    <h3 className="font-bebas text-2xl sm:text-4xl text-[#172554] tracking-[0.08em] uppercase">
                      Rahul Sharma
                    </h3>
                    <span className="font-bebas text-xs sm:text-sm tracking-[0.18em] text-[#3b82f6] uppercase block font-semibold">
                      Founder &amp; Lead SEO Strategist • Jaipur, India
                    </span>
                  </div>
                  <a
                    href="https://www.linkedin.com/company/balajiprimemedia"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full bg-[#172554] hover:bg-[#1e3a8a] text-white font-bebas text-xs tracking-[0.14em] uppercase transition-all shrink-0 self-center sm:self-auto font-bold shadow-xs"
                  >
                    <span>Connect on LinkedIn</span>
                    <span>↗</span>
                  </a>
                </div>

                <p className="text-[#475569] text-xs sm:text-sm leading-relaxed mb-4 max-w-3xl font-normal font-satoshi">
                  With over 7 years of specialized expertise in technical search optimization, authoritative digital PR outreach, and high-performance headless Next.js web systems, Rahul founded Balaji Prime Media in Jaipur to provide global enterprise clients with measurable, white-hat organic search acquisition.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-[#bfdbfe]/60 text-left">
                  <div>
                    <span className="text-[10px] font-mono text-[#64748b] uppercase block font-semibold">Expertise</span>
                    <span className="text-xs font-semibold text-[#172554]">Technical &amp; Local SEO</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#64748b] uppercase block font-semibold">Outreach Standard</span>
                    <span className="text-xs font-semibold text-[#172554]">100% White-Hat Manual</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#64748b] uppercase block font-semibold">Stack Engineering</span>
                    <span className="text-xs font-semibold text-[#172554]">Next.js &amp; Edge Compute</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#64748b] uppercase block font-semibold">Geographic Reach</span>
                    <span className="text-xs font-semibold text-[#172554]">US, UK, GCC &amp; India</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* =========================================================================
            8. INTERACTIVE 20-POINT SEO & GROWTH AUDIT MODULE
           ========================================================================= */}
        <section id="audit-tool" className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#f0f7ff] border-b border-blue-100 relative overflow-hidden">
          <div className="max-w-4xl mx-auto text-center relative z-10">
            
            <span className="font-bebas text-xs sm:text-sm tracking-[0.2em] text-[#3b82f6] uppercase block mb-2 font-semibold">
              Expert Manual Growth Audit
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bebas tracking-[0.04em] text-[#172554] uppercase leading-none mb-3 sm:mb-4">
              Request Your 20-Point SEO &amp; <span className="text-[#3b82f6]">Growth Review</span>
            </h2>
            <p className="text-[#475569] text-xs sm:text-sm max-w-xl mx-auto leading-relaxed mb-3 sm:mb-4">
              Enter your website URL. Our senior growth strategists will inspect your crawl budget, Core Web Vitals, competitor backlink profiles, and high-intent keyword gaps — delivered within 24 hours.
            </p>
            <p className="text-xs text-[#64748b] mb-8 sm:mb-10">
              Need immediate automated metrics? <Link href="/audit" className="text-[#2563eb] hover:underline font-semibold">Run our 30-Second Instant SEO Audit Tool →</Link>
            </p>

            {auditSuccess ? (
              <div className="bg-white border-2 border-[#3b82f6] p-5 sm:p-6 rounded-2xl text-[#172554] font-bebas text-base sm:text-lg tracking-[0.1em] sm:tracking-[0.12em] animate-fadeIn shadow-md">
                ✓ AUDIT REQUEST RECEIVED. CHECK YOUR INBOX WITHIN 24 HOURS FOR YOUR TAILORED REPORT.
              </div>
            ) : (
              <form onSubmit={handleAuditSubmit} className="space-y-4 text-left max-w-2xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="cursor-pointer group">
                    <label className="font-bebas text-xs tracking-[0.18em] text-[#334155] block mb-1.5 uppercase cursor-pointer group-hover:text-[#2563eb] transition-colors">
                      WEBSITE URL
                    </label>
                    <input
                      type="url"
                      placeholder="https://yourbrand.com"
                      required
                      value={auditUrl}
                      onChange={(e) => setAuditUrl(e.target.value)}
                      className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-white border border-[#bfdbfe] text-[#0f172a] placeholder-[#94a3b8] text-xs sm:text-sm focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#bfdbfe] transition-colors cursor-pointer font-medium"
                    />
                  </div>
                  <div className="cursor-pointer group">
                    <label className="font-bebas text-xs tracking-[0.18em] text-[#334155] block mb-1.5 uppercase cursor-pointer group-hover:text-[#2563eb] transition-colors">
                      WORK EMAIL ADDRESS
                    </label>
                    <input
                      type="email"
                      placeholder="executive@company.com"
                      required
                      value={auditEmail}
                      onChange={(e) => setAuditEmail(e.target.value)}
                      className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-white border border-[#bfdbfe] text-[#0f172a] placeholder-[#94a3b8] text-xs sm:text-sm focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#bfdbfe] transition-colors cursor-pointer font-medium"
                    />
                  </div>
                </div>

                <div className="cursor-pointer group">
                  <label className="font-bebas text-xs tracking-[0.18em] text-[#334155] block mb-1.5 uppercase cursor-pointer group-hover:text-[#2563eb] transition-colors">
                    PRIMARY GROWTH OBJECTIVE
                  </label>
                  <select
                    value={auditGoal}
                    onChange={(e) => setAuditGoal(e.target.value)}
                    className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-white border border-[#bfdbfe] text-[#0f172a] text-xs sm:text-sm focus:outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#bfdbfe] transition-colors cursor-pointer font-medium"
                  >
                    <option className="bg-white text-[#0f172a]" value="traffic">Double Organic Google Traffic &amp; Rankings</option>
                    <option className="bg-white text-[#0f172a]" value="leads">Increase B2B Inbound Consultation Bookings</option>
                    <option className="bg-white text-[#0f172a]" value="editorial-pr">Earn High-Authority Editorial PR &amp; Media Citations</option>
                    <option className="bg-white text-[#0f172a]" value="redesign">Rebuild Website on Next.js for Sub-0.8s Speed</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-full bg-[#172554] hover:bg-[#1e3a8a] text-white font-bebas text-base sm:text-lg tracking-[0.16em] uppercase transition-all shadow-md cursor-pointer mt-2 text-center leading-tight font-bold"
                >
                  GENERATE FREE 20-POINT AUDIT REPORT →
                </button>
              </form>
            )}

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-6 sm:mt-8 text-[11px] sm:text-xs font-bebas tracking-[0.14em] sm:tracking-[0.18em] text-[#64748b]">
              <span>✓ 100% FREE STRATEGY AUDIT</span>
              <span>✓ ZERO SALES PRESSURE</span>
              <span>✓ NDA PROTECTED DATA</span>
            </div>

          </div>
        </section>

        {/* =========================================================================
            9. FREQUENTLY ASKED QUESTIONS
           ========================================================================= */}
        <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-white overflow-hidden">
          <div className="max-w-4xl mx-auto text-left">
            
            <div className="mb-10 sm:mb-14">
              <span className="font-bebas text-xs sm:text-sm tracking-[0.2em] text-[#3b82f6] uppercase block mb-2 font-semibold">
                CLARITY &amp; TRANSPARENCY
              </span>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bebas tracking-[0.04em] text-[#172554] uppercase leading-none">
                FREQUENTLY ASKED <span className="text-[#3b82f6]">QUESTIONS</span>
              </h2>
            </div>

            <div className="space-y-3 sm:space-y-4">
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
                      className="w-full text-left p-4 sm:p-6 font-bebas text-base sm:text-lg lg:text-xl tracking-[0.08em] text-[#172554] flex items-center justify-between gap-3 sm:gap-4 cursor-pointer hover:text-[#2563eb] transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className="pr-2">{faq.q}</span>
                      <span className="text-lg sm:text-xl text-[#3b82f6] shrink-0 font-mono font-bold">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    {/* All FAQ answers remain in the HTML DOM for Googlebot crawlability */}
                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-4 pb-4 sm:px-6 sm:pb-6 text-xs sm:text-sm text-[#475569] leading-relaxed border-t border-blue-100 pt-3 sm:pt-4 font-normal font-satoshi">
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
            10. MODERN FOOTER
           ========================================================================= */}
        <Footer />

      </div>
    </>
  );
}
