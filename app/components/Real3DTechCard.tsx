"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface Real3DTechCardProps {
  id: string;
  title: string;
  description: string;
  badge: string;
  metric: string;
  metricLabel: string;
  iconSvg: React.ReactNode;
  targetUrl: string;
  accentColor?: string;
}

export default function Real3DTechCard({
  id,
  title,
  description,
  badge,
  metric,
  metricLabel,
  iconSvg,
  targetUrl,
  accentColor = "#5b9bd5",
}: Real3DTechCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotX = ((y / rect.height) - 0.5) * -16; // -8 to +8 deg
    const rotY = ((x / rect.width) - 0.5) * 16;

    setRotate({ x: rotX, y: rotY });
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.15,
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setGlare({ x: 50, y: 50, opacity: 0 });
    setIsHovered(false);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative rounded-2xl transition-all duration-300 ease-out h-full"
      style={{
        perspective: "1000px",
      }}
    >
      {/* 3D Transform Container */}
      <div
        className="relative h-full rounded-2xl bg-white border border-[#bfdbfe]/80 p-6 sm:p-7 flex flex-col justify-between shadow-lg hover:shadow-2xl transition-all duration-300 ease-out group overflow-hidden"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) translateZ(${isHovered ? "18px" : "0px"})`,
        }}
      >
        {/* Dynamic Specular Light Glare Overlay */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 rounded-2xl z-30"
          style={{
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(91, 155, 213, 0.45), transparent 60%)`,
            opacity: glare.opacity,
          }}
          aria-hidden="true"
        />

        {/* Top Blueprint Header */}
        <div style={{ transform: "translateZ(30px)" }}>
          <div className="flex items-center justify-between gap-3 mb-5">
            {/* Blueprint Icon Container */}
            <div className="w-14 h-14 rounded-xl bg-[#edf5fd] border border-[#bfdbfe] flex items-center justify-center text-[#2563eb] shadow-sm group-hover:scale-105 transition-transform">
              {iconSvg}
            </div>

            {/* Technical Pill Badge */}
            <span className="font-mono text-[11px] font-bold tracking-wider px-3 py-1 rounded-full bg-[#f0f7ff] text-[#1d4ed8] border border-blue-200 uppercase">
              {badge}
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-[#0f172a] mb-2 group-hover:text-[#2563eb] transition-colors leading-snug tracking-tight">
            {title}
          </h3>

          <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed mb-5 font-normal">
            {description}
          </p>
        </div>

        {/* Bottom Technical Telemetry & Action */}
        <div
          className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3"
          style={{ transform: "translateZ(25px)" }}
        >
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#64748b]">
              {metricLabel}
            </div>
            <div className="text-base font-extrabold text-[#0f172a] font-mono">
              {metric}
            </div>
          </div>

          <Link
            href={targetUrl}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0f172a] hover:bg-[#1e3a8a] text-white font-mono text-xs font-semibold tracking-wider transition-all shadow-md group-hover:shadow-lg cursor-pointer"
          >
            <span>EXPLORE</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
