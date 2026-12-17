"use client";

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHeaderBackdrop, { HeaderVisualCard } from "../components/PageHeaderBackdrop";
import Link from "next/link";
import { Plus, Minus, HelpCircle, ArrowRight } from "lucide-react";
import { buildWhatsAppEnquiryUrl, trackWhatsAppServiceClick } from "@/lib/enquiry";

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
    <div className="relative min-h-screen bg-[#f8fafc] text-[#0f172a] selection:bg-[#0284c7] selection:text-white font-satoshi bg-grid-white-240">
      {/* Top Navbar */}
      <div className="relative z-50 bg-[#f8fafc]/90 backdrop-blur-md">
        <Navbar />
      </div>

      {/* Hero Header */}
      <section className="relative z-10 w-full pt-24 sm:pt-28 pb-12 px-4 sm:px-6 text-center border-b border-[#bfdbfe] overflow-hidden">
        <PageHeaderBackdrop imageSrc="/images/headers/faq-header.jpg" variant="light" />
        <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center text-left">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-xs font-mono tracking-normal uppercase text-[#1d4ed8] font-bold mb-4">
              <HelpCircle className="w-3.5 h-3.5 text-[#1d4ed8]" />
              <span>Knowledge &amp; Clarity • FAQ</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0f172a] mb-4 leading-[1.15]">
              Frequently Asked{" "}
              <span className="bg-gradient-to-r from-[#2563eb] via-[#0ea5e9] to-[#6366f1] bg-clip-text text-transparent">
                Questions
              </span>
            </h1>
            <p className="font-satoshi text-[13px] sm:text-[15px] text-[#475569] max-w-2xl leading-relaxed font-normal">
              Clear, direct answers about our white-hat search methodology, editorial outreach, Next.js engineering standards, pricing, and client reporting.
            </p>

            {/* Category Filter Pills */}
            <div className="mt-7 flex flex-wrap items-center gap-2">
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
                  className={`px-4 py-2 rounded-lg text-xs font-bold tracking-normal transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? "bg-[#0f172a] hover:bg-[#1e293b] text-white shadow-md"
                      : "bg-[#edf5fd] text-[#475569] hover:text-[#1d4ed8] border border-[#bfdbfe] hover:bg-[#dbeafe]"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeaderVisualCard
              imageSrc="/images/headers/faq-header.jpg"
              alt="Knowledge and clarity FAQ visual artwork"
              badge="Client Clarity & Docs"
              variant="light"
            />
          </div>
        </div>
      </section>

      {/* FAQ Accordion List */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="mb-8 sm:mb-10 text-center sm:text-left">
          <span className="text-xs font-mono text-[#1d4ed8] font-bold uppercase block mb-1.5">
            Agency Search &amp; Development FAQs
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] leading-snug">
            Answers to Common Client Questions
          </h2>
        </div>

        <div className="space-y-3">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = !!openIds[faq.id];
              return (
                <div
                  key={faq.id}
                  className="border border-[#bfdbfe] rounded-xl bg-white overflow-hidden transition-all hover:border-[#2563eb] shadow-xs"
                >
                  <button
                    onClick={() => toggleItem(faq.id)}
                    className="w-full text-left p-4 sm:p-5 text-sm sm:text-[15px] font-bold tracking-tight text-[#0f172a] flex items-center justify-between gap-3 sm:gap-4 cursor-pointer hover:text-[#1d4ed8] transition-colors"
                  >
                    <span className={`pr-2 transition-colors ${isOpen ? "text-[#1d4ed8]" : "text-[#0f172a]"}`}>
                      {faq.question}
                    </span>
                    <span className="text-lg text-[#1d4ed8] shrink-0 font-mono font-bold">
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
                      <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-[13.5px] text-[#475569] leading-relaxed border-t border-slate-100 pt-3 sm:pt-3.5 font-normal font-satoshi">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 bg-white rounded-[4px] border border-[#bfdbfe]">
              <p className="text-sm text-[#64748b] font-satoshi">No questions in this category.</p>
              <button
                onClick={() => {
                  setActiveCategory("all");
                }}
                className="mt-3 text-xs font-bold tracking-normal uppercase text-[#1d4ed8] font-bold hover:underline cursor-pointer"
              >
                View all questions
              </button>
            </div>
          )}
        </div>

        {/* Quick CTA Card */}
        <div className="mt-14 bg-white rounded-[4px] p-6 sm:p-8 border border-[#bfdbfe] shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <span className="font-bold text-xs tracking-[0.2em] uppercase text-[#1d4ed8] font-bold block mb-1">
              HAVE A SPECIFIC QUESTION?
            </span>
            <h3 className="font-bold text-lg sm:text-xl text-[#0f172a] tracking-tight">
              Talk directly with our lead growth strategist.
            </h3>
            <p className="text-xs sm:text-sm text-[#64748b] mt-1 font-normal font-satoshi">
              We respond to inquiries within 5 minutes on WhatsApp &amp; Email.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={buildWhatsAppEnquiryUrl({
                service: "Growth Strategy & FAQ Inquiry",
                sourcePage: "/faq",
              })}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackWhatsAppServiceClick({
                  type: "whatsapp_click",
                  service: "Growth Strategy & FAQ Inquiry",
                  sourcePage: "/faq",
                })
              }
              className="px-6 py-3 rounded-[4px] bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs font-bold tracking-normal uppercase transition-all shadow-md flex items-center gap-2 cursor-pointer"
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
