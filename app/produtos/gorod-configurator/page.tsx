import Link from "next/link";
import { ArrowUpRight, Check, Clock } from "lucide-react";
import { FaqList } from "@/components/faq";
import { ProductSchematic } from "@/components/product-visual";
import { QuoteActions } from "@/components/quote-actions";
import { DemoVideo } from "@/components/demo-video";
import { configuratorLiveDemoUrl } from "@/content/catalog";
import { availabilityLabels, configuratorCapabilities, configuratorDemoVideo, configuratorModalities, configuratorSegments, divisionInfo, getProduct, productPath } from "@/content/catalog";
import { commercialMetadata } from "@/lib/metadata";

const product = getProduct("configurator", "gorod-configurator")!;
export const metadata = commercialMetadata(product.seo.title, product.seo.description, productPath(product));

export default function ConfiguratorPage() {
  return <main id="conteudo">
    <section className="page-hero shell product-hero">
      <div>
        <span className="eyebrow">Gorod Configurator</span>
        <h1>{divisionInfo.configurator.tagline}</h1>
        <p>Uma experiência interativa que permite visualizar e personalizar produtos em 3D diretamente pelo navegador, antes de uma compra ou de um pedido de orçamento.</p>
        <dl className="product-facts"><div><dt>Status</dt><dd>{availabilityLabels[product.availability]}</dd></div><div><dt>Investimento</dt><dd>Definido após o escopo</dd></div></dl>
        <QuoteActions product={product} demo />
      </div>
      <div className="product-hero-visual"><ProductSchematic product={product} /></div>
    </section>
    <section className="shell commercial-section">
      <header className="commercial-heading"><p className="mono">O QUE JÁ EXISTE E O QUE VEM</p><h2>Transparência sobre cada recurso.</h2><p>Os recursos abaixo estão separados entre o que já funciona no configurador de demonstração e o que é desenvolvido sob projeto.</p></header>
      <ul className="capability-list">{configuratorCapabilities.map((item) => <li key={item.label} data-state={item.state}>{item.state === "demonstrado" ? <Check size={16} aria-hidden="true" /> : <Clock size={16} aria-hidden="true" />}<span>{item.label}</span><em>{item.state === "demonstrado" ? "Funciona na demonstração" : "Sob desenvolvimento"}</em></li>)}</ul>
    </section>
    <section className="shell commercial-section"><header className="commercial-heading"><p className="mono">SEGMENTOS</p><h2>Para quem vende produtos personalizáveis ou de grande porte.</h2></header><div className="output-tags">{configuratorSegments.map((item) => <span key={item}>{item}</span>)}</div></section>
    <section className="shell commercial-section"><header className="commercial-heading"><p className="mono">MODALIDADES</p><h2>Do jeito que o seu negócio precisar.</h2></header>
      <div className="commercial-grid">{configuratorModalities.map(([title, text]) => <article className="commercial-card" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="shell commercial-section" id="demonstracao"><header className="commercial-heading"><p className="mono">DEMONSTRAÇÃO</p><h2>{configuratorDemoVideo.visible ? "Veja o configurador em funcionamento." : "Demonstração própria em preparação."}</h2><p>{configuratorDemoVideo.visible ? "Cor, nome, ícone e troca de modelo aplicados em tempo real a um produto 3D, no navegador. A versão para testar online ainda não foi publicada; peça uma demonstração para ver com o seu produto." : "O configurador genérico está sendo desenvolvido e a demonstração pública ainda não foi publicada. Enquanto isso, mostramos o conceito em uma demonstração comercial e levantamos o escopo do seu produto."}</p></header>
      {configuratorDemoVideo.visible && <figure className="demo-video-frame"><DemoVideo src={configuratorDemoVideo.src} poster={configuratorDemoVideo.poster} label={configuratorDemoVideo.label} /><figcaption>{configuratorDemoVideo.caption}</figcaption></figure>}
      <div className="button-row"><Link className="button" href="/contato?servico=configurator&produto=gorod-configurator&acao=demonstracao">Solicitar demonstração <ArrowUpRight size={17} /></Link>{configuratorLiveDemoUrl && <a className="button button-ghost" href={configuratorLiveDemoUrl} target="_blank" rel="noreferrer">Experimentar o configurador <ArrowUpRight size={17} /></a>}</div></section>
    <section className="faq shell"><h2>Perguntas frequentes</h2><FaqList items={product.faq} /></section>
    <section className="final-cta shell"><h2>Vamos ver o seu produto em 3D?</h2><p>Conte o que você fabrica ou vende. Definimos o escopo antes de qualquer valor.</p><QuoteActions product={product} demo /></section>
  </main>;
}
