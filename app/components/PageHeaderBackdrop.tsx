import React from "react";

interface PageHeaderBackdropProps {
  imageSrc: string;
  variant?: "blue" | "light";
}

/**
 * Full-bleed header background image with a subtle bottom fade
 * so the 3D artwork replaces solid color backgrounds cleanly.
 */
export default function PageHeaderBackdrop({ imageSrc }: PageHeaderBackdropProps) {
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
        className="w-full h-full object-cover object-center"
      />
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#f8fafc]/80 to-transparent" />
    </div>
  );
}
