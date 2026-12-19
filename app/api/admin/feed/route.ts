import { NextRequest, NextResponse } from "next/server";
import { readDatabase } from "@/lib/db";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import {
  fetchLeadsFromNeon,
  fetchPaymentsFromNeon,
  fetchInteractionsFromNeon,
  fetchAuditsFromNeon,
  fetchBlogPostsFromNeon,
  fetchCaseStudiesFromNeon,
  fetchSecurityAlertsFromNeon,
  isNeonConfigured,
} from "@/lib/neon";
import { verifyAdminRequest } from "@/lib/security";

// Helper with strict timeout so slow external DBs never hang the admin panel
function withTimeout<T>(promise: Promise<T>, timeoutMs: number, fallback: T): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((resolve) => setTimeout(() => resolve(fallback), timeoutMs)),
  ]);
}

function mergeById<T extends { id: string; isDeleted?: boolean }>(target: T[], incoming: T[]) {
  const existing = new Set(target.map((item) => item.id));
  for (const item of incoming) {
    if (item && item.id && !item.isDeleted && !existing.has(item.id)) {
      target.push(item);
      existing.add(item.id);
    }
  }
}

function formatDateTime(value?: string) {
  const created = new Date(value || Date.now());
  const safe = Number.isNaN(created.getTime()) ? new Date() : created;
  return {
    iso: safe.toISOString(),
    date: safe.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
    time: safe.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }) + " IST",
  };
}

function classifyInquiryChannel(type?: string, action?: string, notes?: string, title?: string): {
  channel: "form" | "whatsapp" | "email" | "guest_post" | "audit" | "voice_chat" | "account";
  label: string;
} {
  const t = (type || "").toLowerCase();
  const a = (action || "").toLowerCase();
  const n = (notes || "").toLowerCase();
  const ti = (title || "").toLowerCase();

  if (t.includes("whatsapp") || a === "whatsapp" || n.includes("whatsapp") || ti.includes("whatsapp")) {
    return { channel: "whatsapp", label: "WhatsApp" };
  }
  if (t.includes("guest_post")) {
    return { channel: "guest_post", label: "Guest Post" };
  }
  if (t === "email_click" || a === "email" || ti.includes("email")) {
    return { channel: "email", label: "Direct Email" };
  }
  if (t === "seo_audit") {
    return { channel: "audit", label: "SEO Audit" };
  }
  if (t === "buyer_account_registration" || t === "buyer_login" || a === "login") {
    return { channel: "account", label: "Client Portal" };
  }
  if (ti.includes("voice") || ti.includes("chat") || t.includes("ai")) {
    return { channel: "voice_chat", label: "AI / Voice" };
  }
  return { channel: "form", label: "Website Form" };
}

function normalizeLeadStatus(raw?: string): "new" | "contacted" | "converted" | "closed" {
  const val = (raw || "new").toLowerCase();
  if (val === "contacted" || val === "in_progress") return "contacted";
  if (val === "converted" || val === "completed" || val === "paid") return "converted";
  if (val === "closed" || val === "archived") return "closed";
  return "new";
}

export async function GET(req: NextRequest) {
  try {
    const auth = verifyAdminRequest(req);
    if (!auth.authenticated) {
      return NextResponse.json(
        { success: false, error: "Unauthorized: Admin session required" },
        { status: 401 }
      );
    }

    // Touch req.url so route stays dynamic in Next.js 16
    void new URL(req.url);

    const db = readDatabase();
    const leads = [...(db.leads || []).filter((l) => !l.isDeleted)];
    const payments = [...(db.payments || []).filter((p) => !p.isDeleted)];
    const interactions = [...(db.interactions || []).filter((i) => !i.isDeleted)];
    const audits = [...(db.audits || []).filter((a) => !a.isDeleted)];

    let liveBlogs: unknown[] = [];
    let liveProjects: unknown[] = [];
    let securityAlerts: { id: string; timestamp: string; action: string; summary: string; metadata: Record<string, unknown> }[] = [];

    // 1. Fetch from Neon Postgres Cloud Database
    if (isNeonConfigured) {
      try {
        const [nLeads, nPayments, nInteractions, nAudits, nBlogs, nProjects, nSecurity] = await Promise.all([
          withTimeout(fetchLeadsFromNeon(), 2000, []),
          withTimeout(fetchPaymentsFromNeon(), 2000, []),
          withTimeout(fetchInteractionsFromNeon(), 2000, []),
          withTimeout(fetchAuditsFromNeon(), 2000, []),
          withTimeout(fetchBlogPostsFromNeon(), 2000, []),
          withTimeout(fetchCaseStudiesFromNeon(), 2000, []),
          withTimeout(fetchSecurityAlertsFromNeon(), 2000, []),
        ]);

        mergeById(leads, nLeads);
        mergeById(payments, nPayments);
        mergeById(interactions, nInteractions);
        mergeById(audits, nAudits);
        if (Array.isArray(nBlogs)) liveBlogs = nBlogs;
        if (Array.isArray(nProjects)) liveProjects = nProjects;
        if (Array.isArray(nSecurity)) securityAlerts = nSecurity;
      } catch (neonErr) {
        console.warn("[Admin Feed] Neon fetch error:", neonErr);
      }
    }

    // 2. Fetch from Supabase (if configured)
    if (isSupabaseConfigured && supabase) {
      try {
        const [sbLeads, sbPayments, sbInteractions, sbAudits] = await Promise.all([
          withTimeout(
            Promise.resolve(
              supabase.from("leads").select("*").order("createdAt", { ascending: false }).limit(1000)
            ) as Promise<{ data: typeof leads | null }>,
            3000,
            { data: null }
          ),
          withTimeout(
            Promise.resolve(
              supabase.from("payments").select("*").order("createdAt", { ascending: false }).limit(1000)
            ) as Promise<{ data: typeof payments | null }>,
            3000,
            { data: null }
          ),
          withTimeout(
            Promise.resolve(
              supabase.from("interactions").select("*").order("createdAt", { ascending: false }).limit(1000)
            ) as Promise<{ data: typeof interactions | null }>,
            3000,
            { data: null }
          ),
          withTimeout(
            Promise.resolve(
              supabase.from("audits").select("*").order("createdAt", { ascending: false }).limit(500)
            ) as Promise<{ data: typeof audits | null }>,
            3000,
            { data: null }
          ),
        ]);

        if (Array.isArray(sbLeads?.data)) mergeById(leads, sbLeads.data);
        if (Array.isArray(sbPayments?.data)) mergeById(payments, sbPayments.data);
        if (Array.isArray(sbInteractions?.data)) mergeById(interactions, sbInteractions.data);
        if (Array.isArray(sbAudits?.data)) mergeById(audits, sbAudits.data);
      } catch (sbErr) {
        console.warn("[Admin Feed] Supabase fetch error:", sbErr);
      }
    }

    // Sort newest first across all collections
    leads.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
    payments.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
    interactions.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
    audits.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());

    // Map Leads cleanly (preserving actual DB status + geo info)
    const users = leads.map((l, idx) => {
      const dt = formatDateTime(l.createdAt);
      let country = l.country || "India";
      const countryCode = l.countryCode || "IN";
      const flag = l.countryFlag || (countryCode === "IN" ? "🇮🇳" : "🌐");

      if (l.notes && l.notes.includes("Country: ")) {
        const match = l.notes.match(/Country:\s*([^|\]]+)/);
        if (match) country = match[1].trim();
      }

      return {
        id: l.id || `BPM-LEAD-${idx + 1}`,
        date: dt.date,
        time: dt.time,
        createdAt: dt.iso,
        country,
        countryCode,
        flag,
        city: l.city || "",
        locationSummary: l.locationSummary || "",
        name: l.name || "Direct Client",
        email: l.email || "",
        number: l.phone || "",
        isNew: normalizeLeadStatus(l.status) === "new",
        status: normalizeLeadStatus(l.status),
        ip: l.clientIp || "",
        domain: l.website ? l.website.replace(/^https?:\/\//, "") : "",
        serviceInterest: l.service || "Growth Strategy Inquiry",
        budget: l.budget || "Custom Quote",
        message: l.message || `Inquiry received from ${l.sourceUrl || "website"}.`,
        notes: l.notes || "",
        sourceUrl: l.sourceUrl || "/",
        authType: l.type || "contact_form",
      };
    });

    // Unified All-Website Inquiries (merges leads + interactions + email audits)
    interface FeedInquiry {
      id: string;
      rawCollection: "leads" | "interactions";
      channel: "form" | "whatsapp" | "email" | "guest_post" | "audit" | "voice_chat" | "account";
      channelLabel: string;
      name: string;
      email: string;
      phone: string;
      country: string;
      countryCode: string;
      countryFlag: string;
      city: string;
      website: string;
      service: string;
      budget: string;
      message: string;
      notes: string;
      sourceUrl: string;
      clientIp: string;
      status: "new" | "contacted" | "converted" | "closed";
      createdAt: string;
      date: string;
      time: string;
    }
    const inquiries: FeedInquiry[] = [];

    for (const l of leads) {
      const dt = formatDateTime(l.createdAt);
      const ch = classifyInquiryChannel(l.type, undefined, l.notes, l.service);
      inquiries.push({
        id: l.id,
        rawCollection: "leads" as const,
        channel: ch.channel,
        channelLabel: ch.label,
        name: l.name || "Website Client",
        email: l.email || "",
        phone: l.phone || "",
        country: l.country || "India",
        countryCode: l.countryCode || "IN",
        countryFlag: l.countryFlag || "🌐",
        city: l.city || "",
        website: l.website || "",
        service: l.service || "Growth Strategy",
        budget: l.budget || "Custom Quote",
        message: l.message || `Submitted via ${l.sourceUrl || "/"}`,
        notes: l.notes || "",
        sourceUrl: l.sourceUrl || "/",
        clientIp: l.clientIp || "",
        status: normalizeLeadStatus(l.status),
        createdAt: dt.iso,
        date: dt.date,
        time: dt.time,
      });
    }

    for (const it of interactions) {
      const dt = formatDateTime(it.createdAt);
      const ch = classifyInquiryChannel(it.type, it.action, it.notes, it.title);
      inquiries.push({
        id: it.id,
        rawCollection: "interactions" as const,
        channel: ch.channel,
        channelLabel: ch.label,
        name: it.name || (ch.channel === "whatsapp" ? "WhatsApp Visitor" : "Website Visitor"),
        email: it.email || "",
        phone: it.phone || it.clientIdentifier || "",
        country: it.country || "India",
        countryCode: it.countryCode || "IN",
        countryFlag: it.countryFlag || "🌐",
        city: it.city || "",
        website: "",
        service: it.title || it.action || "Direct Interaction",
        budget: "Direct Inquiry",
        message: it.details || it.title || `Action on ${it.sourcePage || "/"}`,
        notes: it.notes || "",
        sourceUrl: it.sourcePage || "/",
        clientIp: it.clientIp || "",
        status: normalizeLeadStatus(it.status),
        createdAt: dt.iso,
        date: dt.date,
        time: dt.time,
      });
    }

    inquiries.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    // Dedicated WhatsApp Hub records
    const whatsapp: {
      id: string;
      rawCollection: "leads" | "interactions";
      date: string;
      time: string;
      createdAt: string;
      clientName: string;
      phoneNumber: string;
      country: string;
      flag: string;
      service: string;
      sourceUrl: string;
      message: string;
      status: "Active" | "Converted" | "Follow-up";
    }[] = [];
    const seenWa = new Set<string>();

    for (const item of inquiries) {
      if (item.channel === "whatsapp" && !seenWa.has(item.id)) {
        seenWa.add(item.id);
        whatsapp.push({
          id: item.id,
          rawCollection: item.rawCollection,
          date: item.date,
          time: item.time,
          createdAt: item.createdAt,
          clientName: item.name,
          phoneNumber: item.phone || "+91 76908 68932",
          country: item.country,
          flag: item.countryFlag || "🇮🇳",
          service: item.service,
          sourceUrl: item.sourceUrl,
          message: item.message,
          status:
            item.status === "converted"
              ? ("Converted" as const)
              : item.status === "contacted"
              ? ("Follow-up" as const)
              : ("Active" as const),
        });
      }
    }

    // Formatted Payments
    const formattedPayments = payments.map((p, idx) => {
      const dt = formatDateTime(p.createdAt);
      const currency = p.currency === "INR" ? "INR" : "USD";
      const symbol = currency === "INR" ? "₹" : "$";
      const numericAmt = Number(String(p.amount ?? 0).replace(/[^0-9.]/g, "")) || 0;
      const totalAmount = `${symbol}${numericAmt.toLocaleString()}`;
      const isPaid = String(p.paymentStatus || p.status).toLowerCase() === "paid";

      return {
        id: p.id || p.transactionId || `BPM-TXN-${idx + 1}`,
        date: dt.date,
        time: dt.time,
        createdAt: dt.iso,
        clientName: p.clientName || "BPM Client",
        clientEmail: p.clientEmail || "client@brand.com",
        domain: p.companyName || "clientbrand.com",
        service: p.planName || "Agency Service",
        amount: totalAmount,
        numericAmount: numericAmt,
        paidAmount: isPaid ? totalAmount : `${symbol}0`,
        pendingAmount: isPaid ? `${symbol}0` : totalAmount,
        currency: currency as "INR" | "USD",
        rail: (p.paymentMethod || "UPI") as "UPI" | "Stripe" | "Bank Wire" | "PayPal" | "Wise",
        status: isPaid ? ("Paid" as const) : ("Pending" as const),
        txnRef: p.transactionId || `TXN-${p.id}`,
      };
    });

    // Formatted SEO Audits
    const formattedAudits = audits.map((a) => {
      const dt = formatDateTime(a.createdAt);
      const seo = Math.round(a.scores?.seo ?? 0);
      const speed = Math.round(a.scores?.speed ?? 0);
      const security = Math.round(a.scores?.security ?? 0);
      const overall = Math.round((seo + speed + security) / 3);
      return {
        id: a.id,
        domain: a.domain || "website.com",
        url: a.url,
        emailSubmitted: a.emailSubmitted || "",
        overallScore: overall,
        performanceScore: speed,
        seoScore: seo,
        mobileScore: security,
        status: overall >= 75 ? ("Healthy" as const) : overall >= 50 ? ("Attention" as const) : ("Critical" as const),
        date: `${dt.date} • ${dt.time}`,
        createdAt: dt.iso,
        responseTimeMs: a.metrics?.responseTimeMs,
        issuesCount: a.metrics?.issuesCount,
      };
    });

    return NextResponse.json(
      {
        success: true,
        users,
        inquiries,
        whatsapp,
        payments: formattedPayments,
        audits: formattedAudits,
        securityAlerts,
        stats: {
          totalLeads: users.length,
          newLeads: users.filter((u) => u.status === "new").length,
          totalInquiries: inquiries.length,
          newInquiries: inquiries.filter((i) => i.status === "new").length,
          totalWhatsApp: whatsapp.length,
          totalPayments: formattedPayments.length,
          totalAudits: formattedAudits.length,
          totalInteractions: interactions.length,
          liveBlogsCount: liveBlogs.length,
          liveProjectsCount: liveProjects.length,
        },
      },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to load admin feed";
    console.error("Admin feed error:", err);
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
