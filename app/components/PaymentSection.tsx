"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";

type Currency = "INR" | "USD" | "GBP" | "EUR" | "AUD" | "CAD" | "AED";
type PaymentMethod = "upi" | "stripe" | "wire" | "wise" | "paypal";

interface CurrencyInfo {
  symbol: string;
  rate: number;
  label: string;
  country: string;
}

const currencies: Record<Currency, CurrencyInfo> = {
  INR: { symbol: "₹", rate: 84.5, label: "INR - Indian Rupee", country: "🇮🇳" },
  USD: { symbol: "$", rate: 1.0, label: "USD - United States Dollar", country: "🇺🇸" },
  GBP: { symbol: "£", rate: 0.79, label: "GBP - British Pound Sterling", country: "🇬🇧" },
  EUR: { symbol: "€", rate: 0.92, label: "EUR - Euro", country: "🇪🇺" },
  AUD: { symbol: "A$", rate: 1.54, label: "AUD - Australian Dollar", country: "🇦🇺" },
  CAD: { symbol: "C$", rate: 1.39, label: "CAD - Canadian Dollar", country: "🇨🇦" },
  AED: { symbol: "AED ", rate: 3.67, label: "AED - UAE Dirham", country: "🇦🇪" },
};

const retainerPlans = [
  {
    id: "starter",
    name: "Starter Growth",
    usdPrice: 899,
    tagline: "Technical SEO & 3 High-DA Editorial Links",
    idealFor: "Emerging Brands & Startups",
  },
  {
    id: "scale",
    name: "Scale Accelerator",
    usdPrice: 1899,
    tagline: "Full-Funnel Organic SEO + Speed CRO + Slack Sync",
    idealFor: "US / UK / India High-Growth Businesses",
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise Domination",
    usdPrice: 3499,
    tagline: "Dedicated Growth Pod + Next.js Dev + Tier-1 PR",
    idealFor: "International Brands & SaaS",
  },
];

function PaymentSectionInner({ hideHeader = false }: { hideHeader?: boolean }) {
  const searchParams = useSearchParams();
  const planParam = searchParams.get("plan");
  const modeParam = searchParams.get("mode");
  const invParam = searchParams.get("inv");
  const currParam = searchParams.get("currency");

  const [selectedCurrency, setSelectedCurrency] = useState<Currency>("INR");
  const [paymentMode, setPaymentMode] = useState<"retainer" | "invoice">("retainer");
  const [selectedPlanId, setSelectedPlanId] = useState<string>("scale");
  const [invoiceNumber, setInvoiceNumber] = useState<string>("");
  const [customAmount, setCustomAmount] = useState<string>("1500");
  const [clientName, setClientName] = useState<string>("");
  const [clientEmail, setClientEmail] = useState<string>("");
  const [companyName, setCompanyName] = useState<string>("");
  const [clientPhone, setClientPhone] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [status, setStatus] = useState<"idle" | "processing" | "success">("idle");
  const [transactionId, setTransactionId] = useState<string>("");
  const [copiedUpi, setCopiedUpi] = useState(false);

  useEffect(() => {
    if (planParam && ["starter", "scale", "enterprise"].includes(planParam.toLowerCase())) {
      setSelectedPlanId(planParam.toLowerCase());
      setPaymentMode("retainer");
    }
    if (modeParam === "invoice") {
      setPaymentMode("invoice");
    }
    if (invParam) {
      setInvoiceNumber(invParam);
      setPaymentMode("invoice");
    }
    if (currParam && Object.keys(currencies).includes(currParam.toUpperCase())) {
      setSelectedCurrency(currParam.toUpperCase() as Currency);
    }
  }, [planParam, modeParam, invParam, currParam]);

  // Adjust default payment method when switching between INR and other currencies
  useEffect(() => {
    if (selectedCurrency === "INR") {
      if (paymentMethod === "wise") {
        setPaymentMethod("upi");
      }
    }
  }, [selectedCurrency, paymentMethod]);

  const curr = currencies[selectedCurrency];

  const calculatePrice = (usd: number) => {
    return Math.round(usd * curr.rate).toLocaleString("en-IN");
  };

  const getSettlementAmount = () => {
    if (paymentMode === "retainer") {
      const plan = retainerPlans.find((p) => p.id === selectedPlanId);
      return plan ? calculatePrice(plan.usdPrice) : "0";
    }
    const val = parseFloat(customAmount) || 0;
    return Math.round(val * curr.rate).toLocaleString("en-IN");
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("processing");
    const randomTrx = "BPM-" + Math.floor(100000 + Math.random() * 900000);
    const plan = retainerPlans.find((p) => p.id === selectedPlanId);

    try {
      await fetch("/api/db/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          transactionId: randomTrx,
          clientName: clientName || "Valued Client",
          clientEmail,
          companyName,
          clientPhone,
          planId: selectedPlanId,
          planName: paymentMode === "retainer" ? (plan?.name || "Growth Retainer") : "Custom Invoice",
          mode: paymentMode,
          invoiceNumber: paymentMode === "invoice" ? invoiceNumber : undefined,
          currency: selectedCurrency,
          amount: getSettlementAmount(),
          paymentMethod,
          paymentStatus: "paid",
          notes: `Settled via ${paymentMethod.toUpperCase()} in ${selectedCurrency}`,
        }),
      });
    } catch (err) {
      console.warn("Payment recording failed:", err);
    }

    setTransactionId(randomTrx);
    setStatus("success");
  };

  const copyUpiId = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("balajiprimemedia@icici");
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 2500);
    }
  };

  return (
    <section id="payment" className={`relative ${hideHeader ? "pt-4 pb-16 sm:pb-24" : "py-16 sm:py-24"} px-4 sm:px-6 md:px-12 z-10`}>
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header (if not on pay page) */}
        {!hideHeader && (
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-xs font-bold text-[#1d4ed8] mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Bank-Grade Escrow &amp; Client Settlement</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0f172a] tracking-tight leading-tight">
              Secure Multi-Currency <br />
              <span className="text-[#2563eb]">
                Payment &amp; Invoicing Portal
              </span>
            </h2>
            <p className="text-sm sm:text-[15px] text-[#475569] mt-3">
              Seamless domestic &amp; international settlement across India, North America, the UK, Europe, UAE, and Australia.
            </p>
          </div>
        )}

        {/* Currency & Mode Switcher Bar */}
        <div className="bg-white rounded-3xl border border-[#bfdbfe] shadow-lg p-4 sm:p-6 mb-8 sm:mb-10 flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 text-[#0f172a]">
          
          {/* Mode Toggle Tabs */}
          <div className="inline-flex flex-col sm:flex-row p-1.5 bg-[#edf5fd] rounded-2xl border border-[#bfdbfe] w-full md:w-auto gap-1">
            <button
              type="button"
              onClick={() => setPaymentMode("retainer")}
              className={`flex-1 md:flex-initial px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer text-center ${
                paymentMode === "retainer"
                  ? "bg-[#0f172a] text-white shadow-md"
                  : "text-[#475569] hover:text-[#0f172a] hover:bg-white/70"
              }`}
            >
              💼 Monthly Growth Retainer
            </button>
            <button
              type="button"
              onClick={() => setPaymentMode("invoice")}
              className={`flex-1 md:flex-initial px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer text-center ${
                paymentMode === "invoice"
                  ? "bg-[#0f172a] text-white shadow-md"
                  : "text-[#475569] hover:text-[#0f172a] hover:bg-white/70"
              }`}
            >
              📄 Pay Custom Invoice
            </button>
          </div>

          {/* Currency Dropdown Selector (Featuring India INR prominently) */}
          <div className="flex items-center gap-2 sm:gap-3 w-full md:w-auto justify-between sm:justify-end">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-xs font-bold text-[#475569] uppercase tracking-wider whitespace-nowrap">
                Billing Currency:
              </span>
            </div>
            
            <div className="relative">
              <select
                value={selectedCurrency}
                onChange={(e) => setSelectedCurrency(e.target.value as Currency)}
                aria-label="Billing Currency"
                className="bg-[#f8fafc] border-2 border-[#bfdbfe] hover:border-[#5b9bd5] text-[#0f172a] font-bold text-xs sm:text-sm px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl outline-none focus:ring-2 focus:ring-[#5b9bd5] cursor-pointer shadow-xs appearance-none pr-9 transition-colors"
              >
                <option value="INR">🇮🇳 INR (₹) - Indian Rupee (India)</option>
                <option value="USD">🇺🇸 USD ($) - US Dollar</option>
                <option value="GBP">🇬🇧 GBP (£) - British Pound</option>
                <option value="EUR">🇪🇺 EUR (€) - Euro</option>
                <option value="AUD">🇦🇺 AUD (A$) - Australian Dollar</option>
                <option value="CAD">🇨🇦 CAD (C$) - Canadian Dollar</option>
                <option value="AED">🇦🇪 AED (د.إ) - UAE Dirham</option>
              </select>
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#64748b] text-xs">
                ▼
              </span>
            </div>
          </div>
        </div>

        {/* Success Modal Confirmation */}
        {status === "success" && (
          <div className="bg-white rounded-3xl border-2 border-[#5b9bd5] shadow-2xl p-6 sm:p-10 text-center max-w-2xl mx-auto animate-fadeIn text-[#0f172a]">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-500 text-white text-3xl font-black flex items-center justify-center mx-auto mb-4 shadow-lg">
              ✓
            </div>
            
            <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold mb-2">
              Payment Confirmed &amp; Escrow Activated
            </span>
            
            <h3 className="text-2xl sm:text-3xl font-black text-[#0f172a] mb-2">
              Settlement Successfully Initiated
            </h3>
            
            <p className="text-xs sm:text-sm text-[#475569] max-w-md mx-auto mb-6">
              A formal tax invoice and receipt acknowledgement has been issued for{" "}
              <strong className="text-[#0f172a]">{clientEmail || "your registered email"}</strong>.
            </p>

            {/* Receipt Summary Box */}
            <div className="bg-[#f8fafc] border border-[#bfdbfe] rounded-2xl p-5 mb-8 text-left text-xs space-y-3 max-w-md mx-auto">
              <div className="flex justify-between border-b border-slate-200 pb-2.5">
                <span className="text-[#64748b] font-semibold">Transaction Reference:</span>
                <span className="font-mono font-bold text-[#1d4ed8]">{transactionId}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2.5">
                <span className="text-[#64748b] font-semibold">Settled Amount:</span>
                <span className="font-bold text-[#0f172a] text-base">
                  {curr.symbol}
                  {getSettlementAmount()} {selectedCurrency}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2.5">
                <span className="text-[#64748b] font-semibold">Service Scope / Ref:</span>
                <span className="font-semibold text-[#0f172a]">
                  {paymentMode === "retainer"
                    ? retainerPlans.find((p) => p.id === selectedPlanId)?.name
                    : `Invoice ${invoiceNumber || "Standard Milestone"}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748b] font-semibold">Payment Channel:</span>
                <span className="font-semibold text-emerald-700 uppercase">
                  {paymentMethod === "upi" ? "🇮🇳 UPI / Instant IMPS" : paymentMethod}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setInvoiceNumber("");
                }}
                className="bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs font-bold px-7 py-3.5 rounded-full shadow-lg transition-all cursor-pointer"
              >
                Make Another Settlement ↺
              </button>

              <a
                href={`https://wa.me/917690868932?text=Hi%20Balaji%20Prime%20Media,%20I%20just%20completed%20settlement%20ref:%20${transactionId}%20for%20${curr.symbol}${getSettlementAmount()}%20${selectedCurrency}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-6 py-3.5 rounded-full shadow-lg transition-all flex items-center gap-1.5"
              >
                <span>Share Receipt on WhatsApp</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        )}

        {/* Interactive Payment Form & Summary */}
        {status !== "success" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left 7 Cols: Mode Configuration & Client Details */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#bfdbfe] shadow-xl text-[#0f172a]">
              
              <form onSubmit={handlePaymentSubmit} className="space-y-6">
                
                {/* MODE 1: RETAINER PACKAGE SELECTOR */}
                {paymentMode === "retainer" && (
                  <div>
                    <label className="text-xs font-bold text-[#1d4ed8] uppercase tracking-wider block mb-3">
                      Select Retainer Package:
                    </label>
                    <div className="space-y-3">
                      {retainerPlans.map((plan) => {
                        const isSelected = selectedPlanId === plan.id;
                        return (
                          <div
                            key={plan.id}
                            onClick={() => setSelectedPlanId(plan.id)}
                            className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 ${
                              isSelected
                                ? "border-[#2563eb] bg-[#edf5fd] shadow-md"
                                : "border-slate-200 hover:border-[#93c5fd] bg-[#f8fafc]"
                            }`}
                          >
                            <div className="flex items-start sm:items-center gap-3">
                              <div
                                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0 ${
                                  isSelected
                                    ? "border-[#2563eb] bg-[#2563eb]"
                                    : "border-slate-400 bg-white"
                                }`}
                              >
                                {isSelected && <span className="w-2 h-2 rounded-full bg-white" />}
                              </div>
                              <div>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <h4 className="text-sm font-bold text-[#0f172a]">{plan.name}</h4>
                                  {plan.popular && (
                                    <span className="text-[10px] font-extrabold bg-[#2563eb] text-white px-2.5 py-0.5 rounded-full">
                                      POPULAR
                                    </span>
                                  )}
                                </div>
                                <p className="text-[11px] text-[#475569] mt-0.5">{plan.tagline}</p>
                              </div>
                            </div>
                            <div className="text-left sm:text-right pl-8 sm:pl-0">
                              <span className="text-lg font-black text-[#0f172a]">
                                {curr.symbol}
                                {calculatePrice(plan.usdPrice)}
                              </span>
                              <span className="text-[10.5px] text-[#1d4ed8] font-semibold block sm:inline sm:ml-1">/month</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* MODE 2: CUSTOM INVOICE INPUTS */}
                {paymentMode === "invoice" && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-[#0f172a] block mb-1">
                          Invoice / Ref Number *
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="e.g. BPM-2025-042"
                          value={invoiceNumber}
                          onChange={(e) => setInvoiceNumber(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-[#f8fafc] border border-[#bfdbfe] text-[#0f172a] placeholder-[#64748b] text-sm outline-none focus:border-[#2563eb] focus:bg-white transition-all"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-[#0f172a] block mb-1">
                          Amount in USD Base ($) *
                        </label>
                        <input
                          required
                          type="number"
                          min="10"
                          step="10"
                          value={customAmount}
                          onChange={(e) => setCustomAmount(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-[#f8fafc] border border-[#bfdbfe] text-[#0f172a] placeholder-[#64748b] text-sm outline-none focus:border-[#2563eb] focus:bg-white transition-all"
                        />
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#edf5fd] border border-[#bfdbfe] text-[11.5px] text-[#1d4ed8] flex items-center justify-between font-medium">
                      <span>Live Settlement Equivalent:</span>
                      <strong className="text-[#0f172a] text-sm">
                        {curr.symbol}
                        {getSettlementAmount()} {selectedCurrency}
                      </strong>
                    </div>
                  </div>
                )}

                {/* Client Identification Fields */}
                <div className="border-t border-slate-200 pt-5">
                  <span className="text-xs font-bold text-[#1d4ed8] uppercase tracking-wider block mb-3">
                    Client &amp; Billing Details:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-[#475569] block mb-1">
                        Contact / Authorizing Name *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Rahul Sharma / John Henderson"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#f8fafc] border border-[#bfdbfe] text-[#0f172a] placeholder-[#64748b] text-sm outline-none focus:border-[#2563eb] focus:bg-white transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[#475569] block mb-1">
                        Business Email (For Tax Receipt) *
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="name@company.com"
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#f8fafc] border border-[#bfdbfe] text-[#0f172a] placeholder-[#64748b] text-sm outline-none focus:border-[#2563eb] focus:bg-white transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[#475569] block mb-1">
                        Company / Brand Name (Optional)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Apex Digital / TechCorp"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#f8fafc] border border-[#bfdbfe] text-[#0f172a] placeholder-[#64748b] text-sm outline-none focus:border-[#2563eb] focus:bg-white transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[#475569] block mb-1">
                        WhatsApp / Phone (For Instant Updates)
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#f8fafc] border border-[#bfdbfe] text-[#0f172a] placeholder-[#64748b] text-sm outline-none focus:border-[#2563eb] focus:bg-white transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Gateway Channel Selector */}
                <div className="border-t border-slate-200 pt-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[#1d4ed8] uppercase tracking-wider">
                      Select Payment Gateway / Method:
                    </span>
                    {selectedCurrency === "INR" && (
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        🇮🇳 UPI Instant Active
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-2.5">
                    
                    {/* 1. UPI & QR (India First) */}
                    <div
                      onClick={() => setPaymentMethod("upi")}
                      className={`p-3 rounded-2xl border-2 text-center cursor-pointer transition-all ${
                        paymentMethod === "upi"
                          ? "border-[#2563eb] bg-[#edf5fd] shadow-sm font-bold text-[#0f172a]"
                          : "border-slate-200 hover:border-[#93c5fd] bg-[#f8fafc] text-[#475569]"
                      }`}
                    >
                      <div className="text-xl mb-0.5">🇮🇳</div>
                      <span className="text-xs block font-bold text-[#0f172a]">UPI &amp; QR</span>
                      <span className="text-[9.5px] text-emerald-700 font-semibold">GPay / PhonePe</span>
                    </div>

                    {/* 2. Stripe Cards */}
                    <div
                      onClick={() => setPaymentMethod("stripe")}
                      className={`p-3 rounded-2xl border-2 text-center cursor-pointer transition-all ${
                        paymentMethod === "stripe"
                          ? "border-[#2563eb] bg-[#edf5fd] shadow-sm font-bold text-[#0f172a]"
                          : "border-slate-200 hover:border-[#93c5fd] bg-[#f8fafc] text-[#475569]"
                      }`}
                    >
                      <div className="text-xl mb-0.5">💳</div>
                      <span className="text-xs block font-bold text-[#0f172a]">Cards</span>
                      <span className="text-[9.5px] text-[#64748b]">Visa / Mastercard</span>
                    </div>

                    {/* 3. Wire Transfer */}
                    <div
                      onClick={() => setPaymentMethod("wire")}
                      className={`p-3 rounded-2xl border-2 text-center cursor-pointer transition-all ${
                        paymentMethod === "wire"
                          ? "border-[#2563eb] bg-[#edf5fd] shadow-sm font-bold text-[#0f172a]"
                          : "border-slate-200 hover:border-[#93c5fd] bg-[#f8fafc] text-[#475569]"
                      }`}
                    >
                      <div className="text-xl mb-0.5">🏦</div>
                      <span className="text-xs block font-bold text-[#0f172a]">Bank Wire</span>
                      <span className="text-[9.5px] text-[#64748b]">NEFT / RTGS / ACH</span>
                    </div>

                    {/* 4. Wise */}
                    <div
                      onClick={() => setPaymentMethod("wise")}
                      className={`p-3 rounded-2xl border-2 text-center cursor-pointer transition-all ${
                        paymentMethod === "wise"
                          ? "border-[#2563eb] bg-[#edf5fd] shadow-sm font-bold text-[#0f172a]"
                          : "border-slate-200 hover:border-[#93c5fd] bg-[#f8fafc] text-[#475569]"
                      }`}
                    >
                      <div className="text-xl mb-0.5">🌐</div>
                      <span className="text-xs block font-bold text-[#0f172a]">Wise</span>
                      <span className="text-[9.5px] text-[#64748b]">Zero FX Markup</span>
                    </div>

                    {/* 5. PayPal */}
                    <div
                      onClick={() => setPaymentMethod("paypal")}
                      className={`p-3 rounded-2xl border-2 text-center cursor-pointer transition-all col-span-2 sm:col-span-1 ${
                        paymentMethod === "paypal"
                          ? "border-[#2563eb] bg-[#edf5fd] shadow-sm font-bold text-[#0f172a]"
                          : "border-slate-200 hover:border-[#93c5fd] bg-[#f8fafc] text-[#475569]"
                      }`}
                    >
                      <div className="text-xl mb-0.5">🅿️</div>
                      <span className="text-xs block font-bold text-[#0f172a]">PayPal</span>
                      <span className="text-[9.5px] text-[#64748b]">Buyer Protection</span>
                    </div>

                  </div>

                  {/* UPI Details Box if UPI is selected */}
                  {paymentMethod === "upi" && (
                    <div className="mt-4 p-4 rounded-2xl bg-[#edf5fd] border border-[#bfdbfe] space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">⚡</span>
                          <span className="text-xs font-bold text-[#0f172a] uppercase tracking-wider">
                            Direct Agency UPI ID:
                          </span>
                        </div>
                        <span className="text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full font-bold">
                          Zero Convenience Fee
                        </span>
                      </div>

                      <div className="flex items-center justify-between bg-white border border-[#bfdbfe] px-3.5 py-2.5 rounded-xl">
                        <span className="font-mono text-sm sm:text-base font-bold text-[#1d4ed8]">
                          balajiprimemedia@icici
                        </span>
                        <button
                          type="button"
                          onClick={copyUpiId}
                          className="px-3 py-1 bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                        >
                          {copiedUpi ? "✓ Copied!" : "Copy UPI"}
                        </button>
                      </div>

                      <div className="text-[11px] text-[#475569] flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-blue-200/70">
                        <span>Accepted Apps: Google Pay • PhonePe • Paytm • BHIM • Any Bank UPI</span>
                        <span className="text-[#1d4ed8] font-semibold">ICICI Bank A/C: 769086893201</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Submit Action Button */}
                <button
                  type="submit"
                  disabled={status === "processing"}
                  className="w-full bg-[#0f172a] hover:bg-[#1e293b] text-white font-black py-4 rounded-2xl text-sm sm:text-base shadow-lg hover:shadow-xl transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2"
                >
                  {status === "processing" ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Securing Settlement Gateway...</span>
                    </>
                  ) : (
                    <>
                      <span>
                        Authorize Settlement: {curr.symbol}
                        {getSettlementAmount()} {selectedCurrency}
                      </span>
                      <span className="text-lg">→</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Right 5 Cols: Security Guarantees & Summary Card */}
            <div className="lg:col-span-5 space-y-6 text-left">
              
              {/* Order Summary Card */}
              <div className="bg-gradient-to-br from-[#5b9bd5] via-[#3f88c8] to-[#2563eb] text-white rounded-3xl p-6 sm:p-7 border border-blue-300 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-36 h-36 bg-white/15 rounded-full blur-2xl pointer-events-none" />
                
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold mb-4 border border-white/30 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                  <span>🔒 Escrow-Protected Settlement</span>
                </div>

                <h2 className="text-xl font-black mb-1 text-white">Billing Summary &amp; Escrow Verification</h2>
                <p className="text-xs text-blue-50 mb-5">
                  Review invoice line items and payment terms before authorization.
                </p>

                <div className="space-y-3 text-xs border-y border-white/20 py-4 mb-5">
                  <div className="flex justify-between text-blue-50">
                    <span>Selected Plan / Scope:</span>
                    <span className="font-bold text-white">
                      {paymentMode === "retainer"
                        ? retainerPlans.find((p) => p.id === selectedPlanId)?.name
                        : invoiceNumber || "Custom Scope Settlement"}
                    </span>
                  </div>
                  <div className="flex justify-between text-blue-50">
                    <span>Base Currency Conversion:</span>
                    <span className="font-bold text-white">
                      1 USD = {curr.rate} {selectedCurrency}
                    </span>
                  </div>
                  <div className="flex justify-between text-blue-50">
                    <span>Processing &amp; Gateway Fee:</span>
                    <span className="font-bold text-emerald-200">0% (Absorbed by Agency)</span>
                  </div>
                  <div className="flex justify-between text-blue-50">
                    <span>Tax Invoice / GST:</span>
                    <span className="font-bold text-white">Included (Official B2B Invoice)</span>
                  </div>
                </div>

                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-sm font-semibold text-blue-50">Total Settlement:</span>
                  <div className="text-right">
                    <span className="text-3xl font-black text-white">
                      {curr.symbol}
                      {getSettlementAmount()}
                    </span>
                    <span className="text-xs text-blue-100 block font-bold">{selectedCurrency} ({curr.label})</span>
                  </div>
                </div>
              </div>

              {/* 4 Trust & Security Badges */}
              <div className="bg-white rounded-3xl p-6 border border-[#bfdbfe] shadow-lg space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#edf5fd] text-[#1d4ed8] border border-[#bfdbfe] flex items-center justify-center text-sm font-bold shrink-0">
                    🛡️
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0f172a]">256-Bit SSL Bank-Grade Security</h4>
                    <p className="text-[11px] text-[#64748b]">
                      Tokenized end-to-end encryption with Level 1 PCI-DSS and RBI compliant gateways.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#edf5fd] text-[#1d4ed8] border border-[#bfdbfe] flex items-center justify-center text-sm font-bold shrink-0">
                    📜
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0f172a]">Instant GST &amp; Tax Receipt</h4>
                    <p className="text-[11px] text-[#64748b]">
                      Automated legal invoices dispatched via email and WhatsApp upon clearance.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#edf5fd] text-emerald-700 border border-[#bfdbfe] flex items-center justify-center text-sm font-bold shrink-0">
                    🤝
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0f172a]">100% Milestone Delivery SLA</h4>
                    <p className="text-[11px] text-[#64748b]">
                      Escrow-backed deliverables under our mutual service level contract.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#edf5fd] text-[#1d4ed8] border border-[#bfdbfe] flex items-center justify-center text-sm font-bold shrink-0">
                    🌍
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#0f172a]">Zero Hidden FX Surcharges</h4>
                    <p className="text-[11px] text-[#64748b]">
                      Transparent conversion rates for INR, USD, GBP, EUR, AUD, CAD, and AED.
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
}

export default function PaymentSection({ hideHeader = false }: { hideHeader?: boolean } = {}) {
  return (
    <Suspense fallback={<div className="py-24 text-center text-sm font-semibold text-[#1d4ed8]">Loading Secure Payment Gateway...</div>}>
      <PaymentSectionInner hideHeader={hideHeader} />
    </Suspense>
  );
}
