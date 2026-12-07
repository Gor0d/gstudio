import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";
import { FaqList } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { ProductCard } from "@/components/product-card";
import { ProductSchematic } from "@/components/product-visual";
import { QuoteActions } from "@/components/quote-actions";
import { type Product, availabilityLabels, catalogConfig, divisionInfo, getProduct, priceLabel, productPath, showsPrice } from "@/content/catalog";
import { SITE_URL } from "@/content/site";

/** Página de produto reutilizável: todo o conteúdo vem de content/catalog.ts. */
export function ProductDetail({ product }: { product: Product }) {
  const division = divisionInfo[product.division];
  const related = product.related.flatMap((slug) => getProduct(product.division, slug) ?? []);
  const photos = product.gallery.filter((item) => item.authorized);
  return <main id="conteudo">
    <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Produtos", item: `${SITE_URL}/produtos` },
      { "@type": "ListItem", position: 2, name: division.name, item: `${SITE_URL}${division.path}` },
      ...(product.division === "tap" ? [{ "@type": "ListItem", position: 3, name: product.name, item: `${SITE_URL}${productPath(product)}` }] : []),
    ] }} />
    <section className="page-hero shell product-hero">
      <div>
        <Link href={division.path} className="back-link"><ArrowLeft size={15} /> {division.name}</Link>
        <span className="eyebrow">{product.category}</span>
        <h1>{product.name}</h1>
        <p>{product.shortDescription}</p>
        <dl className="product-facts">
          <div><dt>Valor</dt><dd>{priceLabel(product)}</dd></div>
          <div><dt>Disponibilidade</dt><dd>{availabilityLabels[product.availability]}</dd></div>
          {product.dimensions && <div><dt>Medidas</dt><dd>≈ {product.dimensions.widthCm} × {product.dimensions.heightCm} cm{product.dimensions.confirmed ? "" : " (a confirmar)"}</dd></div>}
        </dl>
        {showsPrice(product) && <p className="form-hint">{catalogConfig.priceDisclaimer}</p>}
        <QuoteActions product={product} demo={product.division === "configurator"} />
      </div>
      <div className="product-hero-visual">{photos.length ? <div className="product-photo"><Image src={photos[0].src} alt={photos[0].alt} fill priority sizes="(max-width: 980px) 92vw, 560px" /></div> : <ProductSchematic product={product} />}</div>
    </section>
    <section className="shell product-body">
      <div><small>SOBRE</small>{product.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {product.limits && <aside className="notice product-limits" role="note"><Info size={16} aria-hidden="true" /><div>{product.limits.map((item) => <p key={item}>{item}</p>)}</div></aside>}
      </div>
      <div><small>CARACTERÍSTICAS</small><ul className="check-list">{product.features.map((item) => <li key={item}>{item}</li>)}</ul></div>
      <div><small>PERSONALIZAÇÃO</small><ul className="check-list">{product.customization.map((item) => <li key={item}>{item}</li>)}</ul></div>
      <div><small>PARA QUEM</small><div className="output-tags">{product.audience.map((item) => <span key={item}>{item}</span>)}</div><small className="product-subtle">APLICAÇÕES</small><div className="output-tags">{product.applications.map((item) => <span key={item}>{item}</span>)}</div></div>
    </section>
    {related.length > 0 && <section className="shell commercial-section"><header className="commercial-heading"><p className="mono">TAMBÉM NA LINHA</p><h2>Outros produtos.</h2></header><div className="product-grid">{related.map((item) => <ProductCard key={item.id} product={item} />)}</div></section>}
    <section className="faq shell"><h2>Perguntas frequentes</h2><FaqList items={product.faq} /></section>
    <section className="final-cta shell"><h2>{product.division === "configurator" ? "Vamos ver o seu produto em 3D?" : "Tem um estabelecimento para conectar?"}</h2><p>Conte o contexto e a quantidade. Respondemos com o orçamento e o prazo.</p><QuoteActions product={product} demo={product.division === "configurator"} /></section>
  </main>;
}
