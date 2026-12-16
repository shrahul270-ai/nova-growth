import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { servicesData } from "../servicesData";
import GlobalWebPricingMatrix from "../../components/GlobalWebPricingMatrix";
import FlutterShowcaseView from "../../components/FlutterShowcaseView";
import PhpShowcaseView from "../../components/PhpShowcaseView";
import FaqAccordion from "../../components/FaqAccordion";
import WhatsAppServiceButton from "../../components/WhatsAppServiceButton";
import {
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  HelpCircle,
  Cpu,
  CreditCard,
} from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.id === slug);

  if (!service) {
    return {
      title: "Service Not Found | Balaji Prime Media",
    };
  }

  return {
    title: `${service.name} | Balaji Prime Media`,
    description: `${service.headline} - ${service.tagline.slice(0, 150)}...`,
    alternates: {
      canonical: `https://balajiprimemedia.in/services/${service.id}`,
    },
    openGraph: {
      title: `${service.name} | Balaji Prime Media`,
      description: service.headline,
      type: "website",
      images: [
        {
          url: service.heroImage,
          width: 1200,
          height: 630,
          alt: service.name,
        },
      ],
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.id === slug);

  if (!service) {
    notFound();
  }

  const otherServices = servicesData.filter((s) => s.id !== service.id).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.name,
    "description": service.headline,
    "provider": {
      "@type": "Organization",
      "name": "Balaji Prime Media",
      "url": "https://balajiprimemedia.in",
    },
    "serviceType": service.category,
    "offers": {
      "@type": "Offer",
      "price": service.priceUSD.replace("$", ""),
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock",
    },
  };

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-[#0f172a] overflow-hidden font-satoshi selection:bg-[#5b9bd5] selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Background Grid Pattern & Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(91, 155, 213,0.18),transparent_60%)] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-white-240 opacity-40 pointer-events-none" />

      {/* Top Navbar */}
      <div className="relative z-50">
        <Navbar activePage="services" />
      </div>

      {/* Breadcrumb Navigation in Sharp Mono */}
      <div className="relative z-10 max-w-[1320px] mx-auto px-6 sm:px-12 pt-28 sm:pt-36">
        <nav className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#64748b]">
          <Link href="/" className="hover:text-[#0f172a] transition-colors">
            HOME
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link href="/services" className="hover:text-[#0f172a] transition-colors">
            SERVICES
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[#1d4ed8] font-bold truncate max-w-xs">{service.shortTitle}</span>
        </nav>
      </div>

      {/* 1. HERO SECTION */}
      <section className="relative z-10 max-w-[1320px] mx-auto px-6 sm:px-12 pt-24 sm:pt-28 pb-12 sm:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          <div className="lg:col-span-7">
            {/* Category badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#edf5fd] border border-[#bfdbfe] font-mono text-xs uppercase tracking-normal text-[#1d4ed8] mb-4 font-bold">
              <span className="w-2 h-2 rounded-full bg-[#5b9bd5] animate-pulse" />
              <span>{service.category}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0f172a] leading-[1.15] mb-4">
              {service.shortTitle}{" "}
              <span className="bg-gradient-to-r from-[#2563eb] via-[#0ea5e9] to-[#6366f1] bg-clip-text text-transparent">
                — {service.headline}
              </span>
            </h1>

            <p className="font-satoshi text-[#475569] text-[13px] sm:text-[15px] leading-relaxed mb-6 max-w-2xl font-normal">
              {service.tagline}
            </p>

            {/* Pricing & TAT Pill */}
            <div className="inline-flex flex-wrap items-center gap-4 p-3 rounded-xl bg-white border border-[#bfdbfe] mb-2 font-mono">
              <div className="flex items-baseline gap-2 px-2">
                <span className="text-xl font-bold text-[#0f172a]">{service.priceUSD}</span>
                <span className="text-xs text-[#64748b]">({service.priceINR})</span>
                <span className="text-xs text-[#64748b] ml-1">/ {service.billingPeriod}</span>
              </div>
              <div className="h-5 w-px bg-slate-200 hidden sm:block" />
              <div className="flex items-center gap-2 px-2 text-xs text-[#475569]">
                <Clock className="w-3.5 h-3.5 text-[#5b9bd5]" />
                <span>TAT: {service.tat}</span>
              </div>
            </div>
          </div>

          {/* Hero Featured Full-Color Photo Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-[#bfdbfe] shadow-2xl group bg-slate-100">
              <img
                src={service.heroImage}
                alt={service.name}
                className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-all duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#f8fafc] via-transparent to-transparent opacity-70" />
              
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-white/90 border border-[#bfdbfe] backdrop-blur-md">
                <div className="flex items-center justify-between text-xs font-mono uppercase tracking-normal text-[#1d4ed8] mb-1 font-bold">
                  <span>Guaranteed Standard</span>
                  <span>100% Verified</span>
                </div>
                <div className="text-[#0f172a] text-xs sm:text-sm font-medium">
                  Deployed by Senior Engineers &amp; SEO Specialists
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. STATS BAR: MEASURABLE IMPACT */}
      <section className="relative z-10 max-w-[1320px] mx-auto px-6 sm:px-12 pb-14 sm:pb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {service.stats.map((stat, i) => (
            <div
              key={i}
              className="p-6 rounded-[4px] bg-white border border-[#bfdbfe] hover:border-[#5b9bd5] transition-colors"
            >
              <div className="font-extrabold text-2xl sm:text-3xl text-[#5b9bd5] tracking-tight mb-1 leading-none">
                {stat.value}
              </div>
              <div className="font-bold text-sm tracking-tight text-[#0f172a] mb-1.5">{stat.label}</div>
              <div className="text-xs text-[#64748b] font-normal leading-relaxed">{stat.detail}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. OVERVIEW & PROBLEM SOLVED */}
      <section className="relative z-10 max-w-[1320px] mx-auto px-6 sm:px-12 py-14 sm:py-20 border-t border-[#bfdbfe]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          <div className="lg:col-span-6 bg-white border border-[#bfdbfe] rounded-[4px] p-7 sm:p-9">
            <div className="flex items-center gap-2 text-[#5b9bd5] font-mono text-[11px] font-bold tracking-wider uppercase mb-2.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Strategic Overview</span>
            </div>
            <h3 className="font-extrabold text-lg sm:text-xl tracking-tight text-[#0f172a] mb-3 leading-snug">
              Why This Service Drives Disproportionate ROI
            </h3>
            <p className="text-xs sm:text-[13.5px] text-[#475569] font-normal leading-relaxed">
              {service.overview}
            </p>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#bfdbfe] rounded-[4px] p-7 sm:p-9">
            <div className="flex items-center gap-2 text-[#5b9bd5] font-mono text-[11px] font-bold tracking-wider uppercase mb-2.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Problem Architecture</span>
            </div>
            <h3 className="font-extrabold text-lg sm:text-xl tracking-tight text-[#0f172a] mb-3 leading-snug">
              Eliminating Technical Bottlenecks
            </h3>
            <p className="text-xs sm:text-[13.5px] text-[#475569] font-normal leading-relaxed">
              {service.problemSolved}
            </p>
          </div>

        </div>
      </section>

      {/* 4. DELIVERABLES & FEATURES */}
      <section className="relative z-10 max-w-[1320px] mx-auto px-6 sm:px-12 py-10 sm:py-14 border-t border-[#bfdbfe]">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-mono font-bold tracking-wide text-[#1d4ed8] uppercase block mb-1">
            Inclusions
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] leading-snug mb-2">
            Comprehensive Deliverables &amp; Scope
          </h2>
          <p className="text-xs sm:text-sm text-[#64748b] font-normal">
            Complete transparency with zero hidden fees. Every deliverable is verified and tracked live.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          {service.deliverables.map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-3.5 p-5 rounded-xl bg-white border border-[#bfdbfe] hover:border-blue-200 transition-colors"
            >
              <CheckCircle2 className="w-4 h-4 text-[#5b9bd5] shrink-0 mt-0.5" />
              <span className="text-xs sm:text-sm text-[#475569] font-normal leading-relaxed">{item}</span>
            </div>
          ))}
        </div>

        {/* 4 Key Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {service.features.map((feat, i) => (
            <div
              key={i}
              className="p-6 rounded-xl bg-white border border-[#bfdbfe] shadow-lg"
            >
              <div className="text-3xl mb-3">{feat.icon}</div>
              <h3 className="text-base font-bold tracking-tight text-[#0f172a] mb-1.5">{feat.title}</h3>
              <p className="text-xs sm:text-[13px] text-[#64748b] font-normal leading-relaxed">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. 4-STEP PROCESS WORKFLOW */}
      <section className="relative z-10 max-w-[1320px] mx-auto px-6 sm:px-12 py-10 sm:py-14 border-t border-[#bfdbfe]">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-mono font-bold tracking-wide text-[#1d4ed8] uppercase block mb-1">
            Execution Roadmap
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] leading-snug">
            Our 4-Step Proven Execution Process
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {service.process.map((p, i) => (
            <div
              key={i}
              className="relative p-6 rounded-xl bg-white border border-[#bfdbfe] flex flex-col justify-between shadow-lg"
            >
              <div>
                <span className="text-lg font-extrabold text-[#2563eb] mb-2 block leading-none">
                  {p.step}
                </span>
                <h3 className="text-base font-bold tracking-tight text-[#0f172a] mb-1.5">{p.title}</h3>
                <p className="text-xs sm:text-[13px] text-[#64748b] font-normal leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GLOBAL COUNTRY-WISE PRICING & SCOPE MATRIX (Special for Website Development) */}
      {service.id === "website-development" && (
        <GlobalWebPricingMatrix />
      )}

      {/* DEDICATED FLUTTER APP DEVELOPMENT MATRIX & PRICING */}
      {service.id === "flutter-app-dev" && (
        <FlutterShowcaseView />
      )}

      {/* DEDICATED FULL-STACK PHP & LARAVEL MATRIX & PRICING */}
      {service.id === "full-stack-php-dev" && (
        <PhpShowcaseView />
      )}

      {/* 6. TECH STACK & TOOLS */}
      <section className="relative z-10 max-w-[1320px] mx-auto px-6 sm:px-12 py-10 border-t border-[#bfdbfe]">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-8 rounded-[4px] bg-white border border-[#bfdbfe]">
          <div className="flex items-center gap-3">
            <Cpu className="w-5 h-5 text-[#5b9bd5]" />
            <div>
              <h3 className="font-bold text-base sm:text-lg tracking-tight text-[#0f172a]">Enterprise Tooling &amp; Stack</h3>
              <p className="text-xs font-mono text-[#64748b]">Industry-leading platforms powering this service</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 justify-center sm:justify-end">
            {service.technologies.map((tech, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-[2px] bg-[#edf5fd] border border-[#bfdbfe] text-xs font-mono text-[#475569]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 py-10 sm:py-14 border-t border-[#bfdbfe]">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 text-[#1d4ed8] text-xs font-mono tracking-normal uppercase mb-2 font-bold">
            <HelpCircle className="w-3.5 h-3.5 text-[#1d4ed8]" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] leading-snug">
            Frequently Asked Questions
          </h2>
        </div>

        <FaqAccordion items={service.faq} />
      </section>

      {/* 8. BOTTOM DIRECT ACTION BANNER */}
      <section className="relative z-10 max-w-[1320px] mx-auto px-6 sm:px-12 py-12">
        <div className="relative rounded-[4px] p-8 sm:p-12 overflow-hidden border border-[#bfdbfe] bg-white text-center shadow-2xl">
          <span className="font-mono text-[11px] font-bold tracking-wider text-[#5b9bd5] uppercase block mb-2">
            Initiate Campaign
          </span>
          <h3 className="font-extrabold text-xl sm:text-2xl tracking-tight text-[#0f172a] mb-2.5 leading-snug">
            Ready to Scale with {service.name}?
          </h3>
          <p className="text-xs sm:text-[13.5px] text-[#64748b] font-normal max-w-xl mx-auto mb-7 leading-relaxed">
            Speak directly with our technical lead. We analyze your website and provide a customized growth plan within 12 hours.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={`/contact-us?service=${encodeURIComponent(service.name)}`}
              className="group inline-flex items-center justify-center gap-2 h-11 px-7 rounded-[4px] bg-[#5b9bd5] hover:bg-[#428bca] text-white font-bold text-xs sm:text-sm tracking-wide uppercase transition-all shadow-[0_10px_25px_rgba(91, 155, 213,0.35)] cursor-pointer whitespace-nowrap"
            >
              <span>REQUEST CUSTOM PROPOSAL →</span>
            </Link>
            <WhatsAppServiceButton
              service={service.name}
              sourcePage={`/services/${service.id}`}
              extraDetails={`Price: ${service.priceUSD} (${service.priceINR})`}
              label="WHATSAPP INSTANT QUOTE 💬"
              className="group inline-flex items-center justify-center gap-2 h-11 px-7 rounded-[4px] bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs sm:text-sm tracking-wide uppercase transition-all shadow-md cursor-pointer whitespace-nowrap"
            />
            <Link
              href="/pay"
              className="group inline-flex items-center justify-center gap-2.5 h-11 px-7 rounded-[4px] bg-[#edf5fd] hover:bg-[#dbeafe] border border-[#bfdbfe] text-[#1d4ed8] font-bold text-xs sm:text-sm tracking-wide uppercase transition-all cursor-pointer whitespace-nowrap"
            >
              <CreditCard className="w-4 h-4 text-[#5b9bd5]" />
              <span>CLIENT PAYMENT PORTAL 💳</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 9. EXPLORE OTHER SERVICES */}
      <section className="relative z-10 max-w-[1320px] mx-auto px-6 sm:px-12 py-12 border-t border-[#bfdbfe]">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-wider text-[#5b9bd5] uppercase block mb-1">
              Service Directory
            </span>
            <h3 className="font-extrabold text-xl sm:text-2xl tracking-tight text-[#0f172a] leading-snug">
              Other Core Growth Services
            </h3>
          </div>
          <Link
            href="/services"
            className="font-bold text-xs tracking-wide uppercase text-[#5b9bd5] hover:text-[#1d4ed8] flex items-center gap-1 transition-colors"
          >
            <span>VIEW ALL SERVICES</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {otherServices.map((other) => (
            <Link
              key={other.id}
              href={`/services/${other.id}`}
              className="p-6 sm:p-7 rounded-[4px] bg-white border border-[#bfdbfe] hover:border-[#5b9bd5] transition-all hover:-translate-y-1 group flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-[10px] text-[#5b9bd5] uppercase tracking-wider block mb-1">{other.category}</span>
                <h3 className="font-bold text-base sm:text-[17px] tracking-tight text-[#0f172a] mb-1.5 group-hover:text-[#5b9bd5] transition-colors">
                  {other.name}
                </h3>
                <p className="text-xs text-[#64748b] font-normal line-clamp-2 leading-relaxed">
                  {other.tagline}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#bfdbfe] flex items-center justify-between text-xs font-mono text-[#64748b]">
                <span>VIEW FULL DETAILS</span>
                <span className="group-hover:translate-x-1 transition-transform text-[#5b9bd5]">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
