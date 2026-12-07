import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { catalogConfig, divisionInfo, tapProducts } from "@/content/catalog";
import { commercialMetadata } from "@/lib/metadata";

export const metadata = commercialMetadata("Gorod Tap — displays e cartões NFC e QR Code em Belém", "Displays NFC e QR Code para avaliações do Google, cardápio e redes sociais; cartões de visita inteligentes; identificadores para pets e presentes personalizados.", "/produtos/gorod-tap");

export default function GorodTapPage() {
  return <main id="conteudo">
    <section className="page-hero shell"><span className="eyebrow">Gorod Tap</span><h1>{divisionInfo.tap.tagline}</h1><p>Produtos físicos que abrem experiências digitais: aproxime um smartphone compatível ou escaneie o QR Code, conforme a configuração. Avaliações do Google, cardápio, contato, redes sociais ou uma lembrança especial.</p>
      <div className="button-row"><Link className="button" href="/contato?servico=tap">Solicitar orçamento <ArrowUpRight size={17} /></Link></div></section>
    <section className="shell commercial-section"><div className="product-grid">{tapProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      <p className="form-hint product-note">{catalogConfig.priceDisclaimer} Medidas aproximadas, a confirmar com o produto final.</p></section>
    <section className="shell commercial-section"><header className="commercial-heading"><p className="mono">COMO FUNCIONA</p><h2>Três passos, sem aplicativo.</h2></header>
      <ol className="steps-list"><li><b>Você define o destino.</b> Página de avaliações do Google, Instagram, WhatsApp, cardápio ou outro link.</li><li><b>Nós produzimos o objeto.</b> Com a arte e o formato escolhidos, NFC e QR Code integrados.</li><li><b>O cliente aproxima o celular.</b> Ou escaneia o QR Code, e chega ao destino.</li></ol></section>
    <section className="final-cta shell"><h2>Qual produto combina com o seu negócio?</h2><p>Conte o tipo de estabelecimento e a quantidade. Indicamos o modelo e enviamos o orçamento.</p><div className="button-row cta-center"><Link className="button" href="/contato?servico=tap">Solicitar orçamento <ArrowUpRight size={17} /></Link></div></section>
  </main>;
}
