import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CommercialCTA, PricingCard } from "@/components/commercial";
import { pricingGroups } from "@/content/commercial";
import { commercialMetadata } from "@/lib/metadata";
import { getMaisFisioPricing } from "@/lib/maisfisio-pricing";
import { formatBRL } from "@/content/site";
import { digitalPrices } from "@/content/solutions";

export const metadata = commercialMetadata("Preços e investimentos", `Landing pages a partir de ${formatBRL(digitalPrices.landing)}. Conheça investimentos iniciais para sites, sistemas, BI, automações e IA. MaisFisio HUB sob proposta.`, "/precos");
export default function PricingPage() {
  const healthPlans = getMaisFisioPricing();
  return <main id="conteudo"><section className="page-hero shell"><span className="eyebrow">Investimento com contexto</span><h1>Do primeiro site<br />à operação conectada.</h1><p>Valores iniciais para planejar o próximo passo. O orçamento final depende do escopo, prazo, fontes de dados e integrações.</p><a href="#gorod-web" className="text-link">Começar com uma landing page <ArrowUpRight size={16} /></a></section>
    <aside className="commercial-pricing-note shell"><strong>Investimento inicial não é mensalidade.</strong><p>Infraestrutura, hospedagem, suporte, manutenção, consumo de modelos de IA e integrações são orçados separadamente conforme o escopo. As entregas e os limites são definidos na proposta.</p></aside>
    {pricingGroups.map(group => <section className="commercial-section shell" key={group.name} id={group.name.toLowerCase().replaceAll(" ", "-")} aria-labelledby={group.name.replaceAll(" ", "-")}><header className="commercial-heading"><p className="mono">A PARTIR DE UMA NECESSIDADE REAL</p><h2 id={group.name.replaceAll(" ", "-")}>{group.name}</h2><p>{group.description}</p></header><div className="commercial-grid">{group.plans.map(plan => <PricingCard key={plan.name} plan={plan} />)}</div></section>)}
    <section className="commercial-section shell"><header className="commercial-heading"><p className="mono">TECNOLOGIA PARA SAÚDE</p><h2>MaisFisio HUB</h2><p>Indicadores e gestão assistencial multiunidade. Implantação e manutenção são dimensionadas conforme unidades, acessos, treinamento e operação.</p></header>
      <div className="commercial-grid">{healthPlans ? healthPlans.map(plan => <article className="commercial-card" key={plan.name}><h3>{plan.name}</h3><p>Implantação de referência</p><p className="price-value">{formatBRL(plan.setup)}</p><p>Manutenção: {formatBRL(plan.monthly)}/mês</p><Link className="text-link" href="/contato?servico=health">Solicitar proposta <ArrowUpRight size={16} /></Link></article>) : <article className="commercial-card health-proposal"><h3>Uma proposta para sua operação</h3><p>Do recorte essencial à visão consolidada de uma rede. Conheça as possibilidades em uma conversa de diagnóstico.</p><Link className="button" href="/contato?servico=health">Solicitar proposta <ArrowUpRight size={16} /></Link><Link className="text-link" href="/projetos/fisiohub">Conhecer o case <ArrowUpRight size={16} /></Link></article>}</div>
    </section><CommercialCTA /></main>;
}
