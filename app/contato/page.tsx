import { commercialMetadata } from "@/lib/metadata";
import { Suspense } from "react";
import { ArrowUpRight, Code2, Mail, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, mailtoUrl, whatsappUrl } from "@/lib/contact";

export const metadata = commercialMetadata("Solicitar orçamento", "Conte o que precisa funcionar melhor e receba os próximos passos da Gorod Studio.", "/contato");

export default function ContactPage() {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
  const submissionEnabled = Boolean(siteKey && process.env.LEAD_WEBHOOK_URL && process.env.LEAD_WEBHOOK_SECRET && process.env.TURNSTILE_SECRET_KEY);
  return <main id="conteudo"><section className="contact-page shell">
    <div className="contact-copy">
      <span className="eyebrow">Orçamento e diagnóstico</span>
      <h1>O que precisa funcionar melhor?</h1>
      <p>Não precisa chegar com o escopo pronto. Conte o contexto, o gargalo e o que você gostaria que mudasse.</p>
      <div className="contact-direct">
        <a href={whatsappUrl("Olá! Vim pelo site da Gorod Studio e quero conversar sobre um projeto.")} target="_blank" rel="noreferrer"><MessageCircle size={18} /><div><b>WhatsApp</b><span>{WHATSAPP_DISPLAY}</span></div><ArrowUpRight size={16} /></a>
        <a href={mailtoUrl("Contato pelo site — Gorod Studio", "")}><Mail size={18} /><div><b>E-mail</b><span>{CONTACT_EMAIL}</span></div><ArrowUpRight size={16} /></a>
      </div>
      <a href="https://github.com/Gor0d" target="_blank" rel="noreferrer" className="contact-external"><Code2 /> Ver trabalho técnico no GitHub <ArrowUpRight /></a>
    </div>
    <Suspense fallback={<div className="contact-form" aria-busy="true">Carregando formulário…</div>}><ContactForm submissionEnabled={submissionEnabled} siteKey={siteKey} /></Suspense>
  </section></main>;
}
