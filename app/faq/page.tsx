"use client";

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";
import { Plus, Minus, HelpCircle, ArrowRight } from "lucide-react";

interface FAQItem {
  id: string;
  category: "all" | "seo" | "guest-post" | "web-dev" | "pricing";
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    id: "faq-penalty-safe",
    category: "guest-post",
    question: "Are your guest posting methods safe from Google penalties?",
    answer: "Yes, 100%. We strictly reject Private Blog Networks (PBNs), automated link injection, and link spam. Every digital PR placement is negotiated directly with authentic editors of verified publications that receive real organic search traffic. Furthermore, for commercial sponsor features, we strictly adhere to Google Search Essentials with appropriate rel='sponsored' or rel='nofollow' attributes where required, ensuring complete safety from algorithmic penalties.",
  },
  {
    id: "faq-1",
    category: "seo",
    question: "How long does it typically take to see measurable SEO results?",
    answer: "For established websites, technical optimizations and Core Web Vitals fixes often reflect in Google Search Console within 2 to 4 weeks. High-intent keyword ranking movements and organic traffic scaling usually become prominent between months 2 and 4 as authority builds up through manual outreach.",
  },
  {
    id: "faq-2",
    category: "guest-post",
    question: "Are your guest posts and backlinks 100% white-hat and manual?",
    answer: "Yes, absolutely. We do not use Private Blog Networks (PBNs), automated link software, or link farms. Every single placement is negotiated through direct editorial outreach with verified webmasters and real editorial publications boasting Domain Rating (DR) 50 to 90+ and genuine organic traffic.",
  },
  {
    id: "faq-3",
    category: "seo",
    question: "Do you guarantee #1 rankings on Google?",
    answer: "No ethical agency can guarantee specific #1 positions because Google's algorithm evaluates hundreds of dynamic variables. However, we guarantee strict white-hat execution, vetted publisher quality, Core Web Vitals 95+ scores, and measurable quarterly organic pipeline growth.",
  },
  {
    id: "faq-4",
    category: "web-dev",
    question: "Why does Balaji Prime Media build on Next.js instead of WordPress?",
    answer: "Next.js offers headless server-side rendering, sub-second TTFB, built-in image optimization, and zero database-bloat vulnerabilities. WordPress sites frequently suffer from plugin bloat and slow server response times, which hurt Google Core Web Vitals scores.",
  },
  {
    id: "faq-5",
    category: "pricing",
    question: "What payment methods and currencies do you accept?",
    answer: "We support Stripe, PayPal, Wise, Direct International Wire Transfer (USD, EUR, GBP, AUD), VISA/Mastercard, and UPI for domestic clients. All invoices are provided electronically through our secure Client Portal.",
  },
  {
    id: "faq-6",
    category: "guest-post",
    question: "What is your typical turnaround time (TAT) for guest post placements?",
    answer: "Our standard turnaround time is 7 to 14 business days from article approval to live indexable publication on DR 50-90+ sites. Live links and permanent indexing verification are immediately synced to your reporting dashboard.",
  },
  {
    id: "faq-7",
    category: "pricing",
    question: "Are contracts locked in or can we cancel anytime?",
    answer: "We offer flexible month-to-month retainers for growing startups as well as custom 6-month enterprise growth agreements. There are no hidden exit fees or hostage clauses.",
  },
  {
    id: "faq-8",
    category: "web-dev",
    question: "Do you provide website maintenance and security hardening post-launch?",
    answer: "Yes. Our Website Maintenance service includes 24/7 uptime monitoring, weekly security audits, automated cloud backups, SSL renewals, and fast turnaround for critical bug fixes.",
  },
  {
    id: "faq-9",
    category: "seo",
    question: "How do you report progress and campaign metrics?",
    answer: "We provide 24/7 access to live interactive Google Looker Studio dashboards, automated weekly metric digests via Slack or Email, and bi-weekly growth strategy calls with your dedicated lead strategist.",
  },
];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredFaqs = FAQS.filter((item) => {
    return activeCategory === "all" || item.category === activeCategory;
  });

  return (
    <div className="relative min-h-screen bg-[#f0f7ff] text-[#0f172a] selection:bg-[#5b9bd5] selection:text-white font-satoshi bg-grid-white-240">
      {/* Top Navbar */}
      <div className="relative z-50 bg-white/95 backdrop-blur-md border-b border-blue-100">
        <Navbar />
      </div>

      {/* Hero Header */}
      <section className="relative z-10 pt-32 sm:pt-40 pb-16 px-4 sm:px-6 text-center bg-gradient-to-br from-[#70a9ec] via-[#5b9bd5] to-[#428bca] text-white border-b border-blue-200/60">
        <div className="max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-xs font-bold tracking-widest uppercase text-white mb-4 backdrop-blur-md">
            <HelpCircle className="w-3.5 h-3.5 text-white" />
            <span>Knowledge &amp; Clarity • FAQ</span>
          </div>

          <h1 className="font-bebas text-4xl sm:text-6xl md:text-7xl tracking-[0.06em] uppercase text-white mb-4 leading-none drop-shadow-sm">
            FREQUENTLY ASKED <span className="text-[#172554]">QUESTIONS</span>
          </h1>
          <p className="font-satoshi text-sm sm:text-base text-blue-50/95 max-w-2xl mx-auto leading-relaxed font-normal">
            Clear, direct answers about our white-hat search methodology, editorial outreach, Next.js engineering standards, pricing, and client reporting.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {[
              { id: "all", label: "All Questions" },
              { id: "seo", label: "SEO & Rankings" },
              { id: "guest-post", label: "Guest Posting & Outreach" },
              { id: "web-dev", label: "Next.js Web Dev" },
              { id: "pricing", label: "Pricing & Retainers" },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-[#172554] text-white shadow-md border border-[#172554]"
                    : "bg-white/20 text-white hover:bg-white/30 border border-white/30"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion List */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <div className="mb-10 sm:mb-14 text-center sm:text-left">
          <span className="font-bold text-xs sm:text-sm tracking-widest text-[#3b82f6] uppercase block mb-2">
            Agency Search &amp; Development FAQs
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bebas tracking-[0.06em] text-[#172554] uppercase leading-none">
            FREQUENTLY ASKED QUESTIONS
          </h2>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = !!openIds[faq.id];
              return (
                <div
                  key={faq.id}
                  className="border border-[#bfdbfe] rounded-2xl bg-white overflow-hidden transition-all shadow-sm hover:border-[#3b82f6]"
                >
                  <button
                    onClick={() => toggleItem(faq.id)}
                    className="w-full text-left p-4 sm:p-6 font-bebas text-base sm:text-lg lg:text-xl tracking-[0.06em] text-[#172554] flex items-center justify-between gap-3 sm:gap-4 cursor-pointer hover:text-[#3b82f6] transition-colors"
                  >
                    <span className={`pr-2 transition-colors ${isOpen ? "text-[#3b82f6]" : "text-[#172554]"}`}>
                      {faq.question}
                    </span>
                    <span className="text-lg sm:text-xl text-[#3b82f6] shrink-0 font-mono font-bold">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-4 pb-4 sm:px-6 sm:pb-6 text-xs sm:text-sm text-[#475569] leading-relaxed border-t border-[#e2e8f0] pt-3 sm:pt-4 font-normal font-satoshi">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl border border-[#bfdbfe]">
              <p className="text-sm text-[#64748b] font-satoshi">No questions in this category.</p>
              <button
                onClick={() => {
                  setActiveCategory("all");
                }}
                className="mt-3 text-xs font-bold tracking-wider uppercase text-[#3b82f6] hover:underline cursor-pointer"
              >
                View all questions
              </button>
            </div>
          )}
        </div>

        {/* Quick CTA Card */}
        <div className="mt-14 bg-white rounded-2xl p-6 sm:p-8 border border-[#bfdbfe] shadow-md flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <span className="font-bold text-xs tracking-wider uppercase text-[#3b82f6] block mb-1">
              HAVE A SPECIFIC QUESTION?
            </span>
            <h3 className="font-bebas text-xl sm:text-2xl text-[#172554] tracking-[0.06em] uppercase">
              Talk directly with our lead growth strategist.
            </h3>
            <p className="text-xs sm:text-sm text-[#475569] mt-1 font-normal font-satoshi">
              We respond to inquiries within 5 minutes on WhatsApp &amp; Email.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="https://wa.me/917690868932"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-[#172554] hover:bg-[#1e3a8a] text-white text-xs font-bold tracking-wider uppercase transition-all shadow-md flex items-center gap-2 cursor-pointer"
            >
              <span>WHATSAPP DIRECT</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
