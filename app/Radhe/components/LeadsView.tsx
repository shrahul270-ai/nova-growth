"use client";

import React, { useState, useMemo } from "react";
import {
  Search,
  Download,
  Plus,
  Mail,
  MessageSquare,
  Globe,
  FileText,
  X,
  Trash2,
  Inbox,
  MapPin,
  Clock,
} from "lucide-react";
import { LeadItem } from "../types";
import AdminPagination from "./AdminPagination";

interface LeadsViewProps {
  leads: LeadItem[];
  onOpenAddLeadModal: () => void;
  onOpenCreateInvoiceWithLead: (lead: LeadItem) => void;
  onUpdateLeadStatus: (leadId: string, newStatus: LeadItem["status"], rawCollection?: "leads" | "interactions") => void;
  onDeleteLead?: (leadId: string, rawCollection?: "leads" | "interactions") => void;
  onExportExcel: () => void;
  globalSearch?: string;
}

const CHANNEL_BADGE_MAP: Record<string, string> = {
  form: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800",
  whatsapp: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800",
  guest_post: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800",
  email: "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800",
  voice_chat: "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800",
  audit: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800",
  account: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
};

export default function LeadsView({
  leads,
  onOpenAddLeadModal,
  onOpenCreateInvoiceWithLead,
  onUpdateLeadStatus,
  onDeleteLead,
  onExportExcel,
  globalSearch = "",
}: LeadsViewProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [channelFilter, setChannelFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | LeadItem["status"]>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedLead, setSelectedLead] = useState<LeadItem | null>(null);

  const effectiveSearch = (searchTerm || globalSearch).trim().toLowerCase();

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const matchesStatus = statusFilter === "all" || lead.status === statusFilter;
      if (!matchesStatus) return false;

      if (channelFilter !== "all") {
        const ch = lead.channel || "form";
        if (channelFilter === "email_chat") {
          if (ch !== "email" && ch !== "voice_chat" && ch !== "account") return false;
        } else if (ch !== channelFilter) {
          return false;
        }
      }

      if (!effectiveSearch) return true;
      return (
        lead.name.toLowerCase().includes(effectiveSearch) ||
        lead.email.toLowerCase().includes(effectiveSearch) ||
        lead.phone.toLowerCase().includes(effectiveSearch) ||
        lead.country.toLowerCase().includes(effectiveSearch) ||
        lead.service.toLowerCase().includes(effectiveSearch) ||
        lead.message.toLowerCase().includes(effectiveSearch) ||
        (lead.sourceUrl && lead.sourceUrl.toLowerCase().includes(effectiveSearch)) ||
        (lead.website && lead.website.toLowerCase().includes(effectiveSearch))
      );
    });
  }, [leads, effectiveSearch, statusFilter, channelFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredLeads.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedLeads = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredLeads.slice(start, start + pageSize);
  }, [filteredLeads, safePage, pageSize]);

  return (
    <div className="space-y-5 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              All Website Inquiries &amp; Leads
            </h1>
            <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
              {leads.length} Total
            </span>
          </div>
          <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">
            Unified inbox for Contact forms, Service quotes, Guest Posting, WhatsApp, Direct Email, and AI chat inquiries.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onExportExcel}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 font-bold text-xs hover:bg-emerald-100 transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Excel</span>
          </button>

          <button
            type="button"
            onClick={onOpenAddLeadModal}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#4f46e5] text-white font-bold text-xs hover:bg-indigo-700 transition-all shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Inquiry</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-3.5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Search */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search name, email, phone, service, page..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800/90 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 border border-slate-200/80 dark:border-slate-700 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          {/* Channel Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {[
              { id: "all", label: "All Sources" },
              { id: "form", label: "Forms & Quotes" },
              { id: "whatsapp", label: "WhatsApp" },
              { id: "guest_post", label: "Guest Posting" },
              { id: "email_chat", label: "Email & Chat" },
            ].map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setChannelFilter(ch.id);
                  setCurrentPage(1);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  channelFilter === ch.id
                    ? "bg-[#4f46e5] text-white shadow-xs"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {ch.label}
              </button>
            ))}
          </div>
        </div>

        {/* Status Filter Strip */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800/80">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">
            Status:
          </span>
          {[
            { id: "all", label: "All", count: leads.length },
            { id: "new", label: "New", count: leads.filter((l) => l.status === "new").length },
            { id: "contacted", label: "Contacted", count: leads.filter((l) => l.status === "contacted").length },
            { id: "converted", label: "Converted", count: leads.filter((l) => l.status === "converted").length },
            { id: "closed", label: "Closed", count: leads.filter((l) => l.status === "closed").length },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setStatusFilter(tab.id as "all" | LeadItem["status"]);
                setCurrentPage(1);
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                statusFilter === tab.id
                  ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900"
                  : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {/* Scalable Paginated Table */}
      <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
        {paginatedLeads.length === 0 ? (
          <div className="py-14 px-6 text-center">
            <Inbox className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-2.5" />
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
              No inquiries match your filter
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
              All contact forms, service quotes, guest posting requests, email clicks, and WhatsApp clicks from balajiprimemedia.in sync here.
            </p>
          </div>
        ) : (
          <>
            {/* Compact Mobile Rows */}
            <div className="block md:hidden divide-y divide-slate-100 dark:divide-slate-800">
              {paginatedLeads.map((lead) => (
                <div
                  key={lead.id}
                  onClick={() => setSelectedLead(lead)}
                  className="p-4 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors cursor-pointer space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-lg shrink-0">{lead.countryFlag}</span>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
                          {lead.name}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          {lead.email || lead.phone || "Website Visitor"}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold border shrink-0 ${
                        CHANNEL_BADGE_MAP[lead.channel || "form"] || CHANNEL_BADGE_MAP.form
                      }`}
                    >
                      {lead.channelLabel || "Form"}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">
                    {lead.service}
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                    <span>{lead.date || lead.createdAt.slice(0, 10)} • {lead.sourceUrl || "/"}</span>
                    <span className="font-bold uppercase text-indigo-500">{lead.status}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Clean Desktop Data Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-[10px] uppercase font-extrabold tracking-wider text-slate-400">
                  <tr>
                    <th className="py-3.5 px-5">Client / Contact</th>
                    <th className="py-3.5 px-5">Channel</th>
                    <th className="py-3.5 px-5">Service &amp; Message</th>
                    <th className="py-3.5 px-5">Source &amp; Date</th>
                    <th className="py-3.5 px-5">Status</th>
                    <th className="py-3.5 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {paginatedLeads.map((lead) => (
                    <tr
                      key={lead.id}
                      onClick={() => setSelectedLead(lead)}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-800/35 transition-colors cursor-pointer"
                    >
                      <td className="py-3.5 px-5">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-sm shrink-0">
                            {lead.countryFlag}
                          </span>
                          <div className="min-w-0">
                            <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 truncate max-w-[180px]">
                              <span className="truncate">{lead.name}</span>
                              {lead.status === "new" && (
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                              )}
                            </div>
                            <div className="text-[11px] text-slate-400 truncate max-w-[200px]">
                              {lead.email || lead.phone || "Direct Visit"}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-lg text-[10.5px] font-bold border ${
                            CHANNEL_BADGE_MAP[lead.channel || "form"] || CHANNEL_BADGE_MAP.form
                          }`}
                        >
                          {lead.channelLabel || "Website Form"}
                        </span>
                      </td>

                      <td className="py-3.5 px-5 max-w-[260px]">
                        <div className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                          {lead.service}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate">
                          {lead.message}
                        </div>
                      </td>

                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <div className="font-medium text-slate-700 dark:text-slate-300">
                          {lead.country}{lead.city ? `, ${lead.city}` : ""}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {lead.date || lead.createdAt.slice(0, 10)} • {lead.sourceUrl || "/"}
                        </div>
                      </td>

                      <td className="py-3.5 px-5" onClick={(e) => e.stopPropagation()}>
                        <select
                          value={lead.status}
                          onChange={(e) =>
                            onUpdateLeadStatus(
                              lead.id,
                              e.target.value as LeadItem["status"],
                              lead.rawCollection
                            )
                          }
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer focus:outline-none ${
                            lead.status === "new"
                              ? "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/70 dark:text-indigo-300 dark:border-indigo-800"
                              : lead.status === "contacted"
                              ? "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800"
                              : lead.status === "converted"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800"
                              : "bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700"
                          }`}
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="converted">Converted</option>
                          <option value="closed">Closed</option>
                        </select>
                      </td>

                      <td className="py-3.5 px-5 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                        <div className="inline-flex items-center gap-1">
                          {lead.phone && (
                            <a
                              href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                                `Hello ${lead.name}, thank you for reaching out to Balaji Prime Media regarding "${lead.service}".`
                              )}`}
                              target="_blank"
                              rel="noreferrer"
                              title="Reply on WhatsApp"
                              className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:text-emerald-400 transition-colors"
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                            </a>
                          )}
                          {lead.email && (
                            <a
                              href={`mailto:${lead.email}?subject=${encodeURIComponent(
                                `Balaji Prime Media - ${lead.service}`
                              )}`}
                              title="Reply by Email"
                              className="p-1.5 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 transition-colors"
                            >
                              <Mail className="w-3.5 h-3.5" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => onOpenCreateInvoiceWithLead(lead)}
                            title="Create Invoice"
                            className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-400 transition-colors cursor-pointer"
                          >
                            <FileText className="w-3.5 h-3.5" />
                          </button>
                          {onDeleteLead && (
                            <button
                              type="button"
                              onClick={() => onDeleteLead(lead.id, lead.rawCollection)}
                              title="Archive / Remove"
                              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <AdminPagination
              totalItems={filteredLeads.length}
              currentPage={safePage}
              pageSize={pageSize}
              onPageChange={setCurrentPage}
              onPageSizeChange={setPageSize}
              itemLabel="inquiries"
            />
          </>
        )}
      </div>

      {/* Right Slide-Over Inspector Drawer */}
      {selectedLead && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end"
          onClick={() => setSelectedLead(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white dark:bg-[#0f172a] h-full border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col justify-between overflow-y-auto p-6 animate-in slide-in-from-right duration-200"
          >
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200/60 dark:border-indigo-800 text-xl flex items-center justify-center">
                    {selectedLead.countryFlag}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                        {selectedLead.name}
                      </h3>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                          CHANNEL_BADGE_MAP[selectedLead.channel || "form"] || CHANNEL_BADGE_MAP.form
                        }`}
                      >
                        {selectedLead.channelLabel || "Website Form"}
                      </span>
                    </div>
                    <p className="text-[11px] font-mono text-slate-400 mt-0.5">
                      ID: {selectedLead.id}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedLead(null)}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Meta Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs">
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">Email</span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400 break-all">
                    {selectedLead.email || "Not provided"}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">Phone / WhatsApp</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {selectedLead.phone || "Not provided"}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">Service / Interest</span>
                  <span className="font-bold text-slate-900 dark:text-white">{selectedLead.service}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">Budget</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    {selectedLead.budget || "Custom Quote"}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">Location &amp; IP</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                    {selectedLead.country}
                    {selectedLead.city ? `, ${selectedLead.city}` : ""}
                    {selectedLead.clientIp ? ` (${selectedLead.clientIp})` : ""}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">Source &amp; Timestamp</span>
                  <span className="font-mono text-slate-600 dark:text-slate-300 flex items-center gap-1 mt-0.5">
                    <Clock className="w-3 h-3 text-slate-400 shrink-0" />
                    {selectedLead.sourceUrl || "/"} • {selectedLead.date || selectedLead.createdAt.slice(0, 10)}
                  </span>
                </div>
                {selectedLead.website && (
                  <div className="sm:col-span-2">
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">Website</span>
                    <a
                      href={
                        selectedLead.website.startsWith("http")
                          ? selectedLead.website
                          : `https://${selectedLead.website}`
                      }
                      target="_blank"
                      rel="noreferrer"
                      className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
                    >
                      <Globe className="w-3 h-3" />
                      {selectedLead.website}
                    </a>
                  </div>
                )}
              </div>

              {/* Message Body */}
              <div>
                <span className="text-[11px] font-bold uppercase text-slate-400 block mb-1.5">
                  Full Client Message / Inquiry Details
                </span>
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs sm:text-[13px] text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-wrap">
                  {selectedLead.message}
                </div>
              </div>

              {selectedLead.notes && (
                <div>
                  <span className="text-[11px] font-bold uppercase text-indigo-500 block mb-1">
                    Metadata &amp; Admin Notes
                  </span>
                  <div className="p-3 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200 text-xs border border-indigo-100 dark:border-indigo-900/50">
                    {selectedLead.notes}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-5 mt-6 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <select
                value={selectedLead.status}
                onChange={(e) => {
                  const next = e.target.value as LeadItem["status"];
                  onUpdateLeadStatus(selectedLead.id, next, selectedLead.rawCollection);
                  setSelectedLead({ ...selectedLead, status: next });
                }}
                className="px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 cursor-pointer"
              >
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="converted">Converted</option>
                <option value="closed">Closed</option>
              </select>

              <div className="flex items-center gap-2">
                {selectedLead.phone && (
                  <a
                    href={`https://wa.me/${selectedLead.phone.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center gap-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onOpenCreateInvoiceWithLead(selectedLead);
                    setSelectedLead(null);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#4f46e5] hover:bg-indigo-700 text-white font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Invoice Client</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
