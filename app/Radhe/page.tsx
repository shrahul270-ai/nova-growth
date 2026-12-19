"use client";

import React, { useState, useEffect, useMemo } from "react";
import * as XLSX from "xlsx";

import AdminSidebar, { AdminViewType } from "./components/AdminSidebar";
import AdminHeader from "./components/AdminHeader";
import AdminDateFilterBar from "./components/AdminDateFilterBar";
import {
  AdminDateFilter,
  formatAdminDateFilterLabel,
  getCurrentMonthIST,
  getTodayIST,
  matchesAdminDateFilter,
} from "@/lib/dateFilter";
import OverviewView from "./components/OverviewView";
import LeadsView from "./components/LeadsView";
import ServicesView from "./components/ServicesView";
import PublishersView from "./components/PublishersView";
import ProjectsView from "./components/ProjectsView";
import BlogsView from "./components/BlogsView";
import FinancesView from "./components/FinancesView";
import AuditsView from "./components/AuditsView";
import WhatsAppView from "./components/WhatsAppView";
import AdminLoginView from "./components/AdminLoginView";
import {
  AddLeadModal,
  AddPaymentModal,
  CreateInvoiceModal,
  InvoicePreviewModal,
} from "./components/Modals";

import {
  LeadItem,
  PaymentItem,
  ProjectItem,
  InvoiceItem,
  AuditItem,
  NotificationItem,
  WhatsAppItem,
  ServiceDetailItem,
} from "./types";

import {
  MOCK_SERVICES,
  MOCK_PUBLISHERS,
} from "./mockData";

export default function AdminMasterDashboard() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const isDark = theme === "dark";

  const [activeView, setActiveView] = useState<AdminViewType>("overview");
  const [isOpenMobile, setIsOpenMobile] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [currencyRegion, setCurrencyRegion] = useState<"USD" | "INR" | "GBP" | "AED">("USD");
  const [dateFilter, setDateFilter] = useState<AdminDateFilter>({
    mode: "all",
    specificDate: "",
    specificMonth: "",
  });

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setDateFilter((prev) => ({
        ...prev,
        specificDate: prev.specificDate || getTodayIST(),
        specificMonth: prev.specificMonth || getCurrentMonthIST(),
      }));
    });
    return () => cancelAnimationFrame(id);
  }, []);

  // Clean Real Live Database States (no fake demo clutter mixing with real clients)
  const [leads, setLeads] = useState<LeadItem[]>([]);
  const [services] = useState<ServiceDetailItem[]>(MOCK_SERVICES);
  const [publishers] = useState(MOCK_PUBLISHERS);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [payments, setPayments] = useState<PaymentItem[]>([]);
  const [invoices, setInvoices] = useState<InvoiceItem[]>([]);
  const [audits, setAudits] = useState<AuditItem[]>([]);
  const [whatsapp, setWhatsapp] = useState<WhatsAppItem[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [liveBlogsCount, setLiveBlogsCount] = useState<number>(0);
  const [liveProjectsCount, setLiveProjectsCount] = useState<number>(0);

  // Modal States
  const [isAddLeadOpen, setIsAddLeadOpen] = useState(false);
  const [isAddPaymentOpen, setIsAddPaymentOpen] = useState(false);
  const [isCreateInvoiceOpen, setIsCreateInvoiceOpen] = useState(false);
  const [prefillLeadForInvoice, setPrefillLeadForInvoice] = useState<LeadItem | null>(null);
  const [prefillServiceForInvoice, setPrefillServiceForInvoice] = useState<ServiceDetailItem | null>(null);
  const [previewInvoice, setPreviewInvoice] = useState<InvoiceItem | null>(null);

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  // System States
  const [isSyncing, setIsSyncing] = useState(false);
  const [isScanningAudit, setIsScanningAudit] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/admin/verify", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated) {
            setIsAuthenticated(true);
            try {
              localStorage.setItem("bpm_admin_authenticated", "true");
              if (data.user) localStorage.setItem("bpm_admin_user", data.user);
            } catch {}
            return;
          }
        }
      } catch {}

      try {
        localStorage.removeItem("bpm_admin_authenticated");
        localStorage.removeItem("bpm_admin_user");
      } catch {}
      setIsAuthenticated(false);
    };

    checkAuth();
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } catch {}
    try {
      localStorage.removeItem("bpm_admin_authenticated");
      localStorage.removeItem("bpm_admin_user");
    } catch {}
    setIsAuthenticated(false);
    showToast("Logged out successfully");
  };

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem("bpm_admin_theme");
        if (saved === "light" || saved === "dark") {
          setTheme(saved);
        }
      } catch {}
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.classList.remove("light-theme");
      if (theme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
    return () => {
      if (typeof document !== "undefined") {
        document.documentElement.classList.remove("dark", "light-theme");
      }
    };
  }, [theme]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    try {
      localStorage.setItem("bpm_admin_theme", next);
    } catch {}
    showToast(`${next === "dark" ? "Dark Mode" : "Light Mode"} enabled`);
  };

  // Sync Complete Live Website Feed (/api/admin/feed)
  const syncDatabaseFeed = async (showManualToast = true) => {
    setIsSyncing(true);
    try {
      const res = await fetch(`/api/admin/feed?_t=${Date.now()}`, {
        cache: "no-store",
      });

      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          if (Array.isArray(data.inquiries) || Array.isArray(data.securityAlerts)) {
            if (Array.isArray(data.inquiries)) {
              setLeads(data.inquiries);
            }
            const inquiryNotifs: NotificationItem[] = (Array.isArray(data.inquiries) ? data.inquiries : [])
              .slice(0, 6)
              .map((inq: LeadItem) => ({
                id: `notif-${inq.id}`,
                title: `${inq.channelLabel || "Inquiry"}: ${inq.name}`,
                description: `${inq.service} — ${inq.message.slice(0, 70)}`,
                time: inq.date || "Recent",
                unread: inq.status === "new",
                type: inq.channel === "audit" ? "audit" : "lead",
              }));

            const alertNotifs: NotificationItem[] = (Array.isArray(data.securityAlerts) ? data.securityAlerts : [])
              .filter((a: { action?: string }) => a.action !== "authorized_credentials")
              .slice(0, 5)
              .map((a: { id: string; summary?: string; timestamp?: string }) => ({
                id: `sec-${a.id}`,
                title: "🚨 Security Alert: Radhe Access Attempt",
                description: a.summary || "Someone tried to open your Radhe page",
                time: a.timestamp ? new Date(a.timestamp).toLocaleDateString("en-GB", { day: "2-digit", month: "short" }) : "Recent",
                unread: true,
                type: "system",
              }));

            setNotifications([...alertNotifs, ...inquiryNotifs]);
          }

          if (Array.isArray(data.whatsapp)) {
            setWhatsapp(data.whatsapp);
          }

          if (Array.isArray(data.payments)) {
            setPayments(data.payments);
          }

          if (Array.isArray(data.audits)) {
            setAudits(data.audits);
          }

          if (data.stats) {
            if (typeof data.stats.liveBlogsCount === "number") {
              setLiveBlogsCount(data.stats.liveBlogsCount);
            }
            if (typeof data.stats.liveProjectsCount === "number") {
              setLiveProjectsCount(data.stats.liveProjectsCount);
            }
          }

          if (showManualToast) {
            showToast("✓ Website inquiries, CMS & database synced!");
          }
        }
      }
    } catch (err) {
      console.warn("Sync error:", err);
      if (showManualToast) {
        showToast("⚠️ Cloud database connection temporarily unavailable.");
      }
    } finally {
      setIsSyncing(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) return;
    const initTimer = setTimeout(() => {
      void syncDatabaseFeed(false);
    }, 0);
    const interval = setInterval(() => {
      void syncDatabaseFeed(false);
    }, 25000);
    return () => {
      clearTimeout(initTimer);
      clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  const handleExportExcel = () => {
    try {
      const wb = XLSX.utils.book_new();

      const wsLeads = XLSX.utils.json_to_sheet(
        leads.map((l) => ({
          ID: l.id,
          Channel: l.channelLabel || "Form",
          Name: l.name,
          Email: l.email,
          Phone: l.phone,
          Country: l.country,
          Service: l.service,
          Budget: l.budget,
          Status: l.status,
          SourcePage: l.sourceUrl,
          Message: l.message,
          Date: l.createdAt,
        }))
      );
      XLSX.utils.book_append_sheet(wb, wsLeads, "All Website Inquiries");

      const wsWhatsApp = XLSX.utils.json_to_sheet(
        whatsapp.map((w) => ({
          ID: w.id,
          Client: w.clientName,
          Phone: w.phoneNumber,
          Country: w.country,
          Message: w.message,
          Status: w.status,
          Date: `${w.date} ${w.time}`,
        }))
      );
      XLSX.utils.book_append_sheet(wb, wsWhatsApp, "WhatsApp Inbox");

      const wsPayments = XLSX.utils.json_to_sheet(
        payments.map((p) => ({
          ID: p.id,
          Client: p.clientName,
          Email: p.clientEmail,
          Service: p.service,
          Total: p.amount,
          Paid: p.paidAmount,
          Remaining: p.pendingAmount,
          Rail: p.rail,
          Status: p.status,
          Reference: p.txnRef,
          Date: p.date,
        }))
      );
      XLSX.utils.book_append_sheet(wb, wsPayments, "Payments Ledger");

      const wsAudits = XLSX.utils.json_to_sheet(
        audits.map((a) => ({
          ID: a.id,
          Domain: a.domain,
          OverallScore: a.overallScore,
          Speed: a.performanceScore,
          SEO: a.seoScore,
          Security: a.mobileScore,
          Status: a.status,
          Date: a.date,
        }))
      );
      XLSX.utils.book_append_sheet(wb, wsAudits, "SEO Audits");

      XLSX.writeFile(
        wb,
        `BalajiPrimeMedia_Master_Database_${new Date().toISOString().slice(0, 10)}.xlsx`
      );
      showToast("✓ Excel workbook exported successfully!");
    } catch (err) {
      console.error("Export Excel error:", err);
      showToast("⚠️ Error exporting Excel file.");
    }
  };

  const handleAddLead = async (newLeadData: Omit<LeadItem, "id" | "createdAt">) => {
    const newLead: LeadItem = {
      ...newLeadData,
      id: `BPM-LEAD-${Date.now().toString().slice(-4)}`,
      rawCollection: "leads",
      channel: "form",
      channelLabel: "Manual Entry",
      createdAt: new Date().toISOString(),
    };
    setLeads((prev) => [newLead, ...prev]);
    showToast(`✓ Inquiry for ${newLead.name} saved!`);

    try {
      await fetch("/api/db/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newLead.name,
          email: newLead.email,
          phone: newLead.phone,
          service: newLead.service,
          budget: newLead.budget,
          message: newLead.message,
          website: newLead.website,
          notes: newLead.notes,
          sourceUrl: "/Radhe",
        }),
      });
      await syncDatabaseFeed(false);
    } catch {}
  };

  const handleAddPayment = (payData: Omit<PaymentItem, "id" | "date" | "time">) => {
    const newPayment: PaymentItem = {
      ...payData,
      id: `BPM-TXN-${Date.now().toString().slice(-6)}`,
      date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
      time: new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }) + " IST",
    };
    setPayments((prev) => [newPayment, ...prev]);
    showToast(`✓ Payment of ${newPayment.amount} recorded!`);
  };

  const handleCreateInvoice = (invoice: InvoiceItem) => {
    setInvoices((prev) => [invoice, ...prev]);
    setPreviewInvoice(invoice);
    showToast(`✓ Invoice ${invoice.invoiceNo} issued!`);
  };

  const handleRunAudit = async (domain: string) => {
    setIsScanningAudit(true);
    showToast(`🔍 Scanning ${domain}...`);

    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: domain }),
      });
      const data = await res.json();

      if (!res.ok || data.error) {
        showToast(`⚠️ ${data.error || "Could not scan domain."}`);
        return;
      }

      const seo = Math.round(data.scores?.seo ?? 0);
      const speed = Math.round(data.scores?.speed ?? 0);
      const security = Math.round(data.scores?.security ?? 0);
      const overall = Math.round((seo + speed + security) / 3);

      const newAudit: AuditItem = {
        id: data.auditId || `AUD-${Date.now().toString().slice(-4)}`,
        domain: data.domain || domain.replace(/^https?:\/\//i, ""),
        url: data.url,
        overallScore: overall,
        performanceScore: speed,
        seoScore: seo,
        mobileScore: security,
        status: overall >= 75 ? "Healthy" : overall >= 50 ? "Attention" : "Critical",
        date: "Live Just Now",
        responseTimeMs: data.metrics?.responseTimeMs,
        httpStatus: data.httpStatus,
        title: data.metrics?.title,
        issuesCount: data.issues?.length ?? 0,
        topIssues: Array.isArray(data.issues)
          ? data.issues.slice(0, 3).map((iss: { impact: string; text: string }) => `[${iss.impact}] ${iss.text}`)
          : [],
        hasRobotsTxt: data.metrics?.hasRobotsTxt,
        hasSitemap: data.metrics?.hasSitemap,
      };

      setAudits((prev) => [newAudit, ...prev]);
      showToast(`✓ Audit Complete (${newAudit.domain}): ${overall}/100`);
    } catch {
      showToast("⚠️ Network error while scanning website.");
    } finally {
      setIsScanningAudit(false);
    }
  };

  // Persist Lead/Inquiry Status Updates to Neon & Local DB
  const handleUpdateLeadStatus = async (
    leadId: string,
    newStatus: LeadItem["status"],
    rawCollection: "leads" | "interactions" = "leads"
  ) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, status: newStatus } : l))
    );

    const endpoint = rawCollection === "interactions" ? "/api/db/interactions" : "/api/db/leads";
    try {
      await fetch(endpoint, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: leadId, status: newStatus }),
      });
      showToast("✓ Status saved to database");
    } catch {
      showToast("⚠️ Status updated locally");
    }
  };

  const handleDeleteInquiry = async (
    leadId: string,
    rawCollection: "leads" | "interactions" = "leads"
  ) => {
    setLeads((prev) => prev.filter((l) => l.id !== leadId));
    const endpoint = rawCollection === "interactions" ? "/api/db/interactions" : "/api/db/leads";
    try {
      await fetch(`${endpoint}?id=${encodeURIComponent(leadId)}`, { method: "DELETE" });
      showToast("✓ Inquiry archived");
    } catch {
      showToast("⚠️ Could not remove inquiry from server");
    }
  };

  const handleUpdateWhatsAppStatus = async (
    item: WhatsAppItem,
    nextStatus: WhatsAppItem["status"]
  ) => {
    setWhatsapp((prev) =>
      prev.map((w) => (w.id === item.id ? { ...w, status: nextStatus } : w))
    );
    const dbStatus: LeadItem["status"] =
      nextStatus === "Converted" ? "converted" : nextStatus === "Follow-up" ? "contacted" : "new";
    const endpoint = item.rawCollection === "interactions" ? "/api/db/interactions" : "/api/db/leads";
    try {
      await fetch(endpoint, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, status: dbStatus }),
      });
      showToast("✓ WhatsApp status saved");
    } catch {}
  };

  const handleDeleteWhatsApp = async (item: WhatsAppItem) => {
    setWhatsapp((prev) => prev.filter((w) => w.id !== item.id));
    const endpoint = item.rawCollection === "interactions" ? "/api/db/interactions" : "/api/db/leads";
    try {
      await fetch(`${endpoint}?id=${encodeURIComponent(item.id)}`, { method: "DELETE" });
      showToast("✓ Conversation archived");
    } catch {}
  };

  const filteredLeads = useMemo(
    () => leads.filter((l) => matchesAdminDateFilter(l.createdAt, dateFilter)),
    [leads, dateFilter]
  );

  const filteredWhatsApp = useMemo(
    () => whatsapp.filter((w) => matchesAdminDateFilter(w.createdAt, dateFilter)),
    [whatsapp, dateFilter]
  );

  const filteredPayments = useMemo(
    () => payments.filter((p) => matchesAdminDateFilter(p.createdAt, dateFilter)),
    [payments, dateFilter]
  );

  const filteredAudits = useMemo(
    () => audits.filter((a) => matchesAdminDateFilter(a.createdAt, dateFilter)),
    [audits, dateFilter]
  );

  const activeFilterLabel = formatAdminDateFilterLabel(dateFilter);
  const showDateFilterBar =
    activeView === "overview" ||
    activeView === "leads" ||
    activeView === "whatsapp" ||
    activeView === "finances" ||
    activeView === "invoices" ||
    activeView === "audits";

  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-[#090d16] flex items-center justify-center p-4">
        <div className="flex flex-col items-center gap-3 animate-in fade-in duration-200">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#4f46e5] to-[#818cf8] p-0.5 shadow-xl shadow-indigo-900/40">
            <div className="w-full h-full rounded-[14px] bg-[#090d16] flex items-center justify-center">
              <span className="font-black text-xl text-white tracking-wider">BP</span>
            </div>
          </div>
          <span className="text-xs font-bold text-slate-400">Verifying Session...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <AdminLoginView
        onLoginSuccess={() => {
          setIsAuthenticated(true);
          showToast("Welcome back, Rahul Swami!");
        }}
      />
    );
  }

  return (
    <div
      className={`min-h-screen w-full overflow-x-hidden font-sans flex flex-row relative transition-colors duration-300 ${
        isDark ? "bg-[#090d16] text-slate-100 dark" : "bg-[#f8fafc] text-slate-900"
      }`}
    >
      {toastMessage && (
        <div className="fixed bottom-4 sm:bottom-6 left-4 right-4 sm:left-auto sm:right-6 z-50 bg-[#0f172a] text-white px-4 sm:px-5 py-3 rounded-2xl shadow-2xl border border-slate-700/80 text-xs font-bold flex items-center gap-2.5 animate-in slide-in-from-bottom-4 duration-200">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>{toastMessage}</span>
        </div>
      )}

      <AdminSidebar
        activeView={activeView}
        setActiveView={setActiveView}
        isOpenMobile={isOpenMobile}
        setIsOpenMobile={setIsOpenMobile}
        onLogout={handleLogout}
        leadCount={filteredLeads.filter((l) => l.status === "new").length}
        whatsappCount={filteredWhatsApp.length}
        paymentCount={filteredPayments.length}
        auditCount={filteredAudits.length}
        blogCount={liveBlogsCount}
        projectCount={liveProjectsCount}
      />

      <div
        className={`flex-1 flex flex-col min-w-0 min-h-screen overflow-x-clip ${
          isDark ? "bg-[#090d16]" : "bg-[#f8fafc]"
        }`}
      >
        <AdminHeader
          onToggleMobileMenu={() => setIsOpenMobile(!isOpenMobile)}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          isDark={isDark}
          onToggleTheme={toggleTheme}
          onSyncDatabase={() => syncDatabaseFeed(true)}
          isSyncing={isSyncing}
          onExportExcel={handleExportExcel}
          notifications={notifications}
          onMarkNotificationRead={(id) =>
            setNotifications((prev) =>
              prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
            )
          }
          currencyRegion={currencyRegion}
          setCurrencyRegion={setCurrencyRegion}
          onNavigateToWhatsApp={() => setActiveView("whatsapp")}
        />

        <main className="flex-1 p-3 sm:p-5 lg:p-8 max-w-7xl w-full mx-auto">
          {showDateFilterBar && (
            <AdminDateFilterBar
              filter={dateFilter}
              onChange={setDateFilter}
              filteredCount={
                activeView === "whatsapp"
                  ? filteredWhatsApp.length
                  : activeView === "finances" || activeView === "invoices"
                  ? filteredPayments.length
                  : activeView === "audits"
                  ? filteredAudits.length
                  : filteredLeads.length
              }
              totalCount={
                activeView === "whatsapp"
                  ? whatsapp.length
                  : activeView === "finances" || activeView === "invoices"
                  ? payments.length
                  : activeView === "audits"
                  ? audits.length
                  : leads.length
              }
            />
          )}

          {activeView === "overview" && (
            <OverviewView
              leads={filteredLeads}
              allLeads={leads}
              whatsapp={filteredWhatsApp}
              payments={filteredPayments}
              audits={filteredAudits}
              liveBlogsCount={liveBlogsCount}
              liveProjectsCount={liveProjectsCount}
              activeFilterLabel={activeFilterLabel}
              onNavigate={(v) => setActiveView(v)}
              onOpenAddLeadModal={() => setIsAddLeadOpen(true)}
              onOpenAddPaymentModal={() => setIsAddPaymentOpen(true)}
              onOpenCreateInvoiceModal={() => {
                setPrefillLeadForInvoice(null);
                setPrefillServiceForInvoice(null);
                setIsCreateInvoiceOpen(true);
              }}
              currencyRegion={currencyRegion}
            />
          )}

          {activeView === "leads" && (
            <LeadsView
              leads={filteredLeads}
              globalSearch={searchQuery}
              onOpenAddLeadModal={() => setIsAddLeadOpen(true)}
              onOpenCreateInvoiceWithLead={(lead) => {
                setPrefillLeadForInvoice(lead);
                setPrefillServiceForInvoice(null);
                setIsCreateInvoiceOpen(true);
              }}
              onUpdateLeadStatus={handleUpdateLeadStatus}
              onDeleteLead={handleDeleteInquiry}
              onExportExcel={handleExportExcel}
            />
          )}

          {activeView === "services" && (
            <ServicesView
              services={services}
              globalSearch={searchQuery}
              onOpenCreateInvoiceWithService={(svc) => {
                setPrefillServiceForInvoice(svc);
                setPrefillLeadForInvoice(null);
                setIsCreateInvoiceOpen(true);
              }}
            />
          )}

          {activeView === "publishers" && (
            <PublishersView publishers={publishers} globalSearch={searchQuery} />
          )}

          {activeView === "blogs" && (
            <BlogsView
              globalSearch={searchQuery}
              onCountChange={(count) => setLiveBlogsCount(count)}
            />
          )}

          {activeView === "projects" && (
            <ProjectsView
              projects={projects}
              globalSearch={searchQuery}
              onOpenCreateProjectModal={() => {
                const newPr: ProjectItem = {
                  id: `PRJ-${Date.now().toString().slice(-4)}`,
                  name: "Client Delivery Sprint",
                  clientName: "New Client",
                  domain: "client.com",
                  category: "Web & SEO",
                  budget: "$2,500",
                  timeline: "4 Weeks",
                  progress: 25,
                  status: "Planning",
                  createdAt: new Date().toISOString(),
                };
                setProjects((prev) => [newPr, ...prev]);
                showToast("✓ Internal client sprint added");
              }}
              onCountChange={(count) => setLiveProjectsCount(count)}
            />
          )}

          {(activeView === "finances" || activeView === "invoices") && (
            <FinancesView
              payments={filteredPayments}
              invoices={invoices}
              globalSearch={searchQuery}
              onOpenAddPaymentModal={() => setIsAddPaymentOpen(true)}
              onOpenCreateInvoiceModal={() => {
                setPrefillLeadForInvoice(null);
                setPrefillServiceForInvoice(null);
                setIsCreateInvoiceOpen(true);
              }}
              onPreviewInvoice={(inv) => setPreviewInvoice(inv)}
              currencyRegion={currencyRegion}
            />
          )}

          {activeView === "audits" && (
            <AuditsView
              audits={filteredAudits}
              globalSearch={searchQuery}
              onRunAudit={handleRunAudit}
              isScanning={isScanningAudit}
            />
          )}

          {activeView === "whatsapp" && (
            <WhatsAppView
              conversations={filteredWhatsApp}
              globalSearch={searchQuery}
              onOpenAddWhatsAppModal={() => setIsAddLeadOpen(true)}
              onUpdateStatus={handleUpdateWhatsAppStatus}
              onDeleteConversation={handleDeleteWhatsApp}
            />
          )}
        </main>
      </div>

      <AddLeadModal
        isOpen={isAddLeadOpen}
        onClose={() => setIsAddLeadOpen(false)}
        onAddLead={handleAddLead}
        services={services}
      />

      <AddPaymentModal
        isOpen={isAddPaymentOpen}
        onClose={() => setIsAddPaymentOpen(false)}
        onAddPayment={handleAddPayment}
      />

      <CreateInvoiceModal
        isOpen={isCreateInvoiceOpen}
        onClose={() => setIsCreateInvoiceOpen(false)}
        onCreateInvoice={handleCreateInvoice}
        prefillLead={prefillLeadForInvoice}
        prefillService={prefillServiceForInvoice}
      />

      <InvoicePreviewModal
        invoice={previewInvoice}
        onClose={() => setPreviewInvoice(null)}
      />
    </div>
  );
}
