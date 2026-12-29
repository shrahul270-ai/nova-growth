"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AuthModal from "./AuthModal";

interface NavbarProps {
  activePage?: "home" | "about" | "services" | "guest-posting" | "projects" | "blog" | "contact" | "pay";
  onJoinClick?: () => void;
}

export default function Navbar({ activePage = "home" }: NavbarProps) {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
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
        { name: "Digital PR & Editorial Authority", href: "/services", desc: "White-hat editorial media placements" },
        { name: "Verified Publisher Inventory", href: "/guest-posting#publishers", desc: "Vetted media & authoritative publications" },
        { name: "Free SEO Audit Tool (Instant)", href: "/audit", desc: "Run a 30-second automated technical health check" },
      ],
    },
    {
      name: "Services",
      href: "/services",
      key: "services",
      dropdown: [
        { name: "Search Engine Optimization (SEO)", href: "/services", desc: "Technical on-page, semantic & organic search" },
        { name: "Next.js Web Architecture", href: "/services", desc: "Sub-second TTFB & edge-rendered applications" },
        { name: "Digital PR & Editorial Outreach", href: "/services", desc: "Google Search Essentials compliant media PR" },
        { name: "SEO Services USA", href: "/seo-services-usa", desc: "Specialized enterprise SEO for American brands" },
        { name: "Web Development UK", href: "/web-development-uk", desc: "High-performance bespoke engineering for UK" },
        { name: "Email Marketing & Retention", href: "/services", desc: "Automated retention & lifecycle funnels" },
        { name: "Website Maintenance & SLA", href: "/services", desc: "24/7 proactive security, backups & optimization" },
        { name: "Full Stack PHP Web Applications", href: "/services", desc: "Secure enterprise Laravel & API development" },
        { name: "Flutter Mobile & Web Apps", href: "/services", desc: "Cross-platform iOS, Android & web engineering" },
        { name: "Content Strategy & Copywriting", href: "/services", desc: "Conversion-focused search copy & thought leadership" },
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
        { name: "Engineering & SEO Journal", href: "/blog", desc: "Technical guides & search intelligence" },
        { name: "Next.js vs WordPress Architecture", href: "/blog/nextjs-vs-wordpress", desc: "Technical benchmarks & Core Web Vitals" },
        { name: "E-Commerce SEO Scaling", href: "/blog/ecommerce-seo-scaling", desc: "Faceted search & programmatic architectures" },
        { name: "All Search Engineering Guides", href: "/blog", desc: "Case studies, algorithms & search strategy" },
      ],
    },
    {
      name: "About Us",
      href: "/about-us",
      key: "about",
      dropdown: [
        { name: "Our Agency & Story", href: "/about-us", desc: "Engineering-first global growth firm" },
        { name: "Agency Leadership", href: "/about-us#founders", desc: "SEO & Web Engineering Specialists" },
        { name: "Core Principles & Standards", href: "/about-us#principles", desc: "Radical transparency & engineering rigor" },
        { name: "Schedule Technical Consultation", href: "/schedule-meeting", desc: "Direct 30-min architecture session" },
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
      {/* Clean European Technical Navbar */}
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#bfdbfe]/80 transition-all font-satoshi shadow-sm">
        
        {/* Tier 1: Micro-utility Marquee Bar */}
        <div className="w-full bg-[#f0f7ff] border-b border-[#bfdbfe]/50 py-1.5 px-3 sm:px-6 xl:px-8 overflow-hidden">
          <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-3 text-xs font-mono text-[#475569]">
            
            {/* Left/Center: Continuous Smooth Marquee */}
            <div className="relative flex-1 min-w-0 overflow-hidden [mask-image:linear-gradient(90deg,transparent_0%,#000_6%,#000_94%,transparent_100%)]">
              <div className="animate-marquee-scroll flex items-center gap-8 whitespace-nowrap py-0.5">
                {[0, 1].map((dupIdx) => (
                  <div key={dupIdx} className="flex items-center gap-6 sm:gap-8 shrink-0 pr-6 sm:pr-8">
                    <span className="inline-flex items-center gap-2 text-[#0f172a]">
                      <span className="relative flex h-2 w-2 shrink-0">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600" />
                      </span>
                      <span className="font-bold text-[11px] sm:text-xs tracking-wider text-[#1e3a8a] uppercase">
                        TECHNICAL 3D ENGINE
                      </span>
                    </span>
                    <span className="text-blue-400">•</span>
                    <span className="text-[#475569] text-[11px] font-semibold">
                      EST • GMT • IST TIMINGS
                    </span>
                    <span className="text-blue-400">•</span>
                    <span className="text-[#1d4ed8] text-[11px] font-bold">
                      CORE WEB VITALS 99/100
                    </span>
                    <span className="text-blue-400">•</span>
                    <span className="text-[#475569] text-[11px] font-semibold">
                      GLOBAL SEO &amp; DIGITAL PR
                    </span>
                    <span className="text-blue-400">•</span>
                    <span className="text-[#1e3a8a] text-[11px] font-bold">
                      NEXT.JS 16 &amp; FLUTTER ENGINEERING
                    </span>
                    <span className="text-blue-400">•</span>
                    <span className="text-[#475569] text-[11px] font-semibold">
                      24/7 GLOBAL CLIENT SUPPORT
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Phone direct call + Payment link */}
            <div className="flex items-center gap-2 sm:gap-4 shrink-0 ml-auto">
              <a
                href="tel:+919829000000"
                className="hidden md:inline-flex items-center gap-1.5 text-xs text-[#475569] hover:text-[#0f172a] transition-colors font-mono font-medium"
              >
                <span className="text-blue-600">📞</span>
                <span>CALL: +91 98290 00000</span>
              </a>
              <span className="hidden md:inline-block text-slate-300">|</span>
              <Link
                href="/pay"
                className="group relative inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 rounded-full text-[10.5px] sm:text-xs font-mono tracking-wider text-[#1e40af] hover:text-white border border-blue-200 hover:border-blue-600 bg-white hover:bg-blue-600 transition-all shadow-xs whitespace-nowrap"
              >
                <span>CLIENT PORTAL</span>
                <span className="text-xs">💳</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Tier 2: Main Navigation Bar */}
        <div className="w-full px-3 sm:px-6 xl:px-8 py-2.5 sm:py-3">
          <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-3 xl:gap-6 w-full">
            
            {/* Brand Logo (European Sky Blue Agency Style) */}
            <Link href="/" className="flex items-center gap-2 sm:gap-2.5 group shrink-0 min-w-0">
              <div className="w-9 h-9 rounded-full overflow-hidden border border-[#bfdbfe] bg-[#090d1f] flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
                <img
                  src="/images/logo-symbol.png"
                  alt="Balaji Prime Media Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col text-left min-w-0">
                <span className="font-bold text-sm sm:text-lg tracking-tight text-[#0f172a] leading-none group-hover:text-[#2563eb] transition-colors truncate">
                  BALAJI PRIME MEDIA
                </span>
                <span className="text-[8.5px] sm:text-[9px] font-mono tracking-wider sm:tracking-widest text-[#64748b] uppercase leading-none mt-1 truncate">
                  SEO &amp; 3D WEB ENGINEERING
                </span>
              </div>
            </Link>

            {/* Centered Desktop Navigation Links */}
            <nav
              ref={navContainerRef}
              className="hidden xl:flex items-center gap-1 2xl:gap-2 shrink-0"
              aria-label="Primary"
            >
              <Link
                href="/"
                prefetch={false}
                onClick={() => setActiveDropdown(null)}
                className={`relative px-3 py-1.5 rounded-lg text-xs 2xl:text-sm font-semibold tracking-wide transition-all whitespace-nowrap ${
                  activePage === "home"
                    ? "text-[#1d4ed8] bg-[#edf5fd]"
                    : "text-[#334155] hover:text-[#0f172a] hover:bg-slate-50"
                }`}
              >
                <span>Home</span>
              </Link>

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
                      className={`relative px-3 py-1.5 rounded-lg text-xs 2xl:text-sm font-semibold tracking-wide transition-all flex items-center gap-1.5 whitespace-nowrap ${
                        isActive
                          ? "text-[#1d4ed8] bg-[#edf5fd]"
                          : isOpen
                          ? "text-[#1d4ed8] bg-slate-50"
                          : "text-[#334155] hover:text-[#0f172a] hover:bg-slate-50"
                      }`}
                    >
                      <span>{link.name}</span>
                      {hasDropdown && (
                        <svg
                          className={`w-2.5 h-2.5 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[#2563eb]" : "text-slate-400 group-hover:text-slate-600"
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

                    {/* Dropdown Menu */}
                    {hasDropdown && (
                      <div
                        onMouseEnter={() => handleMouseEnter(link.key)}
                        onMouseLeave={handleMouseLeave}
                        className={`absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50 min-w-[300px] transition-all duration-200 ease-out ${
                          isOpen
                            ? "opacity-100 visible translate-y-0 pointer-events-auto"
                            : "opacity-0 invisible translate-y-2 pointer-events-none"
                        }`}
                      >
                        <div className="h-1.5 w-full" />
                        <div className="bg-white border border-[#bfdbfe] rounded-xl p-3 shadow-2xl flex flex-col gap-1">
                          {link.dropdown!.map((subItem) => (
                            <Link
                              key={subItem.name}
                              href={subItem.href}
                              prefetch={false}
                              onClick={() => setActiveDropdown(null)}
                              className="px-3 py-2 rounded-lg text-left hover:bg-[#edf5fd] transition-all group/item block"
                            >
                              <div className="text-xs font-bold text-[#0f172a] group-hover/item:text-[#2563eb] transition-colors">
                                {subItem.name}
                              </div>
                              <div className="text-[11px] text-[#64748b] leading-tight mt-0.5 font-normal">
                                {subItem.desc}
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {!isHomePage && (
                <button
                  type="button"
                  onClick={() => {
                    setAuthModalMode("login");
                    setAuthModalOpen(true);
                  }}
                  className="group relative inline-flex items-center gap-1.5 px-3.5 sm:px-6 py-2 rounded-full bg-[#0f172a] hover:bg-blue-600 text-white border border-[#0f172a] hover:border-blue-600 font-bold text-xs sm:text-sm tracking-wide transition-all duration-200 shadow-md hover:shadow-[0_10px_24px_-6px_rgba(37,99,235,0.55)] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer whitespace-nowrap"
                >
                  <span>SIGN IN</span>
                  <span className="inline-block text-sky-300 group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5">
                    →
                  </span>
                </button>
              )}

              {/* Mobile Hamburger Toggle */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="xl:hidden p-2 rounded-lg text-[#0f172a] hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Toggle navigation menu"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-white border-t border-slate-200 px-4 py-6 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex flex-col gap-3">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-sm font-bold text-[#0f172a] hover:bg-slate-50 rounded-lg"
              >
                Home
              </Link>
              {navLinks.map((link) => (
                <div key={link.key} className="flex flex-col">
                  <div className="flex items-center justify-between">
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-3 py-2 text-sm font-bold text-[#0f172a] hover:bg-slate-50 rounded-lg flex-1"
                    >
                      {link.name}
                    </Link>
                    {link.dropdown && (
                      <button
                        onClick={() =>
                          setExpandedMobileKey(expandedMobileKey === link.key ? null : link.key)
                        }
                        className="p-2 text-slate-500"
                      >
                        {expandedMobileKey === link.key ? "−" : "+"}
                      </button>
                    )}
                  </div>
                  {expandedMobileKey === link.key && link.dropdown && (
                    <div className="pl-4 py-2 flex flex-col gap-1 border-l-2 border-blue-200 ml-3">
                      {link.dropdown.map((sub) => (
                        <Link
                          key={sub.name}
                          href={sub.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="px-3 py-1.5 text-xs text-[#475569] hover:text-[#0f172a]"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="sm:hidden pt-3 mt-2 border-t border-slate-200 grid grid-cols-2 gap-2.5">
                <a
                  href="tel:+919829000000"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-xl bg-slate-100 text-[#0f172a] font-bold text-xs text-center border border-slate-200"
                >
                  📞 Call Now
                </a>
                <Link
                  href="/pay"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-xl bg-[#edf5fd] text-[#1e40af] font-bold text-xs text-center border border-blue-200"
                >
                  💳 Client Portal
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        initialMode={authModalMode}
        onClose={() => setAuthModalOpen(false)}
      />
    </>
  );
}
