import React from "react";

interface PageHeaderBackdropProps {
  imageSrc: string;
  variant?: "blue" | "light";
}

/**
 * Renders a decorative, full-bleed header artwork layer with contrast-safe
 * gradient overlays for non-home page hero banners.
 */
export default function PageHeaderBackdrop({
  imageSrc,
  variant = "light",
}: PageHeaderBackdropProps) {
  return (
    <div
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      <img
        src={imageSrc}
        alt=""
        loading="eager"
        decoding="async"
        className={`w-full h-full object-cover object-center ${
          variant === "blue" ? "opacity-55 scale-105" : "opacity-65"
        }`}
      />
      {variant === "blue" ? (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-[#6da7eb]/80 via-[#5b9bd5]/75 to-[#357bc0]/85" />
          <div className="absolute inset-0 bg-grid-white-240 opacity-15" />
        </>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-[#f8fafc]/65 via-[#f0f7ff]/55 to-[#f8fafc]/95" />
      )}
    </div>
  );
}

interface HeaderVisualCardProps {
  imageSrc: string;
  alt: string;
  badge?: string;
  variant?: "blue" | "light";
}

/**
 * Prominent framed header visual card rendered in non-home page hero banners.
 */
export function HeaderVisualCard({
  imageSrc,
  alt,
  badge,
  variant = "light",
}: HeaderVisualCardProps) {
  return (
    <div
      className={`relative rounded-2xl overflow-hidden border group ${
        variant === "blue"
          ? "border-white/35 bg-white/15 backdrop-blur-md shadow-[0_24px_60px_rgba(15,23,42,0.22)]"
          : "border-[#bfdbfe] bg-white shadow-[0_20px_50px_rgba(37,99,235,0.12)]"
      }`}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <img
          src={imageSrc}
          alt={alt}
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
        />
        <div
          className={`absolute inset-0 pointer-events-none ${
            variant === "blue"
              ? "bg-gradient-to-tr from-[#0f172a]/15 via-transparent to-white/15"
              : "bg-gradient-to-tr from-[#1d4ed8]/10 via-transparent to-white/20"
          }`}
        />
      </div>
      {badge && (
        <div
          className={`px-4 py-2.5 flex items-center justify-between text-[11px] font-mono font-bold uppercase tracking-wider border-t ${
            variant === "blue"
              ? "bg-[#0f172a]/85 text-white border-white/15"
              : "bg-white/95 text-[#1d4ed8] border-[#bfdbfe]"
          }`}
        >
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#38bdf8] animate-pulse" />
            <span>{badge}</span>
          </span>
          <span className={variant === "blue" ? "text-sky-300" : "text-[#64748b]"}>
            BALAJI PRIME MEDIA
          </span>
        </div>
      )}
    </div>
  );
}
