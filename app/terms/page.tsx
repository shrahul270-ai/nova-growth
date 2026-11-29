import React from "react";
import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service | Balaji Prime Media",
  description: "Read the service agreement and terms of engagement for Balaji Prime Media digital marketing and SEO services.",
  alternates: {
    canonical: "https://balajiprimemedia.in/terms",
  },
};

export default function TermsOfServicePage() {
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
            SERVICE AGREEMENT
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#172554] uppercase leading-none">
            TERMS OF SERVICE
          </h1>
          <p className="text-xs font-medium text-slate-500 mt-3">
            Last Updated: November 1, 2026 • Balaji Prime Media
          </p>
        </div>

        <div className="space-y-10 text-sm leading-relaxed text-slate-700 font-normal">
          <section className="space-y-6 bg-white p-8 sm:p-10 rounded-2xl border border-[#bfdbfe] shadow-xs">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#172554] uppercase border-b border-[#e2e8f0] pb-3">
              CORE TERMS &amp; SERVICE DELIVERABLES
            </h2>
            <div className="space-y-3">
              <h3 className="text-base font-bold uppercase text-[#172554]">1. Agreement to Terms</h3>
              <p>
                By accessing our website (<a href="https://balajiprimemedia.in" className="text-[#2563eb] font-semibold hover:underline">balajiprimemedia.in</a>) or contracting <strong>Balaji Prime Media</strong> for Search Engine Optimization, High-DA Guest Posting, Web Development, or Digital Strategy, you agree to be bound by these Terms of Service.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-base font-bold uppercase text-[#172554]">2. Scope of Services &amp; Deliverables</h3>
              <p>
                Balaji Prime Media provides tailored digital marketing services as defined in individual client scopes, invoices, or proposals:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                <li><strong>SEO &amp; Link Building:</strong> High-DA editorial placements, manual outreach, and on-page technical optimizations executed using white-hat industry practices.</li>
                <li><strong>Publisher Marketplace:</strong> Media placements across vetted websites (DR 50–90+) with permanent do-follow links guaranteed for the contracted publication lifespan.</li>
                <li><strong>Turnaround Times (TAT):</strong> Standard link building and guest posts are delivered within 7 to 14 business days, accompanied by live URL proof reports.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-base font-bold uppercase text-[#172554]">3. Payments, Retainers &amp; Invoicing</h3>
              <p>
                All projects require invoice settlement prior to deliverable launch unless an ongoing monthly retainer agreement is in place. Payments are accepted via Stripe, PayPal, Wise, and International Bank Wire. All quoted fees are transparent with no hidden subscription charges.
              </p>
            </div>
          </section>

          <section className="space-y-6 bg-white p-8 sm:p-10 rounded-2xl border border-[#bfdbfe] shadow-xs">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#172554] uppercase border-b border-[#e2e8f0] pb-3">
              LEGAL DISCLAIMERS &amp; CONFIDENTIALITY
            </h2>
            <div className="space-y-3">
              <h3 className="text-base font-bold uppercase text-[#172554]">4. Organic Search Disclaimers</h3>
              <p>
                Search engines (including Google, Bing, and AI search engines) frequently update algorithms and rankings based on proprietary criteria. While Balaji Prime Media implements proven, data-backed optimization protocols, we maintain absolute ethical honesty and do not claim guaranteed #1 rankings, as no third party controls third-party search algorithms.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-base font-bold uppercase text-[#172554]">5. Client Confidentiality</h3>
              <p>
                We treat all client data, proprietary strategies, analytics access, and campaign details with strict commercial confidentiality. Non-Disclosure Agreements (NDAs) are available upon request for enterprise partnerships.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-base font-bold uppercase text-[#172554]">6. Inquiries &amp; Legal Notices</h3>
              <div className="bg-[#edf5fd] p-6 rounded-xl border border-[#bfdbfe] space-y-1.5 text-xs">
                <p><strong className="text-[#172554] font-bold text-sm uppercase">Balaji Prime Media Legal Department</strong></p>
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
