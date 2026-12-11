import { CommercialCTA } from "@/components/commercial";
import { DigitalSolutionsGrid, SegmentsSection } from "@/components/catalog-sections";
import { SolutionExplorer } from "@/components/solution-explorer";
import { commercialMetadata } from "@/lib/metadata";

export const metadata = commercialMetadata("Soluções para sua empresa", "Encontre soluções por segmento e necessidade: sites, sistemas, BI, RPA, inteligência artificial e tecnologia para saúde.", "/solucoes");
export default function SolutionsPage() {
  return <main id="conteudo"><section className="page-hero shell"><span className="eyebrow">Soluções comerciais</span><h1>Seu contexto.<br />Nossa próxima construção.</h1><p>Explore por segmento e necessidade. De um canal de vendas a uma operação conectada, o projeto começa pelo seu fluxo.</p></section><DigitalSolutionsGrid /><SolutionExplorer /><SegmentsSection /><CommercialCTA title="Soluções sob medida para o que vem a seguir." /></main>;
}
