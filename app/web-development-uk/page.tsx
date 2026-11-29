import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import GlobalWebPricingMatrix from "../components/GlobalWebPricingMatrix";

export const metadata: Metadata = {
  title: "High-Performance Next.js Web Development UK | Balaji Prime Media",
  description:
    "Bespoke Next.js web development agency serving UK businesses in London, Manchester, and Birmingham. Sub-0.8s speed, GDPR compliance, and 95+ PageSpeed.",
  alternates: {
    canonical: "https://balajiprimemedia.in/web-development-uk",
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
        "streetAddress": "14/82, Malviya Nagar",
        "addressLocality": "Jaipur",
        "addressRegion": "Rajasthan",
        "postalCode": "302017",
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
    <div className="relative min-h-screen bg-[#f0f7ff] text-[#0f172a] selection:bg-[#5b9bd5] selection:text-white font-satoshi antialiased overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Subtle Blue Gridlines */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(#bfdbfe_1px,transparent_1px)] [background-size:24px_24px] opacity-40" aria-hidden="true" />

      {/* Modern European Header */}
      <div className="relative z-50 bg-white/95 backdrop-blur-md border-b border-[#dbeafe] shadow-xs">
        <Navbar activePage="services" />
      </div>

      {/* Hero Header */}
      <section className="relative w-full pt-28 sm:pt-36 pb-14 px-6 sm:px-12 text-center z-10 overflow-hidden max-w-[1320px] mx-auto">
        <div className="max-w-4xl mx-auto relative z-10">
          {/* Top Breadcrumb Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 text-xs font-medium">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-[#1d4ed8] transition-colors bg-white border border-[#bfdbfe] px-3.5 py-1.5 rounded-full shadow-2xs"
            >
              <span>←</span>
              <span>BACK TO HOME</span>
            </Link>
            <div className="text-slate-500">
              <Link href="/" className="hover:text-[#1d4ed8] transition-colors">HOME</Link> /{" "}
              <Link href="/services" className="hover:text-[#1d4ed8] transition-colors">SERVICES</Link> /{" "}
              <span className="text-[#1d4ed8] font-bold">WEB DEVELOPMENT UK</span>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-xs font-bold uppercase tracking-wider text-[#1d4ed8] mb-4">
            <span>🇬🇧 BESPOKE NEXT.JS ENGINEERING FOR UK ENTERPRISES</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#172554] uppercase leading-tight mb-6">
            BESPOKE NEXT.JS &amp; E-COMMERCE <br />
            <span className="text-[#2563eb]">WEB DEVELOPMENT UK</span>
          </h1>

          <p className="font-satoshi text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-8 font-normal">
            We craft sub-second web applications and headless e-commerce stores designed to convert British consumers. Built with Next.js App Router, TypeScript, and UK GDPR-compliant edge architectures.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center gap-2 bg-[#172554] hover:bg-[#0f172a] text-white text-xs font-bold tracking-wider uppercase px-8 py-4 rounded-full shadow-lg transition-all cursor-pointer"
            >
              <span>DISCUSS YOUR UK PROJECT (GMT HOURS) →</span>
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#edf5fd] border border-[#bfdbfe] text-[#172554] text-xs font-bold tracking-wider uppercase px-7 py-4 rounded-full transition-all cursor-pointer shadow-xs"
            >
              <span>EXPLORE CASE STUDIES</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Section 2: British Engineering Standards */}
      <section className="py-16 px-6 sm:px-12 max-w-[1320px] mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-[0.2em] text-[#2563eb] uppercase block mb-1">
            ENGINEERING SPECIFICATIONS
          </span>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#172554] uppercase leading-none">
            ENGINEERED FOR THE UK DIGITAL ECONOMY
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            Every UK digital build adheres to strict speed, accessibility, and legal benchmarks:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ukDeliverables.map((item, idx) => (
            <div key={idx} className="bg-white p-7 rounded-2xl border border-[#bfdbfe] shadow-xs flex flex-col justify-between hover:border-[#2563eb] hover:shadow-md transition-all">
              <div>
                <span className="text-3xl mb-4 block">{item.icon}</span>
                <h3 className="text-lg font-bold text-[#172554] uppercase mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: 4-Phase UK Web Sprint Process */}
      <section className="py-16 px-6 sm:px-12 bg-white border-y border-[#dbeafe] relative z-10">
        <div className="max-w-[1320px] mx-auto text-left">
          <div className="mb-10 text-center sm:text-left">
            <span className="text-xs font-bold tracking-[0.2em] text-[#2563eb] uppercase block mb-1">
              DEVELOPMENT SPRINTS
            </span>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#172554] uppercase leading-none">
              OUR UK BESPOKE ENGINEERING SPRINT
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-[#edf5fd] border border-[#bfdbfe]">
              <span className="text-[#1d4ed8] font-bold text-xs">SPRINT 01 // DISCOVERY</span>
              <h3 className="text-base font-bold text-[#172554] mt-2 mb-2">Technical Architecture &amp; Wireframes</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                User journey mapping, technical database schema, and high-fidelity Figma prototypes built for British customer flows.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#edf5fd] border border-[#bfdbfe]">
              <span className="text-[#1d4ed8] font-bold text-xs">SPRINT 02 // FRONTEND</span>
              <h3 className="text-base font-bold text-[#172554] mt-2 mb-2">Next.js App Router Engineering</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Modern modular TypeScript, Tailwind styling, smooth CSS micro-interactions, and server components.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#edf5fd] border border-[#bfdbfe]">
              <span className="text-[#1d4ed8] font-bold text-xs">SPRINT 03 // INTEGRATION</span>
              <h3 className="text-base font-bold text-[#172554] mt-2 mb-2">APIs, Gateways &amp; CMS Connectors</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Connecting Stripe UK, headless CMS (Sanity / Strapi / Shopify), CRM workflows, and automated email notifications.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#edf5fd] border border-[#bfdbfe]">
              <span className="text-[#1d4ed8] font-bold text-xs">SPRINT 04 // QA &amp; LAUNCH</span>
              <h3 className="text-base font-bold text-[#172554] mt-2 mb-2">Core Web Vitals &amp; Handover</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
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
      <section className="py-16 px-6 sm:px-12 max-w-[1320px] mx-auto relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-bold tracking-[0.2em] text-[#2563eb] uppercase block mb-1">
              TRANSPARENCY &amp; DELIVERY
            </span>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-[#172554] uppercase leading-none">
              FREQUENTLY ASKED QUESTIONS (UK CLIENTS)
            </h2>
          </div>

          <div className="space-y-4">
            {ukFaqs.map((faq, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white border border-[#bfdbfe] shadow-xs">
                <h3 className="text-base font-bold text-[#172554] mb-2">
                  {faq.q}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="py-20 px-6 sm:px-12 text-center max-w-[1320px] mx-auto relative z-10">
        <div className="bg-gradient-to-r from-[#5b9bd5] via-[#4a90e2] to-[#3b82f6] p-10 sm:p-14 rounded-3xl shadow-xl text-white">
          <span className="text-xs font-bold tracking-[0.2em] text-blue-100 uppercase block mb-2">
            LAUNCH UK PROJECT
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase mb-3 leading-tight tracking-tight">
            START YOUR WEB PROJECT WITH BALAJI PRIME MEDIA
          </h2>
          <p className="text-xs sm:text-sm text-blue-100 max-w-xl mx-auto mb-8 font-normal leading-relaxed">
            Get a detailed timeline, architecture proposal, and transparent quote in GBP (£) within 12 hours.
          </p>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 bg-[#172554] hover:bg-[#0f172a] text-white text-xs font-bold tracking-wider uppercase px-8 py-4 rounded-full shadow-lg transition-all cursor-pointer"
          >
            <span>REQUEST FREE UK QUOTE →</span>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
