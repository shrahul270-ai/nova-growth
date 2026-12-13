import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  MapPin,
  Search,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  BarChart3,
  ShieldCheck,
  Clock,
} from "lucide-react";

export const metadata: Metadata = {
  title: "SEO Services in Jaipur | Local SEO & Google Maps Agency",
  description:
    "Result-focused SEO services in Jaipur from our Mansarovar office. Rank higher on Google Search & Google Maps across Jaipur with transparent reporting and white-hat SEO.",
  alternates: {
    canonical: "https://balajiprimemedia.in/seo-services-jaipur",
  },
  openGraph: {
    title: "SEO Services in Jaipur | Balaji Prime Media",
    description:
      "Local SEO, Google Business Profile optimization, and technical SEO for Jaipur businesses in Mansarovar, Malviya Nagar, Vaishali Nagar, and C-Scheme.",
    url: "https://balajiprimemedia.in/seo-services-jaipur",
    siteName: "Balaji Prime Media",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/bpm-og-banner.png",
        width: 1200,
        height: 630,
        alt: "SEO Services in Jaipur - Balaji Prime Media",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Services in Jaipur | Balaji Prime Media",
    description:
      "White-hat Local SEO, Google Maps optimization, and technical site audits for Jaipur businesses.",
    images: ["/images/bpm-og-banner.png"],
  },
};

const jaipurAreas = [
  "Mansarovar",
  "Malviya Nagar",
  "Vaishali Nagar",
  "C-Scheme",
  "Raja Park",
  "Tonk Road",
  "Jagatpura",
  "Sitapura Industrial Area",
  "Vishwakarma Industrial Area (VKI)",
  "Jhotwara",
];

const seoDeliverables = [
  {
    title: "Google Business Profile & Maps Optimization",
    desc: "Complete GBP category selection, Mansarovar/Jaipur service-area setup, authentic photo updates, Q&A optimization, and consistent local directory citations.",
    icon: MapPin,
  },
  {
    title: "Technical SEO & Search Console Cleanup",
    desc: "Fix canonical conflicts, crawl traps, broken redirects, duplicate titles, sitemap submission, and LocalBusiness JSON-LD schema across your website.",
    icon: ShieldCheck,
  },
  {
    title: "High-Intent Jaipur Keyword Pages",
    desc: "Service and neighborhood landing pages written around real customer searches in English and Hinglish—without keyword stuffing or fluff.",
    icon: Search,
  },
  {
    title: "Transparent Monthly Reporting",
    desc: "Direct access to Google Search Console impressions, clicks, call inquiries, and completed monthly tasks with zero hidden metrics.",
    icon: BarChart3,
  },
];

const faqs = [
  {
    q: "What do SEO services in Jaipur cost per month?",
    a: "Local Jaipur SEO retainers typically start from ₹12,000/month for single-location service businesses and scale based on how many service categories, content pages, and regions you want to target.",
  },
  {
    q: "How long does it take to see movement on Google Search and Maps in Jaipur?",
    a: "Technical fixes and Google Business Profile cleanup happen in the first 2–4 weeks. Meaningful ranking and inquiry growth on competitive Jaipur keywords usually builds over 3 to 6 months depending on your current domain history.",
  },
  {
    q: "Do you guarantee the #1 spot on Google?",
    a: "No honest agency can guarantee a #1 ranking because Google controls its search algorithm. Instead, we guarantee consistent technical execution, Google Search Essentials compliance, and full visibility inside your own Search Console dashboard.",
  },
  {
    q: "Can we meet in person in Jaipur?",
    a: "Yes. Our office is in Mansarovar, Jaipur, Rajasthan 302020. You can book a call or schedule a discovery meeting Monday through Saturday, 9:00 AM to 8:00 PM IST.",
  },
];

export default function SeoServicesJaipurPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "SEO Services in Jaipur",
    serviceType: "Search Engine Optimization & Local SEO",
    areaServed: [
      { "@type": "City", name: "Jaipur" },
      { "@type": "State", name: "Rajasthan" },
      { "@type": "Country", name: "India" },
    ],
    provider: {
      "@type": "ProfessionalService",
      name: "Balaji Prime Media",
      url: "https://balajiprimemedia.in",
      telephone: "+917690868932",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Mansarovar",
        addressLocality: "Jaipur",
        addressRegion: "Rajasthan",
        postalCode: "302020",
        addressCountry: "IN",
      },
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="min-h-screen bg-[#EAF3FA] text-[#020C21] font-satoshi antialiased">
        <Navbar activePage="services" />

        {/* Hero Section */}
        <section className="pt-32 pb-20 px-4 sm:px-8 lg:px-12 bg-[#EAF3FA] text-[#020C21] border-b border-[#DDE4EE]/60">
          <div className="max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-[#DDE4EE] text-[#020C21] text-xs font-mono tracking-wider uppercase mb-6 font-bold">
              <MapPin className="w-3.5 h-3.5 text-[#4A78B0]" />
              <span>MANSAROVAR, JAIPUR // RAJASTHAN 302020</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.08] mb-6 text-[#020C21]">
              SEO Services in Jaipur Built for Local Leads &amp; Google Maps
            </h1>

            <p className="text-base sm:text-xl text-[#4D5B77] max-w-3xl leading-relaxed mb-8">
              Balaji Prime Media helps Jaipur clinics, coaching institutes, real estate firms, retail showrooms, and B2B companies turn local Google searches into real calls and WhatsApp inquiries—with clear INR plans and white-hat execution.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0F1B31] hover:bg-[#1A2B45] text-white font-bold text-sm shadow-xl transition-all"
              >
                <span>Request Free Jaipur SEO Audit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="tel:+917690868932"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/80 hover:bg-white text-[#020C21] border border-[#DDE4EE] font-semibold text-sm transition-all"
              >
                <PhoneCall className="w-4 h-4 text-[#4A78B0]" />
                <span>Call +91 76908 68932</span>
              </a>
            </div>
          </div>
        </section>

        {/* Deliverables Grid */}
        <section className="py-20 px-4 sm:px-8 lg:px-12 bg-[#EAF3FA]">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#4A78B0] block mb-2">
                WHAT WE DO FOR JAIPUR BUSINESSES
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#020C21] mb-4">
                Focused on Search Visibility, Not Vanity Buzzwords
              </h2>
              <p className="text-[#4D5B77] text-base leading-relaxed">
                Every SEO campaign combines technical cleanup, local Jaipur citation consistency, helpful service pages, and honest monthly tracking inside Google Search Console.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {seoDeliverables.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-7 rounded-2xl bg-white border border-[#DDE4EE] shadow-xs hover:shadow-md transition-all"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#E6EDF6] border border-[#DDE4EE] text-[#4A78B0] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-[#020C21] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#4D5B77] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Transparent Jaipur Pricing & Neighborhoods */}
        <section className="py-20 px-4 sm:px-8 lg:px-12 bg-[#EAF3FA] border-y border-[#DDE4EE]/60">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-white rounded-2xl p-8 border border-[#DDE4EE] shadow-sm">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#4A78B0] block mb-2">
                TRANSPARENT INR PLANS
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#020C21] mb-6">
                Jaipur Local SEO Retainers
              </h2>

              <div className="space-y-5">
                <div className="p-5 rounded-xl bg-[#F3F8FC] border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-lg text-[#020C21]">
                      Local Starter SEO (Jaipur City)
                    </h3>
                    <p className="text-xs text-[#4D5B77] mt-1">
                      Google Business Profile audit, on-page fixes, 15 Jaipur citations, and monthly Search Console report.
                    </p>
                  </div>
                  <div className="text-left sm:text-right shrink-0">
                    <div className="text-2xl font-extrabold text-[#4A78B0]">₹12,000</div>
                    <div className="text-[11px] font-mono text-[#59627E]">per month</div>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-[#E6EDF6] border border-[#CED5E0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-lg text-[#020C21]">
                      Growth SEO &amp; Content (Jaipur + Rajasthan)
                    </h3>
                    <p className="text-xs text-[#4D5B77] mt-1">
                      Full technical SEO, 4 SEO service/blog pages monthly, LocalBusiness schema, and editorial PR outreach.
                    </p>
                  </div>
                  <div className="text-left sm:text-right shrink-0">
                    <div className="text-2xl font-extrabold text-[#4A78B0]">₹25,000</div>
                    <div className="text-[11px] font-mono text-[#59627E]">per month</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl p-8 border border-[#DDE4EE] shadow-sm">
              <h3 className="text-xl font-bold text-[#020C21] mb-3">
                Jaipur Areas We Serve
              </h3>
              <p className="text-xs sm:text-sm text-[#4D5B77] mb-5 leading-relaxed">
                On-site discovery meetings and local search campaigns across major commercial and residential hubs in Jaipur:
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {jaipurAreas.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E6EDF6] border border-[#DDE4EE] text-xs font-medium text-[#1e3a8a]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#4A78B0]" />
                    {area}
                  </span>
                ))}
              </div>
              <div className="pt-4 border-t border-slate-200 text-xs text-[#4D5B77] space-y-1.5 font-mono">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#4A78B0]" />
                  <span>Mansarovar, Jaipur, Rajasthan 302020</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#4A78B0]" />
                  <span>Mon–Sat: 9:00 AM – 8:00 PM IST</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-20 px-4 sm:px-8 lg:px-12 bg-[#EAF3FA]">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#020C21] mb-8 text-center">
              Frequently Asked Questions — Jaipur SEO
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="p-6 rounded-2xl bg-white border border-[#DDE4EE]"
                >
                  <h3 className="font-bold text-[#020C21] mb-2">{faq.q}</h3>
                  <p className="text-sm text-[#4D5B77] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
