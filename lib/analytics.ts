export type CommercialEvent = "whatsapp_click" | "service_view" | "project_view" | "product_view" | "solution_view" | "form_start" | "form_submit_confirmed";
export type AnalyticsDetail = { service?: string; project?: string; product?: string; solution?: string };
export const ANALYTICS_CONSENT_KEY = "gorod-analytics-consent";

// An explicit allowlist keeps form contents, URLs, query strings and contact data out.
export function trackCommercialEvent(event: CommercialEvent, detail: AnalyticsDetail = {}) {
  if (typeof window === "undefined") return;
  const safe: Record<string, string> = {};
  if (detail.service && /^[a-z-]{1,30}$/.test(detail.service)) safe.service = detail.service;
  if (detail.project && /^[a-z0-9-]{1,80}$/.test(detail.project)) safe.project = detail.project;
  if (detail.product && /^[a-z0-9-]{1,80}$/.test(detail.product)) safe.product = detail.product;
  if (detail.solution && /^[a-z0-9-]{1,80}$/.test(detail.solution)) safe.solution = detail.solution;
  try {
    if (localStorage.getItem(ANALYTICS_CONSENT_KEY) !== "accepted") return;
    window.dispatchEvent(new CustomEvent("gorod:analytics", { detail: { event, ...safe } }));
    window.gtag?.("event", event, safe);
  } catch { /* Storage can be disabled; commercial interactions still work. */ }
}

declare global { interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void } }
