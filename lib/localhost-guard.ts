import { NextRequest, NextResponse } from "next/server";

const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);
const LOOPBACK_IPS = new Set(["127.0.0.1", "::1", "::ffff:127.0.0.1", "localhost"]);

/** Extract lowercase hostname without port from a Host header or URL host value. */
export function extractHostname(hostHeader: string | null): string {
  if (!hostHeader) return "";
  const trimmed = hostHeader.trim().toLowerCase();
  if (trimmed.startsWith("[")) {
    const endIdx = trimmed.indexOf("]");
    return endIdx !== -1 ? trimmed.slice(0, endIdx + 1) : trimmed;
  }
  return trimmed.split(":")[0] || "";
}

export function isLoopbackHostname(hostname: string): boolean {
  return LOOPBACK_HOSTS.has(hostname.toLowerCase());
}

/**
 * Build localhost-only CORS + cache headers for a verified local request.
 */
export function buildLocalHeaders(req: NextRequest): HeadersInit {
  const headers: Record<string, string> = {
    "Cache-Control": "no-store",
    "X-Robots-Tag": "noindex, nofollow",
    "X-Local-Only": "true",
  };

  const origin = req.headers.get("origin");
  if (origin) {
    try {
      const parsed = new URL(origin);
      if (isLoopbackHostname(parsed.hostname)) {
        headers["Access-Control-Allow-Origin"] = origin;
        headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS";
        headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization, X-API-Key";
        headers["Vary"] = "Origin";
      }
    } catch {
      // Ignore malformed origin
    }
  }

  return headers;
}

/**
 * Enforce strict localhost-only execution.
 * Returns a 403 NextResponse when accessed from any non-loopback host, IP, origin, or Vercel deployment.
 */
export function enforceLocalhostOnly(req: NextRequest): NextResponse | null {
  if (process.env.VERCEL === "1" || process.env.VERCEL_ENV === "production" || process.env.VERCEL_ENV === "preview") {
    return NextResponse.json(
      {
        success: false,
        error: "Forbidden: This API is disabled in hosted deployments and runs only on localhost.",
      },
      { status: 403, headers: { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" } }
    );
  }

  const host = extractHostname(req.headers.get("host"));
  if (!isLoopbackHostname(host)) {
    return NextResponse.json(
      {
        success: false,
        error: `Forbidden: /api/local/* is restricted to localhost only (received host "${host || "unknown"}").`,
      },
      { status: 403, headers: { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" } }
    );
  }

  const forwardedHost = extractHostname(req.headers.get("x-forwarded-host"));
  if (forwardedHost && !isLoopbackHostname(forwardedHost)) {
    return NextResponse.json(
      {
        success: false,
        error: "Forbidden: Proxied non-localhost host is not allowed.",
      },
      { status: 403, headers: { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" } }
    );
  }

  const forwardedFor = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const realIp = req.headers.get("x-real-ip")?.trim();
  const remoteIp = forwardedFor || realIp;
  if (remoteIp && !LOOPBACK_IPS.has(remoteIp.toLowerCase())) {
    return NextResponse.json(
      {
        success: false,
        error: "Forbidden: Remote IP requests are blocked on localhost-only APIs.",
      },
      { status: 403, headers: { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" } }
    );
  }

  const origin = req.headers.get("origin");
  if (origin) {
    try {
      const originHost = new URL(origin).hostname;
      if (!isLoopbackHostname(originHost)) {
        return NextResponse.json(
          {
            success: false,
            error: "Forbidden: Cross-origin requests are only permitted from localhost origins.",
          },
          { status: 403, headers: { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" } }
        );
      }
    } catch {
      return NextResponse.json(
        { success: false, error: "Forbidden: Invalid Origin header." },
        { status: 403 }
      );
    }
  }

  return null;
}

/** Standard OPTIONS handler for localhost CORS preflight requests. */
export function handleLocalOptions(req: NextRequest): NextResponse {
  const blocked = enforceLocalhostOnly(req);
  if (blocked) return blocked;
  return new NextResponse(null, { status: 204, headers: buildLocalHeaders(req) });
}
