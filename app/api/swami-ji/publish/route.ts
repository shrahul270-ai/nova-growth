import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest, sanitizeInput } from "@/lib/security";

function isBlockedHostname(hostname: string): boolean {
  const h = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (
    h === "localhost" ||
    h === "127.0.0.1" ||
    h === "0.0.0.0" ||
    h === "::1" ||
    h.endsWith(".local") ||
    h.endsWith(".internal")
  ) {
    return true;
  }

  // Block private IPv4 and link-local / cloud metadata ranges
  const ipv4Match = h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const a = Number(ipv4Match[1]);
    const b = Number(ipv4Match[2]);
    if (a === 10 || a === 127 || a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
  }

  return false;
}

function validateExternalUrl(rawUrl: string): { ok: true; url: URL } | { ok: false; error: string } {
  try {
    const normalized = rawUrl.trim().match(/^https?:\/\//i)
      ? rawUrl.trim()
      : `https://${rawUrl.trim()}`;
    const parsed = new URL(normalized);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return { ok: false, error: "Only http:// and https:// URLs are allowed." };
    }
    if (isBlockedHostname(parsed.hostname)) {
      return { ok: false, error: "Target URL host is not allowed for external publishing." };
    }
    return { ok: true, url: parsed };
  } catch {
    return { ok: false, error: "Invalid target website URL." };
  }
}

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function plainTextToHtml(content: string): string {
  const trimmed = content.trim();
  if (!trimmed) return "";
  // If user already supplied HTML tags, preserve them
  if (/<(p|h[1-6]|div|ul|ol|li|blockquote|pre|article|section)\b/i.test(trimmed)) {
    return trimmed;
  }
  return trimmed
    .split(/\n{2,}/)
    .map((block) => {
      const b = block.trim();
      if (b.startsWith("### ")) return `<h3>${b.slice(4)}</h3>`;
      if (b.startsWith("## ")) return `<h2>${b.slice(3)}</h2>`;
      if (b.startsWith("# ")) return `<h1>${b.slice(2)}</h1>`;
      return `<p>${b.replace(/\n/g, "<br />")}</p>`;
    })
    .join("\n");
}

export async function POST(req: NextRequest) {
  try {
    const auth = verifyAdminRequest(req);
    if (!auth.authenticated) {
      return NextResponse.json(
        { success: false, error: "Unauthorized: Admin session required." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const siteType = String(body.siteType || "wordpress");
    const siteUrl = String(body.siteUrl || "").trim();
    const apiEndpoint = String(body.apiEndpoint || "").trim();
    const username = String(body.username || "").trim();
    const apiSecret = String(body.apiSecret || "").trim();
    const authHeaderName = String(body.authHeaderName || "Authorization").trim() || "Authorization";

    const title = sanitizeInput(String(body.title || "")).trim();
    const slug = toSlug(String(body.slug || title)) || `post-${Date.now()}`;
    const excerpt = sanitizeInput(String(body.excerpt || "")).trim();
    const contentRaw = String(body.content || "").trim();
    const status = body.status === "publish" ? "publish" : "draft";
    const category = sanitizeInput(String(body.category || "")).trim();
    const author = sanitizeInput(String(body.author || "Balaji Prime Media")).trim();
    const featuredImage = String(body.featuredImage || "").trim();
    const tags = Array.isArray(body.tags)
      ? body.tags.map((t: unknown) => sanitizeInput(String(t || "")).trim()).filter(Boolean)
      : [];

    if (!title || !contentRaw) {
      return NextResponse.json(
        { success: false, error: "Blog title and content are required." },
        { status: 400 }
      );
    }

    const contentHtml = plainTextToHtml(contentRaw);

    if (siteType === "wordpress") {
      if (!siteUrl) {
        return NextResponse.json(
          { success: false, error: "WordPress website URL is required." },
          { status: 400 }
        );
      }
      const checked = validateExternalUrl(siteUrl);
      if (!checked.ok) {
        return NextResponse.json({ success: false, error: checked.error }, { status: 400 });
      }
      if (!username || !apiSecret) {
        return NextResponse.json(
          {
            success: false,
            error: "WordPress username and Application Password are required to publish via REST API.",
          },
          { status: 400 }
        );
      }

      const baseOrigin = checked.url.origin;
      const wpEndpoint = apiEndpoint
        ? validateExternalUrl(apiEndpoint)
        : { ok: true as const, url: new URL(`${baseOrigin}/wp-json/wp/v2/posts`) };

      if (!wpEndpoint.ok) {
        return NextResponse.json({ success: false, error: wpEndpoint.error }, { status: 400 });
      }

      const basicAuth = Buffer.from(`${username}:${apiSecret}`).toString("base64");

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 20000);
      try {
        const res = await fetch(wpEndpoint.url.toString(), {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Basic ${basicAuth}`,
          },
          body: JSON.stringify({
            title,
            slug,
            content: contentHtml,
            excerpt,
            status,
          }),
          signal: controller.signal,
        });

        const text = await res.text();
        let data: Record<string, any> = {};
        try {
          data = JSON.parse(text);
        } catch {}

        if (!res.ok) {
          return NextResponse.json(
            {
              success: false,
              error:
                data?.message ||
                `WordPress site returned HTTP ${res.status}. Verify REST API access, username, and Application Password.`,
              statusCode: res.status,
            },
            { status: 502 }
          );
        }

        return NextResponse.json({
          success: true,
          externalPostId: data?.id ? String(data.id) : undefined,
          publishedUrl: data?.link || `${baseOrigin}/${slug}`,
          remoteStatus: data?.status || status,
          message: `Successfully sent to WordPress (${status}).`,
        });
      } finally {
        clearTimeout(timeout);
      }
    }

    if (siteType === "webhook") {
      if (!apiEndpoint) {
        return NextResponse.json(
          { success: false, error: "Custom API / Webhook endpoint URL is required." },
          { status: 400 }
        );
      }
      const checked = validateExternalUrl(apiEndpoint);
      if (!checked.ok) {
        return NextResponse.json({ success: false, error: checked.error }, { status: 400 });
      }

      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (apiSecret) {
        headers[authHeaderName] =
          authHeaderName.toLowerCase() === "authorization" && !/^bearer\s+/i.test(apiSecret)
            ? `Bearer ${apiSecret}`
            : apiSecret;
      }

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 20000);
      try {
        const res = await fetch(checked.url.toString(), {
          method: "POST",
          headers,
          body: JSON.stringify({
            title,
            slug,
            excerpt,
            contentHtml,
            contentMarkdown: contentRaw,
            status,
            category,
            tags,
            author,
            featuredImage: featuredImage || undefined,
            publishedAt: new Date().toISOString(),
            source: "https://balajiprimemedia.in",
          }),
          signal: controller.signal,
        });

        const text = await res.text();
        let data: Record<string, any> = {};
        try {
          data = JSON.parse(text);
        } catch {}

        if (!res.ok) {
          return NextResponse.json(
            {
              success: false,
              error:
                data?.error ||
                data?.message ||
                `Target webhook returned HTTP ${res.status}.`,
              statusCode: res.status,
            },
            { status: 502 }
          );
        }

        return NextResponse.json({
          success: true,
          externalPostId: data?.id ? String(data.id) : undefined,
          publishedUrl: data?.url || data?.link || data?.publishedUrl || siteUrl || checked.url.origin,
          remoteStatus: data?.status || status,
          message: "Blog payload delivered to webhook endpoint successfully.",
        });
      } finally {
        clearTimeout(timeout);
      }
    }

    return NextResponse.json(
      { success: false, error: `Unsupported siteType: ${siteType}` },
      { status: 400 }
    );
  } catch (err: any) {
    const isAbort = err?.name === "AbortError";
    console.error("[API /swami-ji/publish Error]:", err);
    return NextResponse.json(
      {
        success: false,
        error: isAbort
          ? "Request to the target website timed out (20s)."
          : err?.message || "Failed to publish blog post to external website.",
      },
      { status: 500 }
    );
  }
}
