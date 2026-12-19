"use client";

import React, { useMemo, useState } from "react";
import {
  MessageSquare,
  Copy,
  Check,
  Plus,
  Search,
  Sparkles,
  X,
  ExternalLink,
  Clock,
  Globe2,
  Trash2,
} from "lucide-react";
import { WhatsAppItem } from "../types";
import AdminPagination from "./AdminPagination";

interface WhatsAppViewProps {
  conversations: WhatsAppItem[];
  onOpenAddWhatsAppModal: () => void;
  onUpdateStatus?: (item: WhatsAppItem, nextStatus: WhatsAppItem["status"]) => void;
  onDeleteConversation?: (item: WhatsAppItem) => void;
  globalSearch?: string;
}

const QUICK_TEMPLATES = [
  {
    id: "quote",
    title: "Service Proposal & Quote",
    text: "Hello! Thank you for reaching out to Balaji Prime Media. Here is our detailed service proposal. Would you like to schedule a quick 10-minute call to align on scope and delivery timelines?",
  },
  {
    id: "meeting",
    title: "Discovery Call Invite",
    text: "Hello! We would be delighted to host a quick video session via Google Meet to review your project architecture and plan deliverables. Are you available tomorrow at 11:00 AM or 3:00 PM?",
  },
  {
    id: "payment",
    title: "Milestone Onboarding",
    text: "Here are the payment details to initiate your project: We accept bank wire, Stripe, and UPI (balajiprimemedia@icici). Upon receipt, your dedicated project workspace will be activated.",
  },
];

export default function WhatsAppView({
  conversations,
  onOpenAddWhatsAppModal,
  onUpdateStatus,
  onDeleteConversation,
  globalSearch = "",
}: WhatsAppViewProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | WhatsAppItem["status"]>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedChat, setSelectedChat] = useState<WhatsAppItem | null>(null);
  const [showTemplatesDrawer, setShowTemplatesDrawer] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const effectiveSearch = (searchTerm || globalSearch).trim().toLowerCase();

  const filteredConversations = useMemo(() => {
    return conversations.filter((conv) => {
      const matchesStatus = statusFilter === "all" || conv.status === statusFilter;
      if (!matchesStatus) return false;
      if (!effectiveSearch) return true;
      return (
        conv.clientName.toLowerCase().includes(effectiveSearch) ||
        conv.phoneNumber.toLowerCase().includes(effectiveSearch) ||
        conv.country.toLowerCase().includes(effectiveSearch) ||
        conv.message.toLowerCase().includes(effectiveSearch) ||
        (conv.service && conv.service.toLowerCase().includes(effectiveSearch))
      );
    });
  }, [conversations, effectiveSearch, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredConversations.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedRows = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredConversations.slice(start, start + pageSize);
  }, [filteredConversations, safePage, pageSize]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getWhatsAppHref = (conv: WhatsAppItem) => {
    const cleanPhone = conv.phoneNumber.replace(/[^0-9]/g, "");
    const target = cleanPhone.length >= 8 ? cleanPhone : "917690868932";
    const text = encodeURIComponent(
      `Hello ${conv.clientName}, thank you for contacting Balaji Prime Media regarding ${
        conv.service || "your inquiry"
      }. How can we assist you today?`
    );
    return `https://wa.me/${target}?text=${text}`;
  };

  return (
    <div className="space-y-5 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              WhatsApp Inbox
            </h1>
            <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
              {conversations.length} Total Chats
            </span>
          </div>
          <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">
            Structured conversation table for all WhatsApp widget clicks and direct WhatsApp leads. Click any row to inspect details.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowTemplatesDrawer(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-bold text-xs hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
            <span>Quick Templates</span>
          </button>

          <button
            type="button"
            onClick={onOpenAddWhatsAppModal}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-all shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Log WhatsApp Lead</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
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
            placeholder="Search client, phone, country, message..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/90 text-xs text-slate-900 dark:text-white placeholder-slate-400 border border-slate-200/80 dark:border-slate-700 focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          {[
            { id: "all", label: "All", count: conversations.length },
            { id: "Active", label: "Active", count: conversations.filter((c) => c.status === "Active").length },
            { id: "Follow-up", label: "Follow-up", count: conversations.filter((c) => c.status === "Follow-up").length },
            { id: "Converted", label: "Converted", count: conversations.filter((c) => c.status === "Converted").length },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setStatusFilter(tab.id as "all" | WhatsAppItem["status"]);
                setCurrentPage(1);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                statusFilter === tab.id
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {/* Scalable Data Table */}
      <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
        {paginatedRows.length === 0 ? (
          <div className="py-14 px-6 text-center">
            <MessageSquare className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-2.5" />
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
              No WhatsApp inquiries found
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
              Whenever visitors click WhatsApp buttons on balajiprimemedia.in or submit a chat inquiry, rows will appear cleanly here.
            </p>
          </div>
        ) : (
          <>
            {/* Compact Mobile List */}
            <div className="block md:hidden divide-y divide-slate-100 dark:divide-slate-800">
              {paginatedRows.map((conv) => (
                <div
                  key={conv.id}
                  onClick={() => setSelectedChat(conv)}
                  className="p-4 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors cursor-pointer space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-lg shrink-0">{conv.flag}</span>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
                          {conv.clientName}
                        </div>
                        <div className="text-[11px] font-mono text-slate-500 truncate">
                          {conv.phoneNumber} • {conv.country}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                        conv.status === "Converted"
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                          : conv.status === "Follow-up"
                          ? "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                          : "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300"
                      }`}
                    >
                      {conv.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-1">
                    {conv.message}
                  </p>
                  <div className="flex items-center justify-between pt-1 text-[11px] text-slate-400">
                    <span>{conv.date} • {conv.time}</span>
                    <a
                      href={getWhatsAppHref(conv)}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
                    >
                      Chat →
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Clean Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-[10px] uppercase font-extrabold tracking-wider text-slate-400">
                  <tr>
                    <th className="py-3.5 px-5">Client</th>
                    <th className="py-3.5 px-5">Phone &amp; Country</th>
                    <th className="py-3.5 px-5">Inquiry / Message</th>
                    <th className="py-3.5 px-5">Source &amp; Time</th>
                    <th className="py-3.5 px-5">Status</th>
                    <th className="py-3.5 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {paginatedRows.map((conv) => (
                    <tr
                      key={conv.id}
                      onClick={() => setSelectedChat(conv)}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-800/35 transition-colors cursor-pointer"
                    >
                      <td className="py-3.5 px-5">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/60 dark:border-emerald-800/60 flex items-center justify-center text-sm shrink-0">
                            {conv.flag}
                          </span>
                          <div className="min-w-0">
                            <div className="font-bold text-slate-900 dark:text-white truncate max-w-[160px]">
                              {conv.clientName}
                            </div>
                            <div className="text-[11px] text-slate-400 truncate max-w-[160px]">
                              {conv.service || "WhatsApp Direct"}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <div className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                          {conv.phoneNumber}
                        </div>
                        <div className="text-[11px] text-slate-400">{conv.country}</div>
                      </td>

                      <td className="py-3.5 px-5 max-w-[280px]">
                        <p className="text-slate-600 dark:text-slate-300 truncate">
                          {conv.message}
                        </p>
                      </td>

                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <div className="font-medium text-slate-700 dark:text-slate-300">
                          {conv.date}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {conv.time} {conv.sourceUrl ? `• ${conv.sourceUrl}` : ""}
                        </div>
                      </td>

                      <td className="py-3.5 px-5" onClick={(e) => e.stopPropagation()}>
                        {onUpdateStatus ? (
                          <select
                            value={conv.status}
                            onChange={(e) =>
                              onUpdateStatus(conv, e.target.value as WhatsAppItem["status"])
                            }
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer focus:outline-none ${
                              conv.status === "Converted"
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800"
                                : conv.status === "Follow-up"
                                ? "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800"
                                : "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/70 dark:text-indigo-300 dark:border-indigo-800"
                            }`}
                          >
                            <option value="Active">Active</option>
                            <option value="Follow-up">Follow-up</option>
                            <option value="Converted">Converted</option>
                          </select>
                        ) : (
                          <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                            {conv.status}
                          </span>
                        )}
                      </td>

                      <td className="py-3.5 px-5 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                        <div className="inline-flex items-center gap-1.5">
                          <a
                            href={getWhatsAppHref(conv)}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] transition-colors"
                          >
                            <MessageSquare className="w-3 h-3" />
                            <span>Chat</span>
                          </a>
                          {onDeleteConversation && (
                            <button
                              type="button"
                              onClick={() => onDeleteConversation(conv)}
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
              totalItems={filteredConversations.length}
              currentPage={safePage}
              pageSize={pageSize}
              onPageChange={setCurrentPage}
              onPageSizeChange={setPageSize}
              itemLabel="WhatsApp chats"
            />
          </>
        )}
      </div>

      {/* Right Slide-Over Inspector Drawer (on row click) */}
      {selectedChat && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end"
          onClick={() => setSelectedChat(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-[#0f172a] h-full border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col justify-between overflow-y-auto p-6 animate-in slide-in-from-right duration-200"
          >
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-xl">
                    {selectedChat.flag}
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      {selectedChat.clientName}
                    </h3>
                    <p className="text-xs font-mono text-slate-500">
                      {selectedChat.phoneNumber} • {selectedChat.country}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedChat(null)}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60">
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">Date &amp; Time</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1 mt-0.5">
                    <Clock className="w-3 h-3 text-emerald-500" />
                    {selectedChat.date} • {selectedChat.time}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">Source Page</span>
                  <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 mt-0.5 truncate">
                    <Globe2 className="w-3 h-3 shrink-0" />
                    {selectedChat.sourceUrl || "/"}
                  </span>
                </div>
              </div>

              <div>
                <span className="text-[11px] font-bold uppercase text-slate-400 block mb-1.5">
                  Conversation / Inquiry Details
                </span>
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs sm:text-[13px] text-slate-700 dark:text-slate-200 leading-relaxed">
                  {selectedChat.message}
                </div>
              </div>

              <div>
                <span className="text-[11px] font-bold uppercase text-slate-400 block mb-2">
                  Quick Reply Templates (1-click copy)
                </span>
                <div className="space-y-2">
                  {QUICK_TEMPLATES.map((tpl) => (
                    <div
                      key={tpl.id}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/60 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-800 dark:text-white">
                          {tpl.title}
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {tpl.text}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(tpl.text, `drawer-${tpl.id}`)}
                        className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-[11px] font-bold text-slate-700 dark:text-slate-200 shrink-0 cursor-pointer"
                      >
                        {copiedId === `drawer-${tpl.id}` ? "Copied ✓" : "Copy"}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-5 mt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSelectedChat(null)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs cursor-pointer"
              >
                Close
              </button>
              <a
                href={getWhatsAppHref(selectedChat)}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Open in WhatsApp Web</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Templates Modal Drawer */}
      {showTemplatesDrawer && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowTemplatesDrawer(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-500" />
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  WhatsApp Response Templates
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowTemplatesDrawer(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              {QUICK_TEMPLATES.map((tpl) => (
                <div
                  key={tpl.id}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                      {tpl.title}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(tpl.text, tpl.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-[11px] font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      {copiedId === tpl.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-500" />
                          <span className="text-emerald-600">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {tpl.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
