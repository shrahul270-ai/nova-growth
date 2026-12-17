import React from "react";
import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHeaderBackdrop, { HeaderVisualCard } from "../components/PageHeaderBackdrop";

export const metadata: Metadata = {
  title: "Privacy Policy | Balaji Prime Media",
  description: "Learn how Balaji Prime Media collects, uses, and protects your personal and business information.",
  alternates: {
    canonical: "https://balajiprimemedia.in/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#475569] flex flex-col font-satoshi selection:bg-[#5b9bd5] selection:text-white relative overflow-hidden">
      {/* Background Grid Pattern & Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(91, 155, 213,0.18),transparent_60%)] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-white-240 opacity-40 pointer-events-none" />

      {/* Top Navbar */}
      <div className="relative z-50">
        <Navbar />
      </div>

      {/* Hero Header */}
      <section className="relative z-10 w-full pt-24 sm:pt-28 pb-10 px-6 sm:px-12 border-b border-[#bfdbfe] overflow-hidden">
        <PageHeaderBackdrop imageSrc="/images/headers/pay-header.jpg" variant="light" />
        <div className="relative z-10 max-w-[1000px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-mono font-bold tracking-wide text-[#1d4ed8] uppercase block mb-2">
              Legal &amp; Compliance
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0f172a] leading-[1.15]">
              Privacy{" "}
              <span className="bg-gradient-to-r from-[#2563eb] via-[#0ea5e9] to-[#6366f1] bg-clip-text text-transparent">
                Policy
              </span>
            </h1>
            <p className="text-xs font-mono text-[#64748b] mt-3">
              Last Updated: November 1, 2026 • Balaji Prime Media
            </p>
          </div>
          <div className="lg:col-span-5">
            <HeaderVisualCard
              imageSrc="/images/headers/pay-header.jpg"
              alt="Data governance and privacy security shield"
              badge="GDPR & CCPA Compliant"
              variant="light"
            />
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-[1000px] mx-auto px-6 sm:px-12 pt-10 pb-14 relative z-10 w-full">

        <div className="space-y-8 text-[13.5px] leading-relaxed text-[#475569] font-normal">
          <section className="space-y-5">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] border-b border-[#bfdbfe] pb-3">
              Data Collection &amp; Processing Principles
            </h2>
            <div className="space-y-2.5">
              <h3 className="text-base font-bold tracking-tight text-[#0f172a]">1. Introduction</h3>
              <p>
                Welcome to <strong>Balaji Prime Media</strong> (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;). We provide search engine optimization, web development, content marketing, guest posting, and digital growth services to clients across the United States, United Kingdom, Europe, and globally.
              </p>
              <p>
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website at <a href="https://balajiprimemedia.in" className="text-[#5b9bd5] hover:underline">https://balajiprimemedia.in</a> or use our services.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-base tracking-tight text-[#0f172a]">2. Information We Collect</h3>
              <p>We may collect information about you in a variety of ways:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-[#475569]">
                <li><strong>Contact &amp; Inbound Details:</strong> Name, work email address, company URL, phone number, and campaign requirements submitted via our inquiry or free audit forms.</li>
                <li><strong>Billing &amp; Invoice Information:</strong> Business name, tax registration or billing address when processing retainer agreements through secure payment processors (Stripe, PayPal, Wise, or Wire Transfer).</li>
                <li><strong>Technical &amp; Analytical Data:</strong> IP address, browser type, operating system, pages viewed, and referral URLs collected automatically through cookies and Google Analytics.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-base tracking-tight text-[#0f172a]">3. How We Use Your Information</h3>
              <p>We use the collected information strictly for legitimate business purposes:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-[#475569]">
                <li>To conduct comprehensive SEO audits and prepare customized organic growth proposals.</li>
                <li>To execute link-building placements, guest posts, and technical SEO optimizations.</li>
                <li>To communicate project milestones, monthly reporting, and invoice notifications.</li>
                <li>To safeguard against fraudulent inquiries and ensure website security.</li>
              </ul>
            </div>
          </section>

          <section className="space-y-6 pt-6">
            <h2 className="font-extrabold text-xl sm:text-2xl tracking-tight text-[#0f172a] border-b border-[#bfdbfe] pb-3">
              Privacy Rights &amp; Legal Compliance
            </h2>
            <div className="space-y-3">
              <h3 className="font-bold text-base tracking-tight text-[#0f172a]">4. Data Sharing &amp; Third Parties</h3>
              <p>
                We do <strong>not</strong> sell, trade, or rent your personal information to third parties. We share data only with trusted service providers strictly necessary to execute our services:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-[#475569]">
                <li>Secure payment processors (Stripe, PayPal, Wise) for PCI-compliant invoice settlement.</li>
                <li>Infrastructure and analytics tools (Vercel, Google Analytics) for uptime and performance monitoring.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-base tracking-tight text-[#0f172a]">5. International Data Transfers (GDPR &amp; CCPA Compliance)</h3>
              <p>
                If you are accessing our site from the European Economic Area (EEA), the United Kingdom, or the United States, your information is processed in compliance with applicable data protection laws, including GDPR and CCPA. You have the right to request access, correction, or deletion of your personal data at any time.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-base tracking-tight text-[#0f172a]">6. Contact Our Data Protection Lead</h3>
              <p>
                If you have any questions or requests regarding this Privacy Policy or your personal information, please contact us at:
              </p>
              <div className="bg-white p-6 rounded-[4px] border border-[#bfdbfe] space-y-1.5 text-xs font-mono">
                <p><strong className="text-[#0f172a] font-bold text-sm tracking-normal uppercase">Balaji Prime Media Data Office</strong></p>
                <p className="text-[#64748b]">Email: <a href="mailto:support@balajiprimemedia.in" className="text-[#5b9bd5] hover:underline">support@balajiprimemedia.in</a></p>
                <p className="text-[#64748b]">Website: <a href="https://balajiprimemedia.in" className="text-[#5b9bd5] hover:underline">https://balajiprimemedia.in</a></p>
                <p className="text-[#64748b]">Direct Support: +91 76908 68932</p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
