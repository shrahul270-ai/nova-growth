import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import FaqAccordion from "../../components/FaqAccordion";
import { blogPosts, BlogPost } from "../blogData";
import DynamicBlogClient from "./DynamicBlogClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.id === slug);

  if (!post) {
    return {
      title: "Insights & Blog | Balaji Prime Media",
    };
  }

  const postUrl = `https://balajiprimemedia.in/blog/${post.id}`;
  const fullImageUrl = `https://balajiprimemedia.in${post.coverImage}`;
  const publishedIso = new Date(post.isoDate).toISOString();

  return {
    title: `${post.title} | Balaji Prime Media`,
    description: post.excerpt,
    alternates: {
      canonical: postUrl,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: postUrl,
      siteName: "Balaji Prime Media",
      locale: "en_US",
      type: "article",
      publishedTime: publishedIso,
      modifiedTime: publishedIso,
      authors: [post.author],
      section: post.category,
      tags: [post.tag, post.category, "SEO", "Digital Growth"],
      images: [
        {
          url: fullImageUrl,
          secureUrl: fullImageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      site: "@balajiprimemedia",
      creator: "@balajiprimemedia",
      images: [
        {
          url: fullImageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.id === slug);

  if (!post) {
    return <DynamicBlogClient slug={slug} />;
  }

  const currentIndex = blogPosts.findIndex((p) => p.id === post.id);
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;
  const relatedPosts = blogPosts.filter((p) => p.id !== post.id).slice(0, 3);

  const postUrl = `https://balajiprimemedia.in/blog/${post.id}`;
  const fullImageUrl = `https://balajiprimemedia.in${post.coverImage}`;
  const publishedIso = new Date(post.isoDate).toISOString();
  const encodedUrl = encodeURIComponent(postUrl);
  const encodedTitle = encodeURIComponent(post.title);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    headline: post.title,
    description: post.excerpt,
    image: [fullImageUrl],
    author: {
      "@type": "Person",
      name: post.author,
      jobTitle: post.authorRole,
    },
    publisher: {
      "@type": "Organization",
      name: "Balaji Prime Media",
      logo: {
        "@type": "ImageObject",
        url: "https://balajiprimemedia.in/images/bpm-complete-logo.png",
      },
    },
    datePublished: publishedIso,
    dateModified: publishedIso,
  };

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-[#0f172a] selection:bg-[#5b9bd5] selection:text-white font-satoshi overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      {/* Background Grid Pattern & Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(91, 155, 213,0.18),transparent_60%)] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-white-240 opacity-40 pointer-events-none" />

      {/* Top Navbar */}
      <div className="relative z-50">
        <Navbar activePage="blog" />
      </div>

      {/* Main Single Article Wrapper */}
      <main className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 pt-20 sm:pt-28 pb-16 sm:pb-24">
        {/* Breadcrumb Navigation in Sharp Mono Style */}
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

        {/* 1. Article Header Meta Wrapper */}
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
            <span className="text-[#0f172a]">{post.title.split(" ").slice(0, Math.ceil(post.title.split(" ").length / 2)).join(" ")} </span>
            <span className="bg-gradient-to-r from-[#2563eb] via-[#0ea5e9] to-[#6366f1] bg-clip-text text-transparent">
              {post.title.split(" ").slice(Math.ceil(post.title.split(" ").length / 2)).join(" ")}
            </span>
          </h1>

          {/* Post Meta Line */}
          <p className="post-meta flex flex-wrap items-center gap-3 text-xs font-mono text-[#64748b] pb-6 border-b border-[#bfdbfe]">
            <time dateTime={post.isoDate} className="published text-[#0f172a]">
              {post.date}
            </time>
            <span className="text-neutral-400">|</span>
            <span>BY <strong className="text-[#0f172a] uppercase">{post.author}</strong></span>
            <span className="text-neutral-400">|</span>
            <span>⏱ {post.readTime}</span>
            {post.statBadge && (
              <>
                <span className="text-neutral-400">|</span>
                <span className="text-[#5b9bd5]">
                  {post.statBadge.value} {post.statBadge.label}
                </span>
              </>
            )}
          </p>
        </header>

        {/* 2. Large Full-Color High-Resolution Cover Image */}
        <div className="overflow-hidden rounded-2xl border border-[#bfdbfe] shadow-2xl aspect-[16/9] max-h-[500px] w-full mb-10 relative bg-slate-100">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover transition-all duration-700"
          />
        </div>

        {/* 3. 2-Column Editorial Reading Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Main Article Body (8 Columns) */}
          <article className="lg:col-span-8 text-left">
            {/* Excerpt Lead Paragraph */}
            <div className="p-5 sm:p-7 rounded-xl bg-white border border-[#bfdbfe] mb-7 text-sm sm:text-[15px] text-[#475569] leading-relaxed italic">
              {post.excerpt}
            </div>

            {/* Sections & Headings */}
            <div className="space-y-8 text-[#475569]">
              {post.sections.map((section, idx) => (
                <section key={idx} className="space-y-3.5">
                  <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0f172a] pt-2 pb-2.5 border-b border-[#bfdbfe] leading-snug">
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-[13.5px] sm:text-[15px] text-[#475569] leading-[1.75] font-normal"
                    >
                      {p}
                    </p>
                  ))}

                  {/* Editorial Key Quote */}
                  {section.keyQuote && (
                    <blockquote className="my-6 p-5 sm:p-6 rounded-[4px] bg-white border-l-4 border-[#5b9bd5] text-[#0f172a] italic text-sm sm:text-[15px] leading-relaxed shadow-md">
                      &ldquo;{section.keyQuote}&rdquo;
                    </blockquote>
                  )}
                </section>
              ))}
            </div>

            {/* Key Strategic Takeaways */}
            <div className="mt-12 p-6 sm:p-8 rounded-[4px] bg-white border border-[#bfdbfe] shadow-xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-[11px] font-bold tracking-wider uppercase text-[#5b9bd5]">
                  Strategic Recap
                </span>
              </div>
              <h3 className="font-extrabold text-lg sm:text-xl tracking-tight text-[#0f172a] mb-5 leading-snug">
                Key Strategic Takeaways
              </h3>
              <ul className="space-y-3.5">
                {post.takeaways.map((item, tIdx) => (
                  <li key={tIdx} className="flex items-start gap-3 text-xs sm:text-[13.5px] text-[#475569] leading-relaxed">
                    <span className="w-5 h-5 rounded-[2px] bg-[#5b9bd5]/20 text-[#5b9bd5] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 border border-[#5b9bd5]/40 font-mono">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* FAQs if available */}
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

            {/* Author Bio Box */}
            <div className="mt-12 p-6 sm:p-7 rounded-[4px] bg-white border border-[#bfdbfe] flex flex-col sm:flex-row items-center sm:items-start gap-5">
              <div className="w-14 h-14 rounded-[4px] bg-[#5b9bd5] text-white font-bold text-xl flex items-center justify-center shrink-0 shadow-lg">
                {post.author.slice(0, 1)}
              </div>
              <div className="text-center sm:text-left">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#5b9bd5] block mb-1">
                  About the Strategist
                </span>
                <h4 className="font-bold text-base sm:text-lg tracking-tight text-[#0f172a] mb-1">{post.author}</h4>
                <p className="text-xs font-mono text-[#64748b] mb-3">{post.authorRole}</p>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Specializing in full-funnel search architecture, DR 50-90+ backlink syndication, and high-velocity programmatic Next.js infrastructure for global enterprise brands.
                </p>
              </div>
            </div>

            {/* Next / Previous Article Navigation Links */}
            <div className="mt-14 pt-8 border-t border-[#bfdbfe] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              {prevPost ? (
                <Link
                  href={`/blog/${prevPost.id}`}
                  className="flex-1 p-5 rounded-[4px] bg-white hover:bg-[#edf5fd] border border-[#bfdbfe] hover:border-[#5b9bd5] transition-colors text-left group"
                >
                  <span className="font-mono text-[11px] font-bold tracking-wider uppercase text-[#5b9bd5] block mb-1">
                    « Previous Article
                  </span>
                  <span className="font-bold text-sm tracking-tight text-[#0f172a] group-hover:text-[#1d4ed8] line-clamp-1">
                    {prevPost.title}
                  </span>
                </Link>
              ) : (
                <div className="flex-1" />
              )}

              {nextPost && (
                <Link
                  href={`/blog/${nextPost.id}`}
                  className="flex-1 p-5 rounded-[4px] bg-white hover:bg-[#edf5fd] border border-[#bfdbfe] hover:border-[#5b9bd5] transition-colors text-right group"
                >
                  <span className="font-mono text-[11px] font-bold tracking-wider uppercase text-[#5b9bd5] block mb-1">
                    Next Article »
                  </span>
                  <span className="font-bold text-sm tracking-tight text-[#0f172a] group-hover:text-[#1d4ed8] line-clamp-1">
                    {nextPost.title}
                  </span>
                </Link>
              )}
            </div>
          </article>

          {/* Editorial Sticky Sidebar (4 Columns) */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28 self-start">
            {/* Widget 1: Free Audit / Call CTA */}
            <div className="p-7 rounded-[4px] bg-white border border-[#bfdbfe] shadow-xl text-center">
              <span className="font-mono text-[11px] font-bold tracking-wider uppercase text-[#5b9bd5] block mb-2">
                Accelerate Growth
              </span>
              <h3 className="font-bold text-lg tracking-tight text-[#0f172a] mb-2 leading-snug">
                Want This Strategy for Your Site?
              </h3>
              <p className="text-xs text-[#64748b] mb-6 leading-relaxed font-normal">
                Run an instant free domain audit or speak with our enterprise SEO and Next.js engineers.
              </p>
              <div className="flex flex-col gap-3">
                <Link
                  href="/audit"
                  className="w-full text-center py-3 px-4 rounded-[4px] font-bebas text-xs tracking-[0.16em] uppercase text-white bg-[#5b9bd5] hover:bg-[#428bca] shadow-[0_10px_25px_rgba(91, 155, 213,0.35)] transition-all"
                >
                  RUN FREE WEBSITE AUDIT →
                </Link>
                <Link
                  href="/schedule-meeting"
                  className="w-full text-center py-2.5 px-4 rounded-[4px] font-bebas text-xs tracking-[0.14em] uppercase text-[#1d4ed8] font-bold bg-[#edf5fd] hover:bg-[#dbeafe] border border-[#bfdbfe] transition-colors"
                >
                  SCHEDULE STRATEGY CALL 📅
                </Link>
              </div>
            </div>

            {/* Widget 2: Social Share Buttons */}
            <div className="p-6 rounded-[4px] bg-white border border-[#bfdbfe] shadow-lg">
              <h4 className="font-bebas text-sm tracking-[0.18em] uppercase text-[#64748b] mb-3">
                SHARE THIS ARTICLE
              </h4>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-2.5 rounded-[4px] bg-[#edf5fd] hover:bg-[#dbeafe] border border-[#bfdbfe] text-xs text-[#0f172a] font-bold transition-colors font-mono"
                >
                  <span className="font-bold text-xs">𝕏</span>
                  <span>Twitter/X</span>
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-2.5 rounded-[4px] bg-[#0077b5]/10 hover:bg-[#0077b5]/20 border border-[#0077b5]/30 text-xs text-[#005885] font-bold transition-colors font-mono"
                >
                  <span>in</span>
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-2.5 rounded-[4px] bg-[#1877f2]/10 hover:bg-[#1877f2]/20 border border-[#1877f2]/30 text-xs text-[#155ec1] font-bold transition-colors font-mono"
                >
                  <span>f</span>
                  <span>Facebook</span>
                </a>
                <a
                  href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-2.5 rounded-[4px] bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-xs text-emerald-700 font-bold transition-colors font-mono"
                >
                  <span>💬</span>
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Widget 3: Related Field Insights */}
            <div className="p-6 rounded-[4px] bg-white border border-[#bfdbfe] shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-bebas text-sm tracking-[0.18em] uppercase text-[#64748b]">
                  RECENT INSIGHTS
                </h4>
                <Link href="/blog" className="font-bebas text-xs tracking-[0.14em] uppercase text-[#5b9bd5] hover:underline">
                  ALL →
                </Link>
              </div>

              <div className="flex flex-col gap-3">
                {relatedPosts.map((rPost) => (
                  <Link
                    key={rPost.id}
                    href={`/blog/${rPost.id}`}
                    className="flex items-start gap-3 p-2 rounded-[4px] hover:bg-[#edf5fd] transition-colors group"
                  >
                    <div className="w-16 h-12 rounded-md overflow-hidden shrink-0 bg-slate-100 border border-[#bfdbfe]">
                      <img
                        src={rPost.coverImage}
                        alt={rPost.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] text-[#5b9bd5] font-mono uppercase block mb-0.5">
                        {rPost.category}
                      </span>
                      <h5 className="text-sm font-bold tracking-tight text-[#0f172a] group-hover:text-[#1d4ed8] line-clamp-2 leading-tight">
                        {rPost.title}
                      </h5>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Widget 4: Topics / Categories */}
            <div className="p-6 rounded-[4px] bg-white border border-[#bfdbfe] shadow-lg">
              <h4 className="font-bebas text-sm tracking-[0.18em] uppercase text-[#64748b] mb-3">
                TOPICS &amp; FOCUS
              </h4>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "International SEO", href: "/seo-services-usa" },
                  { label: "Next.js App Router", href: "/web-development-uk" },
                  { label: "Guest Posting DR 50+", href: "/guest-posting" },
                  { label: "Technical SEO", href: "/services/seo-optimization" },
                  { label: "Core Web Vitals Audit", href: "/audit" },
                  { label: "Email Retention Workflows", href: "/services/email-marketing" },
                  { label: "Authority Backlinks", href: "/services/backlink-building" },
                  { label: "Content Strategy", href: "/services/content-writing" },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="font-bebas text-xs tracking-[0.14em] uppercase text-[#475569] bg-[#edf5fd] hover:bg-[#2563eb] hover:text-white hover:border-[#2563eb] border border-[#bfdbfe] px-3 py-1 rounded-[2px] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
