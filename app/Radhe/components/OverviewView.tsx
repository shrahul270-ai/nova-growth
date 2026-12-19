"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Users,
  MessageSquare,
  BookOpen,
  Briefcase,
  Search,
  DollarSign,
  Plus,
  ArrowRight,
  ExternalLink,
  Inbox,
  Sparkles,
  CalendarDays,
} from "lucide-react";
import { LeadItem, PaymentItem, AuditItem, WhatsAppItem } from "../types";
import { AdminViewType } from "./AdminSidebar";
import { getCurrentMonthIST, getISTDateKey, getISTMonthKey, getTodayIST } from "@/lib/dateFilter";

interface OverviewViewProps {
  leads: LeadItem[];
  allLeads: LeadItem[];
  whatsapp: WhatsAppItem[];
  payments: PaymentItem[];
  audits: AuditItem[];
  liveBlogsCount: number;
  liveProjectsCount: number;
  activeFilterLabel: string;
  onNavigate: (view: AdminViewType) => void;
  onOpenAddLeadModal: () => void;
  onOpenAddPaymentModal: () => void;
  onOpenCreateInvoiceModal: () => void;
  currencyRegion: "USD" | "INR" | "GBP" | "AED";
}

export default function OverviewView({
  leads,
  allLeads,
  whatsapp,
  payments,
  audits,
  liveBlogsCount,
  liveProjectsCount,
  activeFilterLabel,
  onNavigate,
  onOpenAddLeadModal,
}: OverviewViewProps) {
  const newInquiriesCount = leads.filter((l) => l.status === "new").length;
  const recentInquiries = leads.slice(0, 8);

  const [todayKey, setTodayKey] = useState("");
  const [monthKey, setMonthKey] = useState("");

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setTodayKey(getTodayIST());
      setMonthKey(getCurrentMonthIST());
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const { todayCount, monthCount } = useMemo(() => {
    if (!todayKey || !monthKey) return { todayCount: 0, monthCount: 0 };
    let tCount = 0;
    let mCount = 0;
    for (const item of allLeads) {
      if (getISTDateKey(item.createdAt) === todayKey) tCount++;
      if (getISTMonthKey(item.createdAt) === monthKey) mCount++;
    }
    return { todayCount: tCount, monthCount: mCount };
  }, [allLeads, todayKey, monthKey]);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Balaji Prime Media Command Center
            </h1>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live Data Only
            </span>
          </div>
          <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">
            Showing real-time synced data for <strong>{activeFilterLabel}</strong> from{" "}
            <Link href="/" target="_blank" className="text-indigo-500 font-semibold hover:underline">
              balajiprimemedia.in
            </Link>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate("blogs")}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-bold text-xs hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
            <span>Post Blog</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate("projects")}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-bold text-xs hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer"
          >
            <Briefcase className="w-3.5 h-3.5 text-blue-500" />
            <span>Post Project</span>
          </button>
          <button
            type="button"
            onClick={onOpenAddLeadModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#4f46e5] hover:bg-indigo-700 text-white font-bold text-xs shadow-xs cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Inquiry</span>
          </button>
        </div>
      </div>

      {/* Live Day & Month Pulse Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="px-4 py-3 rounded-xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs">
          <span className="text-slate-500 dark:text-slate-400 font-semibold flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-emerald-500" />
            <span>Today&apos;s Live Inquiries (IST)</span>
          </span>
          <strong className="text-base font-black text-slate-900 dark:text-white">{todayCount}</strong>
        </div>

        <div className="px-4 py-3 rounded-xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs">
          <span className="text-slate-500 dark:text-slate-400 font-semibold flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-indigo-500" />
            <span>This Month&apos;s Inquiries</span>
          </span>
          <strong className="text-base font-black text-slate-900 dark:text-white">{monthCount}</strong>
        </div>

        <div className="px-4 py-3 rounded-xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs">
          <span className="text-slate-500 dark:text-slate-400 font-semibold flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-blue-500" />
            <span>All-Time Stored Inquiries</span>
          </span>
          <strong className="text-base font-black text-slate-900 dark:text-white">{allLeads.length}</strong>
        </div>
      </div>

      {/* 4 Clean Real-Time Metric Tiles (Synced to Selected Date/Month) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onNavigate("leads")}
          className="text-left p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 hover:border-indigo-400/70 transition-all shadow-xs cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300">
              {newInquiriesCount} New
            </span>
          </div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Filtered Inquiries
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-0.5">
            {leads.length}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center justify-between">
            <span>Forms, quotes, email &amp; chat</span>
            <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("whatsapp")}
          className="text-left p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 hover:border-emerald-400/70 transition-all shadow-xs cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-300">
              Direct Chat
            </span>
          </div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            WhatsApp Conversations
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-0.5">
            {whatsapp.length}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center justify-between">
            <span>Table view + quick templates</span>
            <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("blogs")}
          className="text-left p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 hover:border-blue-400/70 transition-all shadow-xs cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-300">
              Website CMS
            </span>
          </div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Live Blogs &amp; Projects
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-0.5">
            {liveBlogsCount} Blogs • {liveProjectsCount} Projects
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center justify-between">
            <span>Synced to /blog &amp; /projects</span>
            <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("finances")}
          className="text-left p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 hover:border-amber-400/70 transition-all shadow-xs cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-300">
              {audits.length} Audits
            </span>
          </div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Payments &amp; Site Audits
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-0.5">
            {payments.length} Orders
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center justify-between">
            <span>Filtered period totals</span>
            <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </button>
      </div>

      {/* Main Split: Compact Recent Inquiries Table + Quick Website Links */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Inquiries in Selected Period ({activeFilterLabel})
              </h2>
              <p className="text-[11px] text-slate-400">
                100% live records across Contact, Services, Guest Post, Email &amp; WhatsApp
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("leads")}
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              View All ({leads.length}) →
            </button>
          </div>

          {recentInquiries.length === 0 ? (
            <div className="py-12 px-6 text-center">
              <Inbox className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                No live inquiries found for <strong>{activeFilterLabel}</strong>. Try selecting another date, month, or &ldquo;All Time&rdquo;.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50/70 dark:bg-slate-800/50 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-100 dark:border-slate-800">
                  <tr>
                    <th className="py-3 px-5">Client</th>
                    <th className="py-3 px-5">Channel</th>
                    <th className="py-3 px-5">Topic / Service</th>
                    <th className="py-3 px-5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {recentInquiries.map((lead) => (
                    <tr
                      key={lead.id}
                      onClick={() => onNavigate("leads")}
                      className="hover:bg-slate-50/70 dark:hover:bg-slate-800/35 cursor-pointer"
                    >
                      <td className="py-3 px-5">
                        <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                          <span>{lead.countryFlag}</span>
                          <span className="truncate max-w-[150px]">{lead.name}</span>
                        </div>
                        <div className="text-[11px] text-slate-400 truncate max-w-[180px]">
                          {lead.email || lead.phone || lead.sourceUrl || "/"}
                        </div>
                      </td>
                      <td className="py-3 px-5 whitespace-nowrap">
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10.5px] font-bold text-slate-700 dark:text-slate-300">
                          {lead.channelLabel || "Website Form"}
                        </span>
                      </td>
                      <td className="py-3 px-5 max-w-[220px]">
                        <div className="truncate text-slate-700 dark:text-slate-300 font-medium">
                          {lead.service}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate">
                          {lead.date || lead.createdAt.slice(0, 10)} {lead.time ? `• ${lead.time}` : ""}
                        </div>
                      </td>
                      <td className="py-3 px-5 whitespace-nowrap">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            lead.status === "new"
                              ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300"
                              : lead.status === "converted"
                              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                              : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                          }`}
                        >
                          {lead.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Quick CMS & Live Pages Panel */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Quick Website Publishing
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Publish articles &amp; projects straight to your live website:
            </p>
            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={() => onNavigate("blogs")}
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 border border-slate-200/70 dark:border-slate-700 flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-indigo-500" />
                  Manage / Publish Blog Posts
                </span>
                <span>→</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate("projects")}
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 hover:bg-blue-50 dark:hover:bg-blue-950/40 border border-slate-200/70 dark:border-slate-700 flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-blue-500" />
                  Manage / Publish Case Studies
                </span>
                <span>→</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate("audits")}
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 border border-slate-200/70 dark:border-slate-700 flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-emerald-500" />
                  View SEO Audits ({audits.length})
                </span>
                <span>→</span>
              </button>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-2.5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              Live Public Pages
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: "Blog", href: "/blog" },
                { label: "Projects", href: "/projects" },
                { label: "Guest Posting", href: "/guest-posting" },
                { label: "SEO Audit", href: "/audit" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
