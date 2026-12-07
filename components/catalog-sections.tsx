import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductSchematic } from "@/components/product-visual";
import { divisionInfo, getProduct, tapProducts } from "@/content/catalog";
import { segmentBundles } from "@/content/segments";
import { solutionPriceLabel, solutions } from "@/content/solutions";

/** Home: as duas linhas de produtos, cada uma com apresentação própria. */
export function ProductsSection() {
  const configurator = getProduct("configurator", "gorod-configurator")!;
  const tap = getProduct("tap", "signature")!;
  return <section className="shell commercial-section" aria-labelledby="products-title">
    <header className="commercial-heading"><p className="mono">PRODUTOS PRÓPRIOS</p><h2 id="products-title">Objetos e experiências que conectam.</h2><p>Além de sistemas sob medida, a Gorod desenvolve produtos: displays inteligentes e personalização em 3D.</p></header>
    <div className="product-lines">
      <article className="product-line">
        <Link href={divisionInfo.tap.path} className="product-line-visual" aria-label="Conhecer o Gorod Tap"><ProductSchematic product={tap} caption={false} /></Link>
        <div><p className="mono">GOROD TAP</p><h3>{divisionInfo.tap.tagline}</h3><p>{divisionInfo.tap.summary}</p><p className="product-line-list">{tapProducts.map((product) => product.name.replace("Gorod Tap ", "")).join(" · ")}</p><Link className="text-link" href={divisionInfo.tap.path}>Conhecer o Gorod Tap <ArrowUpRight size={16} /></Link></div>
      </article>
      <article className="product-line">
        <Link href={divisionInfo.configurator.path} className="product-line-visual" aria-label="Conhecer o Gorod Configurator"><ProductSchematic product={configurator} caption={false} /></Link>
        <div><p className="mono">GOROD CONFIGURATOR</p><h3>{divisionInfo.configurator.tagline}</h3><p>{divisionInfo.configurator.summary}</p><p className="product-line-list">Em desenvolvimento · demonstração sob solicitação</p><Link className="text-link" href={divisionInfo.configurator.path}>Conhecer o Gorod Configurator <ArrowUpRight size={16} /></Link></div>
      </article>
    </div>
  </section>;
}

/** Gorod Digital: um cartão por solução, com valor inicial e página própria. */
export function DigitalSolutionsGrid() {
  return <section className="shell commercial-section" aria-labelledby="digital-title">
    <header className="commercial-heading"><p className="mono">GOROD DIGITAL</p><h2 id="digital-title">Software, dados e IA para a sua operação.</h2></header>
    <div className="commercial-grid">{solutions.map((solution) => <article className="commercial-card" key={solution.slug}>
      <div className="commercial-card-top"><span className="mono">{solutionPriceLabel(solution)}</span></div>
      <h3>{solution.name}</h3><p className="commercial-problem">{solution.problem}</p>
      <Link className="text-link" href={`/solucoes/${solution.slug}`}>Ver solução <ArrowUpRight size={16} /></Link>
    </article>)}</div>
  </section>;
}

/** Produtos físicos e serviços digitais combinados por segmento. */
export function SegmentsSection() {
  return <section className="shell commercial-section" id="segmentos" aria-labelledby="segments-title">
    <header className="commercial-heading"><p className="mono">SOLUÇÕES INTEGRADAS</p><h2 id="segments-title">Produtos e serviços que se somam.</h2><p>Cada segmento combina o objeto físico, a presença digital e o sistema por trás da operação.</p></header>
    <div className="segment-list">{segmentBundles.map((segment) => <article key={segment.id} className="segment-row"><div><h3>{segment.name}</h3><p>{segment.summary}</p></div><ul>{segment.offers.map((offer) => <li key={offer.label}><Link href={offer.href}>{offer.label}</Link></li>)}</ul></article>)}</div>
  </section>;
}
