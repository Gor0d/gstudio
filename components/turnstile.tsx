"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

type TurnstileAPI = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string;
  remove: (widget: string) => void;
};
declare global { interface Window { turnstile?: TurnstileAPI } }

export function Turnstile({ siteKey, reset, onToken }: { siteKey: string; reset: number; onToken: (token: string) => void }) {
  const container = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const api = window.turnstile;
    if (!ready || !container.current || !api) return;
    const id = api.render(container.current, { sitekey: siteKey, action: "lead", theme: "dark", size: "compact", language: "pt-br", callback: onToken, "expired-callback": () => onToken(""), "error-callback": () => { onToken(""); setFailed(true); } });
    return () => api.remove(id);
  }, [ready, siteKey, reset, onToken]);
  return <><Script id="turnstile-script" src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={() => setReady(true)} onError={() => setFailed(true)} /><div ref={container} className="turnstile-slot" aria-label="Verificação antispam" />{failed && <p className="form-hint">Não foi possível concluir a verificação. Você pode usar o WhatsApp ou e-mail abaixo.</p>}</>;
}
