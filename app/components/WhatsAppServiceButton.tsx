"use client";

import React from "react";
import { buildWhatsAppEnquiryUrl, trackWhatsAppServiceClick } from "@/lib/enquiry";

interface WhatsAppServiceButtonProps {
  service: string;
  sourcePage?: string;
  extraDetails?: string;
  label?: string;
  className?: string;
}

export default function WhatsAppServiceButton({
  service,
  sourcePage,
  extraDetails,
  label = "WhatsApp Instant Quote 💬",
  className = "",
}: WhatsAppServiceButtonProps) {
  const waUrl = buildWhatsAppEnquiryUrl({
    service,
    sourcePage,
    extraDetails,
  });

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackWhatsAppServiceClick({
          type: "whatsapp_click",
          service,
          sourcePage,
          extraDetails,
        })
      }
      className={className}
    >
      {label}
    </a>
  );
}
