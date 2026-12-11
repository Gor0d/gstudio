import Link from "next/link";
import { CommercialCTA, ServicesSection } from "@/components/commercial";
import { divisions, formatBRL } from "@/content/site";
import { digitalPrices } from "@/content/solutions";
import { commercialMetadata } from "@/lib/metadata";

export const metadata = commercialMetadata("Serviços", "Sites, landing pages, sistemas web, SaaS, Business Intelligence, automações, inteligência artificial e tecnologia para saúde.", "/servicos");
export default function ServicesPage() {
  return <main id="conteudo"><section className="page-hero shell"><span className="eyebrow">Serviços</span><h1>Tecnologia que<br />acompanha a ambição.</h1><p>Da landing page de {formatBRL(digitalPrices.landing)} aos sistemas corporativos complexos, conectamos design, engenharia e contexto de negócio.</p></section><ServicesSection /><section className="shell commercial-section"><header className="commercial-heading"><p className="mono">APROFUNDE O ESCOPO</p><h2>Conheça nossas divisões.</h2></header><div className="commercial-section-links">{divisions.map(division => <Link className="text-link" key={division.slug} href={"/servicos/" + division.slug}>{division.name} ↗</Link>)}</div></section><CommercialCTA /></main>;
}
