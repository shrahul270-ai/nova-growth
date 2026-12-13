import { NextRequest, NextResponse } from "next/server";
import { INITIAL_PUBLISHERS } from "@/app/data/publishersData";
import { buildLocalHeaders, enforceLocalhostOnly, handleLocalOptions } from "@/lib/localhost-guard";

function parseOptionalNumber(raw: string | null): number | null {
  if (!raw || !raw.trim()) return null;
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
}

export async function OPTIONS(req: NextRequest) {
  return handleLocalOptions(req);
}

export async function GET(req: NextRequest) {
  const blocked = enforceLocalhostOnly(req);
  if (blocked) return blocked;

  try {
    const { searchParams } = new URL(req.url);
    const search = (searchParams.get("search") || "").trim().toLowerCase();
    const niche = (searchParams.get("niche") || searchParams.get("category") || "").trim().toLowerCase();
    const country = (searchParams.get("country") || "").trim().toLowerCase();
    const linkType = (searchParams.get("linkType") || "").trim().toLowerCase();
    const minDr = parseOptionalNumber(searchParams.get("minDr"));
    const maxDr = parseOptionalNumber(searchParams.get("maxDr"));
    const minDa = parseOptionalNumber(searchParams.get("minDa"));
    const maxDa = parseOptionalNumber(searchParams.get("maxDa"));
    const minPrice = parseOptionalNumber(searchParams.get("minPrice"));
    const maxPrice = parseOptionalNumber(searchParams.get("maxPrice"));
    const topSelling = searchParams.get("topSelling") === "true";
    const newlyAdded = searchParams.get("newlyAdded") === "true";

    const rawLimit = parseOptionalNumber(searchParams.get("limit"));
    const rawOffset = parseOptionalNumber(searchParams.get("offset"));
    const limit = Math.min(Math.max(Math.trunc(rawLimit ?? 50), 1), 500);
    const offset = Math.max(Math.trunc(rawOffset ?? 0), 0);

    const filtered = INITIAL_PUBLISHERS.filter((site) => {
      if (search) {
        const haystack = `${site.domain} ${site.niche} ${site.country} ${site.language}`.toLowerCase();
        if (!haystack.includes(search)) return false;
      }
      if (niche && !site.niche.toLowerCase().includes(niche)) return false;
      if (country && !site.country.toLowerCase().includes(country)) return false;
      if (linkType && site.linkType.toLowerCase() !== linkType) return false;
      if (minDr !== null && site.dr < minDr) return false;
      if (maxDr !== null && site.dr > maxDr) return false;
      if (minDa !== null && site.da < minDa) return false;
      if (maxDa !== null && site.da > maxDa) return false;
      if (minPrice !== null && site.price < minPrice) return false;
      if (maxPrice !== null && site.price > maxPrice) return false;
      if (topSelling && !site.isTopSelling) return false;
      if (newlyAdded && !site.isNewlyAdded) return false;
      return true;
    });

    const slice = filtered.slice(offset, offset + limit).map((site) => ({
      id: site.id,
      domain: site.domain,
      niche: site.niche,
      language: site.language,
      country: site.country,
      dr: site.dr,
      da: site.da,
      traffic: site.ahrefsTraffic,
      linkType: site.linkType,
      priceUsd: site.price,
      tatDays: site.tatDays ?? 3,
      indexable: site.indexable,
      sponsoredTag: site.sponsoredTag,
      isTopSelling: Boolean(site.isTopSelling),
      isNewlyAdded: Boolean(site.isNewlyAdded),
      sampleUrl: site.sampleUrl || null,
    }));

    return NextResponse.json(
      {
        success: true,
        total: filtered.length,
        count: slice.length,
        limit,
        offset,
        data: slice,
      },
      { status: 200, headers: buildLocalHeaders(req) }
    );
  } catch (err) {
    const digest = (err as { digest?: string })?.digest;
    if (digest === "NEXT_PRERENDER_INTERRUPTED") throw err;

    return NextResponse.json(
      { success: false, error: "Failed to query local publishers." },
      { status: 500, headers: buildLocalHeaders(req) }
    );
  }
}
