
export const GA_MEASUREMENT_ID =
   process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-80HKM596KD";

declare global {
  interface Window {
    dataLayer?: any[];
    gtag?: (...args: any[]) => void;
    trackAnalyticsEvent?: (
      action: string,
      category?: string,
      label?: string,
      value?: number
    ) => void;
  }
}

export function trackPageView(url: string) {
  if (typeof window === "undefined") return;
  if (url.toLowerCase().includes("/radhe")) return;

  window.gtag?.("event", "page_view", {
    page_path: url,
    page_location: window.location.origin + url,
    page_title: document.title,
  });
}

export function trackAnalyticsEvent(
  action: string,
  category: string = "general",
  label: string = "",
  value?: number
) {
  if (typeof window === "undefined") return;
  if (window.location.pathname.toLowerCase().includes("/radhe")) return;

  window.gtag?.("event", action, {
    event_category: category,
    event_label: label,
    value: typeof value === "number" ? value : undefined,
  });
}
