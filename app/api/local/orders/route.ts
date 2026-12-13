import { NextRequest, NextResponse } from "next/server";
import { createLead, LeadRecord, queryRecords } from "@/lib/db";
import { sanitizeInput } from "@/lib/security";
import { buildLocalHeaders, enforceLocalhostOnly, handleLocalOptions } from "@/lib/localhost-guard";

export async function OPTIONS(req: NextRequest) {
  return handleLocalOptions(req);
}

export async function GET(req: NextRequest) {
  const blocked = enforceLocalhostOnly(req);
  if (blocked) return blocked;

  try {
    const { searchParams } = new URL(req.url);
    const orderId = (searchParams.get("orderId") || "").trim();

    if (!orderId) {
      return NextResponse.json(
        {
          success: true,
          usage: {
            createOrder: {
              method: "POST",
              endpoint: "/api/local/orders",
              bodyExample: {
                name: "Rahul Sharma",
                email: "client@example.com",
                phone: "+91 9876543210",
                domain: "techbeacon-daily.com",
                website: "https://clientbrand.com",
                budget: "$320",
                message: "Need 1 editorial article placement",
              },
            },
            checkStatus: "GET /api/local/orders?orderId=<id>",
          },
        },
        { status: 200, headers: buildLocalHeaders(req) }
      );
    }

    const result = queryRecords({
      collection: "leads",
      type: "custom_work",
      search: orderId,
      limit: 20,
    });

    const match = (result.records || []).find((r) => r.id === orderId) as LeadRecord | undefined;
    if (!match || match.sourceUrl !== "/api/local/orders") {
      return NextResponse.json(
        { success: false, error: `Order "${orderId}" not found.` },
        { status: 404, headers: buildLocalHeaders(req) }
      );
    }

    return NextResponse.json(
      {
        success: true,
        order: {
          orderId: match.id,
          status: match.status || "new",
          createdAt: match.createdAt,
          updatedAt: match.updatedAt,
        },
      },
      { status: 200, headers: buildLocalHeaders(req) }
    );
  } catch (err) {
    const digest = (err as { digest?: string })?.digest;
    if (digest === "NEXT_PRERENDER_INTERRUPTED") throw err;

    return NextResponse.json(
      { success: false, error: "Failed to query local order status." },
      { status: 500, headers: buildLocalHeaders(req) }
    );
  }
}

export async function POST(req: NextRequest) {
  const blocked = enforceLocalhostOnly(req);
  if (blocked) return blocked;

  try {
    const body = await req.json();
    const name = sanitizeInput(String(body?.name || "")).trim();
    const email = sanitizeInput(String(body?.email || "")).trim();

    if (!name || !email || !email.includes("@")) {
      return NextResponse.json(
        {
          success: false,
          error: "Valid 'name' and 'email' fields are required.",
        },
        { status: 400, headers: buildLocalHeaders(req) }
      );
    }

    const domain = sanitizeInput(String(body?.domain || "")).trim();
    const website = sanitizeInput(String(body?.website || "")).trim();
    const phone = sanitizeInput(String(body?.phone || "")).trim();
    const budget = sanitizeInput(String(body?.budget || "")).trim();
    const niche = sanitizeInput(String(body?.niche || "")).trim();
    const messageText = sanitizeInput(String(body?.message || "")).trim();

    const record = await createLead({
      type: "custom_work",
      name,
      email,
      phone,
      website,
      service: domain ? `Guest Posting Order (${domain})` : "Local API Guest Posting Inquiry",
      budget,
      message: [
        domain ? `Target Publisher: ${domain}` : "",
        niche ? `Niche: ${niche}` : "",
        messageText,
      ]
        .filter(Boolean)
        .join(" | "),
      sourceUrl: "/api/local/orders",
      clientIp: "127.0.0.1",
      userAgent: req.headers.get("user-agent") || "localhost-api-client",
      notes: "Submitted via localhost-only API",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Order received on localhost.",
        order: {
          orderId: record.id,
          status: record.status || "new",
          domain: domain || null,
          createdAt: record.createdAt,
        },
      },
      { status: 201, headers: buildLocalHeaders(req) }
    );
  } catch (err) {
    const digest = (err as { digest?: string })?.digest;
    if (digest === "NEXT_PRERENDER_INTERRUPTED") throw err;

    return NextResponse.json(
      { success: false, error: "Invalid JSON payload or failed to save order." },
      { status: 400, headers: buildLocalHeaders(req) }
    );
  }
}
