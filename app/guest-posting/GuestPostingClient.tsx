"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import GuestPostMarketplace from "../components/GuestPostMarketplace";
import EditorialPrHero from "../components/EditorialPrHero";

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
    q: "How does your editorial PR process work?",
    a: "We pitch relevant contributed articles, founder interviews, and industry commentary to real publications. Publications retain full editorial discretion over link attributes and use rel='sponsored' or rel='nofollow' for paid/sponsored features in line with Google Search Essentials.",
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
    <div className="min-h-screen bg-[#EAF3FA] text-[#020C21] selection:bg-[#4A78B0] selection:text-white font-satoshi antialiased">
      {/* Navbar */}
      <Navbar activePage="guest-posting" />

      {/* 1. Editorial Digital PR Hero */}
      <EditorialPrHero />

      {/* 2. Curated Editorial Overview Banner */}
      <section className="relative w-full py-16 sm:py-20 px-4 sm:px-6 md:px-12 text-center bg-[#EAF3FA] border-b border-white/80">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/80 border border-white/85 text-xs font-mono tracking-wider text-[#4A78B0] font-bold mb-4 backdrop-blur-md shadow-[0_2px_10px_rgba(28,52,92,0.05)]">
            <span className="w-2 h-2 rounded-full bg-[#4A78B0] animate-pulse" />
            <span>WHITE-HAT EDITORIAL PR &amp; MEDIA OUTREACH</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#020C21] tracking-tight uppercase leading-none mb-4">
            DIGITAL PR &amp; BRAND FEATURES ON{" "}
            <span className="text-[#4A78B0]">
              VETTED INDUSTRY PUBLICATIONS
            </span>
          </h2>
          <p className="font-satoshi text-[#4D5B77] text-sm sm:text-base max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
            Zero PBNs. Zero guaranteed do-follow link schemes. Genuine editorial pitching and brand storytelling aligned with Google&apos;s Search Essentials and spam policies.
          </p>

          {/* Feature Pill Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
            <div className="p-5 sm:p-6 rounded-2xl bg-white/85 backdrop-blur-md border border-white/85 shadow-[0_12px_30px_rgba(28,52,92,0.06)]">
              <div className="text-[#4A78B0] font-extrabold text-xl sm:text-2xl tracking-tight">Editorial</div>
              <div className="text-xs font-mono tracking-wider text-[#020C21] font-bold uppercase mt-1">Policy Compliant</div>
              <div className="text-xs text-[#59627E] mt-1 font-satoshi">Proper rel=&quot;sponsored&quot; disclosures</div>
            </div>
            <div className="p-5 sm:p-6 rounded-2xl bg-white/85 backdrop-blur-md border border-white/85 shadow-[0_12px_30px_rgba(28,52,92,0.06)]">
              <div className="text-[#4A78B0] font-extrabold text-xl sm:text-2xl tracking-tight">Vetted Media</div>
              <div className="text-xs font-mono tracking-wider text-[#020C21] font-bold uppercase mt-1">Editorial Standards</div>
              <div className="text-xs text-[#59627E] mt-1 font-satoshi">Real industry &amp; regional sites</div>
            </div>
            <div className="p-5 sm:p-6 rounded-2xl bg-white/85 backdrop-blur-md border border-white/85 shadow-[0_12px_30px_rgba(28,52,92,0.06)]">
              <div className="text-[#4A78B0] font-extrabold text-xl sm:text-2xl tracking-tight">Real Readers</div>
              <div className="text-xs font-mono tracking-wider text-[#020C21] font-bold uppercase mt-1">Brand Visibility</div>
              <div className="text-xs text-[#59627E] mt-1 font-satoshi">Referral traffic &amp; trust</div>
            </div>
            <div className="p-5 sm:p-6 rounded-2xl bg-white/85 backdrop-blur-md border border-white/85 shadow-[0_12px_30px_rgba(28,52,92,0.06)]">
              <div className="text-[#4A78B0] font-extrabold text-xl sm:text-2xl tracking-tight">Human Written</div>
              <div className="text-xs font-mono tracking-wider text-[#020C21] font-bold uppercase mt-1">Original Drafts</div>
              <div className="text-xs text-[#59627E] mt-1 font-satoshi">1,000+ words per article</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Advanced 40,000+ Publisher Inventory & Filtering Marketplace Section */}
      <GuestPostMarketplace />

      {/* 4. Packages / Pricing Tier (Crystal Glass Theme) */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto border-t border-white/80">
        <div className="text-center mb-14 sm:mb-16">
          <span className="font-mono text-xs sm:text-sm tracking-widest text-[#4A78B0] font-bold uppercase block mb-2">
            Pricing Tiers
          </span>
          <h3 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#020C21] tracking-tight uppercase">
            TRANSPARENT DIGITAL PR &amp; EDITORIAL TIERS
          </h3>
          <p className="font-satoshi text-[#4D5B77] text-sm sm:text-base mt-2 max-w-xl mx-auto leading-relaxed">
            All tiers include dedicated topic research, manual journalist and editor pitching, and transparent reporting adhering to Google Search Essentials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Starter Pack */}
          <div className="p-8 rounded-3xl bg-white/85 backdrop-blur-md border border-white/85 shadow-[0_14px_34px_rgba(28,52,92,0.06)] flex flex-col justify-between hover:-translate-y-0.5 transition-all">
            <div>
              <span className="font-mono text-xs tracking-widest text-[#59627E] font-bold uppercase">Starter Pack</span>
              <div className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#020C21] mt-3 mb-1">$750</div>
              <p className="font-satoshi text-xs text-[#59627E] mb-6 leading-relaxed">Perfect for niche websites and initial keyword tests</p>
              <ul className="space-y-3.5 text-xs text-[#4D5B77] font-satoshi">
                <li className="flex items-center gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-[#4A78B0]/15 text-[#4A78B0] flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span><strong className="text-[#020C21]">3 Editorial Placements</strong></span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-[#4A78B0]/15 text-[#4A78B0] flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>Domain Rating <strong className="text-[#020C21]">DR 50–65+</strong></span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-[#4A78B0]/15 text-[#4A78B0] flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>1,000+ Word Native Articles</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-[#4A78B0]/15 text-[#4A78B0] flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>Google Search Essentials Compliant</span>
                </li>
              </ul>
            </div>
            <Link
              href="/contact-us"
              className="mt-8 block text-center py-3.5 rounded-full bg-[#E6EDF6] hover:bg-[#DDE4EE] text-[#020C21] font-bold text-xs tracking-wider transition-all uppercase"
            >
              ORDER STARTER PACK →
            </Link>
          </div>

          {/* Growth Pack (Featured) */}
          <div className="p-8 rounded-3xl bg-white/95 backdrop-blur-md border-2 border-[#4A78B0] shadow-[0_18px_40px_rgba(28,52,92,0.10)] flex flex-col justify-between relative transition-all">
            <span className="absolute -top-3.5 right-6 px-3.5 py-1 bg-[#0F1B31] text-white text-[11px] font-mono font-bold tracking-widest uppercase rounded-full shadow-xs">
              MOST POPULAR
            </span>
            <div>
              <span className="font-mono text-xs tracking-widest text-[#4A78B0] font-bold uppercase">Authority Growth</span>
              <div className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#020C21] mt-3 mb-1">$1,650</div>
              <p className="font-satoshi text-xs text-[#59627E] mb-6 leading-relaxed">Designed for scaleups competing in high-CPC niches</p>
              <ul className="space-y-3.5 text-xs text-[#4D5B77] font-satoshi">
                <li className="flex items-center gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-[#4A78B0] text-white flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span><strong className="text-[#020C21]">7 Editorial Placements</strong></span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-[#4A78B0] text-white flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>Domain Rating <strong className="text-[#020C21]">DR 65–80+</strong></span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-[#4A78B0] text-white flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>1,200+ Word In-Depth Articles</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-[#4A78B0] text-white flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>Brand Story &amp; Author Bio Alignment</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-[#4A78B0] text-white flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>Google Search Essentials Compliant</span>
                </li>
              </ul>
            </div>
            <Link
              href="/contact-us"
              className="mt-8 block text-center py-3.5 rounded-full bg-[#0F1B31] hover:bg-[#1A2B45] text-white font-bold text-xs tracking-wider transition-all shadow-[0_10px_24px_rgba(11,26,50,0.18)] uppercase"
            >
              ORDER GROWTH PACK →
            </Link>
          </div>

          {/* Enterprise Pack */}
          <div className="p-8 rounded-3xl bg-white/85 backdrop-blur-md border border-white/85 shadow-[0_14px_34px_rgba(28,52,92,0.06)] flex flex-col justify-between hover:-translate-y-0.5 transition-all">
            <div>
              <span className="font-mono text-xs tracking-widest text-[#59627E] font-bold uppercase">Enterprise Scale</span>
              <div className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#020C21] mt-3 mb-1">$3,500</div>
              <p className="font-satoshi text-xs text-[#59627E] mb-6 leading-relaxed">Full authority takeover with tier-1 media mentions</p>
              <ul className="space-y-3.5 text-xs text-[#4D5B77] font-satoshi">
                <li className="flex items-center gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-[#4A78B0]/15 text-[#4A78B0] flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span><strong className="text-[#020C21]">15 Editorial PR Campaigns</strong></span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-[#4A78B0]/15 text-[#4A78B0] flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>Vetted Industry &amp; Regional Media</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-[#4A78B0]/15 text-[#4A78B0] flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>Journalist &amp; Podcast Pitching</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-[#4A78B0]/15 text-[#4A78B0] flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>Dedicated Outreach Strategist</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-4 h-4 rounded-full bg-[#4A78B0]/15 text-[#4A78B0] flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                  <span>Monthly Live Ranking Dashboard</span>
                </li>
              </ul>
            </div>
            <Link
              href="/contact-us"
              className="mt-8 block text-center py-3.5 rounded-full bg-[#E6EDF6] hover:bg-[#DDE4EE] text-[#020C21] font-bold text-xs tracking-wider transition-all uppercase"
            >
              CUSTOM ENTERPRISE BRIEF →
            </Link>
          </div>
        </div>
      </section>

      {/* 5. FAQ SECTION (Crystal Glass Theme) */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 md:px-12 bg-[#EAF3FA] text-[#020C21] overflow-hidden border-t border-white/80">
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          {/* Pill Tag */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/80 border border-white/85 text-[#4A78B0] font-bold text-xs font-mono tracking-wider uppercase mb-4 backdrop-blur-md shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#4A78B0] animate-pulse" />
            <span>FAQ // QUICK ANSWERS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#020C21] tracking-tight uppercase mb-4 leading-none">
            FREQUENTLY ASKED QUESTIONS
          </h2>

          <p className="font-satoshi text-[#4D5B77] text-sm sm:text-base max-w-2xl mx-auto mb-12 leading-relaxed font-normal">
            Find answers to common questions about Balaji Prime Media&apos;s editorial digital PR process, publication vetting, disclosure standards, and deliverables.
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
                  className={`group relative flex items-center gap-4 p-4 rounded-2xl border backdrop-blur-md transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "border-[#4A78B0] bg-white shadow-md"
                      : "bg-white/80 border-white/85 hover:border-[#4A78B0]/60 hover:bg-white shadow-xs"
                  }`}
                >
                  {/* Icon Box */}
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-all ${
                      isSelected
                        ? "bg-[#0F1B31] text-white"
                        : "bg-[#E6EDF6] text-[#4A78B0]"
                    }`}
                  >
                    {card.icon}
                  </div>

                  {/* Card Info */}
                  <div className="flex flex-col">
                    <span className="font-bold text-base sm:text-lg tracking-tight text-[#020C21] group-hover:text-[#4A78B0] transition-colors leading-tight">
                      {card.title}
                    </span>
                    <span className="text-xs text-[#59627E] font-normal mt-0.5 flex items-center gap-2">
                      <span>{card.articles}</span>
                      {isSelected && (
                        <span className="text-[10px] text-white font-mono tracking-wider uppercase bg-[#0F1B31] px-2.5 py-0.5 rounded-full">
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
            <div className="flex items-center justify-center gap-3 mb-8 text-xs font-mono">
              <span className="text-[#59627E]">
                FILTER: <span className="text-[#020C21] uppercase font-bold">{selectedCategory}</span>
              </span>
              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                className="text-[#4A78B0] hover:text-[#020C21] font-bold underline cursor-pointer"
              >
                Clear Filter
              </button>
            </div>
          )}

          {/* Accordion Rows */}
          <div className="max-w-3xl mx-auto space-y-3 sm:space-y-4 text-left">
            {filteredFaqs.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="border border-white/85 rounded-2xl bg-white/85 backdrop-blur-md overflow-hidden transition-all hover:border-[#4A78B0]/50 shadow-[0_8px_24px_rgba(28,52,92,0.04)]"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left p-4 sm:p-6 font-bold text-base sm:text-lg text-[#020C21] flex items-center justify-between gap-3 sm:gap-4 cursor-pointer hover:text-[#4A78B0] transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span
                      className={`pr-2 transition-colors ${
                        isOpen ? "text-[#4A78B0]" : "text-[#020C21]"
                      }`}
                    >
                      {faq.q}
                    </span>

                    {/* Expand Indicator */}
                    <span className="text-lg sm:text-xl text-[#4A78B0] shrink-0 font-mono font-bold">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 sm:px-6 sm:pb-6 border-t border-[#DDE4EE] text-xs sm:text-sm text-[#4D5B77] leading-relaxed font-normal font-satoshi pt-3 sm:pt-4">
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
