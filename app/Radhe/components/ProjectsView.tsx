"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Search,
  Plus,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Trash2,
  Image as ImageIcon,
  FolderKanban,
  Pencil,
  Upload,
  X,
} from "lucide-react";
import type { ProjectItem } from "../types";
import type { CaseStudyData } from "@/app/projects/projectsData";
import { compressImageFile } from "@/lib/imageUpload";
import AdminPagination from "./AdminPagination";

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
  onCountChange?: (count: number) => void;
  globalSearch?: string;
}

export default function ProjectsView({
  projects,
  onOpenCreateProjectModal,
  onCountChange,
  globalSearch = "",
}: ProjectsViewProps) {
  const [activeTab, setActiveTab] = useState<"portfolio" | "sprints">("portfolio");

  // Sprint tab states
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sprintPage, setSprintPage] = useState(1);

  // Portfolio CMS states
  const [publishedProjects, setPublishedProjects] = useState<CaseStudyData[]>([]);
  const [isLoadingPortfolio, setIsLoadingPortfolio] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [portfolioSearch, setPortfolioSearch] = useState("");
  const [portfolioPage, setPortfolioPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
    slug?: string;
  } | null>(null);

  // Form fields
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
        onCountChange?.(data.projects.length);
      }
    } catch (err) {
      console.error("Failed to fetch published projects:", err);
    } finally {
      setIsLoadingPortfolio(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/content/projects", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (active && data?.success && Array.isArray(data.projects)) {
          setPublishedProjects(data.projects);
          onCountChange?.(data.projects.length);
        }
      })
      .catch((err) => console.error("Failed to fetch published projects:", err))
      .finally(() => {
        if (active) setIsLoadingPortfolio(false);
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const resetForm = () => {
    setEditingProjectId(null);
    setTitle("");
    setCustomSlug("");
    setSlugManuallyEdited(false);
    setClient("");
    setCountry("India / Global");
    setCategory("Full-Stack & Growth Engineering");
    setCategoryGroup("ecommerce");
    setStat("+312%");
    setStatLabel("Organic Revenue");
    setTimeline("8 Weeks");
    setCoverImage("/images/projects/fashion-brand.jpg");
    setOverview("");
    setChallengeInput("");
    setSolutionInput("");
    setDeliverablesInput("Next.js Storefront, Technical SEO, Conversion UI");
    setTechInput("Next.js, TypeScript, Tailwind CSS, PostgreSQL");
    setTestimonialQuote("");
  };

  const openNewComposer = () => {
    resetForm();
    setStatusMessage(null);
    setIsComposerOpen(true);
  };

  const openEditComposer = (proj: CaseStudyData) => {
    setEditingProjectId(proj.id);
    setTitle(proj.title);
    setCustomSlug(proj.id);
    setSlugManuallyEdited(true);
    setClient(proj.client || "");
    setCountry(proj.country || "India / Global");
    setCategory(proj.category || "Full-Stack & Growth Engineering");
    setCategoryGroup((proj.categoryGroup as "ecommerce" | "mobile" | "seo" | "saas") || "ecommerce");
    setStat(proj.stat || "+240%");
    setStatLabel(proj.statLabel || "Growth Impact");
    setTimeline(proj.timeline || "8 Weeks");
    setCoverImage(proj.coverImage || "/images/projects/fashion-brand.jpg");
    setOverview(proj.overview || "");
    setChallengeInput(proj.challenge?.points?.join("\n") || "");
    setSolutionInput(proj.solution?.keyPoints?.join("\n") || "");
    setDeliverablesInput(proj.deliverables?.join(", ") || "");
    setTechInput(proj.tech?.join(", ") || "");
    setTestimonialQuote(proj.testimonial?.quote || "");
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
          id: editingProjectId || customSlug.trim() || slugify(title),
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
        text: editingProjectId
          ? `Updated "${data.project.title}" on /projects!`
          : `Project "${data.project.title}" is now live on /projects!`,
        slug: data.project.id,
      });

      setIsComposerOpen(false);
      resetForm();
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
        const next = publishedProjects.filter((p) => p.id !== id);
        setPublishedProjects(next);
        onCountChange?.(next.length);
        setStatusMessage({
          type: "success",
          text: `Removed "${projectTitle}" from published projects.`,
        });
      }
    } catch (err) {
      console.error("Delete project error:", err);
    }
  };

  const effectivePortfolioSearch = (portfolioSearch || globalSearch).trim().toLowerCase();
  const filteredPortfolio = useMemo(() => {
    if (!effectivePortfolioSearch) return publishedProjects;
    return publishedProjects.filter(
      (p) =>
        p.title.toLowerCase().includes(effectivePortfolioSearch) ||
        p.client.toLowerCase().includes(effectivePortfolioSearch) ||
        p.category.toLowerCase().includes(effectivePortfolioSearch) ||
        p.id.toLowerCase().includes(effectivePortfolioSearch)
    );
  }, [publishedProjects, effectivePortfolioSearch]);

  const effectiveSprintSearch = (searchTerm || globalSearch).trim().toLowerCase();
  const filteredSprints = useMemo(() => {
    return projects.filter((p) => {
      const matchesStatus = statusFilter === "all" || p.status === statusFilter;
      if (!matchesStatus) return false;
      if (!effectiveSprintSearch) return true;
      return (
        p.name.toLowerCase().includes(effectiveSprintSearch) ||
        p.clientName.toLowerCase().includes(effectiveSprintSearch) ||
        p.domain.toLowerCase().includes(effectiveSprintSearch) ||
        p.category.toLowerCase().includes(effectiveSprintSearch)
      );
    });
  }, [projects, effectiveSprintSearch, statusFilter]);

  const portfolioTotalPages = Math.max(1, Math.ceil(filteredPortfolio.length / pageSize));
  const safePortfolioPage = Math.min(portfolioPage, portfolioTotalPages);
  const paginatedPortfolio = useMemo(() => {
    const start = (safePortfolioPage - 1) * pageSize;
    return filteredPortfolio.slice(start, start + pageSize);
  }, [filteredPortfolio, safePortfolioPage, pageSize]);

  const sprintTotalPages = Math.max(1, Math.ceil(filteredSprints.length / pageSize));
  const safeSprintPage = Math.min(sprintPage, sprintTotalPages);
  const paginatedSprints = useMemo(() => {
    const start = (safeSprintPage - 1) * pageSize;
    return filteredSprints.slice(start, start + pageSize);
  }, [filteredSprints, safeSprintPage, pageSize]);

  return (
    <div className="space-y-5 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Projects &amp; Case Studies Manager
            </h1>
            <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
              {publishedProjects.length} Published
            </span>
          </div>
          <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">
            Publish portfolio projects directly to{" "}
            <Link href="/projects" target="_blank" className="text-indigo-500 font-semibold hover:underline">
              balajiprimemedia.in/projects
            </Link>{" "}
            or track internal delivery sprints.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Link
            href="/projects"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-bold text-xs hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open Live /projects</span>
          </Link>
          {activeTab === "portfolio" ? (
            <button
              type="button"
              onClick={openNewComposer}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#4f46e5] text-white font-bold text-xs hover:bg-indigo-700 transition-all shadow-sm cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Project Case Study</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenCreateProjectModal}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#4f46e5] text-white font-bold text-xs hover:bg-indigo-700 transition-all shadow-sm cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>New Client Sprint</span>
            </button>
          )}
        </div>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="inline-flex flex-wrap p-1 rounded-xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 shadow-xs gap-1">
        <button
          type="button"
          onClick={() => setActiveTab("portfolio")}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            activeTab === "portfolio"
              ? "bg-[#4f46e5] text-white"
              : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          <FolderKanban className="w-3.5 h-3.5" />
          <span>Website Portfolio (/projects)</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("sprints")}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            activeTab === "sprints"
              ? "bg-[#4f46e5] text-white"
              : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          <Briefcase className="w-3.5 h-3.5" />
          <span>Client Sprints ({projects.length})</span>
        </button>
      </div>

      {activeTab === "portfolio" ? (
        <div className="space-y-4">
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
                  href={`/projects/${statusMessage.slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 w-fit"
                >
                  <span>Open Live Project</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              )}
            </div>
          )}

          {/* Search Bar */}
          <div className="p-3.5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
              <input
                type="text"
                value={portfolioSearch}
                onChange={(e) => {
                  setPortfolioSearch(e.target.value);
                  setPortfolioPage(1);
                }}
                placeholder="Search project title, client, category..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/90 text-xs text-slate-900 dark:text-white border border-slate-200/80 dark:border-slate-700 focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <span className="text-xs text-slate-400 font-medium">
              Projects added here automatically appear on /projects &amp; /projects/[slug]
            </span>
          </div>

          {/* Clean Paginated Portfolio Table */}
          <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
            {isLoadingPortfolio ? (
              <div className="py-12 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Loading published projects...</span>
              </div>
            ) : paginatedPortfolio.length === 0 ? (
              <div className="py-14 px-6 text-center">
                <FolderKanban className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-2.5" />
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  No custom project case studies published yet
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-4">
                  Click &ldquo;Add Project Case Study&rdquo; to publish a new portfolio showcase directly onto your website.
                </p>
                <button
                  type="button"
                  onClick={openNewComposer}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#4f46e5] text-white text-xs font-bold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add First Project</span>
                </button>
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-[10px] uppercase font-extrabold tracking-wider text-slate-400">
                      <tr>
                        <th className="py-3.5 px-5">Project</th>
                        <th className="py-3.5 px-5">Client &amp; Region</th>
                        <th className="py-3.5 px-5">Key Metric</th>
                        <th className="py-3.5 px-5">Category</th>
                        <th className="py-3.5 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {paginatedPortfolio.map((proj) => (
                        <tr
                          key={proj.id}
                          className="hover:bg-slate-50/80 dark:hover:bg-slate-800/35 transition-colors"
                        >
                          <td className="py-3.5 px-5">
                            <div className="flex items-center gap-3">
                              <img
                                src={proj.coverImage || "/images/projects/fashion-brand.jpg"}
                                alt={proj.title}
                                className="w-12 h-9 rounded-lg object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                              />
                              <div className="min-w-0">
                                <div className="font-bold text-slate-900 dark:text-white truncate max-w-[260px]">
                                  {proj.title}
                                </div>
                                <div className="text-[11px] font-mono text-slate-400 truncate max-w-[260px]">
                                  /projects/{proj.id}
                                </div>
                              </div>
                            </div>
                          </td>

                          <td className="py-3.5 px-5 whitespace-nowrap">
                            <div className="font-semibold text-slate-800 dark:text-slate-200">
                              {proj.client}
                            </div>
                            <div className="text-[11px] text-slate-400">{proj.country}</div>
                          </td>

                          <td className="py-3.5 px-5 whitespace-nowrap">
                            <span className="font-black text-emerald-600 dark:text-emerald-400">
                              {proj.stat}
                            </span>{" "}
                            <span className="text-slate-400 text-[11px]">{proj.statLabel}</span>
                          </td>

                          <td className="py-3.5 px-5 whitespace-nowrap">
                            <span className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold text-[11px]">
                              {proj.category}
                            </span>
                          </td>

                          <td className="py-3.5 px-5 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              <Link
                                href={`/projects/${proj.id}`}
                                target="_blank"
                                title="View Live Project"
                                className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-indigo-600"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </Link>
                              <button
                                type="button"
                                onClick={() => openEditComposer(proj)}
                                title="Edit Project"
                                className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 cursor-pointer"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeletePortfolioProject(proj.id, proj.title)}
                                title="Delete Project"
                                className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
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
                  totalItems={filteredPortfolio.length}
                  currentPage={safePortfolioPage}
                  pageSize={pageSize}
                  onPageChange={setPortfolioPage}
                  onPageSizeChange={setPageSize}
                  itemLabel="projects"
                />
              </>
            )}
          </div>
        </div>
      ) : (
        /* Internal Sprints Table */
        <div className="space-y-4">
          <div className="p-3.5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setSprintPage(1);
                }}
                placeholder="Search project, client, domain..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/90 text-xs text-slate-900 dark:text-white border border-slate-200/80 dark:border-slate-700 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto">
              {["all", "Active", "Planning", "In Review", "Completed"].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    setStatusFilter(st);
                    setSprintPage(1);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer ${
                    statusFilter === st
                      ? "bg-[#4f46e5] text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {st === "all" ? "All Sprints" : st}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
            {paginatedSprints.length === 0 ? (
              <div className="py-14 text-center text-xs text-slate-500">
                No active internal client sprints tracked right now.
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-[10px] uppercase font-extrabold tracking-wider text-slate-400">
                      <tr>
                        <th className="py-3.5 px-5">Sprint &amp; Client</th>
                        <th className="py-3.5 px-5">Category &amp; Domain</th>
                        <th className="py-3.5 px-5">Budget</th>
                        <th className="py-3.5 px-5">Progress</th>
                        <th className="py-3.5 px-5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {paginatedSprints.map((proj) => (
                        <tr key={proj.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/35">
                          <td className="py-3.5 px-5">
                            <div className="font-bold text-slate-900 dark:text-white">{proj.name}</div>
                            <div className="text-[11px] text-slate-400">{proj.clientName}</div>
                          </td>
                          <td className="py-3.5 px-5">
                            <div className="font-semibold text-slate-700 dark:text-slate-300">{proj.category}</div>
                            <div className="text-[11px] font-mono text-slate-400">{proj.domain}</div>
                          </td>
                          <td className="py-3.5 px-5 font-bold text-slate-900 dark:text-white whitespace-nowrap">
                            {proj.budget}
                          </td>
                          <td className="py-3.5 px-5 w-40">
                            <div className="flex items-center gap-2">
                              <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-[#4f46e5] rounded-full"
                                  style={{ width: `${proj.progress}%` }}
                                />
                              </div>
                              <span className="font-bold text-[11px] text-slate-600 dark:text-slate-300">
                                {proj.progress}%
                              </span>
                            </div>
                          </td>
                          <td className="py-3.5 px-5 whitespace-nowrap">
                            <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 font-bold text-[11px] text-slate-700 dark:text-slate-300">
                              {proj.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <AdminPagination
                  totalItems={filteredSprints.length}
                  currentPage={safeSprintPage}
                  pageSize={pageSize}
                  onPageChange={setSprintPage}
                  onPageSizeChange={setPageSize}
                  itemLabel="sprints"
                />
              </>
            )}
          </div>
        </div>
      )}

      {/* Slide-Over Project Composer Modal */}
      {isComposerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex justify-end"
          onClick={() => setIsComposerOpen(false)}
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handlePublishProject}
            className="w-full max-w-2xl bg-white dark:bg-[#0f172a] h-full border-l border-slate-200 dark:border-slate-800 shadow-2xl overflow-y-auto p-6 space-y-5 animate-in slide-in-from-right duration-200"
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {editingProjectId ? "Edit Project Case Study" : "Publish New Project Case Study"}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Saved in Neon Postgres and displayed immediately on /projects &amp; /projects/[slug].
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
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="e.g., D2C Storefront — +285% Organic Conversions"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                  URL Slug (/projects/...)
                </label>
                <input
                  type="text"
                  value={customSlug}
                  disabled={Boolean(editingProjectId)}
                  onChange={(e) => {
                    setSlugManuallyEdited(true);
                    setCustomSlug(slugify(e.target.value));
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs font-mono text-slate-900 dark:text-white disabled:opacity-60"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                  Category Group
                </label>
                <select
                  value={categoryGroup}
                  onChange={(e) => setCategoryGroup(e.target.value as "ecommerce" | "mobile" | "seo" | "saas")}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white"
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
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                    Region
                  </label>
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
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
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                  Category Label
                </label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                    Key Result
                  </label>
                  <input
                    type="text"
                    value={stat}
                    onChange={(e) => setStat(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                    Result Label
                  </label>
                  <input
                    type="text"
                    value={statLabel}
                    onChange={(e) => setStatLabel(e.target.value)}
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
                  {PROJECT_IMAGE_PRESETS.map((preset) => (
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
                  Project Overview *
                </label>
                <textarea
                  rows={3}
                  required
                  value={overview}
                  onChange={(e) => setOverview(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                  Challenges (one per line)
                </label>
                <textarea
                  rows={3}
                  value={challengeInput}
                  onChange={(e) => setChallengeInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                  Solutions (one per line)
                </label>
                <textarea
                  rows={3}
                  value={solutionInput}
                  onChange={(e) => setSolutionInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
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
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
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
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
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
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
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
                    <FolderKanban className="w-4 h-4" />
                    <span>{editingProjectId ? "Update Project" : "Publish to /projects"}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
