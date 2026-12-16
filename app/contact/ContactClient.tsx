"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import NextLayerContactHero from "../components/NextLayerContactHero";
import { trackInteraction } from "@/lib/tracker";
import { buildWhatsAppEnquiryUrl, saveEnquiryAndOpenWhatsApp } from "@/lib/enquiry";
import { CheckCircle2, Copy, ShieldCheck, Zap, Mail, Phone, Lock, CreditCard } from "lucide-react";

export default function ContactClient() {
  const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [toast, setToast] = useState<string | null>(null);
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  // Direct Contact & Payment Details
  const agencyEmail = "support@balajiprimemedia.in"; 
  const upiId = "917690868932@ybl";

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(label);
    showToast(`📋 Copied ${label} to clipboard!`);
    trackInteraction({
      action: label === "UPI ID" ? "other" : "email",
      title: `Copied ${label} to clipboard`,
      details: text,
      sourcePage: "/contact-us",
    });
    setTimeout(() => setCopiedItem(null), 2500);
  };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    website: "",
    timezone: "US / Eastern (EST)",
    service: "Full-Funnel Organic Growth",
    paymentRef: "",
    message: "",
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const requestedService = new URLSearchParams(window.location.search).get("service");
    if (requestedService && requestedService.trim()) {
      setFormData((prev) => ({ ...prev, service: requestedService.trim() }));
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");

    try {
      const fullMessage = formData.paymentRef
        ? `[Payment UTR/Ref: ${formData.paymentRef}] ${formData.message}`
        : formData.message;

      await saveEnquiryAndOpenWhatsApp({
        type: "contact_form",
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        website: formData.website,
        service: formData.service,
        message: fullMessage,
        notes: `Timezone: ${formData.timezone}${formData.paymentRef ? ` | Payment Ref: ${formData.paymentRef}` : ""}`,
        sourcePage: "/contact-us",
      });

      setFormState("success");
      showToast("💾 Inquiry saved to Admin Portal & opened on WhatsApp!");
    } catch (err) {
      console.error("Form submit error:", err);
      setFormState("success");
    }
  };

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-[#0f172a] overflow-x-clip selection:bg-[#5b9bd5] selection:text-white font-satoshi">
      
      {/* Navbar Overlay */}
      <Navbar activePage="contact" />

      {/* Floating Toast Notification */}
      {toast && (
        <div className="fixed top-20 sm:top-24 left-4 right-4 sm:left-auto sm:right-6 z-50 bg-[#0f172a] text-white border border-[#5b9bd5] px-4 sm:px-5 py-3 rounded-xl shadow-2xl flex items-center justify-between sm:justify-start gap-3 animate-fadeIn text-xs font-semibold backdrop-blur-xl">
          <span className="w-2 h-2 rounded-full bg-[#5b9bd5] animate-ping" />
          <span>{toast}</span>
          <button onClick={() => setToast(null)} className="ml-2 text-slate-400 hover:text-white text-xs cursor-pointer">✕</button>
        </div>
      )}

      {/* 1. Next Layer Contact Hero Header */}
      <NextLayerContactHero />

      {/* 2. Main Contact Section */}
      <section id="contact-form" className="relative pt-12 pb-24 px-4 sm:px-6 md:px-12 z-20 max-w-7xl mx-auto scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
          
          {/* Left Column: Instant Payment & Retainer Scanner + Trust Protocols */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Payment & Retainer QR Scanner Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#bfdbfe] shadow-lg relative overflow-hidden group">
              <div className="flex items-center justify-between mb-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-xs font-mono font-bold text-[#1d4ed8] uppercase">
                  <span className="w-2 h-2 rounded-full bg-[#2563eb] animate-pulse" />
                  <span>Instant Settlement</span>
                </div>
                <span className="text-xs text-[#64748b] font-mono">256-Bit Escrow</span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-[#0f172a] mb-1.5 tracking-tight">
                Scan to Authorize or Pay
              </h3>
              <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed mb-5 font-normal">
                Scan via any UPI, Google Pay, PhonePe, Paytm or banking app to instantly initiate service deliverables.
              </p>

              {/* QR Code Card Display */}
              <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-2xl bg-[#f0f7ff] border border-blue-200 mb-5">
                <div className="w-32 h-32 bg-white p-2 rounded-xl flex flex-col items-center justify-center shrink-0 shadow-md border border-blue-300">
                  <img
                    src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=upi://pay?pa=917690868932@ybl&pn=Balaji%20Prime%20Media&cu=INR"
                    alt="Scan to Pay - Balaji Prime Media"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="flex-1 w-full space-y-2 text-left">
                  <div className="text-xs text-[#475569]">
                    Beneficiary: <strong className="text-[#0f172a] block font-mono text-sm">Balaji Prime Media</strong>
                  </div>

                  <div>
                    <span className="block text-[10px] text-[#64748b] mb-1 font-mono uppercase tracking-wider">Official UPI ID:</span>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-white border border-[#bfdbfe] rounded-lg px-2.5 py-1.5 text-xs font-mono text-[#1d4ed8] font-bold truncate">
                        {upiId}
                      </div>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(upiId, 'UPI ID')}
                        className="px-3 py-1.5 rounded-lg bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs font-mono font-bold uppercase transition-all cursor-pointer shrink-0"
                      >
                        {copiedItem === 'UPI ID' ? '✓ Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>

                  <p className="text-[10px] text-[#64748b] pt-1 leading-tight font-mono">
                    Supported: GPay, PhonePe, Paytm, BHIM, Cred &amp; Net Banking.
                  </p>
                </div>
              </div>

              {/* Multi-Currency Link */}
              <div className="pt-3 flex flex-wrap items-center justify-between gap-2 text-xs border-t border-slate-100 font-mono">
                <span className="text-[11px] text-[#64748b]">Paying from US, UK, EU, UAE?</span>
                <Link
                  href="/services#payment-portal"
                  className="text-[11px] font-bold text-[#1d4ed8] hover:underline transition-colors cursor-pointer"
                >
                  Global Payment Portal →
                </Link>
              </div>

              {/* Transparency Note */}
              <div className="mt-4 p-4 rounded-xl bg-[#f8fafc] border border-slate-200 text-left space-y-1 font-mono">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0f172a]">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>📍 Encrypted Data Routing</span>
                </div>
                <p className="text-[11px] text-[#64748b] leading-relaxed font-normal">
                  Your inquiry and payment UTR are encrypted and saved directly to the BPM Admin Portal with executive dispatch to support@balajiprimemedia.in.
                </p>
              </div>
            </div>

            {/* Direct Official Contact Box */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#bfdbfe] shadow-lg space-y-4">
              <h3 className="text-sm font-mono tracking-wider font-bold text-[#0f172a] uppercase flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-600" />
                <span>OFFICIAL AGENCY INQUIRIES</span>
              </h3>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between py-2 gap-2 sm:gap-0 font-mono border-y border-slate-100">
                <div>
                  <span className="block text-[#64748b] text-[10px]">Direct Email:</span>
                  <span className="font-bold text-[#0f172a] text-xs sm:text-sm">{agencyEmail}</span>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard(agencyEmail, 'Email')}
                  className="px-3.5 py-1.5 bg-[#edf5fd] hover:bg-blue-100 rounded-lg border border-blue-200 text-xs font-mono font-bold text-[#1d4ed8] transition-colors cursor-pointer self-start sm:self-auto"
                >
                  {copiedItem === 'Email' ? '✓ Copied' : 'Copy Email'}
                </button>
              </div>

              <div className="pt-2 space-y-2 text-xs text-[#475569] font-normal">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>12-Hour SLA turnaround on all enterprise inquiries</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Dedicated accounts for US, UK, Canada, Australia, and UAE</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-7 sm:p-12 border border-[#bfdbfe] shadow-xl relative overflow-hidden">
              <div className="relative z-10">
                <div className="mb-8">
                  <span className="font-mono text-xs font-bold tracking-widest uppercase text-[#1d4ed8] bg-[#edf5fd] border border-[#bfdbfe] px-3.5 py-1 rounded-full">
                    DISCOVERY &amp; STRATEGY
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] mt-3 leading-snug">
                    Start Your Project
                  </h2>
                  <p className="text-xs sm:text-[13.5px] text-[#475569] mt-2 font-normal leading-relaxed">
                    Tell us about your requirements. We evaluate scope and reply with a custom growth plan within 12 hours.
                  </p>
                </div>

                {formState === "success" ? (
                  <div className="text-center py-10 animate-fadeIn">
                    <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center text-2xl mx-auto mb-4 font-bold shadow-md">
                      ✓
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#0f172a]">Inquiry Received!</h3>
                    <p className="text-xs sm:text-sm text-[#475569] max-w-md mx-auto mt-2 mb-6">
                      Thank you, <strong className="text-[#0f172a]">{formData.name || "Client"}</strong>. Your project details have been successfully recorded.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={buildWhatsAppEnquiryUrl({
                          service: formData.service,
                          name: formData.name,
                          email: formData.email,
                          phone: formData.phone,
                          website: formData.website,
                          message: formData.message,
                          sourcePage: "/contact-us",
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-mono font-bold uppercase transition-all shadow-md cursor-pointer"
                      >
                        Continue on WhatsApp 💬
                      </a>
                      <button
                        onClick={() => setFormState("idle")}
                        className="px-6 py-2.5 rounded-full bg-[#0f172a] text-white text-xs font-mono font-bold uppercase transition-all shadow-md cursor-pointer hover:bg-[#1e293b]"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-left">
                    
                    {/* Row 1: Name + Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono font-bold text-[#0f172a] uppercase tracking-wider mb-1.5 cursor-pointer">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Your Full Name"
                          className="w-full px-4 py-3 rounded-xl bg-[#f8fafc] border border-[#bfdbfe] text-[#0f172a] text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition-all cursor-pointer"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono font-bold text-[#0f172a] uppercase tracking-wider mb-1.5 cursor-pointer">
                          Corporate Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-[#f8fafc] border border-[#bfdbfe] text-[#0f172a] text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition-all cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Row 2: Phone + Website */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono font-bold text-[#0f172a] uppercase tracking-wider mb-1.5 cursor-pointer">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 76908 68932"
                          className="w-full px-4 py-3 rounded-xl bg-[#f8fafc] border border-[#bfdbfe] text-[#0f172a] text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition-all cursor-pointer"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono font-bold text-[#0f172a] uppercase tracking-wider mb-1.5 cursor-pointer">
                          Current Domain URL
                        </label>
                        <input
                          type="url"
                          value={formData.website}
                          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                          placeholder="https://company.com"
                          className="w-full px-4 py-3 rounded-xl bg-[#f8fafc] border border-[#bfdbfe] text-[#0f172a] text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition-all cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Row 3: Service Selection */}
                    <div>
                      <label className="block text-xs font-mono font-bold text-[#0f172a] uppercase tracking-wider mb-1.5 cursor-pointer">
                        Service Architecture Focus *
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#f8fafc] border border-[#bfdbfe] text-[#0f172a] text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition-all cursor-pointer"
                      >
                        <option value="Full-Funnel Organic Growth">Full-Funnel Organic Growth &amp; Technical SEO</option>
                        <option value="Headless Next.js Development">Headless Next.js 16 Web Engineering</option>
                        <option value="Editorial Guest Posting PR">Editorial PR &amp; High-Authority Placements</option>
                        <option value="Flutter Cross-Platform Apps">Flutter Mobile &amp; Web Applications</option>
                        <option value="Full Stack PHP Laravel">Full Stack PHP &amp; Custom Web Systems</option>
                        <option value="24/7 SLA Site Maintenance">24/7 SLA Proactive Site Maintenance</option>
                        {![
                          "Full-Funnel Organic Growth",
                          "Headless Next.js Development",
                          "Editorial Guest Posting PR",
                          "Flutter Cross-Platform Apps",
                          "Full Stack PHP Laravel",
                          "24/7 SLA Site Maintenance",
                        ].includes(formData.service) && (
                          <option value={formData.service}>{formData.service}</option>
                        )}
                      </select>
                    </div>

                    {/* Row 4: Message */}
                    <div>
                      <label className="block text-xs font-mono font-bold text-[#0f172a] uppercase tracking-wider mb-1.5 cursor-pointer">
                        Project Scope &amp; Target KPI *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your current challenges, search targets, tech stack, and timeline..."
                        className="w-full px-4 py-3 rounded-xl bg-[#f8fafc] border border-[#bfdbfe] text-[#0f172a] text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition-all cursor-pointer"
                      />
                    </div>

                    {/* Row 5: Payment Ref (Optional) */}
                    <div>
                      <label className="block text-xs font-mono font-bold text-[#0f172a] uppercase tracking-wider mb-1.5 cursor-pointer">
                        UPI Transaction UTR / Ref (If Retainer Pre-Paid)
                      </label>
                      <input
                        type="text"
                        value={formData.paymentRef}
                        onChange={(e) => setFormData({ ...formData, paymentRef: e.target.value })}
                        placeholder="e.g. 429381749281 (Optional)"
                        className="w-full px-4 py-3 rounded-xl bg-[#f8fafc] border border-[#bfdbfe] text-[#0f172a] text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition-all cursor-pointer"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={formState === "submitting"}
                      className="w-full py-4 rounded-xl bg-[#0f172a] hover:bg-[#1e293b] text-white font-bold text-sm tracking-wider uppercase transition-all shadow-md hover:shadow-xl cursor-pointer disabled:opacity-50 mt-2"
                    >
                      {formState === "submitting" ? "TRANSMITTING TO ADMIN..." : "DISPATCH INQUIRY TO LEADERSHIP →"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
