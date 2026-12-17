"use client";

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHeaderBackdrop, { HeaderVisualCard } from "../components/PageHeaderBackdrop";
import Link from "next/link";
import {
  Search,
  BookOpen,
  LifeBuoy,
  FileText,
  CreditCard,
  ShieldAlert,
  ArrowRight,
  ExternalLink,
  MessageCircle,
  Mail,
  CheckCircle2,
  Send,
} from "lucide-react";
import { buildWhatsAppEnquiryUrl, saveEnquiryAndOpenWhatsApp, trackWhatsAppServiceClick } from "@/lib/enquiry";

const SUPPORT_CATEGORIES = [
  {
    icon: BookOpen,
    title: "Campaign Onboarding",
    desc: "Kickoff workflows, asset handoffs, Google Search Console permissions, and initial roadmap setup.",
    articles: [
      "Granting delegated access to Google Search Console & GA4",
      "Setting up your private Slack channel with lead strategists",
      "Month 1 editorial outreach approval workflow",
    ],
  },
  {
    icon: FileText,
    title: "Reporting & Telemetry",
    desc: "How to interpret your 24/7 live Looker Studio telemetry and weekly metric digests.",
    articles: [
      "Accessing your private Google Looker Studio dashboard",
      "Understanding Ahrefs DR vs. Moz DA metrics",
      "Tracking indexed links & guest post live status",
    ],
  },
  {
    icon: CreditCard,
    title: "Billing & Invoices",
    desc: "Payment processing via Stripe, PayPal, Wise, Wire Transfer, and downloading official VAT invoices.",
    articles: [
      "Accessing the Client Portal for card & wire payments",
      "Requesting custom VAT or company invoice receipts",
      "Updating payment methods & billing schedules",
    ],
  },
  {
    icon: ShieldAlert,
    title: "Technical & Speed SLAs",
    desc: "Next.js performance SLAs, Core Web Vitals guarantees, and emergency uptime escalation.",
    articles: [
      "Submitting a critical bug or downtime ticket",
      "Core Web Vitals monitoring & weekly speed scores",
      "Automated backups & SSL certificate management",
    ],
  },
];

export default function HelpCenterPage() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [ticketName, setTicketName] = useState<string>("");
  const [ticketEmail, setTicketEmail] = useState<string>("");
  const [ticketSubject, setTicketSubject] = useState<string>("");
  const [ticketMessage, setTicketMessage] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSent, setIsSent] = useState<boolean>(false);

  const handleTicketSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketName || !ticketEmail || !ticketMessage) return;

    setIsSubmitting(true);
    try {
      await saveEnquiryAndOpenWhatsApp({
        type: "support_ticket",
        name: ticketName,
        email: ticketEmail,
        phone: "Support Center Ticket",
        service: `Support Request: ${ticketSubject || "General Inquiry"}`,
        message: ticketMessage,
        sourcePage: "/help-center",
        notes: `Subject: ${ticketSubject}`,
      });
      setIsSent(true);
    } catch {
      setIsSent(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredCategories = SUPPORT_CATEGORIES.filter((cat) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    const inTitle = cat.title.toLowerCase().includes(q);
    const inDesc = cat.desc.toLowerCase().includes(q);
    const inArticles = cat.articles.some((a) => a.toLowerCase().includes(q));
    return inTitle || inDesc || inArticles;
  });

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-[#0f172a] selection:bg-[#5b9bd5] selection:text-white font-satoshi">
      {/* Background Grid Pattern & Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(91, 155, 213,0.18),transparent_60%)] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-white-240 opacity-40 pointer-events-none" />

      {/* Top Navbar */}
      <div className="relative z-50">
        <Navbar />
      </div>

      {/* Hero Header */}
      <section className="relative z-10 w-full pt-24 sm:pt-28 pb-12 px-6 text-center border-b border-[#bfdbfe] overflow-hidden">
        <PageHeaderBackdrop imageSrc="/images/headers/help-center-header.jpg" variant="light" />
        <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center text-left">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-xs font-mono tracking-normal text-[#1d4ed8] font-bold mb-4">
              <LifeBuoy className="w-3.5 h-3.5 text-[#5b9bd5]" />
              <span>Knowledge Base &amp; Client Assistance</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0f172a] leading-[1.15] mb-3">
              Balaji Prime Media{" "}
              <span className="bg-gradient-to-r from-[#2563eb] via-[#0ea5e9] to-[#6366f1] bg-clip-text text-transparent">
                Help Center
              </span>
            </h1>
            <p className="text-[#475569] text-[13px] sm:text-[15px] max-w-2xl leading-relaxed">
              Find onboarding documentation, dashboard instructions, billing FAQs, and direct engineering escalation paths.
            </p>

            {/* Global Search */}
            <div className="mt-7 max-w-xl relative">
              <Search className="w-4 h-4 text-[#64748b] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search help topics (e.g. Looker Studio, GSC access, invoices)..."
                className="w-full pl-11 pr-4 py-3.5 text-xs sm:text-sm rounded-xl bg-white/90 border border-[#bfdbfe] focus:border-[#5b9bd5] focus:outline-none transition-all text-[#0f172a] placeholder-neutral-500 font-satoshi shadow-xs backdrop-blur-xs"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeaderVisualCard
              imageSrc="/images/headers/help-center-header.jpg"
              alt="Knowledge base and client assistance portal visual"
              badge="Support Knowledge Base"
              variant="light"
            />
          </div>
        </div>
      </section>

      {/* 4 Core Category Cards */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-10">
        <div className="mb-8">
          <span className="text-xs font-mono font-bold tracking-wide uppercase text-[#2563eb] block mb-1">
            Documentation Directory
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] leading-snug">
            Knowledge Base Categories
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-[4px] p-8 border border-[#bfdbfe] shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-10 h-10 rounded-[4px] bg-[#5b9bd5] text-white flex items-center justify-center shrink-0 shadow-[0_4px_14px_rgba(91, 155, 213,0.35)]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-base sm:text-[17px] tracking-tight text-[#0f172a]">
                      {cat.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#64748b] leading-relaxed mb-6 font-normal">
                    {cat.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#bfdbfe]">
                  <span className="font-bold text-xs tracking-normal uppercase text-[#64748b] block mb-3">
                    KEY GUIDES:
                  </span>
                  <ul className="space-y-2.5">
                    {cat.articles.map((art, aIdx) => (
                      <li key={aIdx}>
                        <Link
                          href="/contact-us"
                          className="text-xs font-mono text-[#475569] hover:text-[#5b9bd5] flex items-center justify-between group py-0.5 transition-colors"
                        >
                          <span>{art}</span>
                          <ArrowRight className="w-3 h-3 text-[#64748b] group-hover:text-[#5b9bd5] transition-transform group-hover:translate-x-1" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Fast Help Ticket Submission & Direct Channels */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-10">
        <div className="mb-8">
          <span className="text-xs font-mono font-bold tracking-wide uppercase text-[#1d4ed8] block mb-1">
            Priority Escalation
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] leading-snug">
            Direct Escalation &amp; Priority Ticket
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Direct Support Channels */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-8 border border-[#bfdbfe] shadow-lg space-y-6">
            <div>
              <span className="text-xs font-mono font-bold tracking-wide uppercase text-[#1d4ed8] block mb-1">
                Direct Escalation
              </span>
              <h3 className="text-base font-bold tracking-tight text-[#0f172a]">
                Live Client Support Channels
              </h3>
              <p className="text-xs text-[#64748b] mt-1 leading-relaxed font-mono">
                Operating across US, UK &amp; Australian business hours for enterprise SLA clients.
              </p>
            </div>

            <div className="space-y-3.5">
              {/* WhatsApp Card */}
              <a
                href={buildWhatsAppEnquiryUrl({
                  service: "Live Client Support",
                  sourcePage: "/help-center",
                })}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppServiceClick({
                    type: "whatsapp_click",
                    service: "Live Client Support",
                    sourcePage: "/help-center",
                  })
                }
                className="flex items-center gap-3.5 p-4 rounded-[4px] bg-[#edf5fd] border border-[#bfdbfe] hover:border-[#25D366] hover:bg-[#25D366]/10 transition-all group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-[4px] bg-[#25D366] text-white flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm tracking-normal uppercase text-[#0f172a] group-hover:text-[#25D366]">
                    WhatsApp Lead Support
                  </div>
                  <div className="text-xs text-[#64748b] font-mono">+91 76908 68932 (Under 5-min response)</div>
                </div>
              </a>

              {/* Email Card */}
              <a
                href="mailto:support@balajiprimemedia.in"
                className="flex items-center gap-3.5 p-4 rounded-[4px] bg-[#edf5fd] border border-[#bfdbfe] hover:border-[#EA4335] hover:bg-[#EA4335]/10 transition-all group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-[4px] bg-[#EA4335] text-white flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm tracking-normal uppercase text-[#0f172a] group-hover:text-[#EA4335]">
                    Email Desk
                  </div>
                  <div className="text-xs text-[#64748b] font-mono">support@balajiprimemedia.in</div>
                </div>
              </a>

              {/* Client Portal Card */}
              <Link
                href="/pay"
                className="flex items-center gap-3.5 p-4 rounded-[4px] bg-[#edf5fd] border border-[#bfdbfe] hover:border-[#5b9bd5] hover:bg-[#5b9bd5]/10 transition-all group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-[4px] bg-[#5b9bd5] text-white flex items-center justify-center shrink-0">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm tracking-normal uppercase text-[#0f172a] group-hover:text-[#5b9bd5]">
                    Client Portal &amp; Invoices
                  </div>
                  <div className="text-xs text-[#64748b] font-mono">Manage retainers, receipts &amp; payments</div>
                </div>
              </Link>
            </div>
          </div>

          {/* Right: Submit Support Ticket Form */}
          <div className="lg:col-span-7 bg-white rounded-[4px] p-8 border border-[#bfdbfe] shadow-lg">
            <span className="font-bold text-xs tracking-[0.2em] uppercase text-[#5b9bd5] block mb-1">
              // TICKET SUBMISSION
            </span>
            <h3 className="font-bold text-lg sm:text-xl tracking-tight text-[#0f172a] mb-1">
              Submit a Support Request
            </h3>
            <p className="text-xs text-[#64748b] mb-6 font-mono">
              Fill out this ticket and our engineering or campaign strategist will reply within 2 hours.
            </p>

            {isSent ? (
              <div className="text-center py-10 space-y-3">
                <div className="w-12 h-12 rounded-[4px] bg-[#5b9bd5]/20 text-[#5b9bd5] border border-[#5b9bd5]/40 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-lg tracking-tight text-[#0f172a]">Support Ticket Created!</h4>
                <p className="text-xs text-[#475569] max-w-sm mx-auto font-mono">
                  We have logged your ticket in our priority queue. A strategist will contact you via email shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsSent(false);
                    setTicketMessage("");
                  }}
                  className="mt-3 font-bold text-xs tracking-normal uppercase text-[#5b9bd5] hover:text-[#0f172a] cursor-pointer transition-colors"
                >
                  SUBMIT ANOTHER REQUEST →
                </button>
              </div>
            ) : (
              <form onSubmit={handleTicketSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-xs tracking-normal text-[#475569] uppercase mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={ticketName}
                      onChange={(e) => setTicketName(e.target.value)}
                      placeholder="e.g. Jordan Smith"
                      className="w-full px-4 py-3 text-xs sm:text-sm rounded-[4px] bg-[#edf5fd] border border-[#bfdbfe] focus:outline-none focus:border-[#5b9bd5] text-[#0f172a] placeholder-neutral-500 font-satoshi shadow-xs"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-xs tracking-normal text-[#475569] uppercase mb-1">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={ticketEmail}
                      onChange={(e) => setTicketEmail(e.target.value)}
                      placeholder="jordan@company.com"
                      className="w-full px-4 py-3 text-xs sm:text-sm rounded-[4px] bg-[#edf5fd] border border-[#bfdbfe] focus:outline-none focus:border-[#5b9bd5] text-[#0f172a] placeholder-neutral-500 font-satoshi shadow-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-xs tracking-normal text-[#475569] uppercase mb-1">
                    Subject / Topic
                  </label>
                  <input
                    type="text"
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                    placeholder="e.g. Looker Studio dashboard access or link indexing question"
                    className="w-full px-4 py-3 text-xs sm:text-sm rounded-[4px] bg-[#edf5fd] border border-[#bfdbfe] focus:outline-none focus:border-[#5b9bd5] text-[#0f172a] placeholder-neutral-500 font-satoshi shadow-xs"
                  />
                </div>

                <div>
                  <label className="block font-bold text-xs tracking-normal text-[#475569] uppercase mb-1">
                    Issue Details / Description *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={ticketMessage}
                    onChange={(e) => setTicketMessage(e.target.value)}
                    placeholder="Provide website domain, specific question, or description of assistance needed..."
                    className="w-full px-4 py-3 text-xs sm:text-sm rounded-[4px] bg-[#edf5fd] border border-[#bfdbfe] focus:outline-none focus:border-[#5b9bd5] text-[#0f172a] placeholder-neutral-500 font-satoshi shadow-xs"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-[4px] bg-[#5b9bd5] hover:bg-[#428bca] text-white font-bold text-base tracking-normal uppercase transition-all shadow-[0_10px_25px_rgba(91, 155, 213,0.35)] flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Submitting ticket...</span>
                  ) : (
                    <>
                      <span>SUBMIT PRIORITY TICKET →</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}
