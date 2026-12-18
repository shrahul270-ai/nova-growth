import { NextResponse } from "next/server";
import { createOrUpdateAudit } from "@/lib/db";

interface IssueItem {
  text: string;
  impact: "High" | "Medium" | "Low";
  category: string;
}

interface PassItem {
  text: string;
  category: string;
}

function isPrivateHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  return (
    !host.includes(".") ||
    host === "localhost" ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host.startsWith("127.") ||
    host.startsWith("10.") ||
    host.startsWith("192.168.") ||
    host.startsWith("169.254.") ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(host) ||
    host === "0.0.0.0" ||
    host === "[::1]" ||
    host.startsWith("[fe80:") ||
    host.startsWith("[fc") ||
    host.startsWith("[fd")
  );
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&nbsp;/gi, " ")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : _;
    })
    .replace(/&#(\d+);/g, (_, dec) => {
      const code = parseInt(dec, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : _;
    });
}

function parseTagAttributes(attrString: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const attrRegex = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*(?:=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let match: RegExpExecArray | null;
  while ((match = attrRegex.exec(attrString)) !== null) {
    const key = match[1].toLowerCase();
    const val = match[2] ?? match[3] ?? match[4] ?? "";
    attrs[key] = decodeHtmlEntities(val.trim());
  }
  return attrs;
}

function getMetaContent(html: string, attrKey: "name" | "property" | "http-equiv", attrValue: string): string | null {
  const target = attrValue.toLowerCase();
  const metaMatches = html.matchAll(/<meta\b([^>]*)>/gi);
  for (const m of metaMatches) {
    const attrs = parseTagAttributes(m[1]);
    if (attrs[attrKey]?.toLowerCase() === target && typeof attrs.content === "string" && attrs.content.length > 0) {
      return attrs.content;
    }
  }
  return null;
}

function getLinkHrefs(html: string, relToken: string): string[] {
  const target = relToken.toLowerCase();
  const hrefs: string[] = [];
  const linkMatches = html.matchAll(/<link\b([^>]*)>/gi);
  for (const m of linkMatches) {
    const attrs = parseTagAttributes(m[1]);
    const relList = (attrs.rel || "").toLowerCase().split(/\s+/).filter(Boolean);
    if (relList.includes(target) && attrs.href) {
      hrefs.push(attrs.href);
    }
  }
  return hrefs;
}

function collectSchemaTypes(node: unknown, out: Set<string>): void {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    for (const item of node) collectSchemaTypes(item, out);
    return;
  }
  const obj = node as Record<string, unknown>;
  const rawType = obj["@type"];
  if (typeof rawType === "string" && rawType.trim()) {
    out.add(rawType.trim());
  } else if (Array.isArray(rawType)) {
    for (const t of rawType) {
      if (typeof t === "string" && t.trim()) out.add(t.trim());
    }
  }
  if (obj["@graph"]) {
    collectSchemaTypes(obj["@graph"], out);
  }
}

function isBotChallengeHtml(html: string, status: number): boolean {
  const lower = html.slice(0, 8000).toLowerCase();
  if (status === 403 || status === 429 || status === 503) {
    if (
      lower.includes("cf-browser-verification") ||
      lower.includes("_cf_chl_opt") ||
      lower.includes("attention required! | cloudflare") ||
      lower.includes("just a moment...") ||
      lower.includes("enable javascript and cookies to continue") ||
      lower.includes("access denied")
    ) {
      return true;
    }
  }
  return (
    (lower.includes("<title>just a moment...</title>") && lower.includes("cloudflare")) ||
    (lower.includes("cf-challenge") && lower.includes("enable javascript"))
  );
}

function normalizeHost(hostname: string): string {
  return hostname.toLowerCase().replace(/^www\./, "");
}

function parseRobotsDisallowAll(robotsText: string): boolean {
  const lines = robotsText.split(/\r?\n/);
  let inGlobalAgent = false;
  for (const rawLine of lines) {
    const line = rawLine.split("#")[0].trim();
    if (!line) continue;
    const uaMatch = line.match(/^user-agent\s*:\s*(.+)$/i);
    if (uaMatch) {
      inGlobalAgent = uaMatch[1].trim() === "*";
      continue;
    }
    if (inGlobalAgent) {
      const disallowMatch = line.match(/^disallow\s*:\s*(.*)$/i);
      if (disallowMatch && disallowMatch[1].trim() === "/") {
        return true;
      }
    }
  }
  return false;
}

function extractSitemapsFromRobots(robotsText: string): string[] {
  const sitemaps: string[] = [];
  const lines = robotsText.split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.split("#")[0].trim();
    const match = line.match(/^sitemap\s*:\s*(https?:\/\/\S+)$/i);
    if (match) sitemaps.push(match[1].trim());
  }
  return sitemaps;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    let { url } = body;
    const submittedEmail = typeof body?.email === "string" ? body.email.trim() : "";

    if (!url || typeof url !== "string") {
      return NextResponse.json(
        { error: "Please enter a valid website URL." },
        { status: 400 }
      );
    }

    url = url.trim().replace(/^["']|["']$/g, "");
    if (!/^https?:\/\//i.test(url)) {
      url = "https://" + url;
    }

    let parsedUrl: URL;
    try {
      parsedUrl = new URL(url);
      if (isPrivateHost(parsedUrl.hostname)) {
        return NextResponse.json(
          { error: "Please enter a valid public domain name like example.com." },
          { status: 400 }
        );
      }
    } catch {
      return NextResponse.json(
        { error: "Invalid URL format. Please enter a valid website address." },
        { status: 400 }
      );
    }

    const browserHeaders: Record<string, string> = {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      Accept:
        "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
      "Accept-Language": "en-US,en;q=0.9",
      "Cache-Control": "no-cache",
    };

    const startTime = Date.now();
    let res: Response | null = null;
    let finalUrl = url;

    try {
      res = await fetch(url, {
        signal: AbortSignal.timeout(12000),
        redirect: "follow",
        headers: browserHeaders,
      });
      finalUrl = res.url || url;
    } catch {
      if (url.startsWith("https://")) {
        try {
          const httpUrl = url.replace("https://", "http://");
          res = await fetch(httpUrl, {
            signal: AbortSignal.timeout(8000),
            redirect: "follow",
            headers: browserHeaders,
          });
          finalUrl = res.url || httpUrl;
        } catch {
          return NextResponse.json(
            {
              error: `Could not reach ${parsedUrl.hostname}. Please verify the domain is online and spelled correctly.`,
            },
            { status: 404 }
          );
        }
      } else {
        return NextResponse.json(
          {
            error: `Could not reach ${parsedUrl.hostname}. Please verify the domain is online and spelled correctly.`,
          },
          { status: 404 }
        );
      }
    }

    if (!res) {
      return NextResponse.json(
        { error: `Could not reach ${parsedUrl.hostname}. Website did not respond.` },
        { status: 404 }
      );
    }

    // Validate redirected destination against SSRF
    let finalParsedUrl: URL;
    try {
      finalParsedUrl = new URL(finalUrl);
      if (isPrivateHost(finalParsedUrl.hostname)) {
        return NextResponse.json(
          { error: "Target URL redirected to a restricted internal host." },
          { status: 400 }
        );
      }
    } catch {
      finalParsedUrl = parsedUrl;
    }

    const responseTimeMs = Math.max(1, Date.now() - startTime);
    const contentType = (res.headers.get("content-type") || "").toLowerCase();

    if (res.status >= 400) {
      const hint =
        res.status === 403 || res.status === 429
          ? `${finalParsedUrl.hostname} blocked automated crawler inspection (HTTP ${res.status}). Some firewall/WAF rules restrict server-side scanners.`
          : `${finalParsedUrl.hostname} returned HTTP ${res.status}. Please check that the URL is live and publicly accessible.`;
      return NextResponse.json({ error: hint }, { status: res.status === 404 ? 404 : 422 });
    }

    if (contentType && !contentType.includes("text/html") && !contentType.includes("application/xhtml+xml")) {
      return NextResponse.json(
        { error: `Target URL returned ${contentType} instead of an HTML webpage.` },
        { status: 422 }
      );
    }

    const html = await res.text();
    const totalLoadMs = Math.max(responseTimeMs, Date.now() - startTime);

    if (isBotChallengeHtml(html, res.status)) {
      return NextResponse.json(
        {
          error: `${finalParsedUrl.hostname} presented a bot-protection / Cloudflare challenge page, so accurate HTML auditing was blocked rather than returning false results.`,
        },
        { status: 422 }
      );
    }

    const originUrl = finalParsedUrl.origin;
    const isHttps = finalUrl.startsWith("https://");
    const serverHeader = res.headers.get("server") || "Not disclosed";
    const contentEncoding = (res.headers.get("content-encoding") || "none").toLowerCase();
    const cacheControlHeader = res.headers.get("cache-control") || null;
    const xRobotsHeader = (res.headers.get("x-robots-tag") || "").toLowerCase();

    // Check robots.txt accurately relative to finalUrl origin
    const robotsUrl = `${originUrl}/robots.txt`;
    const robotsRes = await fetch(robotsUrl, {
      method: "GET",
      signal: AbortSignal.timeout(4500),
      redirect: "follow",
      headers: { "User-Agent": browserHeaders["User-Agent"] },
    }).catch(() => null);

    let hasRobotsTxt = false;
    let robotsBlocksAll = false;
    let declaredSitemaps: string[] = [];

    if (robotsRes && robotsRes.ok) {
      const robotsType = (robotsRes.headers.get("content-type") || "").toLowerCase();
      const robotsBody = await robotsRes.text().catch(() => "");
      const looksLikeHtml = /^\s*(<!doctype|<html)/i.test(robotsBody);
      if (!looksLikeHtml && !robotsType.includes("text/html") && robotsBody.trim().length > 0) {
        hasRobotsTxt = true;
        robotsBlocksAll = parseRobotsDisallowAll(robotsBody);
        declaredSitemaps = extractSitemapsFromRobots(robotsBody);
      }
    }

    // Check XML sitemap (standard /sitemap.xml + any Sitemap: declared in robots.txt)
    const sitemapCandidates = Array.from(
      new Set([`${originUrl}/sitemap.xml`, ...declaredSitemaps])
    ).slice(0, 3);

    let hasSitemap = false;
    let verifiedSitemapUrl: string | null = null;

    for (const candidate of sitemapCandidates) {
      try {
        const candUrl = new URL(candidate);
        if (isPrivateHost(candUrl.hostname)) continue;
        const sRes = await fetch(candUrl.toString(), {
          method: "GET",
          signal: AbortSignal.timeout(4500),
          redirect: "follow",
          headers: { "User-Agent": browserHeaders["User-Agent"] },
        });
        if (sRes.ok) {
          const sText = await sRes.text().catch(() => "");
          if (/<(urlset|sitemapindex)\b/i.test(sText)) {
            hasSitemap = true;
            verifiedSitemapUrl = candUrl.toString();
            break;
          }
        }
      } catch {
        // Ignore candidate failure and continue checking remaining sitemap URLs
      }
    }

    // Optional Google PageSpeed Insights v5 (only when PAGESPEED_API_KEY is configured)
    let psiMetrics: {
      performanceScore: number;
      lcp: string;
      lcpStatus: string;
      inpOrTbt: string;
      inpStatus: string;
      cls: string;
      clsStatus: string;
      fcp: string;
      fcpStatus: string;
    } | null = null;

    const psiApiKey = process.env.PAGESPEED_API_KEY;
    if (psiApiKey) {
      try {
        const psiUrl = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(
          finalUrl
        )}&strategy=mobile&category=performance&key=${encodeURIComponent(psiApiKey)}`;
        const psiRes = await fetch(psiUrl, { signal: AbortSignal.timeout(14000) });
        if (psiRes.ok) {
          const psiJson = await psiRes.json();
          const audits = psiJson?.lighthouseResult?.audits;
          const perfRaw = psiJson?.lighthouseResult?.categories?.performance?.score;
          if (typeof perfRaw === "number" && audits) {
            const lcpNum = audits["largest-contentful-paint"]?.numericValue;
            const tbtNum = audits["total-blocking-time"]?.numericValue;
            const clsNum = audits["cumulative-layout-shift"]?.numericValue;
            const fcpNum = audits["first-contentful-paint"]?.numericValue;

            const lcpSec = typeof lcpNum === "number" ? lcpNum / 1000 : null;
            const fcpSec = typeof fcpNum === "number" ? fcpNum / 1000 : null;
            const clsVal = typeof clsNum === "number" ? clsNum : null;
            const tbtVal = typeof tbtNum === "number" ? Math.round(tbtNum) : null;

            psiMetrics = {
              performanceScore: Math.round(perfRaw * 100),
              lcp: audits["largest-contentful-paint"]?.displayValue || (lcpSec !== null ? `${lcpSec.toFixed(1)}s` : "N/A"),
              lcpStatus: lcpSec === null ? "Measured" : lcpSec <= 2.5 ? "Good" : lcpSec <= 4.0 ? "Needs Improvement" : "Poor",
              inpOrTbt: audits["total-blocking-time"]?.displayValue || (tbtVal !== null ? `${tbtVal}ms` : "N/A"),
              inpStatus: tbtVal === null ? "Measured" : tbtVal <= 200 ? "Good" : tbtVal <= 600 ? "Needs Improvement" : "Poor",
              cls: audits["cumulative-layout-shift"]?.displayValue || (clsVal !== null ? clsVal.toFixed(3) : "N/A"),
              clsStatus: clsVal === null ? "Measured" : clsVal <= 0.1 ? "Good" : clsVal <= 0.25 ? "Needs Improvement" : "Poor",
              fcp: audits["first-contentful-paint"]?.displayValue || (fcpSec !== null ? `${fcpSec.toFixed(1)}s` : "N/A"),
              fcpStatus: fcpSec === null ? "Measured" : fcpSec <= 1.8 ? "Good" : fcpSec <= 3.0 ? "Needs Improvement" : "Poor",
            };
          }
        }
      } catch {
        // Optional PSI enrichment failed or timed out; continue with direct server & HTML audit
      }
    }

    const htmlBytes = Buffer.byteLength(html, "utf8");
    const htmlSizeKb = Math.max(1, Math.round(htmlBytes / 1024));

    // Accurate Word Count (strip comments, scripts, styles, noscript, svg, template)
    const bodySectionMatch = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
    const contentSource = bodySectionMatch ? bodySectionMatch[1] : html;
    const bodyText = decodeHtmlEntities(
      contentSource
        .replace(/<!--[\s\S]*?-->/g, " ")
        .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
        .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
        .replace(/<noscript\b[\s\S]*?<\/noscript>/gi, " ")
        .replace(/<svg\b[\s\S]*?<\/svg>/gi, " ")
        .replace(/<template\b[\s\S]*?<\/template>/gi, " ")
        .replace(/<[^>]+>/g, " ")
    )
      .replace(/\s+/g, " ")
      .trim();
    const words = bodyText ? bodyText.split(" ").filter((w) => w.length > 1) : [];
    const wordCount = words.length;

    // 1. Actual <title> tag (no silent fallback to og:title)
    const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
    const title = titleMatch
      ? decodeHtmlEntities(titleMatch[1].replace(/<[^>]+>/g, "")).trim().replace(/\s+/g, " ") || null
      : null;

    // 2. Actual Meta Description (no silent fallback to og:description)
    const metaDescription = getMetaContent(html, "name", "description");

    // 3. OpenGraph & Twitter Cards (attribute-order independent)
    const ogTitle = getMetaContent(html, "property", "og:title");
    const ogDescription = getMetaContent(html, "property", "og:description");
    const ogImage = getMetaContent(html, "property", "og:image");
    const ogSiteName = getMetaContent(html, "property", "og:site_name");
    const twitterCard =
      getMetaContent(html, "name", "twitter:card") ||
      getMetaContent(html, "property", "twitter:card");

    // 4. Headings
    const h1Matches = Array.from(html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi))
      .map((m) => decodeHtmlEntities(m[1].replace(/<[^>]+>/g, "")).trim().replace(/\s+/g, " "))
      .filter(Boolean);

    const h2Matches = Array.from(html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi))
      .map((m) => decodeHtmlEntities(m[1].replace(/<[^>]+>/g, "")).trim().replace(/\s+/g, " "))
      .filter(Boolean);

    const h3Count = (html.match(/<h3\b[^>]*>/gi) || []).length;

    // 5. Anchor Links ONLY (<a href=...>), accurately resolved against finalUrl
    const anchorMatches = Array.from(html.matchAll(/<a\b([^>]*)>/gi));
    let internalLinksCount = 0;
    let externalLinksCount = 0;
    const baseComparableHost = normalizeHost(finalParsedUrl.hostname);

    for (const m of anchorMatches) {
      const attrs = parseTagAttributes(m[1]);
      const href = attrs.href;
      if (!href) continue;
      const lowerHref = href.toLowerCase();
      if (
        lowerHref.startsWith("#") ||
        lowerHref.startsWith("mailto:") ||
        lowerHref.startsWith("tel:") ||
        lowerHref.startsWith("javascript:")
      ) {
        continue;
      }
      try {
        const resolved = new URL(href, finalUrl);
        if (resolved.protocol !== "http:" && resolved.protocol !== "https:") continue;
        if (normalizeHost(resolved.hostname) === baseComparableHost) {
          internalLinksCount++;
        } else {
          externalLinksCount++;
        }
      } catch {
        // Ignore malformed hrefs
      }
    }

    // 6. Canonical, Viewport, Lang, Robots Meta, Favicon
    const canonicalHrefs = getLinkHrefs(html, "canonical");
    const canonicalUrl = canonicalHrefs[0] || null;
    const hasCanonical = Boolean(canonicalUrl);

    let canonicalMismatch = false;
    if (canonicalUrl) {
      try {
        const canonParsed = new URL(canonicalUrl, finalUrl);
        if (normalizeHost(canonParsed.hostname) !== baseComparableHost) {
          canonicalMismatch = true;
        }
      } catch {
        // Ignore malformed canonical comparison
      }
    }

    const hasViewport = Boolean(getMetaContent(html, "name", "viewport"));
    const langMatch = html.match(/<html\b[^>]*\blang\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
    const pageLang = langMatch ? (langMatch[1] || langMatch[2] || langMatch[3] || "").trim() || null : null;

    const robotsMetaRaw =
      getMetaContent(html, "name", "robots") ||
      getMetaContent(html, "name", "googlebot") ||
      null;
    const robotsMeta = robotsMetaRaw || "index, follow (default)";
    const isNoindex =
      (robotsMetaRaw ? robotsMetaRaw.toLowerCase().includes("noindex") : false) ||
      xRobotsHeader.includes("noindex");

    const hasFavicon =
      getLinkHrefs(html, "icon").length > 0 ||
      getLinkHrefs(html, "apple-touch-icon").length > 0 ||
      html.toLowerCase().includes('rel="shortcut icon"') ||
      html.toLowerCase().includes("rel='shortcut icon'");

    // 7. Schema JSON-LD (detect valid types + malformed JSON-LD)
    const schemaMatches = Array.from(
      html.matchAll(/<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)
    );
    const schemaTypeSet = new Set<string>();
    let invalidSchemaBlocks = 0;

    for (const m of schemaMatches) {
      const rawJson = m[1].trim();
      if (!rawJson) continue;
      try {
        const parsed = JSON.parse(rawJson);
        collectSchemaTypes(parsed, schemaTypeSet);
      } catch {
        invalidSchemaBlocks++;
      }
    }
    const schemaTypes = Array.from(schemaTypeSet);

    // 8. Images & Alt Attributes (skip 1x1 tracking pixels)
    const imgTags = Array.from(html.matchAll(/<img\b([^>]*)>/gi));
    let countableImages = 0;
    let imagesWithoutAlt = 0;
    let modernImagesCount = 0;

    for (const m of imgTags) {
      const attrs = parseTagAttributes(m[1]);
      if (attrs.width === "1" && attrs.height === "1") continue;
      countableImages++;

      const hasDescriptiveAlt = typeof attrs.alt === "string" && attrs.alt.trim().length > 0;
      if (!hasDescriptiveAlt && attrs["aria-hidden"] !== "true") {
        imagesWithoutAlt++;
      }

      const srcCombo = `${attrs.src || ""} ${attrs.srcset || ""}`.toLowerCase();
      if (/\.(webp|avif|svg)(\?|$|\s)/i.test(srcCombo) || srcCombo.includes("/_next/image")) {
        modernImagesCount++;
      }
    }

    // 9. Render-blocking scripts & stylesheets in <head>
    const headMatch = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i);
    const headHtml = headMatch ? headMatch[1] : "";
    const headScripts = Array.from(headHtml.matchAll(/<script\b([^>]*)>/gi));
    let renderBlockingScripts = 0;
    for (const m of headScripts) {
      const attrs = parseTagAttributes(m[1]);
      const hasSrc = Boolean(attrs.src);
      const isDeferred =
        "async" in attrs ||
        "defer" in attrs ||
        (attrs.type || "").toLowerCase() === "module" ||
        (attrs.type || "").toLowerCase().includes("json");
      if (hasSrc && !isDeferred) {
        renderBlockingScripts++;
      }
    }
    const stylesheetsCount = getLinkHrefs(html, "stylesheet").length;

    // 10. Security headers
    const hasHsts = res.headers.has("strict-transport-security");
    const hasXcto = res.headers.has("x-content-type-options");
    const cspHeader = res.headers.get("content-security-policy") || "";
    const hasCsp = Boolean(cspHeader);
    const hasXfo =
      res.headers.has("x-frame-options") ||
      cspHeader.toLowerCase().includes("frame-ancestors");
    const hasReferrerPolicy = res.headers.has("referrer-policy");
    const hasPermissionsPolicy = res.headers.has("permissions-policy");

    // 11. Detect pure client-side SPA shell
    const looksLikeEmptySpa =
      wordCount < 45 &&
      (/(id=["'](root|app|__next)["'][^>]*>\s*<\/div>)/i.test(html) ||
        renderBlockingScripts + (html.match(/<script\b[^>]*src=/gi) || []).length >= 2);

    // ==========================================
    // ISSUES & PASSES COMPILATION (100% VERIFIED)
    // ==========================================
    const issues: IssueItem[] = [];
    const passes: PassItem[] = [];

    if (isNoindex) {
      issues.push({
        text: "CRITICAL: Page has a 'noindex' directive (meta robots or X-Robots-Tag). Google will NOT index this URL.",
        impact: "High",
        category: "Indexability",
      });
    } else {
      passes.push({
        text: "Page is indexable (no blocking noindex directive detected)",
        category: "Indexability",
      });
    }

    if (robotsBlocksAll) {
      issues.push({
        text: "CRITICAL: robots.txt contains 'Disallow: /' for User-agent *, blocking search engines from crawling your site.",
        impact: "High",
        category: "Technical",
      });
    }

    if (looksLikeEmptySpa) {
      issues.push({
        text: `Client-side JS shell detected (${wordCount} indexable words in initial HTML). Consider SSR/pre-rendering so search bots read full content reliably.`,
        impact: "High",
        category: "Content",
      });
    }

    // Title evaluation
    if (!title) {
      issues.push({
        text: "Missing <title> tag in HTML <head> (primary Google ranking & snippet signal)",
        impact: "High",
        category: "SEO",
      });
    } else if (title.length < 25) {
      issues.push({
        text: `Title tag is short (${title.length} chars): "${title}". Aim for 45–65 characters.`,
        impact: "Medium",
        category: "SEO",
      });
    } else if (title.length > 70) {
      issues.push({
        text: `Title tag is ${title.length} chars and may be truncated in Google search results (recommended: 45–65 chars).`,
        impact: "Low",
        category: "SEO",
      });
    } else {
      passes.push({
        text: `Optimized <title> tag (${title.length} chars): "${title.length > 55 ? title.slice(0, 52) + "..." : title}"`,
        category: "SEO",
      });
    }

    // Meta Description evaluation
    if (!metaDescription) {
      issues.push({
        text: "Missing <meta name=\"description\"> tag (Google may auto-generate snippets with lower CTR)",
        impact: "High",
        category: "SEO",
      });
    } else if (metaDescription.length < 50) {
      issues.push({
        text: `Meta description is brief (${metaDescription.length} chars). Optimal length is 120–160 characters.`,
        impact: "Medium",
        category: "SEO",
      });
    } else if (metaDescription.length > 175) {
      issues.push({
        text: `Meta description is ${metaDescription.length} chars (exceeds typical ~160 char Google SERP display limit).`,
        impact: "Low",
        category: "SEO",
      });
    } else {
      passes.push({
        text: `Meta description properly configured (${metaDescription.length} chars)`,
        category: "SEO",
      });
    }

    // H1 evaluation
    if (h1Matches.length === 0) {
      issues.push({
        text: "No <h1> heading found in HTML (primary topical heading for search & accessibility)",
        impact: "High",
        category: "SEO",
      });
    } else if (h1Matches.length > 1) {
      issues.push({
        text: `Multiple (${h1Matches.length}) <h1> headings detected. Best practice is 1 clear primary <h1> per page.`,
        impact: "Medium",
        category: "SEO",
      });
    } else {
      passes.push({
        text: `Single clear <h1> heading: "${h1Matches[0].length > 48 ? h1Matches[0].slice(0, 45) + "..." : h1Matches[0]}"`,
        category: "SEO",
      });
    }

    // H2 evaluation
    if (h2Matches.length === 0) {
      issues.push({
        text: "No <h2> subheadings found in HTML (weakens content structure & semantic scanning)",
        impact: "Medium",
        category: "Content",
      });
    } else {
      passes.push({
        text: `Heading hierarchy structured with ${h2Matches.length} <h2> and ${h3Count} <h3> headings`,
        category: "Content",
      });
    }

    // Content depth
    if (wordCount < 150) {
      issues.push({
        text: `Low indexable word count (${wordCount} words in HTML). Thin pages often struggle to rank for competitive terms.`,
        impact: "High",
        category: "Content",
      });
    } else if (wordCount < 350) {
      issues.push({
        text: `Moderate content depth (${wordCount} words). Expanding helpful copy can strengthen topical relevance.`,
        impact: "Low",
        category: "Content",
      });
    } else {
      passes.push({
        text: `Substantial indexable copy (${wordCount.toLocaleString()} words extracted from HTML)`,
        category: "Content",
      });
    }

    // Robots.txt & Sitemap
    if (!hasRobotsTxt) {
      issues.push({
        text: `No valid robots.txt found at ${robotsUrl}`,
        impact: "Medium",
        category: "Technical",
      });
    } else if (!robotsBlocksAll) {
      passes.push({
        text: "Valid robots.txt verified and allowing crawler access",
        category: "Technical",
      });
    }

    if (!hasSitemap) {
      issues.push({
        text: "No valid XML sitemap (<urlset> / <sitemapindex>) found at /sitemap.xml or declared in robots.txt",
        impact: "Medium",
        category: "Technical",
      });
    } else {
      passes.push({
        text: `Valid XML sitemap verified (${verifiedSitemapUrl})`,
        category: "Technical",
      });
    }

    // Viewport & Language & Favicon
    if (!hasViewport) {
      issues.push({
        text: "Missing <meta name=\"viewport\"> tag (required for mobile-first indexing)",
        impact: "High",
        category: "Mobile",
      });
    } else {
      passes.push({ text: "Mobile-responsive viewport meta tag present", category: "Mobile" });
    }

    if (!pageLang) {
      issues.push({
        text: "Missing lang attribute on <html> tag (e.g. lang=\"en\")",
        impact: "Low",
        category: "SEO",
      });
    } else {
      passes.push({ text: `HTML language attribute declared (${pageLang})`, category: "SEO" });
    }

    if (!hasFavicon) {
      issues.push({
        text: "No <link rel=\"icon\"> favicon tag detected in HTML",
        impact: "Low",
        category: "SEO",
      });
    }

    // Canonical
    if (!hasCanonical) {
      issues.push({
        text: "Missing <link rel=\"canonical\"> tag to consolidate duplicate URL variants",
        impact: "Medium",
        category: "SEO",
      });
    } else if (canonicalMismatch) {
      issues.push({
        text: `Canonical tag points to a different domain (${canonicalUrl})`,
        impact: "High",
        category: "SEO",
      });
    } else {
      passes.push({ text: `Canonical tag set (${canonicalUrl})`, category: "SEO" });
    }

    // Schema JSON-LD
    if (invalidSchemaBlocks > 0) {
      issues.push({
        text: `${invalidSchemaBlocks} malformed JSON-LD <script> block(s) failed JSON validation`,
        impact: "High",
        category: "Schema",
      });
    }
    if (schemaTypes.length === 0) {
      issues.push({
        text: "No valid Schema.org JSON-LD structured data detected",
        impact: "Medium",
        category: "Schema",
      });
    } else {
      passes.push({
        text: `Valid Schema JSON-LD detected: ${schemaTypes.slice(0, 4).join(", ")}`,
        category: "Schema",
      });
    }

    // Images
    if (imagesWithoutAlt > 0) {
      issues.push({
        text: `${imagesWithoutAlt} of ${countableImages} images are missing descriptive alt text`,
        impact: imagesWithoutAlt > 3 ? "High" : "Medium",
        category: "Images",
      });
    } else if (countableImages > 0) {
      passes.push({
        text: `All ${countableImages} checked <img> elements include descriptive alt text`,
        category: "Images",
      });
    }

    // Performance & Render-blocking
    if (responseTimeMs > 1800) {
      issues.push({
        text: `Slow server TTFB: ${(responseTimeMs / 1000).toFixed(2)}s (target under 400ms–600ms)`,
        impact: "High",
        category: "Performance",
      });
    } else if (responseTimeMs > 700) {
      issues.push({
        text: `Moderate server TTFB: ${responseTimeMs}ms (optimal edge/cached response is < 400ms)`,
        impact: "Medium",
        category: "Performance",
      });
    } else {
      passes.push({
        text: `Fast server TTFB: ${responseTimeMs}ms on ${serverHeader}`,
        category: "Performance",
      });
    }

    if (renderBlockingScripts > 0) {
      issues.push({
        text: `${renderBlockingScripts} render-blocking <script> tag(s) in <head> without async/defer`,
        impact: renderBlockingScripts >= 3 ? "High" : "Medium",
        category: "Performance",
      });
    } else {
      passes.push({
        text: "Zero render-blocking synchronous scripts in <head>",
        category: "Performance",
      });
    }

    if (htmlSizeKb > 350) {
      issues.push({
        text: `Large initial HTML document (${htmlSizeKb} KB). Reducing DOM/inline bloat speeds up parsing.`,
        impact: "Medium",
        category: "Performance",
      });
    } else {
      passes.push({
        text: `Lean HTML document payload (${htmlSizeKb} KB${contentEncoding !== "none" ? `, ${contentEncoding}` : ""})`,
        category: "Performance",
      });
    }

    if (contentEncoding === "none") {
      issues.push({
        text: "HTML response did not report gzip or brotli Content-Encoding compression",
        impact: "Medium",
        category: "Performance",
      });
    }

    // Security Headers
    if (!isHttps) {
      issues.push({
        text: "Site is served over unencrypted HTTP instead of HTTPS",
        impact: "High",
        category: "Security",
      });
    } else {
      passes.push({ text: "HTTPS SSL encryption active", category: "Security" });
    }

    if (!hasHsts) {
      issues.push({ text: "Missing Strict-Transport-Security (HSTS) header", impact: "Low", category: "Security" });
    } else {
      passes.push({ text: "Strict-Transport-Security (HSTS) header active", category: "Security" });
    }

    if (!hasXcto) {
      issues.push({ text: "Missing X-Content-Type-Options: nosniff header", impact: "Low", category: "Security" });
    }
    if (!hasXfo) {
      issues.push({ text: "Missing X-Frame-Options or CSP frame-ancestors clickjacking protection", impact: "Low", category: "Security" });
    }

    // Social / OpenGraph
    if (!ogTitle || !ogDescription || !ogImage) {
      const missingOg = [
        !ogTitle ? "og:title" : null,
        !ogDescription ? "og:description" : null,
        !ogImage ? "og:image" : null,
      ]
        .filter(Boolean)
        .join(", ");
      issues.push({
        text: `Incomplete OpenGraph social tags (missing: ${missingOg})`,
        impact: "Low",
        category: "Social",
      });
    } else {
      passes.push({
        text: "Complete OpenGraph social sharing tags (og:title, og:description, og:image)",
        category: "Social",
      });
    }

    // ==========================================
    // TRANSPARENT, ACCURATE SCORING ENGINE (0-100)
    // ==========================================
    let seoScore = 100;
    if (!title) seoScore -= 20;
    else if (title.length < 25) seoScore -= 8;
    else if (title.length > 70) seoScore -= 4;

    if (!metaDescription) seoScore -= 16;
    else if (metaDescription.length < 50) seoScore -= 7;
    else if (metaDescription.length > 175) seoScore -= 3;

    if (h1Matches.length === 0) seoScore -= 14;
    else if (h1Matches.length > 1) seoScore -= 5;

    if (h2Matches.length === 0) seoScore -= 6;
    if (wordCount < 150) seoScore -= 14;
    else if (wordCount < 350) seoScore -= 5;

    if (!hasViewport) seoScore -= 12;
    if (!hasCanonical) seoScore -= 6;
    else if (canonicalMismatch) seoScore -= 10;

    if (!pageLang) seoScore -= 3;
    if (schemaTypes.length === 0) seoScore -= 7;
    if (invalidSchemaBlocks > 0) seoScore -= 5;
    if (imagesWithoutAlt > 0) seoScore -= Math.min(10, imagesWithoutAlt * 2);
    if (!hasRobotsTxt) seoScore -= 5;
    if (!hasSitemap) seoScore -= 5;
    if (robotsBlocksAll) seoScore -= 35;
    if (isNoindex) seoScore = Math.min(seoScore, 35);
    seoScore = Math.max(10, Math.min(100, seoScore));

    // Speed & Payload Score
    let speedScore: number;
    if (psiMetrics) {
      speedScore = psiMetrics.performanceScore;
    } else {
      speedScore = 100;
      if (responseTimeMs > 2500) speedScore -= 42;
      else if (responseTimeMs > 1500) speedScore -= 28;
      else if (responseTimeMs > 800) speedScore -= 16;
      else if (responseTimeMs > 450) speedScore -= 7;

      if (htmlSizeKb > 500) speedScore -= 16;
      else if (htmlSizeKb > 250) speedScore -= 8;

      if (renderBlockingScripts > 0) speedScore -= Math.min(18, renderBlockingScripts * 5);
      if (stylesheetsCount > 6) speedScore -= 6;
      if (contentEncoding === "none") speedScore -= 8;
      if (countableImages > 35) speedScore -= 5;
      speedScore = Math.max(15, Math.min(100, speedScore));
    }

    // Security Score
    let securityScore = isHttps ? 65 : 15;
    if (hasHsts) securityScore += 12;
    if (hasXcto) securityScore += 7;
    if (hasXfo) securityScore += 6;
    if (hasCsp) securityScore += 5;
    if (hasReferrerPolicy) securityScore += 3;
    if (hasPermissionsPolicy) securityScore += 2;
    securityScore = Math.max(15, Math.min(100, securityScore));

    // Honest Overall Readiness Score & Grade (NO fake Google SERP position claims!)
    const overallScore = Math.round(seoScore * 0.45 + speedScore * 0.35 + securityScore * 0.20);

    let gradeLetter: string;
    let rankingTier: string;
    let rankingBadge: string;
    let rankingSummary: string;

    if (isNoindex || robotsBlocksAll) {
      gradeLetter = "D";
      rankingTier = "Indexing Blocked";
      rankingBadge = "Critical Indexing Block";
      rankingSummary =
        "Search engine indexing or crawling is currently blocked by a noindex directive or robots.txt rule. Resolving this is top priority.";
    } else if (overallScore >= 90) {
      gradeLetter = "A";
      rankingTier = "Search & Technical Ready";
      rankingBadge = "Excellent Foundation";
      rankingSummary =
        "Strong on-page SEO, clean indexing signals, and fast server delivery. Ready to scale with targeted content and authority links.";
    } else if (overallScore >= 75) {
      gradeLetter = "B";
      rankingTier = "Solid Foundation";
      rankingBadge = "Minor Gaps Detected";
      rankingSummary =
        "Good technical foundation with a few fixable metadata, schema, security header, or payload gaps holding back full potential.";
    } else if (overallScore >= 55) {
      gradeLetter = "C";
      rankingTier = "Needs Optimization";
      rankingBadge = "Moderate Technical Gaps";
      rankingSummary =
        "Noticeable on-page, speed, or crawlability gaps detected. Fixing the flagged high/medium issues will meaningfully improve search readiness.";
    } else {
      gradeLetter = "D";
      rankingTier = "Critical Fixes Required";
      rankingBadge = "High Priority Fixes";
      rankingSummary =
        "Multiple critical SEO, latency, or technical issues were found on this page that directly impact crawlability and user experience.";
    }

    const rankingPosition = `Grade ${gradeLetter} (${overallScore}/100)`;

    const rankingStrengths: string[] = [];
    if (isHttps) rankingStrengths.push("HTTPS SSL encryption verified");
    if (responseTimeMs <= 500) rankingStrengths.push(`Fast server TTFB (${responseTimeMs}ms)`);
    if (title && title.length >= 25 && title.length <= 70) rankingStrengths.push(`Well-sized <title> tag (${title.length} chars)`);
    if (metaDescription && metaDescription.length >= 50 && metaDescription.length <= 175) {
      rankingStrengths.push(`Configured meta description (${metaDescription.length} chars)`);
    }
    if (h1Matches.length === 1) rankingStrengths.push("Single clear <h1> heading");
    if (wordCount >= 400) rankingStrengths.push(`Strong HTML content depth (${wordCount.toLocaleString()} words)`);
    if (hasRobotsTxt && !robotsBlocksAll && hasSitemap) rankingStrengths.push("Valid robots.txt & XML sitemap verified");
    if (schemaTypes.length > 0) rankingStrengths.push(`Structured JSON-LD schema (${schemaTypes.slice(0, 2).join(", ")})`);
    if (renderBlockingScripts === 0) rankingStrengths.push("Zero render-blocking scripts in <head>");

    const rankingOpportunities: string[] = issues.slice(0, 5).map((iss) => iss.text);

    // Actionable 3-step roadmap built strictly from actual findings
    const highIssues = issues.filter((i) => i.impact === "High");
    const medIssues = issues.filter((i) => i.impact === "Medium");

    const actionPlan = [
      {
        step: "01",
        title: highIssues.length > 0 ? "Resolve High-Impact Blockers" : "Polish Core On-Page Metadata",
        desc:
          highIssues[0]?.text ||
          medIssues[0]?.text ||
          "Core metadata, headings, and indexability signals look healthy. Keep titles and descriptions tailored to target keywords.",
      },
      {
        step: "02",
        title: "Speed, Assets & Crawl Hygiene",
        desc:
          renderBlockingScripts > 0
            ? `Defer ${renderBlockingScripts} render-blocking script(s) in <head> and keep TTFB under 400ms.`
            : !hasSitemap || !hasRobotsTxt
            ? "Publish and verify /robots.txt and XML sitemap so search engines discover every priority URL."
            : imagesWithoutAlt > 0
            ? `Add descriptive alt text to ${imagesWithoutAlt} image(s) for accessibility and Google Images visibility.`
            : "Server TTFB, compression, and crawl files are in good shape. Monitor Core Web Vitals on key landing pages.",
      },
      {
        step: "03",
        title: "Security Headers & Off-Page Authority",
        desc:
          !hasHsts || !hasCsp
            ? "Add missing HTTP security headers (HSTS, X-Content-Type-Options, CSP) and build authoritative editorial backlinks."
            : "Pair your clean technical base with structured Schema.org data and DR 50+ editorial Digital PR placements.",
      },
    ];

    // Save to database
    let savedAuditId: string | undefined;
    try {
      const clientIp = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "unknown";
      const userAgent = req.headers.get("user-agent") || "unknown";
      const saved = await createOrUpdateAudit({
        type: "seo_audit",
        domain: finalParsedUrl.hostname,
        url: finalUrl,
        ...(submittedEmail ? { emailSubmitted: submittedEmail } : {}),
        clientIp,
        userAgent,
        scores: {
          seo: seoScore,
          speed: speedScore,
          security: securityScore,
          ranking: overallScore,
          rankingPosition,
          rankingTier,
        },
        metrics: {
          responseTimeMs,
          wordCount,
          isHttps,
          issuesCount: issues.length,
        },
      });
      savedAuditId = saved.id;
    } catch (dbErr) {
      console.error("Failed to save audit to database:", dbErr);
    }

    return NextResponse.json({
      auditId: savedAuditId,
      domain: finalParsedUrl.hostname,
      url: finalUrl,
      httpStatus: res.status,
      telemetrySource: psiMetrics ? "lighthouse+direct" : "direct-crawl",
      scores: {
        seo: seoScore,
        speed: speedScore,
        security: securityScore,
        ranking: overallScore,
        rankingPosition,
        rankingTier,
        rankingBadge,
        issuesCount: issues.length,
      },
      coreWebVitals: psiMetrics
        ? {
            verified: true,
            lcp: psiMetrics.lcp,
            lcpStatus: psiMetrics.lcpStatus,
            fid: psiMetrics.inpOrTbt,
            fidStatus: psiMetrics.inpStatus,
            cls: psiMetrics.cls,
            clsStatus: psiMetrics.clsStatus,
            fcp: psiMetrics.fcp,
            fcpStatus: psiMetrics.fcpStatus,
          }
        : null,
      measuredTelemetry: {
        ttfbMs: responseTimeMs,
        ttfbStatus: responseTimeMs <= 450 ? "Fast" : responseTimeMs <= 800 ? "Moderate" : "Slow",
        totalLoadMs,
        htmlSizeKb,
        payloadStatus: htmlSizeKb <= 150 ? "Lean" : htmlSizeKb <= 350 ? "Moderate" : "Heavy",
        compression: contentEncoding,
        renderBlockingScripts,
        stylesheetsCount,
        cacheControl: cacheControlHeader || "Not specified",
      },
      rankingDetails: {
        estimatedPosition: rankingPosition,
        tier: rankingTier,
        score: overallScore,
        badge: rankingBadge,
        summary: rankingSummary,
        strengths: rankingStrengths.slice(0, 5),
        opportunities: rankingOpportunities,
        serpSnippet: {
          title: title || `${finalParsedUrl.hostname} (No <title> tag found)`,
          url: finalUrl,
          description: metaDescription || "No <meta name=\"description\"> tag detected on this page.",
        },
      },
      actionPlan,
      metrics: {
        title: title || "Not set",
        titleLength: title ? title.length : 0,
        metaDescription: metaDescription || "Not set",
        metaDescLength: metaDescription ? metaDescription.length : 0,
        h1: h1Matches[0] || "None",
        h1Matches: h1Matches.slice(0, 5),
        h1Count: h1Matches.length,
        h2Matches: h2Matches.slice(0, 8),
        h2Count: h2Matches.length,
        h3Count,
        wordCount,
        internalLinksCount,
        externalLinksCount,
        responseTimeMs,
        totalLoadMs,
        htmlSizeKb,
        serverHeader,
        contentEncoding,
        renderBlockingScripts,
        stylesheetsCount,
        schemaFound: schemaTypes.length > 0,
        schemaTypes,
        invalidSchemaBlocks,
        imagesTotal: countableImages,
        imagesWithoutAlt,
        modernImagesCount,
        isHttps,
        hasHsts,
        hasXcto,
        hasXfo,
        hasCsp,
        hasReferrerPolicy,
        hasPermissionsPolicy,
        hasRobotsTxt,
        robotsBlocksAll,
        hasSitemap,
        verifiedSitemapUrl,
        hasCanonical,
        canonicalUrl,
        canonicalMismatch,
        hasViewport,
        hasFavicon,
        pageLang,
        robotsMeta,
        isNoindex,
        ogTitle,
        ogDescription,
        ogImage,
        ogSiteName,
        twitterCard,
      },
      issues,
      passes,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred while auditing the website.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { auditId, email } = body;
    if (!auditId || !email) {
      return NextResponse.json({ error: "auditId and email are required" }, { status: 400 });
    }
    const updated = await createOrUpdateAudit({
      id: auditId,
      type: "seo_audit",
      domain: "",
      url: "",
      emailSubmitted: email,
      scores: { seo: 0, speed: 0, security: 0, ranking: 0, rankingPosition: "", rankingTier: "" },
      metrics: {},
    });
    return NextResponse.json({ success: true, data: updated });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to update audit";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
