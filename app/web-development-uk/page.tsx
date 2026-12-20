import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHeaderBackdrop from "../components/PageHeaderBackdrop";
import GlobalWebPricingMatrix from "../components/GlobalWebPricingMatrix";

export const metadata: Metadata = {
  title: "High-Performance Next.js Web Development UK | Balaji Prime Media",
  description:
    "Bespoke Next.js web development agency serving UK businesses in London, Manchester, and Birmingham. Sub-0.8s speed, GDPR compliance, and 95+ PageSpeed.",
  keywords: [
    "Web development UK",
    "Next.js agency UK",
    "London web development",
    "GDPR compliant web design",
    "Balaji Prime Media UK",
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://balajiprimemedia.in/web-development-uk",
  },
  openGraph: {
    title: "High-Performance Next.js Web Development UK | Balaji Prime Media",
    description:
      "Bespoke Next.js web development agency serving UK businesses in London, Manchester, and Birmingham.",
    url: "https://balajiprimemedia.in/web-development-uk",
    siteName: "Balaji Prime Media",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/images/bpm-og-banner.png",
        width: 1200,
        height: 630,
        alt: "Next.js Web Development UK | Balaji Prime Media",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "High-Performance Next.js Web Development UK | Balaji Prime Media",
    description:
      "Bespoke Next.js web development agency serving UK businesses in London, Manchester, and Birmingham.",
    images: ["/images/bpm-og-banner.png"],
  },
};

export default function WebDevelopmentUkPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "High-Performance Web Development UK",
    "serviceType": "Web Development",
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
      "name": "United Kingdom",
    },
    "description":
      "Next.js App Router engineering, custom UI/UX design, headless e-commerce, and UK GDPR-compliant web systems for British companies.",
  };

  const ukDeliverables = [
    {
      title: "Sub-Second Next.js App Router Engineering",
      desc: "Architected on React Server Components and edge computing deployed across London (LHR) nodes for sub-0.8s load times.",
      icon: "⚡",
    },
    {
      title: "UK GDPR & Cookie Consent Compliance",
      desc: "Built-in PECR and UK Data Protection Act 2018 compliance with cookie banner controls, zero unconsented tracker leaks, and privacy manifests.",
      icon: "🛡️",
    },
    {
      title: "Headless E-Commerce & British Payment Rails",
      desc: "Custom headless Shopify Plus or BigCommerce architectures integrated with Stripe UK, Apple Pay, Google Pay, and Klarna.",
      icon: "🛍️",
    },
    {
      title: "WCAG 2.1 AA Accessibility Standards",
      desc: "Full semantic HTML, keyboard navigability, high-contrast ratios, and screen-reader fidelity matching UK Equality Act digital mandates.",
      icon: "♿",
    },
    {
      title: "Conversion-Focused UI/UX Design System",
      desc: "Custom Figma prototypes tailored for British consumer aesthetics — minimalist, premium typography, and frictionless checkout funnels.",
      icon: "🎨",
    },
    {
      title: "Technical SEO & Schema Integration",
      desc: "Automated dynamic sitemaps, OpenGraph social cards, JSON-LD Organization/Product schemas, and zero crawl waste.",
      icon: "🔍",
    },
  ];

  const ukFaqs = [
    {
      q: "How do you coordinate with UK teams across time zones?",
      a: "Jaipur, India operates at UTC+5:30, which provides 4 to 5 hours of direct live working overlap every afternoon with London and Manchester (GMT / BST). We integrate into your Slack channels and run weekly sprint check-ins.",
    },
    {
      q: "Can we pay in British Pounds (GBP) with clean invoicing?",
      a: "Yes. All engagements are priced and invoiced in GBP (£) via Stripe, direct UK bank transfer (Sort Code / Account Number), or Wise Business with transparent milestone billing.",
    },
    {
      q: "What is your typical turnaround time for a bespoke Next.js website?",
      a: "A custom 5–10 page corporate website or high-converting SaaS landing site is typically engineered and delivered within 2 to 4 weeks. Complex headless e-commerce builds take 4 to 6 weeks.",
    },
    {
      q: "Do you provide ongoing maintenance and UK server support?",
      a: "Yes. We offer continuous technical maintenance retainers covering security audits, dependency updates, uptime monitoring, and dedicated developer sprint hours.",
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
        <PageHeaderBackdrop imageSrc="/images/headers/uk-web-header.jpg" />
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
              <span className="text-[#1d4ed8] font-bold">Web Development UK</span>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-[#bfdbfe] font-mono text-xs tracking-normal text-[#1d4ed8] font-bold mb-4 shadow-xs">
            <span>🇬🇧 Bespoke Next.js Engineering for UK Enterprises</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0f172a] leading-[1.15] mb-4">
            Bespoke Next.js &amp; E-Commerce{" "}
            <span className="bg-gradient-to-r from-[#2563eb] via-[#0ea5e9] to-[#6366f1] bg-clip-text text-transparent">
              Web Development UK
            </span>
          </h1>

          <p className="font-satoshi text-[#334155] text-[13px] sm:text-[15px] leading-relaxed max-w-2xl mx-auto mb-7 font-medium">
            We craft sub-second web applications and headless e-commerce stores designed to convert British consumers. Built with Next.js App Router, TypeScript, and UK GDPR-compliant edge architectures.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center gap-2 bg-[#5b9bd5] hover:bg-[#428bca] text-white font-bold text-sm tracking-wide px-7 py-3.5 rounded-xl shadow-[0_10px_25px_rgba(91, 155, 213,0.35)] transition-all cursor-pointer"
            >
              <span>Discuss Your UK Project (GMT Hours) →</span>
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 bg-white/85 backdrop-blur-md hover:bg-[#dbeafe] border border-[#bfdbfe] text-[#1d4ed8] font-bold text-sm tracking-wide px-7 py-3.5 rounded-xl transition-all cursor-pointer"
            >
              <span>Explore Case Studies</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Section 2: British Engineering Standards */}
      <section className="py-16 px-6 sm:px-12 max-w-[1320px] mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-mono font-bold tracking-wide text-[#1d4ed8] uppercase block mb-1">
            Engineering Specifications
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] leading-snug">
            Engineered for the UK Digital Economy
          </h2>
          <p className="text-xs sm:text-sm text-[#64748b] mt-2 font-mono">
            Every UK digital build adheres to strict speed, accessibility, and legal benchmarks:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ukDeliverables.map((item, idx) => (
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

      {/* Section 3: 4-Phase UK Web Sprint Process */}
      <section className="py-10 sm:py-14 px-6 sm:px-12 bg-white border-y border-[#bfdbfe] relative z-10">
        <div className="max-w-[1320px] mx-auto text-left">
          <div className="mb-8 text-center sm:text-left">
            <span className="text-xs font-mono font-bold tracking-wide text-[#1d4ed8] uppercase block mb-1">
              Development Sprints
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] leading-snug">
              Our UK Bespoke Engineering Sprint
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl bg-[#f8fafc] border border-[#bfdbfe]">
              <span className="text-[#1d4ed8] font-mono font-bold text-xs">SPRINT 01 • DISCOVERY</span>
              <h3 className="text-base font-bold text-[#0f172a] tracking-tight mt-2 mb-1.5">Technical Architecture &amp; Wireframes</h3>
              <p className="text-xs text-[#64748b] leading-relaxed font-normal">
                User journey mapping, technical database schema, and high-fidelity Figma prototypes built for British customer flows.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-[#f8fafc] border border-[#bfdbfe]">
              <span className="text-[#1d4ed8] font-mono font-bold text-xs">SPRINT 02 • FRONTEND</span>
              <h3 className="text-base font-bold text-[#0f172a] tracking-tight mt-2 mb-1.5">Next.js App Router Engineering</h3>
              <p className="text-xs text-[#64748b] leading-relaxed font-normal">
                Modern modular TypeScript, Tailwind styling, smooth CSS micro-interactions, and server components.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-[#f8fafc] border border-[#bfdbfe]">
              <span className="text-[#1d4ed8] font-mono font-bold text-xs">SPRINT 03 • INTEGRATION</span>
              <h3 className="text-base font-bold text-[#0f172a] tracking-tight mt-2 mb-1.5">APIs, Gateways &amp; CMS Connectors</h3>
              <p className="text-xs text-[#64748b] leading-relaxed font-normal">
                Connecting Stripe UK, headless CMS (Sanity / Strapi / Shopify), CRM workflows, and automated email notifications.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-[#f8fafc] border border-[#bfdbfe]">
              <span className="text-[#1d4ed8] font-mono font-bold text-xs">SPRINT 04 • QA &amp; LAUNCH</span>
              <h3 className="text-base font-bold text-[#0f172a] tracking-tight mt-2 mb-1.5">Core Web Vitals &amp; Handover</h3>
              <p className="text-xs text-[#64748b] leading-relaxed font-normal">
                Full Lighthouse verification (95+ score), cross-browser browser testing, DNS setup, and Git repository handover.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Global Country-Wise Development Rates & Scope */}
      <div className="relative z-10">
        <GlobalWebPricingMatrix />
      </div>

      {/* Section 4: UK Client FAQs */}
      <section className="py-10 sm:py-14 px-6 sm:px-12 max-w-[1320px] mx-auto relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-xs font-mono font-bold tracking-wide text-[#1d4ed8] uppercase block mb-1">
              Transparency &amp; Delivery
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] leading-snug">
              Frequently Asked Questions (UK Clients)
            </h2>
          </div>

          <div className="space-y-4">
            {ukFaqs.map((faq, idx) => (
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
            Launch UK Project
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] mb-2.5 leading-snug">
            Start Your Web Project With Balaji Prime Media
          </h2>
          <p className="text-xs sm:text-sm text-[#64748b] max-w-xl mx-auto mb-7 font-normal leading-relaxed">
            Get a detailed timeline, architecture proposal, and transparent quote in GBP (£) within 12 hours.
          </p>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 bg-[#5b9bd5] hover:bg-[#428bca] text-white font-bold text-sm tracking-wide uppercase px-8 py-3.5 rounded-xl shadow-[0_10px_25px_rgba(91, 155, 213,0.35)] transition-all cursor-pointer"
          >
            <span>Request Free UK Quote →</span>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
