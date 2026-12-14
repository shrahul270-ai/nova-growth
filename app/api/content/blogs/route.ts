import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest, sanitizeInput } from "@/lib/security";
import {
  upsertBlogPostInNeon,
  fetchBlogPostsFromNeon,
  deleteBlogPostInNeon,
} from "@/lib/neon";
import type { BlogPost } from "@/app/blog/blogData";

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function formatDisplayDate(date = new Date()): { date: string; isoDate: string } {
  const isoDate = date.toISOString().split("T")[0];
  const display = date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
  return { date: display, isoDate };
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const slug = searchParams.get("slug");

    if (slug) {
      const items = await fetchBlogPostsFromNeon(toSlug(slug) || slug);
      return NextResponse.json(
        { success: true, blog: items[0] || null },
        { headers: { "Cache-Control": "no-store, max-age=0" } }
      );
    }

    const blogs = await fetchBlogPostsFromNeon();
    return NextResponse.json(
      { success: true, blogs },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (error: any) {
    console.error("[API /content/blogs GET Error]:", error);
    return NextResponse.json(
      { success: false, blogs: [], error: error?.message || "Failed to load blogs" },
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
    const excerpt = sanitizeInput(String(body.excerpt || "")).trim();

    if (!title || !excerpt) {
      return NextResponse.json(
        { success: false, error: "Title and excerpt are required." },
        { status: 400 }
      );
    }

    const rawSlug = body.id ? String(body.id) : title;
    const id = toSlug(rawSlug) || `blog-${Date.now()}`;
    const { date, isoDate } = formatDisplayDate();

    const rawSections = Array.isArray(body.sections) ? body.sections : [];
    const sections =
      rawSections.length > 0
        ? rawSections
            .filter((s: any) => s && (s.heading || (Array.isArray(s.paragraphs) && s.paragraphs.length > 0)))
            .map((s: any) => ({
              heading: sanitizeInput(String(s.heading || "Key Insights")).trim(),
              paragraphs: Array.isArray(s.paragraphs)
                ? s.paragraphs
                    .map((p: any) => sanitizeInput(String(p || "")).trim())
                    .filter(Boolean)
                : [sanitizeInput(String(s.content || "")).trim()].filter(Boolean),
              ...(s.keyQuote ? { keyQuote: sanitizeInput(String(s.keyQuote)).trim() } : {}),
            }))
        : [
            {
              heading: "Overview & Strategy",
              paragraphs: String(body.content || excerpt)
                .split(/\n{2,}/)
                .map((p) => sanitizeInput(p).trim())
                .filter(Boolean),
            },
          ];

    const takeaways = Array.isArray(body.takeaways)
      ? body.takeaways.map((t: any) => sanitizeInput(String(t || "")).trim()).filter(Boolean)
      : [];

    const faqs = Array.isArray(body.faqs)
      ? body.faqs
          .filter((f: any) => f && f.question && f.answer)
          .map((f: any) => ({
            question: sanitizeInput(String(f.question)).trim(),
            answer: sanitizeInput(String(f.answer)).trim(),
          }))
      : undefined;

    const allowedGroups = ["seo", "dev", "marketing", "ai"] as const;
    const categoryGroup = allowedGroups.includes(body.categoryGroup)
      ? body.categoryGroup
      : "seo";

    const blogPost: BlogPost & { status?: string } = {
      id,
      title,
      excerpt,
      category: sanitizeInput(String(body.category || "Growth Strategy")).trim(),
      categoryGroup,
      author: sanitizeInput(String(body.author || "Praveen Sahu")).trim(),
      authorRole: sanitizeInput(String(body.authorRole || "SEO, GEO, AEO & Growth Specialist")).trim(),
      date: sanitizeInput(String(body.date || date)).trim(),
      isoDate: sanitizeInput(String(body.isoDate || isoDate)).trim(),
      readTime: sanitizeInput(String(body.readTime || "5 min read")).trim(),
      tag: sanitizeInput(String(body.tag || body.category || "Featured Insight")).trim(),
      coverImage: String(body.coverImage || "/images/blog/ai-search-seo.png").trim(),
      featured: Boolean(body.featured),
      ...(body.statBadge?.value
        ? {
            statBadge: {
              value: sanitizeInput(String(body.statBadge.value)).trim(),
              label: sanitizeInput(String(body.statBadge.label || "Impact")).trim(),
            },
          }
        : {}),
      sections,
      takeaways: takeaways.length > 0 ? takeaways : ["Publish structured insights backed by measurable data."],
      ...(faqs && faqs.length > 0 ? { faqs } : {}),
      status: "published",
    };

    const ok = await upsertBlogPostInNeon(blogPost);
    if (!ok) {
      return NextResponse.json(
        { success: false, error: "Database write failed. Please check Neon Postgres connectivity." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Blog post published to /blog successfully!",
      blog: blogPost,
    });
  } catch (error: any) {
    console.error("[API /content/blogs POST Error]:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to publish blog post" },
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
      return NextResponse.json({ success: false, error: "Blog id is required" }, { status: 400 });
    }

    const ok = await deleteBlogPostInNeon(id);
    return NextResponse.json({ success: ok, id });
  } catch (error: any) {
    console.error("[API /content/blogs DELETE Error]:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to delete blog post" },
      { status: 500 }
    );
  }
}
