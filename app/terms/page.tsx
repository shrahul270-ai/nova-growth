import React from "react";
import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHeaderBackdrop, { HeaderVisualCard } from "../components/PageHeaderBackdrop";

export const metadata: Metadata = {
  title: "Terms of Service | Balaji Prime Media",
  description: "Read the service agreement and terms of engagement for Balaji Prime Media digital marketing and SEO services.",
  alternates: {
    canonical: "https://balajiprimemedia.in/terms",
  },
};

export default function TermsOfServicePage() {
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
        <PageHeaderBackdrop imageSrc="/images/headers/help-center-header.jpg" variant="light" />
        <div className="relative z-10 max-w-[1000px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-mono font-bold tracking-wide text-[#1d4ed8] uppercase block mb-2">
              Service Agreement
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0f172a] leading-[1.15]">
              Terms of{" "}
              <span className="bg-gradient-to-r from-[#2563eb] via-[#0ea5e9] to-[#6366f1] bg-clip-text text-transparent">
                Service
              </span>
            </h1>
            <p className="text-xs font-mono text-[#64748b] mt-3">
              Last Updated: November 1, 2026 • Balaji Prime Media
            </p>
          </div>
          <div className="lg:col-span-5">
            <HeaderVisualCard
              imageSrc="/images/headers/help-center-header.jpg"
              alt="Enterprise SLA and service agreement documentation visual"
              badge="Enterprise SLA Terms"
              variant="light"
            />
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-[1000px] mx-auto px-6 sm:px-12 pt-10 pb-14 relative z-10 w-full">

        <div className="space-y-8 text-[13.5px] leading-relaxed text-[#475569] font-normal">
          <section className="space-y-5">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] border-b border-[#bfdbfe] pb-3">
              Core Terms &amp; Service Deliverables
            </h2>
            <div className="space-y-2.5">
              <h3 className="text-base font-bold tracking-tight text-[#0f172a]">1. Agreement to Terms</h3>
              <p>
                By accessing our website (<a href="https://balajiprimemedia.in" className="text-[#5b9bd5] hover:underline">balajiprimemedia.in</a>) or contracting <strong>Balaji Prime Media</strong> for Search Engine Optimization, High-DA Guest Posting, Web Development, or Digital Strategy, you agree to be bound by these Terms of Service.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-base tracking-tight text-[#0f172a]">2. Scope of Services &amp; Deliverables</h3>
              <p>
                Balaji Prime Media provides tailored digital marketing services as defined in individual client scopes, invoices, or proposals:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-[#475569]">
                <li><strong>SEO &amp; Link Building:</strong> High-DA editorial placements, manual outreach, and on-page technical optimizations executed using white-hat industry practices.</li>
                <li><strong>Publisher Marketplace:</strong> Media placements across vetted websites (DR 50–90+) with permanent do-follow links guaranteed for the contracted publication lifespan.</li>
                <li><strong>Turnaround Times (TAT):</strong> Standard link building and guest posts are delivered within 7 to 14 business days, accompanied by live URL proof reports.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-base tracking-tight text-[#0f172a]">3. Payments, Retainers &amp; Invoicing</h3>
              <p>
                All projects require invoice settlement prior to deliverable launch unless an ongoing monthly retainer agreement is in place. Payments are accepted via Stripe, PayPal, Wise, and International Bank Wire. All quoted fees are transparent with no hidden subscription charges.
              </p>
            </div>
          </section>

          <section className="space-y-6 pt-6">
            <h2 className="font-extrabold text-xl sm:text-2xl tracking-tight text-[#0f172a] border-b border-[#bfdbfe] pb-3">
              Legal Disclaimers &amp; Confidentiality
            </h2>
            <div className="space-y-3">
              <h3 className="font-bold text-base tracking-tight text-[#0f172a]">4. Organic Search Disclaimers</h3>
              <p>
                Search engines (including Google, Bing, and AI search engines) frequently update algorithms and rankings based on proprietary criteria. While Balaji Prime Media implements proven, data-backed optimization protocols, we maintain absolute ethical honesty and do not claim guaranteed #1 rankings, as no third party controls third-party search algorithms.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-base tracking-tight text-[#0f172a]">5. Client Confidentiality</h3>
              <p>
                We treat all client data, proprietary strategies, analytics access, and campaign details with strict commercial confidentiality. Non-Disclosure Agreements (NDAs) are available upon request for enterprise partnerships.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-base tracking-tight text-[#0f172a]">6. Inquiries &amp; Legal Notices</h3>
              <div className="bg-white p-6 rounded-[4px] border border-[#bfdbfe] space-y-1.5 text-xs font-mono">
                <p><strong className="text-[#0f172a] font-bold text-sm tracking-normal uppercase">Balaji Prime Media Legal Department</strong></p>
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
