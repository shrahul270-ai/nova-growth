"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import VexorBlogHero from "../components/VexorBlogHero";
import { blogPosts, type BlogPost } from "./blogData";

export default function BlogClient() {
  const [filter, setFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [toast, setToast] = useState<string | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState<string>("");
  const [newsletterSuccess, setNewsletterSuccess] = useState<boolean>(false);
  const [dynamicPosts, setDynamicPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    let active = true;
    fetch("/api/content/blogs", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (active && data?.success && Array.isArray(data.blogs)) {
          setDynamicPosts(data.blogs);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const allPosts = useMemo(() => {
    if (dynamicPosts.length === 0) return blogPosts;
    const dynamicIds = new Set(dynamicPosts.map((p) => p.id));
    return [...dynamicPosts, ...blogPosts.filter((p) => !dynamicIds.has(p.id))];
  }, [dynamicPosts]);

  const postsPerPage = 6;

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSuccess(true);
    showToast("🎉 Subscribed to Balaji Prime Media Insights!");
  };

  const filteredPosts = useMemo(() => {
    return allPosts.filter((post) => {
      const matchesFilter = filter === "all" || post.categoryGroup === filter;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });
  }, [allPosts, filter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / postsPerPage));
  const activePageNum = Math.min(currentPage, totalPages);
  const paginatedPosts = useMemo(() => {
    const start = (activePageNum - 1) * postsPerPage;
    return filteredPosts.slice(start, start + postsPerPage);
  }, [filteredPosts, activePageNum, postsPerPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    const target = document.getElementById("articles-grid");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-[#0f172a] selection:bg-[#5b9bd5] selection:text-white font-satoshi overflow-x-clip">
      {/* Background Grid Pattern & Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(91, 155, 213,0.18),transparent_60%)] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-white-240 opacity-40 pointer-events-none" />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-20 sm:top-24 left-4 right-4 sm:left-auto sm:right-6 z-50 bg-[#0f172a] text-white border border-[#5b9bd5]/50 px-4 sm:px-5 py-3 rounded-[4px] shadow-[0_10px_35px_rgba(91, 155, 213,0.4)] flex items-center justify-between sm:justify-start gap-3 text-xs font-mono uppercase tracking-normal backdrop-blur-xl">
          <span className="w-2 h-2 rounded-full bg-[#5b9bd5] animate-ping" />
          <span>{toast}</span>
          <button
            onClick={() => setToast(null)}
            className="ml-2 text-[#64748b] hover:text-white text-xs cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Top Navbar */}
      <div className="relative z-50">
        <Navbar activePage="blog" />
      </div>

      {/* Vexor Blog Hero Header */}
      <VexorBlogHero
        onSearch={(q) => {
          setSearchQuery(q);
          setCurrentPage(1);
        }}
        searchQuery={searchQuery}
      />

      {/* Blog Articles Section */}
      <section
        id="articles-grid"
        className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16"
      >
        {/* Category Filters & Live Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12 pb-8 border-b border-[#bfdbfe]">
          {/* Category Filter Pills in Sharp 4px Geometry */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "all", label: "All Insights" },
              { id: "seo", label: "International SEO" },
              { id: "dev", label: "Next.js & Engineering" },
              { id: "marketing", label: "Email & Retention" },
              { id: "ai", label: "Google AI & SGE" },
            ].map((cat) => {
              const isSelected = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setFilter(cat.id);
                    setCurrentPage(1);
                    showToast(`Filtered by ${cat.label}`);
                  }}
                  className={`px-4 py-2 rounded-[4px] font-bold text-xs tracking-normal uppercase transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-[#5b9bd5] text-white shadow-[0_4px_14px_rgba(91, 155, 213,0.35)] border border-[#5b9bd5]"
                      : "bg-white text-[#475569] hover:text-[#0f172a] hover:bg-[#edf5fd] border border-[#bfdbfe] hover:border-blue-200"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Search Input Box */}
          <div className="relative w-full md:w-80">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748b] text-xs">
              🔍
            </span>
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-9 pr-8 py-2.5 rounded-[4px] text-xs text-[#0f172a] bg-white border border-[#bfdbfe] focus:border-[#5b9bd5] focus:outline-none placeholder:text-[#64748b] font-satoshi transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#64748b] hover:text-[#0f172a]"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* 3-Column Blog Grid */}
        {paginatedPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedPosts.map((post) => (
              <article
                key={post.id}
                className="group bg-white hover:bg-[#f8fafc] border border-[#bfdbfe] hover:border-[#2563eb] rounded-xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                {/* 1. Full Color Cover Image */}
                <Link
                  href={`/blog/${post.id}`}
                  prefetch={false}
                  className="block overflow-hidden relative aspect-[16/10] bg-slate-100"
                >
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500 ease-out"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 text-[10px] font-mono font-bold uppercase tracking-normal bg-white/95 text-[#1d4ed8] border border-[#bfdbfe] px-2.5 py-1 rounded shadow-sm">
                    {post.category}
                  </span>
                </Link>

                {/* 2. Content Body */}
                <div className="p-6 flex flex-col flex-1">
                  {/* Meta info: Date & Reading time */}
                  <div className="flex items-center gap-2 text-xs font-mono text-[#64748b] mb-3">
                    <time dateTime={post.isoDate}>{post.date}</time>
                    <span>•</span>
                    <span>{post.readTime}</span>
                    {post.tag && (
                      <>
                        <span>•</span>
                        <span className="text-[#1d4ed8] font-semibold">{post.tag}</span>
                      </>
                    )}
                  </div>

                  {/* Title */}
                  <h2 className="text-base sm:text-[17px] font-bold text-[#0f172a] group-hover:text-[#1d4ed8] transition-colors leading-snug line-clamp-2 mb-2 tracking-tight">
                    <Link href={`/blog/${post.id}`} prefetch={false} className="hover:underline">
                      {post.title}
                    </Link>
                  </h2>

                  {/* Excerpt */}
                  <p className="text-xs text-[#64748b] line-clamp-3 leading-relaxed mb-6 font-normal">
                    {post.excerpt}
                  </p>

                  {/* 3. Card Footer */}
                  <div className="pt-4 border-t border-[#bfdbfe] flex items-center justify-between text-xs mt-auto">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-[2px] bg-[#0f172a] text-white font-bold text-xs flex items-center justify-center">
                        {post.author.slice(0, 1)}
                      </div>
                      <span className="text-[#475569] text-xs font-mono">{post.author}</span>
                    </div>

                    <Link
                      href={`/blog/${post.id}`}
                      prefetch={false}
                      className="font-bold text-xs tracking-normal uppercase text-[#1d4ed8] font-bold group-hover:text-[#0f172a] flex items-center gap-1.5 transition-colors"
                    >
                      <span>READ MORE</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center bg-white rounded-[4px] border border-[#bfdbfe] p-8">
            <span className="text-4xl block mb-3">🔍</span>
            <h3 className="font-bold text-lg tracking-tight text-[#0f172a] mb-2">No matching articles found</h3>
            <p className="text-xs text-[#64748b] mb-6 font-mono">
              Try searching for different keywords or reset your category filter.
            </p>
            <button
              onClick={() => {
                setFilter("all");
                setSearchQuery("");
                setCurrentPage(1);
              }}
              className="px-6 py-3 rounded-[4px] bg-[#5b9bd5] hover:bg-[#428bca] text-white font-bold text-xs tracking-normal uppercase transition-colors"
            >
              RESET FILTERS →
            </button>
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-3 mt-14 pt-8 border-t border-[#bfdbfe]">
            <button
              type="button"
              disabled={activePageNum === 1}
              onClick={() => handlePageChange(activePageNum - 1)}
              className={`px-4 py-2.5 rounded-[4px] font-bold text-xs tracking-normal uppercase transition-all flex items-center gap-1.5 ${
                activePageNum === 1
                  ? "opacity-40 cursor-not-allowed text-neutral-600 border border-slate-100"
                  : "bg-white text-[#0f172a] hover:bg-[#5b9bd5] hover:text-white border border-[#bfdbfe] cursor-pointer"
              }`}
            >
              <span>«</span>
              <span>NEWER ENTRIES</span>
            </button>

            <div className="flex items-center gap-1.5">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                const isActive = pageNum === activePageNum;
                return (
                  <button
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    className={`w-9 h-9 rounded-[4px] font-bold text-xs tracking-[0.1em] transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#5b9bd5] text-white shadow-[0_4px_14px_rgba(91, 155, 213,0.35)] border border-[#5b9bd5]"
                        : "bg-white text-[#475569] hover:text-[#1d4ed8] hover:border-[#5b9bd5] border border-[#bfdbfe]"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={activePageNum === totalPages}
              onClick={() => handlePageChange(activePageNum + 1)}
              className={`px-4 py-2.5 rounded-[4px] font-bold text-xs tracking-normal uppercase transition-all flex items-center gap-1.5 ${
                activePageNum === totalPages
                  ? "opacity-40 cursor-not-allowed text-neutral-600 border border-slate-100"
                  : "bg-white text-[#0f172a] hover:bg-[#5b9bd5] hover:text-white border border-[#bfdbfe] cursor-pointer"
              }`}
            >
              <span>OLDER ENTRIES</span>
              <span>»</span>
            </button>
          </div>
        )}
      </section>

      {/* Newsletter Signup */}
      <section className="relative py-12 sm:py-14 px-6 sm:px-12 z-10 max-w-[1320px] mx-auto">
        <div className="bg-white rounded-2xl p-8 sm:p-12 text-[#0f172a] text-center border border-[#bfdbfe] shadow-2xl">
          <span className="text-xs font-mono font-bold tracking-wide text-[#1d4ed8] uppercase block mb-2">
            Weekly Briefing
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-2.5 text-[#0f172a] leading-snug">
            Get Bi-Weekly Digital Growth Breakdowns
          </h2>
          <p className="text-xs sm:text-[13.5px] text-[#64748b] max-w-xl mx-auto mb-7 font-normal leading-relaxed">
            Zero fluff. Real search optimization tactics, DR 50-90+ backlink strategies, and high-converting Next.js engineering delivered to your inbox.
          </p>

          {newsletterSuccess ? (
            <div className="bg-[#edf5fd] border border-[#bfdbfe] text-[#1d4ed8] font-bold py-3 px-6 rounded-xl max-w-md mx-auto text-xs uppercase">
              ✓ You&apos;re subscribed! Look out for our upcoming search breakdown.
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                required
                type="email"
                placeholder="Enter work email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl text-xs text-[#0f172a] bg-[#edf5fd] border border-[#bfdbfe] focus:border-[#5b9bd5] outline-none font-sans"
              />
              <button
                type="submit"
                className="bg-[#5b9bd5] hover:bg-[#428bca] text-white font-bold text-xs tracking-wide uppercase px-6 py-3 rounded-xl shadow-[0_10px_25px_rgba(91, 155, 213,0.35)] transition-all cursor-pointer whitespace-nowrap"
              >
                Subscribe Free →
              </button>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
