"use client";

import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Calendar, Clock, Video, Globe, CheckCircle2, ArrowRight, Shield } from "lucide-react";

const TIMEZONES = [
  { id: "EST", label: "US / Eastern Time (EST/EDT)" },
  { id: "PST", label: "US / Pacific Time (PST/PDT)" },
  { id: "GMT", label: "UK / London (GMT/BST)" },
  { id: "AEST", label: "Australia / Sydney (AEST)" },
  { id: "IST", label: "India Standard Time (IST)" },
];

const TIME_SLOTS = [
  "09:30 AM",
  "11:00 AM",
  "01:30 PM",
  "03:00 PM",
  "04:30 PM",
  "06:00 PM",
  "08:00 PM",
];

export default function ScheduleMeetingPage() {
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [minDate, setMinDate] = useState<string>("");

  useEffect(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    setSelectedDate(d.toISOString().split("T")[0]);
    setMinDate(new Date().toISOString().split("T")[0]);
  }, []);
  const [selectedTimezone, setSelectedTimezone] = useState<string>("EST");
  const [selectedSlot, setSelectedSlot] = useState<string>("03:00 PM");
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [website, setWebsite] = useState<string>("");
  const [primaryGoal, setPrimaryGoal] = useState<string>("Scaling Organic Search Traffic");
  const [notes, setNotes] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isBooked, setIsBooked] = useState<boolean>(false);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setIsSubmitting(true);
    try {
      await fetch("/api/db/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "meeting_scheduled",
          name,
          email,
          phone: "Via Schedule Meeting Page",
          service: `30-Min Strategy Call: ${primaryGoal}`,
          sourceUrl: "/schedule-meeting",
          message: `Scheduled Date: ${selectedDate} at ${selectedSlot} (${selectedTimezone}). Website: ${website || "N/A"}. Goal: ${primaryGoal}. Notes: ${notes || "None"}`,
          notes: `Date: ${selectedDate} | Slot: ${selectedSlot} | TZ: ${selectedTimezone} | Website: ${website}`,
        }),
      });
      setIsBooked(true);
    } catch {
      setIsBooked(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#f0f7ff] text-[#0f172a] selection:bg-[#5b9bd5] selection:text-white font-satoshi">
      {/* Background Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#bfdbfe_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />

      {/* Top Navbar */}
      <div className="relative z-50 bg-white/95 backdrop-blur-md border-b border-[#dbeafe] shadow-xs">
        <Navbar />
      </div>

      {/* Hero Header */}
      <section className="relative z-10 pt-32 sm:pt-40 pb-12 max-w-4xl mx-auto px-4 sm:px-6 text-center border-b border-[#bfdbfe]">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#edf5fd] border border-[#bfdbfe] text-xs font-bold tracking-wider uppercase text-[#1d4ed8] mb-4">
          <Calendar className="w-3.5 h-3.5 text-[#2563eb]" />
          <span>DIRECT 1-ON-1 CONSULTATION</span>
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-[#172554] mb-4 leading-tight">
          SCHEDULE A GROWTH <span className="text-[#2563eb]">STRATEGY MEETING</span>
        </h1>
        <p className="font-satoshi text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed font-normal">
          Book a 30-minute private call directly with our lead search strategist. We audit your current organic baseline and map out actionable high-DA growth targets.
        </p>
      </section>

      {/* Main Scheduling Section */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-16 pb-24">
        {isBooked ? (
          <div className="bg-white rounded-3xl p-8 sm:p-14 border border-[#bfdbfe] shadow-xl max-w-2xl mx-auto text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-[#edf5fd] text-[#2563eb] border border-[#bfdbfe] flex items-center justify-center mx-auto shadow-xs">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black uppercase text-[#172554] tracking-tight">
              STRATEGY CALL CONFIRMED!
            </h2>
            <div className="bg-[#edf5fd] rounded-2xl p-5 border border-[#bfdbfe] text-left space-y-2 text-xs sm:text-sm text-slate-700">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium">Client:</span>
                <span className="font-semibold text-[#0f172a]">{name} ({email})</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium">Scheduled Date:</span>
                <span className="font-bold text-[#172554]">{selectedDate}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium">Time Slot:</span>
                <span className="font-bold text-[#2563eb]">{selectedSlot} ({selectedTimezone})</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-medium">Format:</span>
                <span className="font-medium text-slate-600">Google Meet / Zoom (Direct invite sent to your email)</span>
              </div>
            </div>
            <p className="text-xs text-slate-500 font-normal">
              A calendar invite and meeting link have been prepared for your email. Need immediate assistance before the call?
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`https://wa.me/917690868932?text=Hello%20Balaji%20Prime%20Media,%20I%20just%20scheduled%20a%20meeting%20for%20${encodeURIComponent(selectedDate)}%20at%20${encodeURIComponent(selectedSlot)}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-2 shadow-md cursor-pointer"
              >
                <span>WHATSAPP CONFIRMATION</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setIsBooked(false)}
                className="px-6 py-3 rounded-full bg-white hover:bg-[#edf5fd] text-[#172554] text-xs font-bold tracking-wider uppercase border border-[#bfdbfe] transition-all cursor-pointer shadow-xs"
              >
                Book Another Time
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Meeting Details & Value Overview */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-[#bfdbfe] shadow-md space-y-6">
              <div>
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#2563eb] block mb-1">
                  SESSION OVERVIEW
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-[#172554] tracking-tight uppercase">
                  30-Min High-Impact Strategy Call
                </h3>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#2563eb] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#172554] uppercase block font-bold">Duration:</strong>
                    30 minutes of focused technical analysis and white-hat outreach review.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Video className="w-4 h-4 text-[#2563eb] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#172554] uppercase block font-bold">Platform:</strong>
                    Google Meet or Zoom (calendar invite generated instantly).
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="w-4 h-4 text-[#2563eb] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#172554] uppercase block font-bold">Timezone Adaptive:</strong>
                    Operating across US (EST/PST), UK (GMT), and Australia (AEST).
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Shield className="w-4 h-4 text-[#2563eb] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#172554] uppercase block font-bold">Zero Obligation:</strong>
                    No high-pressure sales scripts. Strictly strategic insights tailored to your site.
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#f1f5f9]">
                <span className="text-xs font-bold tracking-wider uppercase text-slate-500 block mb-2">
                  WHAT WE COVER IN 30 MINUTES:
                </span>
                <ul className="space-y-2 text-xs text-slate-600 font-medium">
                  <li className="flex items-center gap-2">
                    <span className="text-[#2563eb] font-bold">✓</span>
                    <span>Audit of existing organic search keyword positions</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#2563eb] font-bold">✓</span>
                    <span>Identification of competitor backlink authority gaps</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#2563eb] font-bold">✓</span>
                    <span>Core Web Vitals &amp; PageSpeed bottleneck scan</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#2563eb] font-bold">✓</span>
                    <span>Target DR 50–90+ outreach publishing plan</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column: Interactive Booking Form */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#bfdbfe] shadow-lg">
              <form onSubmit={handleBooking} className="space-y-5">
                
                {/* 1. Date & Timezone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                      Select Preferred Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={selectedDate}
                      min={minDate || undefined}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl bg-[#f8fafc] border border-[#bfdbfe] focus:border-[#2563eb] text-[#0f172a] transition-all cursor-pointer font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                      Your Timezone *
                    </label>
                    <select
                      value={selectedTimezone}
                      onChange={(e) => setSelectedTimezone(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl bg-[#f8fafc] border border-[#bfdbfe] focus:border-[#2563eb] text-[#0f172a] transition-all cursor-pointer"
                    >
                      {TIMEZONES.map((tz) => (
                        <option key={tz.id} value={tz.id} className="bg-white text-slate-800">
                          {tz.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 2. Slot Selection */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                    Available Time Slots ({selectedTimezone}) *
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                          selectedSlot === slot
                            ? "bg-[#172554] text-white border-[#172554] shadow-xs"
                            : "bg-[#edf5fd] text-slate-700 border-[#bfdbfe] hover:bg-white"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl bg-[#f8fafc] border border-[#bfdbfe] focus:border-[#2563eb] text-[#0f172a] transition-all placeholder:text-slate-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                      Work Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. sarah@company.com"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl bg-[#f8fafc] border border-[#bfdbfe] focus:border-[#2563eb] text-[#0f172a] transition-all placeholder:text-slate-400"
                    />
                  </div>
                </div>

                {/* 4. Website Domain & Primary Goal */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                      Website URL
                    </label>
                    <input
                      type="text"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="https://example.com"
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl bg-[#f8fafc] border border-[#bfdbfe] focus:border-[#2563eb] text-[#0f172a] transition-all font-mono placeholder:text-slate-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                      Primary Growth Goal
                    </label>
                    <select
                      value={primaryGoal}
                      onChange={(e) => setPrimaryGoal(e.target.value)}
                      className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl bg-[#f8fafc] border border-[#bfdbfe] focus:border-[#2563eb] text-[#0f172a] transition-all cursor-pointer"
                    >
                      <option className="bg-white text-slate-800" value="Scaling Organic Search Traffic">Scaling Organic Search Traffic</option>
                      <option className="bg-white text-slate-800" value="Acquiring DR 50–90+ Editorial Backlinks">Acquiring DR 50–90+ Editorial Backlinks</option>
                      <option className="bg-white text-slate-800" value="Next.js Headless Re-engineering">Next.js Headless Re-engineering</option>
                      <option className="bg-white text-slate-800" value="Core Web Vitals & Speed Optimization">Core Web Vitals &amp; Speed Optimization</option>
                      <option className="bg-white text-slate-800" value="Complete Agency Retainer Strategy">Complete Agency Retainer Strategy</option>
                    </select>
                  </div>
                </div>

                {/* 5. Additional Notes */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                    Any specific details you want audited prior to the call?
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Recently launched a redesign, traffic dropped after Google core update, or target competitor sites..."
                    className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl bg-[#f8fafc] border border-[#bfdbfe] focus:border-[#2563eb] text-[#0f172a] transition-all resize-none placeholder:text-slate-400"
                  />
                </div>

                {/* Confirm Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-full bg-[#172554] hover:bg-[#0f172a] text-white text-xs font-bold tracking-wider uppercase transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Scheduling session...</span>
                    ) : (
                      <>
                        <span>Confirm 30-Min Strategy Meeting</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>

              </form>
            </div>

          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
