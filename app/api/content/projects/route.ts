import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest, sanitizeInput } from "@/lib/security";
import {
  upsertCaseStudyInNeon,
  fetchCaseStudiesFromNeon,
  deleteCaseStudyInNeon,
} from "@/lib/neon";
import type { CaseStudyData } from "@/app/projects/projectsData";

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

const GRADIENT_BY_GROUP: Record<string, string> = {
  ecommerce: "from-violet-600/25 via-indigo-600/15 to-transparent",
  mobile: "from-cyan-600/25 via-blue-600/15 to-transparent",
  seo: "from-emerald-600/25 via-teal-600/15 to-transparent",
  saas: "from-amber-600/25 via-orange-600/15 to-transparent",
};

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const slug = searchParams.get("slug");

    if (slug) {
      const items = await fetchCaseStudiesFromNeon(toSlug(slug) || slug);
      return NextResponse.json(
        { success: true, project: items[0] || null },
        { headers: { "Cache-Control": "no-store, max-age=0" } }
      );
    }

    const projects = await fetchCaseStudiesFromNeon();
    return NextResponse.json(
      { success: true, projects },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (error: any) {
    console.error("[API /content/projects GET Error]:", error);
    return NextResponse.json(
      { success: false, projects: [], error: error?.message || "Failed to load projects" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const auth = verifyAdminRequest(req);
    if (!auth.authenticated) {
      return NextResponse.json(
        { success: false, error: auth.error || "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const title = sanitizeInput(String(body.title || "")).trim();
    const overview = sanitizeInput(String(body.overview || "")).trim();

    if (!title || !overview) {
      return NextResponse.json(
        { success: false, error: "Project title and overview are required." },
        { status: 400 }
      );
    }

    const rawSlug = body.id ? String(body.id) : title;
    const id = toSlug(rawSlug) || `project-${Date.now()}`;

    const allowedGroups = ["ecommerce", "mobile", "seo", "saas"] as const;
    const categoryGroup = allowedGroups.includes(body.categoryGroup)
      ? body.categoryGroup
      : "ecommerce";

    const challengePoints = Array.isArray(body.challengePoints)
      ? body.challengePoints.map((x: any) => sanitizeInput(String(x || "")).trim()).filter(Boolean)
      : [];

    const solutionPoints = Array.isArray(body.solutionPoints)
      ? body.solutionPoints.map((x: any) => sanitizeInput(String(x || "")).trim()).filter(Boolean)
      : [];

    const deliverables = Array.isArray(body.deliverables)
      ? body.deliverables.map((x: any) => sanitizeInput(String(x || "")).trim()).filter(Boolean)
      : [];

    const tech = Array.isArray(body.tech)
      ? body.tech.map((x: any) => sanitizeInput(String(x || "")).trim()).filter(Boolean)
      : [];

    const stat = sanitizeInput(String(body.stat || "+240%")).trim();
    const statLabel = sanitizeInput(String(body.statLabel || "Growth Impact")).trim();
    const client = sanitizeInput(String(body.client || "Balaji Prime Client")).trim();

    const metrics =
      Array.isArray(body.metrics) && body.metrics.length > 0
        ? body.metrics
        : [
            { label: statLabel, value: stat, detail: "Verified production improvement" },
            { label: "Delivery Timeline", value: sanitizeInput(String(body.timeline || "8 Weeks")).trim(), detail: "Sprint-to-launch execution" },
          ];

    const projectData: CaseStudyData & { status?: string } = {
      id,
      title,
      shortTitle: sanitizeInput(String(body.shortTitle || title)).trim(),
      category: sanitizeInput(String(body.category || "Full-Stack & Growth Engineering")).trim(),
      categoryGroup,
      badge: sanitizeInput(String(body.badge || body.category || "Case Study")).trim(),
      client,
      country: sanitizeInput(String(body.country || "India / Global")).trim(),
      timeline: sanitizeInput(String(body.timeline || "8 Weeks")).trim(),
      stat,
      statLabel,
      heroMetric: sanitizeInput(String(body.heroMetric || `${stat} ${statLabel}`)).trim(),
      visual: categoryGroup,
      bgGradient: GRADIENT_BY_GROUP[categoryGroup] || GRADIENT_BY_GROUP.ecommerce,
      coverImage: String(body.coverImage || "/images/projects/fashion-brand.jpg").trim(),
      overview,
      challenge: {
        heading: sanitizeInput(String(body.challengeHeading || "Core Engineering & Growth Bottlenecks")).trim(),
        points:
          challengePoints.length > 0
            ? challengePoints
            : ["Legacy bottlenecks limiting search visibility, conversion rate, and performance."],
      },
      solution: {
        heading: sanitizeInput(String(body.solutionHeading || "Full-Stack Architecture & SEO Execution")).trim(),
        description: sanitizeInput(
          String(
            body.solutionDescription ||
              "We engineered a fast, conversion-focused solution backed by clean architecture and technical SEO."
          )
        ).trim(),
        keyPoints:
          solutionPoints.length > 0
            ? solutionPoints
            : ["Rebuilt frontend and backend pipeline for Core Web Vitals and structured search indexing."],
      },
      metrics,
      deliverables: deliverables.length > 0 ? deliverables : ["Full-Stack Build", "Technical SEO", "Conversion Optimization"],
      tech: tech.length > 0 ? tech : ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
      testimonial: {
        quote: sanitizeInput(
          String(
            body.testimonialQuote ||
              "Balaji Prime Media delivered measurable commercial growth and clean execution on schedule."
          )
        ).trim(),
        author: sanitizeInput(String(body.testimonialAuthor || client)).trim(),
        role: sanitizeInput(String(body.testimonialRole || "Founder & Leadership")).trim(),
        company: client,
      },
      status: "published",
    };

    const ok = await upsertCaseStudyInNeon(projectData);
    if (!ok) {
      return NextResponse.json(
        { success: false, error: "Database write failed. Please check Neon Postgres connectivity." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Project case study published to /projects successfully!",
      project: projectData,
    });
  } catch (error: any) {
    console.error("[API /content/projects POST Error]:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to publish project" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const auth = verifyAdminRequest(req);
    if (!auth.authenticated) {
      return NextResponse.json(
        { success: false, error: auth.error || "Unauthorized" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ success: false, error: "Project id is required" }, { status: 400 });
    }

    const ok = await deleteCaseStudyInNeon(id);
    return NextResponse.json({ success: ok, id });
  } catch (error: any) {
    console.error("[API /content/projects DELETE Error]:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to delete project" },
      { status: 500 }
    );
  }
}
