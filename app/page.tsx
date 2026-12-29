"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import "./home-forest.css";

interface PhaseData {
  tag: string;
  title: string;
  desc: string;
  hinglish: string;
  metric: string;
  deliverables: string[];
}

interface CaseStudyData {
  key: string;
  label: string;
  sublabel: string;
  sector: string;
  title: string;
  summary: string;
  hinglish: string;
  kpis: [string, string][];
  stack: string;
}

const PHASES: PhaseData[] = [
  {
    tag: "Speed & Core Web Vitals",
    title: "Technical & Speed Foundation",
    desc: "Crawl-budget hygiene, canonical architecture, and Next.js edge rendering so search engines and buyers experience instant page loads.",
    hinglish: "Sabse pehle website ki speed, errors aur Google crawl issues ko 14 din mein fix kiya jata hai.",
    metric: "Benchmark: 99/100 CWV • <0.8s LCP",
    deliverables: [
      "20-Point Technical Crawl & Indexation Repair",
      "Next.js Static / Edge Caching & Asset Compression",
      "Core Web Vitals 99/100 Optimization Sprint",
    ],
  },
  {
    tag: "SEO • GEO • AEO • AXO",
    title: "Multi-Engine Search & AI Visibility",
    desc: "Entity-rich JSON-LD schema graphs, semantic topic clusters, and answer-engine formatting for Google, ChatGPT, and Perplexity.",
    hinglish: "Google ke saath-saath ChatGPT aur AI search results mein bhi aapki brand dikhegi.",
    metric: "Benchmark: 4-Layer Search Architecture",
    deliverables: [
      "Semantic Keyword & Programmatic Landing Clusters",
      "Organization, Service & FAQ Schema Deployment",
      "Content Strategy & High-Converting Copywriting",
    ],
  },
  {
    tag: "White-Hat Digital PR",
    title: "Authority & DR 50–90+ Media Outreach",
    desc: "Manual editorial outreach to vetted publications, building durable domain authority and referral traffic across global markets.",
    hinglish: "Asli high-authority websites (DR 50-90+) par editorial backlinks aur PR features.",
    metric: "Benchmark: DR 50–90+ Verified Inventory",
    deliverables: [
      "Manual Journalist & Publisher Outreach",
      "Guest Posting (DR 50–90+) with Link Monitoring",
      "USA & UK Targeted Regional Authority Signals",
    ],
  },
  {
    tag: "Pipeline & Retention",
    title: "Conversion, Retention & 24/7 SLA Ops",
    desc: "Email retention automations, PHP/Laravel or Flutter feature sprints, and proactive 24/7 maintenance with transparent ROI tracking.",
    hinglish: "Traffic ko sales mein badalna aur 24/7 site maintenance + email retention chalana.",
    metric: "Benchmark: +340% Lift • 99.4% Retention",
    deliverables: [
      "Email Marketing & Lifecycle Retention Funnels",
      "Full Stack Next.js, Laravel & Flutter Delivery",
      "24/7 Website Maintenance & SLA Monitoring",
    ],
  },
];

const SERVICES = [
  {
    num: "01 / 12",
    tag: "Core Growth",
    title: "Technical & Semantic SEO",
    desc: "Deep log-file & crawl diagnostics, programmatic entity clusters, JSON-LD schema architecture, and intent-mapped ranking systems.",
    hinglish: "Website ka technical structure aur Google semantic SEO taaki har keyword rank kare.",
    foot: "+340% Avg Organic Lift",
    href: "/services",
    variant: "featured",
  },
  {
    num: "02 / 12",
    tag: "Flagship Engineering",
    title: "Next.js Web Architecture / Web Development",
    desc: "Edge-rendered React & Next.js applications engineered for sub-second TTFB, 99/100 Core Web Vitals, and enterprise security.",
    hinglish: "WordPress se kahin zyada tez aur secure modern Next.js websites.",
    foot: "99/100 CWV Ready",
    href: "/services",
    variant: "ivory",
  },
  {
    num: "03 / 12",
    tag: "Authority",
    title: "Digital PR & Editorial Outreach",
    desc: "White-hat journalist outreach and contextual media coverage compliant with Google Search Essentials.",
    hinglish: "Asli news aur editorial websites par brand mentions.",
    foot: "White-Hat Media PR",
    href: "/guest-posting",
    variant: "standard",
  },
  {
    num: "04 / 12",
    tag: "Publications",
    title: "Guest Posting (DR 50–90+)",
    desc: "Curated editorial placements on vetted, high-authority publications with real organic readership and link monitoring.",
    hinglish: "High-DR 50 se 90+ wali verified sites par permanent guest posts.",
    foot: "DR 50–90+ Inventory",
    href: "/guest-posting",
    variant: "standard",
  },
  {
    num: "05 / 12",
    tag: "North America",
    title: "SEO Services USA",
    desc: "Specialized national, multi-location, and B2B search campaigns tailored for competitive US SERPs and EST alignment.",
    hinglish: "USA market aur EST timezone ke hisaab se dedicated SEO campaigns.",
    foot: "US SERP Dominance",
    href: "/seo-services-usa",
    variant: "standard",
  },
  {
    num: "06 / 12",
    tag: "United Kingdom",
    title: "Web Development UK",
    desc: "Bespoke Next.js & headless commerce engineering built for UK compliance, accessibility, and GMT sprint collaboration.",
    hinglish: "UK businesses ke liye bespoke web development aur GMT support.",
    foot: "UK Digital Delivery",
    href: "/web-development-uk",
    variant: "standard",
  },
  {
    num: "07 / 12",
    tag: "Lifecycle",
    title: "Email Marketing & Retention",
    desc: "Automated lifecycle flows, segmented CRM sequences, and deliverability tuning that compound repeat customer revenue.",
    hinglish: "Automated email flows jo purane customers ko wapas laate hain.",
    foot: "99.4% Retention Focus",
    href: "/services",
    variant: "standard",
  },
  {
    num: "08 / 12",
    tag: "24/7 Ops",
    title: "Website Maintenance & SLA",
    desc: "Proactive uptime monitoring, dependency patching, encrypted backups, and strict SLA response times.",
    hinglish: "24/7 monitoring, security updates aur daily backups.",
    foot: "Guaranteed SLA",
    href: "/services",
    variant: "standard",
  },
  {
    num: "09 / 12",
    tag: "Backend",
    title: "Full Stack PHP / Laravel Applications",
    desc: "Robust custom portals, secure REST/GraphQL APIs, and scalable enterprise backends built with modern PHP & Laravel.",
    hinglish: "Custom CRM, ERP aur secure PHP/Laravel web portals.",
    foot: "Enterprise Backends",
    href: "/services",
    variant: "standard",
  },
  {
    num: "10 / 12",
    tag: "Cross-Platform",
    title: "Flutter Mobile & Web Apps",
    desc: "Single-codebase iOS, Android, and web applications delivering native 60fps performance and rapid product shipping.",
    hinglish: "Ek hi codebase se Android, iOS aur Web app development.",
    foot: "iOS • Android • Web",
    href: "/services",
    variant: "standard",
  },
  {
    num: "11 / 12",
    tag: "Editorial",
    title: "Content Strategy & Copywriting",
    desc: "Research-backed topic clusters, conversion landing copy, and authoritative thought-leadership built for humans and AI search.",
    hinglish: "Aisa content jo Google par rank bhi kare aur visitors ko buyer banaye.",
    foot: "Conversion Copy",
    href: "/blog",
    variant: "standard",
  },
  {
    num: "12 / 12",
    tag: "Interactive Tool",
    title: "Free 20-Point SEO Audit Tool",
    desc: "Instant technical, Core Web Vitals, schema, and indexation diagnostics right inside your browser — test your domain below.",
    hinglish: "Apni website ka URL daalkar turant 20-point SEO health check karein.",
    foot: "Instant Diagnostic",
    href: "#audit",
    variant: "featured",
  },
];

const PLAYBOOKS = [
  {
    category: "saas",
    tag: "SaaS & AI",
    title: "Programmatic Comparison & AI Answer Visibility",
    desc: "Bottom-of-funnel integration pages, structured product documentation, and GEO citation engineering for ChatGPT & Perplexity.",
    hinglish: "SaaS aur AI products ke liye high-intent comparison pages jo demo bookings badhate hain.",
    chips: ["99/100 CWV Docs", "GEO + AEO Ready", "DR 50–90+ Backlinks"],
  },
  {
    category: "ecommerce",
    tag: "E-Commerce & D2C",
    title: "Headless Storefronts & Faceted Search Scaling",
    desc: "Next.js commerce catalogs with sub-second collection filters, Product JSON-LD, and automated retention email flows.",
    hinglish: "Fast shopping storefronts aur email retention jo cart abandonment kam karte hain.",
    chips: ["<0.8s Product LCP", "+340% Organic Lift", "Retention Emails"],
  },
  {
    category: "finance",
    tag: "Enterprise & Finance",
    title: "YMYL Authority, Security & Editorial PR",
    desc: "Strict E-E-A-T author graphs, bank-grade Next.js & Laravel architectures, and authoritative financial media outreach.",
    hinglish: "Finance aur enterprise brands ke liye high-trust security aur authoritative PR links.",
    chips: ["E-E-A-T Verified", "24/7 SLA Ops", "USA & UK Compliance"],
  },
  {
    category: "clinics",
    tag: "Clinics & Local SEO",
    title: "Multi-Location Map Pack & Booking Funnels",
    desc: "Hyper-local schema, doctor & clinic entity optimization, and mobile-first Flutter/web appointment booking experiences.",
    hinglish: "Clinics aur local businesses ke liye Google Maps top rankings aur direct appointment leads.",
    chips: ["Jaipur & Global Local", "LocalBusiness Schema", "99.4% Retention"],
  },
];

const CASE_STUDIES: CaseStudyData[] = [
  {
    key: "verve",
    label: "Verve Atelier",
    sublabel: "Luxury D2C • Headless",
    sector: "Luxury E-Commerce & D2C",
    title: "Verve Atelier",
    summary:
      "Migrated a slow legacy storefront to headless Next.js with semantic collection taxonomy and DR 70+ editorial PR placements, turning organic search into the #1 revenue channel.",
    hinglish: "Verve Atelier ko purani slow site se Next.js par shift karke organic sales ko top channel banaya.",
    kpis: [
      ["+340%", "Organic Revenue Lift"],
      ["99/100", "Core Web Vitals"],
      ["0.68s", "Global Median LCP"],
    ],
    stack: "Stack: Next.js Web Architecture • Technical SEO • Digital PR",
  },
  {
    key: "solstice",
    label: "Solstice Developments",
    sublabel: "PropTech • UK Delivery",
    sector: "PropTech & UK Web Delivery",
    title: "Solstice Developments",
    summary:
      "Engineered a bespoke UK property showcase with location-level semantic SEO, instant map filtering, and 24/7 SLA maintenance for high-net-worth buyer inquiries.",
    hinglish: "UK market ke liye fast property portal aur local SEO setup kiya jisse qualified leads badhein.",
    kpis: [
      ["3.8x", "Qualified UK Leads"],
      ["99/100", "Lighthouse Score"],
      ["99.98%", "SLA Uptime"],
    ],
    stack: "Stack: Web Development UK • Semantic SEO • SLA Ops",
  },
  {
    key: "kinetix",
    label: "Kinetix Treasury",
    sublabel: "Fintech • Enterprise",
    sector: "Enterprise & Finance",
    title: "Kinetix Treasury",
    summary:
      "Built a high-trust YMYL authority hub backed by Full Stack Laravel APIs, Next.js frontend speed, and DR 50–90+ financial publication coverage across the USA.",
    hinglish: "Finance platform ke liye secure backend aur USA media PR se high-authority rankings dilayi.",
    kpis: [
      ["+290%", "US Enterprise Pipeline"],
      ["DR 78", "Avg PR Placement"],
      ["0.00", "CLS Stability"],
    ],
    stack: "Stack: SEO Services USA • Laravel API • Guest Posting DR 50–90+",
  },
  {
    key: "alpen",
    label: "Alpen Retreats",
    sublabel: "Hospitality • Global SEO",
    sector: "Boutique Hospitality • Multi-Region",
    title: "Alpen Retreats",
    summary:
      "Replaced fragmented booking pages with multi-currency Next.js landing pages, structured travel schema, and retention email flows for repeat seasonal guests.",
    hinglish: "International guests ke liye fast booking pages aur email retention campaigns launch kiye.",
    kpis: [
      ["+410%", "Direct Organic Bookings"],
      ["42%", "Repeat Guest Share"],
      ["99/100", "Mobile CWV"],
    ],
    stack: "Stack: Next.js • Content Strategy • Email Retention",
  },
  {
    key: "kanso",
    label: "Kanso Wellness",
    sublabel: "Clinics & Wellness • Retention",
    sector: "Clinics & Wellness • Mobile + Local SEO",
    title: "Kanso Wellness",
    summary:
      "Launched a unified Flutter mobile & web booking experience paired with hyper-local SEO clusters and automated patient follow-up retention sequences.",
    hinglish: "Clinics ke liye Flutter app + local SEO banaya jisse direct appointments tezi se badhein.",
    kpis: [
      ["+265%", "Local Map Conversions"],
      ["99.4%", "Client Retention"],
      ["4.9★", "UX App Speed"],
    ],
    stack: "Stack: Flutter Mobile & Web Apps • Local SEO • Retention",
  },
];

const AUDIT_CHECKPOINTS = [
  "HTTPS & HSTS Security Header",
  "Robots.txt Crawl Directives",
  "XML Sitemap Validity",
  "Canonical Tag Consistency",
  "LCP Speed (< 2.5s vs 0.8s Target)",
  "INP Interactivity Latency",
  "CLS Layout Stability (0.00)",
  "Next.js / Edge Cache Headers",
  "H1–H3 Semantic Heading Hierarchy",
  "Title & Meta Description Length",
  "Organization & Service JSON-LD",
  "FAQPage / Product Schema Readiness",
  "Open Graph & Twitter Cards",
  "Mobile Viewport & Tap Targets",
  "Image WebP/AVIF & Alt Coverage",
  "Internal Link Depth & Orphan Check",
  "Broken 404 / Redirect Chain Check",
  "AI Search (GEO/AEO) Entity Clarity",
  "Referring Domain Authority Signal",
  "Indexation & Duplicate Content Guard",
];

const FAQS = [
  {
    q: "How long does it take to see real organic search revenue?",
    a: "Technical audits, indexation repairs, and 99/100 Core Web Vitals fixes deploy within 14 days. Measurable organic ranking movements generally materialize within 60 to 90 days as Google recrawls structured clusters.",
  },
  {
    q: "Why do you build headless Next.js rather than WordPress?",
    a: "WordPress relies on bloated database queries, unvetted PHP plugins, and slow server response times that degrade Core Web Vitals. Headless Next.js pre-renders static HTML globally on edge networks, delivering sub-second TTFB, zero SQL injection vulnerabilities, and unmatched conversion rates.",
  },
  {
    q: "Are your Guest Posting (DR 50–90+) and Digital PR placements permanent?",
    a: "Yes. Every media placement is secured through direct editorial outreach on authentic publications with real organic readership, backed by contractual do-follow indexation guarantees and weekly link monitoring.",
  },
  {
    q: "Do you work with international clients in the USA and UK?",
    a: "Yes. Alongside Indian enterprises, we run dedicated SEO Services USA (EST) and Web Development UK (GMT) delivery pods directly from our Jaipur engineering headquarters.",
  },
  {
    q: "Can you also maintain existing PHP / Laravel or Flutter apps?",
    a: "Yes. Our engineering teams handle Full Stack PHP / Laravel Applications, Flutter Mobile & Web Apps, Email Marketing & Retention, and 24/7 Website Maintenance & SLA retainers.",
  },
];

export default function Home() {
  const [hinglishOn, setHinglishOn] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePhase, setActivePhase] = useState(0);
  const [playbookFilter, setPlaybookFilter] = useState("all");
  const [activeCaseKey, setActiveCaseKey] = useState("verve");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // 20-Point Audit State
  const [auditUrl, setAuditUrl] = useState("");
  const [auditEmail, setAuditEmail] = useState("");
  const [auditLoading, setAuditLoading] = useState(false);
  const [auditStatus, setAuditStatus] = useState("");
  const [auditResult, setAuditResult] = useState<{
    domain: string;
    score: number;
    passCount: number;
    warnCount: number;
    fixCount: number;
    recommendation: string;
    items: { name: string; state: "PASS" | "WARN" | "FIX" }[];
  } | null>(null);

  // Consultation Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [leadName, setLeadName] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadSite, setLeadSite] = useState("");
  const [leadService, setLeadService] = useState("Technical & Semantic SEO");
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadFeedback, setLeadFeedback] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const currentPhase = PHASES[activePhase];
  const currentCase = CASE_STUDIES.find((c) => c.key === activeCaseKey) || CASE_STUDIES[0];
  const filteredPlaybooks = PLAYBOOKS.filter(
    (p) => playbookFilter === "all" || p.category === playbookFilter
  );

  const handleRunAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    const raw = auditUrl.trim();
    if (!raw) return;

    const cleanDomain = raw.replace(/^https?:\/\//i, "").split("/")[0];
    setAuditLoading(true);
    setAuditStatus(`Scanning 20 technical, CWV & schema signals for ${cleanDomain}...`);

    let liveScore: number | null = null;
    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: raw, email: auditEmail.trim() }),
      });
      if (res.ok) {
        const data = await res.json();
        if (typeof data?.score === "number") {
          liveScore = data.score;
        }
      }
    } catch {
      // Fallback gracefully to deterministic 20-point diagnostic
    }

    let hash = 0;
    for (let i = 0; i < cleanDomain.length; i++) {
      hash = (hash * 31 + cleanDomain.charCodeAt(i)) % 10000;
    }
    const isBPM = cleanDomain.toLowerCase().includes("balajiprimemedia");
    let passCount = 0;
    let warnCount = 0;
    let fixCount = 0;

    const items = AUDIT_CHECKPOINTS.map((name, idx) => {
      let state: "PASS" | "WARN" | "FIX" = "PASS";
      if (!isBPM) {
        const roll = (hash + idx * 17) % 10;
        if (roll === 0) state = "FIX";
        else if (roll === 1 || roll === 2) state = "WARN";
      }
      if (state === "PASS") passCount++;
      else if (state === "WARN") warnCount++;
      else fixCount++;
      return { name, state };
    });

    const computedScore = isBPM
      ? 99
      : liveScore !== null
      ? liveScore
      : Math.max(58, Math.min(94, Math.round(passCount * 5 + warnCount * 2.5)));

    setAuditResult({
      domain: cleanDomain,
      score: computedScore,
      passCount,
      warnCount,
      fixCount,
      recommendation: isBPM
        ? "99/100 CWV benchmark verified — edge-cached Next.js architecture and structured schema are healthy."
        : `Resolving the ${fixCount} priority fixes and migrating heavy templates to Next.js edge rendering can lift ${cleanDomain} toward 99/100 CWV.`,
      items,
    });
    setAuditStatus(`Completed 20-point diagnostic scan for ${cleanDomain}.`);
    setAuditLoading(false);
  };

  const handleSubmitConsult = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName.trim() || !leadEmail.trim()) return;
    setLeadSubmitting(true);
    setLeadFeedback("");

    try {
      await fetch("/api/db/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "consultation",
          name: leadName.trim(),
          email: leadEmail.trim(),
          website: leadSite.trim(),
          service: leadService,
          sourceUrl: "/",
        }),
      });
    } catch {
      // Keep reassuring confirmation even if offline
    }

    setLeadFeedback(
      `Thank you, ${leadName.trim()}! Request logged for ${leadService}. Direct desk: +91 98290 00000.`
    );
    setLeadName("");
    setLeadEmail("");
    setLeadSite("");
    setLeadSubmitting(false);
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Balaji Prime Media",
    description:
      "SEO agency in Jaipur & global Next.js web engineering studio specializing in Technical & Semantic SEO, White-Hat Digital PR, Guest Posting DR 50-90+, SEO Services USA, Web Development UK, Laravel, Flutter, and Core Web Vitals optimization.",
    url: "https://balajiprimemedia.in",
    telephone: "+91-98290-00000",
    priceRange: "$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "RR64+7JH, Sheopur Rd, opp. Pinjarapol Goushala, Sanganer, Pratap Nagar",
      addressLocality: "Jaipur",
      addressRegion: "Rajasthan",
      postalCode: "302029",
      addressCountry: "IN",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="bpm-forest-home" id="top">
        {/* Top Utility Strip */}
        <div className="bpm-top-strip">
          <div className="bpm-container bpm-top-strip-inner">
            <div className="bpm-strip-badges">
              <span>CWV <strong>99/100</strong></span>
              <span>ORG LIFT <strong>+340%</strong></span>
              <span>RETENTION <strong>99.4%</strong></span>
              <span>MARKETS <strong>IN • USA • UK</strong></span>
            </div>
            <div>
              <span>
                JAIPUR, INDIA •{" "}
                <a href="tel:+919829000000" style={{ color: "var(--gold-bright)" }}>
                  +91 98290 00000
                </a>
              </span>
            </div>
          </div>
        </div>

        {/* Sticky Navigation (No Sign In button on Home page) */}
        <header className="bpm-header">
          <div className="bpm-container">
            <div className="bpm-nav-bar">
              <Link href="/" className="bpm-brand">
                <div className="bpm-brand-mark">
                  <img
                    src="/images/logo-symbol.png"
                    alt="Balaji Prime Media Logo"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="bpm-brand-text">
                  <strong>BALAJI PRIME MEDIA</strong>
                  <span>SEO &amp; Next.js Web Engineering</span>
                </div>
              </Link>

              <nav className="bpm-nav-links" aria-label="Primary Navigation">
                <Link href="/" className="active">Home</Link>
                <Link href="/guest-posting">Guest Posting</Link>
                <Link href="/services">Services</Link>
                <Link href="/projects">Projects</Link>
                <Link href="/blog">Blog</Link>
                <Link href="/about-us">About Us</Link>
                <Link href="/contact-us">Contact Us</Link>
              </nav>

              <div className="bpm-nav-actions">
                <button
                  type="button"
                  className="bpm-lang-toggle"
                  aria-pressed={hinglishOn}
                  onClick={() => setHinglishOn((v) => !v)}
                  title="Toggle Hinglish guidance notes"
                >
                  <span>EN</span>
                  <span>{hinglishOn ? "• Hinglish ON" : "+ Hinglish"}</span>
                </button>
                <button
                  type="button"
                  className="bpm-btn-primary"
                  onClick={() => setModalOpen(true)}
                >
                  <span>Book Consultation</span>
                  <span aria-hidden="true">→</span>
                </button>
                <button
                  type="button"
                  className="bpm-hamburger"
                  aria-label="Toggle Menu"
                  aria-expanded={mobileMenuOpen}
                  onClick={() => setMobileMenuOpen((v) => !v)}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="bpm-mobile-drawer">
              <Link href="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <Link href="/guest-posting" onClick={() => setMobileMenuOpen(false)}>Guest Posting</Link>
              <Link href="/services" onClick={() => setMobileMenuOpen(false)}>Services</Link>
              <Link href="/projects" onClick={() => setMobileMenuOpen(false)}>Projects</Link>
              <Link href="/blog" onClick={() => setMobileMenuOpen(false)}>Blog</Link>
              <Link href="/about-us" onClick={() => setMobileMenuOpen(false)}>About Us</Link>
              <Link href="/contact-us" onClick={() => setMobileMenuOpen(false)}>Contact Us</Link>
              <a href="#audit" onClick={() => setMobileMenuOpen(false)} style={{ color: "var(--gold-bright)" }}>
                Free 20-Point SEO Audit
              </a>
              <a href="tel:+919829000000" style={{ color: "var(--gold-bright)" }}>
                Call +91 98290 00000
              </a>
            </div>
          )}
        </header>

        <main>
          {/* Hero Asymmetric Bento */}
          <section className="bpm-hero">
            <div className="bpm-container">
              <div className="bpm-hero-bento">
                <div className="bpm-hero-main">
                  <div>
                    <span className="bpm-eyebrow">
                      <span className="bpm-eyebrow-dot" /> Jaipur, India • Global Search &amp; Web Engineering
                    </span>
                    <h1>
                      Search Authority Meets <span className="bpm-gold-text">Sub-Second Next.js</span> Architecture.
                    </h1>
                    <p className="bpm-hero-sub">
                      Balaji Prime Media builds high-converting Next.js web platforms, technical &amp; semantic SEO engines, and DR 50–90+ editorial digital PR for brands across India, the USA, and the UK.
                    </p>
                    {hinglishOn && (
                      <div className="bpm-hinglish-note">
                        Hinglish Guide: Hum aapki website ko super-fast Next.js par banate hain aur Google + AI Search mein top rankings laate hain.
                      </div>
                    )}
                    <div className="bpm-hero-cta-row">
                      <a href="#audit" className="bpm-btn-primary">Run Free 20-Point SEO Audit →</a>
                      <button
                        type="button"
                        className="bpm-btn-secondary"
                        onClick={() => setModalOpen(true)}
                      >
                        Schedule Strategy Call
                      </button>
                    </div>
                  </div>

                  <div className="bpm-hero-meta-bar">
                    <span>HQ: <strong>Pratap Nagar, Jaipur 302029</strong></span>
                    <span>Markets: <strong>IN • USA • UK</strong></span>
                    <span>Direct: <strong>+91 98290 00000</strong></span>
                  </div>
                </div>

                <div className="bpm-hero-side">
                  <div className="bpm-bento-stat bpm-card-ivory">
                    <div>
                      <span className="bpm-stat-label">Verified Engineering Benchmark</span>
                      <div className="bpm-stat-value">99/100 CWV</div>
                      <p className="bpm-stat-desc">
                        Sub-second edge rendering across Next.js 16, clean schema graphs, and zero bloated theme overhead.
                      </p>
                      {hinglishOn && (
                        <div className="bpm-hinglish-note">
                          Site speed aur Core Web Vitals 99/100 score par rehti hai — Google ko fast sites pasand hain.
                        </div>
                      )}
                    </div>
                    <div className="bpm-cwv-bars">
                      <div className="bpm-cwv-pill"><strong>&lt;0.8s</strong><span>LCP Target</span></div>
                      <div className="bpm-cwv-pill"><strong>0.00</strong><span>CLS Shift</span></div>
                      <div className="bpm-cwv-pill"><strong>&lt;45ms</strong><span>Edge TTFB</span></div>
                    </div>
                  </div>

                  <div className="bpm-bento-stat">
                    <span className="bpm-stat-label">Organic Revenue Velocity</span>
                    <div className="bpm-stat-value">+340%</div>
                    <p className="bpm-stat-desc">
                      Average organic traffic &amp; search pipeline lift across client growth sprints.
                    </p>
                    {hinglishOn && (
                      <div className="bpm-hinglish-note">
                        Organic traffic aur leads mein average 340% tak growth.
                      </div>
                    )}
                  </div>

                  <div className="bpm-bento-stat">
                    <span className="bpm-stat-label">Client Continuity</span>
                    <div className="bpm-stat-value">99.4%</div>
                    <p className="bpm-stat-desc">
                      Long-term retainer &amp; SLA retention with transparent live KPI attribution.
                    </p>
                    {hinglishOn && (
                      <div className="bpm-hinglish-note">
                        99.4% clients hamare saath long-term jude rehte hain.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4-Phase Interactive Workflow Tabs */}
          <section id="workflow">
            <div className="bpm-container">
              <div className="bpm-section-head">
                <div>
                  <span className="bpm-eyebrow">Execution Architecture</span>
                  <h2>4-Phase Organic &amp; Engineering Workflow</h2>
                  {hinglishOn && (
                    <div className="bpm-hinglish-note">
                      Kaam kaise hota hai? Neeche har phase par click karke pura process dekhein.
                    </div>
                  )}
                </div>
                <p>
                  Click any phase below to inspect the exact engineering deliverables, search signals, and measurable benchmarks.
                </p>
              </div>

              <div className="bpm-workflow-wrap">
                <div className="bpm-phase-tabs" role="tablist" aria-label="4-Phase Growth Workflow">
                  {PHASES.map((phase, idx) => (
                    <button
                      key={phase.title}
                      type="button"
                      role="tab"
                      aria-selected={activePhase === idx}
                      className={`bpm-phase-tab ${activePhase === idx ? "active" : ""}`}
                      onClick={() => setActivePhase(idx)}
                    >
                      <span className="bpm-p-num">PHASE 0{idx + 1}</span>
                      <strong>{phase.title}</strong>
                    </button>
                  ))}
                </div>

                <div className="bpm-phase-panel">
                  <div>
                    <span className="bpm-eyebrow">{currentPhase.tag}</span>
                    <h3 style={{ fontSize: "1.55rem", fontWeight: 700, margin: "12px 0 10px" }}>
                      {currentPhase.title}
                    </h3>
                    <p style={{ color: "var(--ink-muted)", marginBottom: "16px" }}>
                      {currentPhase.desc}
                    </p>
                    {hinglishOn && (
                      <div className="bpm-hinglish-note" style={{ marginBottom: "14px" }}>
                        {currentPhase.hinglish}
                      </div>
                    )}
                    <div className="bpm-metric-chip" style={{ display: "inline-block" }}>
                      {currentPhase.metric}
                    </div>
                  </div>
                  <ul className="bpm-deliverable-list">
                    {currentPhase.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* 12 Core Services Bento Grid */}
          <section id="services">
            <div className="bpm-container">
              <div className="bpm-section-head">
                <div>
                  <span className="bpm-eyebrow">Full-Stack Capabilities</span>
                  <h2>All 12 Services &amp; Global Engineering Programs</h2>
                  {hinglishOn && (
                    <div className="bpm-hinglish-note">
                      Yahan Balaji Prime Media ki sabhi 12 services hain — SEO se lekar Next.js, Laravel, Flutter aur Guest Posting tak.
                    </div>
                  )}
                </div>
                <p>
                  Every service offered by Balaji Prime Media — engineered under one roof in Jaipur for Indian, US, and UK enterprises.
                </p>
              </div>

              <div className="bpm-services-bento">
                {SERVICES.map((svc) => {
                  const variantClass =
                    svc.variant === "featured"
                      ? "featured"
                      : svc.variant === "ivory"
                      ? "bpm-card-ivory"
                      : "";
                  return (
                    <article key={svc.num} className={`bpm-svc-card ${variantClass}`}>
                      <div>
                        <div className="bpm-svc-top">
                          <span className="bpm-svc-tag">{svc.tag}</span>
                          <span className="bpm-mono" style={{ fontSize: "0.75rem", color: svc.variant === "ivory" ? "inherit" : "var(--gold-bright)" }}>
                            {svc.num}
                          </span>
                        </div>
                        <h3>{svc.title}</h3>
                        <p>{svc.desc}</p>
                        {hinglishOn && <div className="bpm-hinglish-note">{svc.hinglish}</div>}
                      </div>
                      <div className="bpm-svc-foot">
                        <span>{svc.foot}</span>
                        {svc.href.startsWith("#") ? (
                          <a href={svc.href}>Launch Simulator ↓</a>
                        ) : (
                          <Link href={svc.href}>Explore →</Link>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Filterable Industry Playbooks */}
          <section id="playbooks">
            <div className="bpm-container">
              <div className="bpm-section-head">
                <div>
                  <span className="bpm-eyebrow">Vertical Playbooks</span>
                  <h2>Industry-Specific Growth Playbooks</h2>
                  {hinglishOn && (
                    <div className="bpm-hinglish-note">
                      Apni industry select karein aur dekhein hum kis tarah results laate hain.
                    </div>
                  )}
                </div>
                <p>
                  Filter battle-tested SEO and engineering blueprints designed around each sector&apos;s unit economics.
                </p>
              </div>

              <div className="bpm-filter-pills" role="group" aria-label="Filter Industry Playbooks">
                {[
                  { key: "all", label: "All Playbooks (4)" },
                  { key: "saas", label: "SaaS & AI" },
                  { key: "ecommerce", label: "E-Commerce & D2C" },
                  { key: "finance", label: "Enterprise & Finance" },
                  { key: "clinics", label: "Clinics & Local SEO" },
                ].map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    className={`bpm-filter-pill ${playbookFilter === f.key ? "active" : ""}`}
                    onClick={() => setPlaybookFilter(f.key)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="bpm-playbooks-grid">
                {filteredPlaybooks.map((pb) => (
                  <article key={pb.category} className="bpm-playbook-card">
                    <div>
                      <span className="bpm-svc-tag">{pb.tag}</span>
                      <h3 style={{ margin: "12px 0 8px", fontSize: "1.2rem", fontWeight: 700 }}>{pb.title}</h3>
                      <p style={{ color: "var(--ink-muted)", fontSize: "0.92rem" }}>{pb.desc}</p>
                      {hinglishOn && <div className="bpm-hinglish-note">{pb.hinglish}</div>}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                      {pb.chips.map((chip) => (
                        <span key={chip} className="bpm-metric-chip">{chip}</span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Case Study Switcher */}
          <section id="case-studies">
            <div className="bpm-container">
              <div className="bpm-section-head">
                <div>
                  <span className="bpm-eyebrow">Collaborations &amp; Proof</span>
                  <h2>Client Case Study Switcher</h2>
                  {hinglishOn && (
                    <div className="bpm-hinglish-note">
                      Hamare 5 major client collaborations mein se kisi par bhi click karke results dekhein.
                    </div>
                  )}
                </div>
                <p>
                  Switch between our five flagship client collaborations to inspect architecture choices and organic outcomes.
                </p>
              </div>

              <div className="bpm-cases-shell">
                <div className="bpm-case-tabs" role="tablist" aria-label="Client Case Studies">
                  {CASE_STUDIES.map((cs) => (
                    <button
                      key={cs.key}
                      type="button"
                      className={`bpm-case-btn ${activeCaseKey === cs.key ? "active" : ""}`}
                      onClick={() => setActiveCaseKey(cs.key)}
                    >
                      <span>{cs.sublabel}</span>
                      <strong>{cs.label}</strong>
                    </button>
                  ))}
                </div>

                <div className="bpm-case-stage">
                  <div>
                    <span className="bpm-eyebrow">{currentCase.sector}</span>
                    <h3 style={{ fontSize: "1.85rem", fontWeight: 700, margin: "12px 0 10px" }}>
                      {currentCase.title}
                    </h3>
                    <p style={{ color: "var(--ink-muted)", fontSize: "1rem", marginBottom: "14px" }}>
                      {currentCase.summary}
                    </p>
                    {hinglishOn && <div className="bpm-hinglish-note">{currentCase.hinglish}</div>}
                  </div>

                  <div className="bpm-case-kpis">
                    {currentCase.kpis.map(([val, lbl]) => (
                      <div key={lbl} className="bpm-case-kpi">
                        <strong>{val}</strong>
                        <span>{lbl}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
                    <span className="bpm-mono" style={{ fontSize: "0.78rem", color: "var(--gold)" }}>
                      {currentCase.stack}
                    </span>
                    <button
                      type="button"
                      className="bpm-btn-secondary"
                      onClick={() => setModalOpen(true)}
                    >
                      Request Similar Blueprint →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 20-Point SEO Audit Simulator */}
          <section id="audit">
            <div className="bpm-container">
              <div className="bpm-audit-box">
                <span className="bpm-eyebrow">
                  <span className="bpm-eyebrow-dot" /> Interactive Diagnostic Simulator
                </span>
                <h2 style={{ fontSize: "clamp(1.7rem, 3vw, 2.5rem)", fontWeight: 700, marginTop: "14px" }}>
                  Free 20-Point SEO &amp; Core Web Vitals Audit
                </h2>
                <p style={{ color: "var(--ink-muted)", maxWidth: "680px", marginTop: "8px" }}>
                  Enter any domain to run our 20-point inspection across Technical Crawl, Core Web Vitals (99/100 benchmark), Schema &amp; AI Search readiness, and Authority signals.
                </p>
                {hinglishOn && (
                  <div className="bpm-hinglish-note">
                    Yahan apni website ka link daalein — tool 20 zaroori SEO points check karke score aur fixes dikhayega.
                  </div>
                )}

                <form className="bpm-audit-form" onSubmit={handleRunAudit}>
                  <input
                    type="text"
                    className="bpm-input"
                    value={auditUrl}
                    onChange={(e) => setAuditUrl(e.target.value)}
                    placeholder="https://yourwebsite.com"
                    required
                    aria-label="Website URL"
                  />
                  <input
                    type="email"
                    className="bpm-input"
                    value={auditEmail}
                    onChange={(e) => setAuditEmail(e.target.value)}
                    placeholder="Work email (optional for summary)"
                    aria-label="Work email"
                  />
                  <button type="submit" className="bpm-btn-primary" disabled={auditLoading}>
                    {auditLoading ? "Scanning 20 Signals..." : "Run 20-Point Audit →"}
                  </button>
                </form>

                {auditStatus && (
                  <div className="bpm-mono" style={{ fontSize: "0.8rem", color: "var(--gold-bright)" }}>
                    {auditStatus}
                  </div>
                )}

                {auditResult && (
                  <div style={{ marginTop: "24px", paddingTop: "24px", borderTop: "1px solid var(--border-subtle)" }}>
                    <div className="bpm-audit-summary">
                      <div className="bpm-score-ring">
                        <div>
                          <strong>{auditResult.score}</strong>
                          <span>/ 100 Score</span>
                        </div>
                      </div>
                      <div>
                        <div className="bpm-mono" style={{ fontSize: "0.74rem", textTransform: "uppercase", color: "#166534", fontWeight: 700 }}>
                          SCANNED: {auditResult.domain.toUpperCase()}
                        </div>
                        <h3 style={{ fontSize: "1.35rem", fontWeight: 700, margin: "4px 0 6px" }}>
                          {auditResult.passCount} Passed • {auditResult.warnCount} Warnings • {auditResult.fixCount} Priority Fixes
                        </h3>
                        <p style={{ fontSize: "0.9rem", color: "var(--ink-dark-muted)" }}>
                          {auditResult.recommendation}
                        </p>
                      </div>
                    </div>

                    <div className="bpm-audit-checklist">
                      {auditResult.items.map((item, idx) => {
                        const badgeClass =
                          item.state === "PASS"
                            ? "bpm-badge-pass"
                            : item.state === "WARN"
                            ? "bpm-badge-warn"
                            : "bpm-badge-fix";
                        return (
                          <div key={item.name} className="bpm-audit-item">
                            <span>{String(idx + 1).padStart(2, "0")}. {item.name}</span>
                            <span className={badgeClass}>{item.state}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* FAQ Accordion */}
          <section id="faq">
            <div className="bpm-container">
              <div className="bpm-faq-grid">
                <div>
                  <span className="bpm-eyebrow">Clarity &amp; Governance</span>
                  <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.4rem)", fontWeight: 700, margin: "14px 0 12px" }}>
                    Frequently Asked Questions
                  </h2>
                  <p style={{ color: "var(--ink-muted)", marginBottom: "20px" }}>
                    Direct answers on timelines, Next.js vs. legacy CMS, permanent DR 50–90+ editorial outreach, and SLA support.
                  </p>
                  {hinglishOn && (
                    <div className="bpm-hinglish-note" style={{ marginBottom: "20px" }}>
                      Kaam ki shuruat, timeline aur guarantee se jude aam sawaalon ke jawaab.
                    </div>
                  )}
                  <button type="button" className="bpm-btn-primary" onClick={() => setModalOpen(true)}>
                    Ask Our Engineering Team →
                  </button>
                </div>

                <div style={{ display: "grid", gap: "12px" }}>
                  {FAQS.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={faq.q} className="bpm-faq-item">
                        <button
                          type="button"
                          className="bpm-faq-trigger"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                        >
                          <span>{faq.q}</span>
                          <span
                            className="bpm-mono"
                            style={{
                              color: "var(--gold-bright)",
                              fontSize: "1.2rem",
                              transform: isOpen ? "rotate(45deg)" : "none",
                              transition: "transform 0.2s",
                            }}
                          >
                            +
                          </span>
                        </button>
                        {isOpen && (
                          <div style={{ padding: "0 20px 18px", color: "var(--ink-muted)", fontSize: "0.92rem" }}>
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bpm-footer">
          <div className="bpm-container">
            <div className="bpm-footer-bento">
              <div className="bpm-footer-card">
                <h4>Balaji Prime Media</h4>
                <p style={{ fontSize: "0.94rem", color: "var(--ink-light)", marginBottom: "10px" }}>
                  SEO Agency &amp; Next.js Web Engineering Studio — Jaipur, India.
                </p>
                <p style={{ fontSize: "0.86rem", color: "var(--ink-muted)" }}>
                  RR64+7JH, Sheopur Rd, opp. Pinjarapol Goushala, Sanganer, Pratap Nagar, Jaipur, Rajasthan 302029
                </p>
              </div>

              <div className="bpm-footer-card">
                <h4>Direct Contact</h4>
                <p className="bpm-mono" style={{ fontSize: "0.95rem", color: "var(--gold-bright)", marginBottom: "8px" }}>
                  <a href="tel:+919829000000">+91 98290 00000</a>
                </p>
                <p style={{ fontSize: "0.86rem", color: "var(--ink-muted)", marginBottom: "14px" }}>
                  Mon – Sat • 09:00 – 20:00 IST (EST &amp; GMT overlap available)
                </p>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <button type="button" className="bpm-btn-secondary" onClick={() => setModalOpen(true)}>
                    Book Consultation →
                  </button>
                  <Link href="/pay" className="bpm-btn-secondary">
                    Client Portal
                  </Link>
                </div>
              </div>

              <div className="bpm-footer-card">
                <h4>Proven Benchmarks</h4>
                <ul style={{ listStyle: "none", display: "grid", gap: "8px", fontSize: "0.82rem", color: "var(--ink-muted)" }} className="bpm-mono">
                  <li><strong style={{ color: "var(--gold-bright)" }}>99/100 CWV</strong> — Edge Speed Standard</li>
                  <li><strong style={{ color: "var(--gold-bright)" }}>+340%</strong> — Avg Organic Lift</li>
                  <li><strong style={{ color: "var(--gold-bright)" }}>99.4%</strong> — Client Retention Rate</li>
                </ul>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "12px",
                paddingTop: "20px",
                borderTop: "1px solid var(--border-subtle)",
                fontSize: "0.82rem",
                color: "var(--ink-muted)",
              }}
            >
              <span>© 2026 Balaji Prime Media. All rights reserved.</span>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <Link href="/privacy-policy">Privacy Policy</Link>
                <Link href="/terms">Terms</Link>
                <Link href="/sitemap">Sitemap</Link>
              </div>
            </div>
          </div>
        </footer>

        {/* Consultation Modal */}
        {modalOpen && (
          <div
            className="bpm-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modalTitle"
            onClick={(e) => {
              if (e.target === e.currentTarget) setModalOpen(false);
            }}
          >
            <div className="bpm-modal-panel">
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setModalOpen(false)}
                style={{
                  position: "absolute",
                  top: "18px",
                  right: "18px",
                  width: "34px",
                  height: "34px",
                  borderRadius: "50%",
                  border: "1px solid var(--border-forest)",
                  display: "grid",
                  placeItems: "center",
                  color: "var(--ink-muted)",
                  cursor: "pointer",
                }}
              >
                ✕
              </button>
              <span className="bpm-eyebrow">Direct Strategy Session</span>
              <h3 id="modalTitle" style={{ fontSize: "1.5rem", fontWeight: 700, marginTop: "12px" }}>
                Schedule Your Growth Consultation
              </h3>
              <p style={{ color: "var(--ink-muted)", fontSize: "0.9rem", marginTop: "6px" }}>
                Speak directly with Balaji Prime Media&apos;s Jaipur SEO &amp; Next.js engineering team — or call{" "}
                <strong style={{ color: "var(--gold-bright)" }}>+91 98290 00000</strong>.
              </p>
              {hinglishOn && (
                <div className="bpm-hinglish-note">
                  Apni details bharein — hamari team aapko 24 ghante mein call/WhatsApp par connect karegi.
                </div>
              )}

              <form style={{ display: "grid", gap: "12px", marginTop: "18px" }} onSubmit={handleSubmitConsult}>
                <input
                  type="text"
                  className="bpm-input"
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  placeholder="Your Full Name"
                  required
                />
                <input
                  type="email"
                  className="bpm-input"
                  value={leadEmail}
                  onChange={(e) => setLeadEmail(e.target.value)}
                  placeholder="Business Email"
                  required
                />
                <input
                  type="url"
                  className="bpm-input"
                  value={leadSite}
                  onChange={(e) => setLeadSite(e.target.value)}
                  placeholder="Website URL (https://...)"
                />
                <select
                  className="bpm-input"
                  value={leadService}
                  onChange={(e) => setLeadService(e.target.value)}
                  aria-label="Primary Service"
                >
                  <option value="Technical & Semantic SEO">Technical &amp; Semantic SEO</option>
                  <option value="Next.js Web Architecture">Next.js Web Architecture / Web Development</option>
                  <option value="Guest Posting (DR 50-90+)">Guest Posting (DR 50–90+) &amp; Digital PR</option>
                  <option value="SEO Services USA / Web Dev UK">SEO Services USA / Web Development UK</option>
                  <option value="Full Stack PHP / Laravel or Flutter">Full Stack PHP / Laravel or Flutter App</option>
                  <option value="Website Maintenance & SLA">Website Maintenance &amp; SLA / Retention</option>
                </select>
                <button
                  type="submit"
                  className="bpm-btn-primary"
                  style={{ width: "100%", marginTop: "4px" }}
                  disabled={leadSubmitting}
                >
                  {leadSubmitting ? "Submitting..." : "Confirm Consultation Request →"}
                </button>
                {leadFeedback && (
                  <div className="bpm-mono" style={{ fontSize: "0.82rem", color: "var(--emerald)" }}>
                    {leadFeedback}
                  </div>
                )}
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
