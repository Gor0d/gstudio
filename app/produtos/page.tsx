import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { divisionInfo, products, tapProducts } from "@/content/catalog";
import { getSolution } from "@/content/solutions";
import { commercialMetadata } from "@/lib/metadata";

export const metadata = commercialMetadata("Produtos", "Gorod Tap: displays e cartões NFC e QR Code. Gorod Configurator: personalização de produtos em 3D. Produtos próprios da Gorod Studio, em Belém.", "/produtos");

export default function ProductsPage() {
  const configurator = products.find((product) => product.division === "configurator")!;
  return <main id="conteudo">
    <section className="page-hero shell"><span className="eyebrow">Produtos</span><h1>Produtos que<br />conectam pessoas.</h1><p>Além de software sob medida, a Gorod desenvolve produtos próprios: objetos que abrem experiências digitais e tecnologia de personalização em 3D.</p></section>
    <section className="shell commercial-section">
      <header className="commercial-heading"><p className="mono">GOROD TAP</p><h2>{divisionInfo.tap.tagline}</h2><p>{divisionInfo.tap.summary}</p></header>
      <div className="product-grid">{tapProducts.slice(0, 3).map((product) => <ProductCard key={product.id} product={product} />)}</div>
      <p className="product-more"><Link className="text-link" href={divisionInfo.tap.path}>Ver toda a linha Gorod Tap <ArrowUpRight size={16} /></Link></p>
    </section>
    <section className="shell commercial-section">
      <header className="commercial-heading"><p className="mono">GOROD CONFIGURATOR</p><h2>{divisionInfo.configurator.tagline}</h2><p>{divisionInfo.configurator.summary}</p></header>
      <div className="product-grid"><ProductCard product={configurator} /></div>
    </section>
    <section className="shell commercial-section">
      <header className="commercial-heading"><p className="mono">SOLUÇÕES FISCAIS</p><h2>Nota fiscal e Reforma Tributária, integradas ao seu sistema.</h2><p>Emissão de NFS-e com experiência em produção e implantação da calculadora oficial da Receita Federal para CBS e IBS.</p></header>
      <div className="commercial-grid">{["emissor-nfse", "calculadora-reforma-tributaria"].map((slug) => getSolution(slug)!).map((solution) => <article className="commercial-card" key={solution.slug}><div className="commercial-card-top"><span className="mono">Sob orçamento</span></div><h3>{solution.name}</h3><p className="commercial-problem">{solution.problem}</p><Link className="text-link" href={`/solucoes/${solution.slug}`}>Ver solução <ArrowUpRight size={16} /></Link></article>)}</div>
    </section>
    <section className="final-cta shell"><h2>Não achou o que procura?</h2><p>Também desenvolvemos soluções digitais sob medida. Conte o que você precisa.</p><div className="button-row cta-center"><Link className="button" href="/contato">Solicitar orçamento <ArrowUpRight size={17} /></Link><Link className="button button-ghost" href="/solucoes">Ver soluções digitais</Link></div></section>
  </main>;
}
