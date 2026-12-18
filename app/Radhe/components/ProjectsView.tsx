"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Search,
  Plus,
  ExternalLink,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Loader2,
  Trash2,
  Image as ImageIcon,
  FolderKanban,
} from "lucide-react";
import type { ProjectItem } from "../types";
import type { CaseStudyData } from "@/app/projects/projectsData";

const PROJECT_IMAGE_PRESETS = [
  { label: "D2C Fashion", url: "/images/projects/fashion-brand.jpg" },
  { label: "Fitness App", url: "/images/projects/fitness-app.jpg" },
  { label: "Local Growth", url: "/images/projects/local-growth.jpg" },
  { label: "SaaS Analytics", url: "/images/projects/saas-analytics.jpg" },
  { label: "Real Estate", url: "/images/projects/real-estate.jpg" },
  { label: "FinTech App", url: "/images/projects/fintech-app.jpg" },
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

interface ProjectsViewProps {
  projects: ProjectItem[];
  onOpenCreateProjectModal: () => void;
}

export default function ProjectsView({
  projects,
  onOpenCreateProjectModal,
}: ProjectsViewProps) {
  const [activeTab, setActiveTab] = useState<"portfolio" | "sprints">("portfolio");

  // Sprint tab states
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // Website Portfolio (/projects) states
  const [publishedProjects, setPublishedProjects] = useState<CaseStudyData[]>([]);
  const [isLoadingPortfolio, setIsLoadingPortfolio] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showComposer, setShowComposer] = useState(true);
  const [portfolioSearch, setPortfolioSearch] = useState("");
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
    slug?: string;
  } | null>(null);

  // Portfolio Form fields
  const [title, setTitle] = useState("");
  const [customSlug, setCustomSlug] = useState("");
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [client, setClient] = useState("");
  const [country, setCountry] = useState("India / Global");
  const [category, setCategory] = useState("Full-Stack & Growth Engineering");
  const [categoryGroup, setCategoryGroup] = useState<"ecommerce" | "mobile" | "seo" | "saas">("ecommerce");
  const [stat, setStat] = useState("+312%");
  const [statLabel, setStatLabel] = useState("Organic Revenue");
  const [timeline, setTimeline] = useState("8 Weeks");
  const [coverImage, setCoverImage] = useState("/images/projects/fashion-brand.jpg");
  const [overview, setOverview] = useState("");
  const [challengeInput, setChallengeInput] = useState("");
  const [solutionInput, setSolutionInput] = useState("");
  const [deliverablesInput, setDeliverablesInput] = useState("Next.js Storefront, Technical SEO, Conversion UI");
  const [techInput, setTechInput] = useState("Next.js, TypeScript, Tailwind CSS, PostgreSQL");
  const [testimonialQuote, setTestimonialQuote] = useState("");

  const loadPortfolioProjects = async () => {
    setIsLoadingPortfolio(true);
    try {
      const res = await fetch("/api/content/projects", { cache: "no-store" });
      const data = await res.json();
      if (data.success && Array.isArray(data.projects)) {
        setPublishedProjects(data.projects);
      }
    } catch (err) {
      console.error("Failed to fetch published projects:", err);
    } finally {
      setIsLoadingPortfolio(false);
    }
  };

  useEffect(() => {
    loadPortfolioProjects();
  }, []);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugManuallyEdited) {
      setCustomSlug(slugify(val));
    }
  };

  const handlePublishProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!title.trim() || !overview.trim()) {
      setStatusMessage({
        type: "error",
        text: "Please enter both a Project Title and Project Overview.",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/content/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: customSlug.trim() || slugify(title),
          title: title.trim(),
          shortTitle: title.trim().split("—")[0]?.trim() || title.trim(),
          client: client.trim() || "Enterprise Client",
          country: country.trim() || "India / Global",
          category: category.trim(),
          categoryGroup,
          stat: stat.trim() || "+240%",
          statLabel: statLabel.trim() || "Growth Impact",
          heroMetric: `${stat.trim() || "+240%"} ${statLabel.trim() || "Growth Impact"}`,
          timeline: timeline.trim() || "8 Weeks",
          coverImage: coverImage.trim() || "/images/projects/fashion-brand.jpg",
          overview: overview.trim(),
          challengePoints: challengeInput
            .split(/\n/)
            .map((s) => s.replace(/^[-•*]\s*/, "").trim())
            .filter(Boolean),
          solutionPoints: solutionInput
            .split(/\n/)
            .map((s) => s.replace(/^[-•*]\s*/, "").trim())
            .filter(Boolean),
          deliverables: deliverablesInput
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          tech: techInput
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          testimonialQuote: testimonialQuote.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatusMessage({
          type: "error",
          text: data.error || "Failed to submit project. Please verify your admin session.",
        });
        return;
      }

      setStatusMessage({
        type: "success",
        text: `Project "${data.project.title}" is now live on the /projects page!`,
        slug: data.project.id,
      });

      setTitle("");
      setCustomSlug("");
      setSlugManuallyEdited(false);
      setClient("");
      setOverview("");
      setChallengeInput("");
      setSolutionInput("");
      setTestimonialQuote("");
      await loadPortfolioProjects();
    } catch (err) {
      console.error("Project publish error:", err);
      setStatusMessage({
        type: "error",
        text: "Network error while submitting project.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeletePortfolioProject = async (id: string, projectTitle: string) => {
    try {
      const res = await fetch(`/api/content/projects?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setPublishedProjects((prev) => prev.filter((p) => p.id !== id));
        setStatusMessage({
          type: "success",
          text: `Removed "${projectTitle}" from published projects.`,
        });
      }
    } catch (err) {
      console.error("Delete project error:", err);
    }
  };

  const filteredPortfolio = publishedProjects.filter(
    (p) =>
      p.title.toLowerCase().includes(portfolioSearch.toLowerCase()) ||
      p.client.toLowerCase().includes(portfolioSearch.toLowerCase()) ||
      p.category.toLowerCase().includes(portfolioSearch.toLowerCase())
  );

  const filteredProjects = projects.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.domain.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "all" || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Projects &amp; Portfolio Publisher
            </h1>
            <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
              {publishedProjects.length} Live /projects Cases
            </span>
          </div>
          <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">
            Submit case studies directly to <Link href="/projects" target="_blank" className="text-indigo-500 font-semibold hover:underline">/projects</Link> or manage internal delivery sprints.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <Link
            href="/projects"
            target="_blank"
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-[12px] hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View /projects Page</span>
          </Link>
          {activeTab === "portfolio" ? (
            <button
              type="button"
              onClick={() => setShowComposer((prev) => !prev)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#4f46e5] text-white font-bold text-[13px] hover:bg-indigo-700 transition-all shadow-[0_10px_15px_-3px_rgba(79,70,229,0.35)] active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>{showComposer ? "Hide Form" : "Submit New Project"}</span>
            </button>
          ) : (
            <button
              onClick={onOpenCreateProjectModal}
              className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#4f46e5] text-white font-bold text-[13px] hover:bg-indigo-700 transition-all shadow-[0_10px_15px_-3px_rgba(79,70,229,0.35)] active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>+ New Sprint</span>
            </button>
          )}
        </div>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="inline-flex flex-wrap w-full sm:w-fit p-1.5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 shadow-sm gap-1">
        <button
          type="button"
          onClick={() => setActiveTab("portfolio")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === "portfolio"
              ? "bg-[#4f46e5] text-white shadow-sm"
              : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          <FolderKanban className="w-3.5 h-3.5" />
          <span>Website Case Studies (/projects)</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("sprints")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === "sprints"
              ? "bg-[#4f46e5] text-white shadow-sm"
              : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          <Briefcase className="w-3.5 h-3.5" />
          <span>Internal Client Sprints ({projects.length})</span>
        </button>
      </div>

      {activeTab === "portfolio" ? (
        <div className="space-y-6">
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
                  href={`/projects/${statusMessage.slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors w-fit"
                >
                  <span>Open Live Project</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              )}
            </div>
          )}

          {/* Project Submission Form */}
          {showComposer && (
            <form
              onSubmit={handlePublishProject}
              className="bg-white dark:bg-[#0f172a] rounded-[28px] border border-slate-200/80 dark:border-slate-800 p-5 sm:p-7 shadow-sm space-y-5"
            >
              <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div className="w-9 h-9 rounded-xl bg-indigo-500/15 text-indigo-500 flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Submit New Project Case Study
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Saved in Neon Postgres and displayed immediately on /projects &amp; /projects/[slug]
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="e.g., D2C Ayurvedic Storefront — +285% Organic Conversions in 90 Days"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                    URL Slug (/projects/...)
                  </label>
                  <input
                    type="text"
                    value={customSlug}
                    onChange={(e) => {
                      setSlugManuallyEdited(true);
                      setCustomSlug(slugify(e.target.value));
                    }}
                    placeholder="auto-generated-slug"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm font-mono text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                    Category Group (Filter Tab on /projects)
                  </label>
                  <select
                    value={categoryGroup}
                    onChange={(e) => setCategoryGroup(e.target.value as any)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                  >
                    <option value="ecommerce">Web &amp; D2C E-Commerce</option>
                    <option value="mobile">Mobile Apps</option>
                    <option value="seo">AI SEO &amp; Growth</option>
                    <option value="saas">SaaS &amp; FinTech</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                    Client / Brand Name
                  </label>
                  <input
                    type="text"
                    value={client}
                    onChange={(e) => setClient(e.target.value)}
                    placeholder="e.g., VedaLux Naturals"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                      Region / Country
                    </label>
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                      Timeline
                    </label>
                    <input
                      type="text"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      placeholder="8 Weeks"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                    Display Category Label
                  </label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="Full-Stack & Growth Engineering"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                      Key Result Stat
                    </label>
                    <input
                      type="text"
                      value={stat}
                      onChange={(e) => setStat(e.target.value)}
                      placeholder="+312%"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                      Stat Label
                    </label>
                    <input
                      type="text"
                      value={statLabel}
                      onChange={(e) => setStatLabel(e.target.value)}
                      placeholder="Organic Revenue"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                    Project Cover Image URL (or preset)
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <div className="relative flex-1">
                      <ImageIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                      <input
                        type="text"
                        value={coverImage}
                        onChange={(e) => setCoverImage(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {PROJECT_IMAGE_PRESETS.map((preset) => (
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
                    Project Overview *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={overview}
                    onChange={(e) => setOverview(e.target.value)}
                    placeholder="Describe the project scope, client goals, and business outcome..."
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                    Key Challenges (one per line, optional)
                  </label>
                  <textarea
                    rows={3}
                    value={challengeInput}
                    onChange={(e) => setChallengeInput(e.target.value)}
                    placeholder={"Slow mobile checkout speed\nLow organic visibility for core keywords"}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                    Implemented Solutions (one per line, optional)
                  </label>
                  <textarea
                    rows={3}
                    value={solutionInput}
                    onChange={(e) => setSolutionInput(e.target.value)}
                    placeholder={"Built fast Next.js frontend with edge caching\nImplemented schema & GEO search architecture"}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                    Deliverables (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={deliverablesInput}
                    onChange={(e) => setDeliverablesInput(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                    Tech Stack (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                    Client Testimonial Quote (optional)
                  </label>
                  <input
                    type="text"
                    value={testimonialQuote}
                    onChange={(e) => setTestimonialQuote(e.target.value)}
                    placeholder="Balaji Prime Media tripled our organic pipeline in 90 days..."
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#4f46e5] hover:bg-indigo-700 disabled:opacity-60 text-white font-bold text-[13px] transition-all shadow-lg shadow-indigo-500/25 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Publishing Project...</span>
                    </>
                  ) : (
                    <>
                      <Briefcase className="w-4 h-4" />
                      <span>Submit &amp; Publish to /projects</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* Published DB Projects List */}
          <div className="p-4 rounded-3xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-indigo-500" />
                <span>Admin-Submitted Website Projects ({filteredPortfolio.length})</span>
              </h3>
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
                <input
                  type="text"
                  value={portfolioSearch}
                  onChange={(e) => setPortfolioSearch(e.target.value)}
                  placeholder="Search submitted projects..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/80 text-xs text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 focus:outline-none"
                />
              </div>
            </div>

            {isLoadingPortfolio ? (
              <div className="py-10 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Loading published projects...</span>
              </div>
            ) : filteredPortfolio.length === 0 ? (
              <div className="py-10 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  No custom website projects submitted from Admin yet. Submit one above to show it live on /projects!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredPortfolio.map((proj) => (
                  <div
                    key={proj.id}
                    className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-32 w-full bg-slate-200 dark:bg-slate-800 overflow-hidden relative">
                        <img
                          src={proj.coverImage || "/images/projects/fashion-brand.jpg"}
                          alt={proj.title}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-600 text-white">
                          {proj.stat} {proj.statLabel}
                        </span>
                      </div>
                      <div className="p-4">
                        <div className="text-[11px] font-mono text-slate-400 mb-1">
                          {proj.client} • {proj.timeline}
                        </div>
                        <h4 className="text-sm font-extrabold text-slate-900 dark:text-white line-clamp-2">
                          {proj.title}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1.5">
                          {proj.overview}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 py-3 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-2">
                      <Link
                        href={`/projects/${proj.id}`}
                        target="_blank"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                      >
                        <span>Preview</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDeletePortfolioProject(proj.id, proj.title)}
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
      ) : (
        <div className="space-y-6">
          {/* Filter and Search Bar */}
          <div className="p-3.5 sm:p-4 rounded-3xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search project, client, domain..."
                className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800/90 rounded-xl text-[13px] text-slate-900 dark:text-white placeholder-slate-400 border border-slate-200/60 dark:border-slate-700 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
              {["all", "Active", "In Review", "Planning", "Completed"].map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-xl text-[12px] font-bold transition-all whitespace-nowrap ${
                    statusFilter === st
                      ? "bg-[#4f46e5] text-white"
                      : "bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200/60 dark:border-slate-700/60"
                  }`}
                >
                  {st === "all" ? "All Sprints" : st}
                </button>
              ))}
            </div>
          </div>

          {/* Sprints Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredProjects.map((prj) => (
              <div
                key={prj.id}
                className="bg-white dark:bg-[#0f172a] rounded-[28px] sm:rounded-[36px] border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      {prj.category}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                        prj.status === "Active"
                          ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400"
                          : prj.status === "In Review"
                          ? "bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400"
                          : prj.status === "Completed"
                          ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400"
                          : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                      }`}
                    >
                      {prj.status}
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white mt-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {prj.name}
                  </h3>
                  <p className="text-[12px] text-slate-400 mt-0.5">
                    Client: <strong className="text-slate-700 dark:text-slate-300">{prj.clientName}</strong>
                  </p>

                  {prj.domain && (
                    <a
                      href={`https://${prj.domain.replace("https://", "")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 text-[11px] font-bold text-indigo-500 hover:underline flex items-center gap-1"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>{prj.domain}</span>
                    </a>
                  )}

                  <div className="my-4">
                    <div className="flex justify-between text-[11px] font-bold mb-1.5">
                      <span className="text-slate-400">Sprint Progress</span>
                      <span className="text-indigo-600 dark:text-indigo-400">{prj.progress}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        style={{ width: `${prj.progress}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-indigo-600 transition-all duration-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 text-[12px]">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Scope Budget</span>
                      <span className="font-black text-slate-900 dark:text-white">{prj.budget}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Timeline</span>
                      <span className="font-bold text-amber-600 dark:text-amber-400">{prj.timeline}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] font-bold text-slate-400">
                  <span>Started {prj.createdAt}</span>
                  <span className="flex items-center gap-1 text-emerald-500">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>{prj.progress === 100 ? "Completed" : "In Delivery"}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
