"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import {
  Globe2,
  PenSquare,
  History,
  Plus,
  Trash2,
  Send,
  Copy,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  RefreshCw,
  LogOut,
  ShieldCheck,
  Eye,
  FileCode2,
  Save,
  Edit3,
  Search,
  ArrowUpRight,
  KeyRound,
  Webhook,
  BookOpen,
} from "lucide-react";
import AdminLoginView from "@/app/Radhe/components/AdminLoginView";

type SiteType = "balaji" | "wordpress" | "webhook" | "manual";

interface ExternalSite {
  id: string;
  name: string;
  siteUrl: string;
  type: SiteType;
  apiEndpoint?: string;
  username?: string;
  apiSecret?: string;
  authHeaderName?: string;
  notes?: string;
  createdAt: string;
}

interface ExternalBlogPost {
  id: string;
  targetSiteId: string;
  targetSiteName: string;
  targetSiteUrl: string;
  targetSiteType: SiteType;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  author: string;
  featuredImage?: string;
  status: "published" | "draft" | "manual" | "failed";
  publishedUrl?: string;
  externalPostId?: string;
  errorMessage?: string;
  createdAt: string;
  updatedAt: string;
}

const SITES_KEY = "swami_ji_external_sites";
const POSTS_KEY = "swami_ji_external_posts";
const DATA_CATEGORY = "swami_ji";

const DEFAULT_BALAJI_SITE: ExternalSite = {
  id: "balaji-prime-media",
  name: "Balaji Prime Media (Main Site)",
  siteUrl: "https://balajiprimemedia.in",
  type: "balaji",
  notes: "Built-in connection to https://balajiprimemedia.in/blog",
  createdAt: "2026-01-01T00:00:00.000Z",
};

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function contentToHtml(content: string): string {
  const trimmed = content.trim();
  if (!trimmed) return "";
  if (/<(p|h[1-6]|div|ul|ol|li|blockquote|pre|article|section)\b/i.test(trimmed)) {
    return trimmed;
  }
  return trimmed
    .split(/\n{2,}/)
    .map((block) => {
      const b = block.trim();
      if (b.startsWith("### ")) return `<h3>${b.slice(4)}</h3>`;
      if (b.startsWith("## ")) return `<h2>${b.slice(3)}</h2>`;
      if (b.startsWith("# ")) return `<h1>${b.slice(2)}</h1>`;
      return `<p>${b.replace(/\n/g, "<br />")}</p>`;
    })
    .join("\n\n");
}

function typeLabel(type: SiteType): string {
  switch (type) {
    case "balaji":
      return "Main Site API";
    case "wordpress":
      return "WordPress REST";
    case "webhook":
      return "Webhook / API";
    case "manual":
      return "Manual Copy-Paste";
  }
}

export default function SwamiJiDashboardPage() {
  // Authentication (same session & flow as /Radhe)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [adminEmail, setAdminEmail] = useState<string>("");

  // Navigation & UI State
  const [activeTab, setActiveTab] = useState<"compose" | "sites" | "history">("compose");
  const [editorMode, setEditorMode] = useState<"write" | "preview">("write");
  const [isSyncing, setIsSyncing] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null);

  // Persisted Data
  const [externalSites, setExternalSites] = useState<ExternalSite[]>([]);
  const [posts, setPosts] = useState<ExternalBlogPost[]>([]);

  // Composer State
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [selectedSiteId, setSelectedSiteId] = useState<string>(DEFAULT_BALAJI_SITE.id);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [statusMode, setStatusMode] = useState<"publish" | "draft">("publish");
  const [category, setCategory] = useState("SEO & Growth");
  const [tagsInput, setTagsInput] = useState("");
  const [author, setAuthor] = useState("Balaji Prime Media");
  const [featuredImage, setFeaturedImage] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");

  // Site Form State
  const [editingSiteId, setEditingSiteId] = useState<string | null>(null);
  const [siteName, setSiteName] = useState("");
  const [siteUrl, setSiteUrl] = useState("");
  const [siteType, setSiteType] = useState<"wordpress" | "webhook" | "manual">("wordpress");
  const [siteEndpoint, setSiteEndpoint] = useState("");
  const [siteUsername, setSiteUsername] = useState("");
  const [siteSecret, setSiteSecret] = useState("");
  const [siteAuthHeader, setSiteAuthHeader] = useState("Authorization");
  const [siteNotes, setSiteNotes] = useState("");
  const [isSavingSite, setIsSavingSite] = useState(false);

  // History Filters
  const [historySearch, setHistorySearch] = useState("");
  const [historyStatus, setHistoryStatus] = useState<string>("all");
  const [historySiteFilter, setHistorySiteFilter] = useState<string>("all");

  const showToast = useCallback((message: string, type: "success" | "error" = "success") => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  }, []);

  const allSites = useMemo(
    () => [DEFAULT_BALAJI_SITE, ...externalSites],
    [externalSites]
  );

  const selectedSite = useMemo(
    () => allSites.find((s) => s.id === selectedSiteId) || DEFAULT_BALAJI_SITE,
    [allSites, selectedSiteId]
  );

  // Check existing admin auth session (exact same /api/admin/verify as /Radhe)
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/admin/verify", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated) {
            setIsAuthenticated(true);
            setAdminEmail(data.user || "");
            try {
              localStorage.setItem("bpm_admin_authenticated", "true");
              if (data.user) localStorage.setItem("bpm_admin_user", data.user);
            } catch {}
            return;
          }
        }
      } catch {}
      setIsAuthenticated(false);
    };
    checkAuth();
  }, []);

  const loadSwamiData = useCallback(async () => {
    setIsSyncing(true);
    try {
      const [sitesRes, postsRes] = await Promise.all([
        fetch(`/api/admin/data?key=${encodeURIComponent(SITES_KEY)}`, { cache: "no-store" }),
        fetch(`/api/admin/data?key=${encodeURIComponent(POSTS_KEY)}`, { cache: "no-store" }),
      ]);

      if (sitesRes.ok) {
        const data = await sitesRes.json();
        const items = data?.record?.data?.items;
        if (Array.isArray(items)) setExternalSites(items);
      }

      if (postsRes.ok) {
        const data = await postsRes.json();
        const items = data?.record?.data?.items;
        if (Array.isArray(items)) setPosts(items);
      }
    } catch (err) {
      console.error("Failed to sync Swami Ji data:", err);
      showToast("Could not sync saved data from server.", "error");
    } finally {
      setIsSyncing(false);
    }
  }, [showToast]);

  useEffect(() => {
    if (isAuthenticated) {
      loadSwamiData();
    }
  }, [isAuthenticated, loadSwamiData]);

  const persistSites = async (nextSites: ExternalSite[]) => {
    const res = await fetch("/api/admin/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        key: SITES_KEY,
        category: DATA_CATEGORY,
        title: "Swami Ji Connected Websites",
        description: "External client websites registered for blog posting",
        data: { items: nextSites },
      }),
    });
    if (!res.ok) {
      const d = await res.json().catch(() => ({}));
      throw new Error(d.error || "Failed to save websites list.");
    }
    setExternalSites(nextSites);
  };

  const persistPosts = async (nextPosts: ExternalBlogPost[]) => {
    const res = await fetch("/api/admin/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        key: POSTS_KEY,
        category: DATA_CATEGORY,
        title: "Swami Ji Blog Post Logs",
        description: "Published, draft, and manual blog posts sent to client websites",
        data: { items: nextPosts },
      }),
    });
    if (!res.ok) {
      const d = await res.json().catch(() => ({}));
      throw new Error(d.error || "Failed to save blog posts log.");
    }
    setPosts(nextPosts);
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } catch {}
    try {
      localStorage.removeItem("bpm_admin_authenticated");
      localStorage.removeItem("bpm_admin_user");
    } catch {}
    setIsAuthenticated(false);
    setAdminEmail("");
  };

  const resetComposer = () => {
    setEditingPostId(null);
    setTitle("");
    setSlug("");
    setSlugTouched(false);
    setStatusMode("publish");
    setCategory("SEO & Growth");
    setTagsInput("");
    setAuthor("Balaji Prime Media");
    setFeaturedImage("");
    setExcerpt("");
    setContent("");
    setEditorMode("write");
  };

  const resetSiteForm = () => {
    setEditingSiteId(null);
    setSiteName("");
    setSiteUrl("");
    setSiteType("wordpress");
    setSiteEndpoint("");
    setSiteUsername("");
    setSiteSecret("");
    setSiteAuthHeader("Authorization");
    setSiteNotes("");
  };

  const handleSaveSite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!siteName.trim() || !siteUrl.trim()) {
      showToast("Website name and URL are required.", "error");
      return;
    }

    const normalizedUrl = siteUrl.trim().match(/^https?:\/\//i)
      ? siteUrl.trim()
      : `https://${siteUrl.trim()}`;

    setIsSavingSite(true);
    try {
      const existing = editingSiteId
        ? externalSites.find((s) => s.id === editingSiteId)
        : undefined;

      const updated: ExternalSite = {
        id: existing?.id || `site-${Date.now()}`,
        name: siteName.trim(),
        siteUrl: normalizedUrl,
        type: siteType,
        apiEndpoint: siteEndpoint.trim() || undefined,
        username: siteUsername.trim() || undefined,
        // Keep existing secret if user left password/token blank during edit
        apiSecret: siteSecret.trim() ? siteSecret.trim() : existing?.apiSecret,
        authHeaderName: siteAuthHeader.trim() || "Authorization",
        notes: siteNotes.trim() || undefined,
        createdAt: existing?.createdAt || new Date().toISOString(),
      };

      const next = existing
        ? externalSites.map((s) => (s.id === existing.id ? updated : s))
        : [updated, ...externalSites];

      await persistSites(next);
      setSelectedSiteId(updated.id);
      resetSiteForm();
      showToast(existing ? "Website updated successfully." : "Website added successfully.");
    } catch (err: any) {
      showToast(err?.message || "Failed to save website.", "error");
    } finally {
      setIsSavingSite(false);
    }
  };

  const handleEditSite = (site: ExternalSite) => {
    if (site.type === "balaji") return;
    setEditingSiteId(site.id);
    setSiteName(site.name);
    setSiteUrl(site.siteUrl);
    setSiteType(site.type);
    setSiteEndpoint(site.apiEndpoint || "");
    setSiteUsername(site.username || "");
    setSiteSecret("");
    setSiteAuthHeader(site.authHeaderName || "Authorization");
    setSiteNotes(site.notes || "");
  };

  const handleDeleteSite = async (siteId: string) => {
    try {
      const next = externalSites.filter((s) => s.id !== siteId);
      await persistSites(next);
      if (selectedSiteId === siteId) setSelectedSiteId(DEFAULT_BALAJI_SITE.id);
      if (editingSiteId === siteId) resetSiteForm();
      showToast("Website removed.");
    } catch (err: any) {
      showToast(err?.message || "Failed to delete website.", "error");
    }
  };

  const parsedTags = useMemo(
    () =>
      tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    [tagsInput]
  );

  const upsertLogEntry = async (entry: ExternalBlogPost) => {
    const exists = posts.some((p) => p.id === entry.id);
    const next = exists
      ? posts.map((p) => (p.id === entry.id ? entry : p))
      : [entry, ...posts];
    await persistPosts(next);
  };

  const handleSaveDraftOrManual = async (mode: "draft" | "manual") => {
    if (!title.trim() || !content.trim()) {
      showToast("Please enter a blog title and content first.", "error");
      return;
    }

    setIsPublishing(true);
    try {
      const now = new Date().toISOString();
      const postSlug = toSlug(slug || title) || `post-${Date.now()}`;
      const entry: ExternalBlogPost = {
        id: editingPostId || `post-${Date.now()}`,
        targetSiteId: selectedSite.id,
        targetSiteName: selectedSite.name,
        targetSiteUrl: selectedSite.siteUrl,
        targetSiteType: selectedSite.type,
        title: title.trim(),
        slug: postSlug,
        excerpt: excerpt.trim() || content.trim().slice(0, 155),
        content: content.trim(),
        category: category.trim() || "General",
        tags: parsedTags,
        author: author.trim() || "Balaji Prime Media",
        featuredImage: featuredImage.trim() || undefined,
        status: mode,
        createdAt:
          posts.find((p) => p.id === editingPostId)?.createdAt || now,
        updatedAt: now,
      };

      await upsertLogEntry(entry);
      setEditingPostId(entry.id);
      showToast(
        mode === "manual"
          ? "Saved to log! Copy HTML/Markdown below to paste on the client site."
          : "Draft saved to Swami Ji logs."
      );
    } catch (err: any) {
      showToast(err?.message || "Failed to save post.", "error");
    } finally {
      setIsPublishing(false);
    }
  };

  const handlePublish = async () => {
    if (!title.trim() || !content.trim()) {
      showToast("Blog title and content are required.", "error");
      return;
    }

    if (selectedSite.type === "manual") {
      await handleSaveDraftOrManual("manual");
      return;
    }

    setIsPublishing(true);
    const now = new Date().toISOString();
    const postSlug = toSlug(slug || title) || `post-${Date.now()}`;
    const postId = editingPostId || `post-${Date.now()}`;
    const finalExcerpt = excerpt.trim() || content.trim().slice(0, 155);

    try {
      if (selectedSite.type === "balaji") {
        // Publish directly to https://balajiprimemedia.in via existing /api/content/blogs
        const paragraphs = content
          .trim()
          .split(/\n{2,}/)
          .map((p) => p.trim())
          .filter(Boolean);

        const res = await fetch("/api/content/blogs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: postSlug,
            title: title.trim(),
            excerpt: finalExcerpt,
            category: category.trim() || "SEO & Growth",
            author: author.trim() || "Balaji Prime Media",
            image: featuredImage.trim() || undefined,
            sections: [
              {
                heading: category.trim() || "Overview & Strategy",
                paragraphs,
              },
            ],
            tags: parsedTags,
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) {
          throw new Error(data.error || "Failed to publish on balajiprimemedia.in");
        }

        const publishedSlug = data?.blog?.id || postSlug;
        await upsertLogEntry({
          id: postId,
          targetSiteId: selectedSite.id,
          targetSiteName: selectedSite.name,
          targetSiteUrl: selectedSite.siteUrl,
          targetSiteType: selectedSite.type,
          title: title.trim(),
          slug: publishedSlug,
          excerpt: finalExcerpt,
          content: content.trim(),
          category: category.trim() || "SEO & Growth",
          tags: parsedTags,
          author: author.trim() || "Balaji Prime Media",
          featuredImage: featuredImage.trim() || undefined,
          status: statusMode === "publish" ? "published" : "draft",
          publishedUrl: `https://balajiprimemedia.in/blog/${publishedSlug}`,
          createdAt: posts.find((p) => p.id === postId)?.createdAt || now,
          updatedAt: now,
        });
        setEditingPostId(postId);
        showToast("Published on balajiprimemedia.in successfully!");
        return;
      }

      // External WordPress REST API or Custom Webhook via authenticated server route
      const res = await fetch("/api/swami-ji/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          siteType: selectedSite.type,
          siteUrl: selectedSite.siteUrl,
          apiEndpoint: selectedSite.apiEndpoint,
          username: selectedSite.username,
          apiSecret: selectedSite.apiSecret,
          authHeaderName: selectedSite.authHeaderName,
          title: title.trim(),
          slug: postSlug,
          excerpt: finalExcerpt,
          content: content.trim(),
          status: statusMode,
          category: category.trim(),
          tags: parsedTags,
          author: author.trim() || "Balaji Prime Media",
          featuredImage: featuredImage.trim() || undefined,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        const errMsg = data.error || "Failed to publish to external website.";
        await upsertLogEntry({
          id: postId,
          targetSiteId: selectedSite.id,
          targetSiteName: selectedSite.name,
          targetSiteUrl: selectedSite.siteUrl,
          targetSiteType: selectedSite.type,
          title: title.trim(),
          slug: postSlug,
          excerpt: finalExcerpt,
          content: content.trim(),
          category: category.trim() || "General",
          tags: parsedTags,
          author: author.trim() || "Balaji Prime Media",
          featuredImage: featuredImage.trim() || undefined,
          status: "failed",
          errorMessage: errMsg,
          createdAt: posts.find((p) => p.id === postId)?.createdAt || now,
          updatedAt: now,
        });
        setEditingPostId(postId);
        throw new Error(errMsg);
      }

      await upsertLogEntry({
        id: postId,
        targetSiteId: selectedSite.id,
        targetSiteName: selectedSite.name,
        targetSiteUrl: selectedSite.siteUrl,
        targetSiteType: selectedSite.type,
        title: title.trim(),
        slug: postSlug,
        excerpt: finalExcerpt,
        content: content.trim(),
        category: category.trim() || "General",
        tags: parsedTags,
        author: author.trim() || "Balaji Prime Media",
        featuredImage: featuredImage.trim() || undefined,
        status: statusMode === "publish" ? "published" : "draft",
        publishedUrl: data.publishedUrl,
        externalPostId: data.externalPostId,
        createdAt: posts.find((p) => p.id === postId)?.createdAt || now,
        updatedAt: now,
      });

      setEditingPostId(postId);
      showToast(data.message || `Sent to ${selectedSite.name} successfully!`);
    } catch (err: any) {
      showToast(err?.message || "Publishing failed.", "error");
    } finally {
      setIsPublishing(false);
    }
  };

  const handleCopyFormat = async (format: "html" | "markdown" | "json", postObj?: Partial<ExternalBlogPost>) => {
    const t = postObj?.title ?? title;
    const s = postObj?.slug ?? (toSlug(slug || title) || "");
    const ex = postObj?.excerpt ?? excerpt;
    const body = postObj?.content ?? content;
    const cat = postObj?.category ?? category;
    const tg = postObj?.tags ?? parsedTags;
    const au = postObj?.author ?? author;

    let output = "";
    if (format === "html") {
      output = `<!-- Title: ${t} -->\n<article>\n<h1>${t}</h1>\n${ex ? `<p><em>${ex}</em></p>\n` : ""}${contentToHtml(body)}\n</article>`;
    } else if (format === "markdown") {
      output = `# ${t}\n\n${ex ? `> ${ex}\n\n` : ""}${body}`;
    } else {
      output = JSON.stringify(
        { title: t, slug: s, excerpt: ex, category: cat, tags: tg, author: au, contentHtml: contentToHtml(body), contentMarkdown: body },
        null,
        2
      );
    }

    try {
      await navigator.clipboard.writeText(output);
      showToast(`Copied as ${format.toUpperCase()}!`);
    } catch {
      showToast("Clipboard permission denied.", "error");
    }
  };

  const handleLoadPostToEditor = (post: ExternalBlogPost) => {
    setEditingPostId(post.id);
    setSelectedSiteId(post.targetSiteId);
    setTitle(post.title);
    setSlug(post.slug);
    setSlugTouched(true);
    setCategory(post.category);
    setTagsInput(post.tags.join(", "));
    setAuthor(post.author);
    setFeaturedImage(post.featuredImage || "");
    setExcerpt(post.excerpt);
    setContent(post.content);
    setStatusMode(post.status === "draft" ? "draft" : "publish");
    setActiveTab("compose");
    setEditorMode("write");
  };

  const handleDeletePost = async (postId: string) => {
    try {
      const next = posts.filter((p) => p.id !== postId);
      await persistPosts(next);
      if (editingPostId === postId) setEditingPostId(null);
      showToast("Post removed from log.");
    } catch (err: any) {
      showToast(err?.message || "Failed to delete log entry.", "error");
    }
  };

  const stats = useMemo(() => {
    const published = posts.filter((p) => p.status === "published").length;
    const drafts = posts.filter((p) => p.status === "draft" || p.status === "manual").length;
    const failed = posts.filter((p) => p.status === "failed").length;
    return {
      sites: allSites.length,
      published,
      drafts,
      failed,
    };
  }, [allSites.length, posts]);

  const filteredPosts = useMemo(() => {
    const q = historySearch.trim().toLowerCase();
    return posts.filter((p) => {
      if (historyStatus !== "all" && p.status !== historyStatus) return false;
      if (historySiteFilter !== "all" && p.targetSiteId !== historySiteFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.targetSiteName.toLowerCase().includes(q) ||
        p.targetSiteUrl.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [posts, historySearch, historyStatus, historySiteFilter]);

  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-slate-400">
          <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-medium tracking-wider uppercase">Verifying Swami Ji Access...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <AdminLoginView
        portalName="Swami Ji"
        portalSubtitle="Swami Ji External Blog Studio"
        onLoginSuccess={(email) => {
          setAdminEmail(email);
          setIsAuthenticated(true);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100">
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 animate-in fade-in slide-in-from-bottom-3">
          <div
            className={`px-4 py-3 rounded-2xl border shadow-2xl flex items-center gap-2.5 text-xs sm:text-sm font-medium backdrop-blur-md ${
              toast.type === "success"
                ? "bg-emerald-950/90 border-emerald-500/40 text-emerald-200"
                : "bg-red-950/90 border-red-500/40 text-red-200"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Top Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#020617]/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 shrink-0">
              <BookOpen className="w-4.5 h-4.5 text-white" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-extrabold text-white tracking-tight truncate">
                  Swami Ji
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                  <ShieldCheck className="w-3 h-3" /> Protected
                </span>
              </div>
              <p className="text-[11px] text-slate-400 truncate">
                External Website Blog Publisher • Connected to balajiprimemedia.in
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {adminEmail && (
              <span className="hidden md:inline-block text-xs text-slate-400 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800">
                {adminEmail}
              </span>
            )}
            <Link
              href="/Radhe"
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 transition-colors flex items-center gap-1.5"
            >
              <span>Radhe</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
            </Link>
            <button
              type="button"
              onClick={loadSwamiData}
              disabled={isSyncing}
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 transition-colors cursor-pointer disabled:opacity-50"
              title="Sync data"
            >
              <RefreshCw className={`w-4 h-4 ${isSyncing ? "animate-spin" : ""}`} />
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-xs font-semibold text-red-300 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
              Connected Sites
            </div>
            <div className="text-2xl font-black text-white mt-1">{stats.sites}</div>
          </div>
          <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4">
            <div className="text-[11px] uppercase tracking-wider text-emerald-400 font-semibold">
              Published Posts
            </div>
            <div className="text-2xl font-black text-emerald-300 mt-1">{stats.published}</div>
          </div>
          <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4">
            <div className="text-[11px] uppercase tracking-wider text-amber-400 font-semibold">
              Draft / Manual
            </div>
            <div className="text-2xl font-black text-amber-300 mt-1">{stats.drafts}</div>
          </div>
          <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4">
            <div className="text-[11px] uppercase tracking-wider text-rose-400 font-semibold">
              Failed Attempts
            </div>
            <div className="text-2xl font-black text-rose-300 mt-1">{stats.failed}</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab("compose")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === "compose"
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/25"
                : "bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800"
            }`}
          >
            <PenSquare className="w-4 h-4" />
            <span>Compose &amp; Publish</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("sites")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === "sites"
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/25"
                : "bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800"
            }`}
          >
            <Globe2 className="w-4 h-4" />
            <span>Connected Websites ({allSites.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("history")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === "history"
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/25"
                : "bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800"
            }`}
          >
            <History className="w-4 h-4" />
            <span>Post History ({posts.length})</span>
          </button>
        </div>

        {/* TAB 1: COMPOSE & PUBLISH */}
        {activeTab === "compose" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Editor */}
            <div className="lg:col-span-2 space-y-4">
              <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                    {editingPostId ? "Edit Blog Post" : "New External Blog Post"}
                  </h2>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditorMode("write")}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                        editorMode === "write"
                          ? "bg-indigo-600 text-white"
                          : "bg-slate-800 text-slate-400 hover:text-white"
                      }`}
                    >
                      Write
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditorMode("preview")}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer ${
                        editorMode === "preview"
                          ? "bg-indigo-600 text-white"
                          : "bg-slate-800 text-slate-400 hover:text-white"
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Preview
                    </button>
                    {editingPostId && (
                      <button
                        type="button"
                        onClick={resetComposer}
                        className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer"
                      >
                        + New
                      </button>
                    )}
                  </div>
                </div>

                {editorMode === "write" ? (
                  <>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        Blog Title *
                      </label>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => {
                          const v = e.target.value;
                          setTitle(v);
                          if (!slugTouched) setSlug(toSlug(v));
                        }}
                        placeholder="e.g. Complete Guide to Local SEO in 2026"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                          URL Slug
                        </label>
                        <input
                          type="text"
                          value={slug}
                          onChange={(e) => {
                            setSlugTouched(true);
                            setSlug(toSlug(e.target.value));
                          }}
                          placeholder="complete-guide-to-local-seo"
                          className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                          Category
                        </label>
                        <input
                          type="text"
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          placeholder="SEO & Growth"
                          className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        Excerpt / Meta Description
                      </label>
                      <textarea
                        rows={2}
                        value={excerpt}
                        onChange={(e) => setExcerpt(e.target.value)}
                        placeholder="Short SEO summary (140–160 characters)..."
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 resize-none"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          Blog Content (Plain Text, Markdown headings, or HTML) *
                        </label>
                        <span className="text-[11px] text-slate-500">
                          {content.trim() ? `${content.trim().split(/\s+/).length} words` : "0 words"}
                        </span>
                      </div>
                      <textarea
                        rows={14}
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder={`## Introduction\n\nWrite your article here. Separate paragraphs with a blank line, or paste complete HTML directly...`}
                        className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm leading-relaxed placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 font-sans"
                      />
                    </div>
                  </>
                ) : (
                  <div className="rounded-xl bg-slate-950 border border-slate-800 p-6 space-y-4 min-h-[380px]">
                    {featuredImage && (
                      <img
                        src={featuredImage}
                        alt={title || "Featured"}
                        className="w-full max-h-64 object-cover rounded-xl border border-slate-800"
                      />
                    )}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 font-semibold">
                        {category || "General"}
                      </span>
                      <span>By {author || "Balaji Prime Media"}</span>
                      <span>•</span>
                      <span>Target: {selectedSite.name}</span>
                    </div>
                    <h2 className="text-2xl font-black text-white">
                      {title || "Untitled Blog Post"}
                    </h2>
                    {excerpt && (
                      <p className="text-sm text-slate-400 italic border-l-2 border-indigo-500 pl-3">
                        {excerpt}
                      </p>
                    )}
                    <div className="space-y-3 text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                      {content || "Nothing written yet."}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Publish Sidebar */}
            <div className="space-y-4">
              <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Target Website
                  </h3>
                  <button
                    type="button"
                    onClick={() => setActiveTab("sites")}
                    className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Site
                  </button>
                </div>

                <select
                  value={selectedSiteId}
                  onChange={(e) => setSelectedSiteId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
                >
                  {allSites.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({typeLabel(s.type)})
                    </option>
                  ))}
                </select>

                <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-800 text-xs space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-400">Mode:</span>
                    <span className="font-semibold text-indigo-300">
                      {typeLabel(selectedSite.type)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-400">URL:</span>
                    <span className="font-mono text-slate-200 truncate max-w-[180px]">
                      {selectedSite.siteUrl}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Post Status
                    </label>
                    <select
                      value={statusMode}
                      onChange={(e) => setStatusMode(e.target.value as "publish" | "draft")}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
                    >
                      <option value="publish">Publish Live</option>
                      <option value="draft">Send as Draft</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Author
                    </label>
                    <input
                      type="text"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                    Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    placeholder="seo, digital marketing, guest post"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                    Featured Image URL (optional)
                  </label>
                  <input
                    type="url"
                    value={featuredImage}
                    onChange={(e) => setFeaturedImage(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="pt-2 space-y-2.5">
                  <button
                    type="button"
                    onClick={handlePublish}
                    disabled={isPublishing}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {isPublishing
                        ? "Sending..."
                        : selectedSite.type === "manual"
                        ? "Save Manual Post"
                        : statusMode === "publish"
                        ? "Publish to Website"
                        : "Send Draft to Website"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSaveDraftOrManual("draft")}
                    disabled={isPublishing}
                    className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Draft Locally (Log)</span>
                  </button>
                </div>
              </div>

              {/* Copy / Export Panel for Manual Websites */}
              <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
                  <FileCode2 className="w-4 h-4 text-indigo-400" />
                  <span>Quick Export / Copy</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Agar kisi client website ke paas API nahi hai, to yahan se formatted blog copy karke directly paste kar sakte hain.
                </p>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyFormat("html")}
                    className="py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-[11px] font-semibold text-slate-200 flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3 h-3" /> HTML
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyFormat("markdown")}
                    className="py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-[11px] font-semibold text-slate-200 flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3 h-3" /> MD
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyFormat("json")}
                    className="py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-[11px] font-semibold text-slate-200 flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3 h-3" /> JSON
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CONNECTED WEBSITES */}
        {activeTab === "sites" && (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Add / Edit Site Form */}
            <form
              onSubmit={handleSaveSite}
              className="lg:col-span-2 rounded-2xl bg-slate-900/70 border border-slate-800 p-5 space-y-4 h-fit"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                  {editingSiteId ? "Edit Client Website" : "Connect New Website"}
                </h2>
                {editingSiteId && (
                  <button
                    type="button"
                    onClick={resetSiteForm}
                    className="text-xs text-slate-400 hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Website Name *
                </label>
                <input
                  type="text"
                  required
                  value={siteName}
                  onChange={(e) => setSiteName(e.target.value)}
                  placeholder="e.g. Client News Blog"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Website URL *
                </label>
                <input
                  type="text"
                  required
                  value={siteUrl}
                  onChange={(e) => setSiteUrl(e.target.value)}
                  placeholder="https://clientwebsite.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Publishing Method
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(["wordpress", "webhook", "manual"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSiteType(t)}
                      className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        siteType === t
                          ? "bg-indigo-600 border-indigo-500 text-white"
                          : "bg-slate-950 border-slate-700 text-slate-300 hover:bg-slate-800"
                      }`}
                    >
                      {t === "wordpress" ? "WordPress" : t === "webhook" ? "Webhook" : "Manual"}
                    </button>
                  ))}
                </div>
              </div>

              {siteType === "wordpress" && (
                <>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      WordPress Username *
                    </label>
                    <input
                      type="text"
                      value={siteUsername}
                      onChange={(e) => setSiteUsername(e.target.value)}
                      placeholder="wp-admin username"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Application Password {editingSiteId ? "(leave blank to keep)" : "*"}
                    </label>
                    <input
                      type="password"
                      value={siteSecret}
                      onChange={(e) => setSiteSecret(e.target.value)}
                      placeholder="xxxx xxxx xxxx xxxx"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Custom REST Endpoint (optional)
                    </label>
                    <input
                      type="text"
                      value={siteEndpoint}
                      onChange={(e) => setSiteEndpoint(e.target.value)}
                      placeholder="Default: /wp-json/wp/v2/posts"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 font-mono"
                    />
                  </div>
                </>
              )}

              {siteType === "webhook" && (
                <>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      API / Webhook Endpoint URL *
                    </label>
                    <input
                      type="text"
                      value={siteEndpoint}
                      onChange={(e) => setSiteEndpoint(e.target.value)}
                      placeholder="https://clientwebsite.com/api/blog"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 font-mono"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        Header Name
                      </label>
                      <input
                        type="text"
                        value={siteAuthHeader}
                        onChange={(e) => setSiteAuthHeader(e.target.value)}
                        placeholder="Authorization"
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        Token / Key
                      </label>
                      <input
                        type="password"
                        value={siteSecret}
                        onChange={(e) => setSiteSecret(e.target.value)}
                        placeholder={editingSiteId ? "Keep existing" : "Optional secret"}
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500 font-mono"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Notes (Client contact / guidelines)
                </label>
                <textarea
                  rows={2}
                  value={siteNotes}
                  onChange={(e) => setSiteNotes(e.target.value)}
                  placeholder="Word count rules, niche, owner email..."
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSavingSite}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition-colors cursor-pointer disabled:opacity-50"
              >
                {isSavingSite
                  ? "Saving..."
                  : editingSiteId
                  ? "Update Website"
                  : "Save Website"}
              </button>
            </form>

            {/* Saved Websites List */}
            <div className="lg:col-span-3 space-y-3">
              {allSites.map((site) => (
                <div
                  key={site.id}
                  className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm sm:text-base font-bold text-white truncate">
                        {site.name}
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${
                          site.type === "balaji"
                            ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                            : site.type === "wordpress"
                            ? "bg-sky-500/15 text-sky-300 border-sky-500/30"
                            : site.type === "webhook"
                            ? "bg-violet-500/15 text-violet-300 border-violet-500/30"
                            : "bg-amber-500/15 text-amber-300 border-amber-500/30"
                        }`}
                      >
                        {site.type === "wordpress" && <KeyRound className="w-3 h-3" />}
                        {site.type === "webhook" && <Webhook className="w-3 h-3" />}
                        {typeLabel(site.type)}
                      </span>
                    </div>
                    <a
                      href={site.siteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-indigo-400 hover:underline inline-flex items-center gap-1"
                    >
                      {site.siteUrl}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    {site.notes && (
                      <p className="text-xs text-slate-400">{site.notes}</p>
                    )}
                    {site.type !== "balaji" && site.apiSecret && (
                      <p className="text-[11px] text-emerald-400/90">
                        ✓ API credentials configured
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSiteId(site.id);
                        setActiveTab("compose");
                      }}
                      className="px-3 py-1.5 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/35 border border-indigo-500/40 text-xs font-semibold text-indigo-200 cursor-pointer"
                    >
                      Write Post
                    </button>
                    {site.type !== "balaji" && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleEditSite(site)}
                          className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                          title="Edit site"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteSite(site.id)}
                          className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                          title="Remove site"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: POST HISTORY */}
        {activeTab === "history" && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4 flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={historySearch}
                  onChange={(e) => setHistorySearch(e.target.value)}
                  placeholder="Search by title, website, or category..."
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
                />
              </div>
              <select
                value={historySiteFilter}
                onChange={(e) => setHistorySiteFilter(e.target.value)}
                className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="all">All Websites</option>
                {allSites.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
              <select
                value={historyStatus}
                onChange={(e) => setHistoryStatus(e.target.value)}
                className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="all">All Statuses</option>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
                <option value="manual">Manual</option>
                <option value="failed">Failed</option>
              </select>
            </div>

            {filteredPosts.length === 0 ? (
              <div className="rounded-2xl bg-slate-900/50 border border-dashed border-slate-700 p-12 text-center space-y-2">
                <p className="text-sm font-semibold text-slate-300">No blog posts found yet</p>
                <p className="text-xs text-slate-500">
                  Compose your first post for balajiprimemedia.in or any external client website.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredPosts.map((post) => (
                  <div
                    key={post.id}
                    className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm sm:text-base font-bold text-white">
                          {post.title}
                        </h3>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                            post.status === "published"
                              ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                              : post.status === "failed"
                              ? "bg-rose-500/15 text-rose-300 border-rose-500/30"
                              : "bg-amber-500/15 text-amber-300 border-amber-500/30"
                          }`}
                        >
                          {post.status}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <span className="font-medium text-indigo-300">{post.targetSiteName}</span>
                        <span>•</span>
                        <span>{post.category}</span>
                        <span>•</span>
                        <span>{new Date(post.updatedAt).toLocaleString()}</span>
                      </div>
                      {post.publishedUrl && (
                        <a
                          href={post.publishedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-mono text-emerald-400 hover:underline inline-flex items-center gap-1"
                        >
                          {post.publishedUrl}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {post.errorMessage && (
                        <p className="text-xs text-rose-400">Error: {post.errorMessage}</p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleLoadPostToEditor(post)}
                        className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 cursor-pointer flex items-center gap-1"
                      >
                        <Edit3 className="w-3.5 h-3.5" /> Edit / Retry
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopyFormat("html", post)}
                        className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 cursor-pointer flex items-center gap-1"
                      >
                        <Copy className="w-3.5 h-3.5" /> HTML
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeletePost(post.id)}
                        className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                        title="Delete log"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
