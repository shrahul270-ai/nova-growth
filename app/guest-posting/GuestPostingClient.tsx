"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import GuestPostMarketplace from "../components/GuestPostMarketplace";
import DesignProHero from "../components/DesignProHero";

interface FaqItem {
  id: number;
  category: "quality" | "approval" | "delivery" | "pricing";
  q: string;
  a: string;
}

const faqs: FaqItem[] = [
  {
    id: 1,
    category: "quality",
    q: "Are these editorial features permanent?",
    a: "Yes. All editorial features and brand mentions are published permanently on the host media publication. In the rare event of publisher restructuring or content archiving within 12 months, we facilitate an equivalent editorial feature at zero additional cost.",
  },
  {
    id: 2,
    category: "approval",
    q: "Can I pre-approve the media outlets before publishing?",
    a: "Absolutely. We provide a curated shortlist of authentic media outlets matching your industry topical niche, readership demographics, and editorial standards. Content is drafted and pitched only after your explicit approval.",
  },
  {
    id: 3,
    category: "quality",
    q: "How do your outreach methods comply with Google's Link Spam Guidelines?",
    a: "We practice 100% manual white-hat digital PR and editorial outreach. We strictly reject PBNs, automated link networks, and link farms. In full adherence to Google Search Essentials, we prioritize genuine journalistic value, appropriate rel='sponsored' / rel='nofollow' attributes where required, and natural editorial citations that drive legitimate referral traffic and brand trust.",
  },
  {
    id: 4,
    category: "delivery",
    q: "How long does the editorial publication process take?",
    a: "Most editorial placements and features go live within 7 to 14 business days, depending on the respective publication's editorial review schedule.",
  },
  {
    id: 5,
    category: "approval",
    q: "Can I review and suggest edits to the editorial content?",
    a: "Yes, you have complete oversight of brand positioning, quotes, key talking points, and reference links to ensure total alignment with your brand narrative.",
  },
  {
    id: 6,
    category: "quality",
    q: "What editorial quality benchmarks do you verify for each publication?",
    a: "Every media partner is thoroughly vetted for genuine editorial standards, real human readership (minimum 10,000+ organic monthly visits), clean historical backlink profiles, and authoritative industry standing.",
  },
  {
    id: 7,
    category: "pricing",
    q: "Do you offer bulk discounts or custom monthly retainers?",
    a: "Yes! For agencies, aggregators, and enterprise brands purchasing 10+ placements per month, we offer dedicated volume discounts, priority editorial queues, and white-label client reports.",
  },
  {
    id: 8,
    category: "pricing",
    q: "Which payment methods are accepted for link building?",
    a: "We support Stripe, PayPal, Wise, Wire Transfer, VISA, Mastercard, UPI, and ACH direct bank transfers with automated invoice generation and tax compliance.",
  },
];

const categoryCards = [
  {
    key: "quality",
    title: "Media Quality & Standards",
    articles: "32 Articles",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    key: "approval",
    title: "Editorial Rules & Approval",
    articles: "24 Articles",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    key: "delivery",
    title: "Turnaround & Speed",
    articles: "18 Articles",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    key: "pricing",
    title: "Pricing & Retainers",
    articles: "16 Articles",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
];

export default function GuestPostingClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch =
      searchQuery.trim() === "" ||
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.a.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      !selectedCategory || faq.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#f0f7ff] text-[#0f172a] selection:bg-[#5b9bd5] selection:text-white font-satoshi antialiased">
      {/* Modern European Fixed Navbar */}
      <div className="relative z-50 bg-white/95 backdrop-blur-md border-b border-[#dbeafe] shadow-xs">
        <Navbar activePage="guest-posting" />
      </div>

      {/* 1. On-Topic Industrial Hero Section */}
      <DesignProHero />

      {/* 2. Curated Editorial Overview Banner */}
      <section className="relative w-full py-16 sm:py-20 px-4 sm:px-6 md:px-12 text-center bg-white border-b border-[#bfdbfe]">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-xs font-bold tracking-wider text-[#1d4ed8] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#2563eb] animate-pulse" />
            <span>WHITE-HAT EDITORIAL PR &amp; MEDIA OUTREACH</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl text-[#172554] font-black tracking-tight uppercase leading-none mb-4">
            AUTHORITY GUEST POSTS ON{" "}
            <span className="text-[#2563eb]">
              REAL DR 50–90+ PUBLICATIONS
            </span>
          </h2>
          <p className="font-satoshi text-slate-600 text-sm sm:text-base max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
            Zero PBNs. Zero automated link schemes. Contextual editorial placements aligned with Google Search Essentials and Link Spam Guidelines.
          </p>

          {/* Feature Pill Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
            <div className="p-5 sm:p-6 rounded-2xl bg-[#edf5fd] border border-[#bfdbfe]">
              <div className="text-[#2563eb] font-black text-3xl sm:text-4xl">100%</div>
              <div className="text-xs font-bold text-[#172554] uppercase tracking-wide mt-1">Do-Follow Guaranteed</div>
              <div className="text-xs text-slate-500 mt-0.5">Permanent in-content links</div>
            </div>
            <div className="p-5 sm:p-6 rounded-2xl bg-[#edf5fd] border border-[#bfdbfe]">
              <div className="text-[#2563eb] font-black text-3xl sm:text-4xl">DR 50–90+</div>
              <div className="text-xs font-bold text-[#172554] uppercase tracking-wide mt-1">Ahrefs Verified Authority</div>
              <div className="text-xs text-slate-500 mt-0.5">Strict quality benchmarks</div>
            </div>
            <div className="p-5 sm:p-6 rounded-2xl bg-[#edf5fd] border border-[#bfdbfe]">
              <div className="text-[#2563eb] font-black text-3xl sm:text-4xl">Real Traffic</div>
              <div className="text-xs font-bold text-[#172554] uppercase tracking-wide mt-1">Minimum 10k+ Monthly Visits</div>
              <div className="text-xs text-slate-500 mt-0.5">Verified organic searchers</div>
            </div>
            <div className="p-5 sm:p-6 rounded-2xl bg-[#edf5fd] border border-[#bfdbfe]">
              <div className="text-[#2563eb] font-black text-3xl sm:text-4xl">Editorial Native</div>
              <div className="text-xs font-bold text-[#172554] uppercase tracking-wide mt-1">Native In-House Writers</div>
              <div className="text-xs text-slate-500 mt-0.5">1,000+ words per article</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Advanced 40,000+ Publisher Inventory & Filtering Marketplace Section */}
      <GuestPostMarketplace />

      {/* 4. Packages / Pricing Tier */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto border-t border-[#bfdbfe]">
        <div className="text-center mb-14 sm:mb-16">
          <span className="text-xs sm:text-sm font-bold tracking-[0.2em] text-[#2563eb] uppercase block mb-2">
            Pricing Tiers
          </span>
          <h3 className="text-3xl sm:text-5xl md:text-6xl text-[#172554] font-black tracking-tight uppercase">
            TRANSPARENT DIGITAL PR &amp; EDITORIAL TIERS
          </h3>
          <p className="font-satoshi text-slate-600 text-sm sm:text-base mt-2 max-w-xl mx-auto leading-relaxed">
            All tiers include dedicated content research, manual journalist outreach, and permanent live placement guarantee adhering to Google Search Essentials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Starter Pack */}
          <div className="p-8 rounded-3xl bg-white border border-[#bfdbfe] shadow-sm flex flex-col justify-between hover:border-[#2563eb] hover:shadow-md transition-all">
            <div>
              <span className="text-xs font-bold tracking-wider text-slate-500 uppercase">Starter Pack</span>
              <div className="text-4xl sm:text-5xl font-black text-[#172554] mt-3 mb-1">$750</div>
              <p className="text-xs text-slate-500 mb-6 leading-relaxed">Perfect for niche websites and initial keyword tests</p>
              <ul className="space-y-3.5 text-xs text-slate-600 font-medium">
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#edf5fd] text-[#2563eb] flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span><strong className="text-[#172554]">3 Editorial Placements</strong></span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#edf5fd] text-[#2563eb] flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>Domain Rating <strong className="text-[#172554]">DR 50–65+</strong></span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#edf5fd] text-[#2563eb] flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>1,000+ Word Native Articles</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#edf5fd] text-[#2563eb] flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>100% Do-Follow &amp; Indexed</span>
                </li>
              </ul>
            </div>
            <Link
              href="/contact-us"
              className="mt-8 block text-center py-3.5 rounded-full bg-[#172554] hover:bg-[#0f172a] text-white text-xs font-bold tracking-wider transition-all uppercase shadow-md cursor-pointer"
            >
              ORDER STARTER PACK →
            </Link>
          </div>

          {/* Growth Pack (Featured) */}
          <div className="p-8 rounded-3xl bg-white border-2 border-[#2563eb] shadow-xl flex flex-col justify-between relative transition-all">
            <span className="absolute -top-3.5 right-6 px-3 py-1 bg-[#2563eb] text-white text-[11px] font-bold tracking-wider uppercase rounded-full shadow-xs">
              MOST POPULAR
            </span>
            <div>
              <span className="text-xs font-bold tracking-wider text-[#2563eb] uppercase">Authority Growth</span>
              <div className="text-4xl sm:text-5xl font-black text-[#172554] mt-3 mb-1">$1,650</div>
              <p className="text-xs text-slate-500 mb-6 leading-relaxed">Designed for scaleups competing in high-CPC niches</p>
              <ul className="space-y-3.5 text-xs text-slate-600 font-medium">
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#2563eb] text-white flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span><strong className="text-[#172554]">7 Editorial Placements</strong></span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#2563eb] text-white flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>Domain Rating <strong className="text-[#172554]">DR 65–80+</strong></span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#2563eb] text-white flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>1,200+ Word In-Depth Articles</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#2563eb] text-white flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>Custom Anchor Text Strategy</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#2563eb] text-white flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>Permanent Placement Warranty</span>
                </li>
              </ul>
            </div>
            <Link
              href="/contact-us"
              className="mt-8 block text-center py-3.5 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-bold tracking-wider transition-all shadow-md uppercase cursor-pointer"
            >
              ORDER GROWTH PACK →
            </Link>
          </div>

          {/* Enterprise Pack */}
          <div className="p-8 rounded-3xl bg-white border border-[#bfdbfe] shadow-sm flex flex-col justify-between hover:border-[#2563eb] hover:shadow-md transition-all">
            <div>
              <span className="text-xs font-bold tracking-wider text-slate-500 uppercase">Enterprise Scale</span>
              <div className="text-4xl sm:text-5xl font-black text-[#172554] mt-3 mb-1">$3,500</div>
              <p className="text-xs text-slate-500 mb-6 leading-relaxed">Full authority takeover with tier-1 media mentions</p>
              <ul className="space-y-3.5 text-xs text-slate-600 font-medium">
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#edf5fd] text-[#2563eb] flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span><strong className="text-[#172554]">15 High-Authority Links</strong></span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#edf5fd] text-[#2563eb] flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>Domain Rating <strong className="text-[#172554]">DR 75–90+</strong></span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#edf5fd] text-[#2563eb] flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>Forbes/TechCrunch Tier Outreach</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#edf5fd] text-[#2563eb] flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>Dedicated Outreach Strategist</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#edf5fd] text-[#2563eb] flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>Monthly Live Ranking Dashboard</span>
                </li>
              </ul>
            </div>
            <Link
              href="/contact-us"
              className="mt-8 block text-center py-3.5 rounded-full bg-[#172554] hover:bg-[#0f172a] text-white text-xs font-bold tracking-wider border border-transparent transition-all uppercase shadow-md cursor-pointer"
            >
              CUSTOM ENTERPRISE BRIEF →
            </Link>
          </div>
        </div>
      </section>

      {/* 5. FAQ SECTION */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 md:px-12 bg-white text-[#0f172a] overflow-hidden border-t border-[#bfdbfe]">
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          {/* Pill Tag */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-[#2563eb] text-xs font-bold uppercase tracking-wider mb-4">
            <span className="w-2 h-2 rounded-full bg-[#2563eb] animate-pulse" />
            <span>FAQ // QUICK ANSWERS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl text-[#172554] font-black tracking-tight uppercase mb-4 leading-none">
            FREQUENTLY ASKED QUESTIONS
          </h2>

          <p className="font-satoshi text-slate-600 text-sm sm:text-base max-w-2xl mx-auto mb-12 leading-relaxed font-normal">
            Find answers to the most common questions about Balaji Prime Media&apos;s guest posting platforms, editorial rules, lifetime warranties, and link building deliverables.
          </p>

          {/* 4 Category Filter Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto mb-12 text-left font-satoshi">
            {categoryCards.map((card) => {
              const isSelected = selectedCategory === card.key;
              return (
                <button
                  type="button"
                  key={card.key}
                  onClick={() => setSelectedCategory(isSelected ? null : card.key)}
                  className={`group relative flex items-center gap-4 p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "bg-[#edf5fd] border-[#2563eb] shadow-md"
                      : "bg-[#f8fafc] border-[#bfdbfe] hover:bg-white hover:border-[#2563eb]"
                  }`}
                >
                  {/* Icon */}
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                      isSelected
                        ? "bg-[#2563eb] border-[#2563eb] text-white"
                        : "bg-white border-[#bfdbfe] text-[#2563eb]"
                    }`}
                  >
                    {card.icon}
                  </div>

                  {/* Card Info */}
                  <div className="flex flex-col">
                    <span className="text-base sm:text-lg font-bold text-[#172554] group-hover:text-[#2563eb] transition-colors leading-tight uppercase">
                      {card.title}
                    </span>
                    <span className="text-xs text-slate-500 font-normal mt-0.5 flex items-center gap-2">
                      <span>{card.articles}</span>
                      {isSelected && (
                        <span className="text-[10px] text-white font-bold tracking-wider uppercase bg-[#2563eb] px-2 py-0.5 rounded-full">
                          ACTIVE FILTER
                        </span>
                      )}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Filter Pill Alert */}
          {selectedCategory && (
            <div className="flex items-center justify-center gap-3 mb-8 text-xs font-medium">
              <span className="text-slate-500">
                FILTER: <span className="text-[#172554] uppercase font-bold">{selectedCategory}</span>
              </span>
              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                className="text-[#2563eb] hover:underline cursor-pointer"
              >
                Clear Filter
              </button>
            </div>
          )}

          {/* Accordion Rows matching European FAQ Design */}
          <div className="max-w-3xl mx-auto space-y-3 sm:space-y-4 text-left">
            {filteredFaqs.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="border border-[#bfdbfe] rounded-2xl bg-white overflow-hidden transition-all shadow-xs hover:border-[#2563eb]"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left p-4 sm:p-6 text-base sm:text-lg font-bold text-[#172554] flex items-center justify-between gap-3 sm:gap-4 cursor-pointer hover:text-[#2563eb] transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span
                      className={`pr-2 transition-colors ${
                        isOpen ? "text-[#2563eb]" : "text-[#172554]"
                      }`}
                    >
                      {faq.q}
                    </span>

                    {/* Expand Indicator */}
                    <span className="text-lg sm:text-xl text-[#2563eb] shrink-0 font-bold">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 sm:px-6 sm:pb-6 border-t border-[#f1f5f9] text-xs sm:text-sm text-slate-600 leading-relaxed font-normal pt-3 sm:pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
