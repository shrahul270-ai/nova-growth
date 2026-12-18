"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Plus,
  Search,
  Trash2,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Loader2,
  FileText,
  Image as ImageIcon,
} from "lucide-react";
import type { BlogPost } from "@/app/blog/blogData";

const BLOG_IMAGE_PRESETS = [
  { label: "AI Search & GEO", url: "/images/blog/ai-search-seo.png" },
  { label: "Next.js & Core Web Vitals", url: "/images/blog/nextjs-seo.png" },
  { label: "Digital PR & Authority", url: "/images/blog/digital-pr.png" },
  { label: "Ecommerce Scaling", url: "/images/blog/ecommerce-growth.png" },
];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function BlogsView() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showComposer, setShowComposer] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
    slug?: string;
  } | null>(null);

  // Form states
  const [title, setTitle] = useState("");
  const [customSlug, setCustomSlug] = useState("");
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [category, setCategory] = useState("AI Search & GEO");
  const [categoryGroup, setCategoryGroup] = useState<"seo" | "dev" | "marketing" | "ai">("seo");
  const [author, setAuthor] = useState("Praveen Sahu");
  const [authorRole, setAuthorRole] = useState("SEO, GEO, AEO & AXO Specialist");
  const [readTime, setReadTime] = useState("5 min read");
  const [tag, setTag] = useState("Featured Guide");
  const [coverImage, setCoverImage] = useState("/images/blog/ai-search-seo.png");
  const [excerpt, setExcerpt] = useState("");
  const [sectionHeading, setSectionHeading] = useState("Strategy & Key Implementation");
  const [contentBody, setContentBody] = useState("");
  const [keyQuote, setKeyQuote] = useState("");
  const [takeawaysInput, setTakeawaysInput] = useState("");
  const [featured, setFeatured] = useState(true);

  const loadBlogs = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/content/blogs", { cache: "no-store" });
      const data = await res.json();
      if (data.success && Array.isArray(data.blogs)) {
        setBlogs(data.blogs);
      }
    } catch (err) {
      console.error("Failed to fetch admin blogs:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadBlogs();
  }, []);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugManuallyEdited) {
      setCustomSlug(slugify(val));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!title.trim() || !excerpt.trim()) {
      setStatusMessage({
        type: "error",
        text: "Please enter both a Blog Title and a Short Excerpt.",
      });
      return;
    }

    const paragraphs = (contentBody.trim() || excerpt.trim())
      .split(/\n{2,}|\r\n\r\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    const takeaways = takeawaysInput
      .split(/\n/)
      .map((t) => t.replace(/^[-•*]\s*/, "").trim())
      .filter(Boolean);

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/content/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: customSlug.trim() || slugify(title),
          title: title.trim(),
          excerpt: excerpt.trim(),
          category: category.trim(),
          categoryGroup,
          author: author.trim(),
          authorRole: authorRole.trim(),
          readTime: readTime.trim(),
          tag: tag.trim(),
          coverImage: coverImage.trim() || "/images/blog/ai-search-seo.png",
          featured,
          sections: [
            {
              heading: sectionHeading.trim() || "Overview & Strategy",
              paragraphs: paragraphs.length > 0 ? paragraphs : [excerpt.trim()],
              ...(keyQuote.trim() ? { keyQuote: keyQuote.trim() } : {}),
            },
          ],
          takeaways,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatusMessage({
          type: "error",
          text: data.error || "Could not publish blog post. Make sure you are signed in to Admin.",
        });
        return;
      }

      setStatusMessage({
        type: "success",
        text: `Blog post "${data.blog.title}" is now live on the /blog page!`,
        slug: data.blog.id,
      });

      setTitle("");
      setCustomSlug("");
      setSlugManuallyEdited(false);
      setExcerpt("");
      setContentBody("");
      setKeyQuote("");
      setTakeawaysInput("");
      await loadBlogs();
    } catch (err) {
      console.error("Blog publish error:", err);
      setStatusMessage({
        type: "error",
        text: "Network error while publishing blog post.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string, blogTitle: string) => {
    try {
      const res = await fetch(`/api/content/blogs?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setBlogs((prev) => prev.filter((b) => b.id !== id));
        setStatusMessage({
          type: "success",
          text: `Removed "${blogTitle}" from published blogs.`,
        });
      }
    } catch (err) {
      console.error("Delete blog error:", err);
    }
  };

  const filteredBlogs = blogs.filter(
    (b) =>
      b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Blog Posts Publisher
            </h1>
            <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
              {blogs.length} Live DB Posts
            </span>
          </div>
          <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">
            Submit articles here and they immediately appear on the public <Link href="/blog" target="_blank" className="text-indigo-500 font-semibold hover:underline">/blog</Link> page.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/blog"
            target="_blank"
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-[12px] hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View /blog Page</span>
          </Link>
          <button
            type="button"
            onClick={() => setShowComposer((prev) => !prev)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#4f46e5] text-white font-bold text-[13px] hover:bg-indigo-700 transition-all shadow-[0_10px_15px_-3px_rgba(79,70,229,0.35)] active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>{showComposer ? "Hide Form" : "Write New Blog"}</span>
          </button>
        </div>
      </div>

      {/* Feedback Banner */}
      {statusMessage && (
        <div
          className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            statusMessage.type === "success"
              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300"
              : "bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300"
          }`}
        >
          <div className="flex items-center gap-2.5 text-[13px] font-semibold">
            {statusMessage.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{statusMessage.text}</span>
          </div>
          {statusMessage.slug && (
            <Link
              href={`/blog/${statusMessage.slug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors w-fit"
            >
              <span>Open Live Blog</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          )}
        </div>
      )}

      {/* Blog Submission Form */}
      {showComposer && (
        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-[#0f172a] rounded-[28px] border border-slate-200/80 dark:border-slate-800 p-5 sm:p-7 shadow-sm space-y-5"
        >
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/15 text-indigo-500 flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Submit New Blog Article
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Saved directly to Neon Postgres and rendered live on /blog &amp; /blog/[slug]
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                Blog Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g., How AI Search & GEO Transforms Indian D2C Organic Growth in 2026"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                URL Slug (/blog/...)
              </label>
              <input
                type="text"
                value={customSlug}
                onChange={(e) => {
                  setSlugManuallyEdited(true);
                  setCustomSlug(slugify(e.target.value));
                }}
                placeholder="auto-generated-from-title"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm font-mono text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                Category Group (Filter Tab on /blog)
              </label>
              <select
                value={categoryGroup}
                onChange={(e) => setCategoryGroup(e.target.value as any)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
              >
                <option value="seo">SEO &amp; AI Search</option>
                <option value="dev">Full-Stack &amp; Tech</option>
                <option value="marketing">Social &amp; Digital PR</option>
                <option value="ai">AI Workflows &amp; GEO</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                Display Category Badge
              </label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g., AI Search & GEO"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                  Author Name
                </label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                  Read Time
                </label>
                <input
                  type="text"
                  value={readTime}
                  onChange={(e) => setReadTime(e.target.value)}
                  placeholder="5 min read"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                Author Role
              </label>
              <input
                type="text"
                value={authorRole}
                onChange={(e) => setAuthorRole(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                Tag Label
              </label>
              <input
                type="text"
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                placeholder="Featured Guide"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                Cover Image URL (or choose preset)
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <ImageIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={coverImage}
                    onChange={(e) => setCoverImage(e.target.value)}
                    placeholder="/images/blog/ai-search-seo.png or https://..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {BLOG_IMAGE_PRESETS.map((preset) => (
                    <button
                      key={preset.url}
                      type="button"
                      onClick={() => setCoverImage(preset.url)}
                      className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition-colors ${
                        coverImage === preset.url
                          ? "bg-indigo-600 text-white border-indigo-600"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                Short Excerpt (shown on /blog card) *
              </label>
              <textarea
                rows={2}
                required
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Write a crisp 2-line summary that hooks readers on the /blog page..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                Article Main Section Heading
              </label>
              <input
                type="text"
                value={sectionHeading}
                onChange={(e) => setSectionHeading(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                Highlight Quote (optional)
              </label>
              <input
                type="text"
                value={keyQuote}
                onChange={(e) => setKeyQuote(e.target.value)}
                placeholder="Key strategic takeaway quote..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                Full Article Content (separate paragraphs with blank line)
              </label>
              <textarea
                rows={5}
                value={contentBody}
                onChange={(e) => setContentBody(e.target.value)}
                placeholder="Write your full article paragraphs here..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                Key Takeaways (one per line, optional)
              </label>
              <textarea
                rows={2}
                value={takeawaysInput}
                onChange={(e) => setTakeawaysInput(e.target.value)}
                placeholder={"Target answer-first headings for AI search\nImprove Core Web Vitals for faster indexing"}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
            <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span>Mark as Featured Article</span>
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#4f46e5] hover:bg-indigo-700 disabled:opacity-60 text-white font-bold text-[13px] transition-all shadow-lg shadow-indigo-500/25 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Publishing...</span>
                </>
              ) : (
                <>
                  <BookOpen className="w-4 h-4" />
                  <span>Submit &amp; Publish Blog to /blog</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}

      {/* Published DB Blogs List */}
      <div className="p-4 rounded-3xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-4 h-4 text-indigo-500" />
            <span>Admin-Submitted Blogs ({filteredBlogs.length})</span>
          </h3>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search submitted blogs..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/80 text-xs text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 focus:outline-none"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="py-10 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Loading published blog posts...</span>
          </div>
        ) : filteredBlogs.length === 0 ? (
          <div className="py-10 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              No custom blogs submitted from Admin yet. Use the form above to publish your first post!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredBlogs.map((blog) => (
              <div
                key={blog.id}
                className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="h-32 w-full bg-slate-200 dark:bg-slate-800 overflow-hidden relative">
                    <img
                      src={blog.coverImage}
                      alt={blog.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-900/85 text-white">
                      {blog.category}
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="text-[11px] font-mono text-slate-400 mb-1">
                      {blog.date} • {blog.author}
                    </div>
                    <h4 className="text-sm font-extrabold text-slate-900 dark:text-white line-clamp-2">
                      {blog.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1.5">
                      {blog.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-4 py-3 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-2">
                  <Link
                    href={`/blog/${blog.id}`}
                    target="_blank"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    <span>Preview</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDelete(blog.id, blog.title)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-rose-500 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
