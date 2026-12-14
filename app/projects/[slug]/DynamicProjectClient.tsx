"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import type { CaseStudyData } from "../projectsData";

export default function DynamicProjectClient({ slug }: { slug: string }) {
  const [study, setStudy] = useState<CaseStudyData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch(`/api/content/projects?slug=${encodeURIComponent(slug)}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (active) {
          setStudy(data?.project || null);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#f8fafc] text-[#0f172a] font-satoshi flex flex-col">
        <Navbar activePage="projects" />
        <main className="flex-1 max-w-[1320px] w-full mx-auto px-6 sm:px-12 pt-36 pb-24">
          <div className="animate-pulse space-y-6">
            <div className="h-4 w-48 bg-slate-200 rounded" />
            <div className="h-10 w-3/4 bg-slate-200 rounded" />
            <div className="h-72 w-full bg-slate-200 rounded-2xl" />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!study) {
    return (
      <div className="min-h-screen bg-[#f8fafc] text-[#0f172a] font-satoshi flex flex-col">
        <Navbar activePage="projects" />
        <main className="flex-1 max-w-2xl w-full mx-auto px-6 pt-36 pb-24 text-center">
          <h1 className="text-2xl font-extrabold text-[#0f172a] mb-3">Case Study Not Found</h1>
          <p className="text-sm text-[#64748b] mb-6">
            The project you requested could not be found or has been removed.
          </p>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[4px] bg-[#5b9bd5] hover:bg-[#428bca] text-white font-bold text-xs uppercase"
          >
            Back to All Projects →
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const words = study.title.split(" ");
  const mid = Math.ceil(words.length / 2);

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-[#0f172a] selection:bg-[#5b9bd5] selection:text-white font-satoshi antialiased overflow-x-hidden">
      <div className="pointer-events-none absolute inset-0 z-0 bg-grid-white-240" aria-hidden="true" />

      <div className="relative z-40">
        <Navbar activePage="projects" />
      </div>

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 sm:px-12 pt-8 sm:pt-12 text-left">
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
          <span className="text-[#5b9bd5] font-bold truncate max-w-xs">
            {study.shortTitle.toUpperCase()}
          </span>
        </nav>
      </div>

      <article className="relative z-10 max-w-[1320px] mx-auto px-6 sm:px-12 pt-8 pb-24 sm:pb-32">
        <header className="mb-10 text-left">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="text-xs font-bold tracking-wider uppercase text-[#5b9bd5] bg-[#edf5fd] border border-[#bfdbfe] px-3.5 py-1 rounded-[2px]">
              🏆 {study.category}
            </span>
            <span className="font-mono text-xs text-[#475569] bg-[#edf5fd] border border-[#bfdbfe] px-3 py-1 rounded-[2px]">
              📍 {study.client}
            </span>
            <span className="font-mono text-xs text-[#64748b] bg-[#edf5fd] border border-[#bfdbfe] px-3 py-1 rounded-[2px]">
              ⏱️ {study.timeline}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0f172a] leading-[1.15] mb-4">
            <span className="text-[#0f172a]">{words.slice(0, mid).join(" ")} </span>
            <span className="bg-gradient-to-r from-[#2563eb] via-[#0ea5e9] to-[#6366f1] bg-clip-text text-transparent">
              {words.slice(mid).join(" ")}
            </span>
          </h1>
        </header>

        {study.coverImage && (
          <div className="overflow-hidden rounded-2xl border border-[#bfdbfe] shadow-2xl aspect-[16/9] max-h-[500px] w-full mb-10 relative bg-slate-100">
            <img
              src={study.coverImage}
              alt={study.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="bg-white text-[#0f172a] rounded-[4px] p-8 sm:p-12 shadow-2xl mb-12 border border-[#bfdbfe] relative overflow-hidden text-left">
          <div className="relative z-10">
            <div className="font-mono text-[11px] font-bold tracking-wider text-[#5b9bd5] mb-2 flex items-center gap-2 uppercase">
              <span className="w-2 h-2 rounded-full bg-[#5b9bd5] animate-ping" />
              PRIMARY COMMERCIAL MILESTONE
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0f172a] mt-1">
              {study.stat}{" "}
              <span className="text-[#5b9bd5] text-xl sm:text-2xl">{study.statLabel}</span>
            </div>
            <p className="text-xs sm:text-[14px] text-[#475569] mt-2.5 max-w-2xl leading-relaxed font-normal">
              {study.heroMetric}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-10 text-left">
          {study.metrics?.map((m, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[4px] p-5 border border-[#bfdbfe] shadow-xs flex flex-col justify-between"
            >
              <div className="font-extrabold text-xl sm:text-2xl tracking-tight text-[#5b9bd5] mb-1">
                {m.value}
              </div>
              <div>
                <div className="font-bold text-xs sm:text-[13px] tracking-tight text-[#0f172a]">
                  {m.label}
                </div>
                <div className="text-[11px] font-mono text-[#64748b] mt-1">{m.detail}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-[4px] p-7 sm:p-9 border border-[#bfdbfe] shadow-xs mb-10 text-left">
          <span className="font-mono text-[11px] font-bold tracking-wider text-[#5b9bd5] uppercase block mb-2.5">
            Executive Summary
          </span>
          <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed font-normal">
            {study.overview}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 text-left">
          <div className="bg-white rounded-[4px] p-7 border border-[#bfdbfe] shadow-xs">
            <span className="font-mono text-[11px] font-bold tracking-wider text-rose-500 uppercase block mb-2">
              The Bottleneck
            </span>
            <h3 className="font-extrabold text-lg sm:text-xl tracking-tight text-[#0f172a] mb-3.5">
              {study.challenge?.heading}
            </h3>
            <ul className="space-y-3">
              {study.challenge?.points?.map((pt, i) => (
                <li key={i} className="flex items-start gap-3 text-xs sm:text-[13px] text-[#475569]">
                  <span className="text-rose-400 font-bold shrink-0 mt-0.5 font-mono">✕</span>
                  <span className="leading-relaxed">{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-[4px] p-7 border border-[#bfdbfe] shadow-xs">
            <span className="font-mono text-[11px] font-bold tracking-wider text-[#5b9bd5] uppercase block mb-2">
              The Strategy
            </span>
            <h3 className="font-extrabold text-lg sm:text-xl tracking-tight text-[#0f172a] mb-2.5">
              {study.solution?.heading}
            </h3>
            <p className="text-xs sm:text-[13px] text-[#475569] mb-3.5 leading-relaxed font-normal">
              {study.solution?.description}
            </p>
            <ul className="space-y-3">
              {study.solution?.keyPoints?.map((pt, i) => (
                <li key={i} className="flex items-start gap-3 text-xs sm:text-[13px] text-[#475569]">
                  <span className="text-[#5b9bd5] font-bold shrink-0 mt-0.5 font-mono">✓</span>
                  <span className="leading-relaxed">{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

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
                {study.deliverables?.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 bg-slate-50 p-4 rounded-[2px] border border-slate-100 text-xs font-mono text-[#475569]"
                  >
                    <span className="text-[#5b9bd5] font-bold">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t md:border-t-0 md:border-l border-[#bfdbfe] md:pl-8">
              <span className="font-mono text-xs font-bold tracking-wider text-[#475569] uppercase block mb-3">
                DEPLOYED STACK
              </span>
              <div className="flex flex-wrap gap-2">
                {study.tech?.map((t, idx) => (
                  <span
                    key={idx}
                    className="bg-[#edf5fd] text-[#475569] border border-[#bfdbfe] px-3 py-1.5 rounded-[2px] font-mono text-xs shadow-2xs"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-6 p-4 rounded-[2px] bg-slate-50 border border-[#bfdbfe] text-xs font-mono">
                <div className="text-[#64748b] mb-1">TARGET MARKET //</div>
                <div className="text-[#0f172a] font-bold">{study.country}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[4px] bg-[#5b9bd5] hover:bg-[#428bca] text-white font-bold text-xs uppercase transition-colors"
          >
            ← Back to All Case Studies
          </Link>
        </div>
      </article>

      <Footer />
    </div>
  );
}
