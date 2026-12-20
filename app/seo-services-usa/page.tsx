import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHeaderBackdrop from "../components/PageHeaderBackdrop";
import SeoAuditWidget from "../components/SeoAuditWidget";

export const metadata: Metadata = {
  title: "B2B & E-Commerce SEO Services USA | Balaji Prime Media",
  description:
    "Top-tier SEO agency tailored for US businesses. We help American startups, SaaS companies, and e-commerce brands dominate Google organic search with proven ROI.",
  keywords: [
    "SEO services USA",
    "B2B SEO agency US",
    "E-commerce SEO USA",
    "SaaS SEO agency",
    "Balaji Prime Media USA",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://balajiprimemedia.in/seo-services-usa",
  },
  openGraph: {
    title: "B2B & E-Commerce SEO Services USA | Balaji Prime Media",
    description:
      "Top-tier SEO agency tailored for US businesses, SaaS companies, and e-commerce brands.",
    url: "https://balajiprimemedia.in/seo-services-usa",
    siteName: "Balaji Prime Media",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/bpm-og-banner.png",
        width: 1200,
        height: 630,
        alt: "B2B & E-Commerce SEO Services USA | Balaji Prime Media",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "B2B & E-Commerce SEO Services USA | Balaji Prime Media",
    description:
      "Top-tier SEO agency tailored for US businesses, SaaS companies, and e-commerce brands.",
    images: ["/images/bpm-og-banner.png"],
  },
};

export default function SeoServicesUsaPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "B2B & E-Commerce SEO Services USA",
    "serviceType": "Search Engine Optimization",
    "provider": {
      "@type": "Organization",
      "name": "Balaji Prime Media",
      "url": "https://balajiprimemedia.in",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "RR64+7JH, Sheopur Rd, opp. Pinjarapol Goushala, Sanganer, Pratap Nagar",
        "addressLocality": "Jaipur",
        "addressRegion": "Rajasthan",
        "postalCode": "302029",
        "addressCountry": "IN",
      },
    },
    "areaServed": {
      "@type": "Country",
      "name": "United States",
    },
    "description":
      "Enterprise SEO, commercial keyword clustering, technical optimization, Core Web Vitals, and authoritative digital PR for US companies.",
  };

  const usDeliverables = [
    {
      title: "Commercial Intent Keyword Clusters",
      desc: "Target high-converting American buyers searching for bottom-funnel comparison, alternative, and purchase queries.",
      icon: "🎯",
    },
    {
      title: "Tier-1 US Digital PR & Media Outreach",
      desc: "Earn high-trust brand citations, editorial features, and podcast appearances across authoritative US media outlets.",
      icon: "📰",
    },
    {
      title: "Google AI Search Overviews (SGE) Readiness",
      desc: "Structure content taxonomies to be directly cited in Google Generative AI Search Overviews and Gemini answers.",
      icon: "🤖",
    },
    {
      title: "US Multi-State & Metro Geotargeting",
      desc: "Architect programmatic local search hubs across key US metropolitan areas: New York, California, Texas, Florida, and Illinois.",
      icon: "🗺️",
    },
    {
      title: "Sub-Second US Edge Architecture",
      desc: "Deploy edge-rendered schemas and static assets across North American CDN nodes for sub-0.8s Core Web Vitals.",
      icon: "⚡",
    },
    {
      title: "Revenue & Pipeline Attribution",
      desc: "Connect organic rankings directly to HubSpot, Salesforce, or Stripe to measure exact ARR and customer lifetime value.",
      icon: "📈",
    },
  ];

  const usFaqs = [
    {
      q: "How does Balaji Prime Media coordinate across US time zones?",
      a: "Our senior strategists work with dedicated EST and PST schedule overlap. We offer direct Slack access during your working hours, bi-weekly Zoom strategy sessions, and real-time live performance dashboards.",
    },
    {
      q: "Can we pay in USD with standard US enterprise invoicing?",
      a: "Yes. All contracts and invoices are processed in USD via Stripe, direct ACH bank transfer, or international wire. We provide standard US W-8BEN-E tax documentation and enterprise confidentiality NDAs.",
    },
    {
      q: "How long before we see measurable organic pipeline in the US market?",
      a: "Technical crawl fixes, schema implementation, and low-competition commercial keywords typically yield ranking movement within 4 to 8 weeks. Compounding organic revenue scale is generally achieved within 3 to 6 months.",
    },
    {
      q: "Do you specialize in US B2B SaaS or E-Commerce?",
      a: "Both. We have deep expertise scaling headless Shopify e-commerce stores (collection clustering, SKU schemas) and B2B SaaS platforms (programmatic comparison hubs, buyer intent queries, and product-led SEO).",
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-[#0f172a] selection:bg-[#5b9bd5] selection:text-white font-satoshi overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Background Grid Pattern & Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(91, 155, 213,0.18),transparent_60%)] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-white-240 opacity-40 pointer-events-none" />

      {/* Top Navbar */}
      <div className="relative z-50">
        <Navbar activePage="services" />
      </div>

      {/* Hero Header */}
      <section className="relative w-full pt-24 sm:pt-28 pb-12 px-6 sm:px-12 text-center z-10 overflow-hidden border-b border-[#bfdbfe]">
        <PageHeaderBackdrop imageSrc="/images/headers/usa-seo-header.jpg" />
        <div className="max-w-4xl mx-auto relative z-10">
          {/* Top Breadcrumb Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 text-xs font-mono tracking-normal">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[#475569] hover:text-[#0f172a] transition-colors bg-white/85 backdrop-blur-md border border-[#bfdbfe] px-3.5 py-1.5 rounded-lg"
            >
              <span>←</span>
              <span>Back to Home</span>
            </Link>
            <div className="text-[#475569]">
              <Link href="/" className="hover:text-[#0f172a] transition-colors">Home</Link> /{" "}
              <Link href="/services" className="hover:text-[#0f172a] transition-colors">Services</Link> /{" "}
              <span className="text-[#1d4ed8] font-bold">SEO Services USA</span>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-[#bfdbfe] font-mono text-xs tracking-normal text-[#1d4ed8] font-bold mb-4 shadow-xs">
            <span>🇺🇸 Tailored for United States Enterprises</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0f172a] leading-[1.15] mb-4">
            High-Intent SEO Services for{" "}
            <span className="bg-gradient-to-r from-[#2563eb] via-[#0ea5e9] to-[#6366f1] bg-clip-text text-transparent">
              US Brands &amp; Startups
            </span>
          </h1>

          <p className="font-satoshi text-[#334155] text-[13px] sm:text-[15px] leading-relaxed max-w-2xl mx-auto mb-7 font-medium">
            Tired of paying $10,000/mo to bloated US agencies with zero organic pipeline? We deliver high-velocity technical SEO, commercial keyword clustering, and verified digital PR tailored for the American market.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center gap-2 bg-[#5b9bd5] hover:bg-[#428bca] text-white font-bold text-sm tracking-wide px-7 py-3.5 rounded-xl shadow-[0_10px_25px_rgba(91, 155, 213,0.35)] transition-all cursor-pointer"
            >
              <span>Book US Strategy Call (EST / PST) →</span>
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 bg-white/85 backdrop-blur-md hover:bg-[#dbeafe] border border-[#bfdbfe] text-[#1d4ed8] font-bold text-sm tracking-wide px-7 py-3.5 rounded-xl transition-all cursor-pointer"
            >
              <span>View US Case Studies</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Instant Audit Widget section */}
      <section className="px-6 sm:px-12 py-10 max-w-[1320px] mx-auto relative z-10">
        <SeoAuditWidget />
      </section>

      {/* Section 2: Built For How US Customers Search */}
      <section className="py-10 sm:py-14 px-6 sm:px-12 max-w-[1320px] mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-mono font-bold tracking-wide text-[#1d4ed8] uppercase block mb-1.5">
            Market Architecture
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] leading-snug">
            Built for How US Buyers Search
          </h2>
          <p className="text-xs sm:text-sm text-[#64748b] mt-2 font-mono">
            American buyers have distinct search intent patterns. Here is how we build your organic moat:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {usDeliverables.map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl border border-[#bfdbfe] shadow-lg flex flex-col justify-between hover:border-[#5b9bd5]/40 transition-colors">
              <div>
                <span className="text-3xl mb-3 block">{item.icon}</span>
                <h3 className="text-base font-bold tracking-tight text-[#0f172a] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#64748b] leading-relaxed font-normal">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: 4-Phase US SEO Execution Sprint */}
      <section className="py-10 sm:py-14 px-6 sm:px-12 bg-white border-y border-[#bfdbfe] relative z-10">
        <div className="max-w-[1320px] mx-auto text-left">
          <div className="mb-8 text-center sm:text-left">
            <span className="text-xs font-mono font-bold tracking-wide text-[#1d4ed8] uppercase block mb-1">
              Execution Roadmap
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] leading-snug">
              4-Phase US SEO Sprint Methodology
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl bg-[#f8fafc] border border-[#bfdbfe]">
              <span className="text-[#1d4ed8] font-mono font-bold text-xs">PHASE 01 • WEEKS 1–2</span>
              <h3 className="text-base font-bold text-[#0f172a] tracking-tight mt-2 mb-1.5">Technical &amp; Crawl Budget Audit</h3>
              <p className="text-xs text-[#64748b] leading-relaxed font-normal">
                Eliminate 404s, redirect chains, orphan URLs, and optimize server-side rendering for American search crawlers.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-[#f8fafc] border border-[#bfdbfe]">
              <span className="text-[#1d4ed8] font-mono font-bold text-xs">PHASE 02 • WEEKS 3–4</span>
              <h3 className="text-base font-bold text-[#0f172a] tracking-tight mt-2 mb-1.5">Commercial Intent Topical Maps</h3>
              <p className="text-xs text-[#64748b] leading-relaxed font-normal">
                Cluster bottom-funnel comparison keywords, product taxonomies, and high-converting transactional queries.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-[#f8fafc] border border-[#bfdbfe]">
              <span className="text-[#1d4ed8] font-mono font-bold text-xs">PHASE 03 • WEEKS 5–8</span>
              <h3 className="text-base font-bold text-[#0f172a] tracking-tight mt-2 mb-1.5">Digital PR &amp; Media Features</h3>
              <p className="text-xs text-[#64748b] leading-relaxed font-normal">
                Manual outreach securing genuine brand mentions, thought leadership, and editorial features on vetted US media.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-[#f8fafc] border border-[#bfdbfe]">
              <span className="text-[#1d4ed8] font-mono font-bold text-xs">PHASE 04 • MONTH 3+</span>
              <h3 className="text-base font-bold text-[#0f172a] tracking-tight mt-2 mb-1.5">Revenue Scaling &amp; Attribution</h3>
              <p className="text-xs text-[#64748b] leading-relaxed font-normal">
                Monitor organic customer conversions, A/B test snippet CTR, and expand topical authority across new categories.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Localized US FAQs */}
      <section className="py-10 sm:py-14 px-6 sm:px-12 max-w-[1320px] mx-auto relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-xs font-mono font-bold tracking-wide text-[#1d4ed8] uppercase block mb-1">
              Transparency &amp; Operations
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] leading-snug">
              Frequently Asked Questions (US Clients)
            </h2>
          </div>

          <div className="space-y-4">
            {usFaqs.map((faq, idx) => (
              <div key={idx} className="p-5 sm:p-6 rounded-xl bg-white border border-[#bfdbfe]">
                <h3 className="text-sm sm:text-[15px] font-bold text-[#0f172a] tracking-tight mb-1.5">
                  {faq.q}
                </h3>
                <p className="text-xs sm:text-[13.5px] text-[#475569] leading-relaxed font-normal">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="py-10 sm:py-14 px-6 sm:px-12 text-center max-w-[1320px] mx-auto relative z-10">
        <div className="bg-white p-8 sm:p-12 rounded-2xl border border-[#bfdbfe] shadow-2xl text-[#0f172a]">
          <span className="text-xs font-mono font-bold tracking-wide text-[#1d4ed8] uppercase block mb-2">
            Initiate US Engagement
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] mb-2.5 leading-snug">
            Ready to Accelerate Your US Search Footprint?
          </h2>
          <p className="text-xs sm:text-sm text-[#64748b] max-w-xl mx-auto mb-7 font-normal leading-relaxed">
            Get a tailored proposal and competitive teardown for your target US market with zero lock-in contracts.
          </p>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 bg-[#5b9bd5] hover:bg-[#428bca] text-white font-bold text-sm tracking-wide uppercase px-8 py-3.5 rounded-xl shadow-[0_10px_25px_rgba(91, 155, 213,0.35)] transition-all cursor-pointer"
          >
            <span>Request US Proposal →</span>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
