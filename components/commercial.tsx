import Link from "next/link";
import { ArrowUpRight, Bot, ChartNoAxesCombined, HeartPulse, PanelsTopLeft, Workflow, Zap } from "lucide-react";
import { type CommercialService, type PricingPlan, quoteUrl, services } from "@/content/commercial";
import { formatBRL } from "@/content/site";
import { SITE_URL } from "@/content/site";
import { JsonLd } from "@/components/json-ld";

const icons = { web: PanelsTopLeft, systems: Workflow, intelligence: ChartNoAxesCombined, automation: Zap, ai: Bot, health: HeartPulse };

export function ServiceCard({ service }: { service: CommercialService }) {
  const Icon = icons[service.id];
  return <article className="commercial-card" id={service.id}>
    <div className="commercial-card-top"><Icon size={25} aria-hidden="true" /><span className="mono">{service.from ? `A partir de ${formatBRL(service.from)}` : "Sob proposta"}</span></div>
    <h3>{service.title}</h3><p className="commercial-problem">{service.problem}</p><p>{service.benefit}</p>
    <ul>{service.deliverables.map(item => <li key={item}>{item}</li>)}</ul>
    <Link className="text-link" href={quoteUrl(service.id)}>Solicitar orçamento <ArrowUpRight size={16} /></Link>
  </article>;
}

export function ServicesSection() {
  return <section className="commercial-section shell" aria-labelledby="commercial-services-title"><JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: services.map((service,index) => ({ "@type": "ListItem", position: index+1, item: { "@type": "Service", name: service.title, description: service.benefit, url: SITE_URL + "/servicos#" + service.id, provider: { "@type": "Organization", name: "Gorod Studio", url: SITE_URL } } })) }} /><header className="commercial-heading"><p className="mono">O QUE PODEMOS CONSTRUIR</p><h2 id="commercial-services-title">Da primeira página<br />ao próximo sistema.</h2><p>Seis especialidades. Um ponto de partida: o que sua empresa precisa fazer melhor.</p></header><div className="commercial-grid">{services.map(service => <ServiceCard key={service.id} service={service} />)}</div><div className="commercial-section-links"><Link href="/solucoes" className="text-link">Encontrar uma solução <ArrowUpRight size={16} /></Link><Link href="/precos" className="text-link">Ver investimentos <ArrowUpRight size={16} /></Link></div></section>;
}

export function PricingCard({ plan }: { plan: PricingPlan }) {
  return <article className="commercial-card pricing-card"><h3>{plan.name}</h3><p className="price-label">{plan.from ? "Investimento inicial · a partir de" : "Investimento"}</p><p className="price-value">{plan.from ? formatBRL(plan.from) : "Sob consulta"}</p><ul>{plan.features.map(item => <li key={item}>{item}</li>)}</ul><Link className="button button-ghost" href={quoteUrl(plan.service)}>Solicitar proposta <ArrowUpRight size={16} /></Link></article>;
}

export function CommercialCTA({ title = "Vamos dar forma ao próximo passo?", service, project, text = "Conte a necessidade. Definimos juntos o recorte, as entregas e o investimento.", label }: { title?: string; service?: CommercialService["id"]; project?: string; text?: string; label?: string }) {
  return <section className="commercial-cta shell"><p className="mono">DO CONTEXTO AO ESCOPO</p><h2>{title}</h2><p>{text}</p><div className="button-row"><Link className="button" href={quoteUrl(service, project)}>{label ?? (project ? "Quero uma solução semelhante" : "Solicitar orçamento")}<ArrowUpRight size={17} /></Link><Link className="text-link" href="/precos">Valores de referência <ArrowUpRight size={16} /></Link></div></section>;
}
