
"use client";

import React, { useEffect, useState } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";
import {
  GA_MEASUREMENT_ID,
  trackPageView,
  trackAnalyticsEvent,
} from "@/lib/analytics";

export default function GoogleAnalytics() {
  const pathname = usePathname();
  const [gaReady, setGaReady] = useState(false);

  useEffect(() => {
    window.trackAnalyticsEvent = trackAnalyticsEvent;
  }, []);

  // Track each page only once when the route changes
  useEffect(() => {
    if (gaReady && pathname && !pathname.toLowerCase().startsWith("/radhe")) {
      trackPageView(pathname);
    }
  }, [pathname, gaReady]);

  // Track clicks and form submissions
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const link = target.closest("a") as HTMLAnchorElement | null;
      const button = target.closest("button") as HTMLButtonElement | null;

      if (link) {
        const href = link.href || "";

        if (href.includes("wa.me") || href.includes("whatsapp.com")) {
          trackAnalyticsEvent("whatsapp_click", "contact", href);

          if (
            !window.location.pathname.toLowerCase().startsWith("/radhe") &&
            !link.getAttribute("data-direct")
          ) {
            e.preventDefault();
            window.dispatchEvent(
              new CustomEvent("open-connect-modal", {
                detail: { channel: "whatsapp" },
              })
            );
          }
          return;
        }

        if (href.startsWith("tel:")) {
          trackAnalyticsEvent("phone_call_click", "contact", href);
          return;
        }

        if (href.startsWith("mailto:")) {
          trackAnalyticsEvent("email_click", "contact", href);

          if (
            !window.location.pathname.toLowerCase().startsWith("/radhe") &&
            !link.getAttribute("data-direct")
          ) {
            e.preventDefault();
            window.dispatchEvent(
              new CustomEvent("open-connect-modal", {
                detail: { channel: "email" },
              })
            );
          }
          return;
        }

        const linkText = (link.textContent || "").trim().slice(0, 40);

        if (
          link.classList.contains("btn-3d") ||
          link.dataset.track === "cta" ||
          href.includes("/contact") ||
          href.includes("/audit") ||
          href.includes("/pay") ||
          href.includes("/guest-posting")
        ) {
          trackAnalyticsEvent(
            "cta_click",
            "navigation",
            `${linkText} -> ${href}`
          );
        }
      }

      if (button) {
        const btnText = (button.textContent || "").trim().slice(0, 40);
        if (btnText) {
          trackAnalyticsEvent("button_click", "interaction", btnText);
        }
      }
    };

    const handleSubmit = (e: Event) => {
      const form = e.target as HTMLFormElement | null;
      if (!form) return;

      const formId =
        form.id ||
        form.getAttribute("name") ||
        form.className ||
        "generic_form";

      trackAnalyticsEvent(
        "form_submit",
        "lead",
        formId.toString().slice(0, 40)
      );
    };

    document.addEventListener("click", handleClick);
    document.addEventListener("submit", handleSubmit);

    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("submit", handleSubmit);
    };
  }, []);

  if (!GA_MEASUREMENT_ID) return null;

  return (
    <>
      <Script
        id="google-analytics-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
            window.gtag('js', new Date());
          `,
        }}
      />

      <Script
        id="google-analytics"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
        onReady={() => {
          window.gtag?.("config", GA_MEASUREMENT_ID, {
            send_page_view: false,
          });
          setGaReady(true);
        }}
      />
    </>
  );
}
