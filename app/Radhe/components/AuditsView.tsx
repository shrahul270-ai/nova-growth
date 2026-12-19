"use client";

import React, { useMemo, useState } from "react";
import {
  Search,
  CheckCircle2,
  AlertTriangle,
  Globe,
  Sparkles,
  ArrowUpRight,
  X,
} from "lucide-react";
import { AuditItem } from "../types";
import AdminPagination from "./AdminPagination";

interface AuditsViewProps {
  audits: AuditItem[];
  onRunAudit: (domain: string) => void;
  isScanning: boolean;
  globalSearch?: string;
}

export default function AuditsView({
  audits,
  onRunAudit,
  isScanning,
  globalSearch = "",
}: AuditsViewProps) {
  const [scanDomain, setScanDomain] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedAudit, setSelectedAudit] = useState<AuditItem | null>(null);

  const effectiveSearch = (searchTerm || globalSearch).trim().toLowerCase();

  const filteredAudits = useMemo(() => {
    if (!effectiveSearch) return audits;
    return audits.filter(
      (a) =>
        a.domain.toLowerCase().includes(effectiveSearch) ||
        (a.emailSubmitted && a.emailSubmitted.toLowerCase().includes(effectiveSearch)) ||
        a.status.toLowerCase().includes(effectiveSearch)
    );
  }, [audits, effectiveSearch]);

  const totalPages = Math.max(1, Math.ceil(filteredAudits.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedAudits = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredAudits.slice(start, start + pageSize);
  }, [filteredAudits, safePage, pageSize]);

  const handleScanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scanDomain.trim()) return;
    onRunAudit(scanDomain.trim());
    setScanDomain("");
  };

  return (
    <div className="space-y-5 animate-in fade-in duration-300">
      {/* Header + Inline Domain Scanner */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Website SEO Audits
            </h1>
            <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
              {audits.length} Audits Logged
            </span>
          </div>
          <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">
            All client audits run from /audit and internal domain scans in one clean table.
          </p>
        </div>

        <form onSubmit={handleScanSubmit} className="flex items-center gap-2 w-full lg:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Globe className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={scanDomain}
              onChange={(e) => setScanDomain(e.target.value)}
              placeholder="Run audit on domain.com..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={isScanning}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#4f46e5] hover:bg-indigo-700 text-white font-bold text-xs shadow-xs disabled:opacity-50 cursor-pointer shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isScanning ? "Scanning..." : "Scan Site"}</span>
          </button>
        </form>
      </div>

      {/* Filter Bar */}
      <div className="p-3.5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search scanned domains or client email..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/90 text-xs text-slate-900 dark:text-white placeholder-slate-400 border border-slate-200/80 dark:border-slate-700 focus:border-indigo-500 focus:outline-none"
          />
        </div>
        <span className="text-xs text-slate-400 font-medium">
          Click any domain row to inspect Core Web Vitals &amp; issues
        </span>
      </div>

      {/* Paginated Audits Table */}
      <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
        {paginatedAudits.length === 0 ? (
          <div className="py-14 px-6 text-center">
            <Globe className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-2.5" />
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
              No SEO audits recorded yet
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Scan any domain above or view client audits submitted on balajiprimemedia.in/audit.
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-[10px] uppercase font-extrabold tracking-wider text-slate-400">
                  <tr>
                    <th className="py-3.5 px-5">Domain</th>
                    <th className="py-3.5 px-5">Overall</th>
                    <th className="py-3.5 px-5">Speed / SEO / Sec</th>
                    <th className="py-3.5 px-5">Status</th>
                    <th className="py-3.5 px-5">Date</th>
                    <th className="py-3.5 px-5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {paginatedAudits.map((item) => (
                    <tr
                      key={item.id}
                      onClick={() => setSelectedAudit(item)}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-800/35 transition-colors cursor-pointer"
                    >
                      <td className="py-3.5 px-5">
                        <div className="font-bold text-slate-900 dark:text-white">{item.domain}</div>
                        <div className="text-[11px] text-slate-400">
                          {item.emailSubmitted || item.url || "Direct scan"}
                        </div>
                      </td>

                      <td className="py-3.5 px-5">
                        <span className="text-sm font-black text-slate-900 dark:text-white">
                          {item.overallScore}
                        </span>
                        <span className="text-[11px] text-slate-400">/100</span>
                      </td>

                      <td className="py-3.5 px-5 font-mono text-[11px] text-slate-600 dark:text-slate-300 whitespace-nowrap">
                        {item.performanceScore}% • {item.seoScore}% • {item.mobileScore}%
                      </td>

                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                            item.status === "Healthy"
                              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                              : item.status === "Attention"
                              ? "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                              : "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                          }`}
                        >
                          {item.status === "Healthy" ? (
                            <CheckCircle2 className="w-3 h-3" />
                          ) : (
                            <AlertTriangle className="w-3 h-3" />
                          )}
                          <span>{item.status}</span>
                        </span>
                      </td>

                      <td className="py-3.5 px-5 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                        {item.date}
                      </td>

                      <td className="py-3.5 px-5 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                        <a
                          href={item.url || `https://${item.domain}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 font-bold hover:underline"
                        >
                          <span>Visit</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <AdminPagination
              totalItems={filteredAudits.length}
              currentPage={safePage}
              pageSize={pageSize}
              onPageChange={setCurrentPage}
              onPageSizeChange={setPageSize}
              itemLabel="audits"
            />
          </>
        )}
      </div>

      {/* Audit Diagnostics Slide-Over Drawer */}
      {selectedAudit && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end"
          onClick={() => setSelectedAudit(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-[#0f172a] h-full border-l border-slate-200 dark:border-slate-800 shadow-2xl p-6 overflow-y-auto space-y-5 animate-in slide-in-from-right duration-200"
          >
            <div className="flex items-start justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {selectedAudit.domain}
                </h3>
                <p className="text-xs text-slate-400">{selectedAudit.date}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAudit(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60">
                <span className="text-lg font-black text-slate-900 dark:text-white block">
                  {selectedAudit.performanceScore}%
                </span>
                <span className="text-[10px] font-bold uppercase text-slate-400">Speed</span>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60">
                <span className="text-lg font-black text-slate-900 dark:text-white block">
                  {selectedAudit.seoScore}%
                </span>
                <span className="text-[10px] font-bold uppercase text-slate-400">On-Page SEO</span>
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60">
                <span className="text-lg font-black text-slate-900 dark:text-white block">
                  {selectedAudit.mobileScore}%
                </span>
                <span className="text-[10px] font-bold uppercase text-slate-400">Security</span>
              </div>
            </div>

            {selectedAudit.topIssues && selectedAudit.topIssues.length > 0 && (
              <div>
                <h4 className="text-xs font-bold uppercase text-slate-400 mb-2">
                  Detected Technical Issues
                </h4>
                <ul className="space-y-2">
                  {selectedAudit.topIssues.map((iss, idx) => (
                    <li
                      key={idx}
                      className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200/70 dark:border-rose-900/50 text-xs text-rose-700 dark:text-rose-300"
                    >
                      {iss}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between">
              <button
                type="button"
                onClick={() => setSelectedAudit(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                Close
              </button>
              <a
                href={selectedAudit.url || `https://${selectedAudit.domain}`}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-[#4f46e5] text-white text-xs font-bold inline-flex items-center gap-1.5"
              >
                <span>Open Domain</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
