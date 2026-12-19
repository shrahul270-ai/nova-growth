"use client";

import React, { useEffect, useState } from "react";
import { Calendar, RotateCcw, Clock } from "lucide-react";
import {
  AdminDateFilter,
  formatAdminDateFilterLabel,
  getCurrentMonthIST,
  getTodayIST,
} from "@/lib/dateFilter";

interface AdminDateFilterBarProps {
  filter: AdminDateFilter;
  onChange: (next: AdminDateFilter) => void;
  filteredCount: number;
  totalCount: number;
}

export default function AdminDateFilterBar({
  filter,
  onChange,
  filteredCount,
  totalCount,
}: AdminDateFilterBarProps) {
  const [today, setToday] = useState("");
  const [currentMonth, setCurrentMonth] = useState("");

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setToday(getTodayIST());
      setCurrentMonth(getCurrentMonthIST());
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const quickTabs = [
    { id: "all" as const, label: "All Time (Old & New)" },
    { id: "today" as const, label: "Today" },
    { id: "last_7_days" as const, label: "Last 7 Days" },
    { id: "this_month" as const, label: "This Month" },
  ];

  return (
    <div className="mb-5 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        {/* Left: Quick Date/Month Presets */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1.5">
            <Calendar className="w-3.5 h-3.5 text-indigo-500" />
            <span>Date Filter:</span>
          </span>

          {quickTabs.map((tab) => {
            const isActive = filter.mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() =>
                  onChange({
                    ...filter,
                    mode: tab.id,
                  })
                }
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#4f46e5] text-white shadow-xs"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Right: Exact Month Picker + Exact Day/Date Picker */}
        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-500 dark:text-slate-300">
            <span>Month:</span>
            <input
              type="month"
              value={filter.mode === "specific_month" ? filter.specificMonth : currentMonth}
              onChange={(e) => {
                const val = e.target.value;
                if (!val) return;
                onChange({
                  ...filter,
                  mode: "specific_month",
                  specificMonth: val,
                });
              }}
              className="bg-transparent text-xs font-bold text-slate-900 dark:text-white focus:outline-none cursor-pointer"
            />
          </label>

          <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-500 dark:text-slate-300">
            <span>Exact Date:</span>
            <input
              type="date"
              value={filter.mode === "specific_date" ? filter.specificDate : today}
              onChange={(e) => {
                const val = e.target.value;
                if (!val) return;
                onChange({
                  ...filter,
                  mode: "specific_date",
                  specificDate: val,
                });
              }}
              className="bg-transparent text-xs font-bold text-slate-900 dark:text-white focus:outline-none cursor-pointer"
            />
          </label>

          {filter.mode !== "all" && (
            <button
              type="button"
              onClick={() =>
                onChange({
                  mode: "all",
                  specificDate: today,
                  specificMonth: currentMonth,
                })
              }
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-300 border border-rose-200 dark:border-rose-800 text-[11px] font-bold hover:bg-rose-100 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Live Period Status Strip */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
          <Clock className="w-3.5 h-3.5 text-emerald-500" />
          <span>
            Viewing Live Period:{" "}
            <strong className="text-slate-900 dark:text-white">
              {formatAdminDateFilterLabel(filter)}
            </strong>
          </span>
        </div>
        <span className="font-semibold text-indigo-600 dark:text-indigo-400">
          Showing {filteredCount} of {totalCount} live website records
        </span>
      </div>
    </div>
  );
}
