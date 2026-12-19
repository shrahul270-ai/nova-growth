"use client";

import React, { useMemo, useState } from "react";
import {
  CreditCard,
  FileText,
  Search,
  Plus,
  Printer,
  ArrowUpRight,
} from "lucide-react";
import { PaymentItem, InvoiceItem } from "../types";
import AdminPagination from "./AdminPagination";

interface FinancesViewProps {
  payments: PaymentItem[];
  invoices: InvoiceItem[];
  onOpenAddPaymentModal: () => void;
  onOpenCreateInvoiceModal: () => void;
  onPreviewInvoice: (invoice: InvoiceItem) => void;
  currencyRegion: "USD" | "INR" | "GBP" | "AED";
  globalSearch?: string;
}

export default function FinancesView({
  payments,
  invoices,
  onOpenAddPaymentModal,
  onOpenCreateInvoiceModal,
  onPreviewInvoice,
  currencyRegion,
  globalSearch = "",
}: FinancesViewProps) {
  const [activeTab, setActiveTab] = useState<"payments" | "invoices">("payments");
  const [paymentFilter, setPaymentFilter] = useState<"all" | "paid" | "pending" | "remaining">("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [paymentPage, setPaymentPage] = useState(1);
  const [invoicePage, setInvoicePage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const effectiveSearch = (searchTerm || globalSearch).trim().toLowerCase();

  const filteredPayments = useMemo(() => {
    return payments.filter((p) => {
      const matchesStatus =
        paymentFilter === "all"
          ? true
          : paymentFilter === "paid"
          ? p.status === "Paid" || p.status === "Settled"
          : paymentFilter === "pending"
          ? p.status === "Pending"
          : p.status === "Remaining";

      if (!matchesStatus) return false;
      if (!effectiveSearch) return true;

      return (
        p.clientName.toLowerCase().includes(effectiveSearch) ||
        p.clientEmail.toLowerCase().includes(effectiveSearch) ||
        p.service.toLowerCase().includes(effectiveSearch) ||
        p.txnRef.toLowerCase().includes(effectiveSearch) ||
        p.rail.toLowerCase().includes(effectiveSearch)
      );
    });
  }, [payments, paymentFilter, effectiveSearch]);

  const filteredInvoices = useMemo(() => {
    if (!effectiveSearch) return invoices;
    return invoices.filter(
      (inv) =>
        inv.clientName.toLowerCase().includes(effectiveSearch) ||
        inv.invoiceNo.toLowerCase().includes(effectiveSearch) ||
        inv.serviceName.toLowerCase().includes(effectiveSearch)
    );
  }, [invoices, effectiveSearch]);

  const paymentTotalPages = Math.max(1, Math.ceil(filteredPayments.length / pageSize));
  const safePaymentPage = Math.min(paymentPage, paymentTotalPages);
  const paginatedPayments = useMemo(() => {
    const start = (safePaymentPage - 1) * pageSize;
    return filteredPayments.slice(start, start + pageSize);
  }, [filteredPayments, safePaymentPage, pageSize]);

  const invoiceTotalPages = Math.max(1, Math.ceil(filteredInvoices.length / pageSize));
  const safeInvoicePage = Math.min(invoicePage, invoiceTotalPages);
  const paginatedInvoices = useMemo(() => {
    const start = (safeInvoicePage - 1) * pageSize;
    return filteredInvoices.slice(start, start + pageSize);
  }, [filteredInvoices, safeInvoicePage, pageSize]);

  const paidCount = payments.filter((p) => p.status === "Paid" || p.status === "Settled").length;
  const pendingCount = payments.filter((p) => p.status === "Pending" || p.status === "Remaining").length;
  const totalCollectedUSD = payments.reduce((acc, p) => {
    if (p.status !== "Paid" && p.status !== "Settled") return acc;
    const num = Number(String(p.paidAmount || p.amount).replace(/[^0-9.]/g, "")) || 0;
    return acc + (p.currency === "INR" ? Math.round(num / 87) : num);
  }, 0);

  return (
    <div className="space-y-5 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Payments &amp; Client Invoices
            </h1>
            <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
              {payments.length} Transactions
            </span>
          </div>
          <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">
            Live checkout payments from /pay and /services plus GST-ready PDF invoices.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenAddPaymentModal}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs border border-slate-200 dark:border-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <CreditCard className="w-3.5 h-3.5 text-emerald-600" />
            <span>Record Payment</span>
          </button>

          <button
            type="button"
            onClick={onOpenCreateInvoiceModal}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#4f46e5] text-white font-bold text-xs hover:bg-indigo-700 shadow-xs cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Create Invoice</span>
          </button>
        </div>
      </div>

      {/* Real Computed 4-Stat Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Collected Volume ({currencyRegion})
          </span>
          <div className="text-xl font-black text-slate-900 dark:text-white mt-1">
            {currencyRegion === "INR"
              ? `₹${(totalCollectedUSD * 87).toLocaleString()}`
              : `$${totalCollectedUSD.toLocaleString()}`}
          </div>
          <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-1">
            <ArrowUpRight className="w-3 h-3" />
            From live settled orders
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Paid Orders
          </span>
          <div className="text-xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
            {paidCount}
          </div>
          <span className="text-[11px] text-slate-400 block mt-1">Verified settlements</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Pending / Remaining
          </span>
          <div className="text-xl font-black text-amber-600 dark:text-amber-400 mt-1">
            {pendingCount}
          </div>
          <span className="text-[11px] text-slate-400 block mt-1">Awaiting settlement</span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Issued Invoices
          </span>
          <div className="text-xl font-black text-indigo-600 dark:text-indigo-400 mt-1">
            {invoices.length}
          </div>
          <span className="text-[11px] text-slate-400 block mt-1">Ready for PDF print</span>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={() => setActiveTab("payments")}
          className={`pb-3 px-4 text-xs font-extrabold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === "payments"
              ? "border-[#4f46e5] text-[#4f46e5] dark:text-indigo-400"
              : "border-transparent text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
          }`}
        >
          <CreditCard className="w-4 h-4" />
          <span>Payment Ledger ({filteredPayments.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("invoices")}
          className={`pb-3 px-4 text-xs font-extrabold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === "invoices"
              ? "border-[#4f46e5] text-[#4f46e5] dark:text-indigo-400"
              : "border-transparent text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Invoices ({filteredInvoices.length})</span>
        </button>
      </div>

      {activeTab === "payments" ? (
        <div className="space-y-4">
          <div className="p-3.5 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setPaymentPage(1);
                }}
                placeholder="Search client, method, UTR..."
                className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800/90 rounded-xl text-xs text-slate-900 dark:text-white border border-slate-200/80 dark:border-slate-700 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto">
              {[
                { id: "all", label: "All" },
                { id: "paid", label: "Paid" },
                { id: "remaining", label: "Remaining" },
                { id: "pending", label: "Pending" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setPaymentFilter(tab.id as "all" | "paid" | "pending" | "remaining");
                    setPaymentPage(1);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer ${
                    paymentFilter === tab.id
                      ? "bg-[#4f46e5] text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
            {paginatedPayments.length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-500">
                No payment records yet. Checkout submissions from /pay &amp; /services appear here automatically.
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-[10px] uppercase font-extrabold tracking-wider text-slate-400">
                      <tr>
                        <th className="py-3.5 px-5">Client</th>
                        <th className="py-3.5 px-5">Service</th>
                        <th className="py-3.5 px-5">Total</th>
                        <th className="py-3.5 px-5">Paid / Balance</th>
                        <th className="py-3.5 px-5">Rail &amp; Ref</th>
                        <th className="py-3.5 px-5 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {paginatedPayments.map((p) => (
                        <tr key={p.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/35">
                          <td className="py-3.5 px-5">
                            <div className="font-bold text-slate-900 dark:text-white">{p.clientName}</div>
                            <div className="text-[11px] text-slate-400">{p.clientEmail}</div>
                          </td>
                          <td className="py-3.5 px-5">
                            <div className="font-semibold text-slate-800 dark:text-slate-200">{p.service}</div>
                            <div className="text-[11px] text-slate-400">{p.date} • {p.time}</div>
                          </td>
                          <td className="py-3.5 px-5 font-black text-slate-900 dark:text-white whitespace-nowrap">
                            {p.amount}
                          </td>
                          <td className="py-3.5 px-5 whitespace-nowrap">
                            <span className="font-bold text-emerald-600">{p.paidAmount}</span>
                            <span className="text-slate-400 mx-1">/</span>
                            <span className="font-bold text-amber-600">{p.pendingAmount}</span>
                          </td>
                          <td className="py-3.5 px-5">
                            <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-700 dark:text-slate-300">
                              {p.rail}
                            </span>
                            <div className="text-[10px] font-mono text-slate-400 mt-0.5 truncate max-w-[140px]">
                              {p.txnRef}
                            </div>
                          </td>
                          <td className="py-3.5 px-5 text-right whitespace-nowrap">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                                p.status === "Paid" || p.status === "Settled"
                                  ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                                  : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                              }`}
                            >
                              {p.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <AdminPagination
                  totalItems={filteredPayments.length}
                  currentPage={safePaymentPage}
                  pageSize={pageSize}
                  onPageChange={setPaymentPage}
                  onPageSizeChange={setPageSize}
                  itemLabel="payments"
                />
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
          {paginatedInvoices.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-500">
              No invoices created yet. Click &ldquo;Create Invoice&rdquo; to generate a PDF invoice.
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-[10px] uppercase font-extrabold tracking-wider text-slate-400">
                    <tr>
                      <th className="py-3.5 px-5">Invoice #</th>
                      <th className="py-3.5 px-5">Client</th>
                      <th className="py-3.5 px-5">Service</th>
                      <th className="py-3.5 px-5">Amount</th>
                      <th className="py-3.5 px-5">Due Date</th>
                      <th className="py-3.5 px-5">Status</th>
                      <th className="py-3.5 px-5 text-right">PDF</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {paginatedInvoices.map((inv) => (
                      <tr key={inv.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/35">
                        <td className="py-3.5 px-5 font-mono font-bold text-indigo-600 dark:text-indigo-400">
                          {inv.invoiceNo}
                        </td>
                        <td className="py-3.5 px-5">
                          <div className="font-bold text-slate-900 dark:text-white">{inv.clientName}</div>
                          <div className="text-[11px] text-slate-400">{inv.clientEmail}</div>
                        </td>
                        <td className="py-3.5 px-5 font-semibold text-slate-800 dark:text-slate-200">
                          {inv.serviceName}
                        </td>
                        <td className="py-3.5 px-5 font-black text-slate-900 dark:text-white whitespace-nowrap">
                          {inv.currency === "INR" ? `₹${inv.rate.toLocaleString()}` : `$${inv.rate.toLocaleString()}`}
                        </td>
                        <td className="py-3.5 px-5 text-slate-500 whitespace-nowrap">{inv.dueDate}</td>
                        <td className="py-3.5 px-5 whitespace-nowrap">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                              inv.status === "Paid"
                                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                                : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                            }`}
                          >
                            {inv.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => onPreviewInvoice(inv)}
                            className="px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Printer className="w-3.5 h-3.5" />
                            <span>Print / PDF</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <AdminPagination
                totalItems={filteredInvoices.length}
                currentPage={safeInvoicePage}
                pageSize={pageSize}
                onPageChange={setInvoicePage}
                onPageSizeChange={setPageSize}
                itemLabel="invoices"
              />
            </>
          )}
        </div>
      )}
    </div>
  );
}
