"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Mail } from "lucide-react";
import { budgetOptions, customizationOptions, deadlineOptions, serviceOptions } from "@/content/site";
import { products } from "@/content/catalog";
import { getSolution } from "@/content/solutions";
import { publicProjects as projects } from "@/content/projects";
import { mailtoUrl, whatsappUrl } from "@/lib/contact";
import { leadSchema, type Lead } from "@/lib/lead-schema";
import { trackCommercialEvent } from "@/lib/analytics";
import { Turnstile } from "@/components/turnstile";

type Errors = Partial<Record<keyof Lead, string>>;
const get = (data: FormData, key: string) => String(data.get(key) ?? "").trim();
const fields: (keyof Lead)[] = ["service", "quantity", "name", "company", "email", "phone", "message", "budget", "deadline", "consent"];
function buildMessage(lead: Lead) {
  const service = serviceOptions.find(([id]) => id === lead.service)?.[1];
  const project = projects.find(p => p.slug === lead.project);
  return ["Olá! Vim pelo site da Gorod Studio.", "Nome: " + lead.name,
    lead.company && "Empresa: " + lead.company, lead.email && "E-mail: " + lead.email,
    lead.phone && "WhatsApp: " + lead.phone, service && "Serviço: " + service,
    project && "Case de referência: " + project.title,
    lead.product && "Produto de interesse: " + (products.find(p => p.id === lead.product)?.name ?? lead.product),
    lead.quantity && "Quantidade: " + lead.quantity,
    lead.customization && "Personalização: " + lead.customization,
    lead.source && "Origem: " + lead.source,
    lead.budget && "Investimento previsto: " + lead.budget,
    lead.deadline && "Prazo desejado: " + lead.deadline].filter(Boolean).join("\n") + "\n\n" + lead.message;
}

export function ContactForm({ submissionEnabled = false, siteKey = "" }: { submissionEnabled?: boolean; siteKey?: string }) {
  const params = useSearchParams();
  const requested = params.get("servico") ?? "";
  const initialService = serviceOptions.some(([id]) => id === requested) ? requested : "";
  const project = projects.find(p => p.slug === params.get("projeto"));
  const product = products.find(p => p.id === params.get("produto"));
  const solution = getSolution(params.get("solucao") ?? "");
  const demo = params.get("acao") === "demonstracao";
  const [service, setService] = useState(initialService);
  const initialMessage = product ? (demo ? `Tenho interesse em uma demonstração do ${product.name}. ` : `Tenho interesse no ${product.name}. `) : solution ? `Tenho interesse em ${solution.name.toLowerCase()}. ` : "";
  const source = ["utm_source", "utm_medium", "utm_campaign"].flatMap(key => { const value = (params.get(key) ?? "").replace(/[^\w.-]/g, "").slice(0, 50); return value ? [key + "=" + value] : []; }).join("&");
  const physical = service === "tap" || service === "configurator";
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [token, setToken] = useState("");
  const [challengeReset, setChallengeReset] = useState(0);
  const started = useRef(false);
  const requestId = useRef<string | null>(null);
  const submitting = useRef(false);
  function begin() {
    if (started.current) return;
    started.current = true;
    trackCommercialEvent("form_start");
  }
  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget, data = new FormData(form);
    const parsed = leadSchema.safeParse({
      name: get(data, "name"), company: get(data, "company"), email: get(data, "email"), phone: get(data, "phone"),
      service: get(data, "service"), budget: get(data, "budget"), deadline: get(data, "deadline"), message: get(data, "message"),
      consent: data.get("consent") === "on", project: project?.slug ?? "", product: product?.id ?? "", quantity: get(data, "quantity"), customization: get(data, "customization"), source,
    });
    if (!parsed.success) {
      const found: Errors = {};
      for (const issue of parsed.error.issues) { const key = issue.path[0] as keyof Lead; if (!found[key]) found[key] = issue.message; }
      setErrors(found); setState("error"); setStatus("Confira os campos indicados antes de continuar.");
      const first = fields.find(key => found[key]);
      if (first) form.querySelector<HTMLElement>('[name="' + first + '"]')?.focus();
      return;
    }
    setErrors({});
    const channel = ((event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value ?? "site";
    if (channel === "whatsapp" || channel === "email") {
      const message = buildMessage(parsed.data);
      setState("idle");
      if (channel === "whatsapp") {
        trackCommercialEvent("whatsapp_click");
        window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
        setStatus("O WhatsApp foi solicitado. Revise e confirme o envio no aplicativo; o site não confirma o recebimento por este canal.");
      } else {
        window.location.href = mailtoUrl("Orçamento — Gorod Studio", message);
        setStatus("Revise e confirme o envio no seu aplicativo de e-mail; o site não confirma o recebimento por este canal.");
      }
      return;
    }
    if (!submissionEnabled || !token) {
      setState("error"); setStatus(submissionEnabled ? "Conclua a verificação antispam ou use o WhatsApp." : "O envio pelo site está indisponível. Use o WhatsApp ou e-mail."); return;
    }
    submitting.current = true; setState("sending"); setStatus("Enviando sua solicitação…");
    requestId.current ??= crypto.randomUUID();
    try {
      const response = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lead: parsed.data, website: get(data, "website"), token, requestId: requestId.current }), signal: AbortSignal.timeout(25000) });
      const result = await response.json();
      if (!response.ok || typeof result !== "object" || result === null || !("received" in result) || result.received !== true) throw new Error("unconfirmed");
      setState("success"); setStatus("Solicitação recebida. Vamos responder pelo contato que você informou.");
      trackCommercialEvent("form_submit_confirmed", { service: parsed.data.service || "unspecified" });
      form.reset(); requestId.current = null;
    } catch {
      setState("error"); setStatus("Não foi possível confirmar o recebimento. Seus campos foram mantidos. Tente novamente ou envie pelo WhatsApp.");
    } finally { submitting.current = false; setToken(""); setChallengeReset(value => value + 1); }
  }
  const field = (key: keyof Lead) => ({ id: key, "aria-invalid": Boolean(errors[key]), "aria-describedby": errors[key] ? key + "-error" : undefined });
  const error = (key: keyof Lead) => errors[key] ? <span className="field-error" id={key + "-error"}>{errors[key]}</span> : null;
  return <form className="contact-form" onSubmit={onSubmit} onFocus={begin} onChange={() => { requestId.current = null; if (state === "success") { setState("idle"); setStatus(""); } }} noValidate aria-busy={state === "sending"}>
    <p className="form-intro">Campos com * são obrigatórios. Informe e-mail ou WhatsApp para receber a resposta.</p>
    {product && <p className="form-hint">Produto de interesse: <strong>{product.name}</strong></p>}
    {project && <p className="form-hint">Case de referência: <strong>{project.title}</strong></p>}
    <label htmlFor="service">Tipo de serviço<select name="service" value={service} onChange={event => setService(event.target.value)} {...field("service")}>{serviceOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>{error("service")}</label>
    {physical && <div className="form-pair"><label htmlFor="quantity">Quantidade<input name="quantity" inputMode="numeric" maxLength={20} placeholder="Ex.: 3 ou 20-30" {...field("quantity")} />{error("quantity")}</label><label htmlFor="customization">Personalização<select name="customization" defaultValue="" {...field("customization")}><option value="">Não informar</option>{customizationOptions.map(option => <option key={option}>{option}</option>)}</select>{error("customization")}</label></div>}
    <label htmlFor="name">Nome *<input name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="Como podemos chamar você?" {...field("name")} />{error("name")}</label>
    <label htmlFor="company">Empresa<input name="company" autoComplete="organization" maxLength={160} placeholder="Empresa ou projeto" {...field("company")} />{error("company")}</label>
    <fieldset className="contact-methods"><legend>Como podemos responder? *</legend><p className="form-hint">Preencha e-mail ou WhatsApp. Se preferir, informe os dois.</p><div className="form-pair">
      <label htmlFor="email">E-mail<input name="email" type="email" autoComplete="email" maxLength={254} placeholder="voce@empresa.com" {...field("email")} />{error("email")}</label>
      <label htmlFor="phone">WhatsApp<input name="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength={30} placeholder="(91) 90000-0000" {...field("phone")} />{error("phone")}</label>
    </div></fieldset>
    <label htmlFor="message">Descrição da necessidade *<textarea name="message" defaultValue={initialMessage} required minLength={10} maxLength={4000} rows={6} placeholder="Conte o contexto, a ideia ou o problema. Não inclua dados de pacientes, senhas ou documentos sensíveis." {...field("message")} />{error("message")}</label>
    <div className="form-pair"><label htmlFor="budget">Faixa de investimento<select name="budget" defaultValue="" {...field("budget")}><option value="">Prefiro definir depois</option>{budgetOptions.map(option => <option key={option}>{option}</option>)}</select>{error("budget")}</label><label htmlFor="deadline">Prazo desejado<select name="deadline" defaultValue="" {...field("deadline")}><option value="">Prefiro definir depois</option>{deadlineOptions.map(option => <option key={option}>{option}</option>)}</select>{error("deadline")}</label></div>
    <div className="lead-honeypot" aria-hidden="true"><label>Deixe este campo vazio<input name="website" autoComplete="off" tabIndex={-1} /></label></div>
    <label className="consent-field" htmlFor="consent"><input type="checkbox" name="consent" required {...field("consent")} /><span>Autorizo o uso destes dados para responder à solicitação, conforme a <Link href="/privacidade">política de privacidade</Link>. *</span></label>{error("consent")}
    {submissionEnabled && siteKey && <Turnstile siteKey={siteKey} reset={challengeReset} onToken={setToken} />}
    <div className="form-actions">{submissionEnabled && <button className="button" type="submit" name="channel" value="site" disabled={state === "sending"}>{state === "sending" ? "Enviando…" : "Enviar solicitação"}<ArrowUpRight size={17} /></button>}<button className="button button-ghost" type="submit" name="channel" value="whatsapp" disabled={state === "sending"}>Encaminhar por WhatsApp <ArrowUpRight size={17} /></button><button className="button button-ghost" type="submit" name="channel" value="email" disabled={state === "sending"}>Abrir e-mail <Mail size={17} /></button></div>
    <p className="form-hint">{submissionEnabled ? "O envio pelo site só é confirmado após o recebimento pela integração comercial. " : "Neste momento, encaminhe seu pedido pelo WhatsApp ou e-mail. "}Nesses aplicativos, revise e confirme o envio por lá.</p>
    <p className="form-status" role="status" aria-live="polite" data-status={state}>{status}</p>
  </form>;
}
