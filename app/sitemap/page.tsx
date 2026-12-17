import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageHeaderBackdrop, { HeaderVisualCard } from "../components/PageHeaderBackdrop";
import { servicesData } from "../services/servicesData";
import { caseStudiesData } from "../projects/projectsData";
import { blogPosts } from "../blog/blogData";

export const metadata: Metadata = {
  title: "Website Sitemap | Balaji Prime Media",
  description:
    "Complete HTML sitemap of Balaji Prime Media — browse all SEO, Next.js web development, Digital PR, Guest Posting DR 50-90+, regional pages, case studies, and blog guides.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
  keywords: [
    "Balaji Prime Media Sitemap",
    "SEO Agency & Web Development Jaipur",
    "Technical & Semantic SEO",
    "Next.js web architecture",
    "White-Hat Digital PR",
    "Guest Posting DR 50-90+",
    "Editorial Backlinks",
    "SEO Services USA",
    "Web Development UK",
  ],
  alternates: {
    canonical: "https://balajiprimemedia.in/sitemap",
  },
  openGraph: {
    title: "Website Sitemap | Balaji Prime Media",
    description:
      "Browse the full architecture of Balaji Prime Media: SEO services, Digital PR, Next.js web development, case studies, and technical resources.",
    url: "https://balajiprimemedia.in/sitemap",
    siteName: "Balaji Prime Media",
    locale: "en_US",
    type: "website",
  },
};

const corePages = [
  { href: "/", title: "Home — SEO Agency & Web Development Jaipur", tag: "CORE" },
  { href: "/services", title: "All SEO & Engineering Services", tag: "SERVICES" },
  { href: "/guest-posting", title: "Digital PR & Guest Posting (DR 50–90+)", tag: "OUTREACH" },
  { href: "/projects", title: "Client Case Studies & Portfolio", tag: "RESULTS" },
  { href: "/blog", title: "SEO & Next.js Engineering Insights Blog", tag: "BLOG" },
  { href: "/about-us", title: "About Balaji Prime Media", tag: "AGENCY" },
  { href: "/contact-us", title: "Contact Us & Strategy Call", tag: "CONTACT" },
];

const regionalAndGrowthPages = [
  { href: "/seo-services-usa", title: "SEO Services USA", tag: "REGION" },
  { href: "/web-development-uk", title: "Web Development UK", tag: "REGION" },
  { href: "/audit", title: "Free Instant 20-Point Website SEO Audit", tag: "TOOL" },
  { href: "/schedule-meeting", title: "Schedule a Growth Strategy Meeting", tag: "BOOKING" },
];

const supportAndLegalPages = [
  { href: "/faq", title: "Frequently Asked Questions (FAQ)", tag: "DOCS" },
  { href: "/help-center", title: "Client Help & Support Center", tag: "SUPPORT" },
  { href: "/feedback", title: "Client Feedback & Reviews", tag: "TRUST" },
  { href: "/privacy-policy", title: "Data Privacy & Governance", tag: "LEGAL" },
  { href: "/terms", title: "Terms of Service SLA", tag: "LEGAL" },
  { href: "/sitemap.xml", title: "XML Sitemap Feed (Search Engines)", tag: "XML", external: true },
];

export default function SitemapPage() {
  const totalUrls =
    corePages.length +
    regionalAndGrowthPages.length +
    servicesData.length +
    caseStudiesData.length +
    blogPosts.length +
    supportAndLegalPages.length;

  return (
    <div className="min-h-screen bg-[#f0f7ff] text-[#0f172a] font-satoshi bg-grid-white-240 selection:bg-[#5b9bd5] selection:text-white flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 sm:pt-28 pb-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Header Schematic Card */}
        <section className="relative overflow-hidden rounded-3xl border border-[#bfdbfe] bg-gradient-to-br from-white via-[#f8fbff] to-[#edf5fd] p-8 sm:p-10 shadow-sm mb-8">
          <PageHeaderBackdrop imageSrc="/images/headers/projects-header.jpg" variant="light" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e0f2fe] border border-[#bae6fd] text-[#0369a1] text-xs font-mono uppercase tracking-normal mb-4">
                <span className="w-2 h-2 rounded-full bg-[#2563eb] animate-pulse" />
                <span>Website Directory ({totalUrls} Pages)</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.15] text-[#0f172a] mb-4">
                Website{" "}
                <span className="bg-gradient-to-r from-[#2563eb] via-[#0ea5e9] to-[#6366f1] bg-clip-text text-transparent">
                  Sitemap
                </span>
              </h1>
              <p className="text-[#475569] text-[13px] sm:text-[15px] max-w-3xl leading-relaxed mb-6">
                Complete directory of every page on Balaji Prime Media — Technical &amp; Semantic SEO,
                White-Hat Digital PR, Guest Posting DR 50–90+, Next.js Web Architecture, Case Studies,
                and Engineering Resources.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/audit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all"
                >
                  Run Free SEO Audit
                </Link>
                <a
                  href="/sitemap.xml"
                  rel="nofollow"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-[#bfdbfe] text-[#1e40af] font-mono text-xs sm:text-sm hover:bg-[#eff6ff] transition-colors"
                >
                  View /sitemap.xml
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeaderVisualCard
                imageSrc="/images/headers/projects-header.jpg"
                alt="Balaji Prime Media architectural sitemap directory visual"
                badge="Site Architecture"
                variant="light"
              />
            </div>
          </div>
        </section>

        {/* Top Architecture Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Core Pages */}
          <section className="rounded-2xl border border-[#bfdbfe] bg-white p-6 shadow-sm">
            <div className="text-xs font-mono uppercase tracking-widest text-[#2563eb] mb-2">
              // 01. PRIMARY NAVIGATION
            </div>
            <h2 className="text-base sm:text-lg font-bold text-[#0f172a] mb-3.5">Core Pages</h2>
            <ul className="space-y-2.5">
              {corePages.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 border border-transparent hover:border-[#bfdbfe] hover:bg-[#f0f7ff] transition-all"
                  >
                    <span className="text-sm font-medium text-[#1e293b] group-hover:text-[#2563eb]">
                      {item.title}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#eff6ff] text-[#2563eb] shrink-0">
                      {item.tag}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Regional & Growth Systems */}
          <section className="rounded-2xl border border-[#bfdbfe] bg-white p-6 shadow-sm">
            <div className="text-xs font-mono uppercase tracking-widest text-[#2563eb] mb-2">
              // 02. REGIONAL &amp; CONVERSION
            </div>
            <h2 className="text-base sm:text-lg font-bold text-[#0f172a] mb-3.5">Global Markets &amp; Tools</h2>
            <ul className="space-y-2.5">
              {regionalAndGrowthPages.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 border border-transparent hover:border-[#bfdbfe] hover:bg-[#f0f7ff] transition-all"
                  >
                    <span className="text-sm font-medium text-[#1e293b] group-hover:text-[#2563eb]">
                      {item.title}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#eff6ff] text-[#2563eb] shrink-0">
                      {item.tag}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Support & Governance */}
          <section className="rounded-2xl border border-[#bfdbfe] bg-white p-6 shadow-sm">
            <div className="text-xs font-mono uppercase tracking-widest text-[#2563eb] mb-2">
              // 03. VERIFICATION &amp; SLA
            </div>
            <h2 className="text-base sm:text-lg font-bold text-[#0f172a] mb-3.5">Support &amp; Legal</h2>
            <ul className="space-y-2.5">
              {supportAndLegalPages.map((item) => (
                <li key={item.href}>
                  {item.external ? (
                    <a
                      href={item.href}
                      rel="nofollow"
                      className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 border border-transparent hover:border-[#bfdbfe] hover:bg-[#f0f7ff] transition-all"
                    >
                      <span className="text-sm font-medium text-[#1e293b] group-hover:text-[#2563eb]">
                        {item.title}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#eff6ff] text-[#2563eb] shrink-0">
                        {item.tag}
                      </span>
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 border border-transparent hover:border-[#bfdbfe] hover:bg-[#f0f7ff] transition-all"
                    >
                      <span className="text-sm font-medium text-[#1e293b] group-hover:text-[#2563eb]">
                        {item.title}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#eff6ff] text-[#2563eb] shrink-0">
                        {item.tag}
                      </span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Services, Case Studies & Blog */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Services */}
          <section className="rounded-2xl border border-[#bfdbfe] bg-white p-6 shadow-sm">
            <div className="text-xs font-mono uppercase tracking-widest text-[#2563eb] mb-2">
              // 04. SERVICE CATALOG ({servicesData.length})
            </div>
            <h2 className="text-base sm:text-lg font-bold text-[#0f172a] mb-3.5">SEO &amp; Engineering Services</h2>
            <ul className="space-y-2.5">
              {servicesData.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.id}`}
                    className="group block rounded-xl px-3 py-2.5 border border-transparent hover:border-[#bfdbfe] hover:bg-[#f0f7ff] transition-all"
                  >
                    <div className="text-sm font-semibold text-[#1e293b] group-hover:text-[#2563eb]">
                      {service.shortTitle}
                    </div>
                    <div className="text-xs text-[#64748b] mt-0.5">{service.category}</div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Case Studies */}
          <section className="rounded-2xl border border-[#bfdbfe] bg-white p-6 shadow-sm">
            <div className="text-xs font-mono uppercase tracking-widest text-[#2563eb] mb-2">
              // 05. CLIENT RESULTS ({caseStudiesData.length})
            </div>
            <h2 className="text-base sm:text-lg font-bold text-[#0f172a] mb-3.5">Case Studies</h2>
            <ul className="space-y-2.5">
              {caseStudiesData.map((cs) => (
                <li key={cs.id}>
                  <Link
                    href={`/projects/${cs.id}`}
                    className="group block rounded-xl px-3 py-2.5 border border-transparent hover:border-[#bfdbfe] hover:bg-[#f0f7ff] transition-all"
                  >
                    <div className="text-sm font-semibold text-[#1e293b] group-hover:text-[#2563eb]">
                      {cs.title}
                    </div>
                    <div className="text-xs text-[#64748b] mt-0.5">
                      {cs.category} • {cs.stat} {cs.statLabel}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Blog Posts */}
          <section className="rounded-2xl border border-[#bfdbfe] bg-white p-6 shadow-sm">
            <div className="text-xs font-mono uppercase tracking-widest text-[#2563eb] mb-2">
              // 06. EDITORIAL BLOG ({blogPosts.length})
            </div>
            <h2 className="text-base sm:text-lg font-bold text-[#0f172a] mb-3.5">SEO &amp; Web Guides</h2>
            <ul className="space-y-2.5">
              {blogPosts.map((post) => (
                <li key={post.id}>
                  <Link
                    href={`/blog/${post.id}`}
                    className="group block rounded-xl px-3 py-2.5 border border-transparent hover:border-[#bfdbfe] hover:bg-[#f0f7ff] transition-all"
                  >
                    <div className="text-sm font-semibold text-[#1e293b] group-hover:text-[#2563eb] line-clamp-2">
                      {post.title}
                    </div>
                    <div className="text-xs text-[#64748b] mt-0.5">
                      {post.category} • {post.readTime}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
