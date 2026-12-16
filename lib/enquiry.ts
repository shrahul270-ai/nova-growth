"use client";

import { getClientLiveLocation } from "./geo";
import { trackAnalyticsEvent } from "./analytics";

export const ADMIN_WHATSAPP_NUMBER = "917690868932";

export interface EnquiryPayload {
  type?: string;
  service: string;
  name?: string;
  email?: string;
  phone?: string;
  website?: string;
  budget?: string;
  message?: string;
  notes?: string;
  sourcePage?: string;
  extraDetails?: string;
  action?: "whatsapp" | "email" | "inquiry" | "prefer_sites";
}

function getCachedGeo() {
  if (typeof window === "undefined") return undefined;
  try {
    const cached = sessionStorage.getItem("nova_live_geo");
    return cached ? JSON.parse(cached) : undefined;
  } catch {
    return undefined;
  }
}

function resolvePage(sourcePage?: string): string {
  if (sourcePage) return sourcePage;
  if (typeof window !== "undefined") return window.location.pathname || "/";
  return "/";
}

/**
 * Builds a clean, prefilled WhatsApp URL starting with "Hello Balaji Prime Media,"
 * followed by the exact service/work requested and any visitor details.
 */
export function buildWhatsAppEnquiryUrl(opts: {
  service: string;
  name?: string;
  email?: string;
  phone?: string;
  website?: string;
  budget?: string;
  message?: string;
  extraDetails?: string;
  sourcePage?: string;
}): string {
  const page = resolvePage(opts.sourcePage);
  const lines: string[] = [
    `Hello Balaji Prime Media, I am interested in *${opts.service}*.`,
  ];

  if (opts.name && opts.name.trim()) lines.push(`Name: ${opts.name.trim()}`);
  if (opts.phone && opts.phone.trim() && opts.phone !== "Not specified") {
    lines.push(`Phone / WhatsApp: ${opts.phone.trim()}`);
  }
  if (opts.email && opts.email.trim()) lines.push(`Email: ${opts.email.trim()}`);
  if (opts.website && opts.website.trim() && opts.website !== "Not specified") {
    lines.push(`Website: ${opts.website.trim()}`);
  }
  if (opts.budget && opts.budget.trim()) lines.push(`Budget: ${opts.budget.trim()}`);
  if (opts.extraDetails && opts.extraDetails.trim()) {
    lines.push(`Details: ${opts.extraDetails.trim()}`);
  }
  if (opts.message && opts.message.trim()) {
    lines.push(`Requirements: ${opts.message.trim()}`);
  }
  lines.push(`Page: ${page}`);

  return `https://wa.me/${ADMIN_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

/**
 * Records a direct button/link click enquiry to /api/db/leads and /api/db/interactions
 * using keepalive requests so navigation to WhatsApp is never blocked.
 */
export function trackWhatsAppServiceClick(opts: EnquiryPayload): string {
  const page = resolvePage(opts.sourcePage);
  const waUrl = buildWhatsAppEnquiryUrl({ ...opts, sourcePage: page });
  const clientGeo = getCachedGeo();
  const cleanName = opts.name?.trim() || "Website Visitor (WhatsApp Click)";
  const cleanPhone = opts.phone?.trim() || "Via WhatsApp Direct";
  const cleanEmail = opts.email?.trim() || "";
  const cleanMessage =
    opts.message?.trim() ||
    `Visitor clicked WhatsApp enquiry for "${opts.service}" from ${page}.`;

  try {
    trackAnalyticsEvent("whatsapp_click", "conversion", opts.service);

    const leadPayload = JSON.stringify({
      type: opts.type || "whatsapp_click",
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      website: opts.website?.trim() || "",
      service: opts.service,
      budget: opts.budget?.trim() || "Custom",
      message: cleanMessage,
      notes:
        opts.notes?.trim() ||
        `Service Clicked: ${opts.service} | Page: ${page}${opts.extraDetails ? ` | ${opts.extraDetails}` : ""}`,
      sourceUrl: page,
      clientGeo,
    });

    const interactionPayload = JSON.stringify({
      type: opts.type || "whatsapp_click",
      action: "whatsapp",
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      title: `WhatsApp Enquiry: ${opts.service}`,
      details: `${cleanMessage}${opts.extraDetails ? ` | ${opts.extraDetails}` : ""}`,
      clientIdentifier: cleanPhone || cleanEmail,
      sourcePage: page,
      targetUrl: waUrl,
      clientGeo,
    });

    fetch("/api/db/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: leadPayload,
      keepalive: true,
    }).catch(() => {});

    fetch("/api/db/interactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: interactionPayload,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Non-blocking
  }

  return waUrl;
}

/**
 * Persists a full form/modal enquiry to both /api/db/leads and /api/db/interactions
 * (so it appears in Database & Admin Panel) and opens WhatsApp with prefilled details.
 */
export async function saveEnquiryAndOpenWhatsApp(
  opts: EnquiryPayload,
  options: { openWhatsApp?: boolean } = { openWhatsApp: true }
): Promise<{ ok: boolean; waUrl: string }> {
  const page = resolvePage(opts.sourcePage);
  const waUrl = buildWhatsAppEnquiryUrl({ ...opts, sourcePage: page });
  let ok = false;

  try {
    trackAnalyticsEvent("whatsapp_click", "conversion", opts.service);

    // Get live geo with a strict 1.2s cap so popup blockers don't block window.open
    const clientGeo = await Promise.race([
      getClientLiveLocation(),
      new Promise<undefined>((resolve) => setTimeout(() => resolve(getCachedGeo()), 1200)),
    ]);

    const cleanName = opts.name?.trim() || "Website Visitor";
    const cleanPhone = opts.phone?.trim() || "Not specified";
    const cleanEmail = opts.email?.trim() || "";
    const cleanMessage =
      opts.message?.trim() ||
      `Client enquired for ${opts.service} from ${page}.`;

    const [leadRes] = await Promise.all([
      fetch("/api/db/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: opts.type || "contact_form",
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          website: opts.website?.trim() || "",
          service: opts.service,
          budget: opts.budget?.trim() || "Custom",
          message: cleanMessage,
          notes:
            opts.notes?.trim() ||
            `Service: ${opts.service} | Page: ${page}${opts.extraDetails ? ` | ${opts.extraDetails}` : ""}`,
          sourceUrl: page,
          clientGeo,
        }),
      }),
      fetch("/api/db/interactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: opts.type || "whatsapp_click",
          action: "whatsapp",
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          title: `Enquiry (${opts.service}): ${cleanName}`,
          details: `${cleanMessage} | Phone: ${cleanPhone}${cleanEmail ? ` | Email: ${cleanEmail}` : ""}`,
          clientIdentifier: cleanPhone !== "Not specified" ? cleanPhone : cleanEmail,
          sourcePage: page,
          targetUrl: waUrl,
          clientGeo,
        }),
      }).catch(() => null),
    ]);

    ok = Boolean(leadRes && leadRes.ok);
  } catch (err) {
    console.warn("saveEnquiryAndOpenWhatsApp error:", err);
  }

  if (options.openWhatsApp !== false && typeof window !== "undefined") {
    window.open(waUrl, "_blank", "noopener,noreferrer");
  }

  return { ok, waUrl };
}
