import React from "react";
import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Balaji Prime Media",
  description: "Learn how Balaji Prime Media collects, uses, and protects your personal and business information.",
  alternates: {
    canonical: "https://balajiprimemedia.in/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#f0f7ff] text-[#0f172a] flex flex-col font-satoshi selection:bg-[#5b9bd5] selection:text-white relative overflow-hidden">
      {/* Background Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#bfdbfe_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />

      {/* Top Navbar */}
      <div className="relative z-50 bg-white/95 backdrop-blur-md border-b border-[#dbeafe] shadow-xs">
        <Navbar />
      </div>

      <main className="flex-1 max-w-[1000px] mx-auto px-6 sm:px-12 pt-28 sm:pt-36 pb-20 relative z-10 w-full">
        <div className="mb-12 border-b border-[#bfdbfe] pb-8">
          <span className="text-xs font-bold tracking-[0.2em] text-[#2563eb] uppercase bg-[#edf5fd] px-3.5 py-1.5 rounded-full border border-[#bfdbfe] inline-block mb-3">
            LEGAL &amp; COMPLIANCE
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#172554] uppercase leading-none">
            PRIVACY POLICY
          </h1>
          <p className="text-xs font-medium text-slate-500 mt-3">
            Last Updated: November 1, 2026 • Balaji Prime Media
          </p>
        </div>

        <div className="space-y-10 text-sm leading-relaxed text-slate-700 font-normal">
          <section className="space-y-6 bg-white p-8 sm:p-10 rounded-2xl border border-[#bfdbfe] shadow-xs">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#172554] uppercase border-b border-[#e2e8f0] pb-3">
              DATA COLLECTION &amp; PROCESSING PRINCIPLES
            </h2>
            <div className="space-y-3">
              <h3 className="text-base font-bold uppercase text-[#172554]">1. Introduction</h3>
              <p>
                Welcome to <strong>Balaji Prime Media</strong> (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;). We provide search engine optimization, web development, content marketing, guest posting, and digital growth services to clients across the United States, United Kingdom, Europe, and globally.
              </p>
              <p>
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website at <a href="https://balajiprimemedia.in" className="text-[#2563eb] font-semibold hover:underline">https://balajiprimemedia.in</a> or use our services.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-base font-bold uppercase text-[#172554]">2. Information We Collect</h3>
              <p>We may collect information about you in a variety of ways:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                <li><strong>Contact &amp; Inbound Details:</strong> Name, work email address, company URL, phone number, and campaign requirements submitted via our inquiry or free audit forms.</li>
                <li><strong>Billing &amp; Invoice Information:</strong> Business name, tax registration or billing address when processing retainer agreements through secure payment processors (Stripe, PayPal, Wise, or Wire Transfer).</li>
                <li><strong>Technical &amp; Analytical Data:</strong> IP address, browser type, operating system, pages viewed, and referral URLs collected automatically through cookies and Google Analytics.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-base font-bold uppercase text-[#172554]">3. How We Use Your Information</h3>
              <p>We use the collected information strictly for legitimate business purposes:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                <li>To conduct comprehensive SEO audits and prepare customized organic growth proposals.</li>
                <li>To execute link-building placements, guest posts, and technical SEO optimizations.</li>
                <li>To communicate project milestones, monthly reporting, and invoice notifications.</li>
                <li>To safeguard against fraudulent inquiries and ensure website security.</li>
              </ul>
            </div>
          </section>

          <section className="space-y-6 bg-white p-8 sm:p-10 rounded-2xl border border-[#bfdbfe] shadow-xs">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#172554] uppercase border-b border-[#e2e8f0] pb-3">
              PRIVACY RIGHTS &amp; LEGAL COMPLIANCE
            </h2>
            <div className="space-y-3">
              <h3 className="text-base font-bold uppercase text-[#172554]">4. Data Sharing &amp; Third Parties</h3>
              <p>
                We do <strong>not</strong> sell, trade, or rent your personal information to third parties. We share data only with trusted service providers strictly necessary to execute our services:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                <li>Secure payment processors (Stripe, PayPal, Wise) for PCI-compliant invoice settlement.</li>
                <li>Infrastructure and analytics tools (Vercel, Google Analytics) for uptime and performance monitoring.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-base font-bold uppercase text-[#172554]">5. International Data Transfers (GDPR &amp; CCPA Compliance)</h3>
              <p>
                If you are accessing our site from the European Economic Area (EEA), the United Kingdom, or the United States, your information is processed in compliance with applicable data protection laws, including GDPR and CCPA. You have the right to request access, correction, or deletion of your personal data at any time.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-base font-bold uppercase text-[#172554]">6. Contact Our Data Protection Lead</h3>
              <p>
                If you have any questions or requests regarding this Privacy Policy or your personal information, please contact us at:
              </p>
              <div className="bg-[#edf5fd] p-6 rounded-xl border border-[#bfdbfe] space-y-1.5 text-xs">
                <p><strong className="text-[#172554] font-bold text-sm uppercase">Balaji Prime Media Data Office</strong></p>
                <p className="text-slate-600">Email: <a href="mailto:support@balajiprimemedia.in" className="text-[#2563eb] font-semibold hover:underline">support@balajiprimemedia.in</a></p>
                <p className="text-slate-600">Website: <a href="https://balajiprimemedia.in" className="text-[#2563eb] font-semibold hover:underline">https://balajiprimemedia.in</a></p>
                <p className="text-slate-600">Direct Support: +91 76908 68932</p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
