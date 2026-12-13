import { NextRequest, NextResponse } from "next/server";
import { buildLocalHeaders, enforceLocalhostOnly, handleLocalOptions } from "@/lib/localhost-guard";

export async function OPTIONS(req: NextRequest) {
  return handleLocalOptions(req);
}

export async function GET(req: NextRequest) {
  const blocked = enforceLocalhostOnly(req);
  if (blocked) return blocked;

  const baseUrl = `${req.nextUrl.protocol}//${req.headers.get("host") || "localhost:3000"}`;

  return NextResponse.json(
    {
      success: true,
      name: "Balaji Prime Media Localhost API",
      environment: "localhost-only",
      endpoints: [
        {
          method: "GET",
          path: "/api/local",
          description: "Health check and localhost API index.",
        },
        {
          method: "GET",
          path: "/api/local/publishers",
          description:
            "Filter and fetch verified Guest Posting & Digital PR publisher inventory.",
          queryParams: [
            "search",
            "niche",
            "country",
            "linkType",
            "minDr",
            "maxDr",
            "minDa",
            "maxDa",
            "minPrice",
            "maxPrice",
            "topSelling",
            "newlyAdded",
            "limit",
            "offset",
          ],
          example: `${baseUrl}/api/local/publishers?minDr=70&limit=10`,
        },
        {
          method: "POST",
          path: "/api/local/orders",
          description: "Submit a Guest Posting / Editorial PR placement inquiry.",
          requiredBodyFields: ["name", "email"],
          optionalBodyFields: ["phone", "domain", "website", "niche", "budget", "message"],
        },
        {
          method: "GET",
          path: "/api/local/orders?orderId=<id>",
          description: "Check order status by orderId (omit orderId for payload schema).",
        },
      ],
    },
    { status: 200, headers: buildLocalHeaders(req) }
  );
}
