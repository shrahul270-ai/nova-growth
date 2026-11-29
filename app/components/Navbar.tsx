"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import AuthModal from "./AuthModal";

interface NavbarProps {
  activePage?: "home" | "about" | "services" | "guest-posting" | "projects" | "blog" | "contact" | "pay";
  onJoinClick?: () => void;
}

export default function Navbar({ activePage = "home" }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<"login" | "signup">("login");
  const [expandedMobileKey, setExpandedMobileKey] = useState<string | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navContainerRef = useRef<HTMLElement | null>(null);

  // Close dropdown on click outside or Escape key
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };
  }, []);

  const handleMouseEnter = (key: string) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setActiveDropdown(key);
  };

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  // Close mobile menu on resize to desktop (min-width: 1280px)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    {
      name: "Guest Posting",
      href: "/guest-posting",
      key: "guest-posting",
      dropdown: [
        { name: "Editorial PR & Guest Posting", href: "/guest-posting", desc: "Curated high-authority media outreach" },
        { name: "Digital PR & Editorial Authority", href: "/services/backlink-building", desc: "White-hat editorial media placements" },
        { name: "Verified Publisher Inventory", href: "/guest-posting#publishers", desc: "Vetted media & authoritative publications" },
        { name: "Free SEO Audit Tool (Instant)", href: "/audit", desc: "Run a 30-second automated technical health check" },
      ],
    },
    {
      name: "Services",
      href: "/services",
      key: "services",
      dropdown: [
        { name: "Search Engine Optimization (SEO)", href: "/services/seo-optimization", desc: "Technical on-page, semantic & organic search" },
        { name: "Next.js Web Architecture", href: "/services/website-development", desc: "Sub-second TTFB & edge-rendered applications" },
        { name: "Digital PR & Editorial Outreach", href: "/services/backlink-building", desc: "Google Search Essentials compliant media PR" },
        { name: "SEO Services USA (New)", href: "/seo-services-usa", desc: "Specialized enterprise SEO for American brands" },
        { name: "Web Development UK (New)", href: "/web-development-uk", desc: "High-performance bespoke engineering for UK" },
        { name: "Email Marketing & Retention", href: "/services/email-marketing", desc: "Automated retention & lifecycle funnels" },
        { name: "Website Maintenance & SLA", href: "/services/website-maintenance", desc: "24/7 proactive security, backups & optimization" },
        { name: "Full Stack PHP Web Applications", href: "/services/full-stack-php-dev", desc: "Secure enterprise Laravel & API development" },
        { name: "Flutter Mobile & Web Apps", href: "/services/flutter-app-dev", desc: "Cross-platform iOS, Android & web engineering" },
        { name: "Content Strategy & Copywriting", href: "/services/content-writing", desc: "Conversion-focused search copy & thought leadership" },
      ],
    },
    {
      name: "Projects",
      href: "/projects",
      key: "projects",
      dropdown: [
        { name: "All Client Work & Sprints", href: "/projects", desc: "Case studies & engineering architectures" },
        { name: "E-Commerce Headless Store", href: "/projects/fashion-brand", desc: "Next.js headless catalog & sub-second speed" },
        { name: "Fintech Platform Architecture", href: "/projects/fintech-app", desc: "Bank-grade security & edge-rendered UI" },
        { name: "SaaS Mobile App Architecture", href: "/projects/fitness-app", desc: "Cross-platform onboarding & app conversion" },
        { name: "B2B Programmatic Search", href: "/projects/saas-pipeline", desc: "High-intent comparison & bottom-funnel SEO" },
      ],
    },
    {
      name: "Blog",
      href: "/blog",
      key: "blog",
      dropdown: [
        { name: "All Growth Insights", href: "/blog", desc: "Actionable, field-tested engineering guides" },
        { name: "Google Maps & Local SEO Guide", href: "/blog/google-maps-local-seo", desc: "Map pack dominance & local citation tactics" },
        { name: "Next.js vs WordPress Architecture", href: "/blog/nextjs-vs-wordpress", desc: "Technical comparison for enterprise scale" },
        { name: "E-Commerce SEO Scaling Guide", href: "/blog/ecommerce-seo-scaling", desc: "Organic revenue strategies for retail brands" },
        { name: "International Link Building PR", href: "/blog/international-link-building", desc: "Editorial PR across global markets" },
        { name: "Google AI Search Overviews", href: "/blog/ai-search-overviews", desc: "Optimizing for Gemini & SGE generative engines" },
        { name: "Shopify Revenue Automation", href: "/blog/shopify-email-automation", desc: "High-converting lifecycle email sequences" },
      ],
    },
    {
      name: "About Us",
      href: "/about-us",
      key: "about",
      dropdown: [
        { name: "Our Story & Vision", href: "/about-us", desc: "Balaji Prime Media mission & team" },
        { name: "Frequently Asked Questions", href: "/faq", desc: "Direct answers to client questions" },
        { name: "Client Help Center", href: "/help-center", desc: "Guides, tutorials & support" },
        { name: "Client Reviews & Feedback", href: "/feedback", desc: "Verified testimonials & ratings" },
        { name: "Schedule a Strategy Call", href: "/schedule-meeting", desc: "1-on-1 consultation with strategists" },
      ],
    },
    {
      name: "Contact Us",
      href: "/contact-us",
      key: "contact",
    },
  ];

  return (
    <>
      {/* =========================================================================
          CLEAN SKY BLUE & WHITE EUROPEAN AGENCY NAVBAR
         ========================================================================= */}
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-blue-100/90 shadow-xs transition-all font-satoshi">
        
        {/* Tier 1: Micro-utility Bar (Hidden on small mobile to reclaim vertical space, visible sm+) */}
        <div className="hidden sm:block w-full bg-[#f0f7ff] border-b border-blue-100/80 py-1.5 px-3 sm:px-6 xl:px-8">
          <div className="max-w-[1360px] mx-auto flex items-center justify-between text-xs font-mono text-[#475569]">
            
            {/* Left: Global Support Signal */}
            <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto no-scrollbar py-0.5 shrink-0">
              <div className="inline-flex items-center gap-2 text-[#172554]">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3b82f6] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#3b82f6]" />
                </span>
                <span className="font-bebas text-xs tracking-[0.16em] sm:tracking-[0.18em] text-[#172554]">LIVE SUPPORT •</span>
                <span className="text-[#64748b] text-[11px]">EST • GMT • AEST TIMING</span>
              </div>
            </div>

            {/* Right: Phone direct call + Payment link */}
            <div className="flex items-center gap-2 sm:gap-4 shrink-0 ml-auto">
              <a
                href="tel:+917690868932"
                className="hidden md:inline-flex items-center gap-1.5 text-xs text-[#475569] hover:text-[#2563eb] transition-colors font-mono"
              >
                <span className="text-[#3b82f6]">📞</span>
                <span>CALL: +91 76908 68932</span>
              </a>
              <span className="hidden md:inline-block text-blue-200">|</span>
              <Link
                href="/pay"
                className="group relative inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] sm:text-xs font-mono tracking-wider text-[#172554] hover:text-[#2563eb] border border-blue-200 hover:border-blue-300 bg-white hover:bg-blue-50 transition-all shadow-xs"
              >
                <span>CLIENT INVOICES</span>
                <span className="text-xs">💳</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Tier 2: Main Floating Navbar */}
        <div className="w-full px-3 sm:px-6 xl:px-8 py-2.5 sm:py-3">
          <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-2 xl:gap-4 w-full">
            
            {/* Minimalist Logo with Sky Blue & Navy Blueprint Circles */}
            <Link href="/" className="flex items-center gap-1.5 sm:gap-2 xl:gap-2.5 group shrink-0 min-w-0">
              <div className="relative w-5 h-5 sm:w-6 sm:h-6 flex items-center shrink-0">
                <span className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 rounded-full border-2 border-[#172554] block" />
                <span className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 rounded-full bg-[#5b9bd5] block -ml-1.5 sm:-ml-2 shadow-xs" />
              </div>
              <div className="flex flex-col text-left min-w-0">
                <span className="font-bebas text-sm sm:text-base xl:text-lg 2xl:text-xl tracking-[0.06em] sm:tracking-[0.1em] xl:tracking-[0.16em] text-[#172554] leading-none group-hover:text-[#3b82f6] transition-colors truncate">
                  BALAJI PRIME MEDIA
                </span>
                <span className="hidden 2xl:block text-[8px] font-bebas tracking-[0.2em] text-[#64748b] uppercase leading-none mt-0.5">
                  SEO &amp; WEB DEVELOPMENT AGENCY
                </span>
              </div>
            </Link>

            {/* Centered Desktop Navigation Links in Bebas Neue */}
            <nav
              ref={navContainerRef}
              className="hidden xl:flex items-center gap-0.5 xl:gap-1 2xl:gap-2 shrink-0"
              aria-label="Primary"
            >
              {/* 1. Home */}
              <Link
                href="/"
                prefetch={false}
                onClick={() => setActiveDropdown(null)}
                className={`relative px-2.5 xl:px-3 py-1.5 rounded-full font-bebas text-xs xl:text-[13px] 2xl:text-[14px] tracking-[0.04em] xl:tracking-[0.06em] 2xl:tracking-[0.08em] transition-all whitespace-nowrap uppercase ${
                  activePage === "home"
                    ? "text-[#1d4ed8] bg-[#edf5fd] font-bold"
                    : "text-[#334155] hover:text-[#172554] hover:bg-[#f0f7ff]"
                }`}
              >
                <span>HOME</span>
              </Link>

              {/* 2 to 7: Guest Posting, Services, Projects, Blog, About Us, Contact Us */}
              {navLinks.map((link) => {
                const isActive = activePage === link.key;
                const isOpen = activeDropdown === link.key;
                const hasDropdown = Boolean(link.dropdown && link.dropdown.length > 0);

                return (
                  <div
                    key={link.key}
                    className="relative"
                    onMouseEnter={() => hasDropdown && handleMouseEnter(link.key)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <Link
                      href={link.href}
                      prefetch={false}
                      onClick={() => setActiveDropdown(null)}
                      className={`relative px-2.5 xl:px-3 py-1.5 rounded-full font-bebas text-xs xl:text-[13px] 2xl:text-[14px] tracking-[0.04em] xl:tracking-[0.06em] 2xl:tracking-[0.08em] transition-all flex items-center gap-1 whitespace-nowrap uppercase ${
                        isActive
                          ? "text-[#1d4ed8] bg-[#edf5fd] font-bold"
                          : isOpen
                          ? "text-[#172554] bg-[#edf5fd]"
                          : "text-[#334155] hover:text-[#172554] hover:bg-[#f0f7ff]"
                      }`}
                    >
                      <span>{link.name}</span>
                      {hasDropdown && (
                        <svg
                          className={`w-2 h-2 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[#2563eb]" : "text-[#64748b] group-hover:text-[#172554]"
                          }`}
                          viewBox="0 0 10 6"
                          fill="currentColor"
                        >
                          <path
                            d="M1 1l4 4 4-4"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </Link>

                    {/* Dropdown Menu in Clean White & Soft Ice-Blue Aesthetic */}
                    {hasDropdown && (
                      <div
                        onMouseEnter={() => handleMouseEnter(link.key)}
                        onMouseLeave={handleMouseLeave}
                        className={`absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50 min-w-[285px] transition-all duration-200 ease-out ${
                          isOpen
                            ? "opacity-100 visible translate-y-0 pointer-events-auto"
                            : "opacity-0 invisible translate-y-2 pointer-events-none"
                        }`}
                      >
                        <div className="h-1.5 w-full" />
                        <div className="bg-white border border-[#bfdbfe] rounded-xl p-2.5 shadow-xl flex flex-col gap-1">
                          {link.dropdown!.map((subItem) => (
                            <Link
                              key={subItem.name}
                              href={subItem.href}
                              prefetch={false}
                              onClick={() => setActiveDropdown(null)}
                              className="flex flex-col px-3 py-2 rounded-lg text-left hover:bg-[#edf5fd] transition-colors group/item"
                            >
                              <span className="font-bebas text-sm tracking-[0.14em] text-[#172554] group-hover/item:text-[#2563eb] transition-colors flex items-center justify-between">
                                <span>{subItem.name}</span>
                                <span className="text-[#94a3b8] group-hover/item:text-[#2563eb] text-xs transition-transform group-hover/item:translate-x-0.5">
                                  →
                                </span>
                              </span>
                              {subItem.desc && (
                                <span className="text-xs text-[#64748b] mt-0.5 leading-tight font-normal">
                                  {subItem.desc}
                                </span>
                              )}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Right Action: Sign In Button + Burger Menu (Pill Button in Cerulean Sky Blue) */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 xl:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setAuthModalMode("login");
                  setAuthModalOpen(true);
                }}
                className="hidden sm:inline-flex items-center gap-1.5 py-2 px-4 sm:px-5 rounded-full font-bebas text-xs sm:text-xs xl:text-sm tracking-[0.12em] text-white bg-[#5b9bd5] hover:bg-[#4a8ed2] shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer font-bold whitespace-nowrap"
              >
                <span>SIGN IN</span>
                <span className="text-xs">→</span>
              </button>

              {/* Burger Button for Mobile & Tablet */}
              <button
                type="button"
                id="burger"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="xl:hidden w-8.5 h-8.5 sm:w-9 sm:h-9 rounded-full border border-blue-200 bg-[#f0f7ff] hover:bg-blue-100 flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors shrink-0 z-[110]"
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle navigation menu"
              >
                <span className={`w-4 h-0.5 bg-[#172554] transition-all ${mobileMenuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
                <span className={`w-4 h-0.5 bg-[#172554] transition-all ${mobileMenuOpen ? "opacity-0" : ""}`} />
                <span className={`w-4 h-0.5 bg-[#172554] transition-all ${mobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
              </button>
            </div>

          </div>
        </div>

      </header>

      {/* Full-Screen Mobile Navigation Drawer (Mounted outside header to escape backdrop-blur stacking context) */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed inset-0 z-[100] bg-white flex flex-col overflow-y-auto p-5 sm:p-8 pt-20 font-satoshi animate-in fade-in duration-200 text-[#0f172a]">
          {/* Top Bar inside Drawer with Brand & Close Button */}
          <div className="flex items-center justify-between pb-5 border-b border-blue-100 shrink-0">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2">
              <div className="relative w-6 h-6 flex items-center shrink-0">
                <span className="w-4.5 h-4.5 rounded-full border-2 border-[#172554] block" />
                <span className="w-4.5 h-4.5 rounded-full bg-[#5b9bd5] block -ml-2" />
              </div>
              <span className="font-bebas text-lg tracking-[0.18em] text-[#172554]">BALAJI PRIME MEDIA</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="w-9 h-9 rounded-full border border-blue-200 bg-[#f0f7ff] flex items-center justify-center text-[#172554] hover:bg-blue-100 transition-colors font-mono text-sm cursor-pointer"
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>

          {/* Menu Links */}
          <nav className="flex flex-col gap-1 py-4 text-left flex-1">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="font-bebas text-xl tracking-[0.16em] text-[#172554] py-2.5 border-b border-blue-100 hover:text-[#2563eb] flex items-center justify-between"
            >
              <span>HOME</span>
              <span className="text-xs text-[#64748b]">→</span>
            </Link>
            {navLinks.map((link) => (
              <div key={link.key} className="border-b border-blue-100 py-2.5">
                <div className="flex items-center justify-between">
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-bebas text-xl tracking-[0.16em] text-[#172554] hover:text-[#2563eb] uppercase"
                  >
                    {link.name}
                  </Link>
                  {link.dropdown && (
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedMobileKey(expandedMobileKey === link.key ? null : link.key)
                      }
                      className="text-[#64748b] p-1.5 text-base font-mono hover:text-[#2563eb] cursor-pointer"
                      aria-label={`Toggle ${link.name} submenu`}
                    >
                      {expandedMobileKey === link.key ? "−" : "+"}
                    </button>
                  )}
                </div>
                {expandedMobileKey === link.key && link.dropdown && (
                  <div className="pl-3 pt-2 pb-1 space-y-2 border-l-2 border-[#5b9bd5] ml-1.5 mt-1.5">
                    {link.dropdown.map((sub) => (
                      <Link
                        key={sub.name}
                        href={sub.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block text-xs font-mono text-[#64748b] hover:text-[#2563eb] py-1 transition-colors"
                      >
                        → {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Drawer Bottom Actions */}
          <div className="pt-4 border-t border-blue-100 flex flex-col gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setAuthModalMode("login");
                setAuthModalOpen(true);
              }}
              className="w-full py-3.5 rounded-full bg-[#172554] hover:bg-[#1e3a8a] text-white font-bebas text-base tracking-[0.16em] text-center shadow-md transition-all cursor-pointer font-bold"
            >
              SIGN IN →
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setAuthModalMode("signup");
                setAuthModalOpen(true);
              }}
              className="w-full py-2.5 rounded-full border border-blue-200 hover:border-blue-300 text-[#172554] bg-[#f0f7ff] font-bebas text-sm tracking-[0.14em] text-center transition-all cursor-pointer"
            >
              CREATE ACCOUNT
            </button>
            <div className="flex items-center justify-between text-xs font-mono text-[#64748b] pt-1">
              <a href="tel:+917690868932" className="hover:text-[#172554] transition-colors">
                📞 +91 76908 68932
              </a>
              <Link href="/pay" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#172554] transition-colors">
                Client Invoices 💳
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Auth Modal Container */}
      {authModalOpen && (
        <AuthModal
          isOpen={authModalOpen}
          initialMode={authModalMode}
          onClose={() => setAuthModalOpen(false)}
        />
      )}
    </>
  );
}
