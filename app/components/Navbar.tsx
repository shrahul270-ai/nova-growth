"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import AuthModal from "./AuthModal";

interface NavbarProps {
  activePage?: "home" | "about" | "services" | "guest-posting" | "projects" | "blog" | "contact" | "pay";
  variant?: "default" | "hero-glass";
  onJoinClick?: () => void;
}

export default function Navbar({ activePage, variant = "default" }: NavbarProps) {
  const isHeroOverlay = variant === "hero-glass";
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
        { name: "SEO Services Jaipur", href: "/seo-services-jaipur", desc: "Local SEO & Google Maps growth for Jaipur businesses" },
        { name: "Website Development Jaipur", href: "/website-development-jaipur", desc: "Fast, mobile-ready Next.js & WordPress websites" },
        { name: "Search Engine Optimization (SEO)", href: "/services/seo-optimization", desc: "Technical on-page, semantic & organic search" },
        { name: "Next.js Web Architecture", href: "/services/website-development", desc: "Sub-second TTFB & edge-rendered applications" },
        { name: "Digital PR & Editorial Outreach", href: "/services/backlink-building", desc: "Google Search Essentials compliant media PR" },
        { name: "Content Strategy & Copywriting", href: "/services/content-writing", desc: "Conversion-focused search copy & thought leadership" },
        { name: "Website Maintenance & SLA", href: "/services/website-maintenance", desc: "Security monitoring, backups & speed updates" },
        { name: "Email Marketing & Retention", href: "/services/email-marketing", desc: "Automated retention & lifecycle funnels" },
        { name: "Full Stack PHP Web Applications", href: "/services/full-stack-php-dev", desc: "Secure Laravel & custom API development" },
        { name: "Flutter Mobile & Web Apps", href: "/services/flutter-app-dev", desc: "Cross-platform iOS, Android & web engineering" },
        { name: "SEO Services USA", href: "/seo-services-usa", desc: "Enterprise SEO support for overseas US clients" },
        { name: "Web Development UK", href: "/web-development-uk", desc: "Web engineering support for UK businesses" },
      ],
    },
    {
      name: "Projects",
      href: "/projects",
      key: "projects",
      dropdown: [
        { name: "Architecture Blueprints", href: "/projects", desc: "Representative project models & structures" },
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
        { name: "Our Agency & Story", href: "/about-us", desc: "Engineering-first growth firm in Jaipur" },
        { name: "Founder & Leadership", href: "/about-us#founders", desc: "Led by Aarav Mehta (Growth Architect)" },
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
      <header
        className={
          isHeroOverlay
            ? "absolute top-0 left-0 right-0 z-50 w-full bg-transparent transition-all"
            : "relative z-50 w-full bg-transparent transition-all"
        }
        style={{ fontFamily: 'var(--font-inter-var), Inter, "Helvetica Neue", Helvetica, Arial, sans-serif' }}
      >
        {/* Tier 2: Main Navigation Bar */}
        <div className="w-full px-4 sm:px-8 xl:px-12 pt-5 sm:pt-7 pb-2">
          <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-3 xl:gap-5 w-full">
            
            {/* Brand Logo (Exact BP Mark + BALAJI PRIME MEDIA Text Preserved) */}
            <Link href="/" className="flex items-center gap-2 sm:gap-2.5 group shrink-0 min-w-0">
              <div className="w-9 h-9 rounded-full bg-[#0d1b30] flex items-center justify-center text-white shadow-[0_6px_16px_rgba(13,27,48,0.18)] group-hover:scale-105 transition-transform">
                <span className="font-bold text-sm tracking-tighter">BP</span>
              </div>
              <div className="flex flex-col text-left min-w-0">
                <span className="font-medium text-base sm:text-[19px] tracking-[-0.03em] text-[#020C21] leading-none group-hover:text-[#1A2B45] transition-colors">
                  BALAJI PRIME MEDIA
                </span>
                <span className="text-[9px] font-medium tracking-[0.1em] text-[#59627E] uppercase leading-none mt-1">
                  SEO &amp; WEB DEVELOPMENT • JAIPUR
                </span>
              </div>
            </Link>

            {/* Centered Desktop Navigation Links */}
            <nav
              ref={navContainerRef}
              className="hidden xl:flex items-center gap-0.5 2xl:gap-1 shrink-0 rounded-full bg-white/78 border border-white/85 px-3 py-1.5 backdrop-blur-[40px] shadow-[0_0_0_1.3px_rgba(120,145,180,0.2),0_2px_10px_rgba(28,52,92,0.05)]"
              style={{ WebkitBackdropFilter: "blur(40px)" }}
              aria-label="Primary"
            >
              <Link
                href="/"
                prefetch={false}
                onClick={() => setActiveDropdown(null)}
                className={`relative px-3.5 py-2 rounded-full text-[13.5px] font-medium tracking-[-0.02em] transition-all whitespace-nowrap ${
                  activePage === "home"
                    ? "text-[#020C21] bg-white/85 shadow-2xs"
                    : "text-[#202940] hover:text-[#020C21] hover:bg-white/60"
                }`}
              >
                <span>HOME</span>
              </Link>

              {navLinks.map((link, idx) => {
                const isActive = activePage === link.key;
                const isOpen = activeDropdown === link.key;
                const hasDropdown = Boolean(link.dropdown && link.dropdown.length > 0);

                return (
                  <React.Fragment key={link.key}>
                    {idx === 0 && (
                      <span className="w-[1.5px] h-5 bg-[#CED5E0] mx-0.5 rounded-full" aria-hidden="true" />
                    )}
                    <div
                      className="relative"
                      onMouseEnter={() => hasDropdown && handleMouseEnter(link.key)}
                      onMouseLeave={handleMouseLeave}
                    >
                      <Link
                        href={link.href}
                        prefetch={false}
                        onClick={() => setActiveDropdown(null)}
                        className={`relative px-3 py-2 rounded-full text-[13.5px] font-medium tracking-[-0.02em] transition-all flex items-center gap-1.5 whitespace-nowrap ${
                          isActive
                            ? "text-[#020C21] bg-white/85 shadow-2xs"
                            : isOpen
                            ? "text-[#020C21] bg-white/65"
                            : "text-[#202940] hover:text-[#020C21] hover:bg-white/55"
                        }`}
                      >
                        <span>{link.name}</span>
                        {hasDropdown && (
                          <svg
                            className={`w-2.5 h-2.5 transition-transform duration-200 ${
                              isOpen ? "rotate-180 text-[#020C21]" : "text-[#59627E]"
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
                          <div
                            className="bg-white/90 backdrop-blur-[40px] border border-white/85 rounded-2xl p-3 shadow-[0_18px_40px_rgba(28,52,92,0.12)] flex flex-col gap-1"
                            style={{ WebkitBackdropFilter: "blur(40px)" }}
                          >
                            {link.dropdown!.map((subItem) => (
                              <Link
                                key={subItem.name}
                                href={subItem.href}
                                prefetch={false}
                                onClick={() => setActiveDropdown(null)}
                                className="px-3 py-2 rounded-xl text-left hover:bg-[#E6EDF6]/70 transition-all group/item block"
                              >
                                <div className="text-xs font-bold text-[#020C21] group-hover/item:text-[#4A78B0] transition-colors">
                                  {subItem.name}
                                </div>
                                <div className="text-[11px] text-[#59627E] leading-tight mt-0.5 font-normal">
                                  {subItem.desc}
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </React.Fragment>
                );
              })}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setAuthModalMode("login");
                  setAuthModalOpen(true);
                }}
                className="group relative inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-[#0F1B31] hover:bg-[#162744] text-white font-normal text-sm tracking-[-0.03em] transition-all shadow-[0_10px_24px_rgba(11,26,50,0.18)] hover:-translate-y-0.5 cursor-pointer"
              >
                <span>SIGN IN</span>
                <span className="w-8 h-8 rounded-full bg-[#384B64] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <path
                      d="m6.6 3.6 6 5.4-6 5.4"
                      stroke="#fff"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>

              {/* Mobile Hamburger Toggle */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="xl:hidden w-12 h-12 rounded-full bg-white/78 border border-white/85 backdrop-blur-[40px] flex flex-col items-center justify-center gap-1.5 shadow-[0_0_0_1.3px_rgba(120,145,180,0.2),0_2px_10px_rgba(28,52,92,0.05)] cursor-pointer"
                style={{ WebkitBackdropFilter: "blur(40px)" }}
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileMenuOpen}
                aria-controls="site-mobile-menu"
              >
                <i
                  className={`block w-5 h-[1.8px] rounded-full bg-[#202940] transition-transform duration-300 ${
                    mobileMenuOpen ? "translate-y-[3.9px] rotate-45" : ""
                  }`}
                />
                <i
                  className={`block w-5 h-[1.8px] rounded-full bg-[#202940] transition-transform duration-300 ${
                    mobileMenuOpen ? "-translate-y-[3.9px] -rotate-45" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu Drawer */}
        {mobileMenuOpen && (
          <div
            id="site-mobile-menu"
            className="xl:hidden mx-4 mt-2 rounded-[28px] bg-white/88 backdrop-blur-[40px] border border-white/85 px-5 py-5 shadow-[0_16px_34px_rgba(28,52,92,0.12)] max-h-[80vh] overflow-y-auto"
            style={{ WebkitBackdropFilter: "blur(40px)" }}
          >
            <div className="flex flex-col gap-2">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-sm font-semibold text-[#202940] hover:bg-white/70 rounded-xl"
              >
                HOME
              </Link>
              {navLinks.map((link) => (
                <div key={link.key} className="flex flex-col">
                  <div className="flex items-center justify-between">
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-3 py-2 text-sm font-semibold text-[#202940] hover:bg-white/70 rounded-xl flex-1"
                    >
                      {link.name}
                    </Link>
                    {link.dropdown && (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedMobileKey(expandedMobileKey === link.key ? null : link.key)
                        }
                        className="p-2 text-[#59627E]"
                      >
                        {expandedMobileKey === link.key ? "−" : "+"}
                      </button>
                    )}
                  </div>
                  {expandedMobileKey === link.key && link.dropdown && (
                    <div className="pl-4 py-1.5 flex flex-col gap-1 border-l-2 border-[#CED5E0] ml-3">
                      {link.dropdown.map((sub) => (
                        <Link
                          key={sub.name}
                          href={sub.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="px-3 py-1.5 text-xs text-[#4D5B77] hover:text-[#020C21]"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-3 mt-2 border-t border-[#CED5E0] flex flex-wrap items-center justify-between gap-2 text-xs text-[#4D5B77]">
                <a href="tel:+917690868932" className="font-medium hover:text-[#020C21]">
                  📞 +91 76908 68932
                </a>
                <Link
                  href="/pay"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-semibold text-[#202940] hover:underline"
                >
                  CLIENT PORTAL 💳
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
