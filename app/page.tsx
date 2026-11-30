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

      {/* Main Container - Modern Industrial Elegance */}
      <div className="min-h-screen bg-[#07030d] text-white font-satoshi selection:bg-[#5b9bd5] selection:text-white antialiased overflow-x-hidden w-full max-w-full">
        
        {/* =========================================================================
            1. MODERN INDUSTRIAL FIXED NAVBAR (Same as Guest Posting)
           ========================================================================= */}
        <Navbar activePage="home" />

        {/* =========================================================================
            2. HERO SECTION
            - Min-height: 900px
            - Background: Grayscale image with #07030d overlay
            - 240px white gridline pattern (rgba(255,255,255,.045))
            - Top-right: Large diagonal #5b9bd5 shape using clip-path: polygon(20% 0, 100% 0, 100% 100%, 48% 100%)
            - 45-degree rotated accent square (radius: 1.5rem)
            - Center: Tagline with 0.24em tracking, massive 118px display heading in Bebas Neue (leading 0.86)
            - Bottom-right: White box 'Next/Prev' navigation with internal arrows
           ========================================================================= */}
        <section className="relative min-h-[800px] sm:min-h-[920px] lg:min-h-[980px] bg-[#07030d] flex flex-col justify-center overflow-hidden pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-8 lg:px-12 border-b border-white/10">
          
          {/* Grayscale Background Image with #07030d Overlay */}
          <div className="absolute inset-0 pointer-events-none z-0">
            <img
              src="/images/projects/fashion-brand.jpg"
              alt="Balaji Prime Media client project - Luxe Fashion US headless Next.js web application"
              className="w-full h-full object-cover filter grayscale contrast-125 opacity-15"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07030d] via-[#07030d]/80 to-[#07030d]/60" />
          </div>

          {/* 240px x 240px White Gridline Pattern at 4.5% Opacity */}
          <div className="absolute inset-0 bg-grid-white-240 pointer-events-none z-0" />

          {/* Top-Right Large Diagonal #5b9bd5 Shape (clip-path: polygon(20% 0, 100% 0, 100% 100%, 48% 100%)) */}
          <div
            className="absolute top-0 right-0 w-[300px] sm:w-[580px] lg:w-[720px] h-[360px] sm:h-[620px] bg-[#5b9bd5] clip-hero-accent opacity-90 pointer-events-none z-0 shadow-2xl max-w-full"
            aria-hidden="true"
          />

          {/* Radial Contour Glow in Top Right */}
          <div
            className="absolute top-0 right-0 w-[320px] sm:w-[600px] h-[320px] sm:h-[600px] rounded-full pointer-events-none z-0 blur-[100px] sm:blur-[120px] opacity-25"
            style={{ background: "radial-gradient(circle, #5b9bd5 0%, #172554 60%, transparent 80%)" }}
            aria-hidden="true"
          />

          {/* Spec Decoration: 45-degree Rotated Square with rounded corners (radius: 1.5rem) */}
          <div
            className="absolute top-16 right-16 sm:right-32 w-28 sm:w-36 h-28 sm:h-36 rotate-45 rounded-[1.5rem] bg-[#5b9bd5]/30 border border-white/20 shadow-2xl backdrop-blur-md pointer-events-none z-0 hidden md:block"
            aria-hidden="true"
          />

          {/* Center Content Container (Max width: 1320px) */}
          <div className="relative z-10 max-w-[1320px] mx-auto w-full text-left my-auto">
            
            {/* Small Tagline with Responsive Tracking */}
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6 max-w-full">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-[#5b9bd5] rounded-[2px] shrink-0" />
              <span className="font-bebas text-[10px] xs:text-[11px] sm:text-xs md:text-sm tracking-[0.1em] sm:tracking-[0.2em] text-[#5b9bd5] uppercase bg-white/5 border border-white/10 px-2.5 sm:px-3 py-1 rounded-[4px] backdrop-blur-sm break-words max-w-full">
                SEO &amp; Web Development • Jaipur &amp; Global Operations
              </span>
            </div>

            {/* Massive Display Heading with Responsive Clamp & Tight Leading */}
            <h1 className="text-[30px] xs:text-[40px] sm:text-[60px] md:text-[80px] lg:text-[98px] xl:text-[104px] font-bebas leading-[0.92] sm:leading-[0.86] tracking-[0.02em] sm:tracking-[0.04em] uppercase text-white max-w-5xl mb-5 sm:mb-7 drop-shadow-md break-words">
              SEO Agency &amp; Web Development in Jaipur
            </h1>

            {/* Premium Body Font ('Satoshi') with 2rem Leading */}
            <p className="text-neutral-300 text-xs sm:text-base md:text-lg lg:text-xl max-w-2xl leading-[1.6rem] sm:leading-[2rem] font-normal mb-7 sm:mb-10">
              Balaji Prime Media engineers compounding organic search performance through vetted editorial PR, edge-rendered Next.js web applications, and Google Search Essentials-compliant semantic topical authority.
            </p>

            {/* Sharp 4px Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-10 sm:mb-16 w-full sm:w-auto">
              {/* Primary CTA: Sharp 4px radius, #5b9bd5 with matching shadow */}
              <a
                href="#audit-tool"
                className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-8 py-3.5 sm:py-4 rounded-[4px] bg-[#5b9bd5] hover:bg-[#428bca] text-white font-bebas text-sm sm:text-lg tracking-[0.12em] sm:tracking-[0.18em] shadow-[0_10px_25px_rgba(91, 155, 213,0.35)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer text-center"
              >
                <span>START FREE GROWTH AUDIT</span>
                <span>→</span>
              </a>

              {/* Secondary CTA: Sharp 4px radius, white/10 border */}
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-8 py-3.5 sm:py-4 rounded-[4px] bg-transparent hover:bg-white/5 border border-white/20 text-white font-bebas text-sm sm:text-lg tracking-[0.12em] sm:tracking-[0.18em] hover:border-white/40 transition-all cursor-pointer text-center"
              >
                <span>EXPLORE CASE STUDIES</span>
              </a>
            </div>

            {/* Bottom Row: Trust Points + Bottom-Right White Box 'Next/Prev' Navigation */}
            <div className="pt-6 sm:pt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-end justify-between gap-6 sm:gap-8 w-full max-w-full">
              
              {/* Trust Badges */}
              <div className="w-full md:w-auto grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6 lg:gap-10">
                <div>
                  <span className="font-bebas text-xl sm:text-3xl lg:text-4xl tracking-[0.06em] text-white block leading-none">
                    1,000+
                  </span>
                  <span className="text-[9px] sm:text-[11px] font-bebas tracking-[0.14em] sm:tracking-[0.24em] text-white/50 block mt-1 uppercase">
                    VETTED EDITORIAL MEDIA
                  </span>
                </div>
                <div>
                  <span className="font-bebas text-xl sm:text-3xl lg:text-4xl tracking-[0.06em] text-[#5b9bd5] block leading-none">
                    &lt; 0.8S
                  </span>
                  <span className="text-[9px] sm:text-[11px] font-bebas tracking-[0.14em] sm:tracking-[0.24em] text-white/50 block mt-1 uppercase">
                    SUB-SECOND NEXT.JS TTFB
                  </span>
                </div>
                <div>
                  <span className="font-bebas text-xl sm:text-3xl lg:text-4xl tracking-[0.06em] text-white block leading-none">
                    100%
                  </span>
                  <span className="text-[9px] sm:text-[11px] font-bebas tracking-[0.14em] sm:tracking-[0.24em] text-white/50 block mt-1 uppercase">
                    WHITE-HAT MANUAL OUTREACH
                  </span>
                </div>
                <div>
                  <span className="font-bebas text-xl sm:text-3xl lg:text-4xl tracking-[0.06em] text-[#5b9bd5] block leading-none">
                    24/7
                  </span>
                  <span className="text-[9px] sm:text-[11px] font-bebas tracking-[0.14em] sm:tracking-[0.24em] text-white/50 block mt-1 uppercase">
                    TECHNICAL CLIENT SUPPORT
                  </span>
                </div>
              </div>

              {/* Spec Component: Bottom-Right White Box 'Next/Prev' Navigation with Internal Arrows */}
              <div className="w-full md:w-auto bg-white text-[#07030d] p-3 sm:p-5 rounded-[4px] shadow-2xl flex flex-col xs:flex-row items-start xs:items-center justify-between sm:justify-start gap-3 sm:gap-6 border border-white/20 shrink-0">
                <div className="flex flex-col text-left">
                  <span className="font-bebas text-[9px] sm:text-[11px] tracking-[0.16em] sm:tracking-[0.24em] text-neutral-500 uppercase leading-none">
                    FEATURED CASE STUDY (0{heroSlideIdx + 1} / 0{heroSlides.length})
                  </span>
                  <span className="font-bebas text-sm sm:text-lg lg:text-xl tracking-[0.08em] sm:tracking-[0.12em] text-[#07030d] leading-tight mt-1 break-words">
                    {heroSlides[heroSlideIdx].title} • {heroSlides[heroSlideIdx].metric}
                  </span>
                  <span className="text-[9px] sm:text-[11px] text-neutral-600 font-medium leading-none mt-0.5">
                    {heroSlides[heroSlideIdx].country}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 self-end xs:self-auto">
                  <button
                    type="button"
                    onClick={() =>
                      setHeroSlideIdx((prev) => (prev > 0 ? prev - 1 : heroSlides.length - 1))
                    }
                    className="w-8 h-8 sm:w-10 sm:h-10 border border-neutral-300 hover:border-[#5b9bd5] hover:bg-[#5b9bd5] hover:text-white rounded-[4px] flex items-center justify-center transition-all cursor-pointer font-bold text-xs sm:text-base"
                    aria-label="Previous case study"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setHeroSlideIdx((prev) => (prev < heroSlides.length - 1 ? prev + 1 : 0))
                    }
                    className="w-8 h-8 sm:w-10 sm:h-10 bg-[#07030d] hover:bg-[#5b9bd5] text-white rounded-[4px] flex items-center justify-center transition-all cursor-pointer font-bold text-xs sm:text-base shadow-xs"
                    aria-label="Next case study"
                  >
                    →
                  </button>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* =========================================================================
            3. SERVICE GRID (Dark Mode Section #07030d)
            - 4-column layout separated by 1px white/10 vertical borders
            - 60px Violet icon box (#5b9bd5)
            - '01' serial number in tracking text
            - Title in 32px Bebas Neue with <br> breaks
            - Bottom arrow icon
            - Subtle radial purple glow (rgba(91, 155, 213,.10))
           ========================================================================= */}
        <section id="services" className="relative py-16 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-12 bg-[#07030d] overflow-hidden border-b border-white/10">
          
          {/* Subtle Radial Purple Glow Background */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[500px] pointer-events-none blur-[140px] opacity-20"
            style={{ background: "radial-gradient(circle, #5b9bd5 0%, #172554 50%, transparent 75%)" }}
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[1320px] mx-auto">
            
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-16 gap-6 text-left">
              <div>
                <span className="font-bebas text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.24em] text-[#5b9bd5] uppercase block mb-2">
                  Core Growth Services
                </span>
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bebas tracking-[0.04em] sm:tracking-[0.06em] text-white uppercase leading-none">
                  SEO &amp; Web Development Services
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 self-start md:self-auto">
                <Link
                  href="/seo-services-usa"
                  className="font-bebas text-xs sm:text-sm tracking-[0.12em] text-[#5b9bd5] bg-[#5b9bd5]/10 hover:bg-[#5b9bd5]/20 border border-[#5b9bd5]/30 px-3 py-1.5 rounded-[4px] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>🇺🇸 SEO Services USA</span>
                </Link>
                <Link
                  href="/web-development-uk"
                  className="font-bebas text-xs sm:text-sm tracking-[0.12em] text-[#5b9bd5] bg-[#5b9bd5]/10 hover:bg-[#5b9bd5]/20 border border-[#5b9bd5]/30 px-3 py-1.5 rounded-[4px] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>🇬🇧 Web Dev UK</span>
                </Link>
                <Link
                  href="/services"
                  className="font-bebas text-xs sm:text-sm lg:text-base tracking-[0.14em] sm:tracking-[0.18em] text-white hover:text-[#5b9bd5] inline-flex items-center gap-2 transition-colors border-b border-white/20 pb-1"
                >
                  <span>All Services Matrix →</span>
                </Link>
              </div>
            </div>

            {/* 4-Column Layout with 1px white/10 Vertical Borders */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-white/10 md:border-l">
              
              {/* Column 01 */}
              <div className="border-r border-b border-white/10 p-6 sm:p-8 lg:p-10 flex flex-col justify-between text-left group hover:bg-white/[0.02] transition-colors relative">
                <div>
                  {/* 60px Violet Icon Box */}
                  <div className="w-[50px] sm:w-[60px] h-[50px] sm:h-[60px] bg-[#5b9bd5] rounded-[4px] flex items-center justify-center text-white mb-5 sm:mb-6 shadow-lg shadow-[#5b9bd5]/30 group-hover:scale-105 transition-transform">
                    <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                  </div>
                  {/* Serial Number in Tracking Text */}
                  <span className="font-bebas text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.24em] text-white/40 block mb-2 sm:mb-3">
                    01 • Digital PR &amp; Media Outreach
                  </span>
                  {/* Title in Responsive Bebas Neue */}
                  <h3 className="font-bebas text-[24px] sm:text-[28px] lg:text-[30px] xl:text-[32px] tracking-[0.1em] sm:tracking-[0.16em] text-white leading-tight mb-3 sm:mb-4 group-hover:text-[#5b9bd5] transition-colors">
                    Editorial Digital PR &amp;<br className="hidden sm:inline" /> Authority Media Features
                  </h3>
                  <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                    Secure authentic brand features and editorial media coverage across 1,000+ curated high-trust publications. 100% white-hat editorial outreach strictly adhering to Google Search Essentials with proper link attribution.
                  </p>
                </div>
                {/* Bottom Links */}
                <div className="pt-4 border-t border-white/10 flex flex-col gap-2">
                  <Link
                    href="/guest-posting"
                    className="flex items-center justify-between text-xs font-bebas tracking-[0.18em] text-white/70 group-hover:text-[#5b9bd5] transition-colors"
                  >
                    <span>EXPLORE EDITORIAL NETWORK</span>
                    <span className="text-lg group-hover:translate-x-1.5 transition-transform">→</span>
                  </Link>
                  <Link
                    href="/services/backlink-building"
                    className="text-[11px] font-mono text-neutral-400 hover:text-white transition-colors"
                  >
                    Digital PR &amp; White-Hat Outreach →
                  </Link>
                </div>
              </div>

              {/* Column 02 */}
              <div className="border-r border-b border-white/10 p-6 sm:p-8 lg:p-10 flex flex-col justify-between text-left group hover:bg-white/[0.02] transition-colors relative">
                <div>
                  <div className="w-[50px] sm:w-[60px] h-[50px] sm:h-[60px] bg-[#5b9bd5] rounded-[4px] flex items-center justify-center text-white mb-5 sm:mb-6 shadow-lg shadow-[#5b9bd5]/30 group-hover:scale-105 transition-transform">
                    <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <span className="font-bebas text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.24em] text-white/40 block mb-2 sm:mb-3">
                    02 • Technical Search Optimization
                  </span>
                  <h3 className="font-bebas text-[24px] sm:text-[28px] lg:text-[30px] xl:text-[32px] tracking-[0.1em] sm:tracking-[0.16em] text-white leading-tight mb-3 sm:mb-4 group-hover:text-[#5b9bd5] transition-colors">
                    Enterprise Technical SEO &amp;<br className="hidden sm:inline" /> Semantic Clustering
                  </h3>
                  <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                    Target high-intent commercial keywords. We eliminate crawl budget waste, architect JSON-LD schemas, and safeguard Google core update visibility.
                  </p>
                </div>
                <div className="pt-4 border-t border-white/10 flex flex-col gap-2">
                  <Link
                    href="/services/seo-optimization"
                    className="flex items-center justify-between text-xs font-bebas tracking-[0.18em] text-white/70 group-hover:text-[#5b9bd5] transition-colors"
                  >
                    <span>TECHNICAL SEO AUDIT</span>
                    <span className="text-lg group-hover:translate-x-1.5 transition-transform">→</span>
                  </Link>
                  <Link
                    href="/blog/google-maps-local-seo"
                    className="text-[11px] font-mono text-neutral-400 hover:text-white transition-colors"
                  >
                    Local SEO &amp; Maps Guide →
                  </Link>
                </div>
              </div>

              {/* Column 03 */}
              <div className="border-r border-b border-white/10 p-6 sm:p-8 lg:p-10 flex flex-col justify-between text-left group hover:bg-white/[0.02] transition-colors relative">
                <div>
                  <div className="w-[50px] sm:w-[60px] h-[50px] sm:h-[60px] bg-[#5b9bd5] rounded-[4px] flex items-center justify-center text-white mb-5 sm:mb-6 shadow-lg shadow-[#5b9bd5]/30 group-hover:scale-105 transition-transform">
                    <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </div>
                  <span className="font-bebas text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.24em] text-white/40 block mb-2 sm:mb-3">
                    03 • Next.js Web Development
                  </span>
                  <h3 className="font-bebas text-[24px] sm:text-[28px] lg:text-[30px] xl:text-[32px] tracking-[0.1em] sm:tracking-[0.16em] text-white leading-tight mb-3 sm:mb-4 group-hover:text-[#5b9bd5] transition-colors">
                    Headless Next.js Web<br className="hidden sm:inline" /> Engineering &amp; Speed
                  </h3>
                  <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                    Sub-0.8s load times and 98+ PageSpeed scores on Next.js App Router. Custom digital platforms engineered for conversion across US, UK &amp; European markets.
                  </p>
                </div>
                <div className="pt-4 border-t border-white/10 flex flex-col gap-2">
                  <Link
                    href="/services/website-development"
                    className="flex items-center justify-between text-xs font-bebas tracking-[0.18em] text-white/70 group-hover:text-[#5b9bd5] transition-colors"
                  >
                    <span>ENGINEERING SPECS</span>
                    <span className="text-lg group-hover:translate-x-1.5 transition-transform">→</span>
                  </Link>
                  <Link
                    href="/services/website-maintenance"
                    className="text-[11px] font-mono text-neutral-400 hover:text-white transition-colors"
                  >
                    Website Maintenance &amp; SLAs →
                  </Link>
                </div>
              </div>

              {/* Column 04 */}
              <div className="border-r border-b border-white/10 p-6 sm:p-8 lg:p-10 flex flex-col justify-between text-left group hover:bg-white/[0.02] transition-colors relative">
                <div>
                  <div className="w-[50px] sm:w-[60px] h-[50px] sm:h-[60px] bg-[#5b9bd5] rounded-[4px] flex items-center justify-center text-white mb-5 sm:mb-6 shadow-lg shadow-[#5b9bd5]/30 group-hover:scale-105 transition-transform">
                    <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <span className="font-bebas text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.24em] text-white/40 block mb-2 sm:mb-3">
                    04 • Conversion Optimization
                  </span>
                  <h3 className="font-bebas text-[24px] sm:text-[28px] lg:text-[30px] xl:text-[32px] tracking-[0.1em] sm:tracking-[0.16em] text-white leading-tight mb-3 sm:mb-4 group-hover:text-[#5b9bd5] transition-colors">
                    Conversion Rate Funnels &amp;<br className="hidden sm:inline" /> Email Retention
                  </h3>
                  <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                    Transform incoming organic visitors into qualified enterprise pipeline. A/B split checkout flows, behavioral heatmaps, and automated email lifecycle sequences.
                  </p>
                </div>
                <div className="pt-4 border-t border-white/10 flex flex-col gap-2">
                  <Link
                    href="/contact-us"
                    className="flex items-center justify-between text-xs font-bebas tracking-[0.18em] text-white/70 group-hover:text-[#5b9bd5] transition-colors"
                  >
                    <span>SCHEDULE SPRINT</span>
                    <span className="text-lg group-hover:translate-x-1.5 transition-transform">→</span>
                  </Link>
                  <Link
                    href="/services/email-marketing"
                    className="text-[11px] font-mono text-neutral-400 hover:text-white transition-colors"
                  >
                    Email Marketing &amp; Retention →
                  </Link>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* =========================================================================
            4. VERIFIED SERVICE LEVEL STANDARDS & OPERATIONAL BENCHMARKS
            Replaces arbitrary 98%/99%/94%/97% progress bars with transparent verified SLAs
           ========================================================================= */}
        <section className="py-14 sm:py-20 px-4 sm:px-8 lg:px-12 bg-[#0c0617] border-b border-white/10 overflow-hidden">
          <div className="max-w-[1320px] mx-auto text-left">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center mb-8 sm:mb-12">
              <div className="lg:col-span-5">
                <span className="font-bebas text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.24em] text-[#5b9bd5] uppercase block mb-2">
                  Service Standards &amp; SLAs
                </span>
                <h3 className="text-2xl sm:text-4xl lg:text-5xl font-bebas tracking-[0.04em] sm:tracking-[0.06em] text-white uppercase leading-none">
                  Verified Execution Standards
                </h3>
              </div>
              <div className="lg:col-span-7">
                <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed font-normal">
                  Every sprint at Balaji Prime Media operates under strict, transparent technical benchmarks. We guarantee real Core Web Vitals thresholds, 100% manual white-hat outreach with proper link attributes, and zero link schemes.
                </p>
              </div>
            </div>

            {/* 4 Transparent Quality Standards Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              
              {/* Card 01 */}
              <div className="p-5 sm:p-6 rounded-[4px] bg-white/[0.02] border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-[#5b9bd5]">BENCHMARK 01</span>
                    <span className="bg-[#5b9bd5]/20 text-[#60a5fa] text-[10px] font-mono px-2 py-0.5 rounded">White-Hat</span>
                  </div>
                  <h4 className="font-bebas text-lg sm:text-xl text-white tracking-[0.08em] uppercase mb-2">
                    Editorial Digital PR Outreach
                  </h4>
                  <p className="text-neutral-400 text-xs leading-relaxed">
                    100% manual outreach to verified journalists and publications. Zero PBNs, zero link farms, and strict Google Search Essentials compliance with proper rel=&quot;sponsored&quot; disclosures where required.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-[11px] font-mono text-neutral-400">
                  Target: 1,000+ Curated Publications
                </div>
              </div>

              {/* Card 02 */}
              <div className="p-5 sm:p-6 rounded-[4px] bg-white/[0.02] border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-[#5b9bd5]">BENCHMARK 02</span>
                    <span className="bg-[#5b9bd5]/20 text-[#60a5fa] text-[10px] font-mono px-2 py-0.5 rounded">PageSpeed</span>
                  </div>
                  <h4 className="font-bebas text-lg sm:text-xl text-white tracking-[0.08em] uppercase mb-2">
                    Next.js Core Web Vitals SLA
                  </h4>
                  <p className="text-neutral-400 text-xs leading-relaxed">
                    Sub-0.8s Time to First Byte (TTFB), LCP under 1.2s, INP under 50ms, and CLS score of 0.00. Built on Next.js App Router for optimal mobile experience.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-[11px] font-mono text-neutral-400">
                  Target: Passing All 3 Core Web Vitals
                </div>
              </div>

              {/* Card 03 */}
              <div className="p-5 sm:p-6 rounded-[4px] bg-white/[0.02] border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-[#5b9bd5]">BENCHMARK 03</span>
                    <span className="bg-[#5b9bd5]/20 text-[#60a5fa] text-[10px] font-mono px-2 py-0.5 rounded">Rankings</span>
                  </div>
                  <h4 className="font-bebas text-lg sm:text-xl text-white tracking-[0.08em] uppercase mb-2">
                    High-Intent Keyword Targeting
                  </h4>
                  <p className="text-neutral-400 text-xs leading-relaxed">
                    Systematic semantic topic clusters targeting commercial, high-conversion search queries. Full JSON-LD structured schema deployment and zero crawl budget waste.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-[11px] font-mono text-neutral-400">
                  Target: Bottom-Funnel Buyer Terms
                </div>
              </div>

              {/* Card 04 */}
              <div className="p-5 sm:p-6 rounded-[4px] bg-white/[0.02] border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-[#5b9bd5]">BENCHMARK 04</span>
                    <span className="bg-[#5b9bd5]/20 text-[#60a5fa] text-[10px] font-mono px-2 py-0.5 rounded">Transparency</span>
                  </div>
                  <h4 className="font-bebas text-lg sm:text-xl text-white tracking-[0.08em] uppercase mb-2">
                    Live Client Reporting &amp; SLAs
                  </h4>
                  <p className="text-neutral-400 text-xs leading-relaxed">
                    24/7 access to live Google Looker Studio performance dashboards, weekly search visibility digests, verified indexation tracking, and direct senior strategist communication.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-[11px] font-mono text-neutral-400">
                  Target: Weekly Reporting &amp; Live Audits
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* =========================================================================
            5. WORK SHOWCASE (Light/White Background Shift, Bento-Style Masonry Grid)
            - Bento-style masonry grid: 4 columns, variable row spans (center image 2x2)
            - 24px gaps between images
            - All images strictly 100% grayscale (filter: grayscale(1))
            - 1px borders (#EEEEEE) and large soft shadows (shadow-xl shadow-neutral-100)
            - Category filters (ALL, GUEST POSTING, WEB SYSTEMS, TECHNICAL SEO) in underlined 'Bebas Neue'
           ========================================================================= */}
        <section id="work" className="py-16 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-12 bg-white text-[#07030d] border-b border-neutral-200 overflow-hidden">
          <div className="max-w-[1320px] mx-auto text-left">
            
            {/* Header Block with Underlined Category Filters */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 sm:mb-16 gap-6">
              <div>
                <span className="font-bebas text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.24em] text-[#5b9bd5] uppercase block mb-2">
                  CLIENT ARCHITECTURES &amp; DELIVERABLES
                </span>
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bebas tracking-[0.04em] sm:tracking-[0.06em] text-[#07030d] uppercase leading-none">
                  SELECTED WORK SHOWCASE
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 mt-2 max-w-xl font-satoshi font-normal">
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
                        ? "text-[#5b9bd5] border-b-2 border-[#5b9bd5]"
                        : "text-neutral-500 hover:text-[#07030d] border-b-2 border-transparent"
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
                  className={`${item.span} ${item.height} relative rounded-[4px] border border-[#EEEEEE] overflow-hidden shadow-xl shadow-neutral-100 group flex flex-col justify-between p-5 sm:p-7 lg:p-8 bg-[#07030d] text-white`}
                >
                  {/* 100% Grayscale Image with Dark Ink Vignette */}
                  <img
                    src={item.image}
                    alt={item.alt || item.title}
                    className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07030d] via-[#07030d]/60 to-[#07030d]/30 pointer-events-none" />

                  {/* Top: Category Tag + Metric */}
                  <div className="relative z-10 flex items-start justify-between gap-2 sm:gap-3 flex-wrap">
                    <span className="font-bebas text-[11px] sm:text-xs tracking-[0.18em] sm:tracking-[0.24em] bg-white/10 text-white border border-white/20 px-2.5 sm:px-3 py-1 rounded-[2px] backdrop-blur-md">
                      {item.category}
                    </span>
                    <span className="font-bebas text-xs sm:text-base tracking-[0.1em] sm:tracking-[0.12em] bg-[#5b9bd5] text-white px-2.5 sm:px-3 py-1 rounded-[2px] shadow-xs">
                      {item.metric}
                    </span>
                  </div>

                  {/* Bottom: Title, Description, and Link */}
                  <div className="relative z-10">
                    <h3 className="font-bebas text-xl sm:text-2xl lg:text-3xl tracking-[0.08em] sm:tracking-[0.12em] text-white uppercase leading-tight mb-2">
                      {item.title}
                    </h3>
                    <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4 line-clamp-2">
                      {item.desc}
                    </p>
                    <Link
                      href={`/projects/${item.id}`}
                      className="font-bebas text-xs sm:text-sm tracking-[0.14em] sm:tracking-[0.18em] text-[#5b9bd5] hover:text-white inline-flex items-center gap-1.5 transition-colors"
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
                className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-[4px] bg-[#07030d] hover:bg-[#5b9bd5] text-white font-bebas text-sm sm:text-base tracking-[0.14em] sm:tracking-[0.18em] transition-all cursor-pointer shadow-lg w-full sm:w-auto text-center"
              >
                <span>EXPLORE ALL 6 EXPANDED CASE STUDIES</span>
                <span>→</span>
              </Link>
            </div>

          </div>
        </section>

        {/* =========================================================================
            6. STATISTICS BAR
            - High-contrast #5b9bd5 background
            - 2 columns on mobile/tablet, 4 columns on desktop
            - Circular badge with icon
            - Responsive numeric value in Bebas Neue
            - Small sub-text descriptor with tracking
           ========================================================================= */}
        <section className="bg-[#5b9bd5] text-white py-12 sm:py-16 px-4 sm:px-8 lg:px-12 border-y border-white/20 overflow-hidden">
          <div className="max-w-[1320px] mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              
              {/* Stat 01 */}
              <div className="p-4 sm:p-6 lg:p-8 border-r border-b lg:border-b-0 border-white/10 flex flex-col items-center sm:items-start text-center sm:text-left">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/15 flex items-center justify-center text-lg sm:text-xl text-white mb-3 sm:mb-4 shadow-xs">
                  📰
                </div>
                <span className="font-bebas text-3xl sm:text-4xl lg:text-[48px] tracking-[0.04em] sm:tracking-[0.06em] text-white leading-none block mb-1">
                  1,000+
                </span>
                <span className="font-bebas text-[10px] sm:text-xs tracking-[0.14em] sm:tracking-[0.24em] text-white/80 uppercase">
                  VETTED EDITORIAL MEDIA PARTNERS
                </span>
              </div>

              {/* Stat 02 */}
              <div className="p-4 sm:p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col items-center sm:items-start text-center sm:text-left">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/15 flex items-center justify-center text-lg sm:text-xl text-white mb-3 sm:mb-4 shadow-xs">
                  📈
                </div>
                <span className="font-bebas text-3xl sm:text-4xl lg:text-[48px] tracking-[0.04em] sm:tracking-[0.06em] text-white leading-none block mb-1">
                  +340%
                </span>
                <span className="font-bebas text-[10px] sm:text-xs tracking-[0.14em] sm:tracking-[0.24em] text-white/80 uppercase">
                  AVG CLIENT ORGANIC TRAFFIC LIFT (6-MO SPRINT)
                </span>
              </div>

              {/* Stat 03 */}
              <div className="p-4 sm:p-6 lg:p-8 border-r lg:border-r border-white/10 flex flex-col items-center sm:items-start text-center sm:text-left">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/15 flex items-center justify-center text-lg sm:text-xl text-white mb-3 sm:mb-4 shadow-xs">
                  ⚡
                </div>
                <span className="font-bebas text-3xl sm:text-4xl lg:text-[48px] tracking-[0.04em] sm:tracking-[0.06em] text-white leading-none block mb-1">
                  &lt; 0.8S
                </span>
                <span className="font-bebas text-[10px] sm:text-xs tracking-[0.14em] sm:tracking-[0.24em] text-white/80 uppercase">
                  NEXT.JS TIME TO FIRST BYTE (TTFB)
                </span>
              </div>

              {/* Stat 04 */}
              <div className="p-4 sm:p-6 lg:p-8 flex flex-col items-center sm:items-start text-center sm:text-left">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/15 flex items-center justify-center text-lg sm:text-xl text-white mb-3 sm:mb-4 shadow-xs">
                  🎯
                </div>
                <span className="font-bebas text-3xl sm:text-4xl lg:text-[48px] tracking-[0.04em] sm:tracking-[0.06em] text-white leading-none block mb-1">
                  98+
                </span>
                <span className="font-bebas text-[10px] sm:text-xs tracking-[0.14em] sm:tracking-[0.24em] text-white/80 uppercase">
                  LIGHTHOUSE PERFORMANCE SCORE (PASSING CWV)
                </span>
              </div>

            </div>
          </div>
        </section>

        {/* =========================================================================
            7. EXECUTIVE ADVISORY & DIRECT ACCOUNTABILITY
           ========================================================================= */}
        <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#07030d] relative overflow-hidden">
          <div className="max-w-[1320px] mx-auto relative rounded-[4px] border border-white/10 bg-[#0c0617] overflow-hidden p-6 sm:p-10 lg:p-16 text-left">
            
            {/* 33% Width Right-Side Overlay in #172554 with clip-path: polygon(36% 0, 100% 0, 100% 100%, 0 100%) */}
            <div
              className="absolute top-0 right-0 w-full sm:w-[50%] lg:w-[38%] h-full bg-[#172554] clip-diagonal-split pointer-events-none z-0 opacity-80"
              aria-hidden="true"
            />

            {/* 45-Degree Rotated Purple Square partially peeking out from top edge */}
            <div
              className="absolute -top-10 right-12 sm:right-24 w-24 h-24 rotate-45 rounded-[1.5rem] bg-[#5b9bd5] shadow-2xl pointer-events-none z-10 border border-white/20 hidden sm:block"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-2xl">
              <span className="font-bebas text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.24em] text-[#5b9bd5] uppercase block mb-3">
                Executive Advisory &amp; Direct Accountability
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bebas tracking-[0.04em] sm:tracking-[0.06em] text-white uppercase leading-[0.92] mb-5 sm:mb-6">
                TIRED OF AGENCY FLUFF? WE DELIVER REAL COMMERCIAL REVENUE.
              </h2>
              <p className="text-neutral-300 text-xs sm:text-base leading-relaxed mb-6 sm:mb-8 font-normal">
                No junior account managers, no vanity impressions, and no algorithmic guesswork. You collaborate directly with senior technical strategists who inspect your search codebase, negotiate high-tier editorial placements, and sprint weekly toward measurable revenue goals.
              </p>
              
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-[4px] bg-[#5b9bd5] hover:bg-[#428bca] text-white font-bebas text-sm sm:text-base tracking-[0.12em] sm:tracking-[0.18em] shadow-[0_10px_25px_rgba(91, 155, 213,0.35)] transition-all cursor-pointer text-center"
                >
                  <span>SCHEDULE STRATEGY CONSULTATION</span>
                  <span>→</span>
                </Link>
                <Link
                  href="/about-us"
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-[4px] border border-white/20 hover:border-white/40 text-white font-bebas text-sm sm:text-base tracking-[0.12em] sm:tracking-[0.18em] transition-all cursor-pointer text-center"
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
        <section id="leadership" className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#0c0617] border-y border-white/10 relative overflow-hidden">
          <div className="max-w-[1320px] mx-auto text-left">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-6">
              <div>
                <span className="font-bebas text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.24em] text-[#5b9bd5] uppercase block mb-2">
                  Agency Leadership &amp; Founder
                </span>
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bebas tracking-[0.04em] sm:tracking-[0.06em] text-white uppercase leading-none">
                  Meet The Strategist Behind Balaji Prime Media
                </h2>
              </div>
              <Link
                href="/about-us"
                className="font-bebas text-xs sm:text-sm tracking-[0.16em] text-[#5b9bd5] hover:text-white transition-colors border-b border-[#5b9bd5]/40 pb-1 self-start md:self-auto"
              >
                Learn More About Our Team →
              </Link>
            </div>

            <div className="rounded-[4px] border border-white/10 bg-[#07030d] p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border-2 border-[#5b9bd5] p-1.5 shrink-0 bg-white/5 overflow-hidden shadow-2xl">
                <img
                  src="/images/leadership/real-avatar-rahul.png"
                  alt="Rahul Sharma - Founder & Lead SEO Strategist at Balaji Prime Media"
                  className="w-full h-full object-cover rounded-full filter grayscale contrast-125"
                />
              </div>

              <div className="flex-1 text-center lg:text-left">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                  <div>
                    <h3 className="font-bebas text-2xl sm:text-4xl text-white tracking-[0.08em] uppercase">
                      Rahul Sharma
                    </h3>
                    <span className="font-bebas text-xs sm:text-sm tracking-[0.18em] text-[#5b9bd5] uppercase block">
                      Founder &amp; Lead SEO Strategist • Jaipur, India
                    </span>
                  </div>
                  <a
                    href="https://www.linkedin.com/company/balajiprimemedia"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-[4px] bg-[#0077b5]/20 hover:bg-[#0077b5]/30 border border-[#0077b5]/40 text-[#38bdf8] hover:text-white font-bebas text-xs tracking-[0.14em] uppercase transition-all shrink-0 self-center sm:self-auto"
                  >
                    <span>Connect on LinkedIn</span>
                    <span>↗</span>
                  </a>
                </div>

                <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed mb-4 max-w-3xl font-normal font-satoshi">
                  With over 7 years of specialized expertise in technical search optimization, authoritative digital PR outreach, and high-performance headless Next.js web systems, Rahul founded Balaji Prime Media in Jaipur to provide global enterprise clients with measurable, white-hat organic search acquisition.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-white/10 text-left">
                  <div>
                    <span className="text-[10px] font-mono text-neutral-500 uppercase block">Expertise</span>
                    <span className="text-xs font-semibold text-white">Technical &amp; Local SEO</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-neutral-500 uppercase block">Outreach Standard</span>
                    <span className="text-xs font-semibold text-white">100% White-Hat Manual</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-neutral-500 uppercase block">Stack Engineering</span>
                    <span className="text-xs font-semibold text-white">Next.js &amp; Edge Compute</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-neutral-500 uppercase block">Geographic Reach</span>
                    <span className="text-xs font-semibold text-white">US, UK, GCC &amp; India</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* =========================================================================
            8. INTERACTIVE 20-POINT SEO & GROWTH AUDIT MODULE
            - High-converting interactive audit tool
            - #07030d ink background, 240px white gridline pattern, sharp 4px input fields
           ========================================================================= */}
        <section id="audit-tool" className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#0c0617] border-b border-white/10 relative overflow-hidden">
          <div className="max-w-4xl mx-auto text-center relative z-10">
            
            <span className="font-bebas text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.24em] text-[#5b9bd5] uppercase block mb-2">
              Expert Manual Growth Audit
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bebas tracking-[0.04em] sm:tracking-[0.06em] text-white uppercase leading-none mb-3 sm:mb-4">
              Request Your 20-Point SEO &amp; Growth Review
            </h2>
            <p className="text-neutral-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed mb-3 sm:mb-4">
              Enter your website URL. Our senior growth strategists will inspect your crawl budget, Core Web Vitals, competitor backlink profiles, and high-intent keyword gaps — delivered within 24 hours.
            </p>
            <p className="text-xs text-neutral-400 mb-8 sm:mb-10">
              Need immediate automated metrics? <Link href="/audit" className="text-[#38bdf8] hover:underline font-semibold">Run our 30-Second Instant SEO Audit Tool →</Link>
            </p>

            {auditSuccess ? (
              <div className="bg-[#5b9bd5]/20 border border-[#5b9bd5] p-5 sm:p-6 rounded-[4px] text-white font-bebas text-base sm:text-lg tracking-[0.1em] sm:tracking-[0.12em] animate-fadeIn">
                ✓ AUDIT REQUEST RECEIVED. CHECK YOUR INBOX WITHIN 24 HOURS FOR YOUR TAILORED REPORT.
              </div>
            ) : (
              <form onSubmit={handleAuditSubmit} className="space-y-4 text-left max-w-2xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bebas text-xs tracking-[0.18em] text-neutral-300 block mb-1.5 uppercase">
                      WEBSITE URL
                    </label>
                    <input
                      type="url"
                      placeholder="https://yourbrand.com"
                      required
                      value={auditUrl}
                      onChange={(e) => setAuditUrl(e.target.value)}
                      className="w-full px-4 py-3 sm:py-3.5 rounded-[4px] bg-white/5 border border-white/20 text-white placeholder-neutral-500 text-xs sm:text-sm focus:outline-none focus:border-[#5b9bd5] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="font-bebas text-xs tracking-[0.18em] text-neutral-300 block mb-1.5 uppercase">
                      WORK EMAIL ADDRESS
                    </label>
                    <input
                      type="email"
                      placeholder="executive@company.com"
                      required
                      value={auditEmail}
                      onChange={(e) => setAuditEmail(e.target.value)}
                      className="w-full px-4 py-3 sm:py-3.5 rounded-[4px] bg-white/5 border border-white/20 text-white placeholder-neutral-500 text-xs sm:text-sm focus:outline-none focus:border-[#5b9bd5] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bebas text-xs tracking-[0.18em] text-neutral-300 block mb-1.5 uppercase">
                    PRIMARY GROWTH OBJECTIVE
                  </label>
                  <select
                    value={auditGoal}
                    onChange={(e) => setAuditGoal(e.target.value)}
                    className="w-full px-4 py-3 sm:py-3.5 rounded-[4px] bg-[#07030d] border border-white/20 text-white text-xs sm:text-sm focus:outline-none focus:border-[#5b9bd5] transition-colors cursor-pointer"
                  >
                    <option value="traffic">Double Organic Google Traffic &amp; Rankings</option>
                    <option value="leads">Increase B2B Inbound Consultation Bookings</option>
                    <option value="editorial-pr">Earn High-Authority Editorial PR &amp; Media Citations</option>
                    <option value="redesign">Rebuild Website on Next.js for Sub-0.8s Speed</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 sm:py-4 px-3 sm:px-6 rounded-[4px] bg-[#5b9bd5] hover:bg-[#428bca] text-white font-bebas text-sm sm:text-base lg:text-lg tracking-[0.1em] sm:tracking-[0.18em] transition-all shadow-[0_10px_25px_rgba(91, 155, 213,0.35)] cursor-pointer mt-2 text-center leading-tight"
                >
                  GENERATE FREE 20-POINT AUDIT REPORT →
                </button>
              </form>
            )}

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-6 sm:mt-8 text-[11px] sm:text-xs font-bebas tracking-[0.14em] sm:tracking-[0.18em] text-neutral-400">
              <span>✓ 100% FREE STRATEGY AUDIT</span>
              <span>✓ ZERO SALES PRESSURE</span>
              <span>✓ NDA PROTECTED DATA</span>
            </div>

          </div>
        </section>

        {/* =========================================================================
            9. FREQUENTLY ASKED QUESTIONS (Bebas Neue Display Headings)
           ========================================================================= */}
        <section className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#07030d] overflow-hidden">
          <div className="max-w-4xl mx-auto text-left">
            
            <div className="mb-10 sm:mb-14">
              <span className="font-bebas text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.24em] text-[#38bdf8] uppercase block mb-2">
                CLARITY &amp; TRANSPARENCY
              </span>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bebas tracking-[0.04em] sm:tracking-[0.06em] text-white uppercase leading-none">
                FREQUENTLY ASKED QUESTIONS
              </h2>
            </div>

            <div className="space-y-3 sm:space-y-4">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-white/10 rounded-[4px] bg-white/[0.02] overflow-hidden transition-all hover:border-[#38bdf8]/30"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full text-left p-4 sm:p-6 font-bebas text-base sm:text-lg lg:text-xl tracking-[0.08em] sm:tracking-[0.12em] text-white flex items-center justify-between gap-3 sm:gap-4 cursor-pointer hover:text-[#38bdf8] transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className="pr-2">{faq.q}</span>
                      <span className="text-lg sm:text-xl text-[#38bdf8] shrink-0 font-mono font-bold">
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
                        <div className="px-4 pb-4 sm:px-6 sm:pb-6 text-xs sm:text-sm text-neutral-300 leading-relaxed border-t border-white/5 pt-3 sm:pt-4 font-normal font-satoshi">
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
            10. MODERN INDUSTRIAL FOOTER (Same as Guest Posting)
           ========================================================================= */}
        <Footer />

      </div>
    </>
  );
}
