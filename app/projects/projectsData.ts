export interface CaseStudyMetric {
  label: string;
  value: string;
  detail: string;
}

export interface CaseStudyData {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  categoryGroup: "ecommerce" | "mobile" | "seo" | "saas";
  badge: string;
  client: string;
  country: string;
  timeline: string;
  stat: string;
  statLabel: string;
  heroMetric: string;
  visual: string;
  bgGradient: string;
  coverImage?: string;
  overview: string;
  challenge: {
    heading: string;
    points: string[];
  };
  solution: {
    heading: string;
    description: string;
    keyPoints: string[];
  };
  metrics: CaseStudyMetric[];
  deliverables: string[];
  tech: string[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
    company: string;
  };
}

export const caseStudiesData: CaseStudyData[] = [
  {
    id: "local-growth",
    title: "Jaipur Local Business & Clinic SEO Blueprint",
    shortTitle: "Local SEO & Maps",
    category: "Local SEO & Google Maps",
    categoryGroup: "seo",
    badge: "Local SEO + GBP",
    client: "Representative Local Service Blueprint (Jaipur, India)",
    country: "Jaipur, Rajasthan",
    timeline: "Typical 8–12 Week Rollout",
    stat: "Maps + SEO",
    statLabel: "Local Search Blueprint",
    heroMetric: "Local SEO & Google Business Profile Architecture",
    visual: "📍",
    bgGradient: "from-amber-50 to-slate-50",
    coverImage: "/images/projects/local-growth.jpg",
    overview:
      "Service businesses, clinics, coaching institutes, and showrooms in Jaipur lose nearby buyers when their Google Business Profile is incomplete, directory listings show conflicting phone numbers, or their site lacks dedicated neighborhood and service pages. This blueprint outlines how we structure local search visibility.",
    challenge: {
      heading: "Common Bottlenecks in Local Search",
      points: [
        "Inconsistent Name, Address, and Phone (NAP) across Justdial, Sulekha, IndiaMART, Clutch, and website footers.",
        "Generic homepage copy with buzzwords instead of clear city and service keywords customers type.",
        "Slow mobile pages and missing click-to-call or WhatsApp buttons for smartphone visitors.",
        "No LocalBusiness JSON-LD schema or area-specific landing pages for Mansarovar, Malviya Nagar, or Vaishali Nagar.",
      ],
    },
    solution: {
      heading: "Our Local SEO & Google Maps Execution",
      description:
        "We align your website, LocalBusiness schema, and Google Business Profile around one verified NAP and real buyer search intent in English and Hinglish.",
      keyPoints: [
        "Standardize identical business Name, Address, and Phone across website, schema, and Indian directories.",
        "Optimize Google Business Profile categories, service lists, real office/team photos, and Q&A.",
        "Build clear service landing pages with INR pricing, FAQs, and WhatsApp/call inquiry flows.",
        "Set up ethical post-service review requests and track impressions/clicks in Google Search Console.",
      ],
    },
    metrics: [
      { label: "NAP Consistency", value: "100% Sync", detail: "Website, JSON-LD, GBP & directories" },
      { label: "Tracking", value: "GSC + GBP", detail: "Search Console & Maps call tracking" },
      { label: "Schema Markup", value: "LocalBusiness", detail: "Verified Jaipur geo coordinates" },
      { label: "Mobile UX", value: "Click-to-Call", detail: "Direct phone & WhatsApp inquiry buttons" },
    ],
    deliverables: [
      "Google Business Profile audit and category optimization",
      "NAP cleanup across Justdial, Sulekha, IndiaMART & Clutch",
      "LocalBusiness and FAQPage JSON-LD schema setup",
      "Dedicated Jaipur service & neighborhood landing pages",
      "Ethical customer review request workflow",
      "Monthly Google Search Console impression & click report",
    ],
    tech: ["Google Business Profile", "Google Search Console", "LocalBusiness Schema", "Next.js / WordPress"],
    testimonial: {
      quote:
        "Consistent NAP details, verified Google Business Profile categories, and helpful local service pages turn nearby Jaipur map searches into real phone calls.",
      author: "Rahul Swami",
      role: "Founder & SEO Lead",
      company: "Balaji Prime Media, Jaipur",
    },
  },
  {
    id: "fashion-brand",
    title: "Headless E-Commerce Storefront & Catalog SEO Blueprint",
    shortTitle: "E-Commerce Storefront",
    category: "E-Commerce & Technical SEO",
    categoryGroup: "ecommerce",
    badge: "Web Development + SEO",
    client: "Representative E-Commerce Architecture Model",
    country: "India & Global",
    timeline: "Typical 6–10 Week Build",
    stat: "CWV Focus",
    statLabel: "Headless Storefront Model",
    heroMetric: "Server-Rendered E-Commerce & Product Schema Architecture",
    visual: "🛍️",
    bgGradient: "from-rose-50 to-amber-50",
    coverImage: "/images/projects/fashion-brand.jpg",
    overview:
      "Growing online stores often struggle with heavy storefront themes, slow mobile product grids, and duplicate filter URLs that waste Google crawl budget. This blueprint shows how we structure fast category pages, clean canonicals, and structured Product schema.",
    challenge: {
      heading: "Common Storefront Speed & Crawl Bottlenecks",
      points: [
        "Bloated storefront themes loading heavy third-party scripts on mobile data connections.",
        "Faceted filter combinations generating thousands of duplicate thin URLs.",
        "Missing Product, Offer, and Breadcrumb structured data for rich search snippets.",
        "Multi-step mobile checkouts without UPI or quick wallet support.",
      ],
    },
    solution: {
      heading: "The Blueprint: Clean Collection URLs & Fast Rendering",
      description:
        "We pair a server-rendered Next.js frontend or streamlined Shopify/WooCommerce theme with clean canonical rules and automated Product JSON-LD.",
      keyPoints: [
        "Pre-render primary category and product pages for fast mobile First Contentful Paint.",
        "Enforce canonical tags on filter parameters so Google indexes only clean collection URLs.",
        "Add Product, Offer, and BreadcrumbList JSON-LD across catalog templates.",
        "Streamline mobile cart and checkout with Razorpay/Stripe/UPI support.",
      ],
    },
    metrics: [
      { label: "Render Architecture", value: "SSR / Edge", detail: "Server-rendered product and collection routes" },
      { label: "Core Web Vitals", value: "CWV Focus", detail: "Optimized LCP, INP, and layout stability" },
      { label: "Schema Coverage", value: "JSON-LD", detail: "Product, Offer, and Breadcrumb structured data" },
      { label: "Crawl Hygiene", value: "Clean Canonicals", detail: "Prevents duplicate filter URL bloat" },
    ],
    deliverables: [
      "Server-rendered storefront or theme speed optimization",
      "Collection taxonomy & clean canonical URL rules",
      "Automated Product & Breadcrumb JSON-LD schema",
      "Mobile-first cart & payment gateway integration",
      "XML product sitemap & Search Console verification",
      "Image compression & responsive WebP delivery",
    ],
    tech: ["Next.js App Router", "Shopify / WooCommerce", "Tailwind CSS", "TypeScript", "Razorpay / Stripe"],
    testimonial: {
      quote:
        "Combining clean collection URLs, Product schema markup, and fast mobile rendering removes crawl bloat and supports sustainable organic discovery.",
      author: "Rahul Swami",
      role: "Founder & SEO Lead",
      company: "Balaji Prime Media, Jaipur",
    },
  },
  {
    id: "saas-pipeline",
    title: "B2B SaaS Programmatic & Comparison SEO Blueprint",
    shortTitle: "B2B SaaS SEO",
    category: "Technical SEO & Content",
    categoryGroup: "saas",
    badge: "Technical SEO + SSR",
    client: "Representative B2B SaaS Architecture Model",
    country: "India & Remote",
    timeline: "Typical 8–12 Week Sprint",
    stat: "SSR + SEO",
    statLabel: "Programmatic Content Model",
    heroMetric: "Server-Rendered Comparison & Integration SEO Architecture",
    visual: "☁️",
    bgGradient: "from-blue-50/50 to-amber-50/50",
    coverImage: "/images/projects/saas-analytics.jpg",
    overview:
      "Software companies often rely on client-side JavaScript SPAs that hide product documentation and integration pages from search crawlers, while writing copy filled with internal jargon instead of practical buyer queries.",
    challenge: {
      heading: "Common SaaS Organic Discovery Issues",
      points: [
        "Client-side rendering delays or hides dynamic pages from search crawlers.",
        "Landing pages use vague buzzwords instead of clear product use cases and comparison queries.",
        "Missing structured FAQ and SoftwareApplication schema on key solution pages.",
        "No clear demo or audit conversion path on informational guides.",
      ],
    },
    solution: {
      heading: "The Blueprint: Server-Rendered Pages & Buyer-Intent Guides",
      description:
        "We move marketing and integration pages to server-rendered Next.js routes and organize content around real buyer comparisons and workflow queries.",
      keyPoints: [
        "Deliver crawlable server-rendered HTML with unique titles, descriptions, and canonicals.",
        "Build structured integration and comparison pages focused on real user workflows.",
        "Add SoftwareApplication and FAQPage schema where appropriate.",
        "Connect form submissions cleanly to CRM or email notification workflows.",
      ],
    },
    metrics: [
      { label: "Rendering", value: "Server HTML", detail: "Full crawlability without JS-only traps" },
      { label: "Content Focus", value: "Buyer Intent", detail: "Plain-language use cases and comparisons" },
      { label: "Internal Linking", value: "Topic Hubs", detail: "Structured hub-and-spoke architecture" },
      { label: "Metadata", value: "100% Unique", detail: "Distinct titles, canonicals, and OG cards" },
    ],
    deliverables: [
      "Technical crawl & JavaScript rendering audit",
      "Next.js App Router server-rendered landing templates",
      "Comparison and integration page content structure",
      "XML sitemap & internal link taxonomy",
      "Lead capture form & CRM webhook integration",
      "Search Console indexation monitoring",
    ],
    tech: ["Next.js App Router", "TypeScript", "Headless CMS", "Google Search Console"],
    testimonial: {
      quote:
        "Replacing client-only rendering traps with server-rendered comparison pages and clean URLs gives search engines clear signals for commercial software queries.",
      author: "Rahul Swami",
      role: "Founder & SEO Lead",
      company: "Balaji Prime Media, Jaipur",
    },
  },
  {
    id: "fitness-app",
    title: "Cross-Platform Mobile App & Web Funnel Blueprint",
    shortTitle: "Mobile App Funnel",
    category: "Mobile App & Web Engineering",
    categoryGroup: "mobile",
    badge: "Flutter + Web",
    client: "Representative Mobile Product Architecture Model",
    country: "India & Remote",
    timeline: "Typical 6–8 Week Build",
    stat: "iOS + Android",
    statLabel: "Cross-Platform Blueprint",
    heroMetric: "Single-Codebase Mobile App & Companion Web Architecture",
    visual: "📱",
    bgGradient: "from-slate-50 to-blue-50",
    coverImage: "/images/projects/fitness-app.jpg",
    overview:
      "Startups launching mobile products often waste budget building separate iOS and Android codebases while neglecting their web landing pages and app store metadata.",
    challenge: {
      heading: "Common Mobile Launch Bottlenecks",
      points: [
        "Maintaining two separate native apps doubles engineering cost and slows updates.",
        "Long, multi-screen signup flows cause new users to abandon onboarding.",
        "App landing pages lack structured metadata, clear screenshots, and store links.",
        "No unified analytics between web acquisition and mobile app activation.",
      ],
    },
    solution: {
      heading: "The Blueprint: Unified Flutter App + Fast Web Landing Page",
      description:
        "We build one clean Flutter codebase for iOS and Android alongside a fast, SEO-friendly Next.js web landing page for organic discovery.",
      keyPoints: [
        "Single Flutter codebase with responsive Material 3 and Cupertino UI patterns.",
        "Streamlined 2-to-3 step onboarding with email/OTP or social sign-in.",
        "Companion Next.js website targeting product and category keywords.",
        "App Store and Google Play store listing preparation and policy review.",
      ],
    },
    metrics: [
      { label: "Codebase", value: "Single Dart", detail: "Shared business logic for iOS & Android" },
      { label: "Onboarding", value: "Streamlined", detail: "Minimal-step user registration flow" },
      { label: "Web Companion", value: "SEO Ready", detail: "Fast Next.js landing & support pages" },
      { label: "Store Prep", value: "Play + App", detail: "Policy & metadata checklist included" },
    ],
    deliverables: [
      "Wireframes and interactive UI design",
      "Cross-platform Flutter iOS and Android build",
      "REST API / Firebase backend integration",
      "SEO-friendly Next.js companion website",
      "App Store & Google Play submission support",
      "Analytics event tracking setup",
    ],
    tech: ["Flutter", "Dart", "Next.js", "Firebase", "REST APIs"],
    testimonial: {
      quote:
        "Pairing a single-codebase mobile build with a fast, search-ready companion website keeps launch costs realistic and user onboarding focused.",
      author: "Rahul Swami",
      role: "Founder & SEO Lead",
      company: "Balaji Prime Media, Jaipur",
    },
  },
  {
    id: "dubai-real-estate",
    title: "Real Estate Listing Portal & Lead Capture Blueprint",
    shortTitle: "Property Portal",
    category: "Web Design & Local SEO",
    categoryGroup: "ecommerce",
    badge: "Web Design + SEO",
    client: "Representative Real Estate Architecture Model",
    country: "Jaipur & Regional",
    timeline: "Typical 5–7 Week Build",
    stat: "Schema + UX",
    statLabel: "Property Listing Blueprint",
    heroMetric: "Fast Mobile Property Catalog & Direct WhatsApp Routing",
    visual: "🏢",
    bgGradient: "from-amber-50/80 to-slate-50",
    coverImage: "/images/projects/real-estate.jpg",
    overview:
      "Real estate agencies and builders often publish heavy photo galleries that stall on mobile connections and bury phone/WhatsApp inquiry buttons.",
    challenge: {
      heading: "Common Real Estate Website Bottlenecks",
      points: [
        "Uncompressed multi-megabyte property images slow down mobile loading.",
        "Missing area and property-type landing pages for high-intent local searches.",
        "Inquiries go to unmonitored email forms instead of instant WhatsApp follow-up.",
        "Broken filter URLs create duplicate indexing issues in Google Search Console.",
      ],
    },
    solution: {
      heading: "The Blueprint: Lightweight Media & Area Landing Pages",
      description:
        "We pair compressed WebP property galleries with clean area-based URLs and direct WhatsApp + call inquiry buttons on every listing.",
      keyPoints: [
        "Responsive WebP images and lazy-loaded floor plans for mobile 4G/5G visitors.",
        "Structured locality pages (e.g., Mansarovar, Jagatpura, Vaishali Nagar) with clear maps.",
        "Instant WhatsApp and callback request CTAs on every property card.",
        "Clean canonical URLs and sitemap inclusion for active listings.",
      ],
    },
    metrics: [
      { label: "Media Delivery", value: "WebP + Lazy", detail: "Optimized gallery loading on mobile" },
      { label: "Lead Routing", value: "WhatsApp + Form", detail: "Instant inquiry capture per listing" },
      { label: "Local Pages", value: "Area Hubs", detail: "Clean URLs per locality & property type" },
      { label: "Map Integration", value: "Verified", detail: "Clear location & direction embeds" },
    ],
    deliverables: [
      "Responsive property listing and filter UI",
      "Compressed WebP image optimization pipeline",
      "Direct WhatsApp & lead form integration",
      "Area-specific landing pages with LocalBusiness schema",
      "Dynamic XML sitemap for active property pages",
      "Google Search Console & Analytics tracking",
    ],
    tech: ["Next.js", "Tailwind CSS", "PostgreSQL", "WhatsApp Click-to-Chat"],
    testimonial: {
      quote:
        "Real estate portals convert best when property photos load quickly on mobile and buyers can ask for site visits on WhatsApp in one tap.",
      author: "Rahul Swami",
      role: "Founder & SEO Lead",
      company: "Balaji Prime Media, Jaipur",
    },
  },
  {
    id: "fintech-app",
    title: "Trust-First Business & Fintech Web Portal Blueprint",
    shortTitle: "Business Web Portal",
    category: "Web Architecture & UX",
    categoryGroup: "saas",
    badge: "Web App + Security",
    client: "Representative Business Portal Architecture Model",
    country: "India & Remote",
    timeline: "Typical 8–10 Week Build",
    stat: "Accessible UX",
    statLabel: "Business Portal Blueprint",
    heroMetric: "Accessible, Server-Rendered Client & Payment Portal Architecture",
    visual: "💳",
    bgGradient: "from-slate-50 to-blue-50",
    coverImage: "/images/projects/fintech-app.jpg",
    overview:
      "Service portals, coaching platforms, and financial tools need transparent navigation, strict server-side input validation, and clear security headers so users feel confident sharing data or settling invoices.",
    challenge: {
      heading: "Common Portal & Trust Bottlenecks",
      points: [
        "Missing HTTP security headers (HSTS, X-Frame-Options, nosniff) and inconsistent HTTPS redirects.",
        "Confusing onboarding and payment flows with hidden fees or unclear statuses.",
        "Poor keyboard accessibility and low-contrast UI components on mobile.",
        "Unauthenticated admin or internal routes exposed to search crawlers.",
      ],
    },
    solution: {
      heading: "The Blueprint: Clean Validation, Security Headers & Clear UX",
      description:
        "We implement server-validated forms, HTTP security headers, `noindex` / `robots.txt` protection on private routes, and transparent client dashboards.",
      keyPoints: [
        "Configure HSTS, nosniff, Referrer-Policy, and SAMEORIGIN frame headers.",
        "Enforce server-side validation and parameterized database queries.",
        "Block private dashboard and payment URLs from search indexing cleanly.",
        "Provide clear multi-currency or INR invoice summaries and confirmation receipts.",
      ],
    },
    metrics: [
      { label: "Security Headers", value: "Configured", detail: "HSTS, nosniff, X-Frame-Options, Referrer" },
      { label: "Crawl Control", value: "Clean Robots", detail: "Private portal routes excluded from index" },
      { label: "Accessibility", value: "Contrast + Aria", detail: "Clear labels and keyboard navigation" },
      { label: "Validation", value: "Server-Side", detail: "Sanitized API inputs and safe DB queries" },
    ],
    deliverables: [
      "Server-rendered Next.js frontend and protected dashboard routes",
      "Security header and HTTPS canonical redirect configuration",
      "Server-side API validation and database integration",
      "Payment gateway integration (UPI / Razorpay / Stripe)",
      "Accessible form and confirmation UX",
      "Robots & metadata hygiene for public vs private pages",
    ],
    tech: ["Next.js App Router", "TypeScript", "Tailwind CSS", "PostgreSQL", "Razorpay / Stripe"],
    testimonial: {
      quote:
        "Client portals earn trust through plain language, proper security headers, accessible forms, and clean separation between public SEO pages and private dashboards.",
      author: "Rahul Swami",
      role: "Founder & SEO Lead",
      company: "Balaji Prime Media, Jaipur",
    },
  },
];

export function getCaseStudyById(id: string): CaseStudyData | undefined {
  return caseStudiesData.find((study) => study.id === id);
}
