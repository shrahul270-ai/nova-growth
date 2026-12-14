"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import FaqAccordion from "../../components/FaqAccordion";
import type { BlogPost } from "../blogData";

export default function DynamicBlogClient({ slug }: { slug: string }) {
  const [post, setPost] = useState<BlogPost | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch(`/api/content/blogs?slug=${encodeURIComponent(slug)}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (active) {
          setPost(data?.blog || null);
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
        <Navbar activePage="blog" />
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

  if (!post) {
    return (
      <div className="min-h-screen bg-[#f8fafc] text-[#0f172a] font-satoshi flex flex-col">
        <Navbar activePage="blog" />
        <main className="flex-1 max-w-2xl w-full mx-auto px-6 pt-36 pb-24 text-center">
          <h1 className="text-2xl font-extrabold text-[#0f172a] mb-3">Article Not Found</h1>
          <p className="text-sm text-[#64748b] mb-6">
            The blog post you requested could not be found or has been removed.
          </p>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[4px] bg-[#5b9bd5] hover:bg-[#428bca] text-white font-bold text-xs uppercase"
          >
            Back to All Blogs →
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const words = post.title.split(" ");
  const mid = Math.ceil(words.length / 2);

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-[#0f172a] selection:bg-[#5b9bd5] selection:text-white font-satoshi overflow-x-clip">
      <div className="relative z-50">
        <Navbar activePage="blog" />
      </div>

      <main className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 pt-20 sm:pt-28 pb-16 sm:pb-24">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#64748b] mb-8"
        >
          <Link href="/" className="hover:text-[#0f172a] transition-colors">
            HOME
          </Link>
          <span className="text-slate-400">/</span>
          <Link href="/blog" className="hover:text-[#0f172a] transition-colors">
            BLOG
          </Link>
          <span className="text-slate-400">/</span>
          <span className="text-[#1d4ed8] font-bold">{post.category}</span>
          <span className="text-slate-400">/</span>
          <span className="text-[#475569] truncate max-w-[200px] sm:max-w-xs">{post.title}</span>
        </nav>

        <header className="mb-10 text-left">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#5b9bd5] bg-[#edf5fd] border border-[#bfdbfe] px-3 py-1 rounded-[2px]">
              {post.category}
            </span>
            {post.tag && (
              <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#64748b] bg-[#f8fafc] border border-[#bfdbfe] px-3 py-1 rounded-[2px]">
                {post.tag}
              </span>
            )}
          </div>

          <h1 className="entry-title text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0f172a] leading-[1.15] mb-4">
            <span className="text-[#0f172a]">{words.slice(0, mid).join(" ")} </span>
            <span className="bg-gradient-to-r from-[#2563eb] via-[#0ea5e9] to-[#6366f1] bg-clip-text text-transparent">
              {words.slice(mid).join(" ")}
            </span>
          </h1>

          <p className="post-meta flex flex-wrap items-center gap-3 text-xs font-mono text-[#64748b] pb-6 border-b border-[#bfdbfe]">
            <time dateTime={post.isoDate} className="published text-[#0f172a]">
              {post.date}
            </time>
            <span className="text-neutral-400">|</span>
            <span>
              BY <strong className="text-[#0f172a] uppercase">{post.author}</strong>
            </span>
            <span className="text-neutral-400">|</span>
            <span>⏱ {post.readTime}</span>
          </p>
        </header>

        <div className="overflow-hidden rounded-2xl border border-[#bfdbfe] shadow-2xl aspect-[16/9] max-h-[500px] w-full mb-10 relative bg-slate-100">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <article className="lg:col-span-8 text-left">
            <div className="p-5 sm:p-7 rounded-xl bg-white border border-[#bfdbfe] mb-7 text-sm sm:text-[15px] text-[#475569] leading-relaxed italic">
              {post.excerpt}
            </div>

            <div className="space-y-8 text-[#475569]">
              {post.sections?.map((section, idx) => (
                <section key={idx} className="space-y-3.5">
                  <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] pt-2 pb-2.5 border-b border-[#bfdbfe] leading-snug">
                    {section.heading}
                  </h2>

                  {section.paragraphs?.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-[13.5px] sm:text-[15px] text-[#475569] leading-[1.75] font-normal"
                    >
                      {p}
                    </p>
                  ))}

                  {section.keyQuote && (
                    <blockquote className="my-6 p-5 sm:p-6 rounded-[4px] bg-white border-l-4 border-[#5b9bd5] text-[#0f172a] italic text-sm sm:text-[15px] leading-relaxed shadow-md">
                      &ldquo;{section.keyQuote}&rdquo;
                    </blockquote>
                  )}
                </section>
              ))}
            </div>

            {post.takeaways && post.takeaways.length > 0 && (
              <div className="mt-12 p-6 sm:p-8 rounded-[4px] bg-white border border-[#bfdbfe] shadow-xl">
                <span className="font-mono text-[11px] font-bold tracking-wider uppercase text-[#5b9bd5] block mb-2">
                  Strategic Recap
                </span>
                <h3 className="font-extrabold text-lg sm:text-xl tracking-tight text-[#0f172a] mb-5 leading-snug">
                  Key Strategic Takeaways
                </h3>
                <ul className="space-y-3.5">
                  {post.takeaways.map((item, tIdx) => (
                    <li
                      key={tIdx}
                      className="flex items-start gap-3 text-xs sm:text-[13.5px] text-[#475569] leading-relaxed"
                    >
                      <span className="w-5 h-5 rounded-[2px] bg-[#5b9bd5]/20 text-[#5b9bd5] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 border border-[#5b9bd5]/40 font-mono">
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {post.faqs && post.faqs.length > 0 && (
              <div className="mt-12">
                <span className="font-mono text-[11px] tracking-wider uppercase text-[#1d4ed8] font-bold block mb-1.5">
                  Inquiries &amp; Clarifications
                </span>
                <h3 className="font-extrabold text-xl sm:text-2xl tracking-tight text-[#0f172a] mb-5 leading-snug">
                  Frequently Asked Questions
                </h3>
                <FaqAccordion items={post.faqs} />
              </div>
            )}

            <div className="mt-12 p-6 sm:p-7 rounded-[4px] bg-white border border-[#bfdbfe] flex flex-col sm:flex-row items-center sm:items-start gap-5">
              <div className="w-14 h-14 rounded-[4px] bg-[#5b9bd5] text-white font-bold text-xl flex items-center justify-center shrink-0 shadow-lg">
                {post.author.slice(0, 1)}
              </div>
              <div className="text-center sm:text-left">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#5b9bd5] block mb-1">
                  About the Strategist
                </span>
                <h4 className="font-bold text-base sm:text-lg tracking-tight text-[#0f172a] mb-1">
                  {post.author}
                </h4>
                <p className="text-xs font-mono text-[#64748b] mb-3">{post.authorRole}</p>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Published directly via Balaji Prime Media Editorial CMS.
                </p>
              </div>
            </div>

            <div className="mt-10">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-[4px] bg-[#5b9bd5] hover:bg-[#428bca] text-white font-bold text-xs uppercase transition-colors"
              >
                ← Back to All Insights
              </Link>
            </div>
          </article>

          <aside className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-[4px] bg-white border border-[#bfdbfe] shadow-md">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#5b9bd5] block mb-2">
                Scale With Us
              </span>
              <h3 className="font-extrabold text-lg text-[#0f172a] mb-2">
                Want Results Like This For Your Brand?
              </h3>
              <p className="text-xs text-[#64748b] leading-relaxed mb-5">
                Talk to our engineering and SEO team to audit your website and build an actionable roadmap.
              </p>
              <Link
                href="/contact"
                className="block w-full text-center px-5 py-3 rounded-[4px] bg-[#0f172a] hover:bg-[#1e293b] text-white font-bold text-xs uppercase transition-colors"
              >
                Book Strategy Audit →
              </Link>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
