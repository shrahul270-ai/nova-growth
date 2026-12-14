import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { caseStudiesData } from "../projectsData";
import DynamicProjectClient from "./DynamicProjectClient";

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
      title: "Project Case Study | Balaji Prime Media",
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
    return <DynamicProjectClient slug={slug} />;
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
    <div className="relative min-h-screen bg-[#f8fafc] text-[#0f172a] selection:bg-[#5b9bd5] selection:text-white font-satoshi antialiased overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyJsonLd) }}
      />

      {/* 240px x 240px White Gridlines at 4.5% Opacity */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-grid-white-240" aria-hidden="true" />

      {/* Modern Industrial Header */}
      <div className="relative z-40">
        <Navbar activePage="projects" />
      </div>

      {/* Breadcrumb Navigation */}
      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 pt-6 sm:pt-10 text-left">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#64748b]"
        >
          <Link href="/" className="hover:text-[#0f172a] transition-colors">
            HOME
          </Link>
          <span className="text-slate-300">/</span>
          <Link href="/projects" className="hover:text-[#0f172a] transition-colors">
            CASE STUDIES
          </Link>
          <span className="text-slate-300">/</span>
          <span className="text-[#5b9bd5] font-bold truncate max-w-xs">{study.shortTitle.toUpperCase()}</span>
        </nav>
      </div>

      {/* Case Study Content */}
      <article className="relative z-10 max-w-[1320px] mx-auto px-6 sm:px-12 pt-8 pb-24 sm:pb-32">
        {/* Header Section */}
        <header className="mb-10 text-left">
          {/* Badges Bar */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="font-bebas text-xs tracking-[0.18em] text-[#5b9bd5] bg-[#edf5fd] border border-[#bfdbfe] px-3.5 py-1 rounded-[2px] shadow-2xs">
              🏆 {study.category.toUpperCase()}
            </span>
            <span className="font-mono text-xs text-[#475569] bg-[#edf5fd] border border-[#bfdbfe] px-3 py-1 rounded-[2px]">
              📍 {study.client}
            </span>
            <span className="font-mono text-xs text-[#64748b] bg-[#edf5fd] border border-[#bfdbfe] px-3 py-1 rounded-[2px]">
              ⏱️ {study.timeline}
            </span>
          </div>

          {/* Title - Unified H1 Size & Half Colorful */}
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0f172a] leading-[1.15] mb-4">
            <span className="text-[#0f172a]">{study.title.split(" ").slice(0, Math.ceil(study.title.split(" ").length / 2)).join(" ")} </span>
            <span className="bg-gradient-to-r from-[#2563eb] via-[#0ea5e9] to-[#6366f1] bg-clip-text text-transparent">
              {study.title.split(" ").slice(Math.ceil(study.title.split(" ").length / 2)).join(" ")}
            </span>
          </h1>
        </header>

        {/* Featured Full-Color Cover Image */}
        {study.coverImage && (
          <div className="overflow-hidden rounded-2xl border border-[#bfdbfe] shadow-2xl aspect-[16/9] max-h-[500px] w-full mb-10 relative bg-slate-100">
            <img
              src={study.coverImage}
              alt={study.title}
              className={`w-full h-full ${study.id === "fashion-brand" ? "object-contain bg-gradient-to-b from-[#b4b7da] to-[#9fa4cf]" : "object-cover"}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#f8fafc]/40 via-transparent to-transparent pointer-events-none" />
          </div>
        )}

        {/* Executive Impact Callout */}
        <div className="bg-white text-[#0f172a] rounded-[4px] p-8 sm:p-12 shadow-2xl mb-12 border border-[#bfdbfe] relative overflow-hidden text-left">
          <div
            className="absolute top-0 right-0 w-[40%] h-full bg-[#172554] clip-diagonal-split pointer-events-none opacity-50"
            aria-hidden="true"
          />
          <div className="relative z-10">
            <div className="font-mono text-[11px] font-bold tracking-wider text-[#5b9bd5] mb-2 flex items-center gap-2 uppercase">
              <span className="w-2 h-2 rounded-full bg-[#5b9bd5] animate-ping" />
              PRIMARY COMMERCIAL MILESTONE
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0f172a] mt-1">
              {study.stat}{" "}
              <span className="text-[#5b9bd5] text-xl sm:text-2xl">
                {study.statLabel}
              </span>
            </div>
            <p className="text-xs sm:text-[14px] text-[#475569] mt-2.5 max-w-2xl leading-relaxed font-normal">
              {study.heroMetric}
            </p>
          </div>
        </div>

        {/* 4 Key Metrics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-10 text-left">
          {study.metrics.map((m, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[4px] p-5 border border-[#bfdbfe] shadow-xs flex flex-col justify-between hover:border-[#5b9bd5]/60 transition-all"
            >
              <div className="font-extrabold text-xl sm:text-2xl tracking-tight text-[#5b9bd5] mb-1">
                {m.value}
              </div>
              <div>
                <div className="font-bold text-xs sm:text-[13px] tracking-tight text-[#0f172a]">{m.label}</div>
                <div className="text-[11px] font-mono text-[#64748b] mt-1">{m.detail}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Overview Box */}
        <div className="bg-white rounded-[4px] p-7 sm:p-9 border border-[#bfdbfe] shadow-xs mb-10 text-left">
          <span className="font-mono text-[11px] font-bold tracking-wider text-[#5b9bd5] uppercase block mb-2.5">
            Executive Summary
          </span>
          <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed font-normal">
            {study.overview}
          </p>
        </div>

        {/* The Challenge & The Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 text-left">
          {/* Challenge Box */}
          <div className="bg-white rounded-[4px] p-7 border border-[#bfdbfe] shadow-xs">
            <span className="font-mono text-[11px] font-bold tracking-wider text-rose-500 uppercase block mb-2">
              The Bottleneck
            </span>
            <h3 className="font-extrabold text-lg sm:text-xl tracking-tight text-[#0f172a] mb-3.5">
              {study.challenge.heading}
            </h3>
            <ul className="space-y-3">
              {study.challenge.points.map((pt, i) => (
                <li key={i} className="flex items-start gap-3 text-xs sm:text-[13px] text-[#475569]">
                  <span className="text-rose-400 font-bold shrink-0 mt-0.5 font-mono">✕</span>
                  <span className="leading-relaxed">{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Solution Box */}
          <div className="bg-white rounded-[4px] p-7 border border-[#bfdbfe] shadow-xs">
            <span className="font-mono text-[11px] font-bold tracking-wider text-[#5b9bd5] uppercase block mb-2">
              The Strategy
            </span>
            <h3 className="font-extrabold text-lg sm:text-xl tracking-tight text-[#0f172a] mb-2.5">
              {study.solution.heading}
            </h3>
            <p className="text-xs sm:text-[13px] text-[#475569] mb-3.5 leading-relaxed font-normal">
              {study.solution.description}
            </p>
            <ul className="space-y-3">
              {study.solution.keyPoints.map((pt, i) => (
                <li key={i} className="flex items-start gap-3 text-xs sm:text-[13px] text-[#475569]">
                  <span className="text-[#5b9bd5] font-bold shrink-0 mt-0.5 font-mono">✓</span>
                  <span className="leading-relaxed">{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Full Deliverables & Tech Architecture */}
        <div className="bg-white rounded-[4px] p-7 sm:p-9 border border-[#bfdbfe] shadow-xs mb-10 text-left">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <span className="font-mono text-[11px] font-bold tracking-wider text-[#5b9bd5] uppercase block mb-2">
                Deliverables Matrix
              </span>
              <h3 className="font-extrabold text-lg sm:text-xl tracking-tight text-[#0f172a] mb-4">
                Executed Project Deliverables
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {study.deliverables.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 bg-white/[0.03] p-4 rounded-[2px] border border-slate-100 text-xs font-mono text-[#475569]"
                  >
                    <span className="text-[#5b9bd5] font-bold">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t md:border-t-0 md:border-l border-[#bfdbfe] md:pl-8">
              <span className="font-bebas text-xs sm:text-sm tracking-[0.24em] text-[#475569] uppercase block mb-3">
                DEPLOYED STACK
              </span>
              <div className="flex flex-wrap gap-2">
                {study.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="bg-[#edf5fd] text-[#475569] border border-[#bfdbfe] px-3 py-1.5 rounded-[2px] font-mono text-xs shadow-2xs"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-6 p-4 rounded-[2px] bg-white/[0.03] border border-[#bfdbfe] text-xs font-mono">
                <div className="text-[#64748b] mb-1">TARGET MARKET //</div>
                <div className="text-[#0f172a] font-bold">{study.country}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Client Testimonial Card */}
        <div className="bg-white rounded-[4px] p-8 sm:p-12 border border-[#bfdbfe] shadow-xl mb-14 text-left relative overflow-hidden">
          <div className="flex items-center gap-1.5 text-[#5b9bd5] text-base mb-4 font-mono">
            {"★★★★★".split("").map((star, i) => (
              <span key={i}>{star}</span>
            ))}
            <span className="font-bebas text-xs tracking-[0.18em] text-[#64748b] ml-3 uppercase">
              VERIFIED CLIENT REVIEW
            </span>
          </div>
          <p className="text-sm sm:text-[16px] text-[#475569] font-normal italic leading-relaxed mb-5">
            &ldquo;{study.testimonial.quote}&rdquo;
          </p>
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-[4px] bg-[#5b9bd5] text-white flex items-center justify-center font-bold text-sm">
              {study.testimonial.author.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="font-bold text-sm sm:text-[15px] tracking-tight text-[#0f172a]">{study.testimonial.author}</div>
              <div className="text-xs font-mono text-[#64748b]">
                {study.testimonial.role} • {study.testimonial.company}
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action Banner */}
        <div className="bg-white rounded-[4px] p-8 sm:p-14 text-center text-[#0f172a] border border-[#bfdbfe] shadow-2xl mb-16 relative overflow-hidden">
          <div
            className="absolute top-0 right-0 w-[45%] h-full bg-[#172554] clip-diagonal-split pointer-events-none opacity-60"
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="text-xs font-mono font-bold tracking-wide text-[#1d4ed8] uppercase block mb-2">
              Sprint Capacity Available
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-3 text-[#0f172a] leading-snug">
              Ready to Achieve Similar Results for Your Business?
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-7">
              We engineer custom digital marketing, technical SEO, and Next.js platforms tailored to high-growth brands. Let us audit your website and propose an actionable roadmap.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact-us"
                className="bg-[#5b9bd5] hover:bg-[#428bca] text-white font-bold text-sm tracking-wide px-7 py-3.5 rounded-xl shadow-lg transition-all cursor-pointer"
              >
                Book Free Growth Consultation →
              </Link>
              <Link
                href="/projects"
                className="bg-transparent hover:bg-[#edf5fd] text-[#1d4ed8] font-bold text-sm tracking-wide px-7 py-3.5 rounded-xl border border-[#bfdbfe] transition-all cursor-pointer"
              >
                Browse All Case Studies
              </Link>
            </div>
          </div>
        </div>

        {/* Related Case Studies Grid */}
        <div className="text-left">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] leading-snug">
                Explore More Case Studies
              </h2>
              <p className="text-xs font-mono text-[#64748b] mt-1">
                See how other companies scale organic search with Balaji Prime Media
              </p>
            </div>
            <Link
              href="/projects"
              className="font-bebas text-xs sm:text-sm tracking-[0.18em] text-[#5b9bd5] hover:text-[#1d4ed8] flex items-center gap-1 transition-colors"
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
                className="group bg-white rounded-[4px] border border-[#bfdbfe] overflow-hidden flex flex-col justify-between transition-all hover:border-[#5b9bd5]/60 cursor-pointer"
              >
                {item.coverImage && (
                  <div className={`aspect-[16/10] w-full overflow-hidden ${item.id === "fashion-brand" ? "bg-gradient-to-b from-[#b4b7da] to-[#9fa4cf]" : "bg-slate-100"}`}>
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className={`w-full h-full ${item.id === "fashion-brand" ? "object-contain" : "object-cover"} group-hover:scale-105 transition-transform duration-300`}
                    />
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-mono font-bold tracking-normal text-[#1d4ed8] bg-[#edf5fd] px-2.5 py-0.5 rounded border border-[#bfdbfe] inline-block mb-2">
                      {item.category}
                    </span>
                    <h3 className="text-base font-bold tracking-tight text-[#0f172a] group-hover:text-[#2563eb] transition-colors mb-1.5">
                      {item.shortTitle}
                    </h3>
                    <p className="text-xs text-[#64748b] line-clamp-2 leading-relaxed mb-4">
                      {item.overview}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#bfdbfe] flex items-center justify-between text-xs font-mono mt-auto">
                    <span className="font-bold text-[#5b9bd5]">
                      {item.stat} {item.statLabel}
                    </span>
                    <span className="text-[#5b9bd5] font-bold group-hover:translate-x-1 transition-transform">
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
