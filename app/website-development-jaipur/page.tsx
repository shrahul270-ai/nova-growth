import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Code2,
  Smartphone,
  Gauge,
  ShieldCheck,
  ArrowRight,
  PhoneCall,
  MapPin,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Website Development Company in Jaipur | Next.js & WordPress",
  description:
    "Custom website development company in Mansarovar, Jaipur. Fast mobile-first Next.js websites, business portals, and SEO-ready e-commerce stores built with transparent INR pricing.",
  alternates: {
    canonical: "https://balajiprimemedia.in/website-development-jaipur",
  },
  openGraph: {
    title: "Website Development Company in Jaipur | Balaji Prime Media",
    description:
      "Launch fast, mobile-first Next.js and WordPress websites built for Jaipur businesses with clear INR packages and built-in SEO foundations.",
    url: "https://balajiprimemedia.in/website-development-jaipur",
    siteName: "Balaji Prime Media",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/bpm-og-banner.png",
        width: 1200,
        height: 630,
        alt: "Website Development Company in Jaipur - Balaji Prime Media",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Development Company in Jaipur | Balaji Prime Media",
    description:
      "Fast, mobile-ready websites for Jaipur businesses built on Next.js and modern WordPress with built-in technical SEO.",
    images: ["/images/bpm-og-banner.png"],
  },
};

const features = [
  {
    title: "Mobile-First Speed & Clean UI",
    desc: "Designed for Indian 4G/5G smartphones first—clean layouts, legible typography, clear buttons, and WhatsApp click-to-chat integration.",
    icon: Smartphone,
  },
  {
    title: "Technical SEO Built From Day One",
    desc: "Proper H1/H2 structure, canonical tags, XML sitemap, LocalBusiness schema, and metadata configured before launch.",
    icon: Gauge,
  },
  {
    title: "Next.js, React & WordPress Stacks",
    desc: "We recommend the stack that fits your business—from custom Next.js web apps to easy-to-manage business websites.",
    icon: Code2,
  },
  {
    title: "Full Ownership & Source Handover",
    desc: "Your domain, hosting, analytics, Search Console, and code remain 100% under your business ownership with post-launch training.",
    icon: ShieldCheck,
  },
];

const packages = [
  {
    name: "Jaipur Business Website",
    price: "₹18,000 – ₹30,000",
    timeline: "7–14 Days",
    points: [
      "5–8 custom responsive pages (Home, About, Services, Contact)",
      "Mobile-first UI + WhatsApp & phone inquiry CTAs",
      "On-page SEO setup, XML sitemap & Search Console connection",
      "1-year SSL & deployment setup guidance",
    ],
  },
  {
    name: "Custom Next.js / Growth Website",
    price: "₹45,000+",
    timeline: "3–4 Weeks",
    points: [
      "Server-rendered Next.js App Router architecture",
      "Dynamic CMS blog, lead forms & custom inquiry calculators",
      "Core Web Vitals optimization for fast mobile loading",
      "Schema markup, analytics tracking & post-launch support",
    ],
  },
];

export default function WebsiteDevelopmentJaipurPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Website Development in Jaipur",
    serviceType: "Web Design and Development",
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-screen bg-[#EAF3FA] text-[#020C21] font-satoshi antialiased">
        <Navbar activePage="services" />

        {/* Hero Section */}
        <section className="pt-32 pb-20 px-4 sm:px-8 lg:px-12 bg-[#EAF3FA] text-[#020C21] border-b border-[#DDE4EE]/60">
          <div className="max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-[#DDE4EE] text-[#020C21] text-xs font-mono tracking-wider uppercase mb-6 font-bold">
              <MapPin className="w-3.5 h-3.5 text-[#4A78B0]" />
              <span>WEBSITE DEVELOPMENT // MANSAROVAR, JAIPUR</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.08] mb-6 text-[#020C21]">
              Website Development Company in Jaipur
            </h1>

            <p className="text-base sm:text-xl text-[#4D5B77] max-w-3xl leading-relaxed mb-8">
              We design and build fast, mobile-ready websites for Jaipur businesses—combining clean UI, practical conversion flows, and search-friendly code so your site brings real inquiries from day one.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0F1B31] hover:bg-[#1A2B45] text-white font-bold text-sm shadow-xl transition-all"
              >
                <span>Get a Website Quote</span>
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

        {/* Core Strengths */}
        <section className="py-20 px-4 sm:px-8 lg:px-12 bg-[#EAF3FA]">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#4A78B0] block mb-2">
                WHY BUILD WITH US IN JAIPUR
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#020C21] mb-4">
                Built for Speed, Clarity, and Google Search
              </h2>
              <p className="text-[#4D5B77] text-base leading-relaxed">
                Many business websites look slow on mobile or hide key contact details behind heavy animations. We build lightweight websites structured for real customers and search engines.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className="p-7 rounded-2xl bg-white border border-[#DDE4EE] shadow-xs"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#E6EDF6] border border-[#DDE4EE] text-[#4A78B0] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-[#020C21] mb-2">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-[#4D5B77] leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Transparent INR Packages */}
        <section className="py-20 px-4 sm:px-8 lg:px-12 bg-[#EAF3FA] border-y border-[#DDE4EE]/60">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#4A78B0] block mb-2">
                TRANSPARENT PRICING
              </span>
              <h2 className="text-3xl font-extrabold text-[#020C21] mb-3">
                Website Development Packages in Jaipur
              </h2>
              <p className="text-sm text-[#4D5B77]">
                Clear scope, upfront INR pricing, and zero surprise renewal lock-ins.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {packages.map((pkg) => (
                <div
                  key={pkg.name}
                  className="bg-white rounded-2xl p-8 border border-[#DDE4EE] shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs font-mono text-[#4A78B0] font-bold uppercase mb-1">
                      Timeline: {pkg.timeline}
                    </div>
                    <h3 className="text-2xl font-extrabold text-[#020C21] mb-2">
                      {pkg.name}
                    </h3>
                    <div className="text-3xl font-extrabold text-[#4A78B0] mb-6">
                      {pkg.price}
                    </div>
                    <ul className="space-y-3 mb-8">
                      {pkg.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 text-sm text-[#4D5B77]">
                          <CheckCircle2 className="w-4 h-4 text-[#4A78B0] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href="/contact-us"
                    className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#0F1B31] hover:bg-[#1A2B45] text-white font-bold text-sm transition-all"
                  >
                    <span>Discuss This Package</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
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
