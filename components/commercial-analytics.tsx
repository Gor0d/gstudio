"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import Link from "next/link";
import { ANALYTICS_CONSENT_KEY, trackCommercialEvent } from "@/lib/analytics";

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const gaEnabled = Boolean(measurementId && /^G-[A-Z0-9]+$/.test(measurementId));

export function CommercialAnalytics() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<string | null>(null);
  const [show, setShow] = useState(false);
  const viewed = useRef("");
  useEffect(() => {
    function readPreference() {
      try { const saved = localStorage.getItem(ANALYTICS_CONSENT_KEY); setConsent(saved); setShow(!saved && gaEnabled); }
      catch { setConsent("declined"); }
    }
    function settings() { setShow(true); }
    readPreference();
    window.addEventListener("gorod:privacy-settings", settings);
    return () => window.removeEventListener("gorod:privacy-settings", settings);
  }, []);
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const anchor = event.target instanceof Element ? event.target.closest("a") : null;
      if (anchor?.href.startsWith("https://wa.me/")) trackCommercialEvent("whatsapp_click");
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  useEffect(() => {
    if (consent !== "accepted" || viewed.current === pathname) return;
    if (gaEnabled && !window.gtag) return;
    viewed.current = pathname;
    const service = pathname.match(/^\/servicos(?:\/([a-z-]+))?$/);
    const project = pathname.match(/^\/projetos\/([a-z0-9-]+)$/);
    const product = pathname.match(/^\/produtos\/(?:gorod-tap\/)?([a-z0-9-]+)$/);
    const solution = pathname.match(/^\/solucoes\/([a-z0-9-]+)$/);
    if (product) trackCommercialEvent("product_view", { product: product[1] });
    if (solution) trackCommercialEvent("solution_view", { solution: solution[1] });
    if (service) trackCommercialEvent("service_view", { service: service[1] ?? "all" });
    if (project) trackCommercialEvent("project_view", { project: project[1] });
  }, [pathname, consent]);
  function choose(value: "accepted" | "declined") {
    try { localStorage.setItem(ANALYTICS_CONSENT_KEY, value); } catch { /* Consent remains session-only. */ }
    if (value === "declined") {
      window.gtag?.("consent", "update", { analytics_storage: "denied", ad_storage: "denied" });
      // Remove analytics cookies on this host when consent is withdrawn.
      for (const entry of document.cookie.split(";")) {
        const name = entry.split("=")[0].trim();
        if (!name.startsWith("_ga")) continue;
        document.cookie = `${name}=; Max-Age=0; path=/`;
        document.cookie = `${name}=; Max-Age=0; path=/; domain=${window.location.hostname}`;
      }
    } else window.gtag?.("consent", "update", { analytics_storage: "granted" });
    setConsent(value); setShow(false);
  }
  return <>{consent === "accepted" && gaEnabled && <Script id="gorod-ga" src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" onReady={() => {
    window.dataLayer = window.dataLayer || [];
    window.gtag = (...args: unknown[]) => { window.dataLayer!.push(args); };
    window.gtag("js", new Date());
    window.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    window.gtag("config", measurementId, { send_page_view: false, allow_google_signals: false, cookie_domain: window.location.hostname, page_location: window.location.origin + pathname, page_referrer: "" });
    if (viewed.current !== pathname) {
      viewed.current = pathname;
      const service = pathname.match(/^\/servicos(?:\/([a-z-]+))?$/);
      const project = pathname.match(/^\/projetos\/([a-z0-9-]+)$/);
      if (service) trackCommercialEvent("service_view", { service: service[1] ?? "all" });
      if (project) trackCommercialEvent("project_view", { project: project[1] });
    }
  }} />}{show && <aside className="analytics-consent" aria-label="Preferências de privacidade"><p>Podemos medir o uso dos serviços, projetos e canais de contato para melhorar o site? Os eventos não incluem o conteúdo do formulário. <Link href="/privacidade">Saiba mais.</Link></p><div className="button-row"><button className="button button-ghost" onClick={() => choose("declined")}>Recusar analytics</button><button className="button" onClick={() => choose("accepted")}>Aceitar analytics</button></div></aside>}</>;
}

export function PrivacySettingsButton() {
  return <button type="button" className="analytics-settings" onClick={() => window.dispatchEvent(new Event("gorod:privacy-settings"))}>Preferências de privacidade</button>;
}
