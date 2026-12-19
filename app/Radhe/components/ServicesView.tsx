"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  FileText,
  Copy,
  Check,
  Search,
  X,
} from "lucide-react";
import { ServiceDetailItem } from "../types";
import AdminPagination from "./AdminPagination";

interface ServicesViewProps {
  services: ServiceDetailItem[];
  onOpenCreateInvoiceWithService: (service: ServiceDetailItem) => void;
  globalSearch?: string;
}

export default function ServicesView({
  services,
  onOpenCreateInvoiceWithService,
  globalSearch = "",
}: ServicesViewProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceDetailItem | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const effectiveSearch = (searchTerm || globalSearch).trim().toLowerCase();

  const filteredServices = useMemo(() => {
    if (!effectiveSearch) return services;
    return services.filter(
      (s) =>
        s.name.toLowerCase().includes(effectiveSearch) ||
        s.category.toLowerCase().includes(effectiveSearch) ||
        s.tagline.toLowerCase().includes(effectiveSearch)
    );
  }, [services, effectiveSearch]);

  const totalPages = Math.max(1, Math.ceil(filteredServices.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedServices = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredServices.slice(start, start + pageSize);
  }, [filteredServices, safePage, pageSize]);

  const handleCopyQuote = (svc: ServiceDetailItem) => {
    const text = `📌 ${svc.name} (${svc.category})\n💰 Pricing: ${svc.priceUSD} USD / ${svc.priceINR} INR (${svc.billingPeriod})\n⏱️ Turnaround Time (TAT): ${svc.tat}\n✨ Core Deliverables Included:\n${svc.deliverables
      .slice(0, 5)
      .map((d) => `• ${d}`)
      .join("\n")}\n\n👉 Contact Balaji Prime Media to get started.`;

    navigator.clipboard.writeText(text);
    setCopiedId(svc.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-5 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Services &amp; Agency Rate Sheet
            </h1>
            <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
              {services.length} Core Offerings
            </span>
          </div>
          <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">
            Official USD &amp; INR agency rates, TAT, and 1-click quote copy. Click any row to inspect deliverables.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Filter services..."
            className="w-full pl-9 pr-4 py-2 bg-white dark:bg-[#0f172a] rounded-xl text-xs text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 focus:border-indigo-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Paginated Services Table */}
      <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-[10px] uppercase font-extrabold tracking-wider text-slate-400">
              <tr>
                <th className="py-3.5 px-5">Service Offering</th>
                <th className="py-3.5 px-5">Category</th>
                <th className="py-3.5 px-5">USD / INR Rate</th>
                <th className="py-3.5 px-5">Turnaround</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {paginatedServices.map((svc) => (
                <tr
                  key={svc.id}
                  onClick={() => setSelectedService(svc)}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/35 transition-colors cursor-pointer"
                >
                  <td className="py-3.5 px-5">
                    <div className="font-bold text-slate-900 dark:text-white">{svc.name}</div>
                    <div className="text-[11px] text-slate-400 truncate max-w-[300px]">
                      {svc.tagline}
                    </div>
                  </td>
                  <td className="py-3.5 px-5 whitespace-nowrap">
                    <span className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold text-[11px]">
                      {svc.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 whitespace-nowrap">
                    <span className="font-black text-slate-900 dark:text-white">{svc.priceUSD}</span>
                    <span className="text-slate-400 mx-1">/</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      {svc.priceINR}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 whitespace-nowrap text-slate-600 dark:text-slate-300">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 text-amber-500" />
                      {svc.tat}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleCopyQuote(svc)}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer"
                      >
                        {copiedId === svc.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-500" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy Quote</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenCreateInvoiceWithService(svc)}
                        className="px-2.5 py-1.5 rounded-lg bg-[#4f46e5] text-white font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <FileText className="w-3 h-3" />
                        <span>Invoice</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <AdminPagination
          totalItems={filteredServices.length}
          currentPage={safePage}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onPageSizeChange={setPageSize}
          itemLabel="services"
        />
      </div>

      {/* Slide-Over Deliverables Drawer */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end"
          onClick={() => setSelectedService(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-[#0f172a] h-full border-l border-slate-200 dark:border-slate-800 shadow-2xl p-6 overflow-y-auto space-y-5 animate-in slide-in-from-right duration-200"
          >
            <div className="flex items-start justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <span className="text-[10px] font-bold uppercase text-indigo-500">
                  {selectedService.category}
                </span>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">
                  {selectedService.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Official Rate</span>
                <span className="text-base font-black text-slate-900 dark:text-white">
                  {selectedService.priceUSD} / {selectedService.priceINR}
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-bold uppercase text-slate-400 block">TAT</span>
                <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                  {selectedService.tat}
                </span>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase text-slate-400 mb-2.5">
                Deliverables Included ({selectedService.deliverables.length})
              </h4>
              <ul className="space-y-2">
                {selectedService.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleCopyQuote(selectedService)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                {copiedId === selectedService.id ? "Copied ✓" : "Copy Quote"}
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenCreateInvoiceWithService(selectedService);
                  setSelectedService(null);
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#4f46e5] text-white text-xs font-bold cursor-pointer"
              >
                Create Invoice
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
