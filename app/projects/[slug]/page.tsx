import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { caseStudiesData } from "../projectsData";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return caseStudiesData.map((study) => ({
    slug: study.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudiesData.find((s) => s.id === slug);

  if (!study) {
    return {
      title: "Case Study Not Found | Balaji Prime Media",
    };
  }

  return {
    title: `${study.title} | Balaji Prime Media`,
    description: `${study.overview.slice(0, 155)}...`,
    alternates: {
      canonical: `https://balajiprimemedia.in/projects/${study.id}`,
    },
    openGraph: {
      title: `${study.title} | Case Study`,
      description: study.overview,
      type: "article",
      images: [
        {
          url: study.coverImage || "/images/projects/fashion-brand.jpg",
          width: 1200,
          height: 630,
          alt: study.title,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const study = caseStudiesData.find((s) => s.id === slug);

  if (!study) {
    notFound();
  }

  const otherStudies = caseStudiesData.filter((s) => s.id !== study.id).slice(0, 3);

  const caseStudyJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: study.title,
    headline: study.title,
    description: study.overview,
    image: study.coverImage || "https://balajiprimemedia.in/images/bpm-complete-logo.png",
    author: {
      "@type": "Organization",
      name: "Balaji Prime Media",
      url: "https://balajiprimemedia.in",
    },
    publisher: {
      "@type": "Organization",
      name: "Balaji Prime Media",
      url: "https://balajiprimemedia.in",
    },
    about: study.category,
    spatialCoverage: study.country,
  };

  return (
    <div className="relative min-h-screen bg-[#f0f7ff] text-[#0f172a] selection:bg-[#5b9bd5] selection:text-white font-satoshi antialiased overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyJsonLd) }}
      />

      {/* Subtle Blue Gridlines */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(#bfdbfe_1px,transparent_1px)] [background-size:24px_24px] opacity-40" aria-hidden="true" />

      {/* Modern European Header */}
      <div className="relative z-40 bg-white/95 backdrop-blur-md border-b border-[#dbeafe] shadow-xs">
        <Navbar activePage="projects" />
      </div>

      {/* Breadcrumb Navigation */}
      <div className="relative z-10 max-w-[1320px] mx-auto px-6 sm:px-12 pt-8 sm:pt-12 text-left">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500"
        >
          <Link href="/" className="hover:text-[#1d4ed8] transition-colors">
            HOME
          </Link>
          <span className="text-slate-300">/</span>
          <Link href="/projects" className="hover:text-[#1d4ed8] transition-colors">
            CASE STUDIES
          </Link>
          <span className="text-slate-300">/</span>
          <span className="text-[#1d4ed8] font-bold truncate max-w-xs">{study.shortTitle.toUpperCase()}</span>
        </nav>
      </div>

      {/* Case Study Content */}
      <article className="relative z-10 max-w-[1320px] mx-auto px-6 sm:px-12 pt-8 pb-24 sm:pb-32">
        {/* Header Section */}
        <header className="mb-10 text-left">
          {/* Badges Bar */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="text-xs font-semibold tracking-wider text-[#1d4ed8] bg-[#edf5fd] border border-[#bfdbfe] px-4 py-1.5 rounded-full shadow-2xs">
              🏆 {study.category.toUpperCase()}
            </span>
            <span className="text-xs font-medium text-slate-700 bg-white border border-[#bfdbfe] px-3.5 py-1.5 rounded-full shadow-2xs">
              📍 {study.client}
            </span>
            <span className="text-xs font-medium text-slate-600 bg-white border border-[#bfdbfe] px-3.5 py-1.5 rounded-full shadow-2xs">
              ⏱️ {study.timeline}
            </span>
          </div>

          {/* Title in Deep Navy */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#172554] leading-[1.08] mb-6">
            {study.title}
          </h1>
        </header>

        {/* Featured Cover Image */}
        {study.coverImage && (
          <div className="overflow-hidden rounded-3xl border border-[#bfdbfe] shadow-xl aspect-[16/9] max-h-[500px] w-full mb-12 relative bg-white">
            <img
              src={study.coverImage}
              alt={study.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Executive Impact Callout */}
        <div className="bg-gradient-to-br from-[#172554] via-[#1e3a8a] to-[#2563eb] text-white rounded-3xl p-8 sm:p-12 shadow-xl mb-12 relative overflow-hidden text-left">
          <div
            className="absolute top-0 right-0 w-[40%] h-full bg-white/5 pointer-events-none rounded-full blur-3xl"
            aria-hidden="true"
          />
          <div className="relative z-10">
            <div className="text-xs font-bold tracking-[0.2em] text-[#93c5fd] mb-2 flex items-center gap-2 uppercase">
              <span className="w-2.5 h-2.5 rounded-full bg-[#60a5fa] animate-ping" />
              PRIMARY COMMERCIAL MILESTONE
            </div>
            <div className="text-4xl sm:text-6xl font-black tracking-tight text-white mt-1">
              {study.stat}{" "}
              <span className="text-[#93c5fd] text-2xl sm:text-4xl font-bold">
                {study.statLabel}
              </span>
            </div>
            <p className="text-sm sm:text-base text-blue-100 mt-3 max-w-2xl leading-relaxed font-normal">
              {study.heroMetric}
            </p>
          </div>
        </div>

        {/* 4 Key Metrics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-12 text-left">
          {study.metrics.map((m, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-[#bfdbfe] shadow-xs flex flex-col justify-between hover:border-[#3b82f6] hover:shadow-md transition-all"
            >
              <div className="text-3xl sm:text-4xl font-black text-[#2563eb] mb-1">
                {m.value}
              </div>
              <div>
                <div className="text-sm font-bold text-[#172554] uppercase tracking-wide">{m.label}</div>
                <div className="text-xs text-slate-500 mt-1">{m.detail}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Overview Box */}
        <div className="bg-white rounded-2xl p-8 sm:p-10 border border-[#bfdbfe] shadow-xs mb-12 text-left">
          <span className="text-xs font-bold tracking-[0.2em] text-[#2563eb] uppercase block mb-3">
            EXECUTIVE SUMMARY
          </span>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
            {study.overview}
          </p>
        </div>

        {/* The Challenge & The Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 text-left">
          {/* Challenge Box */}
          <div className="bg-white rounded-2xl p-8 border border-[#fed7aa] shadow-xs">
            <span className="text-xs font-bold tracking-[0.2em] text-amber-700 uppercase block mb-3">
              THE BOTTLENECK
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-[#172554] mb-4">
              {study.challenge.heading}
            </h3>
            <ul className="space-y-3.5">
              {study.challenge.points.map((pt, i) => (
                <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-600">
                  <span className="text-amber-600 font-bold shrink-0 mt-0.5">✕</span>
                  <span className="leading-relaxed">{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Solution Box */}
          <div className="bg-white rounded-2xl p-8 border border-[#bfdbfe] shadow-xs">
            <span className="text-xs font-bold tracking-[0.2em] text-[#2563eb] uppercase block mb-3">
              THE STRATEGY
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-[#172554] mb-3">
              {study.solution.heading}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed font-normal">
              {study.solution.description}
            </p>
            <ul className="space-y-3.5">
              {study.solution.keyPoints.map((pt, i) => (
                <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-600">
                  <span className="text-[#2563eb] font-bold shrink-0 mt-0.5">✓</span>
                  <span className="leading-relaxed">{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Full Deliverables & Tech Architecture */}
        <div className="bg-white rounded-2xl p-8 sm:p-10 border border-[#bfdbfe] shadow-xs mb-12 text-left">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <span className="text-xs font-bold tracking-[0.2em] text-[#2563eb] uppercase block mb-3">
                DELIVERABLES MATRIX
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-[#172554] mb-5">
                EXECUTED PROJECT DELIVERABLES
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {study.deliverables.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 bg-[#edf5fd] p-3.5 rounded-xl border border-[#dbeafe] text-xs font-medium text-slate-700"
                  >
                    <span className="text-[#2563eb] font-bold">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t md:border-t-0 md:border-l border-[#e2e8f0] md:pl-8">
              <span className="text-xs font-bold tracking-[0.2em] text-slate-500 uppercase block mb-3">
                DEPLOYED STACK
              </span>
              <div className="flex flex-wrap gap-2">
                {study.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="bg-[#edf5fd] text-[#1e3a8a] border border-[#bfdbfe] px-3 py-1.5 rounded-lg text-xs font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-6 p-4 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] text-xs">
                <div className="text-slate-500 mb-1 font-medium">TARGET MARKET</div>
                <div className="text-[#172554] font-bold text-sm">{study.country}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Client Testimonial Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#bfdbfe] shadow-md mb-14 text-left relative overflow-hidden">
          <div className="flex items-center gap-1.5 text-amber-500 text-base mb-4">
            {"★★★★★".split("").map((star, i) => (
              <span key={i}>{star}</span>
            ))}
            <span className="text-xs font-bold tracking-[0.18em] text-[#2563eb] ml-3 uppercase bg-[#edf5fd] px-3 py-1 rounded-full">
              VERIFIED CLIENT REVIEW
            </span>
          </div>
          <p className="text-base sm:text-xl text-slate-800 font-medium italic leading-relaxed mb-6">
            &ldquo;{study.testimonial.quote}&rdquo;
          </p>
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full bg-[#172554] text-white flex items-center justify-center font-bold text-base shadow-sm">
              {study.testimonial.author.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="font-bold text-base text-[#172554]">{study.testimonial.author}</div>
              <div className="text-xs text-slate-500 font-medium">
                {study.testimonial.role} • {study.testimonial.company}
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action Banner */}
        <div className="bg-gradient-to-r from-[#5b9bd5] via-[#4a90e2] to-[#3b82f6] rounded-3xl p-8 sm:p-14 text-center text-white shadow-xl mb-16 relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="text-xs font-bold tracking-[0.2em] text-blue-100 uppercase block mb-2">
              SPRINT CAPACITY AVAILABLE
            </span>
            <h2 className="text-3xl sm:text-5xl font-black mb-4 text-white tracking-tight">
              READY TO ACHIEVE SIMILAR RESULTS FOR YOUR BUSINESS?
            </h2>
            <p className="text-xs sm:text-sm text-blue-100 leading-relaxed mb-8">
              We engineer custom digital marketing, technical SEO, and Next.js platforms tailored to high-growth brands. Let us audit your website and propose an actionable roadmap.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact-us"
                className="bg-[#172554] hover:bg-[#0f172a] text-white font-bold text-sm tracking-wider px-8 py-4 rounded-full shadow-lg transition-all cursor-pointer"
              >
                BOOK FREE GROWTH CONSULTATION →
              </Link>
              <Link
                href="/projects"
                className="bg-white/10 hover:bg-white/20 text-white font-bold text-sm tracking-wider px-7 py-4 rounded-full border border-white/30 backdrop-blur-xs transition-all cursor-pointer"
              >
                BROWSE ALL CASE STUDIES
              </Link>
            </div>
          </div>
        </div>

        {/* Related Case Studies Grid */}
        <div className="text-left">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-4xl font-black text-[#172554] tracking-tight">
                EXPLORE MORE CASE STUDIES
              </h2>
              <p className="text-xs text-slate-500 font-medium mt-1">
                See how other companies scale organic search with Balaji Prime Media
              </p>
            </div>
            <Link
              href="/projects"
              className="text-xs sm:text-sm font-bold text-[#2563eb] hover:text-[#1d4ed8] flex items-center gap-1 transition-colors"
            >
              <span>VIEW ALL</span>
              <span>→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherStudies.map((item) => (
              <Link
                key={item.id}
                href={`/projects/${item.id}`}
                className="group bg-white rounded-2xl border border-[#bfdbfe] overflow-hidden flex flex-col justify-between transition-all hover:border-[#3b82f6] hover:shadow-lg cursor-pointer"
              >
                {item.coverImage && (
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-bold tracking-wider text-[#1d4ed8] bg-[#edf5fd] px-3 py-1 rounded-full border border-[#bfdbfe] inline-block mb-3">
                      {item.category.toUpperCase()}
                    </span>
                    <h3 className="text-lg font-bold text-[#172554] group-hover:text-[#2563eb] transition-colors mb-2">
                      {item.shortTitle}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                      {item.overview}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#f1f5f9] flex items-center justify-between text-xs font-semibold mt-auto">
                    <span className="font-bold text-[#2563eb]">
                      {item.stat} {item.statLabel}
                    </span>
                    <span className="text-[#172554] group-hover:translate-x-1 transition-transform">
                      Read Story →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
}
