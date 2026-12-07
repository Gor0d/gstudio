import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { type Product, quoteMessage, quotePath } from "@/content/catalog";
import { whatsappUrl } from "@/lib/contact";

/** Dois caminhos para o mesmo pedido: mensagem pronta no WhatsApp ou formulário já preenchido. */
export function QuoteActions({ product, demo = false }: { product: Product; demo?: boolean }) {
  const message = demo ? `Olá! Conheci o ${product.name} pelo site e gostaria de solicitar uma demonstração comercial e um orçamento.` : quoteMessage(product);
  return <div className="button-row quote-actions">
    <Link className="button" href={quotePath(product, demo ? { acao: "demonstracao" } : {})}>{demo ? "Solicitar demonstração" : "Solicitar orçamento"} <ArrowUpRight size={17} /></Link>
    <a className="button button-ghost" href={whatsappUrl(message)} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Conversar pelo WhatsApp</a>
  </div>;
}
