"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Plus,
  Search,
  Trash2,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Loader2,
  FileText,
  Image as ImageIcon,
  Pencil,
  Upload,
  X,
} from "lucide-react";
import type { BlogPost } from "@/app/blog/blogData";
import { compressImageFile } from "@/lib/imageUpload";
import AdminPagination from "./AdminPagination";

interface BlogsViewProps {
  onCountChange?: (count: number) => void;
  globalSearch?: string;
}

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

export default function BlogsView({ onCountChange, globalSearch = "" }: BlogsViewProps) {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [editingBlogId, setEditingBlogId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [groupFilter, setGroupFilter] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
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
        onCountChange?.(data.blogs.length);
      }
    } catch (err) {
      console.error("Failed to fetch admin blogs:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/content/blogs", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (active && data?.success && Array.isArray(data.blogs)) {
          setBlogs(data.blogs);
          onCountChange?.(data.blogs.length);
        }
      })
      .catch((err) => console.error("Failed to fetch admin blogs:", err))
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const resetForm = () => {
    setEditingBlogId(null);
    setTitle("");
    setCustomSlug("");
    setSlugManuallyEdited(false);
    setCategory("AI Search & GEO");
    setCategoryGroup("seo");
    setAuthor("Praveen Sahu");
    setAuthorRole("SEO, GEO, AEO & AXO Specialist");
    setReadTime("5 min read");
    setTag("Featured Guide");
    setCoverImage("/images/blog/ai-search-seo.png");
    setExcerpt("");
    setSectionHeading("Strategy & Key Implementation");
    setContentBody("");
    setKeyQuote("");
    setTakeawaysInput("");
    setFeatured(true);
  };

  const openNewComposer = () => {
    resetForm();
    setStatusMessage(null);
    setIsComposerOpen(true);
  };

  const openEditComposer = (blog: BlogPost) => {
    setEditingBlogId(blog.id);
    setTitle(blog.title);
    setCustomSlug(blog.id);
    setSlugManuallyEdited(true);
    setCategory(blog.category || "AI Search & GEO");
    setCategoryGroup((blog.categoryGroup as "seo" | "dev" | "marketing" | "ai") || "seo");
    setAuthor(blog.author || "Praveen Sahu");
    setAuthorRole(blog.authorRole || "SEO, GEO, AEO & AXO Specialist");
    setReadTime(blog.readTime || "5 min read");
    setTag(blog.tag || "Featured Guide");
    setCoverImage(blog.coverImage || "/images/blog/ai-search-seo.png");
    setExcerpt(blog.excerpt || "");
    const firstSec = blog.sections?.[0];
    setSectionHeading(firstSec?.heading || "Strategy & Key Implementation");
    setContentBody(
      blog.sections
        ?.map((s) => s.paragraphs?.join("\n\n") || "")
        .filter(Boolean)
        .join("\n\n") || ""
    );
    setKeyQuote(firstSec?.keyQuote || "");
    setTakeawaysInput(blog.takeaways?.join("\n") || "");
    setFeatured(Boolean(blog.featured));
    setStatusMessage(null);
    setIsComposerOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file);
      setCoverImage(dataUrl);
    } catch {
      setStatusMessage({ type: "error", text: "Could not process selected cover image." });
    }
  };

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
          id: editingBlogId || customSlug.trim() || slugify(title),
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
        text: editingBlogId
          ? `Updated "${data.blog.title}" on /blog!`
          : `Blog post "${data.blog.title}" is now live on /blog!`,
        slug: data.blog.id,
      });

      setIsComposerOpen(false);
      resetForm();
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
        const next = blogs.filter((b) => b.id !== id);
        setBlogs(next);
        onCountChange?.(next.length);
        setStatusMessage({
          type: "success",
          text: `Removed "${blogTitle}" from published blogs.`,
        });
      }
    } catch (err) {
      console.error("Delete blog error:", err);
    }
  };

  const effectiveSearch = (searchTerm || globalSearch).trim().toLowerCase();

  const filteredBlogs = useMemo(() => {
    return blogs.filter((b) => {
      const matchesGroup = groupFilter === "all" || b.categoryGroup === groupFilter;
      if (!matchesGroup) return false;
      if (!effectiveSearch) return true;
      return (
        b.title.toLowerCase().includes(effectiveSearch) ||
        b.category.toLowerCase().includes(effectiveSearch) ||
        b.author.toLowerCase().includes(effectiveSearch) ||
        b.id.toLowerCase().includes(effectiveSearch)
      );
    });
  }, [blogs, groupFilter, effectiveSearch]);

  const totalPages = Math.max(1, Math.ceil(filteredBlogs.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedBlogs = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredBlogs.slice(start, start + pageSize);
  }, [filteredBlogs, safePage, pageSize]);

  return (
    <div className="space-y-5 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Blog Posts Manager
            </h1>
            <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
              {blogs.length} Published
            </span>
          </div>
          <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">
            Create, edit, and manage blog articles published live to{" "}
            <Link href="/blog" target="_blank" className="text-indigo-500 font-semibold hover:underline">
              balajiprimemedia.in/blog
            </Link>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/blog"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-bold text-xs hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open Live /blog</span>
          </Link>
          <button
            type="button"
            onClick={openNewComposer}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#4f46e5] text-white font-bold text-xs hover:bg-indigo-700 transition-all shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Write New Blog</span>
          </button>
        </div>
      </div>

      {/* Feedback Banner */}
      {statusMessage && (
        <div
          className={`p-3.5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            statusMessage.type === "success"
              ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300"
              : "bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300"
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-semibold">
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
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 w-fit"
            >
              <span>View Post</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          )}
        </div>
      )}

      {/* Search & Category Filter Toolbar */}
      <div className="p-3.5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search blog title, author, slug..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/90 text-xs text-slate-900 dark:text-white border border-slate-200/80 dark:border-slate-700 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          {[
            { id: "all", label: "All Topics" },
            { id: "seo", label: "SEO & AI" },
            { id: "dev", label: "Web Tech" },
            { id: "marketing", label: "Digital PR" },
            { id: "ai", label: "AI Workflows" },
          ].map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                setGroupFilter(g.id);
                setCurrentPage(1);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                groupFilter === g.id
                  ? "bg-[#4f46e5] text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      {/* Scalable Paginated Blogs Table */}
      <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
        {isLoading ? (
          <div className="py-12 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Loading published blog posts...</span>
          </div>
        ) : paginatedBlogs.length === 0 ? (
          <div className="py-14 px-6 text-center">
            <FileText className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-2.5" />
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
              No blog posts submitted yet
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-4">
              Click &ldquo;Write New Blog&rdquo; to publish an article directly to your live website.
            </p>
            <button
              type="button"
              onClick={openNewComposer}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#4f46e5] text-white text-xs font-bold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Write First Blog Post</span>
            </button>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-[10px] uppercase font-extrabold tracking-wider text-slate-400">
                  <tr>
                    <th className="py-3.5 px-5">Article</th>
                    <th className="py-3.5 px-5">Category</th>
                    <th className="py-3.5 px-5">Author &amp; Date</th>
                    <th className="py-3.5 px-5">Status</th>
                    <th className="py-3.5 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {paginatedBlogs.map((blog) => (
                    <tr
                      key={blog.id}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-800/35 transition-colors"
                    >
                      <td className="py-3.5 px-5">
                        <div className="flex items-center gap-3">
                          <img
                            src={blog.coverImage || "/images/blog/ai-search-seo.png"}
                            alt={blog.title}
                            className="w-12 h-9 rounded-lg object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="font-bold text-slate-900 dark:text-white truncate max-w-[280px]">
                              {blog.title}
                            </div>
                            <div className="text-[11px] font-mono text-slate-400 truncate max-w-[280px]">
                              /blog/{blog.id}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <span className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold text-[11px]">
                          {blog.category}
                        </span>
                      </td>

                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <div className="font-semibold text-slate-800 dark:text-slate-200">
                          {blog.author}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {blog.date} • {blog.readTime}
                        </div>
                      </td>

                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold text-[10.5px]">
                          Live on /blog
                        </span>
                      </td>

                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <Link
                            href={`/blog/${blog.id}`}
                            target="_blank"
                            title="View Live Article"
                            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-indigo-600 transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => openEditComposer(blog)}
                            title="Edit Blog"
                            className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 transition-colors cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(blog.id, blog.title)}
                            title="Delete Blog"
                            className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <AdminPagination
              totalItems={filteredBlogs.length}
              currentPage={safePage}
              pageSize={pageSize}
              onPageChange={setCurrentPage}
              onPageSizeChange={setPageSize}
              itemLabel="blog posts"
            />
          </>
        )}
      </div>

      {/* Create / Edit Blog Slide-Over Composer Modal */}
      {isComposerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex justify-end"
          onClick={() => setIsComposerOpen(false)}
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSubmit}
            className="w-full max-w-2xl bg-white dark:bg-[#0f172a] h-full border-l border-slate-200 dark:border-slate-800 shadow-2xl overflow-y-auto p-6 space-y-5 animate-in slide-in-from-right duration-200"
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {editingBlogId ? "Edit Published Blog Post" : "Write & Publish New Blog"}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Saves to Neon Postgres and updates /blog &amp; /blog/[slug] immediately.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsComposerOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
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
                  placeholder="e.g., How AI Search & GEO Transforms Organic Growth"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                  URL Slug (/blog/...)
                </label>
                <input
                  type="text"
                  value={customSlug}
                  disabled={Boolean(editingBlogId)}
                  onChange={(e) => {
                    setSlugManuallyEdited(true);
                    setCustomSlug(slugify(e.target.value));
                  }}
                  placeholder="auto-generated-from-title"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs font-mono text-slate-900 dark:text-white disabled:opacity-60 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                  Category Tab on /blog
                </label>
                <select
                  value={categoryGroup}
                  onChange={(e) => setCategoryGroup(e.target.value as "seo" | "dev" | "marketing" | "ai")}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                >
                  <option value="seo">SEO &amp; AI Search</option>
                  <option value="dev">Full-Stack &amp; Tech</option>
                  <option value="marketing">Social &amp; Digital PR</option>
                  <option value="ai">AI Workflows &amp; GEO</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                  Category Badge Label
                </label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                    Author
                  </label>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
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
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300">
                  Cover Image (Upload, URL, or Preset)
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <ImageIcon className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={coverImage}
                      onChange={(e) => setCoverImage(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                    />
                  </div>
                  <label className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer hover:bg-slate-200">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Image</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {BLOG_IMAGE_PRESETS.map((preset) => (
                    <button
                      key={preset.url}
                      type="button"
                      onClick={() => setCoverImage(preset.url)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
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

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                  Short Summary (shown on /blog card) *
                </label>
                <textarea
                  rows={2}
                  required
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                  Section Heading
                </label>
                <input
                  type="text"
                  value={sectionHeading}
                  onChange={(e) => setSectionHeading(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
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
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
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
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                  Key Takeaways (one per line)
                </label>
                <textarea
                  rows={2}
                  value={takeawaysInput}
                  onChange={(e) => setTakeawaysInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
              <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="rounded border-slate-300 text-indigo-600"
                />
                <span>Featured Article</span>
              </label>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsComposerOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4f46e5] hover:bg-indigo-700 disabled:opacity-60 text-white font-bold text-xs cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <BookOpen className="w-4 h-4" />
                      <span>{editingBlogId ? "Update Post" : "Publish to /blog"}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
