"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";

const VIDEO_POSTER =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260912_105822_bf7c2d53-9957-4521-bbbf-7c1ab7a70130.png";
const VIDEO_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260912_105953_21ad8049-9088-4a00-bad3-aee6b5575a2b.mp4";

export default function Technical3DHero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Reduced-motion & tab-visibility video plate controller
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (q.matches) {
        v.pause();
        try {
          v.currentTime = 0;
        } catch {
          // Ignore seek errors before metadata loads
        }
      } else {
        v.play().catch(() => {});
      }
    };

    const onVisibility = () => {
      if (!document.hidden) sync();
    };

    q.addEventListener("change", sync);
    document.addEventListener("visibilitychange", onVisibility);
    v.addEventListener("canplay", sync);
    sync();

    return () => {
      q.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", onVisibility);
      v.removeEventListener("canplay", sync);
    };
  }, []);

  // WAAPI entrance choreography (matches prompt easings & timing, respects reduced-motion)
  useEffect(() => {
    const root = heroRef.current;
    if (!root || typeof Element === "undefined" || !("animate" in Element.prototype)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const EXPO = "cubic-bezier(.16,1,.3,1)";
    const SOFT = "cubic-bezier(.22,.7,.25,1)";
    const GLASS = "cubic-bezier(.2,.75,.28,1)";
    const s = window.matchMedia("(max-width: 640px)").matches ? 0.86 : 1;
    const running: Animation[] = [];

    const anim = (
      selector: string | Element | null,
      keyframes: Keyframe[],
      duration: number,
      delay: number,
      easing: string
    ) => {
      const el = typeof selector === "string" ? root.querySelector(selector) : selector;
      if (!el) return;
      const a = el.animate(keyframes, {
        duration: duration * s,
        delay: delay * s,
        easing,
        fill: "both",
      });
      running.push(a);
    };

    const rise = (el: Element | null, delay: number, dur: number) =>
      anim(
        el,
        [
          { clipPath: "inset(100% 0 -14% 0)", translate: "0 .16em" },
          { clipPath: "inset(-18% 0 -14% 0)", translate: "0 0" },
        ],
        dur,
        delay,
        EXPO
      );

    const lift = (el: Element | string | null, delay: number, dist = ".7em", dur = 560) =>
      anim(
        el,
        [
          { opacity: 0, translate: `0 ${dist}` },
          { opacity: 1, translate: "0 0" },
        ],
        dur,
        delay,
        SOFT
      );

    const settle = (
      el: Element | string | null,
      delay: number,
      dur = 760,
      from = 0.985,
      dist = "1.1em"
    ) =>
      anim(
        el,
        [
          { opacity: 0, scale: String(from), translate: `0 ${dist}` },
          { opacity: 1, scale: "1", translate: "0 0" },
        ],
        dur,
        delay,
        GLASS
      );

    const h1Lines = root.querySelectorAll("h1 .hero-line");
    const nums = root.querySelectorAll(".hero-num");
    const lbls = root.querySelectorAll(".hero-lbl");

    lift(".hero-eyebrow", 180, ".8em", 520);
    rise(h1Lines[0] ?? null, 240, 920);
    rise(h1Lines[1] ?? null, 330, 920);
    settle(".hero-play", 560, 640, 0.88, ".3em");
    lift(".hero-tag", 610, ".7em", 560);
    settle(".hero-panel", 640, 880, 0.982, "1.4em");
    anim(".hero-shield", [{ scale: 0.86 }, { scale: 1 }], 700, 860, EXPO);
    anim(".hero-dot", [{ scale: 0 }, { scale: 1 }], 520, 920, EXPO);
    anim(".hero-track-bar", [{ scale: "0 1" }, { scale: "1 1" }], 820, 960, EXPO);
    rise(nums[0] ?? null, 760, 820);
    rise(nums[1] ?? null, 830, 820);
    lift(lbls[0] ?? null, 870, ".6em", 520);
    lift(lbls[1] ?? null, 915, ".6em", 520);
    anim(".hero-slash", [{ scale: "1 0" }, { scale: "1 1" }], 700, 850, EXPO);
    settle(".hero-meet", 980, 820, 0.985, "1.2em");

    Promise.all(running.map((a) => a.finished.catch(() => {}))).then(() => {
      running.forEach((a) => {
        try {
          a.cancel();
        } catch {
          // Ignore cancel error
        }
      });
    });

    return () => {
      running.forEach((a) => {
        try {
          a.cancel();
        } catch {
          // Ignore cleanup cancel
        }
      });
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-[100dvh] bg-[#EAF3FA] text-[#020C21] overflow-hidden isolate flex flex-col justify-between pt-24 sm:pt-28 pb-8 sm:pb-12 px-5 sm:px-10 lg:px-14"
      style={{ fontFamily: 'var(--font-inter-var), Inter, "Helvetica Neue", Helvetica, Arial, sans-serif' }}
    >
      {/* Background Crystal Glass Sphere Video Plate */}
      <video
        ref={videoRef}
        className="absolute -left-[2px] -top-[2px] w-[calc(100%+4px)] h-[calc(100%+4px)] object-cover object-center z-0 pointer-events-none brightness-[1.006] saturate-[0.965] scale-[1.002]"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
        poster={VIDEO_POSTER}
        src={VIDEO_SRC}
      />

      {/* Warm Studio Tint Overlay */}
      <div
        className="absolute inset-0 bg-[rgba(255,249,240,0.05)] z-[1] pointer-events-none"
        aria-hidden="true"
      />

      {/* Spacer for overlaid glass navbar */}
      <div className="h-4 sm:h-6 shrink-0" aria-hidden="true" />

      {/* Middle Hero Content: Copy Left + Frosted Glass Panel Right */}
      <div className="relative z-[2] max-w-[1360px] mx-auto w-full my-auto py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto] gap-8 lg:gap-12 items-center">
        {/* Left: Eyebrow, Main Display H1, Play + Tagline Row */}
        <div className="min-w-0">
          <p className="hero-eyebrow text-[14px] sm:text-[16px] font-[470] tracking-[-0.015em] leading-none text-[#59627E] mb-3 sm:mb-4">
            Mansarovar, Jaipur // Rajasthan
          </p>

          <h1 className="text-[42px] sm:text-[64px] md:text-[78px] xl:text-[92px] font-[360] tracking-[-0.035em] leading-[0.94] text-[#020C21]">
            <span className="hero-line inline-block">SEO &amp; Web Development</span>
            <br />
            <span className="hero-line inline-block">Company in Jaipur</span>
          </h1>

          {/* Play / Free Audit Trigger Row */}
          <div className="mt-7 sm:mt-10 flex flex-wrap items-center gap-4 sm:gap-5">
            <Link
              href="#audit-tool"
              aria-label="Run Free Website SEO Audit"
              className="hero-play w-12 h-12 sm:w-[50.5px] sm:h-[50.5px] rounded-full bg-white flex items-center justify-center shadow-[0_6px_18px_rgba(28,52,92,0.10)] hover:-translate-y-0.5 transition-transform shrink-0"
            >
              <svg
                className="w-[13px] h-[14px] ml-0.5"
                viewBox="0 0 13 14"
                fill="none"
                aria-hidden="true"
              >
                <path d="M1.4 1.3 11.6 7 1.4 12.7z" fill="#0b1526" />
              </svg>
            </Link>

            <Link
              href="#audit-tool"
              className="hero-tag text-[18px] sm:text-[22px] lg:text-[24px] font-[470] tracking-[-0.03em] leading-[1.2] text-[#0F182F] hover:text-[#4A78B0] transition-colors"
            >
              Free Website SEO Audit &amp; Local Search Strategy
            </Link>
          </div>
        </div>

        {/* Right: Frosted Glass Panel */}
        <aside
          className="hero-panel relative w-full sm:w-[275px] h-[238px] sm:h-[271px] rounded-[28px] border border-white/60 justify-self-end shrink-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.44), rgba(255,255,255,0.16))",
            WebkitBackdropFilter: "blur(40px) saturate(112%)",
            backdropFilter: "blur(40px) saturate(112%)",
            boxShadow:
              "inset 1px 1px 0 rgba(255,255,255,.55), inset -1px -1px 0 rgba(255,255,255,.18), 0 18px 40px rgba(28,52,92,.07)",
          }}
        >
          <span className="absolute left-7 top-9 sm:top-[44px] text-[22px] sm:text-[24px] font-[500] tracking-[-0.02em] leading-none text-[#020C21] whitespace-nowrap">
            Jaipur SEO
          </span>

          <span
            className="hero-dot absolute left-[146px] sm:left-[150px] top-[45px] sm:top-[53px] w-[10px] h-[10px] rounded-full bg-[#4A78B0]"
            aria-hidden="true"
          />

          <div
            className="hero-shield absolute right-6 sm:left-[177px] top-6 sm:top-[46px] w-[64px] h-[64px] sm:w-[73px] sm:h-[73px] rounded-full bg-white/92 flex items-center justify-center shadow-[0_0_26px_10px_rgba(255,255,255,.5),0_6px_16px_rgba(28,52,92,.06)]"
            aria-hidden="true"
          >
            <svg className="w-[26px] h-[34px] sm:w-[30px] sm:h-[39px]" viewBox="0 0 30 39" fill="none">
              <path
                d="M15 1.2 1.6 6.6v13.1c0 6.6 5.1 12.6 13.4 17.9 8.3-5.3 13.4-11.3 13.4-17.9V6.6z"
                stroke="#101c33"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M2.1 18.9c4.6-1.1 8.9-1.6 12.9-1.6s8.3.5 12.9 1.6"
                stroke="#101c33"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p className="absolute left-7 top-[82px] sm:top-[95px] text-[16px] sm:text-[18px] font-[400] tracking-[-0.02em] leading-[1.2] text-[#4D5B77]">
            Google Maps &amp;
            <br />
            Next.js Web
            <br />
            Engineering
          </p>

          <div className="absolute left-7 sm:left-[44px] right-7 sm:right-[41px] bottom-[48px] sm:bottom-[58px] flex justify-between text-[13px] sm:text-[14px] font-[400] tracking-[-0.03em] leading-none text-[#586580]">
            <span>Audit</span>
            <span>GBP</span>
            <span>SEO</span>
            <span>Web</span>
          </div>

          <div className="absolute left-7 sm:left-[44px] right-7 sm:right-[41px] bottom-[28px] sm:bottom-[34px] h-[8px] rounded-full bg-[#DDE4EE] overflow-hidden">
            <i className="hero-track-bar block w-[35%] h-full rounded-full bg-[#5F88B4] origin-left" />
          </div>
        </aside>
      </div>

      {/* Bottom Row: Signature Slash Highlights Left + Frosted Pill Right */}
      <div className="relative z-[2] max-w-[1360px] mx-auto w-full flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-4">
        {/* Left Highlights with Diagonal Slash */}
        <div className="flex flex-wrap items-end gap-5 sm:gap-8">
          <div className="flex items-end gap-3.5 sm:gap-5">
            <span className="hero-num text-[50px] sm:text-[76px] lg:text-[88px] font-[200] leading-none tracking-[-0.02em] text-[#020C21] whitespace-nowrap">
              Jaipur
            </span>
            <span className="hero-lbl text-[14px] sm:text-[17px] lg:text-[18px] font-[400] tracking-[-0.02em] leading-[1.25] text-[#39455F] pb-1">
              Google Search &amp; Maps
              <br />
              Mansarovar, 302020
            </span>
          </div>

          <span
            className="hero-slash hidden xs:block w-[22px] h-[64px] sm:h-[75px]"
            aria-hidden="true"
            style={{
              background:
                "linear-gradient(to top left, transparent calc(50% - 0.85px), #A7B4C6 calc(50% - 0.85px), #A7B4C6 calc(50% + 0.85px), transparent calc(50% + 0.85px))",
            }}
          />

          <div className="flex items-end gap-3.5 sm:gap-5">
            <span className="hero-num text-[50px] sm:text-[76px] lg:text-[88px] font-[200] leading-none tracking-[-0.02em] text-[#020C21] whitespace-nowrap">
              Next.js
            </span>
            <span className="hero-lbl text-[14px] sm:text-[17px] lg:text-[18px] font-[400] tracking-[-0.02em] leading-[1.25] text-[#39455F] pb-1">
              Mobile-First
              <br />
              Websites &amp; SEO
            </span>
          </div>
        </div>

        {/* Right Frosted Glass Pill ("Jaipur SEO Services") */}
        <Link
          href="/seo-services-jaipur"
          className="hero-meet group relative w-full sm:w-[276px] h-[74px] sm:h-[86px] rounded-full flex items-center justify-between pl-3 pr-4 border border-white/62 bg-white/35 hover:-translate-y-0.5 transition-transform shrink-0"
          style={{
            WebkitBackdropFilter: "blur(40px)",
            backdropFilter: "blur(40px)",
            boxShadow:
              "0 0 0 1.2px rgba(120,145,180,0.1), inset 1px 1px 0 rgba(255,255,255,.5), 0 8px 22px rgba(28,52,92,.035)",
          }}
        >
          <span className="w-[56px] h-[56px] sm:w-[64px] sm:h-[64px] rounded-full overflow-hidden shrink-0 shadow-[inset_0_0_0_1px_rgba(255,255,255,.45)]">
            <img
              src={VIDEO_POSTER}
              alt=""
              className="w-full h-full object-cover block"
              style={{ objectPosition: "60% 50%" }}
            />
          </span>

          <b className="text-[16px] sm:text-[17.5px] font-[425] tracking-[-0.04em] leading-none text-[#1B2A44] whitespace-nowrap px-2">
            Jaipur SEO Services
          </b>

          <span className="w-[46px] h-[46px] sm:w-[50px] sm:h-[50px] rounded-full bg-[#1A2B45] flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5">
            <svg className="w-[17px] h-[17px]" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path
                d="m6.6 3.6 6 5.4-6 5.4"
                stroke="#fff"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </Link>
      </div>
    </section>
  );
}
